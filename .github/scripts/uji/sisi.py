# sisi.py id,id n jk [sudut absolut] -> lembar tampak samping (sudut 90 = dari kiri murid)
import sys,base64
from playwright.sync_api import sync_playwright as P
ids=sys.argv[1].split(',');n=int(sys.argv[2]);jk=sys.argv[3];A=float(sys.argv[4]) if len(sys.argv)>4 else 90
o=dict(jk=jk,body='sedang',hair='pendek' if jk=='L' else 'hijab',shirt='kaos',bw='celana',acc='',mt='polos',pose='santai',cRambut='#2C1B18' if jk=='L' else '#F4F1F1',cBaju='#26BF66',cBawah='#24262C',cKulit='#D08B5B',gfx='roket',cSepatu='#E9ECEF')
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.goto('http://localhost:8770/vidtest.html');pg.evaluate("import('./avatar3d.js?v=7').then(()=>1)");pg.evaluate("async o=>{await AVATAR3D.olahraga(o);await new Promise(r=>setTimeout(r,900))}",o)
    for i in ids:
        for k in range(n):
            d=pg.evaluate("([i,u,o,A])=>GERAK3D._bingkai(i,u,{figur:()=>AVATAR3D.olahraga(o)},330,300,A,true)",[i,k/n,o,A]);open(f'/tmp/w/ss_{jk}_{i}_{k:02d}.png','wb').write(base64.b64decode(d.split(',')[1]))
    print(er)
