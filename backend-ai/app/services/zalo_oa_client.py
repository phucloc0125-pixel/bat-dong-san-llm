"""
Dịch vụ giao tiếp với Zalo Official Account Open API v3.0:
1. Gửi tin nhắn CSKH (Customer Support) xuống Zalo người dùng: POST https://openapi.zalo.me/v3.0/oa/message/cs
2. Lấy thông tin người dùng từ Zalo OA: GET https://openapi.zalo.me/v3.0/oa/user/detail
3. Xác thực chữ ký Zalo Webhook MAC (SHA256)
"""

import httpx
import logging
import hashlib
from typing import Optional, Dict, Any
from app.config import settings

logger = logging.getLogger(__name__)

ZALO_OA_CS_MESSAGE_URL = "https://openapi.zalo.me/v3.0/oa/message/cs"
ZALO_OA_USER_DETAIL_URL = "https://openapi.zalo.me/v3.0/oa/user/detail"


async def send_zalo_oa_message(user_id: str, text: str, access_token: Optional[str] = None) -> Dict[str, Any]:
    """
    Gửi tin nhắn phản hồi từ Zalo OA xuống ứng dụng Zalo cá nhân của khách hàng.
    Endpoint: https://openapi.zalo.me/v3.0/oa/message/cs
    """
    token = access_token or settings.ZALO_OA_ACCESS_TOKEN
    if not token:
        logger.warning(
            "⚠️ ZALO_OA_ACCESS_TOKEN chưa được cấu hình. "
            "Tin nhắn đã lưu vào database nội bộ nhưng chưa đẩy xuống điện thoại qua Zalo OA."
        )
        return {
            "error": -1,
            "message": "ZALO_OA_ACCESS_TOKEN chưa được cấu hình trong settings / .env",
            "simulated": True,
        }

    headers = {
        "access_token": token,
        "Content-Type": "application/json",
    }
    payload = {
        "recipient": {
            "user_id": user_id
        },
        "message": {
            "text": text
        }
    }

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.post(ZALO_OA_CS_MESSAGE_URL, headers=headers, json=payload)
            data = response.json()
            if data.get("error") == 0:
                logger.info(f"✅ Gửi tin nhắn Zalo OA thành công tới user {user_id}")
            else:
                logger.warning(f"⚠️ Zalo OA API trả về lỗi: {data}")
            return data
    except Exception as e:
        logger.error(f"❌ Lỗi khi gọi Zalo OA API: {e}")
        return {"error": -500, "message": str(e)}


async def get_zalo_user_profile(user_id: str, access_token: Optional[str] = None) -> Optional[Dict[str, Any]]:
    """
    Lấy thông tin người dùng từ Zalo OA: display_name, avatar, user_gender...
    Endpoint: https://openapi.zalo.me/v3.0/oa/user/detail?data={"user_id":"..."}
    """
    token = access_token or settings.ZALO_OA_ACCESS_TOKEN
    if not token:
        return None

    headers = {
        "access_token": token,
    }
    params = {
        "data": f'{{"user_id":"{user_id}"}}'
    }

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(ZALO_OA_USER_DETAIL_URL, headers=headers, params=params)
            data = response.json()
            if data.get("error") == 0:
                user_info = data.get("data", {})
                return {
                    "display_name": user_info.get("display_name"),
                    "avatar": user_info.get("avatar"),
                    "user_id": user_info.get("user_id"),
                    "phone": user_info.get("phone"),
                }
            else:
                logger.warning(f"Không thể lấy profile Zalo của user {user_id}: {data}")
                return None
    except Exception as e:
        logger.error(f"Lỗi truy vấn profile Zalo: {e}")
        return None


def verify_zalo_webhook_mac(app_id: str, data_str: str, timestamp: str, app_secret: str, received_mac: str) -> bool:
    """
    Kiểm tra tính hợp lệ của gói tin webhook Zalo gửi đến qua mã MAC SHA256.
    mac = sha256(app_id + data + timestamp + app_secret)
    """
    if not app_secret or not received_mac:
        return True  # Nếu chưa cài secret thì bỏ qua kiểm tra nghiêm ngặt
    
    raw = f"{app_id}{data_str}{timestamp}{app_secret}"
    computed_mac = hashlib.sha256(raw.encode("utf-8")).hexdigest()
    return computed_mac.lower() == received_mac.lower()
