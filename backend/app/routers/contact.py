from typing import Annotated, Literal
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, EmailStr, Field
from supabase import Client

from ..dependencies import get_current_admin, get_supabase

router = APIRouter(prefix="/contact", tags=["Contact"])


class ContactPayload(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str | None = Field(default=None, max_length=40)
    subject: str = Field(min_length=2, max_length=180)
    message: str = Field(min_length=10, max_length=5000)
    website: str = Field(default="", max_length=0, exclude=True)


class ContactStatusPayload(BaseModel):
    status: Literal["new", "read", "replied", "archived"]


@router.post("", status_code=status.HTTP_201_CREATED)
def submit_enquiry(
    payload: ContactPayload,
    client: Annotated[Client, Depends(get_supabase)],
) -> dict[str, str]:
    data = payload.model_dump(exclude={"website"})
    result = client.table("contact_submissions").insert(data).execute().data
    if not result:
        raise HTTPException(status_code=500, detail="Your enquiry could not be saved")
    return {"message": "Thank you. The WCC team will respond to your enquiry."}


@router.get("/admin")
def list_enquiries(
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
    limit: int = Query(250, ge=1, le=500),
) -> list[dict]:
    return (
        client.table("contact_submissions").select("*")
        .order("created_at", desc=True).limit(limit).execute().data or []
    )


@router.patch("/{item_id}/status")
def update_enquiry_status(
    item_id: UUID,
    payload: ContactStatusPayload,
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
) -> dict:
    result = (
        client.table("contact_submissions").update({"status": payload.status})
        .eq("id", str(item_id)).execute().data
    )
    if not result:
        raise HTTPException(status_code=404, detail="Enquiry not found")
    return result[0]


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_enquiry(
    item_id: UUID,
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
) -> None:
    client.table("contact_submissions").delete().eq("id", str(item_id)).execute()
