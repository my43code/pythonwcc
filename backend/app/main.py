from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import get_settings
from .routers import (
    auth,
    contact,
    events,
    media,
    news,
    pages,
    programs,
    settings,
    staff,
)

configuration = get_settings()
app = FastAPI(title=configuration.app_name, version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[configuration.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

for router in (auth.router, contact.router, staff.router, programs.router, news.router, events.router, media.router, pages.router, settings.router):
    app.include_router(router, prefix=configuration.api_prefix)


@app.get("/health", tags=["system"])
def health() -> dict[str, str]:
    return {"status": "ok", "service": configuration.app_name}
