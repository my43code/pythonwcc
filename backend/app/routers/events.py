from ..schemas import EventPayload
from ..services.crud import build_crud_router

router = build_crud_router("events", EventPayload, "/events", "Events")
