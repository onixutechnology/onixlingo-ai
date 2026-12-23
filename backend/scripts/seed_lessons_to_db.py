"""Idempotent script to seed standard, pro, and vocab JSON lessons into PostgreSQL/SQLite."""
import json
import sys
from pathlib import Path

BACKEND_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND_ROOT))

from dotenv import load_dotenv
load_dotenv(BACKEND_ROOT / ".env")

from app.database import create_db, SessionLocal
from app.db.models import Lesson

SOURCES = [
    ("standard", BACKEND_ROOT / "app" / "data" / "lessons"),
    ("pro", BACKEND_ROOT / "app" / "datapro" / "lessonspro"),
    ("vocab", BACKEND_ROOT / "app" / "voclessons" / "lessons"),
]
ALLOWED_LANGS = {"en", "fr", "zh"}


def _infer_lang_and_id(base_dir: Path, json_path: Path) -> tuple[str, str]:
    rel = json_path.relative_to(base_dir)
    if len(rel.parts) >= 2 and rel.parts[0] in ALLOWED_LANGS:
        return rel.parts[0], json_path.stem
    return "en", json_path.stem


def seed_all():
    create_db()
    db = SessionLocal()
    try:
        existing_keys = {
            (row[0], row[1], row[2])
            for row in db.query(Lesson.lesson_id, Lesson.language, Lesson.category).all()
        }
        batch = []
        inserted = 0
        skipped = 0

        for category, base_dir in SOURCES:
            if not base_dir.exists():
                continue
            for json_file in base_dir.rglob("*.json"):
                lang, lid = _infer_lang_and_id(base_dir, json_file)
                if category == "standard" and "chess" in json_file.parts:
                    continue
                key = (lid, lang, category)
                if key in existing_keys:
                    skipped += 1
                    continue
                try:
                    data = json.loads(json_file.read_text(encoding="utf-8"))
                    if not isinstance(data, dict) or "stages" not in data:
                        continue
                except Exception:
                    continue

                existing_keys.add(key)
                batch.append(
                    Lesson(
                        lesson_id=lid,
                        language=lang,
                        category=category,
                        title=str(data.get("title") or lid),
                        level=str(data.get("level") or "A1"),
                        total_xp=int(data.get("total_xp") or 0),
                        content_json=data,
                    )
                )
                inserted += 1
                if len(batch) >= 250:
                    db.bulk_save_objects(batch)
                    db.commit()
                    batch.clear()

        if batch:
            db.bulk_save_objects(batch)
            db.commit()

        print(f"SEED_COMPLETE inserted={inserted} skipped={skipped} total_in_db={db.query(Lesson).count()}")
    finally:
        db.close()


if __name__ == "__main__":
    seed_all()
