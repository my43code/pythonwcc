from typing import Annotated, Literal
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, EmailStr, Field
from supabase import Client

from ..dependencies import get_current_admin, get_supabase

router = APIRouter(prefix="/applications", tags=["Applications"])


class ApplicationPayload(BaseModel):
    full_name: str = Field(min_length=2, max_length=150)
    date_of_birth: str = Field(max_length=20)
    gender: str = Field(pattern=r"^(male|female|other)$")
    email: EmailStr
    phone: str = Field(min_length=4, max_length=40)
    address: str = Field(default="", max_length=500)
    previous_school: str = Field(default="", max_length=200)
    grade12_gpa: str = Field(default="", max_length=20)
    program_applied: str = Field(min_length=2, max_length=200)
    personal_statement: str = Field(default="", max_length=3000)
    guardian_name: str = Field(default="", max_length=150)
    guardian_phone: str = Field(default="", max_length=40)
    documents_url: str | None = None
    website: str = Field(default="", max_length=0, exclude=True)


class ApplicationStatusPayload(BaseModel):
    status: Literal["pending", "reviewing", "accepted", "rejected"]
    admin_notes: str = ""


@router.post("", status_code=status.HTTP_201_CREATED)
def submit_application(
    payload: ApplicationPayload,
    client: Annotated[Client, Depends(get_supabase)],
) -> dict[str, str]:
    data = payload.model_dump(exclude={"website"})
    data["status"] = "pending"
    result = client.table("applications").insert(data).execute().data
    if not result:
        raise HTTPException(status_code=500, detail="Application could not be saved")
    return {"message": "Your application has been submitted successfully. The WCC admissions team will review it and contact you."}


@router.get("/admin")
def list_applications(
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
    limit: int = Query(250, ge=1, le=500),
) -> list[dict]:
    return (
        client.table("applications").select("*")
        .order("created_at", desc=True).limit(limit).execute().data or []
    )


@router.patch("/{item_id}/status")
def update_application_status(
    item_id: UUID,
    payload: ApplicationStatusPayload,
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
) -> dict:
    result = (
        client.table("applications")
        .update({"status": payload.status, "admin_notes": payload.admin_notes})
        .eq("id", str(item_id)).execute().data
    )
    if not result:
        raise HTTPException(status_code=404, detail="Application not found")
    return result[0]


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_application(
    item_id: UUID,
    client: Annotated[Client, Depends(get_supabase)],
    _admin: Annotated[dict, Depends(get_current_admin)],
) -> None:
    client.table("applications").delete().eq("id", str(item_id)).execute()
