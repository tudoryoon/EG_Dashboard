#!/usr/bin/env bash
# Commit generated files and push them on top of the latest main.
# Usage: publish_data.sh "commit message" file...
# Only files that really changed are committed and get a new cache version, so an
# unchanged 16 MB dataset is not downloaded again by every visitor.
set -euo pipefail
message=$1
shift

mapfile -t changed < <(git status --porcelain --untracked-files=all -- "$@" | cut -c4-)
if (( ${#changed[@]} == 0 )); then
  echo "No changes to publish: $*"
  exit 0
fi

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
python scripts/bump_data_cache_versions.py "${changed[@]}"
if [[ " ${changed[*]} " =~ " data/market-rs-data.js " || " ${changed[*]} " =~ " data/market-price-data.js " || " ${changed[*]} " =~ " data/market-briefing-data.js " ]]; then
  catalogs=$(python scripts/build_chart_catalog.py "${changed[@]}")
  mapfile -t chart_files <<< "$catalogs"
  git add -- "${chart_files[@]}"
fi
git add -- "${changed[@]}" index.html
git commit -m "$message"

for attempt in 1 2 3 4 5; do
  if ! git pull --rebase origin main; then
    # Collectors share one line of index.html, so version bumps often collide.
    # Keep upstream's page and bump only this run's files again.
    if [[ "$(git diff --name-only --diff-filter=U)" != "index.html" ]]; then
      git rebase --abort || true
      echo "::error::Cannot safely rebase ${changed[*]}; refusing to overwrite newer upstream data."
      exit 1
    fi
    git restore --ours --worktree -- index.html
    python scripts/bump_data_cache_versions.py "${changed[@]}"
    git add index.html
    GIT_EDITOR=true git rebase --continue
  fi
  if git push origin HEAD:main; then exit 0; fi
  sleep $((attempt * 4))
done
echo "::error::Push failed after 5 attempts."
exit 1
