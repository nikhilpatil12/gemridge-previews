# Gemridge Client Previews

Zero-build industry website preview generator deployed via GitHub + Vercel for cold outreach.

Open any URL with `?c=<business_slug>` (for example `/?c=tha_barber_shop`) to render a tailored website preview with that business's name, city, market (`$` or `₹` + WhatsApp), and matched industry template.

## How It Works (Hybrid Resolution)

1. **`data/leads.json` lookup**: Matches `?c=slug` (normalized lowercase with underscores) to load exact business name, city/locality, phone, market, and custom copy.
2. **Instant zero-redeploy fallback**: Even if a slug is not yet in `data/leads.json`, passing `?c=acme_plumbing&t=home_trades&city=Austin` (or just `?c=tha_barber_shop`) automatically formats the business title and picks the matching industry template by keyword.
3. **Showcase Gallery**: Visiting `/` without `?c=` (or with `/?gallery=1`) displays the industry templates as fictional sample previews. The slug/URL builder is internal-only: add `launcher=1` (e.g. `/?gallery=1&launcher=1`). Previews are noindexed and the concept banner cannot be dismissed.

## Included Industry Templates (`js/catalog.js`)

The gallery currently shows 12 templates; the nine below are the originals, and the rest (civic, library, nonprofit, etc.) live in `js/catalog.js`. Copy in templates must stay neutral: no invented ratings, guarantees, response times, or hours.

- `barber_salon` — Barbershops, Hair & Nail Salons, Grooming
- `home_trades` — Plumbing, Roofing, HVAC, Electrical, Remodeling, Hardware, Solar
- `auto_service` — Auto Repair, Detailing, Towing, Tyre Showrooms
- `medical_clinic` — Dental Clinics, Chiropractors, Hospitals, Diagnostics
- `food_dining` — Restaurants, Cafes, Bakeries, Specialty Foods
- `showroom_realty` — Builders, Real Estate, Marble & Granite, Interiors, Furniture, Jewellery
- `hospitality_venue` — Hotels, Lodging, Resorts, Banquet Halls
- `outdoor_landscaping` — Landscaping, Tree Service, Pool Care
- `modern_local` — CPA, Agencies, Studios, General Local Business

## Easily Customizing a Lead or Template

- **Customize one prospect**: Edit their slug inside `data/leads.json` (add `tagline`, `hours`, `services`, `specs`, `reviews`, or `faqs`). Custom keys are preserved whenever `scripts/sync_from_crm.py` runs.
- **Sync new leads from Website Leads CRM**:
  ```bash
  python3 scripts/sync_from_crm.py
  git add data/leads.json && git commit -m "Sync preview leads" && git push
  ```
- **Edit industry copy/colors**: Edit `css/themes.css` (palette & fonts) or `js/catalog.js` (sections, pricing, artwork).

## URL Parameters

| Param | Purpose | Example |
|---|---|---|
| `c` | Business slug or name | `?c=tha_barber_shop` |
| `t` | Override template key | `&t=barber_salon` |
| `city` / `state` | Override location | `&city=Ratnagiri&state=MH` |
| `market` | `us_ca` ($) or `ratnagiri` (₹ + WhatsApp) | `&market=ratnagiri` |
| `phone` | Override phone / WhatsApp number | `&phone=+919800000000` |

## Deploying on Vercel

1. Push this repo to GitHub (`gh auth login` -> `gh repo create gemridge-previews --public --source=. --push`).
2. Import the repo in [Vercel](https://vercel.com/new) (Framework Preset: **Other**, Build Command: none, Output Directory: `.`).
3. Copy your Vercel URL (or custom domain like `https://preview.trygemridge.com`) into **Preview Base URL** in Website Leads CRM so `{{preview_url}}` auto-populates across your cold emails and WhatsApp scripts.
