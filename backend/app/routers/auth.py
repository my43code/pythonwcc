from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, EmailStr
from supabase import Client

from ..config import Settings, get_settings
from ..dependencies import get_current_admin, get_supabase

router = APIRouter(prefix="/auth", tags=["Authentication"])


class LoginPayload(BaseModel):
    email: EmailStr
    password: str


class ForgotPasswordPayload(BaseModel):
    email: EmailStr


class ResetPasswordPayload(BaseModel):
    access_token: str
    new_password: str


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


@router.post("/forgot-password")
def forgot_password(
    payload: ForgotPasswordPayload,
    client: Annotated[Client, Depends(get_supabase)],
    settings: Annotated[Settings, Depends(get_settings)],
) -> dict:
    redirect_url = f"{settings.frontend_url}/admin/reset-password"
    try:
        client.auth.reset_password_email(payload.email, {"redirect_to": redirect_url})
    except Exception:
        pass
    return {"message": "If that email is registered, a reset link has been sent."}


@router.post("/reset-password")
def reset_password(
    payload: ResetPasswordPayload,
    client: Annotated[Client, Depends(get_supabase)],
) -> dict:
    try:
        client.auth.admin.update_user_by_id(
            client.auth.get_user(payload.access_token).user.id,
            {"password": payload.new_password},
        )
    except Exception as exc:
        raise HTTPException(status_code=400, detail="Password reset failed. The link may have expired.") from exc
    return {"message": "Password updated successfully."}


class InviteAdminPayload(BaseModel):
    email: EmailStr
    full_name: str
    password: str


@router.post("/setup-admin")
def setup_admin(
    payload: InviteAdminPayload,
    client: Annotated[Client, Depends(get_supabase)],
) -> dict:
    """One-time setup: create the first admin when no admins exist."""
    existing = client.table("profiles").select("id").eq("role", "admin").limit(1).execute().data
    if existing:
        raise HTTPException(status_code=403, detail="Admin already exists. Use invite-admin instead.")
    try:
        response = client.auth.sign_up({"email": payload.email, "password": payload.password})
        user = response.user
        if not user:
            raise ValueError("Sign-up did not return a user")
        client.table("profiles").upsert({
            "id": str(user.id),
            "full_name": payload.full_name,
            "role": "admin",
        }).execute()
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Setup failed: {exc}") from exc
    return {"message": f"First admin account created for {payload.email}"}


@router.post("/invite-admin")
def invite_admin(
    payload: InviteAdminPayload,
    client: Annotated[Client, Depends(get_supabase)],
    admin: Annotated[dict, Depends(get_current_admin)],
) -> dict:
    try:
        response = client.auth.sign_up({"email": payload.email, "password": payload.password})
        user = response.user
        if not user:
            raise ValueError("Sign-up did not return a user")
        client.table("profiles").upsert({
            "id": str(user.id),
            "full_name": payload.full_name,
            "role": "admin",
        }).execute()
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Could not create admin: {exc}") from exc
    return {"message": f"Admin account created for {payload.email}"}


@router.get("/me")
def me(admin: Annotated[dict, Depends(get_current_admin)]) -> dict:
    return admin
