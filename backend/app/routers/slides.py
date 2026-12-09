from ..schemas import SlidePayload
from ..services.crud import build_crud_router

router = build_crud_router(
    "slides", SlidePayload, "/slides", "Slides",
    order_field="display_order", order_ascending=True,
)
