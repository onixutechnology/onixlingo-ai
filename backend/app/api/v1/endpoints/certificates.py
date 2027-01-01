import hashlib
import hmac
from datetime import datetime, timezone
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.api import deps
from app.config import settings
from app.database import get_db
from app.db import models
from app.services.cert_exam_builder import is_certification_lesson_id

router = APIRouter()


class IssueCertificateRequest(BaseModel):
    lesson_id: str = Field(..., min_length=1, max_length=128)
    lesson_type: str = Field(default="standard", max_length=32)
    language: str = Field(default="en", max_length=16)
    title: str = Field(default="Evaluación OnixLingo", max_length=255)
    score: int = Field(default=0, ge=0, le=100)
    score_label: str = Field(default="Precisión General", max_length=100)
    score_display: str = Field(default="0%", max_length=64)
    cefr_level: str = Field(default="A1", max_length=16)
    xp_earned: int = Field(default=0, ge=0)


def _get_signing_secret() -> bytes:
    raw = (settings.SECRET_KEY or "").strip() or "onixlingo-cert-dev-signing-key"
    return raw.encode("utf-8")


def _compute_tier_label(score: int) -> str:
    if score >= 95:
        return "Excelencia"
    if score >= 85:
        return "Sobresaliente"
    if score >= 70:
        return "Satisfactorio"
    if score >= 50:
        return "Suficiente"
    return "Participación"


def _build_folio(cert_id: int, user_id: int, lesson_id: str, language: str, year: int) -> str:
    seed = f"{cert_id}|{user_id}|{lesson_id}|{language}|{year}".encode("utf-8")
    check = hmac.new(_get_signing_secret(), seed, hashlib.sha256).hexdigest()[:4].upper()
    return f"ONX-{year}-{cert_id:06d}-{check}"


def _compute_signature_hmac(
    folio: str,
    user_id: int,
    lesson_id: str,
    language: str,
    score: int,
    cefr_level: str,
    xp_earned: int,
) -> str:
    canonical = f"{folio}|{user_id}|{lesson_id}|{language}|{score}|{cefr_level}|{xp_earned}".encode("utf-8")
    return hmac.new(_get_signing_secret(), canonical, hashlib.sha256).hexdigest()[:16].upper()


def _resolve_student_name(user: models.User) -> str:
    full_name = (user.full_name or "").strip()
    if full_name:
        return full_name
    username = (user.username or "Estudiante OnixLingo").strip()
    if " " in username:
        return username
    return " ".join(part.capitalize() for part in username.replace("-", "_").split("_") if part) or username


def _ensure_certificates_table(db: Session) -> None:
    models.Certificate.__table__.create(bind=db.get_bind(), checkfirst=True)


def _serialize_certificate(cert: models.Certificate, integrity_verified: bool = True) -> dict:
    base_front = (settings.FRONTEND_URL or "https://onixlingo.onixu.company").rstrip("/")
    return {
        "valid": (not cert.is_revoked) and integrity_verified,
        "integrity_verified": integrity_verified,
        "is_revoked": bool(cert.is_revoked),
        "folio": cert.folio,
        "student_name": cert.student_name,
        "title": cert.title,
        "lesson_id": cert.lesson_id,
        "lesson_type": cert.lesson_type,
        "language": cert.language,
        "score": cert.score,
        "score_label": cert.score_label,
        "score_display": cert.score_display,
        "cefr_level": cert.cefr_level,
        "tier_label": cert.tier_label,
        "xp_earned": cert.xp_earned,
        "signature_code": cert.signature_hmac,
        "signature_status": "Pendiente de firma autógrafa institucional",
        "issued_at": cert.issued_at.isoformat() if cert.issued_at else datetime.now(timezone.utc).isoformat(),
        "verification_url": f"{base_front}/verify/{cert.folio}",
        "downloadable": cert.score >= 80,
    }


