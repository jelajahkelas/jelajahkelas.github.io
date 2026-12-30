import sys,base64
from playwright.sync_api import sync_playwright as P
# foto beberapa titik tiap kalimat
vid=sys.argv[1];F=[float(x) for x in (sys.argv[2] if len(sys.argv)>2 else '.45,.95').split(',')]
with P() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':540,'height':960});er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.on('console',lambda m:m.type=='error' and er.append(m.text[:200]))
    pg.goto('http://localhost:8770/vidtest.html');pg.wait_for_timeout(800);pg.evaluate(f"JVID.open('{vid}',{{rec:true}})");pg.wait_for_selector('#jvid canvas',timeout=30000);pg.wait_for_timeout(800)
    n=0;T=0;last=None;buf=[];keys=[]
    import os,glob
    for f in glob.glob('/tmp/w/tb_*.jpg'):os.remove(f)
    def simpan():
        for q in F:
            i=min(len(buf)-1,int(len(buf)*q));open(f"/tmp/w/tb_{keys[-1][0]}{keys[-1][1]:02d}_{int(q*100):02d}.jpg",'wb').write(base64.b64decode(buf[i].split(',')[1]))
    durs=[]
    while True:
        r=pg.evaluate("()=>{const s=JVID._st();const d=document.querySelector('#jvid canvas').toDataURL('image/jpeg',.7);JVID._seek(.1);return [s.si,s.bi,s.ended,d]}");k=(r[0],r[1])
        if k!=last:
            if last is not None:simpan();durs.append((last,round(len(buf)*.1,1)))
            buf=[];keys.append(k);last=k
        buf.append(r[3]);T+=.1
        if r[2] or T>300:simpan();break
    print('durasi',round(T,1),durs,[e for e in er if 'ERR_' not in e][:5])
