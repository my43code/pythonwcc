from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "WCC Website API"
    environment: str = "development"
    api_prefix: str = "/api"
    frontend_url: str = "http://localhost:5173"
    extra_cors_origins: str = ""
    supabase_url: str = ""
    supabase_anon_key: str = ""
    supabase_service_role_key: str = ""

    @property
    def cors_origins(self) -> list[str]:
        origins = [self.frontend_url]
        if self.extra_cors_origins:
            origins.extend(o.strip() for o in self.extra_cors_origins.split(",") if o.strip())
        return origins

    model_config = SettingsConfigDict(
        env_file=(".env", "../.env"),
        env_file_encoding="utf-8",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()
