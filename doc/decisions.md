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
  timeline strip at its foot. The event's place is **always in the centre of the globe**; there is no intro animation; every event is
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

## ADR-036: How content is produced

**2026-09-06 · Accepted**

- `backend/content/top100.json` is the production queue. `rank` = writing order, `importance` = weight on the timeline, scored on a
  global scale; two separate things. The next event is the lowest `rank` not in the database: no cursor file, so two runs never
  overwrite each other.
- The body has no word ceiling; the measure is the absence of filler. The summary's 200 characters are a layout rule.
- All four languages of an event are written in one run. Telegram only notifies and carries no content.
- The contract check (summary length, licence, box keywords, two sources) is inside the loader and cannot be skipped. The loader is
  guarded by `status <> 'published'`: once a human has published an event, the pipeline cannot touch it.
- `builds_on` targets may not exist yet. A link is added when both ends exist (`load.sh --links-only` after every run); no
  pending-link state is kept.

## ADR-037: No fixture fallback; a missing environment variable breaks the site

**2026-09-06 · Accepted**

- **Context**: Queries once fell back silently to a fixture, and 10 made-up events were published live as static pages.
- **Decision**: `requireSupabaseEnv()` (`lib/supabase/env.ts`) throws and names the missing variable, so the build fails.
  `hasSupabaseEnv()` stays only where running without the variables makes sense: `proxy.ts` and `lib/auth.ts`.
- **Rationale**: Publishing nothing is better than publishing wrong content.

## ADR-039: The pipeline uses the Claude Code subscription, not the metered API

**2026-09-06 · Accepted**

- **Decision**: Everything that needs no model (queue position, licences, validation, writing, notifying) is plain code in
  `backend/scripts/pipeline/`. Only the writing goes through `claude -p`, on the user's subscription: the local session, or
  `CLAUDE_CODE_OAUTH_TOKEN` in Actions. `run.sh` deliberately unsets `ANTHROPIC_API_KEY`. The queue is asked before the model, so a
  finished list or a full review queue costs nothing.
- **Rationale**: No second bill for the same work, and licences and validation depend on code instead of the model behaving well.
- **Consequences**: The prompt goes in on stdin (as an argument, CI once behaved as if there were no task). The pipeline does not trust
  its own report: it checks in the database that the event really landed as `review`. Runs are started by hand since the list was
  finished (2026-12-10).

## ADR-040: Kyrgyz texts are written by a separate pipeline and go live through a PR

**2026-12-10 · Accepted**

- **Context**: Kyrgyz written as the fourth language of a long session was unreadable: English carried over sentence by sentence.
- **Decision**: `ky-rewrite.yml` writes each event from scratch in its own `claude -p` session, as a retelling and not a translation
  (`prompts/ky.md`). `ky-file.mjs` validates the structure, a PR carries `backend/content/ky/<slug>.md`, and merging it runs
  `ky-apply.yml`. The badge stays `machine`; a translation marked `human`/`reviewed` is never overwritten.
- **Rationale**: Anything that writes to live text must be tied to a human action (ADR-014): the merge is that action.
- **Consequences**: The queue = published events with no `ky/` file on `main` and none waiting in an open PR. Closing a PR unmerged
  returns its events. Actions needs "Allow GitHub Actions to create and approve pull requests". CI does not run on PRs opened with
  `GITHUB_TOKEN`. All 100 events are done, so it runs by hand since 2026-12-21. A Kyrgyz reader (S13) is still needed.

---

## ADR-041: The spark: the home page shows knowledge travelling

**2026-12-22 · Accepted** (extends ADR-024; the look of ADR-029 changes, its single dark theme does not)

- **Decision**: The site is named after a spark, so the spark is what moves. A step in time sends it along the great circle
  from the last discovery to this one; it lands in a ring of embers. Places whose discovery has already happened glow amber and
  the rest wait as dim points, so walking forward lights up the world. Only the active place is crimson. The year counts its way
  there. Each era has its own hue (`--era-*`) that tints the sky, the year and the event page. "Start the journey" walks the timeline
  by itself, 7 seconds an event, until the reader touches anything.
- The home page has two shapes, `stacked` and `wide` (`lib/globe/layout.ts` = the `wide:` variant): the text stands beside or
  below the globe, never on the place it is about. The brown base became near-black, to belong to the home page.
- **Limits** (principle 6): no animation library. The canvases draw only while something is under way; everything that moves by
  itself animates transform and opacity in CSS. Scroll effects are CSS scroll timelines, absent where unsupported. Reduced motion
  removes all of it. No first-load animation, so the text is there at first paint.
- **Signals to go back**: a mobile Lighthouse performance score below the 83-92 measured in 2026-09, or beta readers calling the
  movement tiring.

## Template

```
## ADR-0NN: Title
**YYYY-MM-DD · Accepted | Superseded (see ADR-0MM)**
- **Context**:
- **Decision**:
- **Rationale**:
- **Consequences**:
```
