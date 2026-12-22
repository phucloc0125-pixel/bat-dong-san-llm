from __future__ import annotations

from typing import Optional, List, Dict, Any
from datetime import datetime, timezone, timedelta
from fastapi import APIRouter, Depends, HTTPException, status, Request, Response
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy import func
import logging

from app.database.postgresql import get_db
from app.models.zalo import (
    Department,
    DepartmentType,
    ZaloCustomer,
    LeadStatus,
    ZaloConversation,
    ZaloMessage,
    ZaloAutoReply,
)
from app.models.user import User
from app.middleware.auth_middleware import get_current_user
from app.services.zalo_service import process_zalo_inquiry
from app.services.zalo_oa_client import send_zalo_oa_message, get_zalo_user_profile
from app.services.telegram_client import send_telegram_message
from app.services.facebook_client import send_facebook_message
from app.routers.websocket import chat_ws_manager
from app.config import settings

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/zalo", tags=["Zalo Real Estate Assistant"])


class StaffMessageIn(BaseModel):
    content: str
    sender_type: Optional[str] = "CUSTOMER"  # "CUSTOMER" để Bot AI tự động trả lời, hoặc "STAFF" để nhân viên chat trực tiếp


class AssignIn(BaseModel):
    department_id: int


class SimulateIn(BaseModel):
    zalo_id: str
    display_name: str
    message: str
    channel: Optional[str] = "ZALO"
    phone: Optional[str] = None


class RuleIn(BaseModel):
    keyword: str
    response_text: str
    related_project: Optional[str] = "Chung"
    target_department: DepartmentType = DepartmentType.CONSULTATION
    priority: int = 10
    is_active: bool = True


class ZaloConfigIn(BaseModel):
    oa_access_token: Optional[str] = None
    oa_id: Optional[str] = None
    app_id: Optional[str] = None
    app_secret: Optional[str] = None
    webhook_base_url: Optional[str] = None


class TestWebhookIn(BaseModel):
    message: str = "Chào bạn, bảng giá căn hộ Vinhomes Grand Park bao nhiêu em?"
    user_name: Optional[str] = "Lê Hoàng Phúc Lộc"
    phone: Optional[str] = "0346611687"


