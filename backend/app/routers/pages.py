from ..schemas import PagePayload
from ..services.crud import build_crud_router

router = build_crud_router("pages", PagePayload, "/pages", "Pages")
