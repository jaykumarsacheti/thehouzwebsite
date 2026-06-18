"""Backend API tests for The Houz Hospitality Group."""
import os
import pytest
import requests

BASE_URL = os.environ.get("BACKEND_URL", "https://objective-kirch-9.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_health_ok(self, session):
        r = session.get(f"{API}/health", timeout=30)
        assert r.status_code == 200
        data = r.json()
        assert data["status"] == "ok"
        assert data["resend_configured"] is False
        assert data["recipient"] == "thehouzhospitalitygroup@gmail.com"


# ---------- Contact CRUD ----------
class TestContact:
    def test_create_contact_valid(self, session):
        payload = {
            "full_name": "TEST_QA Tester",
            "email": "qa_pytest@test.com",
            "phone": "+91 9876543210",
            "subject": "The Houz",
            "message": "Pytest backend test message.",
        }
        r = session.post(f"{API}/contact", json=payload, timeout=30)
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["status"] == "success"
        assert isinstance(d["id"], str) and len(d["id"]) > 0
        assert d["email_sent"] is False
        assert d["email_error"] is None
        # Save id for cleanup verification
        pytest.created_id = d["id"]

    def test_create_contact_invalid_email(self, session):
        payload = {
            "full_name": "Invalid Email",
            "email": "not-an-email",
            "phone": "+91 9876543210",
            "subject": "The Houz",
            "message": "bad email",
        }
        r = session.post(f"{API}/contact", json=payload, timeout=30)
        assert r.status_code == 422

    def test_create_contact_missing_full_name(self, session):
        payload = {
            "email": "missing@test.com",
            "phone": "+91 9876543210",
            "subject": "The Houz",
            "message": "no name",
        }
        r = session.post(f"{API}/contact", json=payload, timeout=30)
        assert r.status_code == 422

    def test_create_contact_missing_message(self, session):
        payload = {
            "full_name": "No Message",
            "email": "nomsg@test.com",
            "phone": "+91 9876543210",
            "subject": "The Houz",
        }
        r = session.post(f"{API}/contact", json=payload, timeout=30)
        assert r.status_code == 422

    def test_list_contact_inquiries(self, session):
        r = session.get(f"{API}/contact", timeout=30)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) > 0
        first = data[0]
        # No _id field exposed
        assert "_id" not in first
        # Required fields present
        for key in ("id", "full_name", "email", "phone", "subject", "message", "created_at"):
            assert key in first
        # Sorted most recent first - our created inquiry should be present
        ids = [it["id"] for it in data]
        assert getattr(pytest, "created_id", None) in ids

    def test_list_sorted_desc(self, session):
        r = session.get(f"{API}/contact", timeout=30)
        data = r.json()
        if len(data) >= 2:
            assert data[0]["created_at"] >= data[1]["created_at"]
