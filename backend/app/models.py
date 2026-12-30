"""SQLAlchemy 2.x ORM schema for Novus ProjectBill.

Compatible with PostgreSQL 16+ (production/Docker) and SQLite (local dev).
Strict Numeric/Decimal columns are used for all hours, monetary amounts, and FX rates.
"""
from __future__ import annotations

from datetime import date, datetime, timezone
from decimal import Decimal
import uuid

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    Date,
    DateTime,
    ForeignKey,
    Integer,
    Numeric,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base


def _uuid() -> str:
    return str(uuid.uuid4())


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


class UserGroup(Base):
    __tablename__ = "user_groups"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    code: Mapped[str] = mapped_column(String(32), nullable=False)
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    description: Mapped[str | None] = mapped_column(Text, nullable=True)
    default_hourly_rate: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False, default=Decimal("0.00"))
    color_hex: Mapped[str] = mapped_column(String(7), nullable=False, default="#2563EB")
    is_active: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow, onupdate=_utcnow)
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    members: Mapped[list["User"]] = relationship("User", back_populates="user_group")


class User(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    email: Mapped[str] = mapped_column(String(200), unique=True, nullable=False)
    full_name: Mapped[str] = mapped_column(String(160), nullable=False)
    password_hash: Mapped[str | None] = mapped_column(Text, nullable=True)
    role: Mapped[str] = mapped_column(String(32), nullable=False)  # admin, pm, sa, dr, support, finance, auditor
    user_group_id: Mapped[str | None] = mapped_column(String(36), ForeignKey("user_groups.id"), nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)

    user_group: Mapped[UserGroup | None] = relationship("UserGroup", back_populates="members")


class Client(Base):
    __tablename__ = "clients"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    code: Mapped[str] = mapped_column(String(32), unique=True, nullable=False)
    legal_name: Mapped[str] = mapped_column(String(200), nullable=False)
    aliases: Mapped[str] = mapped_column(Text, nullable=False, default="")  # comma-separated for fuzzy match
    currency: Mapped[str] = mapped_column(String(3), nullable=False, default="HKD")
    payment_terms_days: Mapped[int] = mapped_column(Integer, nullable=False, default=30)
    is_active: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)


class Project(Base):
    __tablename__ = "projects"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    client_id: Mapped[str] = mapped_column(String(36), ForeignKey("clients.id"), nullable=False)
    code: Mapped[str] = mapped_column(String(40), unique=True, nullable=False)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    brand_tag: Mapped[str] = mapped_column(String(80), nullable=False, default="Group")
    region_tag: Mapped[str] = mapped_column(String(20), nullable=False, default="HK")
    cost_center: Mapped[str] = mapped_column(String(40), nullable=False, default="CAPEX")
    billing_model: Mapped[str] = mapped_column(String(32), nullable=False, default="tm_capped")
    item_type: Mapped[str] = mapped_column(String(16), nullable=False, default="project")  # project, product
    status: Mapped[str] = mapped_column(String(32), nullable=False, default="active")
    currency: Mapped[str] = mapped_column(String(3), nullable=False, default="HKD")
    contracted_cap_hours: Mapped[Decimal] = mapped_column(Numeric(10, 2), nullable=False, default=Decimal("0.00"))
    operational_target_hours: Mapped[Decimal] = mapped_column(Numeric(10, 2), nullable=False, default=Decimal("0.00"))
    contingency_buffer_hours: Mapped[Decimal] = mapped_column(Numeric(10, 2), nullable=False, default=Decimal("0.00"))
    rollover_in_hours: Mapped[Decimal] = mapped_column(Numeric(10, 2), nullable=False, default=Decimal("0.00"))
    baseline_version: Mapped[int] = mapped_column(Integer, nullable=False, default=1)
    start_date: Mapped[date] = mapped_column(Date, nullable=False)
    end_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow, onupdate=_utcnow)

    client: Mapped[Client] = relationship("Client")
    target_history: Mapped[list["ProjectTargetHistory"]] = relationship(
        "ProjectTargetHistory", back_populates="project", order_by="ProjectTargetHistory.version.desc()"
    )


