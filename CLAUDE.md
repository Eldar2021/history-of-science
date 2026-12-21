# Uchkun (Учкун) — A Timeline of the History of Science

A history-of-science site in four languages (en, ru, ky, tr): the home page is a globe + timeline strip,
then event pages and `/admin`. The user (Eldiiar) is not a scientist and writes in Turkish/Kyrgyz.
**Talk to the user in Turkish.** Everything in the repository is in English: code, comments, commit messages
and documentation. The exceptions are site texts and content in the other three languages.

**Start every session with `/com_read_doc`** (STATUS + git). Open the other documents as the work needs them:

| File                  | When                                                      |
| --------------------- | --------------------------------------------------------- |
| `doc/STATUS.md`       | Every session: where we are, what is waiting, last session |
| `doc/content.md`      | Writing events: eras, template, voice, remaining list     |
| `doc/architecture.md` | Writing code: schema, RLS, cache, globe, pitfalls         |
| `doc/i18n.md`         | Language work: year table, Kyrgyz, translation pipeline   |
| `doc/roadmap.md`      | Starting a phase                                          |
| `doc/decisions.md`    | Questioning a decision                                    |
| `doc/risks.md`        | Open questions, parked ideas                              |

Vision and product principles are in the root `README.md`. `doc/` is working memory, not an archive:
**finished work is deleted from the docs**; the past is answered by `git log`.

## Layout

- `web/`: Next.js 16 App Router, TypeScript, Tailwind v4, next-intl. Site (`/[locale]`) + admin (`/admin`).
- `backend/supabase/`: migrations and seed. `backend/scripts/`: admin creation, RLS proof, draft → SQL, backup.
  `backend/scripts/pipeline/`: content pipeline (ADR-039). `backend/content/drafts/`: event drafts (JSON).
- `.github/workflows/`: CI on every PR (check + e2e), nightly database backup.
- `mobile/`: Flutter, later. Empty.

## Rules

- Schema change = new migration (`backend/supabase/migrations/NNNN_*.sql`) + `npm run gen:types` (web).
- Years are formatted only in `web/lib/i18n/formatYear.ts`, place text only in `formatPlace.ts`. Negative year =
  BCE, there is no year zero. Place uncertainty is an enum in the data (`place_precision`) and its wording comes
  from the UI; `place_name` is the bare name.
- One time-scale function, `web/lib/timeline/xScale.ts`, shared by the strip and the future Explore canvas.
- UI text lives in `web/messages/{locale}.json`, content in the database. No hard-coded user-facing text in code.
  A new admin screen is added in all four languages.
- Draft (`draft`) and pending (`review`) content is hidden by RLS; the `status` filter in the frontend is a
  second lock.
- Any code that writes `published` must be tied to a human action; the content pipeline only writes
  `status='review'`.
- Design tokens are in `web/app/globals.css`, one theme (dark). Fonts are Onest + Literata; every new font is
  checked by eye with `Ңөү` **and** `değil Çağı`.
- Turkish capitals: `toUpperCase()` is forbidden; use `toLocaleUpperCase('tr')` or nothing.
- Every image needs attribution + licence + source URL.
- Commits: `type(scope): summary` in English. Feature branch → PR → merge; `main` = production.
  CI (check + e2e) runs on every PR; no merge until it is green.
- For a new feature or schema change: plan summary first, then approval, then code. Bugs and styling: straight
  to it.
- Verifying content is the user's job: Claude drafts and suggests sources, a human decides to publish.
- Every important decision gets an ADR in `doc/decisions.md`. If a decision changes, write a new ADR; the old one
  is deleted or marked "Superseded, see ADR-N". An ADR fully embedded in the code is deleted.

## Commands (inside web/)

- `npm run dev` — site · `npm run check` — typecheck + lint + unit tests
- `npm run e2e` — Playwright (production build + local Supabase + installed Chrome; `e2e/`)
- `npm run gen:types` — Supabase types
- `colima start` → `cd backend && supabase start` — local DB; `supabase db reset` — migrations + seed from scratch

## Slash commands (.claude/commands)

`/com_read_doc` session start · `/com_wrapup` session end (STATUS + commit) · `/com_event` event draft ·
`/com_adr` decision · `/com_migration` schema · `/com_check` quality · `/com_i18n_check` language check ·
`/com_pipeline` run the pipeline by hand.
Agents (`.claude/agents/`): `content-writer`, `fact-checker`, `timeline-ux-reviewer`.
