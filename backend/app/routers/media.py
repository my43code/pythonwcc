from ..schemas import MediaPayload
from ..services.crud import build_crud_router

router = build_crud_router("media", MediaPayload, "/media", "Media")
