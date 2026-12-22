# Architecture

A map of the running system. Details are in the code; this holds the reasons the code does not show, a schema
summary and the pitfalls.

## Stack

| Layer                  | Choice                                   | Why                                                    |
| ---------------------- | ---------------------------------------- | ------------------------------------------------------ |
| Frontend + admin       | Next.js 16 App Router + TypeScript       | SEO through SSR/ISR, admin through server actions, one repo |
| Styling                | Tailwind v4 + tokens in `app/globals.css` | Tokens in one place; a single dark theme (ADR-029)    |
| i18n                   | next-intl 4                              | Prefixed routes such as `/tr`, `/ky`                   |
| Data + Auth + Storage  | Supabase (Postgres)                      | Free tier, RLS, has a Flutter SDK                      |
| Queries                | Supabase JS client + Postgres functions  | SQL joins the translations                             |
| Translation / content pipeline | Claude Code (subscription, ADR-039) | `backend/scripts/pipeline/`; run by hand            |
| Hosting                | Vercel (web) + Supabase (data)           | push to `main` = deploy                                |

**There is no separate backend** (ADR-002). Business logic lives in Postgres functions and `backend/scripts`; the
only Supabase-specific parts are Auth and Storage.

## Folders

```
web/
├── app/
│   ├── [locale]/          # page (globe + strip), event/[slug], @panel (intercepting route), error, opengraph-image
│   ├── admin/             # no language prefix, protected: login, forgot/reset-password, events, help
│   ├── api/auth/callback/ # turns the password-recovery code into a session (outside the proxy)
│   ├── sitemap.ts · robots.ts · global-error.tsx
│   └── globals.css        # design tokens, the only source
├── components/            # globe/ (Globe, GlobeHome, RollingYear, EventStrip, TimeRibbon), event/, admin/, Site*
├── lib/
│   ├── supabase/          # env (single gate), server, anon (no cookies), session, types (generated)
│   ├── i18n/              # formatYear, formatPlace: the single sources of truth
│   ├── globe/             # projection, journey (the spark), sphere (CPU fallback), webgl, strip, layout, events; pure, Vitest
│   ├── timeline/xScale.ts # time scale; the strip and, later, the Explore canvas
│   ├── media.ts           # picture addresses; Commons images are always requested resized
│   ├── panelWidth.ts      # desktop width of the event panel: limits and clamping (pure)
│   ├── queries/           # timeline, event; cache-tags
│   └── admin/             # slug, eventForm, events
├── messages/{en,ru,ky,tr}.json   # UI texts (including the `admin` namespace)
├── proxy.ts               # replaces middleware.ts in Next 16: locale + admin protection
└── e2e/                   # Playwright

backend/
├── supabase/migrations/   # 0001_init, 0002_event_detail, 0003_event_place, 0004_event_place_data
├── supabase/seed.sql
├── content/               # top100.json (production order), drafts/ (JSON) → draft-to-sql.mjs
├── scripts/               # create-admin, cloud-admin-password, cloud-setup, rls-proof, backup,
│                          # draft-to-sql, glossary.ky.json (Kyrgyz glossary)
└── scripts/pipeline/      # content pipeline: env, next-event, commons, load, notify, run + prompts/run.md
```

## Content pipeline (ADR-039)

Two layers, and only the second one costs anything:

| Part             | What it does                                                                                                                                       |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `next-event.mjs` | next event = the lowest `rank` in the list that is not in the database; no cursor file. Exit 3 = list finished, 4 = review queue full (ADR-014)     |
| `commons.mjs`    | **reads** the licence from the Commons API; rejects anything not free and produces the credit string                                               |
| `load.sh`        | validates with `draft-to-sql.mjs` and writes `status='review'`; without `psql` it uses the one in the local Supabase container                      |
| `run.sh`         | asks the queue first (no model call), then runs `prompts/run.md` through `claude -p`, and finally verifies **from the database** and makes a link pass over every draft (`load.sh --links-only`) |
| `notify.sh`      | sends a Telegram message; prints to the screen when the secret is missing                                                                          |

