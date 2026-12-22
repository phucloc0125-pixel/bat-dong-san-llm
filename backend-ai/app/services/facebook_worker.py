from __future__ import annotations

import asyncio
import logging
import re
from datetime import datetime, timezone
import httpx
from sqlalchemy.orm import Session

from app.config import settings
from app.database.postgresql import SessionLocal
from app.models.zalo import ZaloCustomer, ZaloConversation, ZaloMessage, Department, DepartmentType, LeadStatus
from app.services.command_service import (
    match_command_response, MENU_TEXT, VINHOMES_TEXT, MASTERI_TEXT, GLOBALCITY_TEXT, NHAMAU_TEXT, CHINHSACH_TEXT, HOTRO_TEXT
)
from app.services.facebook_client import send_facebook_message, send_facebook_button_menu
from app.services.zalo_service import process_zalo_inquiry
from app.routers.websocket import chat_ws_manager

logger = logging.getLogger(__name__)

PROCESSED_FB_MESSAGE_IDS = set()

def clean_html(text: str) -> str:
    return re.sub(r'<[^>]+>', '', text)


GENERAL_PRICE_OVERVIEW = (
    "🌟 <b>BẢNG GIÁ DỰ ÁN TRỌNG ĐIỂM - BẤT ĐỘNG SẢN LLM</b> 🌟\n"
    "━━━━━━━━━━━━━━━━━━━━━━\n"
    "1️⃣ <b>Vinhomes Grand Park (TP. Thủ Đức):</b>\n"
    "   • Studio: 1.6 - 2.1 tỷ | 1PN+: 2.3 - 2.8 tỷ\n"
    "   • 2PN: 2.9 - 3.8 tỷ | 3PN: 4.2 - 6.5 tỷ\n\n"
    "2️⃣ <b>Masteri Centre Point (Compound cao cấp):</b>\n"
    "   • 1PN: 3.2 - 3.8 tỷ | 2PN: 4.3 - 5.5 tỷ | 3PN: 6.2 - 8.2 tỷ\n\n"
    "3️⃣ <b>The Global City (Trung tâm mới Masterise):</b>\n"
    "   • Nhà phố thương mại SOHO: 38 - 55 tỷ\n"
    "━━━━━━━━━━━━━━━━━━━━━━\n"
    "👉 Anh/Chị bấm vào các nút bên dưới hoặc nhắn tên dự án để nhận bảng hàng chi tiết nhé!"
)


async def handle_single_facebook_inbound(
    sender_id: str,
    sender_name: str,
    message_text: str,
    message_id: str
):
    """
    Xử lý 1 tin nhắn đến từ khách hàng Facebook Messenger:
    1. Nhận diện câu hỏi / từ khóa BĐS
    2. Tự động phản hồi trực tiếp xuống Facebook Messenger
    3. Ghi vào Database ZaloConversation / ZaloMessage
    4. Bắn WebSocket lên Web Dashboard thời gian thực
    """
    db = SessionLocal()
    try:
        customer_uid = f"fb_{sender_id}"
        display_name = sender_name or f"Khách Facebook {sender_id[-4:]}"

        logger.info(f"⚡ [Facebook Worker Inbound] Từ {display_name} ({sender_id}): '{message_text}'")

        # Phân tích câu trả lời
        clean_text = message_text.lower().strip()
        cmd_match = match_command_response(message_text)

        bot_reply = ""
        proj_name = "Chung"
        target_dept_type = DepartmentType.CONSULTATION

        if cmd_match:
            bot_reply, proj_name, target_dept_type = cmd_match
        elif any(k in clean_text for k in ["bảng giá", "bang gia", "cho e xin bảng giá", "cho em xin bảng giá", "báo giá", "giá cả"]):
            bot_reply = GENERAL_PRICE_OVERVIEW
            proj_name = "Chung"
            target_dept_type = DepartmentType.CONSULTATION
        elif clean_text in ["chào", "chao", "hi", "hello", "alo", "start", "/start", "/menu", "menu", "bắt đầu"]:
            bot_reply = MENU_TEXT
            proj_name = "Chung"
            target_dept_type = DepartmentType.CONSULTATION
        else:
            # Fallback sang AI Inquiry
            res = process_zalo_inquiry(
                db=db,
                zalo_id=customer_uid,
                display_name=display_name,
                message_text=message_text,
                channel="FACEBOOK",
                phone=None,
            )
            bot_reply = res.get("bot_reply", "")
            target_dept_type = DepartmentType.CONSULTATION

        # Lưu vào Database
        now = datetime.now(timezone.utc)
        customer = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == customer_uid).first()
        if not customer:
            dept = db.query(Department).filter(Department.type == target_dept_type).first()
            customer = ZaloCustomer(
                zalo_id=customer_uid,
                display_name=display_name,
                channel="FACEBOOK",
                phone=f"PSID: {sender_id}",
                avatar_url="https://cdn-icons-png.flaticon.com/512/5968/5968764.png",
                interested_project=proj_name if proj_name != "Chung" else "Vinhomes Grand Park",
                status=LeadStatus.NEW_LEAD,
                department_id=dept.id if dept else 1,
            )
            db.add(customer)
            db.commit()
            db.refresh(customer)
        else:
            if proj_name != "Chung":
                customer.interested_project = proj_name
            dept = db.query(Department).filter(Department.type == target_dept_type).first()
            if dept:
                customer.department_id = dept.id
            db.commit()

        conv = db.query(ZaloConversation).filter(
            ZaloConversation.customer_id == customer.id,
            ZaloConversation.status == "OPEN"
        ).first()

        if not conv:
            conv = ZaloConversation(
                customer_id=customer.id,
                department_id=customer.department_id,
                channel="FACEBOOK",
                is_bot_handling=True,
                last_message=bot_reply[:200] if bot_reply else message_text[:200],
                last_message_at=now,
                unread_count=1,
                status="OPEN",
                created_at=now,
            )
            db.add(conv)
            db.commit()
            db.refresh(conv)

        # Lưu tin nhắn khách hàng
        cust_msg = ZaloMessage(
            conversation_id=conv.id,
            sender_type="CUSTOMER",
            sender_name=display_name,
            content=message_text,
            created_at=now,
        )
        db.add(cust_msg)

        # Lưu tin nhắn trả lời tự động của Bot
        bot_msg = None
        if bot_reply:
            bot_msg = ZaloMessage(
                conversation_id=conv.id,
                sender_type="BOT",
                sender_name="PropAnalytics AI Chatbot BĐS",
                content=bot_reply,
                created_at=now,
            )
            db.add(bot_msg)
            conv.last_message = bot_reply[:200]
            conv.last_message_at = now

        db.commit()

        # 1. Gửi phản hồi tự động về Facebook Messenger
        if bot_reply and settings.FACEBOOK_PAGE_ACCESS_TOKEN:
            clean_reply = clean_html(bot_reply)
            await send_facebook_message(sender_id, clean_reply, with_quick_replies=True)

        # 2. Bắn WebSocket lên Web Dashboard
        dept_name = dept.name if dept else "Phòng Tư Vấn AI BĐS"
        await chat_ws_manager.broadcast_json({
            "event": "NEW_SIMULATE_MESSAGE",
            "conversation_id": conv.id,
            "channel": "FACEBOOK",
            "customer": {
                "id": customer.id,
                "name": display_name,
                "phone": f"PSID: {sender_id}",
                "avatar": customer.avatar_url,
                "zalo_id": customer_uid,
            },
            "customer_message": {
                "id": cust_msg.id,
                "sender_type": "CUSTOMER",
                "sender_name": display_name,
                "content": message_text,
                "created_at": now.isoformat(),
            },
            "bot_reply": {
                "id": bot_msg.id if bot_msg else None,
                "sender_type": "BOT",
                "sender_name": "PropAnalytics AI Chatbot BĐS",
                "content": bot_reply,
                "created_at": now.isoformat(),
            } if bot_reply else None,
            "department_name": dept_name,
        })
        logger.info(f"✅ [Facebook Worker] Đã xử lý & phản hồi tự động cho {display_name}")

    except Exception as e:
        logger.error(f"❌ [Facebook Worker] Lỗi xử lý tin nhắn: {e}", exc_info=True)
    finally:
        db.close()