class ProjectTargetHistory(Base):
    __tablename__ = "project_target_history"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    project_id: Mapped[str] = mapped_column(String(36), ForeignKey("projects.id"), nullable=False)
    version: Mapped[int] = mapped_column(Integer, nullable=False)
    old_target_hours: Mapped[Decimal] = mapped_column(Numeric(10, 2), nullable=False)
    new_target_hours: Mapped[Decimal] = mapped_column(Numeric(10, 2), nullable=False)
    delta_hours: Mapped[Decimal] = mapped_column(Numeric(10, 2), nullable=False)
    change_reason: Mapped[str] = mapped_column(String(64), nullable=False)
    cr_ref: Mapped[str | None] = mapped_column(String(64), nullable=True)
    actor_name: Mapped[str] = mapped_column(String(120), nullable=False, default="Admin")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)

    project: Mapped[Project] = relationship("Project", back_populates="target_history")


class TimeEntry(Base):
    __tablename__ = "time_entries"
    __table_args__ = (
        CheckConstraint("hours > 0 AND hours <= 24.00", name="ck_time_entries_hours"),
        UniqueConstraint("project_id", "user_id", "user_group_id", "work_date", name="uq_time_entry_cell"),
    )

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    project_id: Mapped[str] = mapped_column(String(36), ForeignKey("projects.id"), nullable=False)
    user_id: Mapped[str] = mapped_column(String(36), ForeignKey("users.id"), nullable=False)
    user_group_id: Mapped[str] = mapped_column(String(36), ForeignKey("user_groups.id"), nullable=False)
    work_date: Mapped[date] = mapped_column(Date, nullable=False, index=True)
    hours: Mapped[Decimal] = mapped_column(Numeric(6, 2), nullable=False)
    work_type: Mapped[str] = mapped_column(String(32), nullable=False, default="billable")  # billable, non_billable_project, internal_overhead
    workstream_bucket: Mapped[str] = mapped_column(String(32), nullable=False, default="rollout")
    hourly_rate_snapshot: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False, default=Decimal("0.00"))
    rate_multiplier: Mapped[Decimal] = mapped_column(Numeric(4, 2), nullable=False, default=Decimal("1.00"))
    ticket_or_cr_ref: Mapped[str | None] = mapped_column(String(64), nullable=True)
    remarks: Mapped[str] = mapped_column(Text, nullable=False, default="")
    overtime_review_flag: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    status: Mapped[str] = mapped_column(String(24), nullable=False, default="draft")  # draft, submitted, approved, locked, rejected
    version: Mapped[int] = mapped_column(Integer, nullable=False, default=1)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow, onupdate=_utcnow)

    project: Mapped[Project] = relationship("Project")
    user: Mapped[User] = relationship("User")
    user_group: Mapped[UserGroup] = relationship("UserGroup")


class PeriodLock(Base):
    __tablename__ = "period_locks"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    period_month: Mapped[str] = mapped_column(String(7), unique=True, nullable=False)  # YYYY-MM
    is_locked: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    locked_by: Mapped[str | None] = mapped_column(String(120), nullable=True)
    locked_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)


class Invoice(Base):
    __tablename__ = "invoices"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    invoice_no: Mapped[str] = mapped_column(String(40), unique=True, nullable=False)
    client_id: Mapped[str] = mapped_column(String(36), ForeignKey("clients.id"), nullable=False)
    project_name: Mapped[str] = mapped_column(String(200), nullable=False)
    invoice_type: Mapped[str] = mapped_column(String(32), nullable=False, default="T&M")
    issue_date: Mapped[date] = mapped_column(Date, nullable=False)
    due_date: Mapped[date] = mapped_column(Date, nullable=False)
    currency: Mapped[str] = mapped_column(String(3), nullable=False, default="HKD")
    total_amount: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False)
    paid_amount: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False, default=Decimal("0.00"))
    booked_fx_rate: Mapped[Decimal] = mapped_column(Numeric(14, 6), nullable=False, default=Decimal("1.000000"))
    status: Mapped[str] = mapped_column(String(24), nullable=False, default="issued")  # issued, partially_paid, paid, overdue
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)

    client: Mapped[Client] = relationship("Client")

    @property
    def outstanding_amount(self) -> Decimal:
        return (self.total_amount - self.paid_amount).quantize(Decimal("0.01"))


