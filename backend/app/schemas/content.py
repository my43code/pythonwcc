from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ContentPayload(BaseModel):
    model_config = ConfigDict(extra="forbid")


class StaffPayload(ContentPayload):
    name: str = Field(min_length=2, max_length=120)
    title: str = Field(min_length=2, max_length=160)
    position: str = ""
    bio: str = ""
    email: EmailStr | None = None
    phone: str | None = None
    linkedin_url: str | None = None
    photo_url: str | None = None
    display_order: int = 0
    published: bool = True


class ProgramPayload(ContentPayload):
    title: str = Field(min_length=2, max_length=180)
    slug: str = Field(pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    award: str = Field(min_length=2, max_length=120)
    duration: str = Field(min_length=1, max_length=80)
    fees: str = Field(default="", max_length=500)
    requirements_file: str | None = Field(default=None, pattern=r"^[a-f0-9]{32}[.]pdf$")
    summary: str = ""
    description: str = ""
    entry_requirements: list[str] = []
    image_url: str | None = None
    featured: bool = False
    published: bool = True


class NewsPayload(ContentPayload):
    title: str = Field(min_length=2, max_length=200)
    slug: str = Field(pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    excerpt: str = ""
    body: str = ""
    category: str = "Announcement"
    image_url: str | None = None
    published_at: datetime | None = None
    published: bool = False


class EventPayload(ContentPayload):
    title: str = Field(min_length=2, max_length=200)
    slug: str = Field(pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    summary: str = ""
    description: str = ""
    venue: str | None = None
    starts_at: datetime
    ends_at: datetime | None = None
    image_url: str | None = None
    registration_url: str | None = None
    published: bool = True


class MediaPayload(ContentPayload):
    title: str = Field(min_length=2, max_length=180)
    media_type: str = Field(pattern=r"^(image|video)$")
    url: str
    thumbnail_url: str | None = None
    alt_text: str = ""
    display_order: int = 0
    published: bool = True


class PagePayload(ContentPayload):
    title: str = Field(min_length=2, max_length=200)
    slug: str = Field(pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    eyebrow: str = Field(default="", max_length=100)
    summary: str = ""
    body: str = ""
    image_url: str | None = None
    published: bool = True
