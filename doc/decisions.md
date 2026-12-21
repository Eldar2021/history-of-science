# Decisions (ADR)

Only decisions that are **still binding**. An ADR that is fully embedded in the code, finished, or replaced is deleted;
numbers are not reused, so gaps are normal. The history is in `git log`. If a decision changes, a new ADR is written.
Format: Context → Decision → Rationale → Consequences.

## ADR-002: Next.js + Supabase, no separate backend

Backend logic is server actions + RLS + Postgres functions. **Future path**: if the free tier is not enough, our own
backend in Go; because business logic is kept in Postgres and in scripts, it connects to the same Postgres.

## ADR-004: Year = integer, negative = BCE, no year zero

585 BCE = -585; 1 BCE = -1; 1 CE = 1. `formatYear.ts` is the single source of truth; counting the years in between needs a
correction of 1. An approximate year uses a full word (`around`/`yaklaşık`), not an abbreviation; `formatYearParts` splits
it into qualifier + value, and the year stays the largest element on the page. BCE/CE, not BC/AD.

## ADR-005: Slugs are language-independent and English

`/ky/event/newton-principia`. So that switching language stays on the same page, and for `hreflang`.

## ADR-006: The Explore canvas is a second view with a shared scale function

The strip on the home page and the future true-to-scale Explore canvas (Phase D) use the same `lib/timeline/xScale.ts`.
`importance` must be required and meaningful: it decides what is visible at each zoom level.

## ADR-008: Machine translation is not hidden; it is published with a badge

`status='machine'` translations appear with an "auto-translated" badge. "There, but automatic" beats "not there at all".

## ADR-011: Image licence fields are required

Attribution + licence + source URL cannot be left empty. Collecting them afterwards is impossible.

## ADR-014: Claude writes the content, a human decides to publish

The pipeline writes `status='review'`, `drafted_by='ai'`, sources and a research note. **No script writes `published`**; any
code that writes `published` must be tied to a human action. The off switch (`CONTENT_PIPELINE_ENABLED`) and the rule "do
not produce while 10 events are in the review queue" are part of the pipeline. How it runs is in ADR-039.

## ADR-018: The admin interface is in 4 languages

The `admin` namespace of `messages/{locale}.json`. A new admin screen is added in four languages, not translated later.

## ADR-021: Site reads go through a tagged data cache; `cacheComponents` is postponed

Visitor reads use the cookie-less anon client (`lib/supabase/anon.ts`), `unstable_cache` + the tags `timeline` and
`event:{slug}`, with a fallback `revalidate: 300`; saving in the admin calls `updateTag`. `cacheComponents` changes the
whole rendering model, so it was postponed to the Phase C performance pass; if we move, only `lib/queries/` changes.

## ADR-024: Home page = globe + timeline strip

**2026-09-04 · Accepted** (combines the old 024, 026, 027, 028, 030 and 032)

- **Decision**: The home page is a full-screen sky: a globe wearing a photograph of the Earth, with a true-to-scale
  timeline strip at its foot. The event's place is **always in the centre**; there is no intro animation; every event is
  deep-linkable (`?event=slug`). There is no `/timeline`; it redirects to the home page. Uncertainty is carried by a
  **dashed line**, not by colour. The honesty band sits behind a "!" badge on the home page and is a paragraph elsewhere.
- **Rationale**: The site answered "when", but the most striking story in the history of science is geographic
  (Alexandria → Baghdad → Samarkand → London). Fifty events looked empty in a vertical flow; a horizontal strip feels full.
- **Signals to go back**: if "I did not see the honesty band" comes in, the badge becomes a paragraph again. The discipline
  filter and the minimap went with `/timeline`; if wanted, they go above the strip (`risks.md`, Parked).

## ADR-025: Place uncertainty follows the pattern of year uncertainty

`place_precision`: `exact` · `city` · `region` · `continent` · `unknown`. The uncertainty is in the data, the wording in the
UI (`messages/*.json`); `place_name` is the bare name ("Samarkand"). With `unknown` there can be no coordinates; otherwise
they are required (`place_needs_coords`). On the globe `exact`/`city` is a dot, `region`/`continent` a dashed circle (at
least 22 px), `unknown` no pin. Place text is formatted only in `formatPlace.ts`.

