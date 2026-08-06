from typing import Annotated

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from supabase import Client, create_client

from .config import Settings, get_settings

bearer = HTTPBearer(auto_error=False)


def get_supabase(settings: Annotated[Settings, Depends(get_settings)]) -> Client:
    key = settings.supabase_service_role_key or settings.supabase_anon_key
    if not settings.supabase_url or not key:
        raise HTTPException(status_code=503, detail="Supabase is not configured")
    return create_client(settings.supabase_url, key)


def get_current_admin(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
    client: Annotated[Client, Depends(get_supabase)],
) -> dict:
    if credentials is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Sign in required")
    try:
        user_response = client.auth.get_user(credentials.credentials)
        user = user_response.user
        if user is None:
            raise ValueError("User was not found")
        profile = (
            client.table("profiles")
            .select("id,full_name,role")
            .eq("id", str(user.id))
            .single()
            .execute()
            .data
        )
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid session") from exc
    if not profile or profile.get("role") not in {"admin", "super_admin"}:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Admin access required")
    return {**profile, "email": user.email}
