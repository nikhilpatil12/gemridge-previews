#!/usr/bin/env python3
"""Sync public storefront preview fields from Website Leads CRM SQLite DB -> data/leads.json.

Preserves any custom per-slug overrides you add manually in data/leads.json
(such as tagline, hours, services, specs, reviews, faqs).
"""

from __future__ import annotations

import json
import re
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

DEFAULT_CRM_DB = Path("/home/nikhil/website-leads/data/leads.db")
REPO_ROOT = Path(__file__).resolve().parent.parent
OUT_JSON = REPO_ROOT / "data" / "leads.json"

KEYWORD_RULES = (
    ("library_cultural", re.compile(r"(librar|museum|history|literacy|archive|cultural|gallery|friends of.*library)", re.I)),
    ("civic_municipal", re.compile(r"(municipal|city of|town of|government|civic|county|borough|village of|utility board|tourism)", re.I)),
    ("nonprofit_org", re.compile(r"(nonprofit|foundation|association|charity|community|housing|conservation|alliance|heritage|preservation|authority|education|serc\b|iacet|maof|cdcpda|ruralhome)", re.I)),
    ("barber_salon", re.compile(r"(barber|hair\s?salon|nail|lash|beauty|spa|tattoo|henna|grooming|parlour|parlor)", re.I)),
    ("auto_service", re.compile(r"(auto|car\b|collision|towing|mechanic|diesel|tyre|tire|detailing|glass|wheel)", re.I)),
    ("hospitality_venue", re.compile(r"(hospitality|hotel|lodging|resort|lodge|banquet|wedding\s?venue|karyalaya|manor|inn\b|motel|villa|homestay|agro\s?tourism)", re.I)),
    ("medical_clinic", re.compile(r"(dental|dentist|chiro|clinic|\bhospital\b|diagnostic|pathology|medical|psychotherap|therapy|maternity|health|doctor|physio)", re.I)),
    ("showroom_realty", re.compile(r"(marble|granite|builder|real\s?estate|interior|furniture|jewel|countertop|stone\b|architect|tile|decor|masonry)", re.I)),
    ("food_dining", re.compile(r"(restaurant|taco|cafe|café|bakery|pastry|sushi|deli|catering|food|bbq|chocolate|cashew|orchard|farm|dairy|dim sum|grocery)", re.I)),
    ("outdoor_landscaping", re.compile(r"(landscap|tree\b|pool|lawn|nursery|outdoor|acreage|fenc)", re.I)),
    ("home_trades", re.compile(r"(plumb|roof|hvac|electr|contractor|remodel|renovat|construct|paint|clean|mov|haul|locksmith|excavat|paving|insulat|solar|hardware|carpentr|handyman)", re.I)),
)

DEMO_PRESETS = {
    "tha_barber_shop": {
        "name": "Tha Barber Shop",
        "template": "barber_salon",
        "category": "Barbershop",
        "market": "us_ca",
        "city": "Columbus",
        "state": "OH",
        "phone": "(614) 555-0148",
    }
}


def slugify_business_name(name: str) -> str:
    cleaned = re.sub(r"['’]", "", (name or "").strip().lower())
    slug = re.sub(r"[^a-z0-9]+", "_", cleaned).strip("_")
    return slug or "business_preview"


def match_template(category: str, business_name: str) -> str:
    haystack = f"{category or ''} {business_name or ''}"
    for tpl_id, pattern in KEYWORD_RULES:
        if pattern.search(haystack):
            return tpl_id
    return "modern_local"


def sync(db_path: Path = DEFAULT_CRM_DB, out_path: Path = OUT_JSON) -> dict[str, int]:
    existing_leads: dict[str, dict] = {}
    if out_path.exists():
        raw = json.loads(out_path.read_text(encoding="utf-8"))
        existing_leads = raw.get("leads", raw) if isinstance(raw, dict) else {}

    merged: dict[str, dict] = {}
    for slug, preset in DEMO_PRESETS.items():
        merged[slug] = {**preset, **(existing_leads.get(slug) or {})}

    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    try:
        rows = conn.execute(
            """
            SELECT id, market, business_name, category, city, state_province, phone
            FROM businesses
            ORDER BY id ASC
            """
        ).fetchall()
    finally:
        conn.close()

    used_slugs: set[str] = set(merged.keys())
    crm_count = 0
    for r in rows:
        base_slug = slugify_business_name(r["business_name"])
        slug = base_slug
        if slug in used_slugs and (merged.get(slug, {}).get("crm_id") != r["id"]):
            slug = f"{base_slug}_{r['id']}"
        used_slugs.add(slug)

        prev = existing_leads.get(slug) or {}
        entry = {
            **prev,
            "crm_id": r["id"],
            "name": r["business_name"],
            "template": prev.get("custom_template") or match_template(r["category"], r["business_name"]),
            "category": r["category"] or "",
            "market": r["market"] or "us_ca",
            "city": r["city"] or "",
            "state": r["state_province"] or "",
            "phone": r["phone"] or prev.get("phone") or "",
        }
        merged[slug] = entry
        crm_count += 1

    # Preserve any extra manually added custom slugs not in CRM
    for slug, val in existing_leads.items():
        if slug not in merged:
            merged[slug] = val

    out_path.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M:%S UTC"),
        "count": len(merged),
        "leads": merged,
    }
    out_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return {"total": len(merged), "crm_synced": crm_count}


if __name__ == "__main__":
    stats = sync()
    print(f"Synced {stats['crm_synced']} CRM leads ({stats['total']} total entries) -> {OUT_JSON}")
