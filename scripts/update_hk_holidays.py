"""Fetch official Hong Kong General Holidays from GovHK / 1823 Open Data
and update the HK_HOLIDAYS map inside backend/static/app.js.

Source feeds (official HKSAR Government open data backing gov.hk/tc/about/abouthk/holiday/):
- English: https://www.1823.gov.hk/common/ical/en.json
- Traditional Chinese: https://www.1823.gov.hk/common/ical/tc.json
"""
from __future__ import annotations

import json
from pathlib import Path
import re
import urllib.request

EN_URL = "https://www.1823.gov.hk/common/ical/en.json"
TC_URL = "https://www.1823.gov.hk/common/ical/tc.json"
APP_JS = Path(__file__).resolve().parents[1] / "backend" / "static" / "app.js"


def fetch_events(url: str) -> dict[str, str]:
    req = urllib.request.Request(url, headers={"User-Agent": "ProjectHoursTracker-HolidaySync/1.0"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8-sig"))
    events = data["vcalendar"][0]["vevent"]
    result: dict[str, str] = {}
    for ev in events:
        raw_dt = ev["dtstart"][0]
        if len(raw_dt) == 8 and raw_dt.isdigit():
            iso = f"{raw_dt[0:4]}-{raw_dt[4:6]}-{raw_dt[6:8]}"
            result[iso] = ev.get("summary", "").strip()
    return result


def main() -> int:
    en_map = fetch_events(EN_URL)
    tc_map = fetch_events(TC_URL)
    dates = sorted(set(en_map.keys()) | set(tc_map.keys()))
    if not dates:
        print("No holiday dates returned; skipping update.")
        return 0

    lines = [
        "// Official Hong Kong General Holidays — https://www.gov.hk/tc/about/abouthk/holiday/",
        "const HK_HOLIDAYS = {",
    ]
    current_year = ""
    for d in dates:
        yr = d[:4]
        if yr < "2026":
            continue
        if yr != current_year:
            lines.append(f"  // {yr}")
            current_year = yr
        en = en_map.get(d, "").replace("'", "\\'")
        zh = tc_map.get(d, en).replace("'", "\\'")
        lines.append(f"  '{d}': {{ en: '{en}', zh: '{zh}' }},")
    lines.append("};")
    new_block = "\n".join(lines)

    src = APP_JS.read_text(encoding="utf-8")
    pattern = re.compile(
        r"// Official Hong Kong General Holidays.*?const HK_HOLIDAYS = \{.*?\};",
        re.DOTALL,
    )
    if not pattern.search(src):
        raise RuntimeError("Could not locate HK_HOLIDAYS block in backend/static/app.js")
    updated = pattern.sub(new_block, src, count=1)
    if updated == src:
        print("HK_HOLIDAYS is already up to date.")
        return 0

    APP_JS.write_text(updated, encoding="utf-8")
    print(f"Updated HK_HOLIDAYS ({len(dates)} total events fetched).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
