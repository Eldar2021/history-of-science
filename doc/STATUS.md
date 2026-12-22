# STATUS — Where We Are

> `/com_read_doc` reads this at the start of a session, `/com_wrapup` updates it at the end.
> **A finished item is deleted from here.** The past is answered by `git log`. Dates are absolute (YYYY-MM-DD).

## Now

- **Phase**: M1 is done: **100 events are live**. Now **Phase Q (accuracy)**.
- **Kyrgyz** (ADR-040): all 100 events were rewritten and merged (2026-12-20). The pipeline now runs only by hand.
- **Event-writing pipeline** (ADR-039): the list of 100 was finished on 2026-11-28; the nightly schedule was removed, manual only.
  Extending it (`extension-queue.json`) is the user's decision.
- **Cloud**: Supabase **uchkun** `hsllmvouqayaccubodcl`, migrations 0001-0004. Vercel production, push to `main` = deploy. Cloud admin
  password: `backend/scripts/cloud-admin-password.sh <email>`. Local admin `admin@uchkun.local` / `uchkun-local-admin`
  (`create-admin.mjs`).
- **Local**: `colima start` → `cd backend && supabase start` → `cd web && npm run dev`.

## Open work

1. **"Around" is lost on linked years** (`roadmap.md`, "Now"): needs a migration, so plan approval first.
2. **Publish the audit corrections.** Phase Q3 is done: all 100 events were audited and 85 corrected in the repository, in four languages
   (`backend/content/audit/`). The live site still has the old text. Merging `backend/content/ky/` publishes the Kyrgyz only
   (`ky-apply.yml`), and `draft-to-sql.mjs` refuses published events, so en/tr/ru and seven data fields need a route of their own:
   plan approval first. **Do not merge the corrections before it exists**, or the languages disagree.
   Q1/Q2 (claim ledger, independent verifier) are only needed if the list is extended.

## Waiting on the user

1. **Read the new Kyrgyz texts on the live site**: are they readable? A bad one can be rewritten through `slugs`.
2. **Approve a way to publish the corrections** (open work 2). The pull request lists the Kyrgyz sentences a reader should check.
3. **21 glossary entries with `"confidence": "check"`**, and a Kyrgyz reader (S13).
4. Password reset has never been tried in production (it sends a real e-mail and changes the cloud admin password).
5. **Licence**: the repository is public but has no `LICENSE` file, so nobody may legally reuse the code.

**Blocking**: backups made before 2026-12-22 contain the admin's e-mail, password hash and session tokens, and are publicly downloadable.
Delete those artifacts, then change the cloud admin password and end its sessions.

## Living notes

- The 43 events deleted on 2026-09-06 survive as drafts in git (`git show a4f3511^:backend/content/drafts/<slug>.json`). The database dump
  of that day is gone: `backend/backup/` is empty.
- The nightly backup is an Actions artifact, kept 90 days. It holds the `public` schema only, because artifacts of a
  public repository can be downloaded by anyone with a GitHub account; the admin account is recreated by script. A dump produces multi-row `INSERT`, not `COPY`; mind that when counting rows. **A
  restore has never been tried** (`roles.sql` → `schema.sql` → `data.sql`); an untested backup is not a backup.
- Box keywords are **English**: `note, tip, important, warning, caution, theory`. They have no Turkish form; the contents of the box are in
  the target language.
- Writing SQL directly **bypasses** the app's cache; the fallback is 300 seconds. Publishing from the admin calls `updateTag` and takes
  effect at once. `sitemap.xml` is refreshed hourly.
- In the admin, **emptying a language does not delete that translation** (ADR-034). `saveEvent` is not a transaction: a half-finished save
  is repaired by saving again from the same form.
- List search, the missing-language filter and sorting run in memory; if the number of events outgrows one page they must move to SQL
  (`lib/admin/events.ts`).
- The 10 seed events in the local DB are `published`. They are not content but **e2e fixtures**; do not mix them up. That is also why the
  pipeline's queue position is wrong locally; `next-event.mjs` prints a warning when it sees a local target.
- This machine has no access to the cloud database (no `backend/.env.pipeline`, Supabase MCP not authorised). The live site and
  `sitemap.xml` tell what is published.
- e2e spec **files run in parallel** and share one database: while `admin-publish` publishes, the event count is 11. Do not write an
  assertion that depends on the count (`/^2 of /` instead of `2 of 10`). A test that presses keys must first wait for hydration; the
  `?event=` effect settling is a good sign.
- `supabase db push` is blocked in this environment (it writes to production); the user runs it.
- Vercel previews are login-protected; to see live behaviour, point a local production build at the cloud Supabase (`vercel env pull` →
  `next start`). Technical pitfalls are at the end of `architecture.md`.

## Last session — 2026-12-21

- Live: Next.js 16.5.3, security headers, resized Commons images, the repository in English, no nightly Kyrgyz run.
- Cleanup: finished history cut from the docs, unused files deleted, Actions and dev dependencies updated. `web/.env.example` was ignored by
  git, so a fresh clone did not have it; it is tracked now.