The model is pinned in the workflow: `PIPELINE_MODEL` (default `claude-opus-5-5`; a repository variable of the same
name overrides it). The list is finished (2026-11-28), so event writing has no nightly schedule and is only triggered
by hand. GitHub delays scheduled runs: runs set for 16:00 UTC started between 18:00 and 20:30 UTC. The loader rejects
a `builds_on` target it cannot find in either queue or in `drafts/` (a spelling mistake, not a pending link).

Credentials: environment variables → `backend/.env.pipeline` (cloud, gitignored) → `web/.env.local` (local).
The 10 published rows in the local database are e2e fixtures, so the queue position is misleading there; the scripts
print a warning about it.

GitHub secrets: `CLAUDE_CODE_OAUTH_TOKEN` (`claude setup-token`; the subscription, not an API key), `SUPABASE_URL`,
`SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_DB_URL` (session pooler; the direct address is IPv6-only and the runner has no
IPv6), `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`.

**Stopping it**: one run → cancel it in Actions. Indefinitely → `CONTENT_PIPELINE_ENABLED=0` in the Actions
**Variables** tab; the workflow runs and exits without writing anything. The pipeline stops by itself when 10 events
are waiting in the review queue (ADR-014).

### Kyrgyz rewrite (ADR-040)

`ky-rewrite.yml` (manual only) → `ky-run.sh`: `ky-queue.mjs next` gives the next 10 events; for each one
`ky-queue.mjs source` reads the live text, `prompts/ky.md` writes in its own `claude -p` session, and
`ky-file.mjs render` validates and produces `backend/content/ky/<slug>.md`. The workflow pushes to a
`pipeline/ky-<date>-<n>` branch and opens a PR. Merge → `ky-apply.yml` → `ky-file.mjs sql` → `psql` (only rows with
`status='machine'` are updated). By hand: `ky-queue.mjs status`; to try it locally with real text,
`ky-run.sh --from-draft <slug>` (does not write to the database). The same `CONTENT_PIPELINE_ENABLED` stops it.

## Data model

The source of truth is `backend/supabase/migrations/`. Every entity has a language-independent table and a
`*_translations` table. `locale_code`: `en | ru | ky | tr`.

| Table                                           | Holds                                                                                                                                                                                        |
| ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `eras`, `era_translations`                      | 8 eras: slug, start_year, end_year, sort_order, color · name, tagline, description                                                                                                           |
| `disciplines`, `discipline_translations`        | 8 disciplines: slug, color, icon · name                                                                                                                                                      |
| `events`                                        | slug, year, year_end, `"precision"`, era_id, importance 1-5, status, drafted_by, research_note, source_locale, image + licence, `lat`/`lng`/`place_precision`, created/updated/deleted_at    |
| `event_translations`                            | title, summary, body (markdown), why_it_matters, if_you_were_there, `place_name`, status, search (tsvector)                                                                                  |
| `event_disciplines`                             | event ↔ discipline                                                                                                                                                                           |
| `people`, `person_translations`, `event_people` | Phase D                                                                                                                                                                                      |
| `event_links`                                   | from → to + `link_type`; only `builds_on` is stored; the opposite direction is the same row read backwards                                                                                   |
| `sources`                                       | event_id, title, url, kind                                                                                                                                                                   |
| `profiles`                                      | linked to auth.users: `role` (admin/editor/viewer), `ui_locale`                                                                                                                              |

Enums: `year_precision` (exact/circa/decade/century), `place_precision` (exact/city/region/continent/unknown),
`content_status` (draft/review/published), `author_kind` (human/ai), `translation_status` (machine/human/reviewed),
`link_type`. Year and place rules: ADR-004 and ADR-025.

### Read functions

- `get_timeline(locale)`: published events + the translation in the requested language, else the `source_locale`
  translation with `is_fallback = true`. Place fields are included; the home page needs this one call only.
- `get_event_detail(slug, locale)`: event + translation + disciplines + people + links (both directions) + sources,
  as one JSON. A draft is `null` for the anon role.
- `get_chain(slug, locale, depth)`: the `builds_on` chain, depth 6, cycle protection (Phase D).
- The era is assigned from the year by a trigger.

### Security (RLS)

- `select` on content tables is open to everyone but only for `status = 'published' and deleted_at is null`;
  `insert/update/delete` only for `profiles.role in ('admin','editor')`.
