from ..schemas import BannerPayload
from ..services.crud import build_crud_router

router = build_crud_router(
    "banners", BannerPayload, "/banners", "Banners",
    order_field="display_order", order_ascending=True,
)
