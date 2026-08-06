from ..schemas import NewsPayload
from ..services.crud import build_crud_router

router = build_crud_router("news", NewsPayload, "/news", "News")
