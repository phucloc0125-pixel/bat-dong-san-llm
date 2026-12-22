from __future__ import annotations

import logging
from typing import Optional, Dict, Any, List
import httpx
from app.config import settings

logger = logging.getLogger(__name__)

TELEGRAM_API_BASE = "https://api.telegram.org"

# Bàn phím nút bấm cảm ứng cố định bên dưới khung gõ chữ (Reply Keyboard)
DEFAULT_TELEGRAM_KEYBOARD = {
    "keyboard": [
        [{"text": "🏢 Bảng giá Vinhomes Grand Park"}, {"text": "💎 Bảng giá Masteri Centre Point"}],
        [{"text": "🏙️ Dự án The Global City"}, {"text": "🚗 Đăng ký xem nhà mẫu"}],
        [{"text": "💳 Chính sách vay 0%"}, {"text": "👨‍💼 Gặp chuyên viên Sale"}]
    ],
    "resize_keyboard": True,
    "one_time_keyboard": False,
}

# Bàn phím nút bấm cảm ứng nằm ngay trong tin nhắn (Inline Keyboard)
INLINE_MENU_KEYBOARD = {
    "inline_keyboard": [
        [
            {"text": "🏢 Bảng giá Vinhomes Grand Park", "callback_data": "/vinhomes"},
        ],
        [
            {"text": "💎 Bảng giá Masteri Centre Point", "callback_data": "/masteri"},
        ],
        [
            {"text": "🏙️ Dự án The Global City", "callback_data": "/globalcity"},
        ],
        [
            {"text": "🚗 Đăng ký xem nhà mẫu thực tế", "callback_data": "/nhamau"},
        ],
        [
            {"text": "💳 Chính sách vay 0% lãi suất", "callback_data": "/chinhsach"},
            {"text": "👨‍💼 Gặp chuyên viên Sale", "callback_data": "/hotro"},
        ]
    ]
}


async def send_telegram_message(
    chat_id: str | int,
    text: str,
    reply_markup: Optional[Dict[str, Any]] = None,
    with_keyboard: bool = True
) -> Optional[Dict[str, Any]]:
    """
    Gửi tin nhắn phản hồi từ hệ thống PropAnalytics xuống trực tiếp app Telegram trên điện thoại của khách hàng.
    """
    token = settings.TELEGRAM_BOT_TOKEN
    if not token:
        logger.warning("⚠️ TELEGRAM_BOT_TOKEN chưa được cấu hình.")
        return None

    url = f"{TELEGRAM_API_BASE}/bot{token}/sendMessage"
    payload: Dict[str, Any] = {
        "chat_id": chat_id,
        "text": text,
        "parse_mode": "HTML",
    }

    if reply_markup is not None:
        payload["reply_markup"] = reply_markup
    elif with_keyboard:
        payload["reply_markup"] = DEFAULT_TELEGRAM_KEYBOARD

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.post(url, json=payload)
            data = resp.json()
            if not data.get("ok"):
                payload.pop("parse_mode", None)
                retry_resp = await client.post(url, json=payload)
                data = retry_resp.json()

            logger.info(f"📤 [Telegram Outbound] Kết quả gửi tới chat {chat_id}: {data.get('ok')}")
            return data
    except Exception as e:
        logger.error(f"❌ [Telegram Outbound] Lỗi kết nối Telegram API: {e}")
        return None


async def send_telegram_inline_menu(chat_id: str | int, intro_text: Optional[str] = None) -> Optional[Dict[str, Any]]:
    """
    Gửi tin nhắn kèm danh sách nút bấm cảm ứng (Inline Buttons) trực tiếp trong khung chat Telegram.
    """
    text = intro_text or (
        "Dạ chào mừng Quý Khách đến với <b>Kênh Hỗ Trợ BĐS Phúc Lộc Land</b>!\n\n"
        "Em là Trợ lý AI PropAnalytics hỗ trợ 24/7. Quý Khách hãy <b>chạm vào câu hỏi bên dưới</b> để nhận thông tin ngay nhé:"
    )
    return await send_telegram_message(chat_id, text, reply_markup=INLINE_MENU_KEYBOARD)


async def answer_telegram_callback_query(callback_query_id: str, text: Optional[str] = None):
    """Xác nhận callback query để tắt trạng thái loading trên nút bấm Telegram"""
    token = settings.TELEGRAM_BOT_TOKEN
    if not token:
        return
    url = f"{TELEGRAM_API_BASE}/bot{token}/answerCallbackQuery"
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            await client.post(url, json={"callback_query_id": callback_query_id, "text": text or ""})
    except Exception:
        pass


async def set_telegram_webhook(webhook_url: str) -> bool:
    token = settings.TELEGRAM_BOT_TOKEN
    if not token:
        return False
    url = f"{TELEGRAM_API_BASE}/bot{token}/setWebhook"
    params = {"url": webhook_url}
    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            resp = await client.post(url, json=params)
            data = resp.json()
            logger.info(f"🔗 [Telegram Set Webhook] {webhook_url} -> {data}")
            return bool(data.get("ok"))
    except Exception as e:
        logger.error(f"❌ [Telegram Set Webhook] Lỗi: {e}")
        return False


async def set_telegram_bot_commands() -> bool:
    token = settings.TELEGRAM_BOT_TOKEN
    if not token:
        return False
    url = f"{TELEGRAM_API_BASE}/bot{token}/setMyCommands"
    commands = [
        {"command": "menu", "description": "📋 Danh mục câu hỏi & lệnh hỗ trợ BĐS"},
        {"command": "vinhomes", "description": "🏢 Bảng giá Vinhomes Grand Park"},
        {"command": "masteri", "description": "💎 Bảng giá Masteri Centre Point"},
        {"command": "globalcity", "description": "🏙️ Dự án The Global City"},
        {"command": "nhamau", "description": "🚗 Đăng ký xem nhà mẫu thực tế"},
        {"command": "chinhsach", "description": "💳 Chính sách vay & ưu đãi 0%"},
        {"command": "hotro", "description": "👨‍💼 Kết nối chuyên viên Sale"},
    ]
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.post(url, json={"commands": commands})
            data = resp.json()
            logger.info(f"⚙️ [Telegram Set Commands] Kết quả đăng ký menu lệnh: {data.get('ok')}")
            return bool(data.get("ok"))
    except Exception as e:
        logger.error(f"❌ [Telegram Set Commands] Lỗi: {e}")
        return False
