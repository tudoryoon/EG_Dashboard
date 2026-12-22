#!/usr/bin/env bash
set -euo pipefail
file=$1
if git diff --quiet -- "$file"; then
  echo "No changes to $file."
  exit 0
fi
python scripts/bump_data_cache_versions.py "$file"
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git add -- "$file" index.html
git commit -m "$2"
for attempt in 1 2 3 4; do
  if ! git pull --rebase origin main; then
    # Other collectors also bump versions in the same line of index.html.
    if [[ "$(git diff --name-only --diff-filter=U)" != "index.html" ]]; then
      echo "::error::Cannot safely rebase $file; refusing to overwrite upstream data."
      exit 1
    fi
    git restore --ours --worktree -- index.html
    python scripts/bump_data_cache_versions.py "$file"
    git add index.html
    GIT_EDITOR=true git rebase --continue
  fi
  if git push origin HEAD:main; then exit 0; fi
  sleep $((attempt * 4))
done
exit 1
