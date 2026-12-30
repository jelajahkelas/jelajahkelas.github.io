import sys,base64
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);er=[];n=0
    pg=b.new_page(viewport={'width':540,'height':960});pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.goto('http://localhost:8770/vidtest.html');pg.wait_for_timeout(700)
    for v,sos in(('skala6','false'),('tambah1','false'),('fluida11','true')):
        pg.evaluate(f"JVID.open('{v}',{{rec:true,sos:{sos}}})");pg.wait_for_selector('#jvid canvas',timeout=60000);pg.wait_for_timeout(500);L=[];last=None
        for i in range(3000):
            r=pg.evaluate("()=>{JVID._seek(.1);const S=JVID._au().S;return[S.si,S.bi,S.ended,S.cd?+(S.lt-S.cd.t0).toFixed(1):null]}")
            if r[3] is not None and r[3]>=0:
                if (r[0],r[1])!=last:last=(r[0],r[1]);L.append(last)
                if abs(r[3]-.6)<.06 or abs(r[3]-1.6)<.06:
                    if n<9:open(f'/tmp/w/md{n}.jpg','wb').write(base64.b64decode(pg.evaluate("document.querySelector('#jvid canvas').toDataURL('image/jpeg',.85)").split(',')[1]));n+=1
            if r[2]:break
        print(v,round(i*.1,1),L);pg.evaluate("JVID.close()")
    print(er)
