from pydantic_settings import BaseSettings
from typing import List
import json


class Settings(BaseSettings):
    SECRET_KEY: str = "super-secret-key-for-development-only-change-in-prod"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 10080  # 7 days
    DATABASE_URL: str = "sqlite+aiosqlite:///./realestate_analytics.db"
    APP_NAME: str = "AI Real Estate Analytics"
    DEBUG: bool = True
    CORS_ORIGINS: str = '["http://localhost:5173","http://localhost:3000"]'

    # Zalo Official Account & Developer API Settings
    ZALO_OA_ACCESS_TOKEN: str = ""
    ZALO_OA_REFRESH_TOKEN: str = ""
    ZALO_OA_ID: str = ""
    ZALO_APP_ID: str = "459426481377360847"
    ZALO_APP_SECRET: str = ""
    ZALO_WEBHOOK_SECRET: str = ""
    WEBHOOK_BASE_URL: str = "https://obtain-nine-practical-moves.trycloudflare.com"

    # Telegram Bot 2-way Settings
    TELEGRAM_BOT_TOKEN: str = ""  # Dien token trong file .env
    TELEGRAM_BOT_USERNAME: str = "phucloc_bds_bot"

    # Facebook Messenger Settings
    FACEBOOK_PAGE_ACCESS_TOKEN: str = ""  # Dien token trong file .env
    FACEBOOK_VERIFY_TOKEN: str = "propanalytics_fb_verify_token_2026"
    FACEBOOK_PAGE_ID: str = "1470069869520388"
    FACEBOOK_PAGE_NAME: str = "Bất Động Sản LLM"

    @property
    def cors_origins_list(self) -> List[str]:
        try:
            return json.loads(self.CORS_ORIGINS)
        except Exception:
            return ["http://localhost:5173", "http://localhost:3000"]

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()
