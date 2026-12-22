from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
from contextlib import asynccontextmanager
import logging
import os
import asyncio
import httpx

from app.config import settings
from app.database.postgresql import create_tables, SessionLocal
from app.routers import auth, analysis, dashboard, websocket, zalo, telegram, facebook
from app.services.seed_data import seed_initial_data
from app.services.zalo_service import seed_zalo_data
from app.services.telegram_client import set_telegram_webhook, set_telegram_bot_commands

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("🚀 Đang khởi động Backend AI Real Estate Analytics...")
    create_tables()
    logger.info("✅ Database và các bảng đã sẵn sàng")
    
    db = SessionLocal()
    try:
        seed_initial_data(db)
        seed_zalo_data(db)
        logger.info("✅ Khởi tạo tài khoản Admin, dữ liệu BĐS và Trợ lý Zalo OA thành công!")
    except Exception as e:
        logger.warning(f"Seed error: {e}")
    finally:
        db.close()

    # Tự động kích hoạt 2-way Webhook Telegram
    if settings.TELEGRAM_BOT_TOKEN and settings.WEBHOOK_BASE_URL:
        base_url = settings.WEBHOOK_BASE_URL.rstrip("/")
        tg_url = f"{base_url}/api/telegram/webhook"
        try:
            await set_telegram_webhook(tg_url)
            await set_telegram_bot_commands()
            logger.info(f"✅ Tự động kích hoạt Telegram 2-way Webhook & Menu Lệnh: {tg_url}")
        except Exception as e:
            logger.warning(f"Telegram webhook registration error: {e}")

    # Tự động đăng ký Facebook Messenger Webhook & Subscribed Apps
    if settings.FACEBOOK_PAGE_ACCESS_TOKEN:
        try:
            async with httpx.AsyncClient(timeout=10.0) as client:
                res = await client.post(
                    "https://graph.facebook.com/v19.0/me/subscribed_apps",
                    params={
                        "subscribed_fields": "messages,messaging_postbacks,messaging_optins,message_echoes,message_deliveries,message_reads",
                        "access_token": settings.FACEBOOK_PAGE_ACCESS_TOKEN
                    }
                )
                logger.info(f"✅ [Facebook Messenger] Tự động đăng ký Subscribed Apps: {res.json()}")
        except Exception as e:
            logger.warning(f"Facebook subscribed_apps registration error: {e}")
        
    # Khởi động worker đồng bộ tin nhắn Facebook 2 chiều thời gian thực
    fb_worker_task = None
    if settings.FACEBOOK_PAGE_ACCESS_TOKEN:
        from app.services.facebook_worker import start_facebook_sync_worker
        fb_worker_task = asyncio.create_task(start_facebook_sync_worker())
        
    yield
    if fb_worker_task:
        fb_worker_task.cancel()
    logger.info("🛑 Backend đã dừng hoạt động")

app = FastAPI(
    title=settings.APP_NAME,
    description="Hệ thống AI Agent phân tích dữ liệu mạng xã hội cho doanh nghiệp Bất động sản",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS mở toàn diện để trình duyệt không bao giờ bị chặn preflight OPTIONS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(analysis.router)
app.include_router(dashboard.router)
app.include_router(websocket.router)
app.include_router(zalo.router)
app.include_router(telegram.router)
app.include_router(facebook.router)

# Mount static files (avatars, v.v.)
static_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "static")
os.makedirs(static_dir, exist_ok=True)
app.mount("/static", StaticFiles(directory=static_dir), name="static")

@app.get("/")
def root():
    return {
        "status": "online",
        "service": "AI Real Estate Analytics Backend",
        "docs_url": "/docs"
    }

# Zalo Domain Verification Endpoint
ZALO_VERIFICATION_HTML = """<!DOCTYPE html>
<html>
<head>
    <meta name="zalo-platform-site-verification" content="O-23Dk7nA1KUp9mk-hf71GUEmLhh-1eCE3Cr" />
</head>
<body>
O-23Dk7nA1KUp9mk-hf71GUEmLhh-1eCE3Cr
</body>
</html>"""

@app.api_route("/zalo_verifierO-23Dk7nA1KUp9mk-hf71GUEmLhh-1eCE3Cr.html", methods=["GET", "HEAD", "OPTIONS"])
@app.api_route("/O-23Dk7nA1KUp9mk-hf71GUEmLhh-1eCE3Cr.html", methods=["GET", "HEAD", "OPTIONS"])
def zalo_domain_verification(request: Request):
    if request.method in ["HEAD", "OPTIONS"]:
        return Response(status_code=200)
    return HTMLResponse(content=ZALO_VERIFICATION_HTML)
