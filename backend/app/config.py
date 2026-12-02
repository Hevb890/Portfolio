from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "Feedback API"
    environment: str = "production"
    allowed_origins: list[str] = ["http://localhost:3000"]
    rate_limit: str = "10/minute"
    log_level: str = "INFO"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()