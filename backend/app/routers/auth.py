from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, EmailStr
from supabase import Client

from ..dependencies import get_current_admin, get_supabase

router = APIRouter(prefix="/auth", tags=["Authentication"])


class LoginPayload(BaseModel):
    email: EmailStr
    password: str


@router.post("/login")
def login(payload: LoginPayload, client: Annotated[Client, Depends(get_supabase)]) -> dict:
    try:
        response = client.auth.sign_in_with_password({"email": payload.email, "password": payload.password})
    except Exception as exc:
        raise HTTPException(status_code=401, detail="Invalid email or password") from exc
    return {
        "access_token": response.session.access_token,
        "refresh_token": response.session.refresh_token,
        "expires_in": response.session.expires_in,
    }


@router.get("/me")
def me(admin: Annotated[dict, Depends(get_current_admin)]) -> dict:
    return admin
