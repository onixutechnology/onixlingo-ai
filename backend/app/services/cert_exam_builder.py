import json
import re
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple
from sqlalchemy.orm import Session
from app.db.models import Lesson

APP_ROOT = Path(__file__).resolve().parents[1]
NORMAL_DIR = (APP_ROOT / "data" / "lessons").resolve()
PRO_DIR = (APP_ROOT / "datapro" / "lessonspro").resolve()
VOCAB_DIR = (APP_ROOT / "voclessons" / "lessons").resolve()

EXAM_QUESTION_TARGET = 20
VOCAB_CERT_PAIR_TARGET = 50

SECTION_SPECS: Dict[str, Tuple[str, str, int, int, str, str]] = {
    # lesson_id: (lang, prefix, start_num, end_num, cefr_level, human_title)
    "a1-cert-basics": ("en", "a1", 1, 10, "A1", "Primeros Pasos (Inglés)"),
    "a1-cert": ("en", "a1", 11, 100, "A1", "Nivel A1: Beginner Foundations"),
    "a2-cert": ("en", "a2", 1, 200, "A2", "Nivel A2: Operations & Survival"),
    "b1-cert": ("en", "b1", 1, 100, "B1", "Nivel B1: Professional Management"),
    "b2-cert": ("en", "b2", 1, 100, "B2", "Nivel B2: Executive Operations"),
    "c1-cert": ("en", "c1", 1, 100, "C1", "Nivel C1: Strategic Leadership"),
    "c2-cert": ("en", "c2", 1, 100, "C2", "Nivel C2: Global Strategy"),
    "toeic-cert": ("en", "toeic", 1, 100, "C1", "TOEIC® Mastery"),
    "fr-a1-cert-basics": ("fr", "fr-a1", 1, 10, "A1", "Primeros Pasos (Francés)"),
    "fr-a1-cert": ("fr", "fr-a1", 11, 200, "A1", "Nivel A1: Bases y Supervivencia"),
    "fr-a2-cert": ("fr", "fr-a2", 1, 200, "A2", "Nivel A2: Comunicación Cotidiana"),
    "fr-b1-cert": ("fr", "fr-b1", 1, 200, "B1", "Nivel B1: Autonomía Profesional"),
    "fr-b2-cert": ("fr", "fr-b2", 1, 200, "B2", "Nivel B2: Operaciones Ejecutivas"),
    "fr-c1-cert": ("fr", "fr-c1", 1, 200, "C1", "Nivel C1: Liderazgo Estratégico"),
    "fr-c2-cert": ("fr", "fr-c2", 1, 200, "C2", "Nivel C2: Geopolítica Global"),
    "fr-tfi-cert": ("fr", "fr-tfi", 1, 200, "C1", "Certificación TFI®"),
    "fr-m1-cert": ("fr", "fr-m1", 1, 200, "C1", "Nivel M1: RRPP y Gestión de Crisis"),
    "fr-m2-cert": ("fr", "fr-m2", 1, 200, "C2", "Nivel M2: Fusiones y Adquisiciones"),
    "fr-pro-cert": ("fr", "fr-pro", 1, 200, "C2", "Pro Executive: Gobernanza"),
    "zh-a1-cert-basics": ("zh", "zh-a1", 1, 10, "A1", "Primeros Pasos (Chino Mandarín)"),
    "zh-a1-cert": ("zh", "zh-a1", 11, 25, "A1", "Nivel A1: Bases y Tonos"),
    "zh-a2-cert": ("zh", "zh-a2", 26, 50, "A2", "Nivel A2: Vida Cotidiana y Tiempo"),
    "zh-b1-cert": ("zh", "zh-b1", 51, 75, "B1", "Nivel B1: Comunicación y Movilidad"),
    "zh-b2-cert": ("zh", "zh-b2", 76, 100, "B2", "Nivel B2: Fluidez e Ideas Complejas"),
    "zh-c1-cert": ("zh", "zh-c1", 101, 125, "C1", "Nivel C1: Dominio Estratégico"),
}

VOCAB_CATEGORY_LABELS = {
    "basics": "Life Essentials",
    "travel": "Global Travel",
    "business": "Business & Career",
    "marketing": "Marketing & Growth",
    "networking": "Social & Networking",
    "leadership": "Executive Leadership",
    "finance": "Finance & Wealth",
    "negotiation": "Negotiation & Deals",
    "lifestyle": "Lifestyle & Wellness",
    "innovation": "Science & Tech",
}


def is_certification_lesson_id(lesson_id: str) -> bool:
    clean = (lesson_id or "").strip().lower()
    if not clean:
        return False
    if clean.endswith("-cert") or clean.endswith("-cert-basics") or clean.endswith("_mod_cert"):
        return True
    sim_prefixes = ("toeic_listening", "toeic_reading", "toeic_mock", "toefl_mock", "ielts_mock")
    return clean in sim_prefixes or any(clean.startswith(p + "_v") for p in sim_prefixes)


