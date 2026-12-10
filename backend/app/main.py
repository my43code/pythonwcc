from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import get_settings
from .routers import (
    applications,
    auth,
    banners,
    contact,
    documents,
    events,
    media,
    news,
    page_sections,
    pages,
    programs,
    settings,
    slides,
    staff,
    testimonials,
    uploads,
)

configuration = get_settings()
app = FastAPI(title=configuration.app_name, version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=configuration.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

for router in (
    auth.router, contact.router, staff.router, programs.router,
    news.router, events.router, media.router, pages.router,
    page_sections.router, settings.router, slides.router,
    documents.router, testimonials.router, banners.router,
    applications.router, uploads.router,
):
    app.include_router(router, prefix=configuration.api_prefix)


@app.get("/health", tags=["system"])
def health() -> dict[str, str]:
    return {"status": "ok", "service": configuration.app_name}
