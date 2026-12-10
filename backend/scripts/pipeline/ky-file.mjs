#!/usr/bin/env node
/**
 * The reviewed form of a rewritten Kyrgyz text (ADR-040): backend/content/ky/<slug>.md.
 *
 *   node ky-file.mjs render <source.json> <ky.json>     # validate the model's output, write the .md
 *   node ky-file.mjs check <file.md>...                 # validate .md files as they stand
 *   node ky-file.mjs sql <file.md>...                   # SQL that writes them into event_translations
 *
 * Markdown, not JSON, because the user reads it in a pull request: GitHub renders the front matter as a
 * table and the body as the page would show it. Front matter values are JSON strings, one per line, so
 * a colon or a quote in a title can never break the parse.
 *
 * The checks are structural, not literary: a figure, a box or a formula that the English has and the
 * Kyrgyz lost would break the page, and a summary over 200 characters breaks the card. Whether the
 * Kyrgyz reads well is the human's call in the pull request.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, basename } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = join(fileURLToPath(import.meta.url), "..", "..", "..", "..");
const KY_DIR = join(repoRoot, "backend", "content", "ky");
const META = ["slug", "title", "summary", "why_it_matters", "if_you_were_there", "en_updated_at", "model"];
const SUMMARY_MAX = 200;

// ---- format -------------------------------------------------------------------------------------

export function format(doc) {
  const lines = ["---"];
  for (const k of META) if (doc[k] !== undefined) lines.push(`${k}: ${JSON.stringify(doc[k])}`);
  lines.push("---", "", doc.body.trim(), "");
  return lines.join("\n");
}

export function parse(text, name = "file") {
  const lines = text.split("\n");
  if (lines[0] !== "---") throw new Error(`${name}: must start with a --- front matter line`);
  const end = lines.indexOf("---", 1);
  if (end < 0) throw new Error(`${name}: front matter is not closed with ---`);
  const doc = {};
  for (const line of lines.slice(1, end)) {
    const m = /^([a-z_]+): (.*)$/.exec(line);
    if (!m || !META.includes(m[1])) throw new Error(`${name}: unexpected front matter line: ${line}`);
    try {
      doc[m[1]] = JSON.parse(m[2]);
    } catch {
      throw new Error(`${name}: the value of ${m[1]} is not a JSON string`);
    }
  }
  doc.body = lines.slice(end + 1).join("\n").trim();
  return doc;
}

// ---- checks -------------------------------------------------------------------------------------

const figures = (md) =>
  [...(md ?? "").matchAll(/!\[([^\]]*)\]\((\S+)(?:\s+"([^"]*)")?\)/g)].map((m) => ({ alt: m[1], key: `${m[2]} "${m[3] ?? ""}"` }));
const boxes = (md) => [...(md ?? "").matchAll(/^>\s*\[!([A-Z]+)\]/gm)].map((m) => m[1]);
const dollars = (md) => ((md ?? "").match(/\$/g) ?? []).length;
const headings = (md) => ((md ?? "").match(/^#{1,6} /gm) ?? []).length;
const cyrillic = (s) => /[Ѐ-ӿ]/.test(s ?? "");
const sameList = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());

/** Returns { errors, warnings }. `en` is the English source fields, when known. */
export function validate(doc, en) {
  const errors = [];
  const warnings = [];
  for (const f of ["slug", "title", "summary", "body"]) {
    if (typeof doc[f] !== "string" || !doc[f].trim()) errors.push(`${f} is empty`);
  }
  if (errors.length) return { errors, warnings };

  if (/\n/.test(doc.title) || /\n/.test(doc.summary)) errors.push("title and summary are one line each");
  const len = [...doc.summary].length;
  if (len > SUMMARY_MAX) errors.push(`summary is ${len} characters, the limit is ${SUMMARY_MAX}`);
  for (const f of ["title", "summary", "body"]) if (!cyrillic(doc[f])) errors.push(`${f} has no Cyrillic text`);
  // ң ө ү appear in almost every Kyrgyz paragraph and in no Russian one: their absence from a long body
  // means the model slid into Russian.
  if (doc.body.length > 400 && !/[ңөүҢӨҮ]/.test(doc.body)) errors.push("body has no ң/ө/ү: it does not read as Kyrgyz");
  // Kazakh letters, and Turkish ones inside a Cyrillic word: both mean the model drifted language.
  for (const f of ["title", "summary", "body", "why_it_matters", "if_you_were_there"]) {
    const t = doc[f] ?? "";
    if (/[әіұғқһӘІҰҒҚҺ]/.test(t)) errors.push(`${f} contains a Kazakh letter (ә і ұ ғ қ һ)`);
    if (/[Ѐ-ӿ][ıışğçİŞĞÇ]|[ıışğçİŞĞÇ][Ѐ-ӿ]/.test(t)) errors.push(`${f} mixes Turkish letters into a Cyrillic word`);
  }

  if (en) {
    for (const f of ["why_it_matters", "if_you_were_there"]) {
      if (en[f] && !doc[f]?.trim()) errors.push(`${f} is missing (the English has it)`);
    }
    const ef = figures(en.body);
    const kf = figures(doc.body);
    if (!sameList(ef.map((x) => x.key), kf.map((x) => x.key))) {
      errors.push(`figures differ from the English (url and credit must be copied verbatim): en ${ef.length}, ky ${kf.length}`);
    }
    if (kf.some((x) => !x.alt.trim())) errors.push("a figure has an empty caption");
    if (JSON.stringify(boxes(en.body)) !== JSON.stringify(boxes(doc.body))) {
      errors.push(`boxes differ from the English: en [${boxes(en.body)}], ky [${boxes(doc.body)}]`);
    }
    // A warning only: "$60,000" in the English is money, and "60 000 доллар" is the right Kyrgyz for it.
    if (dollars(en.body) !== dollars(doc.body)) warnings.push("the number of $ differs from the English (maths or money?)");
    if (headings(en.body) !== headings(doc.body)) {
      warnings.push(`heading count differs: en ${headings(en.body)}, ky ${headings(doc.body)}`);
    }
  }
  return { errors, warnings };
}

