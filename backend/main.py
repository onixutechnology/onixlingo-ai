from dotenv import load_dotenv
load_dotenv()

import asyncio
import logging
import os
import time
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session

# --- IMPORTACIONES LOCALES ---
from app.config import settings
from app.database import create_db, get_db, SessionLocal
from app.db import models
from app.services.scheduler_service import cron_loop

# --- IMPORTAMOS LOS ROUTERS ---
from app.api.v1.endpoints import (
    auth,
    users,
    lessons,
    voclessons,
    progress,
    ai,
    speech,
    chess_ws,
    billing,
    avatar,
    exercises,
    admin,
    broadcast_ws,
    push,
    b2b,
    certificates,
)
from app.api.v1.endpoints import chess as chess_endpoints

_MAINTENANCE_CACHE = {"value": False, "expires_at": 0.0}
_MAINTENANCE_TTL_SECONDS = 30.0


def invalidate_maintenance_cache():
    _MAINTENANCE_CACHE["expires_at"] = 0.0


def _is_maintenance_active() -> bool:
    now = time.monotonic()
    if now < _MAINTENANCE_CACHE["expires_at"]:
        return _MAINTENANCE_CACHE["value"]

    db = SessionLocal()
    try:
        m_mode = db.query(models.GlobalSetting).filter(
            models.GlobalSetting.key == "maintenance_mode"
        ).first()
        active = bool(m_mode and m_mode.value.lower() == "true")
        _MAINTENANCE_CACHE["value"] = active
        _MAINTENANCE_CACHE["expires_at"] = now + _MAINTENANCE_TTL_SECONDS
        return active
    finally:
        db.close()


@asynccontextmanager
async def lifespan(app: FastAPI):
    logging.basicConfig(
        format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
        level=logging.INFO,
    )
    logger = logging.getLogger("OnixLingo.Core")
    enable_scheduler = os.getenv("ENABLE_SCHEDULER", "true").lower() == "true"
    cron_task = asyncio.create_task(cron_loop()) if enable_scheduler else None
    try:
        create_db()
        logger.info("[DB] Base de datos conectada y esquemas sincronizados.")
    except Exception as e:
        logger.critical(f"[DB] Error critico al conectar DB: {e}")
    yield
    if cron_task:
        cron_task.cancel()
    logger.info("[SYSTEM] Apagando sistema OnixLingo...")


app = FastAPI(
    title=settings.PROJECT_NAME,
    description="OnixLingo Enterprise LMS API",
    version="8.0.0-titanium",
    docs_url=None if settings.is_production else "/docs",
    redoc_url=None if settings.is_production else "/redoc",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS", "HEAD"],
    allow_headers=["*"],
    expose_headers=["*"],
)


@app.middleware("http")
async def maintenance_middleware(request: Request, call_next):
    path = request.url.path
    if (
        path.startswith("/api/v1/")
        and not path.startswith("/api/v1/admin")
        and not path.startswith("/api/v1/auth/login")
        and not path.startswith("/api/v1/webhooks")
        and not path.startswith("/api/v1/billing/webhook")
    ):
        if _is_maintenance_active():
            return JSONResponse(
                status_code=503,
                content={"detail": "La plataforma se encuentra en mantenimiento programado. Vuelve pronto."},
            )

    return await call_next(request)


# Alias verificado para compatibilidad si Paddle apunta a /api/v1/webhooks/paddle
@app.post("/api/v1/webhooks/paddle", tags=["Payments"], include_in_schema=False)
async def paddle_webhook_alias(request: Request, db: Session = Depends(get_db)):
    return await billing.paddle_webhook(request=request, db=db)


# 🔗 CONEXIÓN DE RUTAS (ROUTERS)
os.makedirs("static/campaigns", exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")

app.include_router(auth.router, prefix="/api/v1/auth", tags=["Authentication"])
app.include_router(users.router, prefix="/api/v1/users", tags=["Users Profile"])
app.include_router(progress.router, prefix="/api/v1/progress", tags=["Analytics & Progress"])
app.include_router(lessons.router, prefix="/api/v1/lessons", tags=["Lessons"])
app.include_router(voclessons.router, prefix="/api/v1/voclessons", tags=["Vocab Lessons"])
app.include_router(ai.router, prefix="/api/v1/ai", tags=["AI Engine"])
app.include_router(speech.router, prefix="/api/v1/speech", tags=["Speech Analysis"])
app.include_router(chess_endpoints.router, prefix="/api/v1/chess", tags=["Chess Academy"])
app.include_router(billing.router, prefix="/api/v1/billing", tags=["Billing & Subscriptions"])
app.include_router(avatar.router, prefix="/api/v1/avatar", tags=["AI Avatar Engine"])
app.include_router(exercises.router, prefix="/api/v1/exercises", tags=["Exercises"])
app.include_router(admin.router, prefix="/api/v1/admin", tags=["Admin Panel"])
app.include_router(push.router, prefix="/api/v1/push", tags=["Web Push"])
app.include_router(b2b.router, prefix="/api/v1/b2b", tags=["B2B Corporate"])
app.include_router(certificates.router, prefix="/api/v1/certificates", tags=["Certificates"])

# ⚡ WEBSOCKETS
app.include_router(chess_ws.router, prefix="/ws/chess/matches", tags=["WebSockets"])
app.include_router(broadcast_ws.router, prefix="/ws/broadcast", tags=["WebSockets"])


@app.get("/", tags=["System"])
@app.head("/", include_in_schema=False)
def health_check():
    return {
        "system": "OnixLingo Enterprise Kernel",
        "status": "OPERATIONAL 🟢",
        "version": "Titanium 8.0",
        "domain_check": "Verified",
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8022, reload=True)
