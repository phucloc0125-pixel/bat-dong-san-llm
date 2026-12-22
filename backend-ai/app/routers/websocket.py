from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.routers.analysis import analysis_progress
import asyncio
import json
import logging
from typing import List, Dict, Any

logger = logging.getLogger(__name__)

router = APIRouter(tags=["WebSocket"])


class ChatConnectionManager:
    """Quản lý các kết nối WebSocket cho giao diện Trực Chat Zalo Assistant."""

    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
        logger.info(f"🔌 WebSocket Zalo Chat kết nối mới. Tổng: {len(self.active_connections)}")

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
            logger.info(f"🔌 WebSocket Zalo Chat đã ngắt kết nối. Còn lại: {len(self.active_connections)}")

    async def broadcast_json(self, data: Dict[str, Any]):
        """Gửi dữ liệu tin nhắn / cập nhật trạng thái tới toàn bộ client web đang mở."""
        message_text = json.dumps(data, ensure_ascii=False)
        disconnected = []
        for connection in self.active_connections:
            try:
                await connection.send_text(message_text)
            except Exception as e:
                logger.warning(f"Lỗi gửi tin qua WebSocket: {e}")
                disconnected.append(connection)
        for dead_conn in disconnected:
            self.disconnect(dead_conn)


chat_ws_manager = ChatConnectionManager()


@router.websocket("/ws/zalo")
async def websocket_zalo_chat(websocket: WebSocket):
    """
    WebSocket thời gian thực kết nối giao diện Web với Backend.
    Nhận tin nhắn mới từ Zalo OA Webhook và tự động nhảy tin lên khung chat web ngay tức khắc!
    """
    await chat_ws_manager.connect(websocket)
    try:
        # Gửi thông điệp chào mừng và xác nhận kết nối
        await websocket.send_text(json.dumps({
            "event": "CONNECTED",
            "message": "Đã kết nối thành công tới WebSocket Zalo Assistant"
        }, ensure_ascii=False))

        while True:
            # Lắng nghe ping / tin nhắn từ client để giữ kết nối sống
            data = await websocket.receive_text()
            try:
                msg = json.loads(data)
                if msg.get("action") == "ping":
                    await websocket.send_text(json.dumps({"event": "pong"}))
            except Exception:
                pass
    except WebSocketDisconnect:
        chat_ws_manager.disconnect(websocket)
    except Exception as e:
        logger.warning(f"WebSocket Zalo Chat exception: {e}")
        chat_ws_manager.disconnect(websocket)


@router.websocket("/ws/progress/{analysis_id}")
async def websocket_progress(websocket: WebSocket, analysis_id: int):
    await websocket.accept()
    try:
        while True:
            progress = analysis_progress.get(analysis_id, {"progress": 0, "stage": "Đang kết nối..."})
            await websocket.send_text(json.dumps(progress))
            if progress.get("done") or progress.get("error"):
                await asyncio.sleep(1)
                break
            await asyncio.sleep(0.7)
    except WebSocketDisconnect:
        pass
    except Exception:
        pass
