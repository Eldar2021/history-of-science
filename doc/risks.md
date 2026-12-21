# Risks, open questions, parked ideas

An answered question or a resolved risk leaves this file; the decision is in `decisions.md`, the implementation
in the code.

## Open questions

| #   | Question                                                  | When     | Note                                       |
| --- | --------------------------------------------------------- | -------- | ------------------------------------------ |
| S12 | Where do error reports go: e-mail, or "reports" in admin? | Phase C  | Suggestion: both; e-mail as the fallback   |
| S13 | Who reviews Kyrgyz and Russian, and when?                 | Phase Q  | Brought forward: every translation is `machine` |
| S14 | Which domain?                                             | Phase C  | uchkun.science / .kg / .org                |
| S15 | When do analytics and Sentry come, and which ones?        | Deferred | User, 2026-09-05: not for now              |

## Live risks

- **R2 A historical error gets published. It happened.** On 2026-09-24 three published events (Ulugh Beg,
  Haber-Bosch, Rutherford) were checked independently: **7 concrete errors** + 4 exaggerations in ~5,200 English
  words, about one per 750 words. Years, places, people and image credits were right; the errors were in details
  that liven up the story (a child's age, the "it was demolished" legend, production tonnage, "there were no
  detectors at all"). Both the pipeline's own fact-checker step and the human approval missed them, and each error
  is copied into all four languages. Plan: Phase Q.
- **R3 Kyrgyz translation quality. It happened.** On 2026-12-10 the user could not read the Kyrgyz: the texts had
  been carried over from English sentence by sentence. All 100 were rewritten (ADR-040, 2026-12-20). Claude's
  Kyrgyz is still limited, so a Kyrgyz reader (S13) is still needed.
- **R9 The pipeline's quota and token.** The money risk ended with ADR-039 (subscription, not the metered API). Two
  things remain: runs eat into the Max quota (the Kyrgyz pipeline uses 10 Opus sessions per run; if the quota is
  too small, lower `KY_BATCH_SIZE`), and when `CLAUDE_CODE_OAUTH_TOKEN` expires a run fails with an
  "authentication" error. Renew it with `claude setup-token`; nothing else breaks.
- **R10 Losing the database.** The free tier has no PITR. The nightly backup is set up; on 2026-09-05 it was run by
  hand and its artifact downloaded. **Remaining risk: a restore has never been tried.** An untested backup is not a
  backup; at the first opportunity load it into an empty project in the order `roles → schema → data`.
- **R5 Scope creep.** New idea → Parked; reviewed once a month. No big feature besides the canvas.

## Parked

- Section anchors / a table of contents in long bodies. On 2026-09-06, 1,131 words were read on a phone and it was
  not needed; look again if bodies pass 2,000 words.
- A one-sentence narrative note on time-gap markers ("Optics waited for good glass and the printing press"); needs a
  `gaps` table.
- Discipline filter and minimap above the strip (from the old `/timeline`).
- Interactive "if you were there" scenarios · "Rewind" mode · Narration · Teacher presentation mode.
- Reader-suggested events + editor approval · Quiz · Flutter, offline, daily notification.
- Moving to a Go backend (ADR-002).
