from typing import Annotated
from uuid import UUID, uuid4

from fastapi import Depends, HTTPException, Response, UploadFile
from starlette.concurrency import run_in_threadpool
from supabase import Client

from ..dependencies import get_current_admin, get_supabase
from ..schemas import ProgramPayload
from ..services.crud import build_crud_router

router = build_crud_router("programs", ProgramPayload, "/programs", "Programs")
BUCKET = "program-requirements"
MAX_FILE_SIZE = 5 * 1024 * 1024


@router.post("/requirements/upload", status_code=201)
async def upload_requirements(
    file: UploadFile,
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
) -> dict:
    content = await file.read(MAX_FILE_SIZE + 1)
    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(status_code=413, detail="Requirements PDF must be 5 MB or less")
    if file.content_type != "application/pdf" or not content.startswith(b"%PDF-"):
        raise HTTPException(status_code=415, detail="Upload a PDF document")
    path = f"{uuid4().hex}.pdf"
    await run_in_threadpool(client.storage.from_(BUCKET).upload, path, content, {"content-type": "application/pdf"})
    return {"path": path}


@router.get("/{item_id}/requirements")
def download_requirements(item_id: UUID, client: Annotated[Client, Depends(get_supabase)]) -> Response:
    items = (client.table("programs").select("requirements_file").eq("id", str(item_id))
             .eq("published", True).limit(1).execute().data)
    if not items or not items[0]["requirements_file"]:
        raise HTTPException(status_code=404, detail="No published requirements document")
    content = client.storage.from_(BUCKET).download(items[0]["requirements_file"])
    return Response(content, media_type="application/pdf", headers={
        "Content-Disposition": "attachment; filename=entry-requirements.pdf",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
    })
