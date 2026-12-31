# buka semua lab DI DALAM APLIKASI (gaya aplikasi bisa bentrok), cek isi terpotong ke samping dan tinggi penanda langkah
import sys
from playwright.sync_api import sync_playwright as P
s=open('/tmp/w/potret.py').read();src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');b=src.index('""")',a)+4;STUB=src[a:b];i=s.index('SEED="""');SEED=s[i+8:s.index('"""',i+9)]
CEK="""()=>{const L=document.querySelector('#jlab');if(!L)return ['tidak terbuka'];const st=L.querySelector('.ls').getBoundingClientRect(),o=[];L.querySelectorAll('.ls button,.ls .cd,.ls .kal,.ls canvas,.ls .ktk>*').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>st.right+3||r.left<st.left-3))o.push('SAMPING '+(e.textContent||e.tagName).trim().slice(0,22)+' '+Math.round(r.right-st.right))});L.querySelectorAll('.dots i').forEach(e=>{const h=e.getBoundingClientRect().height;if(h>14)o.push('DOTS '+h)});return [...new Set(o)].slice(0,4)}"""
with P() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);n=0
    for W,H in ((360,740),):
        g=br.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:160]));exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2500);g.evaluate(SEED)
        g.evaluate("()=>{instOffer=()=>{};APP.profiles=__mk();P=APP.profiles[1];APP.cur=P.id;P.cls='k4';document.querySelectorAll('.onb').forEach(e=>e.hidden=true);afterLogin()}");g.wait_for_timeout(1200);g.evaluate("()=>labLoad()");g.wait_for_timeout(1500)
        ids=sys.argv[1:] or g.evaluate("()=>JLAB.list()")
        for id in ids:
            g.evaluate("i=>{JLAB.open(i,{})}",id);g.wait_for_timeout(700)
            for _ in range(20):
                if g.evaluate("()=>!!document.querySelector('#jlab .dots')"):break
                g.wait_for_timeout(500)
            m=g.evaluate("()=>document.querySelectorAll('#jlab .dots i').length")
            for t in range(m):
                g.evaluate("t=>JLAB._task(t)",t);g.wait_for_timeout(260);n+=1;r=g.evaluate(CEK)
                if r:print(id,t+1,r,flush=True)
            g.evaluate("()=>JLAB.close()")
        print(len(ids),'lab',n,'tugas, galat',er[:4])
