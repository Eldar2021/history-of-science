#!/usr/bin/env node
/**
 * Which published events still need their Kyrgyz rewritten (ADR-040), and the source text for one.
 *
 *   node backend/scripts/pipeline/ky-queue.mjs next [N]          # up to N slugs (default 10), JSON
 *   node backend/scripts/pipeline/ky-queue.mjs status            # how far along, human-readable
 *   node backend/scripts/pipeline/ky-queue.mjs source <slug> [--from-draft]
 *                                                                # en/ru/tr/ky text for one event, JSON
 *
 * An event is done when backend/content/ky/<slug>.md exists on main. It is *pending* when that file
 * exists on a pipeline/ky-* branch whose pull request was not closed unmerged: the user has not read it
 * yet, and writing it again would only produce a second version to read. Closing a pull request without
 * merging hands its events back to the queue. Like next-event.mjs there is no cursor file: the position
 * is derived from git and the database every time, so a failed night costs nothing.
 *
 * `--from-draft` reads the text from backend/content/drafts/<slug>.json instead of the database. That is
 * for a run on a laptop, whose local database holds e2e fixtures rather than the real content.
 *
 * Exit codes for `next`: 0 = there is work, 3 = every published event is done, 4 = too much is pending.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { repoRoot, selectRows, supabaseCredentials } from "./env.mjs";

const KY_DIR = "backend/content/ky";
const PENDING_LIMIT = Number(process.env.KY_PENDING_LIMIT ?? 30);
const FIELDS = ["title", "summary", "body", "why_it_matters", "if_you_were_there"];

function git(...args) {
  return execFileSync("git", args, { cwd: repoRoot, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
}

function slugsIn(tree) {
  try {
    return git("ls-tree", "--name-only", `${tree}:${KY_DIR}`)
      .split("\n")
      .filter((f) => f.endsWith(".md"))
      .map((f) => f.slice(0, -3));
  } catch {
    return []; // the directory does not exist on that tree yet
  }
}

/** Slugs written on pipeline branches that are still waiting for the user. */
function pendingSlugs(done) {
  // The trailing * matters: for-each-ref treats a pattern without a glob as whole path components, so
  // "pipeline/ky-" would match no branch at all and every pending event would be written again.
  let branches = [];
  try {
    branches = git("for-each-ref", "--format=%(refname:short)", "refs/remotes/origin/pipeline/ky-*")
      .split("\n")
      .filter(Boolean);
  } catch {
    return [];
  }
  // A branch whose pull request was closed without merging is a rejection: its events go back.
  let closed = new Set();
  try {
    const prs = JSON.parse(
      execFileSync("gh", ["pr", "list", "--state", "closed", "--limit", "200", "--json", "headRefName,mergedAt"], {
        cwd: repoRoot,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }),
    );
    closed = new Set(prs.filter((p) => !p.mergedAt).map((p) => p.headRefName));
  } catch {
    // No gh, or no auth: count every branch as pending. Safe in the direction that matters: it never
    // writes an event twice, at worst it waits for a branch to be deleted.
  }
  const out = new Set();
  for (const b of branches) {
    if (closed.has(b.replace(/^origin\//, ""))) continue;
    for (const s of slugsIn(b)) if (!done.has(s)) out.add(s);
  }
  return [...out];
}

async function publishedEvents() {
  const rows = await selectRows(
    "events?select=slug,importance,year&status=eq.published&deleted_at=is.null&order=importance.desc,year.asc",
  );
  // The order of the original list is the editorial order; events outside it follow by importance.
  const top = JSON.parse(readFileSync(join(repoRoot, "backend/content/top100.json"), "utf8")).events;
  const rank = new Map(top.map((e) => [e.slug, e.rank]));
  return rows
    .map((r, i) => ({ ...r, order: rank.get(r.slug) ?? 1000 + i }))
    .sort((a, b) => a.order - b.order);
}

async function queue() {
  const onMain = new Set(
    existsSync(join(repoRoot, KY_DIR))
      ? readdirSync(join(repoRoot, KY_DIR)).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3))
      : [],
  );
  const pending = pendingSlugs(onMain);
  const skip = new Set([...onMain, ...pending]);
  const events = await publishedEvents();
  return { events, onMain, pending, todo: events.filter((e) => !skip.has(e.slug)) };
}

async function source(slug, fromDraft) {
  if (fromDraft) {
    const d = JSON.parse(readFileSync(join(repoRoot, "backend/content/drafts", `${slug}.json`), "utf8"));
    const pick = (t) => Object.fromEntries(FIELDS.map((f) => [f, t?.[f] ?? null]));
    return {
      slug,
      origin: "draft",
      en_updated_at: null,
      en: pick(d.translations.en),
      ru: pick(d.translations.ru),
      tr: pick(d.translations.tr),
      ky_current: pick(d.translations.ky),
    };
  }
  const [ev] = await selectRows(`events?slug=eq.${encodeURIComponent(slug)}&select=id,status`);
  if (!ev) throw new Error(`no event with slug ${slug}`);
  const rows = await selectRows(
    `event_translations?event_id=eq.${ev.id}&select=locale,updated_at,${FIELDS.join(",")}`,
  );
  const by = Object.fromEntries(rows.map((r) => [r.locale, r]));
  if (!by.en) throw new Error(`${slug} has no English text, which is the source for the rewrite`);
  const pick = (r) => (r ? Object.fromEntries(FIELDS.map((f) => [f, r[f]])) : null);
  return {
    slug,
    origin: "database",
    en_updated_at: by.en.updated_at,
    en: pick(by.en),
    ru: pick(by.ru),
    tr: pick(by.tr),
    ky_current: pick(by.ky),
  };
}

const [cmd, arg, flag] = process.argv.slice(2);

if (cmd === "source") {
  if (!arg) throw new Error("usage: ky-queue.mjs source <slug> [--from-draft]");
  console.log(JSON.stringify(await source(arg, flag === "--from-draft"), null, 2));
} else if (cmd === "status" || cmd === "next") {
  const { isLocal } = supabaseCredentials();
  if (isLocal) console.error("warning: target is the LOCAL database; its published rows are e2e fixtures.");
  const { events, onMain, pending, todo } = await queue();
  if (cmd === "status") {
    console.log(`published: ${events.length}`);
    console.log(`kyrgyz rewritten and merged: ${events.filter((e) => onMain.has(e.slug)).length}`);
    console.log(`waiting in pull requests: ${pending.length}`);
    console.log(`still to do: ${todo.length}`);
    process.exit(0);
  }
  if (todo.length === 0) {
    console.log(JSON.stringify({ done: true, message: `All ${events.length} published events have a rewritten Kyrgyz text or one waiting in a pull request.` }));
    process.exit(3);
  }
  if (pending.length >= PENDING_LIMIT) {
    console.log(JSON.stringify({
      queue_full: true,
      message: `${pending.length} rewritten events are waiting in open pull requests (limit ${PENDING_LIMIT}). ` +
        "Merge or close them first; writing more now only lengthens the reading list.",
    }));
    process.exit(4);
  }
  const n = Number(arg ?? 10);
  console.log(JSON.stringify({ slugs: todo.slice(0, n).map((e) => e.slug), remaining: todo.length, pending: pending.length }));
} else {
  console.error("usage: ky-queue.mjs next [N] | status | source <slug> [--from-draft]");
  process.exit(2);
}