- `/admin` is also protected by `proxy.ts`: anonymous → **302** `/admin/login?next=…`, no role → `?error=forbidden`.
- Response headers are set in `next.config.ts`: no framing, no sniffing, and a CSP without `script-src` (that needs
  nonces, which would end static pages).
- Storage bucket `images`: public read, admin write.
- Proof: `backend/scripts/rls-proof.sh` tries REST/RPC with the anon key.
- **Known gap**: only an admin can write to `profiles`; an `editor` cannot change their own `ui_locale` (Phase D).

## The home-page globe (ADR-024)

Two stacked canvases. Below, WebGL2 (`lib/globe/webgl.ts`): an inverse orthographic projection for every pixel of the
disc, mipmapped reads from an equirectangular texture, one light, a glint on water, a thin atmosphere at the limb.
Above, Canvas 2D: stars, the path travelled (great-circle arcs), pins, uncertainty circles; pointer events live here.
Without WebGL2, or when the context is lost, the upper canvas draws the globe itself with `sphere.ts` (55% resolution
while turning). The geometry is in `projection.ts`, pure and testable.

The texture is NASA Blue Marble NG with bathymetry: `earth-2048.jpg` (262 KB) for the first paint; `earth-4096.jpg`
(907 KB) is loaded behind it and takes over only if the globe is wider than 1024 device pixels, `saveData` is off and
`deviceMemory ≥ 4`. Animation frames run only while the camera moves, the spark is alight (`journey.ts`, ADR-041) or the globe is
turned by hand; the idle heartbeat is a CSS element. Selection follows
`scroll-snap` settling, not scrolling itself: asking for the camera on every scroll frame chokes a phone.

## Event body: Markdown (ADR-033)

`event_translations.body` is GitHub-flavoured Markdown. The only renderer is `components/content/Markdown.tsx`, shared
by the site (`EventDetail`, on the server), the admin preview and `/admin/help/markdown`. As a server component it
keeps the parser out of the site bundle; it reaches the client only on admin routes. Raw HTML is off. The three
conventions on top of GFM are in `lib/content/remarkUchkun.ts`: a `> [!NOTE]` box, a YouTube address alone on a line,
and a credited image alone on a line. Formulas use `remark-math` + `rehype-katex`; the KaTeX stylesheet adds to the
event page (~28 KB raw).

Commons images go through `lib/media.ts`: `Special:FilePath?width=500|960|1280` with `srcset`. Originals run to 50 MB,
Commons refuses arbitrary widths, and `/thumb/` addresses fail when the original is smaller than the width asked for.

## Admin (ADR-034)

`/admin` dashboard (status counts, missing translations per language, recently edited) · `/admin/events` list (search,
status filter, "missing this language", sorting) · event form · `/admin/help/markdown`.

The form is a single client component that carries **all four languages at once**: each language's fields stay in the
DOM, the tab only chooses which are visible, and saving writes every language that has text. Repeated rows (source,
person, link) send parallel arrays under the same field name. `getAll` keeps the order, so **every row must render
every field**. Validation is in `lib/admin/eventForm.ts` and is pure; the write order is in
`app/admin/events/actions.ts`: event → translations → disciplines → sources → people → links. Link targets are
resolved before anything is written. Save/delete/undo return to the list and drop the client router's copy with
`revalidatePath`.

## Admin → instant publishing on the site (ADR-021)

```
Save the admin form (server action) → write to Supabase → updateTag('timeline') + updateTag(`event:${slug}`)
  (and the old slug if it changed) → the data cache drops → the next visitor sees the fresh page
```

Visitor reads use the cookie-less anon client (`lib/supabase/anon.ts`), `unstable_cache` + tags, with a fallback
`revalidate: 300` (a manual change in Studio shows within 5 minutes). Event pages use `generateStaticParams`.

## Environment variables

The first two are **required**: visitor reads have no fallback, so if one is missing `requireSupabaseEnv()` throws and
names it, and the build fails (ADR-037). Publishing nothing is better than publishing fake content.

