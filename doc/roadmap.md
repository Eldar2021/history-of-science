# Roadmap

Phases in order; the order is binding, the duration is not. The bottleneck is not code but deciding and approving content.

| Phase | Theme                         | What we have at the end                                                                        |
| ----- | ----------------------------- | ---------------------------------------------------------------------------------------------- |
| **Q** | Accuracy (now)                | Every concrete claim the pipeline writes is sourced; live events are audited; corrections are public. |
| **B** | Automation and language (rest) | Image upload; a Kyrgyz reader.                                                                |
| **C** | Discovery, SEO, beta          | Era/discipline pages, search, `about`, a domain, an English beta with 10 people (M2).          |
| **D** | Depth and launch              | People, chain view, Explore canvas, v1.0 (M3).                                                 |

## Now — broken on the site (UX audit, 2026-09-24)

These are bugs, not features; they are fixed without waiting for plan approval (CLAUDE.md), except where a migration is
needed.

- [ ] **"Around" disappears on linked events**: `LinkedList` formats the year as `"exact"` (`EventDetail.tsx`); "around 820 CE"
      shows as "820 CE" on the live site. It breaks principle 4. `get_event_detail` must return `precision` with the links →
      migration. The same goes for people's birth and death years.

## Phase Q — accuracy

**Why now**: an independent check of three live events found one concrete error per ~750 words (risks.md R2). Both the
pipeline's fact-checker step and the user's approval missed them. Trust is this site's only capital, and ~200 errors in 100
events would eat it. The errors are always of the same kind: an unsourced detail added to liven up the story (an age, a
tonnage, "within minutes", "was demolished", "there were none"). So the problem is not research but **embellishment while
writing**, and that can be prevented.

