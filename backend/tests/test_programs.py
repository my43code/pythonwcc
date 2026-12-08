from unittest.mock import Mock
from uuid import uuid4

import pytest
from fastapi.testclient import TestClient

from app.dependencies import get_current_admin, get_supabase
from app.main import app


@pytest.fixture
def program_api():
    database = Mock()
    app.dependency_overrides[get_supabase] = lambda: database
    try:
        yield TestClient(app), database
    finally:
        app.dependency_overrides.pop(get_supabase, None)
        app.dependency_overrides.pop(get_current_admin, None)


def test_upload_requires_admin(program_api):
    client, database = program_api
    response = client.post("/api/programs/requirements/upload", files={
        "file": ("requirements.pdf", b"%PDF-1.7", "application/pdf"),
    })
    assert response.status_code == 401
    database.storage.from_.assert_not_called()


def test_admin_upload_rejects_non_pdf(program_api):
    client, database = program_api
    app.dependency_overrides[get_current_admin] = lambda: {"role": "admin"}
    response = client.post("/api/programs/requirements/upload", files={
        "file": ("requirements.pdf", b"not a PDF", "application/pdf"),
    })
    assert response.status_code == 415
    database.storage.from_.assert_not_called()


def test_download_filters_for_published_programs(program_api):
    client, database = program_api
    program_id = str(uuid4())
    published_query = database.table.return_value.select.return_value.eq.return_value.eq
    published_query.return_value.limit.return_value.execute.return_value.data = []
    response = client.get(f"/api/programs/{program_id}/requirements")
    assert response.status_code == 404
    published_query.assert_called_once_with("published", True)
    database.storage.from_.assert_not_called()