def _extract_gradable_questions(payload: Dict[str, Any], target: int = 2) -> List[Dict[str, Any]]:
    collected: List[Dict[str, Any]] = []
    for stage in payload.get("stages") or []:
        stype = (stage.get("type") or "").lower()
        if stype not in ("quiz_choice", "quiz", "listening_match", "fill_input", "order_words", "order_sentence"):
            continue
        for q in stage.get("questions") or []:
            if not isinstance(q, dict) or not q.get("question"):
                continue
            qcopy = dict(q)
            if not qcopy.get("type"):
                qcopy["type"] = "quiz_choice" if qcopy.get("options") else ("order_sentence" if stype == "order_words" else stype)
            elif qcopy.get("type") == "order_words":
                qcopy["type"] = "order_sentence"
            collected.append(qcopy)
            if len(collected) >= target:
                return collected
    return collected


def _load_json_safe(path: Path) -> Optional[Dict[str, Any]]:
    if not path.exists():
        return None
    try:
        with open(path, "r", encoding="utf-8") as f:
            data = json.load(f)
        return data if isinstance(data, dict) else None
    except Exception:
        return None


def _sample_indices(start_num: int, end_num: int, count: int) -> List[int]:
    total = end_num - start_num + 1
    if total <= count:
        return list(range(start_num, end_num + 1))
    step = total / float(count)
    return [min(end_num, start_num + int(i * step)) for i in range(count)]


def _infer_pro_level_and_title(lesson_id: str) -> Tuple[str, str]:
    clean = lesson_id.lower()
    if "-b1-" in clean or clean.endswith("-b1-cert"):
        level = "B1"
    elif "-b2-" in clean or clean.endswith("-b2-cert"):
        level = "B2"
    elif "-c2-" in clean or clean.endswith("-c2-cert") or "-thesis-" in clean:
        level = "C2"
    else:
        level = "C1"
    domain = re.sub(r"^pro-(?:exec-)?(?:fr-)?", "", clean)
    domain = re.sub(r"-cert$", "", domain).replace("-", " ").title()
    return level, f"Executive {domain}"


def build_standard_or_pro_cert_exam(lesson_id: str, lang: str, db: Session) -> Dict[str, Any]:
    clean = lesson_id.lower().strip()
    is_pro = clean.startswith("pro-")
    questions: List[Dict[str, Any]] = []
    seen_prompts = set()

    if clean in SECTION_SPECS:
        spec_lang, prefix, start_num, end_num, cefr_level, human_title = SECTION_SPECS[clean]
        target_lang = spec_lang
        indices = _sample_indices(start_num, end_num, EXAM_QUESTION_TARGET)
        candidate_ids = [f"{prefix}-{idx}" for idx in indices]
        candidate_dirs = [NORMAL_DIR / target_lang, NORMAL_DIR / "en"]
    else:
        target_lang = lang if lang in ("en", "fr", "zh") else "en"
        if "-fr-" in clean:
            target_lang = "fr"
        cefr_level, human_title = _infer_pro_level_and_title(clean)
        block_slug = re.sub(r"-cert$", "", clean)
        candidate_ids = [f"{block_slug}-{idx}" for idx in _sample_indices(1, 100, EXAM_QUESTION_TARGET)]
        # Fallback templates if specialized executive block JSONs live under exec-b1..mastery
        level_fallback_prefix = f"pro-exec-{cefr_level.lower()}"
        candidate_ids += [f"{level_fallback_prefix}-{idx}" for idx in _sample_indices(1, 30, 15)]
        candidate_dirs = [PRO_DIR / target_lang, PRO_DIR / "en"]

    per_file_target = 4 if len(candidate_ids) <= 15 else 2
    for cid in candidate_ids:
        if len(questions) >= EXAM_QUESTION_TARGET:
            break
        payload = None
        for cdir in candidate_dirs:
            payload = _load_json_safe(cdir / f"{cid}.json")
            if payload:
                break
        if not payload:
            try:
                category = "pro" if is_pro else "standard"
                row = db.query(Lesson).filter(
                    Lesson.lesson_id == cid,
                    Lesson.language == target_lang,
                    Lesson.category == category,
                ).first()
                if row and isinstance(row.content_json, dict):
                    payload = row.content_json
            except Exception:
                payload = None
        if not payload:
            continue

        for q in _extract_gradable_questions(payload, target=per_file_target):
            prompt_key = str(q.get("question", "")).strip()
            if not prompt_key or prompt_key in seen_prompts:
                continue
            seen_prompts.add(prompt_key)
            q["id"] = f"{clean}-q-{len(questions) + 1}"
            questions.append(q)
            if len(questions) >= EXAM_QUESTION_TARGET:
                break

    # If a folder (e.g., pro/fr or custom zh blocks) has fewer gradable questions, top up cleanly from the same language pool
    if len(questions) < EXAM_QUESTION_TARGET:
        search_dirs = [PRO_DIR / target_lang, PRO_DIR / "en"] if is_pro else [NORMAL_DIR / target_lang, NORMAL_DIR / "en"]
        for sdir in search_dirs:
            if not sdir.exists():
                continue
            for fpath in sorted(sdir.glob("*.json"))[:60]:
                if len(questions) >= EXAM_QUESTION_TARGET:
                    break
                payload = _load_json_safe(fpath)
                if not payload:
                    continue
                for q in _extract_gradable_questions(payload, target=5):
                    prompt_key = str(q.get("question", "")).strip()
                    if not prompt_key or prompt_key in seen_prompts:
                        continue
                    seen_prompts.add(prompt_key)
                    q["id"] = f"{clean}-q-{len(questions) + 1}"
                    questions.append(q)
                    if len(questions) >= EXAM_QUESTION_TARGET:
                        break

    return {
        "id": lesson_id,
        "title": f"Examen de Certificación · {human_title}",
        "version": "5.0-CERT",
        "level": cefr_level,
        "total_xp": 500,
        "tags": ["certification", "20min", cefr_level],
        "completion_message": f"¡Has concluido el Examen de Certificación de {human_title}!",
        "stages": [
            {
                "id": f"{clean}-stage-eval",
                "type": "quiz_choice",
                "title": f"Evaluación Oficial de Certificación ({cefr_level} · 20 min)",
                "description": "Responde las 20 preguntas de evaluación del nivel. Requiere 80% o más para descargar tu certificado oficial.",
                "questions": questions[:EXAM_QUESTION_TARGET],
            }
        ],
    }


