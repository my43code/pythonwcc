from typing import Annotated
from uuid import UUID

from fastapi import Depends, HTTPException, Query, Response
from supabase import Client

from ..config import Settings, get_settings
from ..dependencies import get_current_admin, get_supabase
from ..schemas import DocumentPayload
from ..services.crud import build_crud_router

router = build_crud_router(
    "documents", DocumentPayload, "/documents", "Documents",
    order_field="display_order", order_ascending=True,
)

BUCKET = "documents"


@router.get("/category/{category}")
def list_by_category(
    category: str,
    client: Annotated[Client, Depends(get_supabase)],
    settings: Annotated[Settings, Depends(get_settings)],
    limit: int = Query(50, ge=1, le=100),
) -> list[dict]:
    rows = (
        client.table("documents").select("*")
        .eq("published", True).eq("category", category)
        .order("display_order").limit(limit).execute().data or []
    )
    for row in rows:
        if row.get("file_path"):
            row["download_url"] = f"{settings.supabase_url}/storage/v1/object/public/{BUCKET}/{row['file_path']}"
    return rows


@router.get("/{item_id}/download")
def download_document(
    item_id: UUID,
    client: Annotated[Client, Depends(get_supabase)],
) -> Response:
    items = (
        client.table("documents").select("title,file_path")
        .eq("id", str(item_id)).eq("published", True)
        .limit(1).execute().data
    )
    if not items or not items[0].get("file_path"):
        raise HTTPException(status_code=404, detail="Document not found")
    content = client.storage.from_(BUCKET).download(items[0]["file_path"])
    safe_title = items[0]["title"].replace('"', "").replace("\\", "")[:80]
    return Response(content, media_type="application/pdf", headers={
        "Content-Disposition": f'attachment; filename="{safe_title}.pdf"',
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
    })
