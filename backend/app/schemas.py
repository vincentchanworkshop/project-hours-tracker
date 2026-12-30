"""Pydantic v2 strict request/response schemas with Decimal string serialization."""
from __future__ import annotations

from datetime import date
from decimal import Decimal
from pydantic import BaseModel, ConfigDict, Field


class DecimalModel(BaseModel):
    model_config = ConfigDict(from_attributes=True, json_encoders={Decimal: lambda v: f"{v:.2f}"})


class UserGroupCreate(BaseModel):
    code: str = Field(..., min_length=1, max_length=32)
    name: str = Field(..., min_length=2, max_length=120)
    description: str | None = None
    default_hourly_rate: Decimal = Field(default=Decimal("0.00"), ge=0)
    color_hex: str = Field(default="#2563EB", pattern=r"^#[0-9A-Fa-f]{6}$")


class UserGroupUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=120)
    description: str | None = None
    default_hourly_rate: Decimal | None = Field(default=None, ge=0)
    color_hex: str | None = Field(default=None, pattern=r"^#[0-9A-Fa-f]{6}$")


class LoginRequest(BaseModel):
    email: str = Field(..., min_length=3, max_length=200)
    password: str = Field(..., min_length=1, max_length=200)


class UserCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=160)
    email: str = Field(..., min_length=5, max_length=200)
    password: str = Field(..., min_length=6, max_length=200)
    role: str = Field(default="dr")
    user_group_id: str | None = None


class UserUpdate(BaseModel):
    full_name: str | None = Field(default=None, min_length=2, max_length=160)
    password: str | None = Field(default=None, min_length=6, max_length=200)
    role: str | None = None
    user_group_id: str | None = None
    is_active: bool | None = None


class ProjectTargetUpdate(BaseModel):
    operational_target_hours: Decimal = Field(..., ge=0)
    contracted_cap_hours: Decimal | None = Field(default=None, ge=0)
    contingency_buffer_hours: Decimal | None = Field(default=None, ge=0)
    rollover_in_hours: Decimal | None = Field(default=None, ge=0)
    change_reason: str = Field(..., min_length=2, max_length=64)
    cr_ref: str | None = None
    actor_name: str = "Admin"


class ProjectCreate(BaseModel):
    client_code: str = "TAMJAI"
    code: str = Field(..., min_length=2, max_length=40)
    name: str = Field(..., min_length=2, max_length=200)
    brand_tag: str = "TamJai"
    region_tag: str = "HK"
    cost_center: str = "CAPEX"
    billing_model: str = "tm_capped"
    item_type: str = "project"  # project, product
    currency: str = "HKD"
    contracted_cap_hours: Decimal = Field(..., ge=0)
    operational_target_hours: Decimal = Field(..., ge=0)
    contingency_buffer_hours: Decimal = Field(default=Decimal("0.00"), ge=0)
    rollover_in_hours: Decimal = Field(default=Decimal("0.00"), ge=0)
    start_date: date
    end_date: date | None = None


class ProjectUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=2, max_length=200)
    brand_tag: str | None = None
    region_tag: str | None = None
    billing_model: str | None = None
    item_type: str | None = None
    cost_center: str | None = None
    start_date: date | None = None
    end_date: date | None = None


class TimeEntryCellUpsert(BaseModel):
    project_id: str
    user_id: str
    user_group_id: str
    work_date: date
    hours: Decimal = Field(..., gt=0, le=Decimal("24.00"))
    work_type: str = "billable"  # billable, non_billable_project, internal_overhead
    workstream_bucket: str = "rollout"
    ticket_or_cr_ref: str | None = None
    remarks: str = ""
    rate_multiplier: Decimal = Field(default=Decimal("1.00"), ge=Decimal("1.00"), le=Decimal("3.00"))
    expected_version: int | None = None


class BulkDeleteTimeEntriesRequest(BaseModel):
    entry_ids: list[str] = Field(..., min_length=1)


class CopyRangeRequest(BaseModel):
    source_from: date
    source_to: date
    target_start: date
    overwrite: bool = False


class ManualMatchRequest(BaseModel):
    bank_transaction_id: str
    invoice_id: str
    allocated_amount: Decimal = Field(..., gt=0)
    bank_fee_amount: Decimal = Field(default=Decimal("0.00"), ge=0)
    fx_variance_hkd: Decimal = Field(default=Decimal("0.00"))
    note: str = ""
    matched_by: str = "Finance Controller"
