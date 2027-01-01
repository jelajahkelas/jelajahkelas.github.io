#!/usr/bin/env bash
# Memproses rekaman yang sudah ditarik ke /tmp/vr lalu menerbitkannya. Dipanggil oleh workflows/video-suara.yml.
set -u
if ! command -v ffmpeg >/dev/null; then sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg >/dev/null; fi
python3 -c "import numpy,scipy" 2>/dev/null || python3 -m pip install --quiet numpy scipy 2>/dev/null || python3 -m pip install --quiet --break-system-packages numpy scipy
ids=""
for d in /tmp/vr/*/; do [ -d "$d" ] || continue; id=$(basename "$d")
  # suara AI dicadangkan sekali sebelum diganti suara admin, supaya bisa dikembalikan
  milik=$(python3 -c "import json;print(next((j.get('milik',0) for j in json.load(open('/tmp/vr/jobs.json')) if j['id']=='$id'),0))")
  if [ "$milik" = 0 ] && [ -s "vid/$id/waktu.json" ] && [ ! -d "vid-ai/$id" ]; then mkdir -p vid-ai; cp -r "vid/$id" "vid-ai/$id"; fi
  python3 .github/scripts/video_suara.py "$d" "vid/$id" "$id" && ids="$ids $id"; done
[ -z "$ids" ] && exit 0
git config user.name "jelas-bot"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git add vid; [ -d vid-ai ] && git add vid-ai
if ! git diff --cached --quiet; then
  git commit -qm "Terbitkan narasi video:$ids"
  for i in 1 2 3 4 5; do git pull -q --rebase && git push -q && break; sleep 5; done
  gh api -X POST "repos/$GITHUB_REPOSITORY/pages/builds" >/dev/null 2>&1 || echo "Build Pages akan ikut berikutnya."
fi
node .github/scripts/video-suara.mjs tandai
