import re
from pathlib import Path
from app.db.models import LessonType

# 1. CONFIGURACIÓN DE RUTAS EXACTAS
BASE_DIR = Path(__file__).resolve().parent.parent 

STANDARD_DIR = BASE_DIR / "data" / "lessons" 
PRO_DIR = BASE_DIR / "datapro" / "lessonspro" 
VOCAB_DIR = BASE_DIR / "voclessons" / "lessons" 

LEVEL_ORDERS = {
    "en": ["a1", "a2", "b1", "b2", "c1", "c2", "toeic"],
    "fr": ["a1", "a2", "b1", "b2", "c1", "c2", "tfi", "m1", "m2", "pro"],
    "zh": ["a1", "a2", "b1", "b2", "c1", "a", "b", "c"]
}

def lesson_sort_key(lid: str):
    parts = lid.lower().split("-")
    if len(parts) == 3:  # Caso fr-a1-1 o zh-a-1
        lang = parts[0]
        lvl = parts[1]
        try:
            num = int(parts[2])
        except ValueError:
            num = 9999
        lvl_list = LEVEL_ORDERS.get(lang, [])
        try:
            lvl_idx = lvl_list.index(lvl)
        except ValueError:
            lvl_idx = 999
        return (lang, lvl_idx, num)
    elif len(parts) == 2:  # Caso en (e.g. a1-1, toeic-10) o pro-exec-1
        if parts[0] == "pro":
            # Para lecciones PRO, mantenemos la estructura
            try:
                num = int(parts[1])
            except ValueError:
                num = 9999
            return ("pro", 0, num)
        lang = "en"
        lvl = parts[0]
        try:
            num = int(parts[1])
        except ValueError:
            num = 9999
        lvl_list = LEVEL_ORDERS.get(lang, [])
        try:
            lvl_idx = lvl_list.index(lvl)
        except ValueError:
            lvl_idx = 999
        return (lang, lvl_idx, num)
    else:
        return ("other", 0, lid)

def natural_sort_key(s):
    return [int(text) if text.isdigit() else text.lower()
            for text in re.split('([0-9]+)', s)]

def get_all_lessons(folder_path: Path):
    if not folder_path.exists():
        print(f"⚠️ ALERTA: No se encontró la carpeta {folder_path}")
        return []
    files = [f.stem for f in folder_path.rglob("*.json")]
    return sorted(list(set(files)), key=natural_sort_key)

# Generate dynamic lesson IDs across English, French, and Chinese standard paths
dynamic_standard_lessons = []
levels = ["a1", "a2", "b1", "b2", "c1", "c2", "toeic"]
for level in levels:
    limit = 201 if level in ["a1", "a2", "b1", "b2", "c1", "c2", "toeic"] else 101
    for idx in range(1, limit):
        dynamic_standard_lessons.append(f"{level}-{idx}")

for fr_level in ["a1", "a2", "b1", "b2", "c1", "c2", "tfi", "m1", "m2", "pro"]:
    for idx in range(1, 201):
        dynamic_standard_lessons.append(f"fr-{fr_level}-{idx}")

zh_artisan_ranges = [
    ("a1", 1, 25),
    ("a2", 26, 50),
    ("b1", 51, 75),
    ("b2", 76, 100),
    ("c1", 101, 125),
]
for zh_level, start_num, end_num in zh_artisan_ranges:
    for idx in range(start_num, end_num + 1):
        dynamic_standard_lessons.append(f"zh-{zh_level}-{idx}")

# Generate dynamic PRO lesson IDs (30 blocks × 100 lessons = 3000)
dynamic_pro_lessons = []
PRO_BLOCK_IDS = [
    'exec-b1', 'exec-b2', 'exec-c1', 'exec-c2', 'exec-exec', 'exec-mastery',
    'exec-crisis', 'exec-ma', 'exec-vc', 'exec-fintech', 'exec-pr', 'exec-rhetoric',
    'exec-esg', 'exec-ai', 'exec-logistics', 'exec-negotiation', 'exec-compliance', 'exec-media',
    'exec-finance', 'exec-sourcing', 'exec-shareholders', 'exec-launch', 'exec-investors', 'exec-transformation',
    'exec-hr', 'exec-legal', 'exec-risk', 'exec-ipo', 'exec-macro', 'exec-thesis'
]
for block in PRO_BLOCK_IDS:
    for idx in range(1, 101):
        dynamic_pro_lessons.append(f"pro-{block}-{idx}")

def pro_sort_key(lid: str):
    parts = lid.lower().split("-")
    if len(parts) >= 3:
        try:
            num = int(parts[-1])
        except ValueError:
            num = 9999
        block_id = "-".join(parts[1:-1])
        try:
            block_idx = PRO_BLOCK_IDS.index(block_id)
        except ValueError:
            block_idx = 999
        return (block_idx, num)
    return (999, 999)

# Cargar lecciones en memoria al iniciar (Optimizacion extrema para evitar crasheo por timeout en uvicorn)
_COURSE_CACHE = {
    LessonType.STANDARD: dynamic_standard_lessons,
    LessonType.PRO: dynamic_pro_lessons,
    LessonType.VOCAB: get_all_lessons(VOCAB_DIR)
}

# Sort list using custom curriculum keys
_COURSE_CACHE[LessonType.STANDARD] = sorted(list(set(_COURSE_CACHE[LessonType.STANDARD])), key=lesson_sort_key)
_COURSE_CACHE[LessonType.PRO] = sorted(list(set(_COURSE_CACHE[LessonType.PRO])), key=pro_sort_key)

