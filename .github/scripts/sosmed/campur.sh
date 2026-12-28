#!/bin/bash
# $1=vid : gabung narasi (dari _short.mp4) + efek + musik (diredam saat narasi) -> _fb.mp4
v=$1; cd /home/claude/yt
if [ -f ${v}_mus.wav ]; then MUS="-i ${v}_mus.wav"; FC="[0:a]asplit=2[n][k];[2:a]volume=0.55[m0];[m0][k]sidechaincompress=threshold=0.02:ratio=8:attack=30:release=600[m];[1:a]volume=1.3[f];[n][f][m]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-15:TP=-1.5[a]";
else MUS=""; FC="[1:a]volume=1.3[f];[0:a][f]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-15:TP=-1.5[a]"; fi
ffmpeg -y -loglevel error -i ${v}_short.mp4 -i ${v}_fx.wav $MUS -filter_complex "$FC" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 64k -ar 44100 ${v}_fb.mp4 && ls -l ${v}_fb.mp4
