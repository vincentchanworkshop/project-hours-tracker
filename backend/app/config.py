"""Application settings loaded from environment variables."""
from decimal import Decimal
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    APP_ENV: str = "development"
    APP_NAME: str = "Project Hours Tracker"
    DATABASE_URL: str = "sqlite:///./projectbill.db"
    REDIS_CACHE_URL: str = "redis://localhost:6379/0"
    REDIS_CORE_URL: str = "redis://localhost:6380/0"
    AUTO_SEED: bool = True

    # Bank Reconciliation Tolerances (Controller Policy)
    BANK_FEE_CAP_HKD: Decimal = Decimal("500.00")
    BANK_FEE_CAP_USD: Decimal = Decimal("65.00")
    BANK_FEE_CAP_SGD: Decimal = Decimal("85.00")
    BANK_FEE_CAP_CNY: Decimal = Decimal("450.00")
    FX_AUTO_TOLERANCE_PCT: Decimal = Decimal("1.00")
    FX_SOFT_FLAG_PCT: Decimal = Decimal("2.00")

    def normalized_database_url(self) -> str:
        import os
        url = (self.DATABASE_URL or "").strip()
        if url == "sqlite:///./projectbill.db" and os.environ.get("VERCEL"):
            url = "sqlite:////tmp/projectbill.db"
        if url.startswith("postgres://"):
            url = "postgresql+psycopg://" + url[len("postgres://"):]
        elif url.startswith("postgresql://") and "+psycopg" not in url:
            url = "postgresql+psycopg://" + url[len("postgresql://"):]
        # Strip channel_binding=require if present (compat with psycopg pooler)
        url = url.replace("&channel_binding=require", "").replace("channel_binding=require&", "")
        return url

    def fee_cap_for(self, currency: str) -> Decimal:
        caps = {
            "HKD": self.BANK_FEE_CAP_HKD,
            "USD": self.BANK_FEE_CAP_USD,
            "SGD": self.BANK_FEE_CAP_SGD,
            "CNY": self.BANK_FEE_CAP_CNY,
        }
        return caps.get(currency.upper(), Decimal("500.00"))


settings = Settings()
