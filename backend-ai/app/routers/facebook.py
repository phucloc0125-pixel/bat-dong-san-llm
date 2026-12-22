from __future__ import annotations

import logging
from typing import Optional, Dict, Any
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, Request, Response, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database.postgresql import get_db
from app.models.zalo import ZaloCustomer, ZaloConversation, ZaloMessage, Department
from app.services.zalo_service import process_zalo_inquiry
from app.services.facebook_client import send_facebook_message, send_facebook_button_menu
from app.services.command_service import match_command_response
from app.routers.websocket import chat_ws_manager
from app.config import settings

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/facebook", tags=["Facebook Messenger 2-way Bot"])

import re

def clean_html(text: str) -> str:
    """Loại bỏ thẻ HTML như <b>, <i> để tin nhắn trên Facebook Messenger hiển thị sạch đẹp"""
    return re.sub(r'<[^>]+>', '', text)

FB_GREETING_WORDS = ["chào", "chao", "hi", "hello", "alo", "start", "/start", "/menu", "menu", "bắt đầu", "tư vấn", "help", "trợ giúp"]


class FacebookConfigIn(BaseModel):
    page_access_token: Optional[str] = None
    verify_token: Optional[str] = None


class FacebookTestIn(BaseModel):
    sender_name: Optional[str] = "Lê Hoàng Phúc Lộc (Facebook)"
    message: str = "Tôi muốn hỏi bảng giá Masteri Centre Point"
    sender_id: Optional[str] = "8899776655"


@router.get("/webhook")
async def verify_facebook_webhook(request: Request):
    """
    Xác thực Webhook từ Meta for Developers:
    Meta gửi hub.mode, hub.verify_token, hub.challenge
    """
    params = dict(request.query_params)
    mode = params.get("hub.mode")
    token = params.get("hub.verify_token")
    challenge = params.get("hub.challenge")

    if mode == "subscribe" and token == settings.FACEBOOK_VERIFY_TOKEN:
        logger.info("✅ [Facebook Webhook] Xác thực Webhook thành công với Meta!")
        return Response(content=str(challenge), media_type="text/plain", status_code=200)

    logger.warning("❌ [Facebook Webhook] Xác thực Webhook thất bại: Token không khớp!")
    return Response(content="Verification failed", status_code=403)


