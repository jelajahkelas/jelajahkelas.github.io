# avshot.py jk potong w h  daftar "hair|shirt|bw|acc|mt|pose|cRambut|cBaju|cBawah" ...
import sys,base64,json
from playwright.sync_api import sync_playwright as P
jk,pt,w,h=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:300]) if m.type in('error','warning') else None);pg.goto('http://localhost:8770/vidtest.html');pg.evaluate("import('./avatar3d.js?t='+Date.now()).then(()=>1)")
    for i,a in enumerate(sys.argv[5:]):
        q=(a.split('|')+['']*9)[:9];o=dict(jk=jk,hair=q[0],shirt=q[1] or 'kaos',bw=q[2] or 'celana',acc=q[3],mt=q[4] or 'polos',pose=q[5] or 'santai',cRambut=q[6] or ('#2C1B18' if jk=='L' else '#F3ECFF'),cBaju=q[7] or '#3D8BFF',cBawah=q[8] or '#2b3350',cKulit='#EDB98A',gfx='roket')
        d=pg.evaluate("([o,w,h,p])=>AVATAR3D.foto(o,{w,h,potong:p})",[o,w,h,pt]);open(f'/tmp/w/av_{jk}_{i:02d}.webp','wb').write(base64.b64decode(d.split(',')[1]))
    print(er[:6])