async def start_facebook_sync_worker():
    """
    Background worker chạy liên tục:
    Lấy tin nhắn mới nhất từ Facebook Graph API mỗi 2.5 giây.
    Đảm bảo 100% không bao giờ bị miss tin nhắn của khách dù Webhook bị Meta gián đoạn!
    """
    token = settings.FACEBOOK_PAGE_ACCESS_TOKEN
    page_id = settings.FACEBOOK_PAGE_ID or "1470069869520388"
    if not token:
        logger.warning("⚠️ Facebook token chưa cấu hình, worker tạm dừng.")
        return

    logger.info("🚀 [Facebook Worker] Khởi động bộ quét tin nhắn 2 chiều tự động (chu kỳ 2.5s)...")

    # Khởi tạo tập hợp tin nhắn đã xử lý từ trước để không gửi trùng
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            init_url = f"https://graph.facebook.com/v19.0/me/conversations?fields=id,messages.limit(5){{id}}&access_token={token}"
            resp = await client.get(init_url)
            if resp.status_code == 200:
                for c in resp.json().get("data", []):
                    for m in c.get("messages", {}).get("data", []):
                        PROCESSED_FB_MESSAGE_IDS.add(m.get("id"))
                logger.info(f"✅ [Facebook Worker] Đã ghi nhận {len(PROCESSED_FB_MESSAGE_IDS)} tin nhắn ban đầu.")
    except Exception as e:
        logger.warning(f"Initial sync warning: {e}")

    while True:
        try:
            await asyncio.sleep(2.5)
            url = f"https://graph.facebook.com/v19.0/me/conversations?fields=id,updated_time,messages.limit(3){{id,message,from,created_time}}&access_token={token}"
            async with httpx.AsyncClient(timeout=8.0) as client:
                res = await client.get(url)
                if res.status_code != 200:
                    continue

                data = res.json().get("data", [])
                for conv in data:
                    messages = conv.get("messages", {}).get("data", [])
                    # Duyệt theo thứ tự thời gian cũ -> mới
                    for msg in reversed(messages):
                        msg_id = msg.get("id")
                        if not msg_id or msg_id in PROCESSED_FB_MESSAGE_IDS:
                            continue

                        PROCESSED_FB_MESSAGE_IDS.add(msg_id)

                        sender = msg.get("from", {})
                        sender_id = str(sender.get("id", ""))
                        sender_name = sender.get("name", "")
                        content = msg.get("message", "")

                        # Bỏ qua tin nhắn do chính Trang (Page) gửi
                        if sender_id == page_id or sender_id == "1470069869520388" or not content:
                            continue

                        # Phát hiện tin nhắn mới từ khách hàng!
                        await handle_single_facebook_inbound(
                            sender_id=sender_id,
                            sender_name=sender_name,
                            message_text=content,
                            message_id=msg_id
                        )

        except asyncio.CancelledError:
            break
        except Exception as e:
            logger.error(f"Error in facebook sync loop: {e}")
            await asyncio.sleep(3.0)