@router.post("/webhook")
async def facebook_webhook_events(
    request: Request,
    db: Session = Depends(get_db),
):
    """
    Tiếp nhận sự kiện tin nhắn từ Facebook Messenger Webhook:
    - Xử lý câu hỏi mẫu / Ice Breakers: /vinhomes, /masteri, /globalcity, /nhamau...
    - Phản hồi trực tiếp tới Facebook Messenger của khách kèm bong bóng câu hỏi (Quick Replies)
    - Bắn WebSocket thời gian thực lên Web Dashboard
    """
    try:
        body = await request.json()
    except Exception:
        return Response(content="EVENT_RECEIVED", status_code=200)

    if body.get("object") != "page":
        return Response(content="EVENT_RECEIVED", status_code=200)

    for entry in body.get("entry", []):
        for messaging_event in entry.get("messaging", []):
            sender = messaging_event.get("sender", {})
            sender_id = str(sender.get("id", ""))
            message = messaging_event.get("message", {})
            postback = messaging_event.get("postback")

            # Bỏ qua nếu là tin nhắn do chính Bot/Page gửi (is_echo)
            if message.get("is_echo"):
                continue

            # Nhận dạng văn bản từ tin nhắn, nút bấm Ice Breaker hoặc Quick Reply
            trigger_text = ""
            if postback:
                trigger_text = postback.get("payload") or postback.get("title", "")
            elif message.get("quick_reply"):
                trigger_text = message.get("quick_reply", {}).get("payload") or message.get("text", "")
            else:
                trigger_text = message.get("text", "")

            trigger_text = trigger_text.strip()
            if not sender_id or not trigger_text:
                continue

            customer_uid = f"fb_{sender_id}"
            display_name = f"Khách Facebook {sender_id[-4:]}"

            logger.info(f"📩 [Facebook Inbound] Từ {display_name} ({sender_id}): '{trigger_text}'")

            clean_fb_text = trigger_text.lower().strip()

            # 1. Kiểm tra lệnh đặc biệt hoặc các câu hỏi nhanh (Ice Breakers / Quick Replies / Bảng giá / Dự án)
            cmd_match = match_command_response(trigger_text)
            if cmd_match:
                bot_reply, proj_name, target_dept_type = cmd_match

                res = process_zalo_inquiry(
                    db=db,
                    zalo_id=customer_uid,
                    display_name=display_name,
                    message_text=trigger_text,
                    channel="FACEBOOK",
                    phone=None,
                )
                conv_id = res.get("conversation_id")
                customer = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == customer_uid).first()
                if customer:
                    customer.avatar_url = "https://cdn-icons-png.flaticon.com/512/5968/5968764.png"
                    if proj_name != "Chung":
                        customer.interested_project = proj_name
                    target_dept = db.query(Department).filter(Department.type == target_dept_type).first()
                    if target_dept:
                        customer.department_id = target_dept.id
                        conv = db.query(ZaloConversation).filter(ZaloConversation.id == conv_id).first()
                        if conv:
                            conv.department_id = target_dept.id
                    db.commit()

                # Gửi phản hồi lại Facebook Messenger kèm bong bóng câu hỏi nhanh
                if settings.FACEBOOK_PAGE_ACCESS_TOKEN:
                    fb_text = clean_html(bot_reply)
                    await send_facebook_message(sender_id, fb_text, with_quick_replies=True)

                # Bắn WebSocket lên Web
                if conv_id:
                    dept_name = target_dept.name if 'target_dept' in locals() and target_dept else res.get("department_name")
                    await chat_ws_manager.broadcast_json({
                        "event": "NEW_SIMULATE_MESSAGE",
                        "conversation_id": conv_id,
                        "channel": "FACEBOOK",
                        "customer": {
                            "id": customer.id if customer else None,
                            "name": display_name,
                            "phone": f"PSID: {sender_id}",
                            "avatar": "https://cdn-icons-png.flaticon.com/512/5968/5968764.png",
                            "zalo_id": customer_uid,
                        },
                        "customer_message": {
                            "sender_type": "CUSTOMER",
                            "sender_name": display_name,
                            "content": trigger_text,
                            "created_at": datetime.now(timezone.utc).isoformat(),
                        },
                        "bot_reply": {
                            "sender_type": "BOT",
                            "sender_name": "PropAnalytics AI",
                            "content": bot_reply,
                            "created_at": datetime.now(timezone.utc).isoformat(),
                        },
                        "department_name": dept_name,
                    })
                continue

            # 2. Nếu khách gửi lời chào hoặc mở chat: HIỂN THỊ NÚT BẤM CÂU HỎI MẪU NGAY TRONG TIN NHẮN
            if clean_fb_text in FB_GREETING_WORDS or clean_fb_text.startswith("chào") or clean_fb_text.startswith("hello"):
                if settings.FACEBOOK_PAGE_ACCESS_TOKEN:
                    await send_facebook_button_menu(
                        sender_id,
                        f"Dạ em chào {display_name}! Em là Trợ lý AI Bất Động Sản LLM. Anh/Chị đang quan tâm nhu cầu nào dưới đây ạ?"
                    )

                res = process_zalo_inquiry(
                    db=db,
                    zalo_id=customer_uid,
                    display_name=display_name,
                    message_text=trigger_text,
                    channel="FACEBOOK",
                    phone=None,
                )
                conv_id = res.get("conversation_id")
                customer = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == customer_uid).first()
                if customer:
                    customer.avatar_url = "https://cdn-icons-png.flaticon.com/512/5968/5968764.png"
                    db.commit()

                if conv_id:
                    await chat_ws_manager.broadcast_json({
                        "event": "NEW_SIMULATE_MESSAGE",
                        "conversation_id": conv_id,
                        "channel": "FACEBOOK",
                        "customer": {
                            "id": customer.id if customer else None,
                            "name": display_name,
                            "phone": f"PSID: {sender_id}",
                            "avatar": "https://cdn-icons-png.flaticon.com/512/5968/5968764.png",
                            "zalo_id": customer_uid,
                        },
                        "customer_message": {
                            "sender_type": "CUSTOMER",
                            "sender_name": display_name,
                            "content": trigger_text,
                            "created_at": datetime.now(timezone.utc).isoformat(),
                        },
                        "bot_reply": {
                            "sender_type": "BOT",
                            "sender_name": "PropAnalytics AI",
                            "content": "[Đã hiển thị Bảng câu hỏi mẫu dạng nút bấm trên Messenger]",
                            "created_at": datetime.now(timezone.utc).isoformat(),
                        },
                        "department_name": "Phòng Tư Vấn AI",
                    })
                continue

            # 2. Xử lý câu hỏi tự do qua AI Real Estate Service
            res = process_zalo_inquiry(
                db=db,
                zalo_id=customer_uid,
                display_name=display_name,
                message_text=trigger_text,
                channel="FACEBOOK",
                phone=None,
            )

            conv_id = res.get("conversation_id")
            bot_reply = res.get("bot_reply", "")
            customer = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == customer_uid).first()
            if customer:
                customer.avatar_url = "https://cdn-icons-png.flaticon.com/512/5968/5968764.png"
                db.commit()

            # 1. Gửi phản hồi AI về Messenger của khách kèm bong bóng chọn nhanh
            if bot_reply and settings.FACEBOOK_PAGE_ACCESS_TOKEN:
                await send_facebook_message(sender_id, clean_html(bot_reply), with_quick_replies=True)

            # 2. Bắn WebSocket lên Web
            if conv_id:
                await chat_ws_manager.broadcast_json({
                    "event": "NEW_SIMULATE_MESSAGE",
                    "conversation_id": conv_id,
                    "channel": "FACEBOOK",
                    "customer": {
                        "id": customer.id if customer else None,
                        "name": display_name,
                        "phone": f"PSID: {sender_id}",
                        "avatar": "https://cdn-icons-png.flaticon.com/512/5968/5968764.png",
                        "zalo_id": customer_uid,
                    },
                    "customer_message": {
                        "sender_type": "CUSTOMER",
                        "sender_name": display_name,
                        "content": trigger_text,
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

    return Response(content="EVENT_RECEIVED", status_code=200)


@router.get("/config")
def get_facebook_config():
    base_url = settings.WEBHOOK_BASE_URL.rstrip("/")
    return {
        "webhook_url": f"{base_url}/api/facebook/webhook",
        "verify_token": settings.FACEBOOK_VERIFY_TOKEN,
        "is_token_configured": bool(settings.FACEBOOK_PAGE_ACCESS_TOKEN),
    }


@router.post("/config")
def update_facebook_config(cfg: FacebookConfigIn):
    if cfg.page_access_token is not None:
        settings.FACEBOOK_PAGE_ACCESS_TOKEN = cfg.page_access_token.strip()
    if cfg.verify_token is not None:
        settings.FACEBOOK_VERIFY_TOKEN = cfg.verify_token.strip()

    base_url = settings.WEBHOOK_BASE_URL.rstrip("/")
    return {
        "success": True,
        "message": "Đã lưu cấu hình Facebook Messenger thành công!",
        "config": {
            "webhook_url": f"{base_url}/api/facebook/webhook",
            "verify_token": settings.FACEBOOK_VERIFY_TOKEN,
            "is_token_configured": bool(settings.FACEBOOK_PAGE_ACCESS_TOKEN),
        },
    }


@router.post("/test-dispatch")
async def test_facebook_dispatch(
    test_in: FacebookTestIn,
    db: Session = Depends(get_db),
):
    """
    Bắn thử Webhook Facebook Messenger chuẩn định dạng Meta để kiểm tra demo 2 chiều
    """
    customer_uid = f"fb_{test_in.sender_id}"
    cmd_match = match_command_response(test_in.message)
    if cmd_match:
        bot_reply, proj_name, target_dept_type = cmd_match
    else:
        res = process_zalo_inquiry(
            db=db,
            zalo_id=customer_uid,
            display_name=test_in.sender_name or "Lê Hoàng Phúc Lộc (FB)",
            message_text=test_in.message,
            channel="FACEBOOK",
            phone=None,
        )
        bot_reply = res.get("bot_reply", "")
        proj_name = "Masteri Centre Point"
        target_dept_type = "CONSULTATION"

    return {
        "success": True,
        "message": "Đã bắn Webhook Facebook thành công!",
        "bot_reply": bot_reply,
    }
