"""SQLAlchemy 2.x database engine & session management.

Supports PostgreSQL 16+ in Docker/Production and SQLite for zero-setup local runs.
"""
from collections.abc import Generator
from sqlalchemy import create_engine, event
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

from app.config import settings

db_url = settings.normalized_database_url()
is_sqlite = db_url.startswith("sqlite")

connect_args = {"check_same_thread": False} if is_sqlite else {}
engine = create_engine(
    db_url,
    connect_args=connect_args,
    future=True,
    pool_pre_ping=not is_sqlite,
)

if is_sqlite:
    @event.listens_for(engine, "connect")
    def _enable_sqlite_fk(dbapi_connection, _connection_record):
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA foreign_keys=ON;")
        cursor.close()

SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def init_db() -> None:
    from sqlalchemy import inspect, text
    from app import models  # noqa: F401
    Base.metadata.create_all(bind=engine)
    # Safe additive migrations for existing PostgreSQL/SQLite volumes
    inspector = inspect(engine)
    tables = inspector.get_table_names()
    if "users" in tables:
        cols = {c["name"] for c in inspector.get_columns("users")}
        if "password_hash" not in cols:
            with engine.begin() as conn:
                conn.execute(text("ALTER TABLE users ADD COLUMN password_hash TEXT"))
    if "projects" in tables:
        pcols = {c["name"] for c in inspector.get_columns("projects")}
        if "item_type" not in pcols:
            with engine.begin() as conn:
                conn.execute(text("ALTER TABLE projects ADD COLUMN item_type VARCHAR(16) NOT NULL DEFAULT 'project'"))