def get_lesson_type_by_id(lesson_id: str) -> LessonType:
    if lesson_id.startswith("pro-"):
        return LessonType.PRO
    elif "basics_mod_" in lesson_id or "_mod_" in lesson_id:
        return LessonType.VOCAB
    return LessonType.STANDARD

STANDARD_PROGRESSION_TRANSITIONS = {
    # Inglés
    "a1-10": "a1-cert-basics",
    "a1-cert-basics": "a1-11",
    "a1-100": "a1-cert",
    "a1-cert": "a2-1",
    "a2-200": "a2-cert",
    "a2-cert": "b1-1",
    "b1-100": "b1-cert",
    "b1-cert": "b2-1",
    "b2-100": "b2-cert",
    "b2-cert": "c1-1",
    "c1-100": "c1-cert",
    "c1-cert": "c2-1",
    "c2-100": "c2-cert",
    "c2-cert": "toeic-1",
    "toeic-100": "toeic-cert",
    # Francés
    "fr-a1-10": "fr-a1-cert-basics",
    "fr-a1-cert-basics": "fr-a1-11",
    "fr-a1-200": "fr-a1-cert",
    "fr-a1-cert": "fr-a2-1",
    "fr-a2-200": "fr-a2-cert",
    "fr-a2-cert": "fr-b1-1",
    "fr-b1-200": "fr-b1-cert",
    "fr-b1-cert": "fr-b2-1",
    "fr-b2-200": "fr-b2-cert",
    "fr-b2-cert": "fr-c1-1",
    "fr-c1-200": "fr-c1-cert",
    "fr-c1-cert": "fr-c2-1",
    "fr-c2-200": "fr-c2-cert",
    "fr-c2-cert": "fr-tfi-1",
    "fr-tfi-200": "fr-tfi-cert",
    "fr-tfi-cert": "fr-m1-1",
    "fr-m1-200": "fr-m1-cert",
    "fr-m1-cert": "fr-m2-1",
    "fr-m2-200": "fr-m2-cert",
    "fr-m2-cert": "fr-pro-1",
    "fr-pro-200": "fr-pro-cert",
    # Chino Mandarín
    "zh-a1-10": "zh-a1-cert-basics",
    "zh-a1-cert-basics": "zh-a1-11",
    "zh-a1-25": "zh-a1-cert",
    "zh-a1-cert": "zh-a2-26",
    "zh-a2-50": "zh-a2-cert",
    "zh-a2-cert": "zh-b1-51",
    "zh-b1-75": "zh-b1-cert",
    "zh-b1-cert": "zh-b2-76",
    "zh-b2-100": "zh-b2-cert",
    "zh-b2-cert": "zh-c1-101",
    "zh-c1-125": "zh-c1-cert",
}


def get_next_lesson_id(current_lesson_id: str) -> str | None:
    """Retorna el ID de la siguiente lección o None si es la última."""
    clean = (current_lesson_id or "").strip()
    if clean in STANDARD_PROGRESSION_TRANSITIONS:
        return STANDARD_PROGRESSION_TRANSITIONS[clean]

    lesson_type = get_lesson_type_by_id(clean)

    # Vocabulario: _mod_1 -> ... -> _mod_6 -> _mod_cert
    if lesson_type == LessonType.VOCAB and "_mod_" in clean:
        cat, mod_str = clean.rsplit("_mod_", 1)
        if mod_str == "cert":
            return None
        if mod_str.isdigit():
            num = int(mod_str)
            if 1 <= num < 6:
                return f"{cat}_mod_{num + 1}"
            if num == 6:
                return f"{cat}_mod_cert"
        return None

    # PRO / Executive: pro-<block>-1..100 -> pro-<block>-cert -> pro-<next_block>-1
    if lesson_type == LessonType.PRO and clean.startswith("pro-"):
        if clean.endswith("-cert"):
            block_id = clean[4:-5]
            if block_id in PRO_BLOCK_IDS:
                bidx = PRO_BLOCK_IDS.index(block_id)
                if bidx + 1 < len(PRO_BLOCK_IDS):
                    return f"pro-{PRO_BLOCK_IDS[bidx + 1]}-1"
            return None
        parts = clean.split("-")
        if len(parts) >= 3 and parts[-1].isdigit():
            block_id = "-".join(parts[1:-1])
            num = int(parts[-1])
            if num < 100:
                return f"pro-{block_id}-{num + 1}"
            return f"pro-{block_id}-cert"

    lesson_list = _COURSE_CACHE.get(lesson_type, [])

    # FILTRO INTELIGENTE: Asegurar que la siguiente lección pertenezca al mismo currículo (en, fr, zh)
    prefix = ""
    if "-" in clean:
        parts = clean.split("-")
        if len(parts) > 2:  # Caso fr-a1-1 o zh-a1-1
            prefix = parts[0] + "-"

    filtered_list = [lid for lid in lesson_list if lid.startswith(prefix)] if prefix else [lid for lid in lesson_list if not any(lid.startswith(p) for p in ["fr-", "zh-"])]

    try:
        current_index = filtered_list.index(clean)
        if current_index + 1 < len(filtered_list):
            return filtered_list[current_index + 1]
    except ValueError:
        return None
    return None

# --- SYSTEM CHECK ---
print("--- ONIXLINGO LESSON LOADER (TITANIUM) ---")
print(f"[-] Standard & Dynamic Lessons ({len(_COURSE_CACHE[LessonType.STANDARD])}): {STANDARD_DIR}")
print(f"[-] Pro Lessons   ({len(_COURSE_CACHE[LessonType.PRO])}): {PRO_DIR}")
print(f"[-] Vocab Lessons ({len(_COURSE_CACHE[LessonType.VOCAB])}): {VOCAB_DIR}")
print("-----------------------------------------------")

