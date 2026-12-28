# Kartu penutup "Unduh JELAS gratis di Google Play" (5 detik) untuk akhir setiap video Facebook.
# Memakai bagian akhir iklan (.github/scripts/iklan/ad.html, server 8771). Hasil: /home/claude/yt/ajak.mp4
import base64,subprocess
from playwright.sync_api import sync_playwright as P
fps=30;T0=21.52;D=5;O='/home/claude/yt/ajak.mp4'
s=open('/tmp/ad/ad.html').read();a="if(t>=21.5){kata('JELAS'";assert a in s
s=s.replace(a,"if(t>=21.5){kata('Mau coba sendiri?',540,335,80,'#fff',t,21.5,{w:0});kata('JELAS'").replace("540,560,270,'#fff',t,21.45","540,592,250,'#fff',t,21.45").replace("540,672,84,'#ffe066'","540,698,80,'#ffe066'")
open('/tmp/ad/ajak.html','w').write(s)
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':540,'height':960});pg.goto('http://localhost:8771/ajak.html');pg.wait_for_function('window.READY',timeout=60000)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-','-f','lavfi','-i','anullsrc=r=48000:cl=stereo','-vf','scale=1080:1920:flags=lanczos,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','20','-c:a','aac','-b:a','160k','-t',str(D),O],stdin=subprocess.PIPE)
    for n in range(D*fps):ff.stdin.write(base64.b64decode(pg.evaluate("t=>{AD.frame(t);return document.getElementById('c').toDataURL('image/jpeg',.93)}",T0+n/fps).split(',')[1]))
    ff.stdin.close();print('ajak',ff.wait())
