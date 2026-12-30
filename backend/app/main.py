"""Novus ProjectBill — FastAPI Application & REST API (/api/v1)."""
from __future__ import annotations

from contextlib import asynccontextmanager
import csv
from datetime import date, timedelta
from decimal import Decimal, ROUND_HALF_UP
import io
from pathlib import Path

from fastapi import Depends, FastAPI, File, Header, HTTPException, Query, UploadFile
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy import desc, func, select
from sqlalchemy.orm import Session, joinedload

from app.auth import create_access_token, decode_access_token, hash_password, revoke_token, verify_password
from app.cache import cache_service
from app.config import settings
from app.database import SessionLocal, get_db, init_db
from app.models import (
    AuditLog,
    BankAccount,
    BankTransaction,
    Client,
    Invoice,
    PeriodLock,
    Project,
    ProjectTargetHistory,
    ReconciliationMatch,
    TimeEntry,
    User,
    UserGroup,
)
from app.schemas import (
    BulkDeleteTimeEntriesRequest,
    CopyRangeRequest,
    LoginRequest,
    ManualMatchRequest,
    ProjectCreate,
    ProjectTargetUpdate,
    ProjectUpdate,
    TimeEntryCellUpsert,
    UserCreate,
    UserGroupCreate,
    UserGroupUpdate,
    UserUpdate,
)
from app.seed import seed_demo_data
from app.services.analytics import build_dashboard_summary
from app.services.audit import record_audit, verify_audit_chain
from app.services.reconciliation import import_bank_csv, run_auto_match

STATIC_DIR = Path(__file__).resolve().parents[1] / "static"


