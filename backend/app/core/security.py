from datetime import datetime, timedelta
from typing import Optional, Union, Any

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
from passlib.context import CryptContext
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.db.models import User

pwd_context = CryptContext(schemes=["argon2", "bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifica si la contraseña plana coincide con el hash de la DB."""
    if not hashed_password or hashed_password.startswith("OAUTH_LOGIN"):
        return False
    try:
        return pwd_context.verify(plain_password, hashed_password)
    except Exception:
        return False


def get_password_hash(password: str) -> str:
    """Genera un hash seguro para guardar en la DB."""
    return pwd_context.hash(password)


def create_access_token(
    subject: Union[str, Any],
    expires_delta: Optional[timedelta] = None,
    token_type: str = "access",
    user_id: Optional[int] = None,
) -> str:
    """Crea el JWT usando la clave unificada de settings."""
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)

    to_encode: dict[str, Any] = {
        "sub": str(subject),
        "type": token_type,
        "exp": expire,
    }
    if user_id is not None:
        to_encode["uid"] = user_id

    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


def resolve_user_from_payload(db: Session, payload: dict) -> Optional[User]:
    """Resuelve al usuario desde un payload JWT validado de tipo acceso."""
    token_type = payload.get("type", "access")
    if token_type != "access":
        return None

    uid = payload.get("uid")
    if isinstance(uid, int):
        return db.query(User).filter(User.id == uid).first()

    token_sub = payload.get("sub")
    if token_sub is None:
        return None

    token_sub_str = str(token_sub)
    user = db.query(User).filter(User.username == token_sub_str).first()
    if not user:
        user = db.query(User).filter(User.email == token_sub_str).first()
    if not user and token_sub_str.isdigit():
        user = db.query(User).filter(User.id == int(token_sub_str)).first()
    return user


def get_current_user(db: Session = Depends(get_db), token: str = Depends(oauth2_scheme)) -> User:
    """Extrae y valida el token comprobando contra la base de datos."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="No se pudieron validar las credenciales",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        if payload.get("sub") is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    user = resolve_user_from_payload(db, payload)
    if user is None:
        raise credentials_exception

    return user
