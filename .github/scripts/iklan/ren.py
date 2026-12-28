import base64,subprocess
from playwright.sync_api import sync_playwright as P
fps=30
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':540,'height':960});pg.goto('http://localhost:8771/ad.html');pg.wait_for_function('window.READY',timeout=60000)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-','-vf','format=yuv420p','-c:v','libx264','-preset','medium','-crf','17','v.tmp.mp4'],stdin=subprocess.PIPE)
    for n in range(27*fps):
        d=pg.evaluate("t=>{AD.frame(t);return document.getElementById('c').toDataURL('image/jpeg',.93)}",n/fps);ff.stdin.write(base64.b64decode(d.split(',')[1]))
        if n%150==0:print(n,flush=True)
    ff.stdin.close();print(ff.wait())
