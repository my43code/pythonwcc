from ..schemas import TestimonialPayload
from ..services.crud import build_crud_router

router = build_crud_router(
    "testimonials", TestimonialPayload, "/testimonials", "Testimonials",
    order_field="display_order", order_ascending=True,
)
