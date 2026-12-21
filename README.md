# Uchkun (Учкун) — A Timeline of the History of Science

A site that tells curious people who are not scientists how humanity got from Thales to artificial
intelligence, step by step, **as if they had fallen into a timeline**, in four languages (en, ru, ky, tr).

Live: https://history-of-science.vercel.app · Current state: [doc/STATUS.md](doc/STATUS.md)

## Why

> "If I travelled back to those centuries with what I know today, I could not do a thing. I could not
> come up with electricity, or medicine, or a single machine. We use everything as if we understood it,
> but really we understand none of it."

That thought is the soul of the project. The site is not an encyclopedia but a journey of wonder. The aim
is not to pile up information; it is to make the reader ask "how on earth did this come about?" at every
step.

What exists today sits at two extremes. Wikipedia is accurate but dry and disconnected; popular books are
gripping but cannot be browsed, do not exist in four languages, and do not exist in Kyrgyz at all. The gap
in between: a light, multilingual source you can move through in time, where each story leads to the next.

## Who it is for

The primary audience is the **curious adult**: 25-45, not a scientist, uses technology without knowing how
it works. They scroll on their phone for 20 minutes in the evening, sink into one event and follow the
chain. If we design for them, students and teachers benefit too; the reverse is not true.

Secondary: secondary-school students (Bishkek, Istanbul, Almaty), science and history teachers, and readers
of Kyrgyz and Russian: Central Asians reading about al-Khwarizmi, al-Biruni and Ulugh Beg in their own
language.

## Product principles

Every decision is tested against these six. When they conflict with it, the principle wins.

1. **Story first, encyclopedia second.** Less "what happened", more "why it mattered" and "what it built on".
2. **No discovery stands alone.** Links between events are first-class data, not decoration.
3. **The "if you were there" feeling.** Every event has a small box recalling what people of the day did not
   know.
4. **Honest history.** Dates are approximate, priority is disputed, and "who discovered it" usually has more
   than one answer. We do not hide uncertainty. Every page carries the honesty band: the person who made this
   site is not a historian or a scientist, so please report any mistake you find. That is a source of trust,
   not a weakness.
5. **Four languages are equal citizens.** Kyrgyz will not be second class. An event missing from a language
   is shown as missing, not hidden. All four languages of an event are written in one go; English is the
   source language, not the one published first.
6. **Light and fast.** It has to flow on a weak phone and a slow connection. Decorative animation never comes
   before content.

## What we do not do

Not a Wikipedia clone (one event, one story; not an encyclopedia entry). Not a textbook (no formulas, proofs
or exams). Not a social network (no comments, accounts or forum). Not "everything": being selective is a
feature.

## Three things that set it apart

- **Globe + timeline strip** (live): knowledge migrating from Alexandria to Baghdad to Samarkand to London,
  on the same screen as the timeline.
- **The "how did we get here?" chain** (Phase D): the chain of dependencies running back from an event.
  Smartphone → microprocessor → transistor → quantum mechanics → Maxwell → Faraday → Volta.
- **The honesty band** (live): principle 4, on every page.

## What success looks like

200+ published events, 150+ of them in all four languages, 300+ links, Lighthouse mobile 90+, 100 real users.
After one year: a teacher has used it in class, and a student says "I chose to study physics because of this
site".

## Name

**Uchkun / Учкун** is Kyrgyz for "spark". The Latin and Cyrillic spellings are used together. There is no
domain yet (candidates: uchkun.science / .kg / .org, Phase C).

## Layout and running it

`doc/` working memory · `web/` the Next.js site and `/admin` · `backend/` Supabase migrations, seed and
scripts · `.github/` CI on every pull request and a nightly database backup · `mobile/` Flutter (later, not
started). The working rules are in [CLAUDE.md](CLAUDE.md).

```bash
colima start                      # Docker
cd backend && supabase start      # local Postgres + Auth
cd web && npm install && npm run dev   # site + admin
```

The first run also needs `web/.env.local`: see [backend/README.md](backend/README.md).
`cd web && npm run check` runs typecheck, lint and unit tests; `npm run e2e` runs Playwright.
Details: [doc/architecture.md](doc/architecture.md).

Design reference: https://eyes.nasa.gov/apps/solar-system/#/earth
