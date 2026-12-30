"""Vercel serverless entrypoint for Project Hours Tracker (FastAPI)."""
from pathlib import Path
import sys
import traceback

BACKEND_DIR = Path(__file__).resolve().parents[1] / "backend"
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

try:
    from app.main import app  # noqa: E402, F401
except Exception:
    from fastapi import FastAPI
    from fastapi.responses import JSONResponse

    err = traceback.format_exc()
    app = FastAPI(title="Project Hours Tracker (Startup Error)")

    @app.api_route("/{path:path}", methods=["GET", "POST", "PUT", "PATCH", "DELETE"])
    def _startup_error(path: str):
        return JSONResponse(status_code=500, content={"error": "startup_failed", "traceback": err})
