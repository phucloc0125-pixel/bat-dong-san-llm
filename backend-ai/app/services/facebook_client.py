from __future__ import annotations

import logging
from typing import Optional, Dict, Any, List
import httpx
from app.config import settings

logger = logging.getLogger(__name__)

GRAPH_API_BASE = "https://graph.facebook.com/v19.0"

# Các nút phản hồi nhanh (Quick Replies) xuất hiện trên Facebook Messenger
DEFAULT_FACEBOOK_QUICK_REPLIES = [
    {"content_type": "text", "title": "🏢 Bảng giá Vinhomes", "payload": "/vinhomes"},
    {"content_type": "text", "title": "💎 Bảng giá Masteri", "payload": "/masteri"},
    {"content_type": "text", "title": "🏙️ The Global City", "payload": "/globalcity"},
    {"content_type": "text", "title": "🚗 Xem nhà mẫu", "payload": "/nhamau"},
    {"content_type": "text", "title": "💳 Gói vay 0%", "payload": "/chinhsach"},
    {"content_type": "text", "title": "👨‍💼 Gặp Sale", "payload": "/hotro"},
]


async def send_facebook_message(
    recipient_id: str,
    text: str,
    quick_replies: Optional[List[Dict[str, Any]]] = None,
    with_quick_replies: bool = True
) -> Optional[Dict[str, Any]]:
    """
    Gửi tin nhắn phản hồi từ hệ thống PropAnalytics xuống Messenger Facebook của khách hàng.
    Kèm các nút chọn nhanh (Quick Replies).
    """
    token = settings.FACEBOOK_PAGE_ACCESS_TOKEN
    if not token:
        logger.warning("⚠️ FACEBOOK_PAGE_ACCESS_TOKEN chưa được cấu hình.")
        return None

    clean_id = recipient_id.replace("fb_", "")
    url = f"{GRAPH_API_BASE}/me/messages?access_token={token}"

    message_obj: Dict[str, Any] = {"text": text}
    if quick_replies is not None:
        message_obj["quick_replies"] = quick_replies
    elif with_quick_replies:
        message_obj["quick_replies"] = DEFAULT_FACEBOOK_QUICK_REPLIES

    payload = {
        "recipient": {"id": clean_id},
        "message": message_obj,
        "messaging_type": "RESPONSE",
    }

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.post(url, json=payload)
            data = resp.json()
            logger.info(f"📤 [Facebook Outbound] Kết quả gửi tới PSID {clean_id}: {data}")
            return data
    except Exception as e:
        logger.error(f"❌ [Facebook Outbound] Lỗi gửi tin Facebook: {e}")
        return None


async def send_facebook_button_menu(
    recipient_id: str,
    intro_text: Optional[str] = None
) -> Optional[Dict[str, Any]]:
    """
    Gửi tin nhắn chứa các nút câu hỏi dạng Menu mẫu nổi bật (Button Template) trên Facebook Messenger:
    - Bảng giá Vinhomes Grand Park
    - Bảng giá Masteri Centre Point
    - Đăng ký xem nhà mẫu thực tế
    """
    token = settings.FACEBOOK_PAGE_ACCESS_TOKEN
    if not token:
        logger.warning("⚠️ FACEBOOK_PAGE_ACCESS_TOKEN chưa được cấu hình.")
        return None

    clean_id = recipient_id.replace("fb_", "")
    url = f"{GRAPH_API_BASE}/me/messages?access_token={token}"

    text = intro_text or "Dạ em chào Anh/Chị! Em là Trợ lý AI BĐS Phúc Lộc Land. Anh/Chị đang quan tâm câu hỏi hoặc nhu cầu nào dưới đây ạ?"

    payload = {
        "recipient": {"id": clean_id},
        "message": {
            "attachment": {
                "type": "template",
                "payload": {
                    "template_type": "button",
                    "text": text,
                    "buttons": [
                        {
                            "type": "postback",
                            "title": "Tôi muốn hỏi giá Vinhomes",
                            "payload": "/vinhomes"
                        },
                        {
                            "type": "postback",
                            "title": "Tôi muốn hỏi giá Masteri",
                            "payload": "/masteri"
                        },
                        {
                            "type": "postback",
                            "title": "Tôi muốn xem nhà mẫu",
                            "payload": "/nhamau"
                        }
                    ]
                }
            }
        },
        "messaging_type": "RESPONSE",
    }

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.post(url, json=payload)
            data = resp.json()
            logger.info(f"📤 [Facebook Button Menu] Kết quả gửi menu nút bấm tới PSID {clean_id}: {data}")
            return data
    except Exception as e:
        logger.error(f"❌ [Facebook Button Menu] Lỗi gửi menu nút bấm: {e}")
        return None
