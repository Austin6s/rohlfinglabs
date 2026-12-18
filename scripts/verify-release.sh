#!/usr/bin/env bash
set -euo pipefail

version=$(node -p "require('./package.json').version")

if [[ ! "$version" =~ ^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$ || "${GITHUB_REF:-}" != "refs/tags/v$version" ]]; then
  echo "::error::Expected a release tag matching package.json (v$version)." >&2
  exit 1
fi
if ! git merge-base --is-ancestor HEAD origin/main; then
  echo "::error::The tagged commit must be on origin/main." >&2
  exit 1
fi
if ! awk -v version="$version" '$1 == "##" && $2 == version { found = 1 } END { exit !found }' CHANGELOG.md; then
  echo "::error::CHANGELOG.md has no entry for $version." >&2
  exit 1
fi
