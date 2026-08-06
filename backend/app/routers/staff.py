from ..schemas import StaffPayload
from ..services.crud import build_crud_router

router = build_crud_router("staff", StaffPayload, "/staff", "Staff")
