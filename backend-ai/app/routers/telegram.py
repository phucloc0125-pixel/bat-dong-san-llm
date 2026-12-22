from __future__ import annotations

import logging
from typing import Optional, Dict, Any
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, Request, Response
from sqlalchemy.orm import Session

from app.database.postgresql import get_db
from app.models.zalo import ZaloCustomer, ZaloConversation, ZaloMessage, Department
from app.services.zalo_service import process_zalo_inquiry
from app.services.telegram_client import (
    send_telegram_message,
    send_telegram_inline_menu,
    answer_telegram_callback_query,
    set_telegram_webhook,
    set_telegram_bot_commands,
)
from app.services.command_service import match_command_response, MENU_TEXT
from app.routers.websocket import chat_ws_manager
from app.config import settings

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/telegram", tags=["Telegram 2-way Bot"])

GREETING_WORDS = ["chào", "chao", "hi", "hello", "alo", "start", "/start", "/menu", "menu", "bắt đầu", "tư vấn", "help", "trợ giúp"]


@router.api_route("/webhook", methods=["GET", "POST", "HEAD"])
async def telegram_webhook(
    request: Request,
    db: Session = Depends(get_db),
):
    """
    Tiếp nhận sự kiện Webhook thời gian thực từ Telegram:
    - Hỗ trợ các nút bấm cảm ứng (Inline Buttons & Reply Keyboard)
    - Người dùng chỉ cần CHẠM VÀO CÂU HỎI là bot trả lời ngay, KHÔNG CẦN GÕ LỆNH!
    """
    if request.method in ["GET", "HEAD"]:
        return {"status": "online", "service": "Telegram Webhook Listener", "bot": settings.TELEGRAM_BOT_USERNAME}

    try:
        data = await request.json()
    except Exception:
        return {"ok": False, "error": "Invalid JSON"}

    # 1. Xử lý khi khách bấm nút cảm ứng Inline Button
    callback_query = data.get("callback_query")
    if callback_query:
        cb_id = callback_query.get("id")
        cb_data = callback_query.get("data", "")
        cb_message = callback_query.get("message", {})
        chat = cb_message.get("chat", {})
        chat_id = str(chat.get("id", ""))
        from_user = callback_query.get("from", {})

        await answer_telegram_callback_query(cb_id)

        first_name = from_user.get("first_name", "")
        last_name = from_user.get("last_name", "")
        username = from_user.get("username", "")
        display_name = f"{first_name} {last_name}".strip() or (f"@{username}" if username else f"Khách Telegram {chat_id[-4:]}")
        customer_uid = f"tg_{chat_id}"
        text = cb_data

        logger.info(f"🔘 [Telegram Button Click] Từ {display_name} ({chat_id}): '{text}'")
    else:
        message = data.get("message") or data.get("edited_message")
        if not message:
            return {"ok": True, "note": "No message in update"}

        chat = message.get("chat", {})
        chat_id = str(chat.get("id", ""))
        from_user = message.get("from", {})
        text = (message.get("text") or "").strip()

        if not chat_id or not text:
            return {"ok": True, "note": "No text or chat_id"}

        first_name = from_user.get("first_name", "")
        last_name = from_user.get("last_name", "")
        username = from_user.get("username", "")
        display_name = f"{first_name} {last_name}".strip() or (f"@{username}" if username else f"Khách Telegram {chat_id[-4:]}")
        customer_uid = f"tg_{chat_id}"

        logger.info(f"📩 [Telegram Inbound] Từ {display_name} ({chat_id}): '{text}'")

    # Nếu người dùng gửi lời chào hoặc bắt đầu: GỬI NGAY MENU NÚT BẤM CÂU HỎI
    clean_text = text.lower().strip()
    if clean_text in GREETING_WORDS:
        await send_telegram_inline_menu(
            chat_id,
            f"Dạ chào mừng <b>{display_name}</b> đến với Kênh Tư Vấn BĐS Phúc Lộc Land!\n\n"
            "Em là Trợ lý AI PropAnalytics hỗ trợ 24/7.\n"
            "Anh/Chị hãy <b>chạm vào câu hỏi cần tư vấn bên dưới</b> nhé:"
        )

        res = process_zalo_inquiry(
            db=db,
            zalo_id=customer_uid,
            display_name=display_name,
            message_text=text,
            channel="TELEGRAM",
            phone=None,
        )
        conv_id = res.get("conversation_id")
        customer = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == customer_uid).first()
        if customer:
            customer.avatar_url = "https://cdn-icons-png.flaticon.com/512/2111/2111646.png"
            db.commit()

        if conv_id:
            await chat_ws_manager.broadcast_json({
                "event": "NEW_SIMULATE_MESSAGE",
                "conversation_id": conv_id,
                "channel": "TELEGRAM",
                "customer": {
                    "id": customer.id if customer else None,
                    "name": display_name,
                    "phone": f"Telegram: @{username}" if username else f"ID: {chat_id}",
                    "avatar": "https://cdn-icons-png.flaticon.com/512/2111/2111646.png",
                    "zalo_id": customer_uid,
                },
                "customer_message": {
                    "sender_type": "CUSTOMER",
                    "sender_name": display_name,
                    "content": text,
                    "created_at": datetime.now(timezone.utc).isoformat(),
                },
                "bot_reply": {
                    "sender_type": "BOT",
                    "sender_name": "PropAnalytics AI",
                    "content": "[Đã hiển thị Bảng câu hỏi mẫu trực tiếp cho khách chọn]",
                    "created_at": datetime.now(timezone.utc).isoformat(),
                },
                "department_name": "Phòng Tư Vấn AI",
            })
        return {"ok": True}

    # 2. Kiểm tra câu hỏi bấm nút hoặc từ khóa nhanh
    cmd_match = match_command_response(text)
    if cmd_match:
        bot_reply, proj_name, target_dept_type = cmd_match

        res = process_zalo_inquiry(
            db=db,
            zalo_id=customer_uid,
            display_name=display_name,
            message_text=text,
            channel="TELEGRAM",
            phone=None,
        )
        conv_id = res.get("conversation_id")
        customer = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == customer_uid).first()
        if customer:
            customer.avatar_url = "https://cdn-icons-png.flaticon.com/512/2111/2111646.png"
            if proj_name != "Chung":
                customer.interested_project = proj_name
            target_dept = db.query(Department).filter(Department.type == target_dept_type).first()
            if target_dept:
                customer.department_id = target_dept.id
                conv = db.query(ZaloConversation).filter(ZaloConversation.id == conv_id).first()
                if conv:
                    conv.department_id = target_dept.id
            db.commit()

        # Gửi trả lời kèm bàn phím nút bấm
        await send_telegram_message(chat_id, bot_reply, with_keyboard=True)

        if conv_id:
            dept_name = target_dept.name if 'target_dept' in locals() and target_dept else res.get("department_name")
            await chat_ws_manager.broadcast_json({
                "event": "NEW_SIMULATE_MESSAGE",
                "conversation_id": conv_id,
                "channel": "TELEGRAM",
                "customer": {
                    "id": customer.id if customer else None,
                    "name": display_name,
                    "phone": f"Telegram: @{username}" if username else f"ID: {chat_id}",
                    "avatar": "https://cdn-icons-png.flaticon.com/512/2111/2111646.png",
                    "zalo_id": customer_uid,
                },
                "customer_message": {
                    "sender_type": "CUSTOMER",
                    "sender_name": display_name,
                    "content": text,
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
        return {"ok": True}

    # 3. Câu hỏi tự do qua AI
    res = process_zalo_inquiry(
        db=db,
        zalo_id=customer_uid,
        display_name=display_name,
        message_text=text,
        channel="TELEGRAM",
        phone=None,
    )
    conv_id = res.get("conversation_id")
    bot_reply = res.get("bot_reply", "")
    customer = db.query(ZaloCustomer).filter(ZaloCustomer.zalo_id == customer_uid).first()

    if bot_reply:
        await send_telegram_message(chat_id, bot_reply, with_keyboard=True)

    if conv_id:
        await chat_ws_manager.broadcast_json({
            "event": "NEW_SIMULATE_MESSAGE",
            "conversation_id": conv_id,
            "channel": "TELEGRAM",
            "customer": {
                "id": customer.id if customer else None,
                "name": display_name,
                "phone": f"Telegram: @{username}" if username else f"ID: {chat_id}",
                "avatar": customer.avatar_url if customer and customer.avatar_url else "https://cdn-icons-png.flaticon.com/512/2111/2111646.png",
                "zalo_id": customer_uid,
            },
            "customer_message": {
                "sender_type": "CUSTOMER",
                "sender_name": display_name,
                "content": text,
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

    return {"ok": True}


@router.post("/set-webhook")
async def trigger_set_webhook():
    base_url = settings.WEBHOOK_BASE_URL.rstrip("/")
    target_url = f"{base_url}/api/telegram/webhook"
    success_wh = await set_telegram_webhook(target_url)
    success_cmd = await set_telegram_bot_commands()
    return {
        "success": success_wh and success_cmd,
        "webhook_url": target_url,
        "bot_username": settings.TELEGRAM_BOT_USERNAME,
        "commands_set": success_cmd,
    }