def build_vocab_cert_exam(lesson_id: str, lang: str, db: Session) -> Dict[str, Any]:
    cat_prefix = lesson_id.rsplit("_mod_", 1)[0] if "_mod_" in lesson_id else "basics"
    cat_label = VOCAB_CATEGORY_LABELS.get(cat_prefix, cat_prefix.replace("_", " ").title())
    norm_lang = lang if lang in ("en", "fr", "zh") else "en"

    combined_pairs: List[Dict[str, Any]] = []
    seen_es = set()

    # Muestrear de forma equilibrada desde A1 (_mod_1) hasta C2 (_mod_6) = 50 parejas en total
    per_level_quota = [9, 9, 8, 8, 8, 8]  # 9+9+8+8+8+8 = 50
    for lvl_num, quota in enumerate(per_level_quota, start=1):
        source_id = f"{cat_prefix}_mod_{lvl_num}"
        filename = f"{source_id}.json"
        lang_file = (VOCAB_DIR / norm_lang / filename) if norm_lang != "en" else (VOCAB_DIR / filename)
        payload = _load_json_safe(lang_file)
        if not payload:
            try:
                row = db.query(Lesson).filter(
                    Lesson.lesson_id == source_id,
                    Lesson.language == norm_lang,
                    Lesson.category == "vocab",
                ).first()
                if row and isinstance(row.content_json, dict):
                    payload = row.content_json
            except Exception:
                payload = None
        if not payload:
            payload = _load_json_safe(VOCAB_DIR / filename)
        if not payload:
            continue

        lvl_pairs: List[Dict[str, Any]] = []
        for stg in payload.get("stages") or []:
            if isinstance(stg.get("pairs"), list):
                lvl_pairs.extend(stg["pairs"])

        added = 0
        for p in lvl_pairs:
            if not isinstance(p, dict):
                continue
            es_val = str(p.get("es") or "").strip().lower()
            if not es_val or es_val in seen_es:
                continue
            seen_es.add(es_val)
            pair_copy = dict(p)
            pair_copy["id"] = f"cert_l{lvl_num}_{len(combined_pairs) + 1}"
            combined_pairs.append(pair_copy)
            added += 1
            if added >= quota or len(combined_pairs) >= VOCAB_CERT_PAIR_TARGET:
                break

    lang_tag = "中文" if norm_lang == "zh" else ("Français" if norm_lang == "fr" else "English")
    return {
        "id": lesson_id,
        "title": f"{lang_tag} - Certificación {cat_label} (A1–C2)",
        "level": "A1-C2",
        "total_xp": 500,
        "tags": ["certification", "vocab", "20min"],
        "stages": [
            {
                "id": f"cert_drill_{cat_prefix}",
                "type": "pairing_drill",
                "title": "Examen de Certificación · 20 min",
                "description": "Asocia las 50 parejas de los niveles A1 a C2 dentro de los 20 minutos para obtener tu certificado.",
                "pairs": combined_pairs[:VOCAB_CERT_PAIR_TARGET],
            }
        ],
    }