```
NEXT_PUBLIC_SUPABASE_URL= / NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=        # server and scripts only
NEXT_PUBLIC_SITE_URL= / NEXT_PUBLIC_REPORT_EMAIL=   # mailto in the honesty band
TELEGRAM_BOT_TOKEN= / TELEGRAM_CHAT_ID= / CONTENT_PIPELINE_ENABLED=   # pipeline; no ANTHROPIC_API_KEY anywhere (ADR-039)
```

## Operations

| What              | Where                                                                              | Note                                                                         |
| ----------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| CI                | `.github/workflows/ci.yml`                                                         | Every PR: `npm run check` + Playwright with a local Supabase                 |
| Backup            | `.github/workflows/backup.yml`, `scripts/backup.sh`                                | Nightly at 02:00 UTC, artifact kept 90 days; `SUPABASE_DB_URL` secret        |
| Content pipeline  | `.github/workflows/content-pipeline.yml`, `ky-rewrite.yml`, `ky-apply.yml`         | Event and Kyrgyz writing by hand; `ky-apply` on merge; secrets and stopping above |
| Error page        | `app/[locale]/error.tsx`, `app/global-error.tsx`                                   | The first in four languages, the second a last resort in English             |
| Discovery         | `app/sitemap.ts`, `app/robots.ts`, `lib/site.ts`                                   | Home page + published events per language, `hreflang` + `x-default`, canonical |
| Sharing           | `app/[locale]/opengraph-image.tsx` (+ one for events)                              | `next/og`, Literata (OFL) from `web/assets`, 1200×630                        |
| Password recovery | `/admin/forgot-password` → e-mail → `/api/auth/callback` → `/admin/reset-password` | The Auth allow list must contain the app's address                           |

The address comes from one place: `SITE_ORIGIN` in `lib/site.ts` (`NEXT_PUBLIC_SITE_URL`, else the production address).
Metadata, sitemap, robots, OG and the error-report mailto all read it.

## Development flow

- Local Docker is **Colima**, not Docker Desktop. Supabase CLI from Homebrew. `supabase db reset` = migrations + seed.
- Schema change = new migration + `npm run gen:types`.
- `main` = production (Vercel). Feature branch → PR → preview (login-protected) → merge.
- **Region**: Vercel functions in `fra1` (`web/vercel.json`), Supabase in `eu-central-1`. They must stay in the same
  city: the admin makes 5-7 queries in a row for a page and ~20 for a save; from the default `iad1` each crossed the
  Atlantic (~90 ms) and saving took seconds. In production the second part of the `x-vercel-id` header is the function
  region (`arn1::fra1::…`).
- `npm run check` and `npm run e2e` (Playwright, production build + local Supabase + installed Chrome) are green before
  a PR.
- Vitest cannot resolve components that depend on Next → pure logic lives under `lib/`, and so do the tests.
- Performance: the target is a modern phone, Lighthouse mobile 90+. Fonts are self-hosted through `next/font` (latin,
  latin-ext, cyrillic, cyrillic-ext). `prefers-reduced-motion` is respected.

## Pitfalls

- `precision` is a keyword in Postgres: quote it as `"precision"` inside `returns table`.
- `NextResponse.redirect` defaults to 307; pass 302 explicitly. In Next 16 `revalidateTag` needs a second argument;
  inside a server action use `updateTag`.
- The CSS minifier writes `1500ms` as `1.5s`; do not read a duration with `parseFloat`, use `parseDuration`.
- `sr-only` + `not-sr-only` breaks positioning; let the wrapper do the positioning.
- Nested `<dialog>`: the inner one's `close` event bubbles to the outer one, and a handover looks like a close.
- Headless Chrome needs `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` for WebGL; otherwise the
  context arrives lost and the globe falls back to the CPU (the test still passes). Run screenshot scripts from inside
  `web/`, or `playwright` does not resolve.
- Puppeteer/Playwright: `click` scrolls into view, so in a scroll-position test click with `evaluate`. The Next route
  announcer carries `role=alert` → `main [role=alert]`. "Sign out" in the header matches `button[type=submit]` →
  `main form`.
- `base` is a colour token here, so Tailwind's `text-base` also sets the text colour to the background. Write `text-[1rem]`.
- The CSS minifier turns `rgba()` tokens into hex; never edit a colour read with `getPropertyValue` as a string.
- WebGL `dispose()` deliberately does not drop the context: React StrictMode's second mount would get a dead one.
