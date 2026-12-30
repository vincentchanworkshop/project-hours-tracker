"""Dashboard analytics: Actual vs Target hours, burn alerts, role mix, and S-curve."""
from __future__ import annotations

from collections import defaultdict
from decimal import Decimal, ROUND_HALF_UP
from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.models import Project, TimeEntry


def _q2(val: Decimal) -> Decimal:
    return val.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def burn_status(burn_pct: Decimal) -> str:
    if burn_pct >= Decimal("100.00"):
        return "RED_OVERFLOW"
    if burn_pct >= Decimal("90.00"):
        return "AMBER_90"
    if burn_pct >= Decimal("75.00"):
        return "NOTICE_75"
    return "HEALTHY"


def build_dashboard_summary(db: Session, month: str | None = None, project_id: str | None = None) -> dict:
    stmt = select(Project).options(joinedload(Project.client)).where(Project.is_active.is_(True))
    if project_id:
        stmt = stmt.where(Project.id == project_id)
    projects = db.execute(stmt.order_by(Project.code)).scalars().unique().all()

    entry_stmt = select(TimeEntry).options(joinedload(TimeEntry.user_group))
    if project_id:
        entry_stmt = entry_stmt.where(TimeEntry.project_id == project_id)
    entries = db.execute(entry_stmt).scalars().all()
    if month:
        entries = [e for e in entries if e.work_date.strftime("%Y-%m") == month]

    by_proj: dict[str, dict[str, Decimal]] = defaultdict(lambda: defaultdict(lambda: Decimal("0.00")))
    by_role_total: dict[str, Decimal] = defaultdict(lambda: Decimal("0.00"))
    daily_totals: dict[str, Decimal] = defaultdict(lambda: Decimal("0.00"))
    wip_value = Decimal("0.00")

    for e in entries:
        if e.work_type == "annual_leave":
            continue
        hrs = Decimal(e.hours)
        role_code = e.user_group.code if e.user_group else "OTHER"
        by_proj[e.project_id]["actual_total"] += hrs
        by_proj[e.project_id][f"role_{role_code}"] += hrs
        by_role_total[role_code] += hrs
        if e.work_type == "billable":
            by_proj[e.project_id]["billable"] += hrs
            if e.status != "locked":
                wip_value += hrs * Decimal(e.hourly_rate_snapshot) * Decimal(e.rate_multiplier)
        else:
            by_proj[e.project_id]["non_billable"] += hrs
        daily_totals[e.work_date.isoformat()] += hrs

    project_rows = []
    portfolio_target = Decimal("0.00")
    portfolio_actual = Decimal("0.00")
    portfolio_billable = Decimal("0.00")
    portfolio_non_billable = Decimal("0.00")

    for p in projects:
        stats = by_proj[p.id]
        eff_target = Decimal(p.operational_target_hours) + Decimal(p.rollover_in_hours)
        actual_total = stats["actual_total"]
        billable = stats["billable"]
        non_billable = stats["non_billable"]
        burn_pct = _q2((billable / eff_target) * Decimal("100")) if eff_target > 0 else Decimal("0.00")
        total_effort_pct = _q2((actual_total / eff_target) * Decimal("100")) if eff_target > 0 else Decimal("0.00")

        portfolio_target += eff_target
        portfolio_actual += actual_total
        portfolio_billable += billable
        portfolio_non_billable += non_billable

        project_rows.append({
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
            "base_target_hours": f"{_q2(Decimal(p.operational_target_hours)):.2f}",
            "rollover_in_hours": f"{_q2(Decimal(p.rollover_in_hours)):.2f}",
            "effective_target_hours": f"{_q2(eff_target):.2f}",
            "contracted_cap_hours": f"{_q2(Decimal(p.contracted_cap_hours)):.2f}",
            "contingency_buffer_hours": f"{_q2(Decimal(p.contingency_buffer_hours)):.2f}",
            "baseline_version": p.baseline_version,
            "actual_total_hours": f"{_q2(actual_total):.2f}",
            "billable_hours": f"{_q2(billable):.2f}",
            "non_billable_hours": f"{_q2(non_billable):.2f}",
            "remaining_hours": f"{_q2(eff_target - billable):.2f}",
            "burn_pct": f"{burn_pct:.2f}",
            "total_effort_pct": f"{total_effort_pct:.2f}",
            "alert_status": burn_status(burn_pct),
            "roles": {
                "PM": f"{_q2(stats['role_PM']):.2f}",
                "SA": f"{_q2(stats['role_SA']):.2f}",
                "DR": f"{_q2(stats['role_DR']):.2f}",
                "SUP": f"{_q2(stats['role_SUP']):.2f}",
            },
        })

    portfolio_burn = _q2((portfolio_billable / portfolio_target) * Decimal("100")) if portfolio_target > 0 else Decimal("0.00")
    realization = _q2((portfolio_billable / portfolio_actual) * Decimal("100")) if portfolio_actual > 0 else Decimal("0.00")

    # Cumulative burn-up S-curve series
    sorted_days = sorted(daily_totals.keys())
    cum_actual = Decimal("0.00")
    scurve = []
    n_days = max(len(sorted_days), 1)
    for idx, d in enumerate(sorted_days, start=1):
        cum_actual += daily_totals[d]
        planned = _q2(portfolio_target * Decimal(idx) / Decimal(n_days))
        scurve.append({
            "date": d,
            "daily_hours": f"{_q2(daily_totals[d]):.2f}",
            "cumulative_actual": f"{_q2(cum_actual):.2f}",
            "planned_baseline": f"{planned:.2f}",
        })

    return {
        "month": month or "all",
        "project_id": project_id,
        "kpis": {
            "portfolio_effective_target_hours": f"{_q2(portfolio_target):.2f}",
            "portfolio_actual_hours": f"{_q2(portfolio_actual):.2f}",
            "portfolio_billable_hours": f"{_q2(portfolio_billable):.2f}",
            "portfolio_non_billable_hours": f"{_q2(portfolio_non_billable):.2f}",
            "portfolio_burn_pct": f"{portfolio_burn:.2f}",
            "realization_pct": f"{realization:.2f}",
            "wip_unbilled_hkd": f"{_q2(wip_value):.2f}",
            "alert_counts": {
                "RED_OVERFLOW": sum(1 for r in project_rows if r["alert_status"] == "RED_OVERFLOW"),
                "AMBER_90": sum(1 for r in project_rows if r["alert_status"] == "AMBER_90"),
                "NOTICE_75": sum(1 for r in project_rows if r["alert_status"] == "NOTICE_75"),
                "HEALTHY": sum(1 for r in project_rows if r["alert_status"] == "HEALTHY"),
            },
        },
        "role_totals": {k: f"{_q2(v):.2f}" for k, v in sorted(by_role_total.items())},
        "projects": project_rows,
        "scurve": scurve,
    }
