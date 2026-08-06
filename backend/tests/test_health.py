from fastapi.testclient import TestClient

from app.main import app


def test_health() -> None:
    response = TestClient(app).get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_dynamic_content_routes_are_registered() -> None:
    schema = TestClient(app).get("/openapi.json").json()
    paths = schema["paths"]
    for path in ("/api/contact", "/api/contact/admin", "/api/pages", "/api/staff", "/api/programs", "/api/news", "/api/events", "/api/media"):
        assert path in paths
