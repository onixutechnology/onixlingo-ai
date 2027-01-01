# backend/app/utils/curriculum_map.py

"""
ESTE ARCHIVO DEFINE LA SECUENCIA DE LECCIONES.
Cuando un usuario termina la lección "key", se desbloquea la lección "value".
"""

NEXT_LESSON_MAP = {}

# ==============================================================================
# 1. RUTA STANDARD (A1 -> A2 -> B1)
# ==============================================================================
for i in range(1, 7):
    NEXT_LESSON_MAP[f"a1-{i}"] = f"a1-{i+1}"
NEXT_LESSON_MAP["a1-7"] = "a2-1"

for i in range(1, 7):
    NEXT_LESSON_MAP[f"a2-{i}"] = f"a2-{i+1}"
NEXT_LESSON_MAP["a2-7"] = "b1-1"

for i in range(1, 7):
    NEXT_LESSON_MAP[f"b1-{i}"] = f"b1-{i+1}"

# ==============================================================================
# 2. RUTA PRO (Executive Foundation -> Mastery)
# ==============================================================================
# Pro B1 (10 lecciones)
for i in range(1, 10):
    NEXT_LESSON_MAP[f"pro-b1-{i}"] = f"pro-b1-{i+1}"
NEXT_LESSON_MAP["pro-b1-10"] = "pro-b2-1"

# Pro B2
for i in range(1, 10):
    NEXT_LESSON_MAP[f"pro-b2-{i}"] = f"pro-b2-{i+1}"
NEXT_LESSON_MAP["pro-b2-10"] = "pro-c1-1"

# Pro C1
for i in range(1, 10):
    NEXT_LESSON_MAP[f"pro-c1-{i}"] = f"pro-c1-{i+1}"
NEXT_LESSON_MAP["pro-c1-10"] = "pro-c2-1"

# Pro C2
for i in range(1, 10):
    NEXT_LESSON_MAP[f"pro-c2-{i}"] = f"pro-c2-{i+1}"
NEXT_LESSON_MAP["pro-c2-10"] = "pro-exec-1"

# Pro Exec
for i in range(1, 10):
    NEXT_LESSON_MAP[f"pro-exec-{i}"] = f"pro-exec-{i+1}"
NEXT_LESSON_MAP["pro-exec-10"] = "pro-mastery-1"

# Pro Mastery
for i in range(1, 10):
    NEXT_LESSON_MAP[f"pro-mastery-{i}"] = f"pro-mastery-{i+1}"

# ==============================================================================
# 3. RUTA VOCABULARY (10 categorías × 6 niveles CEFR A1..C2 de 50 parejas cada uno)
# ==============================================================================
vocab_categories = [
    'basics', 'travel', 'business', 'marketing', 'networking',
    'leadership', 'finance', 'negotiation', 'lifestyle', 'innovation',
    'food', 'health', 'tech', 'technology'
]

for cat in vocab_categories:
    for i in range(1, 6):
        NEXT_LESSON_MAP[f"{cat}_mod_{i}"] = f"{cat}_mod_{i + 1}"
        NEXT_LESSON_MAP[f"{cat}_mod_{str(i).zfill(2)}"] = f"{cat}_mod_{i + 1}"
    NEXT_LESSON_MAP[f"{cat}_mod_6"] = f"{cat}_mod_cert"

# ==============================================================================
# 4. HELPER FUNCTION
# ==============================================================================
def get_next_lesson_id(current_id: str) -> str | None:
    """
    Devuelve el ID de la siguiente lección basado en la actual.
    Retorna None si no hay siguiente lección definida.
    """
    if current_id in NEXT_LESSON_MAP:
        return NEXT_LESSON_MAP[current_id]
    if "_mod_" in (current_id or ""):
        cat, mod_str = current_id.rsplit("_mod_", 1)
        if mod_str.isdigit():
            num = int(mod_str)
            if 1 <= num < 6:
                return f"{cat}_mod_{num + 1}"
            if num == 6:
                return f"{cat}_mod_cert"
    return None