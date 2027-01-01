import copy
import json
import logging
import re
from pathlib import Path
from fastapi import APIRouter, HTTPException, status, Query, Path as PathParam, Depends
from sqlalchemy.orm import Session
from app.api.v1.endpoints.lessons import LessonContent
from app.api.deps import get_current_active_user, is_subscription_active
from app.database import get_db
from app.db.models import Lesson
from app.services.cert_exam_builder import build_vocab_cert_exam

logger = logging.getLogger("OnixLingo.VocabDelivery")

router = APIRouter()

CURRENT_FILE = Path(__file__).resolve()
APP_ROOT = CURRENT_FILE.parents[4]

VOCAB_DIR = (APP_ROOT / "app" / "voclessons" / "lessons").resolve()
ALLOWED_LANGS = {"en", "fr", "zh"}
SAFE_ID_RE = re.compile(r"^[A-Za-z0-9_-]+$")
CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"]


def _load_raw_vocab_payload(source_id: str, lang: str, db: Session) -> dict | None:
    """Carga la lección completa de vocabulario (50 parejas) priorizando el idioma solicitado."""
    filename = f"{source_id}.json"
    lang_file = (VOCAB_DIR / lang / filename).resolve() if lang != "en" else (VOCAB_DIR / filename).resolve()
    root_file = (VOCAB_DIR / filename).resolve()

    # 1. En disco primero para garantizar que fr/zh/en tengan las 50 parejas de su idioma real
    if lang_file.is_relative_to(VOCAB_DIR) and lang_file.exists():
        with open(lang_file, "r", encoding="utf-8") as f:
            return json.load(f)

    # 2. Buscar en DB por idioma exacto (y luego fallback 'en')
    try:
        db_lesson = db.query(Lesson).filter(
            Lesson.lesson_id == source_id,
            Lesson.language == lang,
            Lesson.category == "vocab",
        ).first()
        if not db_lesson and lang != "en":
            db_lesson = db.query(Lesson).filter(
                Lesson.lesson_id == source_id,
                Lesson.language == "en",
                Lesson.category == "vocab",
            ).first()
        if db_lesson and isinstance(db_lesson.content_json, dict):
            return copy.deepcopy(db_lesson.content_json)
    except Exception as db_err:
        logger.warning(f"⚠️ Error consultando vocabulario en DB ({source_id}): {db_err}")

    # 3. Fallback a inglés en disco
    fallback_en = (VOCAB_DIR / "en" / filename).resolve()
    for candidate in (fallback_en, root_file):
        if candidate.is_relative_to(VOCAB_DIR) and candidate.exists():
            with open(candidate, "r", encoding="utf-8") as f:
                return json.load(f)

    return None


@router.get("/{lesson_id}", response_model=LessonContent)
async def get_vocab_lesson(
    lesson_id: str = PathParam(..., title="ID de la lección de vocabulario"),
    lang: str = Query("en", description="Idioma"),
    db: Session = Depends(get_db),
    current_user=Depends(get_current_active_user),
):
    if lang not in ALLOWED_LANGS or not SAFE_ID_RE.match(lesson_id):
        raise HTTPException(status_code=400, detail="Parámetros de lección inválidos.")

    user_tier = (current_user.tier or "free").lower()
    is_admin = getattr(current_user, "role", "student") == "admin"
    has_paid = is_subscription_active(current_user)

    mod_num: int | None = None
    cat_prefix: str | None = None
    is_vocab_cert = lesson_id.endswith("_mod_cert")
    if "_mod_" in lesson_id:
        cat_prefix, mod_tail = lesson_id.rsplit("_mod_", 1)
        if not is_vocab_cert:
            try:
                mod_num = int(mod_tail.split("-")[0])
            except Exception:
                mod_num = None

    if not is_admin and (user_tier == "free" or not has_paid):
        # Free cubre niveles iniciales A1 (_mod_1) y A2 (_mod_2), cada uno con 50 parejas
        is_free_vocab = (not is_vocab_cert) and mod_num is not None and mod_num <= 2
        if not is_free_vocab:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="El plan Free incluye los niveles A1 y A2 de vocabulario. Actualiza a PRO o EXECUTIVE para desbloquear B1–C2 y el Examen de Certificación.",
            )

    if is_vocab_cert:
        try:
            cert_payload = build_vocab_cert_exam(lesson_id, lang, db)
            return LessonContent(**cert_payload)
        except Exception as e:
            logger.error(f"🔥 Error generando examen de certificación vocabulario {lesson_id}: {e}")
            raise HTTPException(status_code=500, detail="Error interno al generar el examen de certificación.")

    # Normalizar _mod_01 -> _mod_1 para cargar el módulo completo de 50 parejas
    normalized_id = f"{cat_prefix}_mod_{mod_num}" if (cat_prefix and mod_num is not None) else lesson_id

    try:
        raw_data = _load_raw_vocab_payload(normalized_id, lang, db)
        if not raw_data:
            logger.error(f"❌ Archivo vocabulario {normalized_id} no encontrado en {VOCAB_DIR}")
            raise HTTPException(status_code=404, detail="Lección de vocabulario no encontrada.")
        raw_data["id"] = lesson_id
        if mod_num is not None and 1 <= mod_num <= len(CEFR_LEVELS):
            raw_data["level"] = CEFR_LEVELS[mod_num - 1]
        return LessonContent(**raw_data)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"🔥 Error leyendo vocabulario {lesson_id}: {e}")
        raise HTTPException(status_code=500, detail="Error interno al leer la lección de vocabulario.")
