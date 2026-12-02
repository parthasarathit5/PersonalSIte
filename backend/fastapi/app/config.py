from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "T. Partha Sarathi Portfolio API"
    database_url: str = "postgresql+psycopg://postgres:postgres@localhost:5432/portfolio_db"
    allowed_origins: str = "http://localhost:5173,http://127.0.0.1:5173"
    admin_api_key: str = ""
    contact_recipient_email: str = ""
    smtp_host: str = ""
    smtp_port: int = 587
    smtp_username: str = ""
    smtp_password: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origins(self) -> list[str]:
        return [origin.strip() for origin in self.allowed_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()

