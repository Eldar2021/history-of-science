# backend — Supabase (Postgres, Auth, Storage)

## First setup (once)

```bash
brew install supabase/tap/supabase     # Supabase CLI
cd backend
supabase init                           # creates config.toml (existing migrations/ and seed.sql are kept)
# make sure config.toml has [db.seed] sql_paths = ["./supabase/seed.sql"]
supabase start                          # Docker must be running
supabase db reset                       # migrations + seed
```

Copy the `API URL` and `anon key` printed by `supabase start` into `web/.env.local` (`web/.env.example`).

## Cloud project

Project: `hsllmvouqayaccubodcl` (Supabase, already created). One-time setup:

1. `supabase login` (opens a browser; once).
2. `backend/scripts/cloud-setup.sh` → link, `db push`, optional seed (`db reset --linked`), and
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` into Vercel.
3. Push to `main` or `npx vercel redeploy` → the site reads the cloud database.
4. Admin account / password: `backend/scripts/cloud-admin-password.sh <email>` (takes the key from the CLI, asks for
   the password without echoing it; creates the user if missing, resets the password if not, and sets the role to
   `admin`; pass `editor` as a second argument for that role). Password reset by e-mail is built
   (`/admin/forgot-password`) but has never been tried in production; the Auth allow list must contain the site's
   address.
5. RLS proof against the cloud: `SUPABASE_URL=… SUPABASE_ANON_KEY=… backend/scripts/rls-proof.sh` (every line must
   say `ok`).

Later schema changes: new migration + `supabase db push`.

## Loading drafts

```bash
node backend/scripts/draft-to-sql.mjs backend/content/drafts \
  | docker exec -i supabase_db_uchkun psql -U postgres -d postgres -v ON_ERROR_STOP=1
```

It first **validates** each draft against the contract (summary 200 characters, complete licence, box keywords, at
least two sources, credited figures) and stops without writing anything if there is an error. It writes
`status='review'` and cannot touch a published event (`status <> 'published'`), so the pipeline can never overwrite
text a human has published. Running it again is safe.

`builds_on` targets often do not exist yet, because the order is by importance and not chronological. A link is added
only once both ends exist, so running the loader over **the whole directory** completes the graph by itself as the
list fills up; no pending-link state is kept anywhere.

For the cloud: write the output to a file and run it in the Supabase Studio SQL editor.

**Publishing is a human action** (ADR-014): the admin at `/admin/events`. For local experiments only:
`update events set status='published' where slug='...'`.

Reset: `supabase/snippets/reset-content.sql` empties the content tables and keeps the reference data.

## Folders

- `supabase/migrations/NNNN_*.sql` — schema, in order. A change = a new file (`/com_migration`).
- `supabase/seed.sql` — eras, disciplines (4 languages) + 10 sample events. The samples are not content but **e2e
  fixtures**.
- `content/` — `top100.json` (production queue), `extension-queue.json`, `drafts/` (four-language drafts), `ky/`
  (rewritten Kyrgyz texts), `audit/` (fact-check findings).
- `scripts/` — `draft-to-sql.mjs` (draft JSON → validation → SQL, no dependencies), `backup.sh` (manual dump),
  `create-admin.mjs` (Auth user + `admin` role; locally it reads `web/.env.local`:
  `node backend/scripts/create-admin.mjs admin@uchkun.local 'password'`), `rls-proof.sh` (proves drafts do not leak
  to the anon key; needs `jq`), `pipeline/` (content pipeline).
