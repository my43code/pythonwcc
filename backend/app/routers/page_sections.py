from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from supabase import Client

from ..dependencies import get_current_admin, get_supabase
from ..schemas import PageSectionPayload

router = APIRouter(prefix="/page-sections", tags=["Page Sections"])


@router.get("")
def list_sections(
    client: Annotated[Client, Depends(get_supabase)],
    page_slug: str | None = Query(None),
    limit: int = Query(200, ge=1, le=500),
) -> list[dict]:
    q = client.table("page_sections").select("*").eq("published", True)
    if page_slug:
        q = q.eq("page_slug", page_slug)
    return q.order("display_order", desc=False).limit(limit).execute().data or []


@router.get("/admin")
def list_admin_sections(
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
    page_slug: str | None = Query(None),
    limit: int = Query(500, ge=1, le=1000),
) -> list[dict]:
    q = client.table("page_sections").select("*")
    if page_slug:
        q = q.eq("page_slug", page_slug)
    return q.order("display_order", desc=False).limit(limit).execute().data or []


@router.post("", status_code=status.HTTP_201_CREATED)
def create_section(
    payload: PageSectionPayload,
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
) -> dict:
    return client.table("page_sections").insert(payload.model_dump(mode="json")).execute().data[0]


@router.put("/{item_id}")
def update_section(
    item_id: UUID,
    payload: PageSectionPayload,
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
) -> dict:
    result = (
        client.table("page_sections")
        .update(payload.model_dump(mode="json"))
        .eq("id", str(item_id))
        .execute()
        .data
    )
    if not result:
        raise HTTPException(status_code=404, detail="Section not found")
    return result[0]


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_section(
    item_id: UUID,
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
) -> None:
    client.table("page_sections").delete().eq("id", str(item_id)).execute()
