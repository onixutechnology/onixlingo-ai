import csv
import io
import logging
from datetime import datetime, timedelta
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, EmailStr
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.api.deps import get_current_active_user
from app.database import get_db
from app.db import models

logger = logging.getLogger("OnixLingo.B2B")
router = APIRouter()


class CorporateLeadRequest(BaseModel):
    companyName: str
    contactName: str
    email: EmailStr
    phone: str
    licenses: int = 15
    tier: str = "executive"
    implementationDate: str = "inmediato"
    notes: Optional[str] = ""
    costPerMonthFinal: Optional[float] = None


class AssignLicensePayload(BaseModel):
    user_ids: List[str]
    languages: Optional[List[str]] = None


def _require_b2b_access(user: models.User):
    role = (user.role or "student").lower()
    if role not in ("admin", "manager", "corporate"):
        raise HTTPException(status_code=403, detail="Se requiere acceso corporativo o administrativo.")


@router.post("/corporate-lead")
def submit_corporate_lead(payload: CorporateLeadRequest, db: Session = Depends(get_db)):
    """Registra una solicitud comercial B2B, la guarda en auditoría y notifica por correo vía Resend."""
    import html
    import os

    try:
        details = (
            f"B2B Lead | Empresa: {payload.companyName} | Contacto: {payload.contactName} "
            f"| Email: {payload.email} | Tel: {payload.phone} | Licencias: {payload.licenses} "
            f"| Tier: {payload.tier} | Inicio: {payload.implementationDate} "
            f"| Estimado/mes: {payload.costPerMonthFinal} | Notas: {payload.notes or ''}"
        )
        db.add(models.SystemAuditLog(action="B2B_CORPORATE_LEAD", details=details))
        db.commit()
    except Exception as e:
        db.rollback()
        logger.error(f"Error guardando lead corporativo: {e}")
        raise HTTPException(status_code=500, detail="No se pudo registrar la solicitud.")

    email_sent = False
    resend_key = os.getenv("RESEND_API_KEY")
    if resend_key:
        try:
            import resend
            resend.api_key = resend_key
            sales_email = os.getenv("B2B_SALES_EMAIL", "soporte@onixu.company")
            safe_company = html.escape(payload.companyName)
            safe_contact = html.escape(payload.contactName)
            safe_email = html.escape(str(payload.email))
            safe_phone = html.escape(payload.phone)
            safe_tier = html.escape(payload.tier.upper())
            safe_impl = html.escape(payload.implementationDate)
            safe_notes = html.escape(payload.notes or "Sin notas adicionales")
            est_str = f"${payload.costPerMonthFinal:,.0f} MXN/mes" if payload.costPerMonthFinal is not None else "Por cotizar"

            resend.Emails.send({
                "from": "OnixLingo B2B <soporte@onixu.company>",
                "to": sales_email,
                "subject": f"Nueva Cotización B2B: {safe_company} ({payload.licenses} licencias {safe_tier})",
                "html": (
                    f"<h2>Nueva Solicitud Corporativa B2B</h2>"
                    f"<p><strong>Empresa:</strong> {safe_company}</p>"
                    f"<p><strong>Contacto:</strong> {safe_contact}</p>"
                    f"<p><strong>Correo:</strong> {safe_email}</p>"
                    f"<p><strong>Teléfono:</strong> {safe_phone}</p>"
                    f"<p><strong>Plan:</strong> {safe_tier} | <strong>Licencias:</strong> {payload.licenses}</p>"
                    f"<p><strong>Inicio:</strong> {safe_impl} | <strong>Estimado:</strong> {est_str}</p>"
                    f"<p><strong>Notas:</strong> {safe_notes}</p>"
                ),
            })

            resend.Emails.send({
                "from": "OnixLingo B2B <soporte@onixu.company>",
                "to": str(payload.email),
                "subject": f"Recibimos tu solicitud de cotización - {safe_company} | OnixLingo",
                "html": (
                    f"<h2>Hola {safe_contact},</h2>"
                    f"<p>Hemos recibido la solicitud formal de cotización para <strong>{safe_company}</strong> "
                    f"({payload.licenses} licencias <strong>{safe_tier}</strong>, estimado {est_str}).</p>"
                    f"<p>Nuestro equipo comercial de Onixu Technology se pondrá en contacto contigo a la brevedad.</p>"
                ),
            })
            email_sent = True
        except Exception as mail_err:
            logger.error(f"Error enviando correo B2B vía Resend: {mail_err}")

    return {
        "status": "success",
        "email_sent": email_sent,
        "message": "Solicitud corporativa registrada correctamente. Un asesor se pondrá en contacto contigo.",
    }