// ---- sql ----------------------------------------------------------------------------------------

const lit = (v) => (v == null || v === "" ? "null" : `'${String(v).replace(/'/g, "''")}'`);

/**
 * Upsert the ky row. The update only touches a row still marked 'machine': a translation a Kyrgyz
 * reader has already marked 'human' or 'reviewed' is never overwritten by a model.
 */
export function toSql(doc) {
  return `insert into event_translations (event_id, locale, title, summary, body, why_it_matters, if_you_were_there, status)
select id, 'ky', ${lit(doc.title)}, ${lit(doc.summary)}, ${lit(doc.body)}, ${lit(doc.why_it_matters)}, ${lit(doc.if_you_were_there)}, 'machine'
from events where slug = ${lit(doc.slug)} and deleted_at is null
on conflict (event_id, locale) do update set
  title = excluded.title, summary = excluded.summary, body = excluded.body,
  why_it_matters = excluded.why_it_matters, if_you_were_there = excluded.if_you_were_there
where event_translations.status = 'machine';`;
}

// ---- cli ----------------------------------------------------------------------------------------

function report(name, { errors, warnings }) {
  for (const w of warnings) console.error(`${name}: warning: ${w}`);
  for (const e of errors) console.error(`${name}: ${e}`);
  return errors.length === 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === "render") {
    const [srcPath, kyPath] = args;
    const src = JSON.parse(readFileSync(srcPath, "utf8"));
    const out = JSON.parse(readFileSync(kyPath, "utf8"));
    const doc = {
      slug: src.slug,
      title: out.title?.trim(),
      summary: out.summary?.trim(),
      why_it_matters: out.why_it_matters?.trim() || undefined,
      if_you_were_there: out.if_you_were_there?.trim() || undefined,
      en_updated_at: src.en_updated_at ?? undefined,
      model: process.env.PIPELINE_MODEL || undefined,
      body: out.body ?? "",
    };
    if (!report(src.slug, validate(doc, src.en))) process.exit(1);
    mkdirSync(KY_DIR, { recursive: true });
    const path = join(KY_DIR, `${src.slug}.md`);
    writeFileSync(path, format(doc));
    console.log(path);
  } else if (cmd === "check" || cmd === "sql") {
    let ok = true;
    const sql = ["begin;"];
    for (const p of args) {
      const doc = parse(readFileSync(p, "utf8"), basename(p));
      if (doc.slug !== basename(p, ".md")) {
        console.error(`${basename(p)}: slug in front matter is ${doc.slug}`);
        ok = false;
      }
      ok = report(basename(p), validate(doc)) && ok;
      sql.push(toSql(doc));
    }
    if (!ok) process.exit(1);
    if (cmd === "sql") console.log([...sql, "commit;"].join("\n\n"));
  } else {
    console.error("usage: ky-file.mjs render <source.json> <ky.json> | check <md>... | sql <md>...");
    process.exit(2);
  }
}
