#!/usr/bin/env bash
# Video siap unggah (1080×1920) dengan suara rekaman pemilik. Dipanggil workflow video-suara.yml (job mp4).
# Pakai: mp4-suaraku.sh <id> <folder rekaman berisi naskah.txt> <hasil.mp4>
# Suara di aplikasi TIDAK berubah: folder vid/<id> hanya diganti di salinan kerja ini.
set -eu
id=$1; rek=$2; hasil=$3; R=/home/claude/jelajahkelas.github.io; A=$R/.github/scripts
mkdir -p /home/claude/yt /tmp/w
[ -f "$R/vidtest.html" ] || cp "$A/sosmed/perekam.html" "$R/vidtest.html"
rm -rf "$R/vid/$id"; python3 "$A/video_suara.py" "$rek" "$R/vid/$id" "$id" >/dev/null
[ -s "$R/vid/$id/waktu.json" ]
( cd "$R" && exec python3 -m http.server 8770 >/dev/null 2>&1 ) & SRV=$!; trap 'kill $SRV 2>/dev/null || true' EXIT
for i in $(seq 20); do curl -fsS --noproxy localhost -o /dev/null http://localhost:8770/vidtest.html 2>/dev/null && break; sleep 1; done
curl -sS --noproxy localhost -o /dev/null -w 'halaman %{http_code} ' http://localhost:8770/vidtest.html; curl -sS --noproxy localhost -o /dev/null -w 'vid.js %{http_code} %{size_download} %{content_type}\n' http://localhost:8770/vid.js
export SAMPAI=$(python3 -c "import json;print(json.load(open('$A/sosmed/reels.json')).get('$id',99))")
python3 "$A/sosmed/render.py" "$id"
cd /home/claude/yt
# kartu ajakan unduh disatukan dengan pengode yang sama
ffmpeg -y -loglevel error -i "$id.mp4" -i "$A/sosmed/ajak.mp4" -filter_complex "[0:v]fps=30,setsar=1[a];[1:v]scale=1080:1920,fps=30,setsar=1[b];[a][b]concat=n=2:v=1[v];[0:a]apad=pad_dur=5[s]" -map '[v]' -map '[s]' -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 160k -shortest "${id}_short.mp4"
python3 "$A/sosmed/efek.py" "$id"
bash "$A/sosmed/campur.sh" "$id" >/dev/null
ffmpeg -y -loglevel error -i "${id}_fb.mp4" -c copy -movflags +faststart "$hasil"
