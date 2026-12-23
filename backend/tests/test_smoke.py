import os
import sys
import tempfile
import unittest
from pathlib import Path

BACKEND_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BACKEND_ROOT))

# Force isolated temp SQLite before importing app modules
_TMP_DB = tempfile.NamedTemporaryFile(suffix=".db", delete=False)
_TMP_DB.close()
os.environ["DATABASE_URL"] = f"sqlite:///{_TMP_DB.name}"
os.environ["SECRET_KEY"] = "test-unified-secret-key-for-smoke-suite-only"
os.environ["ENVIRONMENT"] = "development"
os.environ["PADDLE_WEBHOOK_SECRET"] = "pdl_ntfset_test_secret"
os.environ["ENABLE_SCHEDULER"] = "false"

from fastapi.testclient import TestClient  # noqa: E402
from app.config import settings as config_settings  # noqa: E402
from app.core.settings import settings as core_settings  # noqa: E402
from app.core.security import create_access_token, get_password_hash, verify_password  # noqa: E402
from app.database import create_db, SessionLocal  # noqa: E402
from app.db.models import User, Lesson  # noqa: E402
import main  # noqa: E402


class OnixLingoSmokeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        create_db()
        db = SessionLocal()
        try:
            cls.student = User(
                username="student_smoke",
                email="student_smoke@example.com",
                hashed_password=get_password_hash("Pass1234!"),
                role="student",
                tier="free",
                is_pro=False,
                referral_code="ONX-SMOKE-STU1",
            )
            cls.referrer = User(
                username="referrer_smoke",
                email="referrer_smoke@example.com",
                hashed_password=get_password_hash("Pass1234!"),
                role="student",
                tier="free",
                is_pro=False,
                referral_code="ONX-SMOKE-REF1",
            )
            cls.admin = User(
                username="admin_smoke",
                email="admin_smoke@example.com",
                hashed_password=get_password_hash("Admin1234!"),
                role="admin",
                tier="executive",
                is_pro=True,
                referral_code="ONX-SMOKE-ADM1",
            )
            cls.oauth_user = User(
                username="google_smoke",
                email="google_smoke@example.com",
                hashed_password="OAUTH_LOGIN_GOOGLE_ACCOUNT",
                role="student",
                tier="free",
                is_pro=False,
                referral_code="ONX-SMOKE-GOOG",
            )
            cls.free_student = User(
                username="free_smoke",
                email="free_smoke@example.com",
                hashed_password=get_password_hash("Pass1234!"),
                role="student",
                tier="free",
                is_pro=False,
                referral_code="ONX-SMOKE-FRE1",
            )
            db.add_all([cls.student, cls.free_student, cls.referrer, cls.admin, cls.oauth_user])
            db.commit()
            db.refresh(cls.student)
            db.refresh(cls.free_student)
            db.refresh(cls.referrer)
            db.refresh(cls.admin)

            cls.student_token = create_access_token(cls.student.username, user_id=cls.student.id)
            cls.free_token = create_access_token(cls.free_student.username, user_id=cls.free_student.id)
            cls.admin_token = create_access_token(cls.admin.username, user_id=cls.admin.id)
            cls.reset_token = create_access_token(
                str(cls.admin.id), token_type="password_reset", user_id=cls.admin.id
            )
        finally:
            db.close()

        cls.client = TestClient(main.app)

    def test_01_unified_settings_and_password_safety(self):
        self.assertIs(config_settings, core_settings)
        self.assertEqual(config_settings.SECRET_KEY, core_settings.SECRET_KEY)
        self.assertFalse(verify_password("anything", "OAUTH_LOGIN_GOOGLE_ACCOUNT"))

    def test_02_health_and_router_wiring(self):
        res = self.client.get("/")
        self.assertEqual(res.status_code, 200)
        paths = {r.path for r in main.app.routes}
        self.assertIn("/api/v1/push/subscribe", paths)
        self.assertIn("/api/v1/voclessons/{lesson_id}", paths)
        self.assertIn("/api/v1/b2b/corporate-lead", paths)

    def test_03_reset_token_cannot_authenticate_api(self):
        res = self.client.get(
            "/api/v1/users/me",
            headers={"Authorization": f"Bearer {self.reset_token}"},
        )
        self.assertEqual(res.status_code, 401)

    def test_04_unauthenticated_endpoints_locked(self):
        self.assertEqual(self.client.get("/api/v1/ai/tts?text=hello").status_code, 401)
        self.assertEqual(self.client.get("/api/v1/voclessons/business_mod_1").status_code, 401)
        self.assertEqual(self.client.post("/api/v1/progress/debug/unlock-all/test").status_code, 401)

    def test_05_dev_activate_pro_blocked_for_student(self):
        res = self.client.post(
            "/api/v1/billing/dev-activate-pro",
            json={"tier": "executive"},
            headers={"Authorization": f"Bearer {self.student_token}"},
        )
        self.assertEqual(res.status_code, 403)

    def test_06_paddle_webhook_requires_valid_signature(self):
        for path in ("/api/v1/webhooks/paddle", "/api/v1/billing/webhook"):
            res = self.client.post(
                path,
                json={"event_type": "transaction.completed", "data": {"custom_data": {"internal_user_id": 1}}},
            )
            self.assertEqual(res.status_code, 400)

    def test_07_referral_single_use_enforced(self):
        headers = {"Authorization": f"Bearer {self.student_token}"}
        first = self.client.post(
            "/api/v1/billing/apply-referral",
            json={"referral_code": "ONX-SMOKE-REF1"},
            headers=headers,
        )
        self.assertEqual(first.status_code, 200)
        second = self.client.post(
            "/api/v1/billing/apply-referral",
            json={"referral_code": "ONX-SMOKE-REF1"},
            headers=headers,
        )
        self.assertEqual(second.status_code, 400)

    def test_08_admin_rbac_and_vocab_traversal_blocked(self):
        res = self.client.get(
            "/api/v1/admin/users",
            headers={"Authorization": f"Bearer {self.student_token}"},
        )
        self.assertEqual(res.status_code, 403)

        admin_res = self.client.get(
            "/api/v1/admin/users",
            headers={"Authorization": f"Bearer {self.admin_token}"},
        )
        self.assertEqual(admin_res.status_code, 200)

        trav = self.client.get(
            "/api/v1/voclessons/..%2F..%2Fconfig?lang=en",
            headers={"Authorization": f"Bearer {self.admin_token}"},
        )
        self.assertIn(trav.status_code, (400, 404))

    def test_09_db_lesson_lookup_and_b2b_lead(self):
        db = SessionLocal()
        try:
            db.add(Lesson(
                lesson_id="smoke-a1-1",
                language="en",
                category="standard",
                title="Smoke DB Lesson",
                level="A1",
                total_xp=50,
                content_json={
                    "id": "smoke-a1-1",
                    "title": "Smoke DB Lesson",
                    "level": "A1",
                    "total_xp": 50,
                    "stages": [{"id": "s1", "type": "lecture", "title": "Intro"}],
                },
            ))
            db.commit()
        finally:
            db.close()

        res = self.client.get(
            "/api/v1/lessons/smoke-a1-1?lang=en",
            headers={"Authorization": f"Bearer {self.free_token}"},
        )
        self.assertEqual(res.status_code, 403)  # free student blocked on non-free prefix 'smoke-'

        admin_res = self.client.get(
            "/api/v1/lessons/smoke-a1-1?lang=en",
            headers={"Authorization": f"Bearer {self.admin_token}"},
        )
        self.assertEqual(admin_res.status_code, 200)
        self.assertEqual(admin_res.json()["title"], "Smoke DB Lesson")

        lead = self.client.post(
            "/api/v1/b2b/corporate-lead",
            json={
                "companyName": "Acme Corp",
                "contactName": "Ana",
                "email": "ana@acme.com",
                "phone": "5551234567",
                "licenses": 25,
                "tier": "executive",
            },
        )
        self.assertEqual(lead.status_code, 200)


if __name__ == "__main__":
    unittest.main(verbosity=2)
