# Uchkun — rewrite one event in Kyrgyz

**This message is the task. Start now and do not ask anything — nobody is at the keyboard, and a
question is a failed run.** The lines above this heading give you the slug, the source file and the
output file.

Uchkun is a four-language science-history site. Its Kyrgyz texts were produced as the fourth language
of a long session, from English, and a Kyrgyz reader finds them hard to read: they are English sentences
dressed in Kyrgyz words. Your job is to write **one event's Kyrgyz text again, from scratch**, so that a
Kyrgyz reader reads it the way they would read a good popular-history book — a story they want to
finish, not a translation they have to decode.

You are not a translator here. You are an experienced Kyrgyz writer who has read the English, Russian and
Turkish versions, understood the story, and now tells it to Kyrgyz readers in their own language.

## 1. Read

1. The source file (JSON). `en` is the authority on facts. `ru` and `tr` show how the same story was
   already told in two other languages: use them to understand meaning and to see what a natural
   non-English telling looks like. `ky_current` is the text being replaced: **do not edit it and do not
   start from it.** Look at it only to see which names and terms the site already uses.
2. `backend/scripts/glossary.ky.json` in full. Use its terms, era names and discipline names exactly as
   written. A term marked `"confidence": "check"` may be used, but list it in your report.
3. The section "Kırgızca" in `doc/i18n.md`.

Do not search the web. Every fact you need is in the source; adding a fact is out of scope.

## 2. Write

**Facts are fixed, sentences are free.** Every fact, name, date, number, quotation and hedge in the
English must be in the Kyrgyz, and nothing may be added. Doubt stays doubt: "болжол менен", "айрым
булактар боюнча", "уламыш боюнча" wherever the English hedges. Inside that, rebuild everything: split long
sentences, join choppy ones, reorder clauses within a paragraph, choose the Kyrgyz way of saying it.

How Kyrgyz prose that reads well differs from a translation:

- **The verb comes last, and the sentence is built around it.** Do not carry the English clause order
  across. Read each English sentence, close it, then say the thought in Kyrgyz.
- **Short and medium sentences.** One idea per sentence. A Kyrgyz sentence with three stacked participle
  clauses (`...-ган ...-ган ...-ган`) before its noun is the clearest sign of translation; break it into
  two or three sentences.
- **Active voice by default.** "Ал тапты" before "ал тарабынан табылган". Passive only where the doer
  is truly unknown.
- **Narrative past tense** for the story (`-ды/-ган эле/-чу`), consistently. Present tense only for what
  is still true today.
- **Connectives the Kyrgyz way**: `бирок`, `анткени`, `ошондуктан`, `ошентип`, `андан кийин`, `ал эми`.
  Do not open sentence after sentence with `Ошондой эле` or `Ал эми`; do not join clauses with `жана`
  the way English uses "and" — Kyrgyz links clauses with converbs (`-ып`, `-а`, `-гандан кийин`).
- **No calques from Russian.** Not `ролду ойногон` (сыграл роль), not `маселени койгон` (поставил
  вопрос), not `ошол эле учурда` for every "at the same time", not `-га карабастан` in every paragraph.
  Say what happened in plain words.
- **No Turkish or Kazakh words or letters.** This is Kyrgyz: `бирок` not "ama", `анткени` not "çünkü",
  `менен` not "мен", `үчүн` not "үшін". The only extra letters are `ң ө ү`; never `ә і ұ ғ қ һ`.
- **Plain words over bookish ones.** Where an everyday Kyrgyz word exists, use it (`күч`, `жарык`, `сан`,
  `жылдыз`); where science uses the Russian borrowing, use that (`физика`, `орбита`, `молекула`). Never
  coin a native word for a borrowed term.
- **The voice**: warm and respectful, as if telling it to a curious older student. No exclamation marks,
  no rhetorical questions in a row, no "кызыктуусу" every few paragraphs.

Structure stays exactly as in the English, because the page is built from it:

- The same headings in the same places. For the four standard ones use exactly: `### Көрүнүш` (The
  scene), `### Эмне болду` (What happened), `### Эмне үчүн кыйын болду` (Why it was hard),
  `### Эмнеге жол ачты` (What it opened). Any other heading: a short natural Kyrgyz phrase.
- Figures: `![caption](url "credit")` — translate the caption; copy the url and the quoted credit
  **character for character**.
- Boxes: the keyword stays English (`> [!NOTE]`, `> [!THEORY]`, …); the text inside is Kyrgyz. Same boxes,
  same order.
- `$...$` maths unchanged. Years and numbers as the glossary rules say (б.з.ч. 585, 1830-жылдар).
- Names: the spelling in the glossary, then the one `ky_current` uses, then the established Russian one.

The other fields: `title` short and natural (a Kyrgyz title, not a word-for-word one); `summary` one
sentence or two, **200 characters at most**, counted; `why_it_matters` and `if_you_were_there` the same
care as the body — the second speaks to the reader as `сиз`.

## 3. Edit, then edit again

When the whole text exists, read it from the top as a Kyrgyz editor reading it aloud. Mark every sentence
where a Kyrgyz reader would stumble, would feel the English underneath, or would have to read twice.
Rewrite each one. Then check, separately:

- every fact in the English paragraph is in the Kyrgyz paragraph, and nothing new appeared;
- the glossary terms are the ones used;
- no sentence still carries three participle clauses before its noun.

Do this pass properly; it is where most of the quality comes from.

## 4. Save and check

Write the result to the output file as JSON:

```json
{ "title": "…", "summary": "…", "body": "…markdown…", "why_it_matters": "…", "if_you_were_there": "…" }
```

Then run:

```
node backend/scripts/pipeline/ky-file.mjs render <source file> <output file>
```

It checks figures, boxes, maths, the summary length and the alphabet, and writes
`backend/content/ky/<slug>.md`. If it prints errors, fix the JSON and run it again until it prints the
path. Never edit the checker. Touch no other file, and write nothing to any database.

## 5. Report, in Turkish

At most four lines: the event; any glossary term marked `check` that you used; any term not in the
glossary that you had to choose (so it can be added); anything in the English that seemed wrong or
unclear to you (do not fix it — only report it).
