# Content strategy

The technology is finished in three months; the content goes on for the life of the project. This document is the
system for producing content sustainably and accurately. The production list is `backend/content/top100.json`; the next
event is worked out from the database (see the end).

## Eras

The timeline is divided into 8 eras. The boundaries are debatable; they were chosen for the narrative, and the era page
says so openly.

| #   | Slug            | Range             | Name                                      | Theme                                                                              |
| --- | --------------- | ----------------- | ----------------------------------------- | ---------------------------------------------------------------------------------- |
| 1   | `ancient`       | 600 BCE – 500 CE  | The Ancient World                         | Nature instead of gods: for the first time, someone asked "why?"                   |
| 2   | `golden-age`    | 500 – 1400        | The Islamic Golden Age and the Middle Ages | From Baghdad to Samarkand: knowledge was preserved, multiplied and measured       |
| 3   | `revolution`    | 1400 – 1700       | Renaissance and the Scientific Revolution | The Earth left the center; experiment defeated the book                            |
| 4   | `enlightenment` | 1700 – 1800       | The Enlightenment                         | Classification, measurement, electricity: nature began to be read like a machine   |
| 5   | `industrial`    | 1800 – 1900       | The Nineteenth Century                    | Energy, evolution, germs, electromagnetism: the foundations of the modern world    |
| 6   | `modern`        | 1900 – 1945       | The Age of Modern Physics                 | The atom was split, spacetime was bent, certainty ended                            |
| 7   | `information`   | 1945 – 2000       | The Information Age                       | Transistor, DNA, space, the internet: science became everyday life                 |
| 8   | `today`         | 2000 – today      | Today                                     | Genome, Higgs, gravitational waves, AI: the story continues                        |

## Disciplines

Every event belongs to at least one discipline. **Do not open more than 8**: the filter chips would not fit on a phone
and the colours could not be told apart.

`mathematics` (purple) · `physics` (blue) · `astronomy` (navy) · `chemistry` (orange) · `biology` (green) ·
`medicine` (coral) · `earth` (earth tone; climate and ecology go here) · `technology` (steel grey)

## Event template

The fields match the admin form one to one. The pipeline produces exactly this shape (ADR-036).

```
Year: 1687         Precision: exact      Importance: 5
Title: Newton publishes the "Principia"
Summary (1-2 sentences, at most 200 characters): One law explained both the falling apple and the turning Moon.
  For the first time, sky and earth shared one physics.

Body (Markdown, free length; see "Length" below):
  - Scene: what was the world like that year, who was stuck on this question, and why?
  - What happened: in plain words. One analogy, and where the analogy breaks.
  - Difficulty: why did it take so long? What was needed?
  - Afterwards: what door did it open?

Why it matters (2-3 sentences): The universe became a machine that could be understood. Physics was built on it for
  250 years.
If you were there (1-2 sentences): Nobody knew why the planets went round.

Disciplines: physics, astronomy, mathematics
People: Isaac Newton, Edmond Halley
Builds on (builds_on): Kepler's laws (1609), Galileo's inertia (1632), Descartes' geometry (1637)
Made possible (enables): the discovery of Neptune (1846), Apollo 11 (1969)
Sources: at least 2 (one encyclopedia: Britannica / Stanford Encyclopedia / Wikipedia; one book)
Cover image: cover of the first edition of the Principia, Wikimedia Commons, public domain
```

### Tools of the body (ADR-033)

The body is full Markdown. These are not decoration; when the subject calls for them they are **expected**:

| Tool             | Syntax                                              | When                                          |
| ---------------- | --------------------------------------------------- | --------------------------------------------- |
| Credited image   | `![alt](url "Author · Licence · https://source")`    | Manuscript, first edition, instrument, portrait, diagram |
| Video            | A YouTube address alone on a line                    | When a genuinely good documentary/lecture exists |
| Box              | `> [!NOTE]` `> [!TIP]` `> [!IMPORTANT]` `> [!WARNING]` `> [!CAUTION]` `> [!THEORY]` | Side notes; "this theory means that". **The keyword is English**, the contents are in the target language |
| Formula          | `$...$`                                              | **Exception.** When words are not enough, with an explanation |
| Table, list      | GFM                                                  | Comparison, measurement, chronology            |

**Licences are never guessed.** An image's licence is read from the Wikimedia Commons API; a model saying "public
domain" is not accepted. A licence is a legal claim. An image without credit does not go into the body.

## Voice

- **To whom**: as if telling a curious 16-year-old. Without talking down, without formulas.
- **Tone**: wonder + honesty. Do not say "incredible"; show the incredible thing.
- **No formulas.** Not even E=mc²; say "mass and energy are two faces of the same thing". The body can set formulas with
  `$...$` (ADR-033) but that is the exception: the story runs without them, and a formula comes only where words are not
  enough, together with its explanation.