- [ ] **Q1 Claim ledger.** `prompts/run.md`: every concrete claim in the body (number, age, date, quotation, "first / none /
      never", duration) is written in `research_note` as a `claim → source URL` line. A detail without a source is cut or marked
      "as the story goes". A quotation stays in quotation marks only if it has a source. The loader checks that this section
      exists.
- [ ] **Q2 Independent verifier.** Verification runs in a separate `claude -p` call (`prompts/verify.md`): it does not see the
      writer's context, only the draft and the claim ledger. When writer and checker are the same mind they share the same
      blindness, and today's fact-checker step runs in the writer's session. The report goes into the draft as a
      `verification` field; the same correction is applied to all four languages.
- [ ] **Q3 Audit of the 100 live events.** The Q2 verifier on every event; findings in `backend/content/audit/<slug>.md`. To
      correct one: set the event to `review` in the admin → the pipeline fixes and loads the draft → the user republishes (the
      loader cannot touch published events, which is right). We already have the first seven errors: Ulugh Beg, Haber-Bosch,
      Rutherford.
- [ ] **Q4 Approval screen `/admin/review`** (brought forward from Phase B). The event, with the claim ledger and the verifier's
      "look at this" list beside it and clickable sources; Publish / Send back. The user is not a scientist; for their approval
      to mean something, the screen has to say what to look at.
- [ ] **Q5 Corrections page.** Every error corrected after publication is listed publicly (`/corrections`, four languages).
      Principle 4; it also rewards readers for reporting errors.
- [ ] **Q6 Kyrgyz.** All 100 texts have been rewritten (ADR-040). What remains: 21 `check` terms and a Kyrgyz reader (S13,
      brought forward). The audit also found spelling mistakes in the old Kyrgyz bodies ("Тихо Браненин"). No translation is
      `reviewed`.

**Measure**: audit 5 events written after Q1+Q2 independently, as in Q3. Target: fewer than one concrete error per 2,000 words.
As the list is finished, this can only run if the list is extended (`extension-queue.json`).

## Phase B — what is left

- [ ] Image upload: Storage, required attribution/licence/source. (The pipeline uses Commons addresses directly.)
- [ ] The video path has never been tried: 0 videos in 37 events. It opens when the pipeline finds a documentary it can verify
      through oEmbed.

## Phase C — reading, discovery, SEO, beta

The primary reader scrolls on a phone for 20 minutes in the evening. Today they have nowhere to go after finishing an event,
and they read 1,000-2,700 words at 15 px. The first half of Phase C solves this.

- [ ] **Let the end of an event lead somewhere**: previous/next in time and "continue the chain" under every event. On
      2026-09-24, 12 of 37 events had an empty "Builds on" list and 4 had no links at all.
- [ ] **Reading comfort**: body 17 px / line height ~1.7, lines of ~65ch, reading time under the summary, `hyphens: auto` (`lang`
      is already right). The dark-theme decision (ADR-029) does not change; ask about fatigue in the beta.
- [ ] **Explain the machine-translation badge**: link it to a short explanation and to the English original; add "drafts are
      written by AI and approved by a human" to the honesty text. The English page never says so today; principle 4 requires it.
- [ ] `/era/{slug}`, `/discipline/{slug}`; make `/about` a real page (today it is a popup without a URL, so it can be neither
      linked nor indexed). Add them to the sitemap.
- [ ] Article JSON-LD (date, image credit); `og:image:alt` should be the event title (not "Uchkun").
- [ ] Every page preloads 8 font files; load only the alphabet of its language.
- [ ] Search (out of Parked: even with 37 events, scrolling was the only way to find one from the globe). The
      `event_translations.search` tsvector is ready.
- [ ] `about` page in 4 languages (why, source policy, corrections, contact). Analytics/Sentry (S15).
- [ ] **Performance pass.** Live mobile Lighthouse on 2026-09-05, 6 measurements: perf **83-92, average 88**; LCP 3.2-4.0 s, mostly
      render delay. Accessibility/best practices/SEO **100/100/100**. That was with 2 events and no images; repeat it on event
      pages (Einstein, Newton) now that images are resized. A single measurement swung by 9 points, so take at least 5.
      `cacheComponents` is evaluated here (ADR-021).
- [ ] Domain (S14).

**M2**: closed English beta with 10 people, 1 week, feedback form. The 3 biggest problems → the start of Phase D.

## Phase D — people, chain, canvas

- [ ] The beta's 3 biggest problems.
- [ ] `/chain/{slug}`: a chain running backwards, 6 levels (`get_chain` is ready). On 2026-09-24 there were 48 `builds_on` links, so
      the chain made sense for the first time. Check 5 showcase chains by hand (smartphone, mRNA vaccine, GPS, penicillin, JWST).
- [ ] `/person/{slug}`: 200+ person records in 37 events, the data is ready; editing `people` in the admin.
- [ ] `profiles` self-update policy; `editor` accounts + a short guide (S13).
- [ ] `/explore`: SVG + d3-zoom, shared `xScale`, Z0-Z2 semantic zoom, discipline lanes, visibility by `importance`. Desktop first;
      Z0 on mobile.
- [ ] Final Lighthouse pass (perf 90+, a11y 95+, SEO 95+). `v1.0.0`, `CHANGELOG.md`.
- [ ] Launch: Show HN, Reddit (r/HistoryOfScience, r/InternetIsBeautiful), Kyrgyz/Turkish Telegram channels, and write directly to a
      teacher.

**M3 = v1.0**: 200+ events, 150+ of them in four languages **and audited**; era, discipline and person pages; a meaningful chain on at
least 20 events; the canvas on desktop with Z0-Z2; Lighthouse 90/95/95; a real domain.

## Operations debt

- [ ] **Restore the backup** (R10): into an empty project, `roles → schema → data`. Never tried.
- [ ] Actions Node 20 warning: `checkout`, `setup-node`, `upload-artifact` v4 → current versions.
- [ ] Write the expiry date of `CLAUDE_CODE_OAUTH_TOKEN` in `architecture.md`; when it expires, pipeline runs fail (R9).

## Scope-cutting rule

If time runs short, cut in this order: 1. Canvas Z3 + person bars. 2. Person pages. 3. The whole canvas (launch without it, add it
later as v1.1). **Never cut**: automatic publishing from the admin, the content pipeline, the 4-language infrastructure, the chain view,
the honesty band, content accuracy (Phase Q).

## Afterwards

Launch in four languages · Flutter (offline, "today in the history of science") · "If you were there" scenarios · 500 events · a Go
backend when needed (ADR-002).
