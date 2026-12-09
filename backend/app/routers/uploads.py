from typing import Annotated
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException, UploadFile
from starlette.concurrency import run_in_threadpool
from supabase import Client

from ..config import Settings, get_settings
from ..dependencies import get_current_admin, get_supabase

router = APIRouter(prefix="/uploads", tags=["Uploads"])

ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}
ALLOWED_DOC_TYPES = {"application/pdf"}
IMAGE_BUCKET = "uploads"
DOCUMENT_BUCKET = "documents"
MAX_IMAGE_SIZE = 5 * 1024 * 1024
MAX_DOC_SIZE = 10 * 1024 * 1024


def public_url(settings: Settings, bucket: str, path: str) -> str:
    return f"{settings.supabase_url}/storage/v1/object/public/{bucket}/{path}"


@router.post("/image", status_code=201)
async def upload_image(
    file: UploadFile,
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
    settings: Annotated[Settings, Depends(get_settings)],
) -> dict:
    if file.content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(status_code=415, detail="Upload a JPG, PNG, WebP or GIF image")
    content = await file.read(MAX_IMAGE_SIZE + 1)
    if len(content) > MAX_IMAGE_SIZE:
        raise HTTPException(status_code=413, detail="Image must be 5 MB or less")
    ext = file.filename.rsplit(".", 1)[-1].lower() if file.filename and "." in file.filename else "jpg"
    if ext not in ("jpg", "jpeg", "png", "webp", "gif"):
        ext = "jpg"
    path = f"{uuid4().hex}.{ext}"
    await run_in_threadpool(
        client.storage.from_(IMAGE_BUCKET).upload,
        path, content, {"content-type": file.content_type},
    )
    return {"path": path, "url": public_url(settings, IMAGE_BUCKET, path)}


@router.post("/document", status_code=201)
async def upload_document(
    file: UploadFile,
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
    settings: Annotated[Settings, Depends(get_settings)],
) -> dict:
    if file.content_type not in ALLOWED_DOC_TYPES:
        raise HTTPException(status_code=415, detail="Upload a PDF document")
    content = await file.read(MAX_DOC_SIZE + 1)
    if len(content) > MAX_DOC_SIZE:
        raise HTTPException(status_code=413, detail="Document must be 10 MB or less")
    if not content.startswith(b"%PDF-"):
        raise HTTPException(status_code=415, detail="Invalid PDF file")
    path = f"{uuid4().hex}.pdf"
    await run_in_threadpool(
        client.storage.from_(DOCUMENT_BUCKET).upload,
        path, content, {"content-type": "application/pdf"},
    )
    return {"path": path, "url": public_url(settings, DOCUMENT_BUCKET, path)}
