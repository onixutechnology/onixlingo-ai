import json
import logging
import re
from pathlib import Path
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, HTTPException, status, Path as PathParam, Query, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

# 🔥 Importamos la validación base de usuario para saber quién está pidiendo la lección
from app.api.deps import get_current_active_user, is_subscription_active
from app.database import get_db
from app.db.models import Lesson
from app.services.cert_exam_builder import build_standard_or_pro_cert_exam, is_certification_lesson_id

# Configuramos el logger
logger = logging.getLogger("OnixLingo.ContentDelivery")

router = APIRouter()

# --- 1. CONFIGURACIÓN DE RUTAS ---
CURRENT_FILE = Path(__file__).resolve()
APP_ROOT = CURRENT_FILE.parents[4] 

# Rutas base correctas
NORMAL_DIR = (APP_ROOT / "app" / "data" / "lessons").resolve()
PRO_DIR = (APP_ROOT / "app" / "datapro" / "lessonspro").resolve()
ALLOWED_LANGS = {"en", "fr", "zh"}
SAFE_LESSON_ID_RE = re.compile(r"^[A-Za-z0-9_-]+$")

# --- 2. MODELOS ---
class LessonStage(BaseModel):
    id: str
    type: str 
    title: Optional[str] = None
    description: Optional[str] = None
    xp_reward: Optional[int] = 0
    parts: Optional[List[Dict[str, Any]]] = None      
    questions: Optional[List[Dict[str, Any]]] = None  
    imageUrl: Optional[str] = None
    audioUrl: Optional[str] = None
    instructions: Optional[str] = None
    passageText: Optional[str] = None
    passageTitle: Optional[str] = None
    scenario: Optional[str] = None                    
    ai_system_prompt: Optional[str] = None            
    initial_message: Optional[str] = None             
    success_criteria: Optional[List[str]] = None      
    items: Optional[List[str]] = None                 
    buckets: Optional[Dict[str, List[str]]] = None    
    pairs: Optional[List[Dict[str, Any]]] = None      
    class Config:
        extra = "ignore" 

class LessonContent(BaseModel):
    id: str
    title: str
    version: Optional[str] = "1.0"
    level: Optional[str] = "A1"
    total_xp: Optional[int] = 0
    tags: Optional[List[str]] = []
    stages: List[LessonStage]
    class Config:
        extra = "ignore"

