from datetime import datetime, timezone
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
from pydantic import ValidationError
from sqlalchemy.orm import Session
import logging

from app.config import settings
from app.core.security import resolve_user_from_payload
from app.database import get_db
from app.db import models

logger = logging.getLogger("OnixLingo.Auth")

oauth2_scheme = OAuth2PasswordBearer(tokenUrl=f"{settings.API_V1_STR}/auth/login")


def is_subscription_active(user: models.User) -> bool:
    """Checks whether the user's paid tier has not expired."""
    tier = (user.tier or "free").lower()
    if tier == "free" and not user.is_pro:
        return False
    if user.valid_until is not None:
        now = datetime.now(timezone.utc)
        valid_until = user.valid_until
        if valid_until.tzinfo is None:
            valid_until = valid_until.replace(tzinfo=timezone.utc)
        if valid_until < now:
            return False
    return bool(user.is_pro or tier in ("pro", "executive", "titanium"))


def get_current_user(
    db: Session = Depends(get_db),
    token: str = Depends(oauth2_scheme),
) -> models.User:
    """Valida el token JWT y recupera el usuario de la DB."""
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        if payload.get("sub") is None:
            logger.error("❌ Token inválido: No contiene 'sub'")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Credenciales no válidas (sin sub)",
                headers={"WWW-Authenticate": "Bearer"},
            )
        if payload.get("type", "access") != "access":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Tipo de token no válido para autenticación",
                headers={"WWW-Authenticate": "Bearer"},
            )
    except (JWTError, ValidationError) as e:
        logger.error(f"❌ Error al decodificar JWT: {e}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="No se pudieron validar las credenciales",
            headers={"WWW-Authenticate": "Bearer"},
        )

    user = resolve_user_from_payload(db, payload)
    if not user:
        logger.warning("⚠️ Usuario de token no encontrado en DB.")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuario no encontrado o sesión inválida",
        )

    return user


def get_current_active_user(
    current_user: models.User = Depends(get_current_user),
) -> models.User:
    if not current_user.is_active:
        raise HTTPException(status_code=400, detail="Usuario inactivo")
    return current_user


def get_current_pro_user(
    current_user: models.User = Depends(get_current_active_user),
) -> models.User:
    """Verifica que el usuario tenga una suscripción activa (Pro, Executive o Titanium)."""
    if getattr(current_user, "role", "student") == "admin":
        return current_user
    tier = (current_user.tier or "free").lower()
    if not is_subscription_active(current_user) or tier not in ("pro", "executive", "titanium"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Esta acción requiere una suscripción OnixPro activa.",
        )
    return current_user


def get_current_executive_user(
    current_user: models.User = Depends(get_current_active_user),
) -> models.User:
    """Verifica que el usuario tenga una suscripción Executive o Titanium activa."""
    if getattr(current_user, "role", "student") == "admin":
        return current_user
    tier = (current_user.tier or "free").lower()
    if not is_subscription_active(current_user) or tier not in ("executive", "titanium"):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="La conversación libre con IA (Speech Tutor) requiere la suscripción EXECUTIVE activa.",
        )
    return current_user


def get_current_admin_user(
    current_user: models.User = Depends(get_current_active_user),
) -> models.User:
    """Verifica que el usuario tenga el rol de 'admin'."""
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Acceso denegado. Se requieren privilegios de Administrador.",
        )
    return current_user
