#!/usr/bin/env bash
# Rewrite the Kyrgyz text of published events, one fresh Claude session per event (ADR-040).
#
#   backend/scripts/pipeline/ky-run.sh                         # the next KY_BATCH_SIZE events (default 10)
#   backend/scripts/pipeline/ky-run.sh --check                 # say which, no model call
#   backend/scripts/pipeline/ky-run.sh newton-principia ...    # exactly these slugs
#   backend/scripts/pipeline/ky-run.sh --from-draft <slug>     # source text from drafts/, for a laptop
#
# Output: backend/content/ky/<slug>.md for every event that passed the checks, and a report (Markdown)
# at $KY_REPORT_FILE. Nothing here writes to a database: the text reaches the site only after the user
# merges the pull request the workflow opens (ky-rewrite.yml → ky-apply.yml).
#
# One session per event, not one for the batch: ten long texts in one context would make the last ones
# worse than the first, and a single stalled session would cost the whole night (the 2026-09-18 lesson).
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
cd "$ROOT"

if [ -f "$ROOT/backend/.env.pipeline" ]; then
  set -a
  # shellcheck disable=SC1091
  . "$ROOT/backend/.env.pipeline"
  set +a
fi
# The subscription pays, not a metered key (ADR-039).
unset ANTHROPIC_API_KEY

if [ "${CONTENT_PIPELINE_ENABLED:-1}" = "0" ] || [ "${CONTENT_PIPELINE_ENABLED:-1}" = "false" ]; then
  echo "CONTENT_PIPELINE_ENABLED is off; nothing to do."
  exit 0
fi

CHECK=0
FROM_DRAFT=()
SLUGS=()
for a in "$@"; do
  case "$a" in
    --check) CHECK=1 ;;
    --from-draft) FROM_DRAFT=(--from-draft) ;;
    *) SLUGS+=("$a") ;;
  esac
done

REPORT="${KY_REPORT_FILE:-$(mktemp -t ky-report).md}"
: > "$REPORT"
QUEUE_NOTE=""

if [ "${#SLUGS[@]}" = 0 ]; then
  set +e
  NEXT="$(node backend/scripts/pipeline/ky-queue.mjs next "${KY_BATCH_SIZE:-10}")"
  STATE=$?
  set -e
  case "$STATE" in
    0) : ;;
    3|4)
      MSG="$(node -e 'console.log(JSON.parse(process.argv[1]).message)' "$NEXT")"
      echo "$MSG" | tee "$REPORT"
      exit 0 ;;
    *) echo "could not read the queue; see the error above" >&2; exit 1 ;;
  esac
  # shellcheck disable=SC2207
  SLUGS=($(node -e 'console.log(JSON.parse(process.argv[1]).slugs.join(" "))' "$NEXT"))
  QUEUE_NOTE="$(node -e 'const j=JSON.parse(process.argv[1]); console.log(`Before this batch the queue held ${j.remaining} events; ${j.pending} are waiting in other PRs.`)' "$NEXT")"
fi

echo "events: ${SLUGS[*]}"
if [ "$CHECK" = 1 ]; then exit 0; fi

MODEL_ARGS=()
if [ -n "${PIPELINE_MODEL:-}" ]; then MODEL_ARGS=(--model "$PIPELINE_MODEL"); fi
# A stalled session must not eat the night. GNU timeout exists in CI; a Mac without coreutils skips it.
TIMEOUT=()
if command -v timeout >/dev/null 2>&1; then TIMEOUT=(timeout "${KY_EVENT_TIMEOUT:-1800}"); fi

WORK="$(mktemp -d)"
DONE=()
FAILED=()

for SLUG in "${SLUGS[@]}"; do
  echo "=== $SLUG" >&2
  SRC="$WORK/$SLUG.source.json"
  OUT="$WORK/$SLUG.ky.json"
  if ! node backend/scripts/pipeline/ky-queue.mjs source "$SLUG" ${FROM_DRAFT[@]+"${FROM_DRAFT[@]}"} > "$SRC"; then
    FAILED+=("$SLUG (source could not be read)")
    continue
  fi

  set +e
  RESULT="$({
    printf 'Slug: %s\nSource file: %s\nOutput file: %s\n\n' "$SLUG" "$SRC" "$OUT"
    cat backend/scripts/pipeline/prompts/ky.md
  } | ${TIMEOUT[@]+"${TIMEOUT[@]}"} claude -p \
      --permission-mode bypassPermissions \
      --disallowedTools WebSearch WebFetch \
      --output-format json \
      ${MODEL_ARGS[@]+"${MODEL_ARGS[@]}"})"
  RUN_STATE=$?
  set -e

  NOTE="$(printf '%s' "$RESULT" | node -e 'try { process.stdout.write(JSON.parse(require("fs").readFileSync(0,"utf8")).result ?? "") } catch { }')"

  # The model's word is not the check: render again here, from its JSON, and trust only that.
  if [ "$RUN_STATE" = 0 ] && [ -f "$OUT" ] && node backend/scripts/pipeline/ky-file.mjs render "$SRC" "$OUT" >/dev/null; then
    DONE+=("$SLUG")
    printf '### %s\n\n%s\n\n' "$SLUG" "${NOTE:-(no report)}" >> "$REPORT"
  else
    FAILED+=("$SLUG (claude exit $RUN_STATE)")
    echo "$NOTE" >&2
  fi
done

{
  printf '\n---\n\n**Written:** %s / %s' "${#DONE[@]}" "${#SLUGS[@]}"
  if [ "${#FAILED[@]}" -gt 0 ]; then printf ' · **Not written:** %s (the next run tries again)' "${FAILED[*]}"; fi
  printf '\n\n%s\n' "$QUEUE_NOTE"
} >> "$REPORT"

cat "$REPORT"
echo "report: $REPORT" >&2
rm -rf "$WORK"

[ "${#DONE[@]}" -gt 0 ]