@router.post("/issue", summary="Emitir o recuperar el folio permanente de un certificado")
def issue_or_get_certificate(
    payload: IssueCertificateRequest,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(deps.get_current_active_user),
):
    """
    Emite un certificado verificable con folio permanente en base de datos
    vinculado a (user_id, lesson_id, language) y firma HMAC del servidor.
    """
    _ensure_certificates_table(db)

    clean_lang = (payload.language or "en").strip().lower()[:16] or "en"
    clean_lesson = payload.lesson_id.strip()[:128]
    if not is_certification_lesson_id(clean_lesson):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Solo los exámenes finales de certificación emiten certificado oficial.",
        )
    safe_score = max(0, min(100, int(payload.score)))
    student_name = _resolve_student_name(current_user)
    tier_label = _compute_tier_label(safe_score)

    existing: Optional[models.Certificate] = (
        db.query(models.Certificate)
        .filter(
            models.Certificate.user_id == current_user.id,
            models.Certificate.lesson_id == clean_lesson,
            models.Certificate.language == clean_lang,
        )
        .first()
    )

    if existing:
        # Mantiene exactamente el mismo folio permanente; actualiza si mejoró la calificación, nombre o título real
        updated = False
        generic_titles = {
            "Evaluación OnixLingo",
            "Evaluación Ejecutiva OnixLingo",
            "Módulo Completado OnixLingo",
        }
        clean_title = (payload.title or "").strip()[:255]
        if clean_title and clean_title not in generic_titles and existing.title != clean_title:
            existing.title = clean_title
            updated = True
        if safe_score > existing.score:
            existing.score = safe_score
            existing.score_label = payload.score_label[:100]
            existing.score_display = payload.score_display[:64]
            existing.cefr_level = payload.cefr_level[:16]
            existing.tier_label = tier_label
            existing.xp_earned = max(existing.xp_earned, int(payload.xp_earned))
            updated = True
        if student_name and existing.student_name != student_name:
            existing.student_name = student_name
            updated = True
        if updated:
            existing.signature_hmac = _compute_signature_hmac(
                existing.folio,
                existing.user_id,
                existing.lesson_id,
                existing.language,
                existing.score,
                existing.cefr_level,
                existing.xp_earned,
            )
            db.commit()
            db.refresh(existing)
        return _serialize_certificate(existing, integrity_verified=True)

    now_utc = datetime.now(timezone.utc)
    temp_folio = f"PENDING-{current_user.id}-{int(now_utc.timestamp() * 1000)}"
    cert = models.Certificate(
        folio=temp_folio[:48],
        user_id=current_user.id,
        lesson_id=clean_lesson,
        lesson_type=(payload.lesson_type or "standard")[:32],
        language=clean_lang,
        student_name=student_name[:255],
        title=(payload.title or "Evaluación OnixLingo")[:255],
        score=safe_score,
        score_label=(payload.score_label or "Precisión General")[:100],
        score_display=(payload.score_display or f"{safe_score}%")[:64],
        cefr_level=(payload.cefr_level or "A1")[:16],
        tier_label=tier_label,
        xp_earned=max(0, int(payload.xp_earned)),
        signature_hmac="PENDING",
    )
    db.add(cert)
    db.flush()

    permanent_folio = _build_folio(
        cert_id=cert.id,
        user_id=current_user.id,
        lesson_id=clean_lesson,
        language=clean_lang,
        year=now_utc.year,
    )
    cert.folio = permanent_folio
    cert.signature_hmac = _compute_signature_hmac(
        permanent_folio,
        current_user.id,
        clean_lesson,
        clean_lang,
        cert.score,
        cert.cefr_level,
        cert.xp_earned,
    )
    db.commit()
    db.refresh(cert)
    return _serialize_certificate(cert, integrity_verified=True)


@router.get("/verify/{folio}", summary="Verificar públicamente un folio de certificado OnixLingo")
def verify_certificate_folio(folio: str, db: Session = Depends(get_db)):
    """
    Endpoint público (sin login) consultado al escanear el código QR del certificado.
    Comprueba existencia en base de datos, estado y firma HMAC del servidor.
    """
    _ensure_certificates_table(db)

    clean_folio = (folio or "").strip().upper()
    if not clean_folio:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Debes proporcionar un folio válido.",
        )

    cert: Optional[models.Certificate] = (
        db.query(models.Certificate)
        .filter(models.Certificate.folio == clean_folio)
        .first()
    )
    if not cert:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Folio no encontrado en el registro oficial de OnixLingo.",
        )

    expected_hmac = _compute_signature_hmac(
        cert.folio,
        cert.user_id,
        cert.lesson_id,
        cert.language,
        cert.score,
        cert.cefr_level,
        cert.xp_earned,
    )
    integrity_verified = hmac.compare_digest(
        (cert.signature_hmac or "").upper(),
        expected_hmac.upper(),
    )
    return _serialize_certificate(cert, integrity_verified=integrity_verified)


@router.get("/me", summary="Listar certificados emitidos del usuario actual")
def list_my_certificates(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(deps.get_current_active_user),
):
    _ensure_certificates_table(db)
    certs = (
        db.query(models.Certificate)
        .filter(models.Certificate.user_id == current_user.id)
        .order_by(models.Certificate.issued_at.desc())
        .all()
    )
    return [_serialize_certificate(c, integrity_verified=True) for c in certs]