## ADR-029: One theme, dark

The light theme, the theme button and `data-theme` were removed; `globals.css` defines only the dark palette. The user's
decision. **Opposing view (for the record)**: long text on a dark background is more tiring for many people (astigmatism,
halation), and event pages carry long text. If the beta brings feedback about reading fatigue, look here first; the light
palette is in `git log`, one commit away.

## ADR-033: The event body is full Markdown, at no cost to the reader

**2026-09-04 · Accepted**

- **Decision**: `react-markdown` + `remark-gfm` + `remark-math`/`rehype-katex`. Rendering happens inside `EventDetail`, that
  is, **on the server**: not one byte of the parser reaches the site bundle (measured: the 428 KB chunk is on admin routes
  only). All the reader pays for is the KaTeX stylesheet (~28 KB raw). Raw HTML is off. Three conventions on top of GFM
  (`lib/content/remarkUchkun.ts`): `> [!NOTE]` boxes (GitHub's five + our own `[!THEORY]`), a YouTube address alone on a
  line becomes an embedded player, an image alone on a line becomes a credited `figure`.
- **Rationale**: The syntax is borrowed, not invented: what an editor writes on GitHub works here. The image credit
  (`![alt](url "Author · Licence · https://source")`) stops Markdown images from getting around the attribution rule. The
  admin preview warns about uncredited ones but does not block saving, because a draft has the right to be half finished.
- **Consequences**: The "no formulas" rule in `content.md` still holds for the **body text** (the story is not told in
  formulas); `$...$` is an exceptional tool, not the norm. The admin body field has GitHub's Write/Preview tabs, and the
  preview uses the **same component** as the site, so the two cannot drift apart. `/admin/help/markdown` is a live guide
  rendered by the same component.

## ADR-034: The admin form carries four languages at once; every part of an event is edited in the admin

**2026-09-04 · Accepted**

- **Decision**: The form carries four languages at once: all their fields stay in the DOM, tabs only decide which one is
  visible, and a single save writes **every language that has text**. Every part of an event (source, person, `builds_on`,
  cover image) is edited in the same form; none needs SQL. People are shared in the `people` table: a name saved here is
  that person's name in every event.
- **Rationale**: The single-language form silently deleted unsaved text on a language switch; moving the tab to the client
  removed the cause of the data loss.
- **Two things that still bite**: **emptying a language completely does not delete that translation**; deleting needs a
  separate action, which has not been built. `saveEvent` is **not** a transaction: a half-finished save is repaired by
  saving again from the same form.

## ADR-036: Content was reset; the nightly pipeline and the end of the word ceiling

**2026-09-06 · Accepted**

- **Context**: 43 events were live, but all were in English only, their bodies were pressed against the 600-word ceiling
  (the limit had shaped the material instead of the material shaping the limit), and none had an image, video, box or
  person. ADR-033 had come **after** those 43 were written: the platform could do everything we wanted, but the content
  dated from before it could.
- **Decision**: The content tables were emptied (`events` cascade + `people`; `eras`, `disciplines` and `profiles` stayed)
  and production was set up again:
  1. **`backend/content/top100.json`** is the production queue. `rank` = writing order, `importance` = weight on the
     timeline; **two separate things**.
  2. **The word ceiling on the body is gone.** The summary's 200 characters stay (a layout rule). The measure is not the
     word count but the absence of filler: every paragraph brings a new fact.
  3. **The nightly pipeline** (ADR-039) writes straight to the database with `status='review'`; **Telegram only notifies**
     and carries no content.
  4. The next event = "the lowest `rank` in the list with no counterpart in the database". **No cursor file**; the position
     is derived from the database, so a nightly run and a manual run do not overwrite each other.
- **Rationale**: I suggested proving the new recipe better before deleting; the user chose to delete because the site was not
  effectively public yet, which removed the basis of that objection. The `importance` scores were relative to the era, and
  on that scale the ones cut from the top 100 were exactly Hypatia, al-Farabi, Omar Khayyam, Noether, Bell Burnell and
  Zhang Heng, the names `content.md` is bound to protect. The scores were moved to a global scale and all six are listed.
- **Consequences**: Publishing is no longer "English first"; the pipeline writes all four languages of an event in one run.
  The schema did not change. The order spreads each importance tier over the eras: **the first 9 events touch all 8 eras**,
  so the site never looks half finished. Contract validation is **inside** the loader (`draft-to-sql.mjs`) and cannot be
  skipped: summary length, complete licence, box keywords, two sources. The loader is guarded by `status <> 'published'`,
  so once a human has published an event the pipeline cannot touch it. `builds_on` targets often do not exist yet (the order
  is not chronological); a link is added when both ends exist, and no pending-link state is kept anywhere. The link pass at
  the end of every run takes care of this (`load.sh --links-only`); a link does not touch the event row, so it is added to
  published events too.

---

## ADR-037: No fixture fallback; a missing environment variable breaks the site

**2026-09-06 · Accepted**

- **Context**: With a missing environment variable, queries silently fell back to a fixture, and because event pages are
  rendered at build time, **10 made-up events were published live as real static pages**.
- **Decision**: The fixture file was deleted. Two variables are read through one gate (`lib/supabase/env.ts`):
  `requireSupabaseEnv()` throws and names the missing one; `hasSupabaseEnv()` stays only in the two places that make sense
  without the variables: `proxy.ts`, which sends the admin to `?error=noEnv`, and `lib/auth.ts`, which has no session.
  Visitor reads have no fallback: without the variables the build fails.
- **Rationale**: Publishing nothing is better than publishing wrong content; the silent fallback was dangerous because it hid
  the error. "Let the site work without a database" lost its point once the database existed, and it was the only thing
  keeping the fixture alive.
- **Consequences**: `npm run build` without the variables now fails, which is the desired behaviour. Vercel and CI (the e2e
  job sets up a local Supabase) already provide them. `getEventDetail` will never return a made-up event again; the env check
  in `generateStaticParams` is gone too.

---

## ADR-039: The pipeline uses the Claude Code subscription, not the metered API

**2026-09-06 · Accepted**

- **Context**: ADR-014 tied the pipeline to the Claude API with `ANTHROPIC_API_KEY`: every run meant a separate bill per
  token. The user already pays monthly for Claude Code and did not want a second expense. The part of the pipeline that
  really needs an LLM is also smaller than assumed: finding the next event, reading the Commons licence, validating the
  contract and writing to the database need no model.
- **Decision**: The pipeline was split into two layers.
  1. **Deterministic layer** (`backend/scripts/pipeline/`): `next-event.mjs` derives the next event and the state of the
     review queue from the database, `commons.mjs` reads the licence from the Commons API and produces the credit string,
     `load.sh` validates the contract and writes `status='review'`, `notify.sh` sends the message. None of these calls a
     model, so none costs money.
  2. **Model layer**: `run.sh` runs the instructions in `prompts/run.md` through `claude -p`. Locally that is this machine's
     session; in GitHub Actions it is the `CLAUDE_CODE_OAUTH_TOKEN` from `claude setup-token`. Both are the same
     subscription. `run.sh` **deliberately unsets** `ANTHROPIC_API_KEY`. The state of the queue is asked **before** the
     model: if the list is finished or 10 events are waiting in review, the run exits without spending anything.
- **Rationale**: There is no reason to pay for the same work from two budgets. The split also made the pipeline testable:
  reading licences, queue position and contract validation now depend on code that runs, not on the model behaving well. The
  rule "licences are never guessed" is truly enforced for the first time: the model cannot assert a licence, because
  `commons.mjs` rejects a file that is not free.
- **Consequences**: `ANTHROPIC_API_KEY` is not needed in any environment. A nightly run at 16:00 UTC (22:00 in Bishkek) +
  manual trigger; the draft JSON goes straight to `main` as `content(draft):`, without a PR because it touches no code file.
  The Max plan carries the quota: one event a night, one session per run. (2026-12-10: the list is finished and the nightly
  schedule was removed; the pipeline runs by hand.) Secrets, credential order and stopping are in the "Content pipeline"
  section of `architecture.md`.
- **Learned on the first run**: in CI, when `claude -p` got the prompt as an argument the model behaved as if it had been
  given no task (the same call worked on this machine). The prompt was moved to stdin, the instructions now open with "this
  message is your task", and the run logs how many bytes of prompt it passed. All three went in together, so which one fixed
  it is unknown. The pipeline also does not trust its own report: at the end of a run it checks that the event is really in
  the database as `review`. That is what caught the empty first run.

## ADR-040: Kyrgyz texts are rewritten by a separate pipeline and go live through a PR

**2026-12-10 · Accepted**

- **Context**: 100 events are live. The user started reading the Kyrgyz and could not: the text had been carried over from
  English sentence by sentence, as the fourth language of a long session; it lacked Kyrgyz sentence order and had chains of
  participles and Russian patterns. Headings changed from event to event (4-5 different ones for the same section). The
  loader (`load.sh`) deliberately does not touch a published event, so the existing path could not fix it.
- **Decision**: A separate pipeline, `ky-rewrite.yml` (nightly at 00:00 in Bishkek). Every night the Kyrgyz of the next **10**
  published events is written **from scratch, in a separate `claude -p` session per event**, with `claude-opus-5-5`, from the
  English in the live database (with Russian and Turkish alongside). The prompt (`prompts/ky.md`) asks for a retelling, not a
  translation, and includes an editing pass. The output is `backend/content/ky/<slug>.md`; `ky-file.mjs` validates the
  structure (figures, boxes, summary length, alphabet). The pipeline opens a **PR**; when the user merges it, `ky-apply.yml`
  writes only the files changed in that push. The badge stays `machine`; a Kyrgyz translation marked `human`/`reviewed` is
  never overwritten.
- **Rationale**: Anything that writes to live text must be tied to a human action (ADR-014): the merge is that action. A
  Markdown file reads on GitHub as it does on the page, and an event the user dislikes is deleted from the PR. One session
  per event, because writing ten long texts in one context makes the later ones worse, and a single stalled session eats the
  whole night (2026-09-18).
- **Consequences**: The queue = published events with no `ky/` file on `main` and not waiting in an open `pipeline/ky-*` PR, in
  `top100.json` order; no cursor file. Closing a PR without merging returns its events to the queue. The pipeline stops if 30
  events are waiting in PRs. For Actions to open PRs, "Allow GitHub Actions to create and approve pull requests" must be on in
  the repository settings; if it is off the branch is still pushed and Telegram brings the link for opening the PR. CI does
  not run on a PR opened with `GITHUB_TOKEN`; the PR holds content files only. Claude's Kyrgyz remains weaker than its Turkish
  and Russian, so a Kyrgyz reader (S13) is still needed.
  (2026-12-21: all 100 events are written and the nightly schedule was removed; the pipeline runs by hand.)

## ADR-041: The repository is in English

**2026-12-21 · Accepted**

- **Context**: The repository is public, but the README, `doc/`, notifications and part of the instructions were in Turkish.
- **Decision**: Everything in the repository is in English, including file names, this list of decisions and pipeline
  notifications. Exceptions: site texts and content in ru/ky/tr, tests about those languages, and conversation: Claude
  still talks to the user, and writes its reports to the user, in Turkish.
- **Consequences**: `mimari.md`, `icerik.md`, `yol-haritasi.md`, `kararlar.md` and `riskler.md` became `architecture.md`,
  `content.md`, `roadmap.md`, `decisions.md` and `risks.md`. Research notes inside old drafts may still use the old names.

---

## Template

```
## ADR-0NN: Title
**YYYY-MM-DD · Accepted | Superseded (see ADR-0MM)**
- **Context**:
- **Decision**:
- **Rationale**:
- **Consequences**:
```
