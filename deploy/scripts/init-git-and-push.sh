#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: $0 <remote_git_url> [branch]"
  echo "Example: $0 git@github.com:your-org/birkat-frontend.git main"
  exit 1
fi

REMOTE_URL="$1"
BRANCH="${2:-main}"

if [[ ! -d .git ]]; then
  git init
fi

if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "$REMOTE_URL"
else
  git remote set-url origin "$REMOTE_URL"
fi

# Make sure deployment artifacts are executable and tracked.
chmod +x deploy/scripts/*.sh

if ! git diff --quiet || ! git diff --cached --quiet || [[ -n "$(git ls-files --others --exclude-standard)" ]]; then
  git add .
  git commit -m "chore: production docker + deploy scripts" || true
fi

git branch -M "$BRANCH"
git push -u origin "$BRANCH"

echo "Pushed to $REMOTE_URL on branch $BRANCH"