- **No abbreviations.** Do not use an abbreviation the reader has to decode. The site does the same: an approximate year
  says "around", not "c." (ADR-004).
- **One analogy** in every event; say in one sentence where it breaks.
- **Avoid the hero story.** Not "Newton discovered" but "Newton, with Kepler's 80-year-old data and Hooke's
  question...".
- **State uncertainty.** "The prediction of the 585 BCE eclipse is probably a legend, but the story shows how Thales
  approached the world."
- **Make women and the non-Western world visible.** Hypatia, Emmy Noether, Lise Meitner, Rosalind Franklin, Jocelyn Bell
  Burnell, Tu Youyou; al-Khwarizmi, Ibn al-Haytham, al-Biruni, Ulugh Beg, Zhang Heng, Brahmagupta.
- **Every event can be read on its own.** The reader may have come in at the middle.
- **Length**: the summary is at most **200 characters** (the timeline card and the OG image are built for it; it is a
  layout rule, not a matter of style). **The body has no ceiling.** But no padding: every paragraph brings a new fact,
  and one that repeats the previous paragraph in other words is deleted. Importance 5 goes deep, importance 3 stops
  early. The measure is not the word count but **the absence of filler**.

## Emphasis on Central Asia

What the site offers its Kyrgyz and Russian readers in particular is the scientific history of their own region. The
backbone events (al-Khwarizmi, al-Farabi, Ibn Sina, al-Biruni, Omar Khayyam, Ulugh Beg, Zhang Heng, Brahmagupta,
Aryabhata) are in the top 100 and none was cut. The same standard applies to every event: if there is a non-Western
contribution, the body mentions it.

## Accuracy process

1. **Two-source rule**: at least 2 independent sources per event, entered in the Sources section of the admin form.
   Order: Britannica, Stanford Encyclopedia of Philosophy, English Wikipedia, MacTutor, university pages, peer-reviewed
   history books. Britannica blocks automated fetching (403), so the pipeline meets its source threshold with the others
   and Britannica stays only as a link for a human to check.
2. **If the year is disputed**: mark it `circa` and say in the body "sources place it between 1609 and 1610".
3. **If priority is disputed**: write all of them; do not pick a hero.
4. **Claude drafts, the user verifies.** If in doubt, we do not publish.
5. **Error reports**: the mailto in the honesty band. Corrections are listed publicly (Phase Q5).
6. **No embellishment**: an age, tonnage, duration, quotation or "first / never" added to liven up the story is cut if it
   has no source. Every error found in the audit of published events was of this kind (`backend/content/audit/`).

## Images and licences

Only **public domain** or **CC BY / CC BY-SA**, from Wikimedia Commons. Every image needs author/source, licence and
Commons link (the form accepts nothing less, ADR-011). The cover image is entered in the admin form: a bucket path or a
full https address. The credit of an image inside the body is in its Markdown title (ADR-033). Old portraits, book covers
and drawings are mostly public domain; NASA/ESA images are usually free, but check. An event without an image is still
published: it gets a generated card in the colour of its discipline with the year in large type. No event waits for an
image.

## Production pace

The 100-event list was finished on 2026-11-28 and the nightly schedule was removed. The pipeline now runs only by hand
("Content pipeline" → Run workflow in Actions, `backend/scripts/pipeline/run.sh`, or `/com_pipeline` in a session): it
takes one event from the list, researches it, writes it in four languages and sets `status='review'`. The decision to
publish is the user's. The pipeline's instructions are in `backend/scripts/pipeline/prompts/run.md`: the rules of this
document are applied there, and the two change together. The pipeline stops by itself while ten events are waiting in
review (ADR-014).

---

## Events to write

The list is no longer in this document but in **`backend/content/top100.json`**: the pipeline reads it, and we do not keep
two copies. The next event is "the lowest `rank` in the list with no counterpart in the database yet"; there is no cursor
file, so two runs do not overwrite each other.

- **`rank`** = production order. **`importance`** = the event's weight on the timeline. They are not the same thing.
- The order follows importance, but each importance tier is spread over the eras: the first 9 events touch all 8 eras, so
  the site never looks half finished.
- `importance` is scored on a **global** scale. The old scores were relative to the era; ranking 135 candidates with them
  left no room for a single "3", and the ones cut were exactly Hypatia, al-Farabi, Omar Khayyam, Noether, Bell Burnell and
  Zhang Heng. Those six are in the list: they are the reason this site exists.
- When the list is finished the pipeline writes nothing and asks whether to extend it. The extension order is
  **`backend/content/extension-queue.json`** (the 35 candidates that did not make the top 100).