class BankAccount(Base):
    __tablename__ = "bank_accounts"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    code: Mapped[str] = mapped_column(String(32), unique=True, nullable=False)
    bank_name: Mapped[str] = mapped_column(String(120), nullable=False)
    account_no_masked: Mapped[str] = mapped_column(String(40), nullable=False)
    currency: Mapped[str] = mapped_column(String(3), nullable=False, default="HKD")
    gl_account_code: Mapped[str] = mapped_column(String(16), nullable=False, default="1010")


class BankImportBatch(Base):
    __tablename__ = "bank_import_batches"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    original_filename: Mapped[str] = mapped_column(String(255), nullable=False)
    file_hash: Mapped[str] = mapped_column(String(64), unique=True, nullable=False)
    total_rows: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    inserted_rows: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    duplicate_rows: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    uploaded_by: Mapped[str] = mapped_column(String(120), nullable=False, default="Finance Controller")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)


class BankTransaction(Base):
    __tablename__ = "bank_transactions"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    bank_account_code: Mapped[str] = mapped_column(String(32), nullable=False)
    import_batch_id: Mapped[str | None] = mapped_column(String(36), ForeignKey("bank_import_batches.id"), nullable=True)
    txn_hash: Mapped[str] = mapped_column(String(64), unique=True, nullable=False)
    value_date: Mapped[date] = mapped_column(Date, nullable=False)
    payment_channel: Mapped[str] = mapped_column(String(24), nullable=False, default="CHATS")
    bank_reference: Mapped[str] = mapped_column(String(120), nullable=False, default="")
    direction: Mapped[str] = mapped_column(String(10), nullable=False)  # credit, debit
    currency: Mapped[str] = mapped_column(String(3), nullable=False, default="HKD")
    amount: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False)
    counterparty_name: Mapped[str] = mapped_column(String(255), nullable=False, default="")
    remittance_info: Mapped[str] = mapped_column(Text, nullable=False, default="")
    recon_status: Mapped[str] = mapped_column(String(32), nullable=False, default="unmatched")
    matched_amount: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False, default=Decimal("0.00"))
    bank_fee_amount: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False, default=Decimal("0.00"))
    fx_variance_hkd: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False, default=Decimal("0.00"))
    gl_summary: Mapped[str] = mapped_column(Text, nullable=False, default="")
    matched_invoice_no: Mapped[str | None] = mapped_column(String(40), nullable=True)
    action_note: Mapped[str] = mapped_column(Text, nullable=False, default="")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)


class ReconciliationMatch(Base):
    __tablename__ = "reconciliation_matches"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=_uuid)
    bank_transaction_id: Mapped[str] = mapped_column(String(36), ForeignKey("bank_transactions.id"), nullable=False)
    invoice_id: Mapped[str] = mapped_column(String(36), ForeignKey("invoices.id"), nullable=False)
    allocated_amount: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False)
    bank_fee_amount: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False, default=Decimal("0.00"))
    fx_variance_hkd: Mapped[Decimal] = mapped_column(Numeric(14, 2), nullable=False, default=Decimal("0.00"))
    method: Mapped[str] = mapped_column(String(32), nullable=False)  # auto_exact, auto_fee, auto_fx, manual, reversal
    confidence_score: Mapped[Decimal] = mapped_column(Numeric(5, 4), nullable=False, default=Decimal("1.0000"))
    is_active: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    note: Mapped[str] = mapped_column(Text, nullable=False, default="")
    matched_by: Mapped[str] = mapped_column(String(120), nullable=False, default="System")
    matched_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)

    invoice: Mapped[Invoice] = relationship("Invoice")
    transaction: Mapped[BankTransaction] = relationship("BankTransaction")


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    event_time: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=_utcnow)
    actor_name: Mapped[str] = mapped_column(String(120), nullable=False, default="System")
    action: Mapped[str] = mapped_column(String(40), nullable=False)
    entity_type: Mapped[str] = mapped_column(String(64), nullable=False)
    entity_id: Mapped[str] = mapped_column(String(64), nullable=False)
    summary: Mapped[str] = mapped_column(Text, nullable=False)
    prev_hash: Mapped[str] = mapped_column(String(64), nullable=False)
    row_hash: Mapped[str] = mapped_column(String(64), nullable=False)