# --- 3. ENDPOINT MULTILENGUAJE CON SEGURIDAD ---
@router.get("/{lesson_id}", response_model=LessonContent)
async def get_lesson_content(
    lesson_id: str = PathParam(..., title="ID de la lección"),
    lang: str = Query("en", description="Idioma de la lección (en, fr, zh)"),
    db: Session = Depends(get_db),
    # 🔥 Identificamos al usuario que hace la petición
    current_user = Depends(get_current_active_user)
):
    if lang not in ALLOWED_LANGS or not SAFE_LESSON_ID_RE.match(lesson_id):
        raise HTTPException(status_code=400, detail="Parámetros de lección inválidos.")

    # 🚨 LÓGICA DE SEGURIDAD VIP 🚨
    user_tier = (current_user.tier or "free").lower()
    is_admin = getattr(current_user, "role", "student") == "admin"
    if not is_admin and not is_subscription_active(current_user):
        user_tier = "free"

    # Protección de simuladores oficiales de examen (Solo Executive/Titanium)
    clean_id = lesson_id.lower()
    is_simulator = (
        clean_id in ["toeic_listening", "toeic_reading", "toeic_mock", "toefl_mock", "ielts_mock"] or
        any(clean_id.startswith(p + "_v") for p in ["toeic_listening", "toeic_reading", "toeic_mock", "toefl_mock", "ielts_mock"])
    )
    if is_simulator and not is_admin and user_tier not in ["executive", "titanium"]:
        logger.warning(f"🔒 Acceso denegado al simulador {lesson_id} para usuario {user_tier}: {current_user.username}")
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Los simuladores oficiales de preparación (TOEIC, TOEFL, IELTS) son exclusivos de OnixLingo EXECUTIVE. Actualiza tu suscripción para acceder."
        )

    if not is_admin:
        if user_tier == "free":
            is_free_vocab = False
            if "_mod_" in lesson_id:
                try:
                    mod_str = lesson_id.split("_mod_")[1].split("-")[0]
                    mod_num = int(mod_str)
                    if mod_num <= 18:
                        is_free_vocab = True
                except Exception:
                    pass

            is_free_lesson = (
                lesson_id.startswith("a-") or 
                lesson_id.startswith("a1-") or 
                lesson_id.startswith("a2-") or 
                lesson_id.startswith("fr-a1-") or 
                lesson_id.startswith("fr-a2-") or 
                lesson_id.startswith("zh-a-") or
                lesson_id.startswith("zh-a1-") or
                lesson_id.startswith("zh-a2-") or
                is_free_vocab
            )
            if not is_free_lesson:
                logger.warning(f"🔒 Acceso denegado a lección {lesson_id} para usuario Free: {current_user.username}")
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="El plan Free solo incluye acceso a los primeros 18 módulos. Sube a PRO o EXECUTIVE para desbloquear todos los niveles."
                )
        elif user_tier == "pro":
            if lesson_id.startswith("pro-"):
                logger.warning(f"🔒 Acceso denegado a lección Executive {lesson_id} para usuario Pro: {current_user.username}")
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Las lecciones de Modo Executive requieren el plan EXECUTIVE. Actualiza tu suscripción para acceder."
                )
        elif user_tier not in ["executive", "titanium"]:
            if lesson_id.startswith("pro-") and not current_user.is_pro:
                logger.warning(f"🔒 Intento de acceso bloqueado a la lección {lesson_id} por el usuario {current_user.username}")
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="Esta lección premium requiere una suscripción OnixPro o Executive activa."
                )

    # Examen de certificación de 20 minutos al final de cada nivel/bloque
    if is_certification_lesson_id(lesson_id) and not is_simulator:
        effective_lang = "fr" if lesson_id.startswith("fr-") else ("zh" if lesson_id.startswith("zh-") else lang)
        exam_payload = build_standard_or_pro_cert_exam(lesson_id, effective_lang, db)
        return LessonContent(**exam_payload)

    filename = f"{lesson_id}.json"
    
    # ─── DYNAMIC MAPPING FOR C-SUITE 30 PREMIUM BLOCKS ───
    is_pro_lesson = lesson_id.startswith("pro-")
    mapped_pro_id = None
    
    if is_pro_lesson:
        parts = lesson_id.split("-")
        if len(parts) >= 3:
            num_part = parts[-1]
            block_id = "-".join(parts[1:-1])  # e.g., 'exec-crisis' or 'exec-b1'
            
            PRO_BLOCK_IDS = [
                'exec-b1', 'exec-b2', 'exec-c1', 'exec-c2', 'exec-exec', 'exec-mastery',
                'exec-crisis', 'exec-ma', 'exec-vc', 'exec-fintech', 'exec-pr', 'exec-rhetoric',
                'exec-esg', 'exec-ai', 'exec-logistics', 'exec-negotiation', 'exec-compliance', 'exec-media',
                'exec-finance', 'exec-sourcing', 'exec-shareholders', 'exec-launch', 'exec-investors', 'exec-transformation',
                'exec-hr', 'exec-legal', 'exec-risk', 'exec-ipo', 'exec-macro', 'exec-thesis'
            ]
            
            if block_id in PRO_BLOCK_IDS:
                # Ya no reciclamos prefijos. Ahora buscamos el archivo único.
                # Ejemplo: pro-exec-b1-1.json
                filename = f"pro-{block_id}-{num_part}.json"
                mapped_pro_id = lesson_id
    
    # Si el idioma solicitado es 'en' (por defecto) pero la lección tiene prefijo 'fr-' o 'zh-',
    # deducimos el idioma correcto automáticamente.
    if lang == "en":
        if lesson_id.startswith("fr-"):
            lang = "fr"
        elif lesson_id.startswith("zh-"):
            lang = "zh"

    # 1. Priorizar archivos JSON versionados en disco cuando existan (garantiza contenido actualizado tras deploy)
    base_dir = PRO_DIR if lesson_id.startswith("pro-") else NORMAL_DIR
    
    target_file = (base_dir / lang / filename).resolve()
    fallback_en = (base_dir / "en" / filename).resolve()
    root_fallback = (base_dir / filename).resolve()
    if not target_file.is_relative_to(base_dir) or not fallback_en.is_relative_to(base_dir) or not root_fallback.is_relative_to(base_dir):
        raise HTTPException(status_code=400, detail="Ruta de lección inválida.")

    logger.info(f"🔍 Buscando '{lesson_id}' en idioma '{lang}'")

    if target_file.exists():
        final_file = target_file
    else:
        # 2. Buscar en PostgreSQL/DB (tabla lessons) para contenido dinámico o en caché
        category = "pro" if is_pro_lesson else "standard"
        try:
            db_lesson = db.query(Lesson).filter(
                Lesson.lesson_id == lesson_id,
                Lesson.language == lang,
                Lesson.category == category,
            ).first()
            if not db_lesson and lang != "en":
                db_lesson = db.query(Lesson).filter(
                    Lesson.lesson_id == lesson_id,
                    Lesson.language == "en",
                    Lesson.category == category,
                ).first()
            if db_lesson and isinstance(db_lesson.content_json, dict):
                raw_data = dict(db_lesson.content_json)
                if mapped_pro_id:
                    raw_data["id"] = mapped_pro_id
                return LessonContent(**raw_data)
        except Exception as db_lookup_err:
            logger.warning(f"⚠️ Error consultando lección en DB ({lesson_id}): {db_lookup_err}")

        # 3. Cascada secundaria: Inglés (en/) -> Raíz del directorio -> Generación dinámica
        if lang != "en" and fallback_en.exists():
            logger.warning(f"⚠️ Lección {lesson_id} no está en {lang}. Cargando desde 'en/'.")
            final_file = fallback_en
        elif root_fallback.exists():
            logger.info(f"📂 Lección {lesson_id} encontrada en la raíz del directorio de contenido.")
            final_file = root_fallback
        else:
            # DYNAMIC GENERATION FALLBACK
            try:
                from app.services.curriculum_factory import generate_dynamic_lesson, CATALOG
                clean_id = lesson_id.lower()
                is_standard = any(clean_id.startswith(lvl + "-") for lvl in ["a1", "a2", "b1", "b2", "c1", "c2", "toeic"])
                if clean_id in CATALOG or is_standard:
                    logger.info(f"✨ Generando lección {lesson_id} en {lang} dinámicamente sobre la marcha.")
                    dynamic_data = await generate_dynamic_lesson(lesson_id, lang=lang)
                    try:
                        db.add(Lesson(
                            lesson_id=lesson_id,
                            language=lang,
                            category=category,
                            title=str(dynamic_data.get("title") or lesson_id),
                            level=str(dynamic_data.get("level") or "A1"),
                            total_xp=int(dynamic_data.get("total_xp") or 0),
                            content_json=dynamic_data,
                        ))
                        db.commit()
                        logger.info(f"💾 Lección {lesson_id} guardada en DB.")
                    except Exception as cache_err:
                        db.rollback()
                        logger.warning(f"⚠️ No se pudo guardar en DB para {lesson_id}: {cache_err}")
                    return LessonContent(**dynamic_data)
            except Exception as dy_err:
                logger.error(f"🔥 Error al generar lección dinámicamente: {dy_err}")

            logger.error(f"❌ Archivo {lesson_id} no encontrado en ninguna de las rutas intentadas.")
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Lección no encontrada en el servidor."
            )

    try:
        with open(final_file, "r", encoding="utf-8") as f:
            raw_data = json.load(f)
        if mapped_pro_id:
            raw_data["id"] = mapped_pro_id
            parts = mapped_pro_id.split("-")
            block_id = "-".join(parts[1:-1])
            num_part = parts[-1]
            if block_id in PRO_BLOCK_IDS and PRO_BLOCK_IDS.index(block_id) >= 6:
                original_title = raw_data.get("title", "")
                if "topic" in original_title.lower() or "sujet" in original_title.lower():
                    clean_domain = block_id.replace("exec-", "").upper()
                    raw_data["title"] = f"{clean_domain} Scenario {num_part}"
        return LessonContent(**raw_data)
    except Exception as e:
        logger.error(f"🔥 Error leyendo archivo: {e}")
        raise HTTPException(status_code=500, detail="Error interno al leer lección.")