def _q2(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def _safe_csv_cell(value: object) -> str:
    """Prevent CSV formula injection (=, +, -, @, tab, CR)."""
    s = str(value if value is not None else "")
    if s and s[0] in ("=", "+", "-", "@", "\t", "\r"):
        return f"'{s}"
    return s


_BOOTSTRAPPED = False
_BOOTSTRAP_ERROR: str | None = None


def _ensure_bootstrapped() -> None:
    global _BOOTSTRAPPED, _BOOTSTRAP_ERROR
    if _BOOTSTRAPPED:
        return
    try:
        init_db()
        if settings.AUTO_SEED:
            with SessionLocal() as db:
                seed_demo_data(db)
        _BOOTSTRAPPED = True
        _BOOTSTRAP_ERROR = None
    except Exception as exc:
        _BOOTSTRAP_ERROR = f"{type(exc).__name__}: {exc}"


@asynccontextmanager
async def lifespan(_app: FastAPI):
    _ensure_bootstrapped()
    yield


app = FastAPI(title=settings.APP_NAME, version="1.0.0", lifespan=lifespan)


@app.middleware("http")
async def _lazy_bootstrap_middleware(request, call_next):
    if not _BOOTSTRAPPED and not request.url.path.startswith("/api/v1/health"):
        _ensure_bootstrapped()
    return await call_next(request)

if STATIC_DIR.exists():
    app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


@app.get("/favicon.ico", include_in_schema=False)
def favicon():
    fav = STATIC_DIR / "favicon.svg"
    if fav.exists():
        return FileResponse(str(fav), media_type="image/svg+xml")
    raise HTTPException(status_code=404)


@app.get("/")
def serve_spa():
    index = STATIC_DIR / "index.html"
    if index.exists():
        return FileResponse(str(index), headers={"Cache-Control": "no-store"})
    return {"message": "Novus ProjectBill API is running", "docs": "/docs"}


@app.get("/api/v1/health")
def health():
    return {
        "status": "ok",
        "app": settings.APP_NAME,
        "db_dialect": "sqlite" if settings.normalized_database_url().startswith("sqlite") else "postgresql",
        "cache_backend": cache_service.backend_mode,
        "bootstrapped": _BOOTSTRAPPED,
        "bootstrap_error": _BOOTSTRAP_ERROR,
    }


def _serialize_user(u: User) -> dict:
    return {
        "id": u.id,
        "full_name": u.full_name,
        "email": u.email,
        "role": u.role,
        "user_group_id": u.user_group_id,
        "user_group_code": u.user_group.code if u.user_group else None,
        "user_group_name": u.user_group.name if u.user_group else None,
        "user_group_color": u.user_group.color_hex if u.user_group else "#64748b",
        "is_active": u.is_active,
    }


def _extract_bearer(authorization: str | None, token_q: str | None = None) -> str | None:
    if authorization and authorization.lower().startswith("bearer "):
        return authorization.split(" ", 1)[1].strip()
    if token_q:
        return token_q.strip()
    return None


def get_current_user(
    authorization: str | None = Header(default=None),
    token: str | None = Query(default=None),
    db: Session = Depends(get_db),
) -> User:
    raw = _extract_bearer(authorization, token)
    if not raw:
        raise HTTPException(status_code=401, detail="Authentication required.")
    payload = decode_access_token(raw)
    if not payload:
        raise HTTPException(status_code=401, detail="Invalid or expired session.")
    user = db.execute(
        select(User).options(joinedload(User.user_group)).where(User.id == payload["sub"])
    ).scalar_one_or_none()
    if not user or not user.is_active:
        raise HTTPException(status_code=401, detail="Account disabled or not found.")
    return user


def require_admin(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin privileges required.")
    return current_user


@app.post("/api/v1/auth/login")
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    user = db.execute(
        select(User).options(joinedload(User.user_group)).where(func.lower(User.email) == email)
    ).scalar_one_or_none()
    if not user or not user.is_active or not verify_password(payload.password, user.password_hash):
        record_audit(db, "login_failed", "user", email, f"Failed login attempt for {email}", "Auth")
        db.commit()
        raise HTTPException(status_code=401, detail="Invalid email or password.")
    token = create_access_token(user.id, user.email, user.role)
    record_audit(db, "login", "user", user.id, f"User signed in: {user.email}", user.full_name)
    db.commit()
    return {"access_token": token, "token_type": "bearer", "user": _serialize_user(user)}


@app.post("/api/v1/auth/logout")
def logout(authorization: str | None = Header(default=None)):
    raw = _extract_bearer(authorization)
    if raw:
        revoke_token(raw)
    return {"status": "signed_out"}


@app.get("/api/v1/auth/me")
def me(current_user: User = Depends(get_current_user)):
    return _serialize_user(current_user)


# ---------------------------------------------------------------------------
# User Groups CRUD (with soft-delete guard per AC-02)
# ---------------------------------------------------------------------------
@app.get("/api/v1/user-groups")
def list_user_groups(include_inactive: bool = False, _u: User = Depends(get_current_user), db: Session = Depends(get_db)):
    stmt = select(UserGroup)
    if not include_inactive:
        stmt = stmt.where(UserGroup.is_active.is_(True))
    groups = db.execute(stmt.order_by(UserGroup.code)).scalars().all()
    results = []
    for g in groups:
        member_count = db.execute(select(func.count(User.id)).where(User.user_group_id == g.id)).scalar() or 0
        entry_count = db.execute(select(func.count(TimeEntry.id)).where(TimeEntry.user_group_id == g.id)).scalar() or 0
        results.append({
            "id": g.id,
            "code": g.code,
            "name": g.name,
            "description": g.description or "",
            "default_hourly_rate": f"{_q2(Decimal(g.default_hourly_rate)):.2f}",
            "color_hex": g.color_hex,
            "is_active": g.is_active,
            "member_count": member_count,
            "time_entry_count": entry_count,
        })
    return results


@app.post("/api/v1/user-groups", status_code=201)
def create_user_group(payload: UserGroupCreate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    code_up = payload.code.strip().upper()
    existing = db.execute(
        select(UserGroup).where(func.upper(UserGroup.code) == code_up, UserGroup.is_active.is_(True))
    ).scalar_one_or_none()
    if existing:
        raise HTTPException(status_code=409, detail=f"User group code '{code_up}' already exists.")
    g = UserGroup(
        code=code_up,
        name=payload.name.strip(),
        description=payload.description,
        default_hourly_rate=_q2(payload.default_hourly_rate),
        color_hex=payload.color_hex,
    )
    db.add(g)
    db.flush()
    record_audit(db, "create", "user_group", g.id, f"Created user group {g.code} ({g.name})", "Admin")
    db.commit()
    cache_service.invalidate_prefix("pb:dash:")
    return {"id": g.id, "code": g.code, "name": g.name, "default_hourly_rate": f"{g.default_hourly_rate:.2f}", "color_hex": g.color_hex}


@app.patch("/api/v1/user-groups/{group_id}")
def update_user_group(group_id: str, payload: UserGroupUpdate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    g = db.get(UserGroup, group_id)
    if not g:
        raise HTTPException(status_code=404, detail="User group not found.")
    if payload.name is not None:
        g.name = payload.name.strip()
    if payload.description is not None:
        g.description = payload.description
    if payload.default_hourly_rate is not None:
        g.default_hourly_rate = _q2(payload.default_hourly_rate)
    if payload.color_hex is not None:
        g.color_hex = payload.color_hex
    record_audit(db, "update", "user_group", g.id, f"Updated user group {g.code}", "Admin")
    db.commit()
    cache_service.invalidate_prefix("pb:dash:")
    return {"id": g.id, "code": g.code, "name": g.name, "default_hourly_rate": f"{g.default_hourly_rate:.2f}", "color_hex": g.color_hex}


@app.delete("/api/v1/user-groups/{group_id}")
def delete_user_group(
    group_id: str,
    archive: bool = False,
    force: bool = False,
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    g = db.get(UserGroup, group_id)
    if not g:
        raise HTTPException(status_code=404, detail="User group not found.")
    entry_count = db.execute(select(func.count(TimeEntry.id)).where(TimeEntry.user_group_id == group_id)).scalar() or 0
    if force:
        code = g.code
        # Detach members from this group before removing
        for u in db.execute(select(User).where(User.user_group_id == group_id)).scalars().all():
            u.user_group_id = None
        for te in db.execute(select(TimeEntry).where(TimeEntry.user_group_id == group_id)).scalars().all():
            db.delete(te)
        db.delete(g)
        record_audit(db, "delete", "user_group", group_id, f"Removed group {code} (deleted {entry_count} time entries)", admin.full_name)
        db.commit()
        cache_service.invalidate_prefix("pb:dash:")
        return {"status": "deleted", "id": group_id, "deleted_entries": entry_count}
    if entry_count > 0 and not archive:
        raise HTTPException(
            status_code=409,
            detail=f"Cannot hard-delete '{g.code}' because it has {entry_count} logged time entries. Use archive=true to deactivate.",
        )
    if archive or entry_count > 0:
        g.is_active = False
        record_audit(db, "soft_delete", "user_group", g.id, f"Archived user group {g.code}", admin.full_name)
        db.commit()
        return {"status": "archived", "id": g.id, "code": g.code}
    for u in db.execute(select(User).where(User.user_group_id == group_id)).scalars().all():
        u.user_group_id = None
    db.delete(g)
    record_audit(db, "delete", "user_group", group_id, f"Deleted unused user group {g.code}", admin.full_name)
    db.commit()
    return {"status": "deleted", "id": group_id}


@app.post("/api/v1/user-groups/{group_id}/restore")
def restore_user_group(group_id: str, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    g = db.get(UserGroup, group_id)
    if not g:
        raise HTTPException(status_code=404, detail="User group not found.")
    g.is_active = True
    record_audit(db, "restore", "user_group", g.id, f"Restored user group {g.code}", "Admin")
    db.commit()
    return {"status": "restored", "id": g.id}


# ---------------------------------------------------------------------------
# Users (Admin CRUD with password management)
# ---------------------------------------------------------------------------
@app.get("/api/v1/users")
def list_users(_u: User = Depends(get_current_user), db: Session = Depends(get_db)):
    users = db.execute(select(User).options(joinedload(User.user_group)).order_by(User.full_name)).scalars().all()
    results = []
    for u in users:
        data = _serialize_user(u)
        data["time_entry_count"] = db.execute(select(func.count(TimeEntry.id)).where(TimeEntry.user_id == u.id)).scalar() or 0
        results.append(data)
    return results


@app.post("/api/v1/users", status_code=201)
def create_user(payload: UserCreate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    if db.execute(select(User.id).where(func.lower(User.email) == email)).scalar_one_or_none():
        raise HTTPException(status_code=409, detail=f"Email '{email}' is already registered.")
    u = User(
        full_name=payload.full_name.strip(),
        email=email,
        password_hash=hash_password(payload.password),
        role=payload.role,
        user_group_id=payload.user_group_id or None,
        is_active=True,
    )
    db.add(u)
    db.flush()
    record_audit(db, "create", "user", u.id, f"Created user {u.full_name} ({u.email}, role={u.role})", admin.full_name)
    db.commit()
    u = db.execute(select(User).options(joinedload(User.user_group)).where(User.id == u.id)).scalar_one()
    return _serialize_user(u)


@app.patch("/api/v1/users/{user_id}")
def update_user(user_id: str, payload: UserUpdate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    u = db.get(User, user_id)
    if not u:
        raise HTTPException(status_code=404, detail="User not found.")
    if payload.full_name is not None:
        u.full_name = payload.full_name.strip()
    if payload.role is not None:
        u.role = payload.role
    if payload.user_group_id is not None:
        u.user_group_id = payload.user_group_id or None
    if payload.is_active is not None:
        if u.id == admin.id and not payload.is_active:
            raise HTTPException(status_code=400, detail="You cannot deactivate your own admin account.")
        u.is_active = payload.is_active
    if payload.password:
        u.password_hash = hash_password(payload.password)
    record_audit(db, "update", "user", u.id, f"Updated user {u.email} (role={u.role}, active={u.is_active})", admin.full_name)
    db.commit()
    u = db.execute(select(User).options(joinedload(User.user_group)).where(User.id == u.id)).scalar_one()
    return _serialize_user(u)


@app.delete("/api/v1/users/{user_id}")
def deactivate_user(
    user_id: str,
    archive: bool = False,
    force: bool = False,
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    if user_id == admin.id:
        raise HTTPException(status_code=400, detail="You cannot delete or deactivate your own admin account.")
    u = db.get(User, user_id)
    if not u:
        raise HTTPException(status_code=404, detail="User not found.")
    cnt = db.execute(select(func.count(TimeEntry.id)).where(TimeEntry.user_id == user_id)).scalar() or 0
    if force:
        email = u.email
        if cnt > 0:
            for te in db.execute(select(TimeEntry).where(TimeEntry.user_id == user_id)).scalars().all():
                db.delete(te)
        db.delete(u)
        record_audit(db, "delete", "user", user_id, f"Removed member {email} (deleted {cnt} time entries)", admin.full_name)
        db.commit()
        cache_service.invalidate_prefix("pb:dash:")
        return {"status": "deleted", "id": user_id, "deleted_entries": cnt}
    if cnt > 0 or archive:
        u.is_active = False
        record_audit(db, "deactivate", "user", u.id, f"Disabled member {u.email} ({cnt} time entries retained)", admin.full_name)
        db.commit()
        return {"status": "disabled", "id": u.id}
    email = u.email
    db.delete(u)
    record_audit(db, "delete", "user", user_id, f"Deleted unused member {email}", admin.full_name)
    db.commit()
    return {"status": "deleted", "id": user_id}


# ---------------------------------------------------------------------------
# Projects & Target Hours Versioning (AC-03)
# ---------------------------------------------------------------------------
@app.get("/api/v1/projects")
def list_projects(include_inactive: bool = False, _u: User = Depends(get_current_user), db: Session = Depends(get_db)):
    stmt = select(Project).options(joinedload(Project.client), joinedload(Project.target_history))
    if not include_inactive:
        stmt = stmt.where(Project.is_active.is_(True))
    projects = db.execute(stmt.order_by(Project.code)).scalars().unique().all()
    return [
        {
            "id": p.id,
            "code": p.code,
            "name": p.name,
            "client_name": p.client.legal_name if p.client else "",
            "brand_tag": p.brand_tag,
            "region_tag": p.region_tag,
            "cost_center": p.cost_center,
            "billing_model": p.billing_model,
            "item_type": getattr(p, "item_type", "project") or "project",
            "start_date": p.start_date.isoformat() if p.start_date else "",
            "end_date": p.end_date.isoformat() if p.end_date else "",
            "currency": p.currency,
            "is_active": p.is_active,
            "contracted_cap_hours": f"{_q2(Decimal(p.contracted_cap_hours)):.2f}",
            "operational_target_hours": f"{_q2(Decimal(p.operational_target_hours)):.2f}",
            "contingency_buffer_hours": f"{_q2(Decimal(p.contingency_buffer_hours)):.2f}",
            "rollover_in_hours": f"{_q2(Decimal(p.rollover_in_hours)):.2f}",
            "baseline_version": p.baseline_version,
            "time_entry_count": db.execute(select(func.count(TimeEntry.id)).where(TimeEntry.project_id == p.id)).scalar() or 0,
            "history": [
                {
                    "version": h.version,
                    "old_target_hours": f"{_q2(Decimal(h.old_target_hours)):.2f}",
                    "new_target_hours": f"{_q2(Decimal(h.new_target_hours)):.2f}",
                    "delta_hours": f"{_q2(Decimal(h.delta_hours)):.2f}",
                    "change_reason": h.change_reason,
                    "cr_ref": h.cr_ref or "",
                    "actor_name": h.actor_name,
                    "created_at": h.created_at.isoformat(),
                }
                for h in p.target_history
            ],
        }
        for p in projects
    ]


@app.post("/api/v1/projects", status_code=201)
def create_project(payload: ProjectCreate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    client = db.execute(select(Client).where(Client.code == payload.client_code.upper())).scalar_one_or_none()
    if not client:
        client = Client(code=payload.client_code.upper(), legal_name=payload.client_code, currency=payload.currency)
        db.add(client)
        db.flush()
    p = Project(
        client_id=client.id,
        code=payload.code.strip().upper(),
        name=payload.name.strip(),
        brand_tag=payload.brand_tag,
        region_tag=payload.region_tag,
        cost_center=payload.cost_center,
        billing_model=payload.billing_model,
        item_type=payload.item_type if payload.item_type in ("project", "product") else "project",
        currency=payload.currency,
        contracted_cap_hours=_q2(payload.contracted_cap_hours),
        operational_target_hours=_q2(payload.operational_target_hours),
        contingency_buffer_hours=_q2(payload.contingency_buffer_hours),
        rollover_in_hours=_q2(payload.rollover_in_hours),
        start_date=payload.start_date,
        end_date=payload.end_date,
    )
    db.add(p)
    db.flush()
    record_audit(db, "create", "project", p.id, f"Created project {p.code} target={p.operational_target_hours}h", admin.full_name)
    db.commit()
    cache_service.invalidate_prefix("pb:dash:")
    return {"id": p.id, "code": p.code, "name": p.name}


@app.patch("/api/v1/projects/{project_id}")
def update_project(project_id: str, payload: ProjectUpdate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    p = db.get(Project, project_id)
    if not p:
        raise HTTPException(status_code=404, detail="Project not found.")
    if payload.name is not None:
        p.name = payload.name.strip()
    if payload.brand_tag is not None:
        p.brand_tag = payload.brand_tag.strip()
    if payload.region_tag is not None:
        p.region_tag = payload.region_tag.strip()
    if payload.billing_model is not None:
        p.billing_model = payload.billing_model
    if payload.item_type in ("project", "product"):
        p.item_type = payload.item_type
    if payload.cost_center is not None:
        p.cost_center = payload.cost_center
    if payload.start_date is not None:
        p.start_date = payload.start_date
    if payload.end_date is not None:
        p.end_date = payload.end_date
    record_audit(db, "update", "project", p.id, f"Updated project {p.code} ({p.name})", admin.full_name)
    db.commit()
    cache_service.invalidate_prefix("pb:dash:")
    return {"id": p.id, "code": p.code, "name": p.name}


@app.delete("/api/v1/projects/{project_id}")
def delete_project(
    project_id: str,
    archive: bool = False,
    force: bool = False,
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    p = db.get(Project, project_id)
    if not p:
        raise HTTPException(status_code=404, detail="Project not found.")
    cnt = db.execute(select(func.count(TimeEntry.id)).where(TimeEntry.project_id == project_id)).scalar() or 0
    if force:
        code = p.code
        for te in db.execute(select(TimeEntry).where(TimeEntry.project_id == project_id)).scalars().all():
            db.delete(te)
        for h in list(p.target_history):
            db.delete(h)
        db.delete(p)
        record_audit(db, "delete", "project", project_id, f"Removed project {code} (deleted {cnt} time entries)", admin.full_name)
        db.commit()
        cache_service.invalidate_prefix("pb:dash:")
        return {"status": "deleted", "id": project_id, "deleted_entries": cnt}
    if cnt > 0 and not archive:
        raise HTTPException(status_code=409, detail=f"Cannot delete '{p.code}' because it has {cnt} time entries. Archive instead.")
    if archive or cnt > 0:
        p.is_active = False
        record_audit(db, "soft_delete", "project", p.id, f"Archived project {p.code}", admin.full_name)
        db.commit()
        cache_service.invalidate_prefix("pb:dash:")
        return {"status": "archived", "id": p.id}
    for h in list(p.target_history):
        db.delete(h)
    db.delete(p)
    record_audit(db, "delete", "project", project_id, f"Deleted unused project {p.code}", admin.full_name)
    db.commit()
    cache_service.invalidate_prefix("pb:dash:")
    return {"status": "deleted", "id": project_id}


@app.post("/api/v1/projects/{project_id}/restore")
def restore_project(project_id: str, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    p = db.get(Project, project_id)
    if not p:
        raise HTTPException(status_code=404, detail="Project not found.")
    p.is_active = True
    record_audit(db, "restore", "project", p.id, f"Restored project {p.code}", admin.full_name)
    db.commit()
    cache_service.invalidate_prefix("pb:dash:")
    return {"status": "restored", "id": p.id}


@app.put("/api/v1/projects/{project_id}/targets")
def update_project_target(project_id: str, payload: ProjectTargetUpdate, admin: User = Depends(require_admin), db: Session = Depends(get_db)):
    p = db.get(Project, project_id)
    if not p:
        raise HTTPException(status_code=404, detail="Project not found.")
    old_target = _q2(Decimal(p.operational_target_hours))
    new_target = _q2(payload.operational_target_hours)
    delta = _q2(new_target - old_target)
    p.operational_target_hours = new_target
    if payload.contracted_cap_hours is not None:
        p.contracted_cap_hours = _q2(payload.contracted_cap_hours)
    if payload.contingency_buffer_hours is not None:
        p.contingency_buffer_hours = _q2(payload.contingency_buffer_hours)
    if payload.rollover_in_hours is not None:
        p.rollover_in_hours = _q2(payload.rollover_in_hours)
    p.baseline_version += 1

    hist = ProjectTargetHistory(
        project_id=p.id,
        version=p.baseline_version,
        old_target_hours=old_target,
        new_target_hours=new_target,
        delta_hours=delta,
        change_reason=payload.change_reason,
        cr_ref=payload.cr_ref,
        actor_name=payload.actor_name,
    )
    db.add(hist)
    record_audit(
        db,
        "target_rebaseline",
        "project",
        p.id,
        f"{p.code} v{p.baseline_version}: target {old_target}h->{new_target}h reserve={p.contingency_buffer_hours}h rollover={p.rollover_in_hours}h ({payload.change_reason})",
        admin.full_name,
    )
    db.commit()
    cache_service.invalidate_prefix("pb:dash:")
    return {
        "id": p.id,
        "code": p.code,
        "baseline_version": p.baseline_version,
        "operational_target_hours": f"{new_target:.2f}",
        "contingency_buffer_hours": f"{p.contingency_buffer_hours:.2f}",
        "rollover_in_hours": f"{p.rollover_in_hours:.2f}",
    }


# ---------------------------------------------------------------------------
# Time Entries & Monthly Billable Calendar (AC-01, AC-04)
# ---------------------------------------------------------------------------
@app.get("/api/v1/calendar")
def get_calendar(
    month: str = Query(default="2026-10", pattern=r"^\d{4}-\d{2}$"),
    project_id: str | None = None,
    user_group_id: str | None = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    stmt = select(TimeEntry).options(
        joinedload(TimeEntry.project), joinedload(TimeEntry.user), joinedload(TimeEntry.user_group)
    )
    if current_user.role != "admin":
        stmt = stmt.where(TimeEntry.user_id == current_user.id)
    if project_id:
        stmt = stmt.where(TimeEntry.project_id == project_id)
    if user_group_id:
        stmt = stmt.where(TimeEntry.user_group_id == user_group_id)
    entries = db.execute(stmt.order_by(TimeEntry.work_date.asc())).scalars().all()
    entries = [e for e in entries if e.work_date.strftime("%Y-%m") == month]

    lock = db.execute(select(PeriodLock).where(PeriodLock.period_month == month)).scalar_one_or_none()
    return {
        "month": month,
        "is_locked": bool(lock and lock.is_locked),
        "entries": [
            {
                "id": e.id,
                "project_id": e.project_id,
                "project_code": e.project.code if e.project else "",
                "user_id": e.user_id,
                "user_name": e.user.full_name if e.user else "",
                "user_group_id": e.user_group_id,
                "user_group_code": e.user_group.code if e.user_group else "",
                "user_group_color": e.user_group.color_hex if e.user_group else "#64748B",
                "work_date": e.work_date.isoformat(),
                "hours": f"{_q2(Decimal(e.hours)):.2f}",
                "work_type": e.work_type,
                "workstream_bucket": e.workstream_bucket,
                "remarks": e.remarks,
                "overtime_review_flag": e.overtime_review_flag,
                "status": e.status,
                "version": e.version,
            }
            for e in entries
        ],
    }


@app.put("/api/v1/time-entries/cell")
def upsert_time_entry_cell(payload: TimeEntryCellUpsert, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    if current_user.role != "admin" and payload.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="You can only log or edit your own timesheet.")
    month_str = payload.work_date.strftime("%Y-%m")
    lock = db.execute(select(PeriodLock).where(PeriodLock.period_month == month_str)).scalar_one_or_none()
    if lock and lock.is_locked:
        raise HTTPException(
            status_code=403,
            detail=f"Period {month_str} is LOCKED. Direct edits are blocked; use a Finance Credit/Debit Memo adjustment.",
        )

    existing = db.execute(
        select(TimeEntry).where(
            TimeEntry.project_id == payload.project_id,
            TimeEntry.user_id == payload.user_id,
            TimeEntry.user_group_id == payload.user_group_id,
            TimeEntry.work_date == payload.work_date,
        )
    ).scalar_one_or_none()

    if existing and existing.status == "locked":
        raise HTTPException(status_code=403, detail="Cannot edit a LOCKED/INVOICED time entry.")
    if existing and payload.expected_version is not None and existing.version != payload.expected_version:
        raise HTTPException(status_code=409, detail="Version conflict: entry was modified by another session.")

    # AC-01: Daily combined total across all projects for this user
    other_sum = db.execute(
        select(func.coalesce(func.sum(TimeEntry.hours), 0)).where(
            TimeEntry.user_id == payload.user_id,
            TimeEntry.work_date == payload.work_date,
            TimeEntry.id != (existing.id if existing else "__none__"),
        )
    ).scalar()
    daily_total = _q2(Decimal(str(other_sum)) + payload.hours)
    if daily_total > Decimal("24.00"):
        raise HTTPException(
            status_code=422,
            detail=f"Total hours across all projects on {payload.work_date} cannot exceed 24.00 hours (attempted: {daily_total:.2f}h).",
        )

    overtime_flag = daily_total > Decimal("12.00")
    if overtime_flag and len(payload.remarks.strip()) < 20:
        raise HTTPException(
            status_code=422,
            detail=f"Daily total {daily_total:.2f}h exceeds 12.00h. A detailed remark (min. 20 chars) is required for PM overtime review.",
        )

    grp = db.get(UserGroup, payload.user_group_id)
    if not grp:
        raise HTTPException(status_code=404, detail="User group not found.")

    if existing:
        existing.hours = _q2(payload.hours)
        existing.work_type = payload.work_type
        existing.workstream_bucket = payload.workstream_bucket
        existing.ticket_or_cr_ref = payload.ticket_or_cr_ref
        existing.remarks = payload.remarks.strip()
        existing.rate_multiplier = _q2(payload.rate_multiplier)
        existing.overtime_review_flag = overtime_flag
        existing.version += 1
        entry = existing
        action = "update"
    else:
        entry = TimeEntry(
            project_id=payload.project_id,
            user_id=payload.user_id,
            user_group_id=payload.user_group_id,
            work_date=payload.work_date,
            hours=_q2(payload.hours),
            work_type=payload.work_type,
            workstream_bucket=payload.workstream_bucket,
            hourly_rate_snapshot=grp.default_hourly_rate,
            rate_multiplier=_q2(payload.rate_multiplier),
            ticket_or_cr_ref=payload.ticket_or_cr_ref,
            remarks=payload.remarks.strip(),
            overtime_review_flag=overtime_flag,
            status="draft",
        )
        db.add(entry)
        db.flush()
        action = "create"

    record_audit(
        db,
        action,
        "time_entry",
        entry.id,
        f"{payload.work_date} {payload.hours:.2f}h ({payload.work_type}) remarks='{payload.remarks[:40]}'",
        "User",
    )
    db.commit()
    cache_service.invalidate_prefix("pb:dash:")
    return {
        "id": entry.id,
        "hours": f"{entry.hours:.2f}",
        "daily_total": f"{daily_total:.2f}",
        "overtime_review_flag": overtime_flag,
        "warning": f"Overtime review flagged: daily total is {daily_total:.2f}h (>12h)." if overtime_flag else None,
        "version": entry.version,
    }


@app.delete("/api/v1/time-entries/{entry_id}")
def delete_time_entry(entry_id: str, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    entry = db.get(TimeEntry, entry_id)
    if not entry:
        raise HTTPException(status_code=404, detail="Time entry not found.")
    if current_user.role != "admin" and entry.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="You can only delete your own timesheet entries.")
    month_str = entry.work_date.strftime("%Y-%m")
    lock = db.execute(select(PeriodLock).where(PeriodLock.period_month == month_str)).scalar_one_or_none()
    if lock and lock.is_locked:
        raise HTTPException(status_code=403, detail=f"Period {month_str} is LOCKED; cannot delete entries.")
    if entry.status == "locked":
        raise HTTPException(status_code=403, detail="Cannot delete a LOCKED/INVOICED time entry.")
    summary = f"Deleted {entry.work_date} {entry.hours:.2f}h ({entry.work_type})"
    db.delete(entry)
    record_audit(db, "delete", "time_entry", entry_id, summary, current_user.full_name)
    db.commit()
    cache_service.invalidate_prefix("pb:dash:")
    return {"status": "deleted", "id": entry_id}


@app.post("/api/v1/time-entries/bulk-delete")
def bulk_delete_time_entries(
    payload: BulkDeleteTimeEntriesRequest,
    admin: User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    deleted = 0
    for eid in set(payload.entry_ids):
        entry = db.get(TimeEntry, eid)
        if not entry:
            continue
        month_str = entry.work_date.strftime("%Y-%m")
        lock = db.execute(select(PeriodLock).where(PeriodLock.period_month == month_str)).scalar_one_or_none()
        if (lock and lock.is_locked) or entry.status == "locked":
            continue
        db.delete(entry)
        deleted += 1
    if deleted > 0:
        record_audit(db, "bulk_delete", "time_entry", f"{deleted}-entries", f"Admin bulk-deleted {deleted} marked time entries", admin.full_name)
        db.commit()
        cache_service.invalidate_prefix("pb:dash:")
    return {"status": "deleted", "deleted": deleted}


@app.post("/api/v1/time-entries/copy-range")
def copy_time_entries_range(
    payload: CopyRangeRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if payload.source_to < payload.source_from:
        raise HTTPException(status_code=422, detail="Source end date must be on or after source start date.")
    span_days = (payload.source_to - payload.source_from).days
    if span_days > 62:
        raise HTTPException(status_code=422, detail="You can copy up to 62 days at a time.")

    stmt = select(TimeEntry).where(
        TimeEntry.work_date >= payload.source_from,
        TimeEntry.work_date <= payload.source_to,
    )
    if current_user.role != "admin":
        stmt = stmt.where(TimeEntry.user_id == current_user.id)
    source_entries = db.execute(stmt.order_by(TimeEntry.work_date.asc())).scalars().all()
    if not source_entries:
        return {"created": 0, "updated": 0, "skipped": 0, "target_month": payload.target_start.strftime("%Y-%m")}

    created = 0
    updated = 0
    skipped = 0
    lock_cache: dict[str, bool] = {}

    for src in source_entries:
        offset = (src.work_date - payload.source_from).days
        dest_date = payload.target_start + timedelta(days=offset)
        dest_month = dest_date.strftime("%Y-%m")
        if dest_month not in lock_cache:
            lk = db.execute(select(PeriodLock).where(PeriodLock.period_month == dest_month)).scalar_one_or_none()
            lock_cache[dest_month] = bool(lk and lk.is_locked)
        if lock_cache[dest_month]:
            skipped += 1
            continue

        existing = db.execute(
            select(TimeEntry).where(
                TimeEntry.project_id == src.project_id,
                TimeEntry.user_id == src.user_id,
                TimeEntry.user_group_id == src.user_group_id,
                TimeEntry.work_date == dest_date,
            )
        ).scalar_one_or_none()

        if existing:
            if not payload.overwrite or existing.status == "locked":
                skipped += 1
                continue
            existing_other = db.execute(
                select(func.coalesce(func.sum(TimeEntry.hours), 0)).where(
                    TimeEntry.user_id == src.user_id,
                    TimeEntry.work_date == dest_date,
                    TimeEntry.id != existing.id,
                )
            ).scalar()
            if _q2(Decimal(str(existing_other)) + Decimal(src.hours)) > Decimal("24.00"):
                skipped += 1
                continue
            existing.hours = src.hours
            existing.work_type = src.work_type
            existing.workstream_bucket = src.workstream_bucket
            existing.remarks = src.remarks
            existing.rate_multiplier = src.rate_multiplier
            existing.version += 1
            updated += 1
        else:
            existing_sum = db.execute(
                select(func.coalesce(func.sum(TimeEntry.hours), 0)).where(
                    TimeEntry.user_id == src.user_id,
                    TimeEntry.work_date == dest_date,
                )
            ).scalar()
            if _q2(Decimal(str(existing_sum)) + Decimal(src.hours)) > Decimal("24.00"):
                skipped += 1
                continue
            db.add(TimeEntry(
                project_id=src.project_id,
                user_id=src.user_id,
                user_group_id=src.user_group_id,
                work_date=dest_date,
                hours=src.hours,
                work_type=src.work_type,
                workstream_bucket=src.workstream_bucket,
                hourly_rate_snapshot=src.hourly_rate_snapshot,
                rate_multiplier=src.rate_multiplier,
                ticket_or_cr_ref=src.ticket_or_cr_ref,
                remarks=src.remarks,
                status="draft",
            ))
            created += 1

    if created > 0 or updated > 0:
        record_audit(
            db,
            "copy_range",
            "time_entry",
            f"{payload.source_from}->{payload.target_start}",
            f"Copied {payload.source_from}..{payload.source_to} to {payload.target_start} (created={created}, updated={updated}, skipped={skipped})",
            current_user.full_name,
        )
        db.commit()
        cache_service.invalidate_prefix("pb:dash:")
    return {
        "created": created,
        "updated": updated,
        "skipped": skipped,
        "target_month": payload.target_start.strftime("%Y-%m"),
    }


# ---------------------------------------------------------------------------
# Dashboard Analytics & Safe CSV Export
# ---------------------------------------------------------------------------
@app.get("/api/v1/analytics/dashboard")
def get_dashboard(
    month: str | None = Query(default="2026-10"),
    project_id: str | None = Query(default=None),
    _u: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    cache_key = f"pb:dash:{month or 'all'}:{project_id or 'all'}"
    cached = cache_service.get_json(cache_key)
    if cached is not None:
        return cached
    data = build_dashboard_summary(db, month=month, project_id=project_id)
    cache_service.set_json(cache_key, data, ttl_seconds=60)
    return data


@app.get("/api/v1/exports/projects.csv")
def export_projects_csv(
    month: str | None = Query(default="2026-10"),
    project_id: str | None = Query(default=None),
    _u: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    summary = build_dashboard_summary(db, month=month, project_id=project_id)
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["Code", "Project Name", "Brand", "Region", "Billing Model", "Target Hrs", "Actual Hrs", "Billable Hrs", "Non-Billable Hrs", "Burn %", "Status"])
    for r in summary["projects"]:
        writer.writerow([
            _safe_csv_cell(r["code"]),
            _safe_csv_cell(r["name"]),
            _safe_csv_cell(r["brand_tag"]),
            _safe_csv_cell(r["region_tag"]),
            _safe_csv_cell(r["billing_model"]),
            r["effective_target_hours"],
            r["actual_total_hours"],
            r["billable_hours"],
            r["non_billable_hours"],
            r["burn_pct"],
            r["alert_status"],
        ])
    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": f"attachment; filename=novus_projectbill_{month or 'all'}.csv"},
    )


# ---------------------------------------------------------------------------
# Invoices & Bank Reconciliation Workbench
# ---------------------------------------------------------------------------
@app.get("/api/v1/invoices")
def list_invoices(db: Session = Depends(get_db)):
    invs = db.execute(select(Invoice).options(joinedload(Invoice.client)).order_by(Invoice.invoice_no)).scalars().all()
    return [
        {
            "id": inv.id,
            "invoice_no": inv.invoice_no,
            "client_name": inv.client.legal_name if inv.client else "",
            "project_name": inv.project_name,
            "invoice_type": inv.invoice_type,
            "issue_date": inv.issue_date.isoformat(),
            "due_date": inv.due_date.isoformat(),
            "currency": inv.currency,
            "total_amount": f"{_q2(Decimal(inv.total_amount)):.2f}",
            "paid_amount": f"{_q2(Decimal(inv.paid_amount)):.2f}",
            "outstanding_amount": f"{inv.outstanding_amount:.2f}",
            "booked_fx_rate": f"{Decimal(inv.booked_fx_rate):.4f}",
            "status": inv.status,
        }
        for inv in invs
    ]


@app.get("/api/v1/bank/transactions")
def list_bank_transactions(status: str | None = None, db: Session = Depends(get_db)):
    stmt = select(BankTransaction)
    if status:
        stmt = stmt.where(BankTransaction.recon_status == status)
    txns = db.execute(stmt.order_by(BankTransaction.value_date.asc(), BankTransaction.created_at.asc())).scalars().all()
    return [
        {
            "id": t.id,
            "bank_account_code": t.bank_account_code,
            "value_date": t.value_date.isoformat(),
            "payment_channel": t.payment_channel,
            "bank_reference": t.bank_reference,
            "direction": t.direction,
            "currency": t.currency,
            "amount": f"{_q2(Decimal(t.amount)):.2f}",
            "counterparty_name": t.counterparty_name,
            "remittance_info": t.remittance_info,
            "recon_status": t.recon_status,
            "matched_invoice_no": t.matched_invoice_no or "",
            "bank_fee_amount": f"{_q2(Decimal(t.bank_fee_amount)):.2f}",
            "fx_variance_hkd": f"{_q2(Decimal(t.fx_variance_hkd)):.2f}",
            "gl_summary": t.gl_summary,
            "action_note": t.action_note,
        }
        for t in txns
    ]


@app.post("/api/v1/bank/imports")
async def upload_bank_csv(file: UploadFile = File(...), db: Session = Depends(get_db)):
    lock_key = "pb:lock:bank_import:default"
    if not cache_service.acquire_lock(lock_key, ttl_seconds=60):
        raise HTTPException(status_code=409, detail="Another bank import is currently running. Please retry.")
    try:
        raw = await file.read()
        result = import_bank_csv(db, file.filename or "statement.csv", raw, uploaded_by="Finance Controller")
        return result
    finally:
        cache_service.release_lock(lock_key)


@app.post("/api/v1/reconciliation/auto-match")
def trigger_auto_match(db: Session = Depends(get_db)):
    return run_auto_match(db, actor_name="Auto-Match Engine")


@app.post("/api/v1/reconciliation/matches")
def create_manual_match(payload: ManualMatchRequest, db: Session = Depends(get_db)):
    txn = db.get(BankTransaction, payload.bank_transaction_id)
    inv = db.get(Invoice, payload.invoice_id)
    if not txn or not inv:
        raise HTTPException(status_code=404, detail="Bank transaction or invoice not found.")
    inv.paid_amount = min(inv.total_amount, _q2(inv.paid_amount + payload.allocated_amount))
    inv.status = "paid" if inv.paid_amount >= inv.total_amount else "partially_paid"
    txn.recon_status = "manual_matched"
    txn.matched_invoice_no = inv.invoice_no
    txn.matched_amount = _q2(payload.allocated_amount)
    txn.bank_fee_amount = _q2(payload.bank_fee_amount)
    txn.fx_variance_hkd = _q2(payload.fx_variance_hkd)
    txn.action_note = payload.note or f"Manually matched to {inv.invoice_no} by {payload.matched_by}."
    db.add(ReconciliationMatch(
        bank_transaction_id=txn.id,
        invoice_id=inv.id,
        allocated_amount=_q2(payload.allocated_amount),
        bank_fee_amount=_q2(payload.bank_fee_amount),
        fx_variance_hkd=_q2(payload.fx_variance_hkd),
        method="manual",
        confidence_score=Decimal("1.0000"),
        note=txn.action_note,
        matched_by=payload.matched_by,
    ))
    record_audit(db, "manual_match", "reconciliation", txn.id, f"Matched {txn.bank_reference} -> {inv.invoice_no}", payload.matched_by)
    db.commit()
    return {"status": "matched", "invoice_status": inv.status, "outstanding_amount": f"{inv.outstanding_amount:.2f}"}


# ---------------------------------------------------------------------------
# Audit Logs & Chain Integrity Verification
# ---------------------------------------------------------------------------
@app.get("/api/v1/audit-logs")
def list_audit_logs(limit: int = Query(default=50, ge=1, le=200), _u: User = Depends(get_current_user), db: Session = Depends(get_db)):
    rows = db.execute(select(AuditLog).order_by(desc(AuditLog.id)).limit(limit)).scalars().all()
    integrity = verify_audit_chain(db)
    return {
        "integrity": integrity,
        "logs": [
            {
                "id": r.id,
                "event_time": r.event_time.isoformat(),
                "actor_name": r.actor_name,
                "action": r.action,
                "entity_type": r.entity_type,
                "entity_id": r.entity_id,
                "summary": r.summary,
                "row_hash_short": r.row_hash[:12],
            }
            for r in rows
        ],
    }
