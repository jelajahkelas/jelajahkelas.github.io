#!/bin/bash
# video media sosial zona aman: render + narasi, kecilkan ke ~3,2 MB, campur efek + musik
cd /home/claude/yt
for v in "$@"; do python3 /tmp/w/vsos.py $v || exit 1
 # tempel kartu ajakan unduh JELAS di akhir (buat dulu dengan ajak.py)
 [ -f ajak.mp4 ] || { echo 'jalankan ajak.py dulu'; exit 1; }; printf "file '%s'\nfile 'ajak.mp4'\n" $v.mp4 > l_$v.txt; ffmpeg -y -loglevel error -f concat -safe 0 -i l_$v.txt -i $v.mp4 -map 0:v -map 1:a -c:v copy -af apad -c:a aac -b:a 160k -shortest ${v}_aj.mp4 && mv ${v}_aj.mp4 $v.mp4; rm -f ${v}_fx.wav l_$v.txt
 d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $v.mp4); br=$(python3 -c "print(int(3.15e6*8/$d/1000)-64)")
 ffmpeg -y -loglevel error -i $v.mp4 -vf scale=720:1280:flags=lanczos -c:v libx264 -tune animation -b:v ${br}k -pass 1 -passlogfile p_$v -an -f null /dev/null
 ffmpeg -y -loglevel error -i $v.mp4 -vf scale=720:1280:flags=lanczos -c:v libx264 -tune animation -b:v ${br}k -pass 2 -passlogfile p_$v -c:a aac -b:a 96k ${v}_short.mp4
 [ -f ${v}_fx.wav ] || python3 /tmp/w/fxaud.py $v; /tmp/w/mixfx.sh $v; done; echo SELESAI