@router.get("/overview")
def get_zalo_overview(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    total_leads = db.query(ZaloCustomer).count()
    new_leads = db.query(ZaloCustomer).filter(ZaloCustomer.status == LeadStatus.NEW_LEAD).count()
    deposited_leads = db.query(ZaloCustomer).filter(ZaloCustomer.status == LeadStatus.DEPOSITED).count()
    visited_leads = db.query(ZaloCustomer).filter(ZaloCustomer.status == LeadStatus.VISITED_MODEL_HOUSE).count()

    total_conversations = db.query(ZaloConversation).count()
    total_rules = db.query(ZaloAutoReply).count()

    # Leads by project
    leads_by_project_raw = (
        db.query(ZaloCustomer.interested_project, func.count(ZaloCustomer.id))
        .group_by(ZaloCustomer.interested_project)
        .all()
    )
    leads_by_project = [
        {"project": proj or "Chưa xác định", "count": count}
        for proj, count in leads_by_project_raw
    ]

    # Leads by department
    leads_by_dept_raw = (
        db.query(Department.name, Department.color, func.count(ZaloCustomer.id))
        .join(ZaloCustomer, ZaloCustomer.department_id == Department.id, isouter=True)
        .group_by(Department.id)
        .all()
    )
    leads_by_dept = [
        {"department": name, "color": color, "count": count}
        for name, color, count in leads_by_dept_raw
    ]

    # Leads by social channel (TikTok, Facebook, Zalo)
    leads_by_channel_raw = (
        db.query(ZaloCustomer.channel, func.count(ZaloCustomer.id))
        .group_by(ZaloCustomer.channel)
        .all()
    )
    leads_by_channel = [
        {"channel": (ch or "ZALO").upper(), "count": count}
        for ch, count in leads_by_channel_raw
    ]

    return {
        "total_leads": total_leads,
        "new_leads": new_leads,
        "deposited_leads": deposited_leads,
        "visited_leads": visited_leads,
        "total_conversations": total_conversations,
        "total_rules": total_rules,
        "leads_by_project": leads_by_project,
        "leads_by_dept": leads_by_dept,
        "leads_by_channel": leads_by_channel,
    }


@router.get("/conversations")
def get_zalo_conversations(
    department_id: Optional[int] = None,
    channel: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = db.query(ZaloConversation)
    if department_id:
        query = query.filter(ZaloConversation.department_id == department_id)
    if channel and channel != "ALL":
        query = query.filter(ZaloConversation.channel == channel.upper())
    if search:
        query = query.join(ZaloCustomer).filter(
            ZaloCustomer.display_name.ilike(f"%{search}%") | ZaloCustomer.phone.ilike(f"%{search}%")
        )

    convs = query.order_by(ZaloConversation.last_message_at.desc()).all()

    return [
        {
            "id": c.id,
            "customer_id": c.customer_id,
            "customer_name": c.customer.display_name if c.customer else "Khách Hàng",
            "customer_phone": c.customer.phone if c.customer else "",
            "customer_zalo_id": c.customer.zalo_id if c.customer else "",
            "customer_avatar": c.customer.avatar_url if c.customer else None,
            "channel": (c.channel or (c.customer.channel if c.customer else "ZALO")).upper(),
            "interested_project": c.customer.interested_project if c.customer else "Vinhomes Grand Park",
            "lead_status": c.customer.status.value if c.customer else "NEW_LEAD",
            "department_id": c.department_id,
            "department_name": c.department.name if c.department else "Phòng Tư Vấn AI",
            "department_color": c.department.color if c.department else "#3b82f6",
            "is_bot_handling": c.is_bot_handling,
            "last_message": c.last_message,
            "last_message_at": c.last_message_at.isoformat() if c.last_message_at else None,
            "unread_count": c.unread_count,
        }
        for c in convs
    ]


@router.get("/conversations/{conv_id}/messages")
def get_zalo_messages(
    conv_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    conv = db.query(ZaloConversation).filter(ZaloConversation.id == conv_id).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Không tìm thấy cuộc hội thoại")

    conv.unread_count = 0
    db.commit()

    messages = (
        db.query(ZaloMessage)
        .filter(ZaloMessage.conversation_id == conv_id)
        .order_by(ZaloMessage.created_at.asc())
        .all()
    )

    return [
        {
            "id": m.id,
            "sender_type": m.sender_type,
            "sender_name": m.sender_name,
            "content": m.content,
            "created_at": m.created_at.isoformat(),
        }
        for m in messages
    ]


@router.post("/conversations/{conv_id}/messages")
async def send_zalo_message(
    conv_id: int,
    msg_in: StaffMessageIn,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Tương tác 2 chiều:
    - Khi vai trò Khách hàng (hoặc Bot): Lưu tin nhắn, AI trả lời, bắn WebSocket và gửi Zalo OA
    - Khi vai trò Nhân viên Sale: Gõ tin nhắn từ web -> Backend đẩy thẳng xuống app Zalo trên điện thoại khách hàng!
    """
    conv = db.query(ZaloConversation).filter(ZaloConversation.id == conv_id).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Không tìm thấy cuộc hội thoại")

    now = datetime.now(timezone.utc)
    customer_name = conv.customer.display_name if conv.customer else "Khách hàng"
    sender_type = msg_in.sender_type or "CUSTOMER"

    if sender_type == "CUSTOMER":
        # 1. Khách hàng gửi tin nhắn
        cust_msg = ZaloMessage(
            conversation_id=conv.id,
            sender_type="CUSTOMER",
            sender_name=customer_name,
            content=msg_in.content,
            created_at=now,
        )
        db.add(cust_msg)

        # 2. AI Bot quét từ khóa BĐS để trả lời và tự động chuyển phòng ban
        text_lower = msg_in.content.lower().strip()
        replies = (
            db.query(ZaloAutoReply)
            .filter(ZaloAutoReply.is_active == True)
            .order_by(ZaloAutoReply.priority.desc())
            .all()
        )

        matched_rule = None
        for r in replies:
            if r.keyword.lower() in text_lower:
                matched_rule = r
                break

        if matched_rule:
            matched_rule.trigger_count += 1
            bot_response = matched_rule.response_text
            target_dept_type = matched_rule.target_department
        else:
            target_dept_type = DepartmentType.CONSULTATION
            proj_name = conv.customer.interested_project if conv.customer else "Bất Động Sản"
            bot_response = f"Dạ PropAnalytics AI đã nhận thông tin quan tâm của Quý Khách đối với dự án {proj_name}! Chuyên viên tư vấn môi giới sẽ phản hồi bảng giá và chính sách ưu đãi chính xác nhất cho anh/chị ngay nhé!"

        # 3. Điều phối phòng ban
        target_dept = db.query(Department).filter(Department.type == target_dept_type).first()
        if target_dept:
            conv.department_id = target_dept.id
            if conv.customer:
                conv.customer.department_id = target_dept.id
                if target_dept_type in [DepartmentType.SALES, DepartmentType.ACCOUNTING]:
                    conv.customer.status = LeadStatus.CONSULTING

        # 4. Lưu tin nhắn của Bot AI
        bot_msg = ZaloMessage(
            conversation_id=conv.id,
            sender_type="BOT",
            sender_name="AI PropAnalytics Bot",
            content=bot_response,
            created_at=now + timedelta(seconds=1),
        )
        db.add(bot_msg)

        conv.is_bot_handling = True
        conv.last_message = bot_response[:200]
        conv.last_message_at = now + timedelta(seconds=1)
        db.commit()
        db.refresh(cust_msg)
        db.refresh(bot_msg)

        # 5. Đẩy tin xuống điện thoại nếu là kênh Zalo thật
        if conv.channel == "ZALO" and conv.customer and conv.customer.zalo_id:
            await send_zalo_oa_message(conv.customer.zalo_id, bot_response)

        # 6. Bắn sự kiện WebSocket real-time tới tất cả tab web đang mở
        await chat_ws_manager.broadcast_json({
            "event": "NEW_MESSAGE",
            "conversation_id": conv.id,
            "channel": conv.channel,
            "message": {
                "id": cust_msg.id,
                "sender_type": cust_msg.sender_type,
                "sender_name": cust_msg.sender_name,
                "content": cust_msg.content,
                "created_at": cust_msg.created_at.isoformat(),
            },
            "bot_reply": {
                "id": bot_msg.id,
                "sender_type": bot_msg.sender_type,
                "sender_name": bot_msg.sender_name,
                "content": bot_msg.content,
                "created_at": bot_msg.created_at.isoformat(),
            },
            "department_name": target_dept.name if target_dept else "",
            "department_color": target_dept.color if target_dept else "#3b82f6",
        })

        return {
            "id": cust_msg.id,
            "sender_type": cust_msg.sender_type,
            "sender_name": cust_msg.sender_name,
            "content": cust_msg.content,
            "created_at": cust_msg.created_at.isoformat(),
            "bot_reply": {
                "id": bot_msg.id,
                "sender_type": bot_msg.sender_type,
                "sender_name": bot_msg.sender_name,
                "content": bot_msg.content,
                "created_at": bot_msg.created_at.isoformat(),
            },
            "department_id": target_dept.id if target_dept else conv.department_id,
            "department_name": target_dept.name if target_dept else "",
        }
    else:
        # Nhân viên tư vấn Sale nhắn tin thủ công từ Web
        staff_display_name = current_user.full_name or "Chuyên viên tư vấn BĐS"
        new_msg = ZaloMessage(
            conversation_id=conv.id,
            sender_type="STAFF",
            sender_name=staff_display_name,
            content=msg_in.content,
            created_at=now,
        )
        db.add(new_msg)

        conv.is_bot_handling = False
        conv.last_message = msg_in.content
        conv.last_message_at = now
        db.commit()
        db.refresh(new_msg)

        # 🌟 TƯƠNG TÁC 2 CHIỀU ĐA KÊNH: ĐẨY THẲNG CÂU TRẢ LỜI TỪ WEB XUỐNG APP TELEGRAM / ZALO / FACEBOOK
        dispatch_status = None
        target_uid = conv.customer.zalo_id if (conv.customer and conv.customer.zalo_id) else ""
        if conv.channel == "TELEGRAM" and target_uid:
            clean_tg_id = target_uid.replace("tg_", "")
            logger.info(f"📤 Đang đẩy phản hồi của Sale từ Web xuống Telegram cá nhân {clean_tg_id}...")
            dispatch_status = await send_telegram_message(clean_tg_id, f"👨‍💼 <b>[Chuyên viên {staff_display_name}]:</b>\n{msg_in.content}")
        elif conv.channel == "FACEBOOK" and target_uid:
            clean_fb_id = target_uid.replace("fb_", "")
            logger.info(f"📤 Đang đẩy phản hồi của Sale từ Web xuống Facebook Messenger {clean_fb_id}...")
            dispatch_status = await send_facebook_message(clean_fb_id, f"[Sale {staff_display_name}]: {msg_in.content}")
        elif conv.channel == "ZALO" and target_uid:
            logger.info(f"📤 Đang đẩy phản hồi của Sale từ Web xuống Zalo cá nhân {target_uid}...")
            dispatch_status = await send_zalo_oa_message(target_uid, msg_in.content)

        # Bắn WebSocket để đồng bộ các màn hình web khác
        await chat_ws_manager.broadcast_json({
            "event": "NEW_MESSAGE",
            "conversation_id": conv.id,
            "channel": conv.channel,
            "message": {
                "id": new_msg.id,
                "sender_type": new_msg.sender_type,
                "sender_name": new_msg.sender_name,
                "content": new_msg.content,
                "created_at": new_msg.created_at.isoformat(),
            },
            "dispatch_sent": bool(dispatch_status and (dispatch_status.get("ok") or dispatch_status.get("error") == 0)),
        })

        return {
            "id": new_msg.id,
            "sender_type": new_msg.sender_type,
            "sender_name": new_msg.sender_name,
            "content": new_msg.content,
            "created_at": new_msg.created_at.isoformat(),
            "dispatch_status": dispatch_status,
        }


@router.post("/conversations/{conv_id}/bot-reply")
def trigger_bot_reply_to_latest(
    conv_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """Kích hoạt Bot AI trả lời tin nhắn gần nhất trong cuộc trò chuyện"""
    conv = db.query(ZaloConversation).filter(ZaloConversation.id == conv_id).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Không tìm thấy cuộc hội thoại")

    last_msg = (
        db.query(ZaloMessage)
        .filter(ZaloMessage.conversation_id == conv_id)
        .order_by(ZaloMessage.created_at.desc())
        .first()
    )
    if not last_msg:
        raise HTTPException(status_code=400, detail="Chưa có tin nhắn nào trong hội thoại")

    text_lower = last_msg.content.lower().strip()
    replies = (
        db.query(ZaloAutoReply)
        .filter(ZaloAutoReply.is_active == True)
        .order_by(ZaloAutoReply.priority.desc())
        .all()
    )

    matched_rule = None
    for r in replies:
        if r.keyword.lower() in text_lower:
            matched_rule = r
            break

    if matched_rule:
        matched_rule.trigger_count += 1
        bot_response = matched_rule.response_text
        target_dept_type = matched_rule.target_department
    else:
        target_dept_type = DepartmentType.CONSULTATION
        proj_name = conv.customer.interested_project if conv.customer else "Bất Động Sản"
        bot_response = f"Dạ PropAnalytics AI xin hỗ trợ Quý Khách đối với dự án {proj_name}! Chuyên viên phòng nghiệp vụ đang sẵn sàng kết nối tư vấn cho Anh/Chị ạ!"

    now = datetime.now(timezone.utc)
    target_dept = db.query(Department).filter(Department.type == target_dept_type).first()
    if target_dept:
        conv.department_id = target_dept.id
        if conv.customer:
            conv.customer.department_id = target_dept.id

    bot_msg = ZaloMessage(
        conversation_id=conv.id,
        sender_type="BOT",
        sender_name="AI PropAnalytics Bot",
        content=bot_response,
        created_at=now,
    )
    db.add(bot_msg)

    conv.is_bot_handling = True
    conv.last_message = bot_response[:200]
    conv.last_message_at = now
    db.commit()
    db.refresh(bot_msg)

    return {
        "id": bot_msg.id,
        "sender_type": bot_msg.sender_type,
        "sender_name": bot_msg.sender_name,
        "content": bot_msg.content,
        "created_at": bot_msg.created_at.isoformat(),
        "department_id": target_dept.id if target_dept else conv.department_id,
        "department_name": target_dept.name if target_dept else "",
    }


@router.patch("/conversations/{conv_id}/assign")
def assign_department(
    conv_id: int,
    assign_in: AssignIn,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    conv = db.query(ZaloConversation).filter(ZaloConversation.id == conv_id).first()
    if not conv:
        raise HTTPException(status_code=404, detail="Không tìm thấy cuộc hội thoại")

    dept = db.query(Department).filter(Department.id == assign_in.department_id).first()
    if not dept:
        raise HTTPException(status_code=404, detail="Không tìm thấy phòng ban")

    conv.department_id = dept.id
    if conv.customer:
        conv.customer.department_id = dept.id
    db.commit()
    return {"message": f"Đã chuyển hội thoại sang {dept.name}"}


@router.get("/rules")
def get_zalo_rules(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    rules = db.query(ZaloAutoReply).order_by(ZaloAutoReply.priority.desc(), ZaloAutoReply.id.desc()).all()
    return [
        {
            "id": r.id,
            "keyword": r.keyword,
            "response_text": r.response_text,
            "related_project": r.related_project,
            "target_department": r.target_department.value,
            "priority": r.priority,
            "trigger_count": r.trigger_count,
            "is_active": r.is_active,
        }
        for r in rules
    ]


@router.post("/rules", status_code=status.HTTP_201_CREATED)
def create_zalo_rule(
    rule_in: RuleIn,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    rule = ZaloAutoReply(
        keyword=rule_in.keyword.strip(),
        response_text=rule_in.response_text.strip(),
        related_project=rule_in.related_project,
        target_department=rule_in.target_department,
        priority=rule_in.priority,
        is_active=rule_in.is_active,
    )
    db.add(rule)
    db.commit()
    db.refresh(rule)
    return {"id": rule.id, "message": "Đã tạo quy tắc trả lời tự động"}


@router.delete("/rules/{rule_id}")
def delete_zalo_rule(
    rule_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    rule = db.query(ZaloAutoReply).filter(ZaloAutoReply.id == rule_id).first()
    if not rule:
        raise HTTPException(status_code=404, detail="Không tìm thấy quy tắc")
    db.delete(rule)
    db.commit()
    return {"message": "Đã xóa quy tắc"}


@router.get("/departments")
def get_zalo_departments(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    depts = db.query(Department).all()
    return [
        {
            "id": d.id,
            "name": d.name,
            "type": d.type.value,
            "color": d.color,
            "description": d.description,
            "active_leads": db.query(ZaloCustomer).filter(ZaloCustomer.department_id == d.id).count(),
        }
        for d in depts
    ]


@router.post("/simulate")
async def simulate_zalo_message(
    sim_in: SimulateIn,
    db: Session = Depends(get_db),
):
    """
    Giả lập tin nhắn MXH (TikTok, Facebook, Zalo) gửi đến.
    AI tự động bắt từ khóa BĐS ➔ Trả lời giá, tiện ích ➔ Tự động phân luồng phòng ban!
    Bắn WebSocket thời gian thực lên Web.
    """
    res = process_zalo_inquiry(
        db=db,
        zalo_id=sim_in.zalo_id,
        display_name=sim_in.display_name,
        message_text=sim_in.message,
        channel=sim_in.channel or "ZALO",
        phone=sim_in.phone,
    )

    conv_id = res.get("conversation_id")
    bot_reply = res.get("bot_reply", "")
    customer = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == sim_in.zalo_id).first()

    # Bắn WebSocket để khung chat web tự động nhảy tin mới
    if conv_id:
        await chat_ws_manager.broadcast_json({
            "event": "NEW_SIMULATE_MESSAGE",
            "conversation_id": conv_id,
            "channel": sim_in.channel or "ZALO",
            "customer": {
                "id": customer.id if customer else None,
                "name": sim_in.display_name,
                "phone": sim_in.phone or (customer.phone if customer else ""),
                "avatar": customer.avatar_url if customer else None,
                "zalo_id": sim_in.zalo_id,
            },
            "customer_message": {
                "sender_type": "CUSTOMER",
                "sender_name": sim_in.display_name,
                "content": sim_in.message,
                "created_at": datetime.now(timezone.utc).isoformat(),
            },
            "bot_reply": {
                "sender_type": "BOT",
                "sender_name": "PropAnalytics AI",
                "content": bot_reply,
                "created_at": datetime.now(timezone.utc).isoformat(),
            },
            "department_name": res.get("department_name"),
        })

    return res


@router.api_route("/webhook", methods=["GET", "POST", "HEAD", "OPTIONS"])
async def handle_zalo_webhook(
    request: Request,
    db: Session = Depends(get_db),
):
    """
    Cầu nối Webhook đa phương thức (GET, POST, HEAD, OPTIONS):
    - HEAD / OPTIONS: Trả về 200 OK ngay để Zalo 'Kiểm tra' webhook hợp lệ
    - GET: Xác thực challenge từ Zalo Developers
    - POST: Tiếp nhận sự kiện tin nhắn thật từ Zalo OA
    """
    if request.method in ["HEAD", "OPTIONS"]:
        return Response(status_code=200)

    if request.method == "GET":
        params = dict(request.query_params)
        challenge = params.get("challenge") or params.get("hub.challenge")
        if challenge:
            return Response(content=str(challenge), media_type="text/plain", status_code=200)
        return {
            "status": "online",
            "service": "PropAnalytics Zalo OA Webhook Listener",
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "oa_id": settings.ZALO_OA_ID or "Chưa cấu hình",
        }

    try:
        payload = await request.json()
    except Exception:
        payload = {}

    event_name = payload.get("event_name", "")
    logger.info(f"📩 [Zalo Webhook] Nhận event: {event_name}")

    if event_name in ["user_send_text", "user_send_image", "user_send_link"]:
        sender = payload.get("sender", {})
        user_id = str(sender.get("id", ""))
        message_obj = payload.get("message", {})
        msg_text = message_obj.get("text", "") or "[Tin nhắn hình ảnh / tệp đính kèm]"

        if not user_id:
            return {"error": 0, "message": "No sender id"}

        # Lấy thông tin thật từ Zalo Profile
        display_name = "Khách Hàng Zalo"
        avatar_url = "http://localhost:8000/static/avatars/zalo_lhpl.jpg"
        phone = None

        profile = await get_zalo_user_profile(user_id)
        if profile:
            display_name = profile.get("display_name") or display_name
            avatar_url = profile.get("avatar") or avatar_url
            phone = profile.get("phone")

        # Xử lý tin nhắn qua AI BĐS Service
        inquiry_res = process_zalo_inquiry(
            db=db,
            zalo_id=user_id,
            display_name=display_name,
            message_text=msg_text,
            channel="ZALO",
            phone=phone,
        )

        conv_id = inquiry_res.get("conversation_id")
        bot_reply = inquiry_res.get("bot_reply", "")
        customer = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == user_id).first()
        if customer and avatar_url:
            customer.avatar_url = avatar_url
            db.commit()

        # 4. Tự động gọi Zalo OA Open API gửi câu trả lời về điện thoại người nhắn
        if bot_reply and event_name == "user_send_text":
            logger.info(f"🤖 Đang gửi phản hồi AI về Zalo cá nhân {user_id}...")
            await send_zalo_oa_message(user_id, bot_reply)

        # 5. Bắn WebSocket để Web Dashboard cập nhật ngay lập tức
        if conv_id:
            conv = db.query(ZaloConversation).filter(ZaloConversation.id == conv_id).first()
            await chat_ws_manager.broadcast_json({
                "event": "NEW_ZALO_WEBHOOK_MESSAGE",
                "conversation_id": conv_id,
                "channel": "ZALO",
                "customer": {
                    "id": customer.id if customer else None,
                    "name": display_name,
                    "phone": phone or (customer.phone if customer else ""),
                    "avatar": customer.avatar_url if customer else avatar_url,
                    "zalo_id": user_id,
                },
                "customer_message": {
                    "sender_type": "CUSTOMER",
                    "sender_name": display_name,
                    "content": msg_text,
                    "created_at": datetime.now(timezone.utc).isoformat(),
                },
                "bot_reply": {
                    "sender_type": "BOT",
                    "sender_name": "PropAnalytics AI",
                    "content": bot_reply,
                    "created_at": datetime.now(timezone.utc).isoformat(),
                },
                "department_name": inquiry_res.get("department_name"),
            })

    return {"error": 0, "message": "Success"}


@router.get("/config")
def get_zalo_config(current_user: User = Depends(get_current_user)):
    """Lấy trạng thái cấu hình kết nối Zalo OA thật"""
    base_url = settings.WEBHOOK_BASE_URL or "http://localhost:8000"
    return {
        "is_token_configured": bool(settings.ZALO_OA_ACCESS_TOKEN),
        "oa_id": settings.ZALO_OA_ID or "",
        "app_id": settings.ZALO_APP_ID or "",
        "webhook_base_url": base_url,
        "webhook_url": f"{base_url}/api/zalo/webhook",
        "has_app_secret": bool(settings.ZALO_APP_SECRET),
    }


@router.post("/config")
def update_zalo_config(
    cfg: ZaloConfigIn,
    current_user: User = Depends(get_current_user),
):
    """Cập nhật Access Token và link Ngrok/Cloudflare trực tiếp từ giao diện web"""
    if cfg.oa_access_token is not None:
        settings.ZALO_OA_ACCESS_TOKEN = cfg.oa_access_token.strip()
    if cfg.oa_id is not None:
        settings.ZALO_OA_ID = cfg.oa_id.strip()
    if cfg.app_id is not None:
        settings.ZALO_APP_ID = cfg.app_id.strip()
    if cfg.app_secret is not None:
        settings.ZALO_APP_SECRET = cfg.app_secret.strip()
    if cfg.webhook_base_url is not None:
        settings.WEBHOOK_BASE_URL = cfg.webhook_base_url.strip().rstrip("/")

    base_url = settings.WEBHOOK_BASE_URL or "http://localhost:8000"
    return {
        "success": True,
        "message": "Đã lưu cấu hình Zalo OA thành công!",
        "config": {
            "is_token_configured": bool(settings.ZALO_OA_ACCESS_TOKEN),
            "oa_id": settings.ZALO_OA_ID,
            "app_id": settings.ZALO_APP_ID,
            "webhook_url": f"{base_url}/api/zalo/webhook",
        }
    }


@router.post("/webhook/test-dispatch")
async def test_webhook_dispatch(
    test_in: TestWebhookIn,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Giả lập bắn Webhook chuẩn định dạng Zalo OA để kiểm tra demo 2 chiều:
    - AI nhận tin, phân tích dự án & phân luồng
    - Bắn WebSocket lên giao diện Web tức thì
    - Gửi tin phản hồi lại người dùng
    """
    res = process_zalo_inquiry(
        db=db,
        zalo_id="zalo_lehoanphucloc_real",
        display_name=test_in.user_name or "Lê Hoàng Phúc Lộc",
        message_text=test_in.message,
        channel="ZALO",
        phone=test_in.phone or "0346611687",
    )

    conv_id = res.get("conversation_id")
    bot_reply = res.get("bot_reply", "")
    customer = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == "zalo_lehoanphucloc_real").first()

    # Bắn WebSocket
    if conv_id:
        await chat_ws_manager.broadcast_json({
            "event": "NEW_ZALO_WEBHOOK_MESSAGE",
            "conversation_id": conv_id,
            "channel": "ZALO",
            "customer": {
                "id": customer.id if customer else None,
                "name": test_in.user_name,
                "phone": test_in.phone,
                "avatar": "http://localhost:8000/static/avatars/zalo_lhpl.jpg",
                "zalo_id": "zalo_lehoanphucloc_real",
            },
            "customer_message": {
                "sender_type": "CUSTOMER",
                "sender_name": test_in.user_name,
                "content": test_in.message,
                "created_at": datetime.now(timezone.utc).isoformat(),
            },
            "bot_reply": {
                "sender_type": "BOT",
                "sender_name": "PropAnalytics AI",
                "content": bot_reply,
                "created_at": datetime.now(timezone.utc).isoformat(),
            },
            "department_name": res.get("department_name"),
        })

    return {
        "success": True,
        "message": "Đã bắn Webhook Zalo thử nghiệm thành công! Dữ liệu đã đẩy qua WebSocket vào Web Chat.",
        "result": res,
    }


@router.post("/multichannel/sync-3-accounts")
def sync_3_social_accounts(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    """
    Hiển thị trạng thái 3 tài khoản thật đã được import:
    1. Facebook: Lê Hoàng Phúc Lộc (0346611687)
    2. TikTok: iplok180 (@iplokhihi)
    3. Zalo: Lê Hoàng Phúc Lộc (0346611687)
    """
    from app.services.zalo_service import seed_or_refresh_3_social_accounts
    results = seed_or_refresh_3_social_accounts(db)
    return {
        "success": True,
        "message": "3 tài khoản thật (Facebook, TikTok, Zalo) đang hoạt động trong hệ thống!",
        "count": len(results),
        "results": results,
    }
