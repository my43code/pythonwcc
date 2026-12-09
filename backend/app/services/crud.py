from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel
from supabase import Client

from ..dependencies import get_current_admin, get_supabase


def build_crud_router(
    table: str,
    schema: type[BaseModel],
    prefix: str,
    tag: str,
    order_field: str = "created_at",
    order_ascending: bool = False,
) -> APIRouter:
    router = APIRouter(prefix=prefix, tags=[tag])

    @router.get("")
    def list_items(
        client: Annotated[Client, Depends(get_supabase)],
        limit: int = Query(100, ge=1, le=250),
    ) -> list[dict]:
        return (
            client.table(table).select("*").eq("published", True)
            .order(order_field, desc=not order_ascending).limit(limit).execute().data or []
        )

    @router.get("/admin")
    def list_admin_items(
        client: Annotated[Client, Depends(get_supabase)],
        _admin: Annotated[dict, Depends(get_current_admin)],
        limit: int = Query(250, ge=1, le=500),
    ) -> list[dict]:
        return client.table(table).select("*").order(order_field, desc=not order_ascending).limit(limit).execute().data or []

    @router.get("/{item_id}")
    def get_item(item_id: UUID, client: Annotated[Client, Depends(get_supabase)]) -> dict:
        item = (
            client.table(table).select("*").eq("id", str(item_id)).eq("published", True)
            .maybe_single().execute().data
        )
        if not item:
            raise HTTPException(status_code=404, detail=f"{tag} item not found")
        return item

    @router.post("", status_code=status.HTTP_201_CREATED)
    def create_item(
        payload: schema,  # type: ignore[valid-type]
        client: Annotated[Client, Depends(get_supabase)],
        _admin: Annotated[dict, Depends(get_current_admin)],
    ) -> dict:
        return client.table(table).insert(payload.model_dump(mode="json")).execute().data[0]

    @router.put("/{item_id}")
    def update_item(
        item_id: UUID,
        payload: schema,  # type: ignore[valid-type]
        client: Annotated[Client, Depends(get_supabase)],
        _admin: Annotated[dict, Depends(get_current_admin)],
    ) -> dict:
        result = client.table(table).update(payload.model_dump(mode="json")).eq("id", str(item_id)).execute().data
        if not result:
            raise HTTPException(status_code=404, detail=f"{tag} item not found")
        return result[0]

    @router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
    def delete_item(
        item_id: UUID,
        client: Annotated[Client, Depends(get_supabase)],
        _admin: Annotated[dict, Depends(get_current_admin)],
    ) -> None:
        client.table(table).delete().eq("id", str(item_id)).execute()

    return router
