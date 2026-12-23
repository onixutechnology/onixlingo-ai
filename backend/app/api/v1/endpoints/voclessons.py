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

logger = logging.getLogger("OnixLingo.VocabDelivery")

router = APIRouter()

CURRENT_FILE = Path(__file__).resolve()
APP_ROOT = CURRENT_FILE.parents[4]

VOCAB_DIR = (APP_ROOT / "app" / "voclessons" / "lessons").resolve()
ALLOWED_LANGS = {"en", "fr", "zh"}
SAFE_ID_RE = re.compile(r"^[A-Za-z0-9_-]+$")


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

    if not is_admin and (user_tier == "free" or not has_paid):
        is_free_vocab = False
        if "_mod_" in lesson_id:
            try:
                mod_num = int(lesson_id.split("_mod_")[1].split("-")[0])
                is_free_vocab = mod_num <= 18
            except Exception:
                is_free_vocab = False
        if not is_free_vocab:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="El plan Free solo incluye los primeros 18 módulos. Actualiza a PRO o EXECUTIVE para desbloquear todo.",
            )

    # 1. Buscar primero en base de datos
    try:
        db_lesson = db.query(Lesson).filter(
            Lesson.lesson_id == lesson_id,
            Lesson.language == lang,
            Lesson.category == "vocab",
        ).first()
        if not db_lesson and lang != "en":
            db_lesson = db.query(Lesson).filter(
                Lesson.lesson_id == lesson_id,
                Lesson.language == "en",
                Lesson.category == "vocab",
            ).first()
        if db_lesson and isinstance(db_lesson.content_json, dict):
            return LessonContent(**db_lesson.content_json)
    except Exception as db_err:
        logger.warning(f"⚠️ Error consultando vocabulario en DB ({lesson_id}): {db_err}")

    # 2. Fallback a disco
    filename = f"{lesson_id}.json"
    target_file = (VOCAB_DIR / lang / filename).resolve()
    fallback_en = (VOCAB_DIR / "en" / filename).resolve()
    root_fallback = (VOCAB_DIR / filename).resolve()

    candidates = [
        p for p in (target_file, fallback_en if lang != "en" else None, root_fallback)
        if p is not None and p.is_relative_to(VOCAB_DIR) and p.exists()
    ]
    if not candidates:
        logger.error(f"❌ Archivo vocabulario {lesson_id} no encontrado en {VOCAB_DIR}")
        raise HTTPException(status_code=404, detail="Lección de vocabulario no encontrada.")

    final_file = candidates[0]
    try:
        with open(final_file, "r", encoding="utf-8") as f:
            raw_data = json.load(f)
        return LessonContent(**raw_data)
    except Exception as e:
        logger.error(f"🔥 Error leyendo {final_file}: {e}")
        raise HTTPException(status_code=500, detail="Error interno al leer la lección de vocabulario.")
