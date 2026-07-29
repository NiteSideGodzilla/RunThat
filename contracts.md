# RunThat — Frontend/Backend Contracts

## Goal
Wire the frontend (currently mocked) to a FastAPI + MongoDB backend. Keep it MVP-lean: lead capture forms + dynamic content fetch.

## Endpoints (all prefixed `/api`)

### Lead capture (writes)
- `POST /api/leads` — capture "Start free" / "Start Pro" clicks.
  - body: `{ email: str, plan: 'starter'|'pro'|'enterprise'|'unknown', source: str }`
  - returns: `{ id, email, plan, source, created_at }`

- `POST /api/newsletter` — blog newsletter opt-in.
  - body: `{ email: str }`
  - returns: `{ id, email, created_at }`

- `POST /api/contact` — "Talk to sales" / "Talk to a human".
  - body: `{ name: str, email: str, company?: str, message?: str }`
  - returns: `{ id, ..., created_at }`

### Content (reads, seeded on startup)
- `GET /api/testimonials` → `[{quote, name, role, logo}]`
- `GET /api/case-studies` → `[{company, metric, label, color, blurb}]`
- `GET /api/blog-posts` → `[{tag, title, mins, date}]`
- `GET /api/pricing` → `[{name, price, tag, plain, features[], cta, highlight}]`
- `GET /api/faqs` → `[{q, a}]`
- `GET /api/stats` → `[{value, label}]`

## Mongo collections
`leads`, `newsletter_subs`, `contacts`, `testimonials`, `case_studies`, `blog_posts`, `pricing_tiers`, `faqs`, `stats`

All docs use `id: str(uuid4)` (never `_id`).

## Frontend integration
- Replace `mock.js` reads for `testimonials`, `caseStudies`, `blogPosts`, `pricingTiers`, `faqs`, `stats` with API calls via a new `src/api.js` helper.
- Keep `mock.js` for pure UI copy (brand, navLinks, logos, forWho, bigFeatures, featureGrid) — no need to move these to DB.
- Add form submission handlers on: Hero "Start free" (inline mini-form or modal), Pricing tier CTAs, Blog newsletter, Enterprise contact.
- Show toast on success/error using existing `useToast`.

## Seeding
On backend startup, if a content collection is empty → seed from a hardcoded Python dict (same content currently in mock.js). Idempotent.

## Env / infra
- Use existing `MONGO_URL` + `DB_NAME` from `backend/.env`.
- All frontend calls use `REACT_APP_BACKEND_URL + '/api/...'`.
- No auth — MVP.
