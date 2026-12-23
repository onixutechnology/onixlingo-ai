import os
import secrets
import logging
from typing import List
from pydantic_settings import BaseSettings, SettingsConfigDict

logger = logging.getLogger("OnixLingo.Config")

_DEFAULT_ORIGINS = (
    "http://localhost:3000,http://127.0.0.1:3000,"
    "http://localhost:3001,http://127.0.0.1:3001,"
    "http://localhost:3002,http://127.0.0.1:3002,"
    "http://localhost:2999,http://127.0.0.1:2999,"
    "http://localhost:5173,http://127.0.0.1:5173,"
    "https://onixlingo.onixu.company,https://www.onixlingo.onixu.company,"
    "https://api.onixlingo.onixu.company,"
    "https://onixlingo-ai.vercel.app,https://onixlingo-ai-nknb.vercel.app"
)


def _parse_origins(raw: str) -> List[str]:
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


class Settings(BaseSettings):
    # --- PROYECTO ---
    PROJECT_NAME: str = "OnixLingo Enterprise"
    API_V1_STR: str = "/api/v1"
    ENVIRONMENT: str = os.getenv("ENVIRONMENT", os.getenv("NODE_ENV", "development")).lower()

    # --- SEGURIDAD (JWT) ---
    SECRET_KEY: str = os.getenv("SECRET_KEY", "")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 8  # 8 días

    # --- BASE DE DATOS ---
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./onixlingo.db")

    # --- IA / GOOGLE CLOUD ---
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    GOOGLE_CLOUD_API_KEY: str = os.getenv("GOOGLE_CLOUD_API_KEY", "")
    GOOGLE_CLIENT_ID: str = os.getenv("GOOGLE_CLIENT_ID", "")

    # --- EMAIL ---
    RESEND_API_KEY: str = os.getenv("RESEND_API_KEY", "")

    # --- PADDLE (Pagos) ---
    PADDLE_API_KEY: str = os.getenv("PADDLE_API_KEY", "")
    PADDLE_WEBHOOK_SECRET: str = os.getenv("PADDLE_WEBHOOK_SECRET", "")
    PADDLE_ENVIRONMENT: str = os.getenv("PADDLE_ENVIRONMENT", "sandbox")

    # --- STRIPE ---
    STRIPE_SECRET_KEY: str = os.getenv("STRIPE_SECRET_KEY", "")

    # --- URLs ---
    FRONTEND_URL: str = os.getenv("FRONTEND_URL", os.getenv("NEXT_PUBLIC_BASE_URL", "https://onixlingo.onixu.company"))

    # --- CORS (DOMINIOS PERMITIDOS) ---
    BACKEND_CORS_ORIGINS: List[str] = _parse_origins(os.getenv("ALLOWED_ORIGINS", _DEFAULT_ORIGINS))
    CORS_ORIGINS: List[str] = _parse_origins(os.getenv("ALLOWED_ORIGINS", _DEFAULT_ORIGINS))

    @property
    def is_production(self) -> bool:
        return self.ENVIRONMENT in ("production", "prod")

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )


settings = Settings()

if not settings.SECRET_KEY:
    if settings.is_production:
        raise RuntimeError("SECRET_KEY environment variable must be set in production.")
    logger.warning("⚠️ SECRET_KEY not set in environment; generating ephemeral development secret.")
    settings.SECRET_KEY = secrets.token_urlsafe(32)
