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
    fees_breakdown: str = ""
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
    author_name: str = Field(default="", max_length=120)
    excerpt: str = ""
    body: str = ""
    category: str = "Announcement"
    image_url: str | None = None
    image2_url: str | None = None
    video_url: str | None = None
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


class SlidePayload(ContentPayload):
    eyebrow: str = ""
    heading: str = Field(min_length=2, max_length=300)
    description: str = ""
    image_url: str | None = None
    button_text: str = "Learn more"
    button_url: str = "/programs"
    button2_text: str = ""
    button2_url: str = ""
    display_order: int = 0
    published: bool = True


class DocumentPayload(ContentPayload):
    title: str = Field(min_length=2, max_length=200)
    slug: str = Field(pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
    category: str = Field(pattern=r"^(fees|application|prospectus|policy|general)$")
    description: str = ""
    file_path: str | None = None
    file_type: str = "pdf"
    file_size: int = 0
    display_order: int = 0
    published: bool = True


class TestimonialPayload(ContentPayload):
    name: str = Field(min_length=2, max_length=120)
    role: str = ""
    quote: str = Field(min_length=10, max_length=1000)
    photo_url: str | None = None
    display_order: int = 0
    published: bool = True


class BannerPayload(ContentPayload):
    title: str = Field(min_length=2, max_length=200)
    image_url: str
    link_url: str = ""
    placement: str = Field(default="homepage", pattern=r"^(homepage|sidebar|popup|all)$")
    starts_at: datetime | None = None
    ends_at: datetime | None = None
    display_order: int = 0
    published: bool = True


class PageSectionPayload(ContentPayload):
    page_slug: str = Field(min_length=1, max_length=100)
    section_type: str = Field(pattern=r"^(card|timeline|step|requirement|date|goal|feature|facility|cta)$")
    title: str = ""
    subtitle: str = ""
    content: str = ""
    image_url: str | None = None
    icon: str = ""
    link_url: str = ""
    link_label: str = ""
    display_order: int = 0
    published: bool = True