@router.get("/companies/{company_id}")
def get_company_detail(
    company_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_user),
):
    _require_b2b_access(current_user)
    seven_days_ago = datetime.utcnow() - timedelta(days=7)
    total_employees = db.query(func.count(models.User.id)).filter(models.User.is_active == True).scalar() or 0
    active_7d = (
        db.query(func.count(models.User.id))
        .filter(models.User.is_active == True, models.User.last_activity_at >= seven_days_ago)
        .scalar()
        or 0
    )
    licenses_count = db.query(func.count(models.User.id)).filter(models.User.is_pro == True).scalar() or 0
    completed_progress = db.query(func.count(models.Progress.id)).filter(models.Progress.status == "completed").scalar() or 0
    total_progress = db.query(func.count(models.Progress.id)).scalar() or 1

    return {
        "id": company_id,
        "name": "OnixLingo Corporate" if company_id == "demo" else company_id.title(),
        "slug": company_id,
        "domain": "onixu.company",
        "plan_tier": "titanium",
        "is_active": True,
        "max_seats": max(50, licenses_count + 10),
        "country_code": "MX",
        "timezone": "America/Mexico_City",
        "logo_url": None,
        "created_at": datetime.utcnow().isoformat(),
        "updated_at": datetime.utcnow().isoformat(),
        "total_employees": total_employees,
        "active_learners_7d": active_7d,
        "avg_lesson_completion_pct": round((completed_progress / total_progress) * 100, 1),
        "mandatory_completion_pct": round((completed_progress / total_progress) * 100, 1),
        "top_weakness_categories": ["Speaking Fluency", "Executive Vocabulary", "Negotiation Tone"],
        "total_ai_tokens_used": 0,
        "licenses_count": licenses_count,
    }


@router.get("/companies/{company_id}/employees")
def get_company_employees(
    company_id: str,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_user),
):
    _require_b2b_access(current_user)
    if (current_user.role or "student").lower() not in ("admin", "manager"):
        raise HTTPException(status_code=403, detail="Solo administradores o gerentes corporativos pueden consultar empleados.")
    query = db.query(models.User)
    if search:
        like_term = f"%{search.strip()}%"
        query = query.filter((models.User.username.ilike(like_term)) | (models.User.email.ilike(like_term)))

    total = query.count()
    users = query.order_by(models.User.id.desc()).offset((page - 1) * page_size).limit(page_size).all()

    items = []
    for u in users:
        completed = sum(1 for p in (u.progress or []) if p.status == "completed")
        total_u = max(len(u.progress or []), 1)
        items.append({
            "user_id": str(u.id),
            "username": u.username,
            "email": u.email or "",
            "department": "Executive" if (u.tier or "free") in ("executive", "titanium") else "General",
            "role": u.role or "student",
            "language": "en",
            "cefr_level": "B2" if u.is_pro else "A2",
            "lesson_completion_pct": round((completed / total_u) * 100, 1),
            "streak_days": u.streak_days or 0,
            "top_weaknesses": [],
            "last_active_at": u.last_activity_at.isoformat() if u.last_activity_at else None,
        })

    return {"items": items, "total": total, "page": page, "page_size": page_size}


@router.post("/companies/{company_id}/licenses/assign")
def assign_licenses(
    company_id: str,
    payload: AssignLicensePayload,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_user),
):
    _require_b2b_access(current_user)
    if getattr(current_user, "role", "student") != "admin":
        raise HTTPException(status_code=403, detail="Solo administradores pueden asignar licencias.")
    int_ids = [int(uid) for uid in payload.user_ids if str(uid).isdigit()]
    if int_ids:
        db.query(models.User).filter(models.User.id.in_(int_ids)).update(
            {models.User.is_pro: True, models.User.tier: "executive"},
            synchronize_session=False,
        )
        db.commit()
    seats_used = db.query(func.count(models.User.id)).filter(models.User.is_pro == True).scalar() or 0
    return {"seats_used": seats_used, "seats_total": max(50, seats_used + 10)}


@router.delete("/companies/{company_id}/licenses/{user_id}")
def revoke_license(
    company_id: str,
    user_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_user),
):
    _require_b2b_access(current_user)
    if getattr(current_user, "role", "student") != "admin":
        raise HTTPException(status_code=403, detail="Solo administradores pueden revocar licencias.")
    target = db.query(models.User).filter(models.User.id == user_id).first()
    if not target:
        raise HTTPException(status_code=404, detail="Usuario no encontrado.")
    target.is_pro = False
    target.tier = "free"
    db.commit()
    return {"status": "success"}


@router.post("/companies/{company_id}/analytics/refresh")
def refresh_company_analytics(
    company_id: str,
    current_user: models.User = Depends(get_current_active_user),
):
    _require_b2b_access(current_user)
    return {"status": "refreshed", "company_id": company_id}


@router.get("/companies/{company_id}/reports/employees.csv")
def export_employees_csv(
    company_id: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_user),
):
    _require_b2b_access(current_user)
    if (current_user.role or "student").lower() not in ("admin", "manager"):
        raise HTTPException(status_code=403, detail="Solo administradores o gerentes corporativos pueden exportar reportes.")
    users = db.query(models.User).order_by(models.User.id.asc()).limit(500).all()
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["user_id", "username", "email", "role", "tier", "streak_days", "eloquence_points"])
    for u in users:
        writer.writerow([u.id, u.username, u.email or "", u.role, u.tier, u.streak_days or 0, u.eloquence_points or 0])
    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename=employees_{company_id}.csv"},
    )
