#!/usr/bin/env bash
# Mengembalikan suara bawaan di aplikasi (tombol "Kembali ke suara bawaan"). Dipanggil workflows/video-suara.yml.
set -eu
node .github/scripts/video-suara.mjs balik
[ "$(cat /tmp/balik.json)" = "[]" ] && exit 0
git config user.name "jelas-bot"; git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git add -A vid
if ! git diff --cached --quiet; then
  git commit -qm "Kembalikan suara bawaan video"; ok=0
  for i in 1 2 3 4 5; do git pull -q --rebase && git push -q && ok=1 && break; sleep 5; done; [ $ok = 1 ]
  gh api -X POST "repos/$GITHUB_REPOSITORY/pages/builds" >/dev/null 2>&1 || true
fi
node .github/scripts/video-suara.mjs balik-tandai
