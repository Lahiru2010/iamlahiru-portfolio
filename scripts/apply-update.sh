#!/usr/bin/env bash
# Apply a numbered update zip from Claude to this project, then commit and tag it.
#
#   ./scripts/apply-update.sh 3            → finds iamlahiru-update-3.zip and applies it
#   ./scripts/apply-update.sh 3 --no-build → skip the build check
#   ./scripts/apply-update.sh path/to.zip  → apply a zip at a given path
#
# Looks for the zip in:  ~/Downloads/Hadamithuru updates/,  ~/Downloads/
# (also accepts a folder Safari already unzipped, e.g. "iamlahiru-update-3/").
#
# Inside a zip:
#   UPDATE.txt   first line = title, rest = notes (not copied into the project)
#   DELETE.txt   optional, one project path per line to remove
#   everything else is copied into the project at the same path
#
# It does NOT push. After it finishes:  git push && git push --tags
# (git push sends main to both main and new-design: Vercel puts new-design live.)

set -euo pipefail

# Run from a temporary copy, so an update that replaces this script cannot break the run.
if [ -z "${APPLY_UPDATE_COPY:-}" ]; then
  _copy="$(mktemp)"
  cp "${BASH_SOURCE[0]}" "$_copy"
  APPLY_UPDATE_COPY="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)" exec bash "$_copy" "$@"
fi

red()   { printf '\033[31m%s\033[0m\n' "$*"; }
green() { printf '\033[32m%s\033[0m\n' "$*"; }
step()  { printf '\n\033[36m▸ %s\033[0m\n' "$*"; }

ROOT="$(cd "$APPLY_UPDATE_COPY/.." && pwd)"
cd "$ROOT"

ARG="${1:-}"
BUILD=1
[ "${2:-}" = "--no-build" ] && BUILD=0
if [ -z "$ARG" ]; then
  red "Usage: ./scripts/apply-update.sh <number> [--no-build]"
  exit 1
fi

# ---- find the update ------------------------------------------------------
SRC=""
N=""
if [ -e "$ARG" ]; then
  SRC="$ARG"
  N="$(basename "$ARG" | grep -oE '[0-9]+' | tail -1 || true)"
else
  N="$ARG"
  for dir in "$HOME/Downloads/Hadamithuru updates" "$HOME/Downloads"; do
    for name in "iamlahiru-update-$N.zip" "iamlahiru-update-$N" "iamlahiru update $N.zip" "Iamlahiru update $N.zip"; do
      if [ -e "$dir/$name" ]; then SRC="$dir/$name"; break 2; fi
    done
  done
fi
if [ -z "$SRC" ]; then
  red "✗ Could not find iamlahiru-update-$ARG.zip in ~/Downloads/Hadamithuru updates/ or ~/Downloads/"
  exit 1
fi
[ -z "$N" ] && N="x"
TAG="update-$N"
echo "• Update $N  ←  $SRC"

if git rev-parse -q --verify "refs/tags/$TAG" >/dev/null; then
  red "✗ Update $N is already applied (tag $TAG exists)."
  exit 1
fi

# ---- git state -------------------------------------------------------------
BRANCH="$(git rev-parse --abbrev-ref HEAD)"
if [ "$BRANCH" != "main" ]; then
  red "✗ You are on '$BRANCH'. Run: git checkout main"
  exit 1
fi
DIRTY="$(git status --porcelain --untracked-files=no -- . ':!scripts/apply-update.sh')"
if [ -n "$DIRTY" ]; then
  red "✗ You have uncommitted changes. Commit or stash them first:"
  echo "$DIRTY"
  exit 1
fi

# Vercel deploys the live site from the new-design branch, so make a plain
# `git push` send main to both main and new-design.
if ! git config --get-all remote.origin.push 2>/dev/null | grep -q 'refs/heads/new-design'; then
  git config --unset-all remote.origin.push 2>/dev/null || true
  git config --add remote.origin.push refs/heads/main:refs/heads/main
  git config --add remote.origin.push +refs/heads/main:refs/heads/new-design
  echo "• git push now updates main and the live branch (new-design)"
fi

# ---- unpack ----------------------------------------------------------------
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
if [ -d "$SRC" ]; then
  cp -R "$SRC/." "$TMP/"
else
  unzip -q -o "$SRC" -d "$TMP"
fi
# tolerate a zip that wraps everything in one top folder
if [ ! -f "$TMP/UPDATE.txt" ] && [ "$(ls -A "$TMP" | wc -l | tr -d ' ')" = "1" ] && [ -f "$TMP/$(ls -A "$TMP")/UPDATE.txt" ]; then
  INNER="$TMP/$(ls -A "$TMP")"
else
  INNER="$TMP"
fi
TITLE="Update $N"
if [ -f "$INNER/UPDATE.txt" ]; then
  TITLE="$(head -n 1 "$INNER/UPDATE.txt")"
  step "$TITLE"
  tail -n +2 "$INNER/UPDATE.txt"
fi

step "Copying files"
( cd "$INNER" && find . -type f ! -name UPDATE.txt ! -name DELETE.txt ! -name '.DS_Store' ! -path './__MACOSX/*' | sed 's|^\./||' ) | while IFS= read -r f; do
  mkdir -p "$(dirname "$f")"
  cp "$INNER/$f" "$f"
  echo "  + $f"
done
if [ -f "$INNER/DELETE.txt" ]; then
  while IFS= read -r f; do
    [ -z "$f" ] && continue
    case "$f" in /*|*..*) red "  skipped unsafe path: $f"; continue;; esac
    if [ -e "$f" ]; then git rm -rq -- "$f" 2>/dev/null || rm -rf -- "$f"; echo "  − $f"; fi
  done < "$INNER/DELETE.txt"
fi
chmod +x scripts/apply-update.sh 2>/dev/null || true

# ---- check -----------------------------------------------------------------
if [ "$BUILD" = 1 ]; then
  step "Build check"
  if [ -f "$INNER/package.json" ] || [ ! -d node_modules ]; then npm install --no-audit --no-fund; fi
  if ! npm run build; then
    red "✗ Build failed. Nothing was committed. Undo the files with:  git checkout -- . && git clean -fd src public scripts"
    exit 1
  fi
fi

# ---- commit + tag ----------------------------------------------------------
step "Committing"
git add -A
if git diff --cached --quiet; then
  echo "• No file changes (already up to date)."
else
  git commit -q -m "Update $N: ${TITLE#Update $N: }"
  echo "• Committed: Update $N"
fi
git tag "$TAG"
echo "• Tagged: $TAG"

green ""
green "✓ Update $N applied."
echo "  Push it:  git push && git push --tags"
