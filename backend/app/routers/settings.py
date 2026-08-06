from typing import Annotated, Any

from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
from supabase import Client

from ..dependencies import get_current_admin, get_supabase

router = APIRouter(prefix="/settings", tags=["Settings"])


class SettingPayload(BaseModel):
    value: dict[str, Any] = Field(default_factory=dict)


@router.get("")
def list_settings(client: Annotated[Client, Depends(get_supabase)]) -> dict:
    rows = client.table("site_settings").select("key,value").execute().data or []
    return {row["key"]: row["value"] for row in rows}


@router.put("/{key}")
def update_setting(
    key: str,
    payload: SettingPayload,
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
) -> dict:
    return client.table("site_settings").upsert({"key": key, "value": payload.value}).execute().data[0]
