import base64
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();pg.goto('http://localhost:8770/vidtest.html');pg.evaluate("import('./avatar3d.js').then(()=>1)")
    n=0
    for az in(1.5,3.1):
        for h in('hijab','h_panjang','h_sport','h_pashmina','r_panjang','r_bob'):
            o=dict(jk='P',hair=h,shirt='kaos',bw='celana',acc='',mt='polos',pose='santai',cRambut='#8C2A3C',cBaju='#FFC23D',cBawah='#2b3350',cKulit='#EDB98A',gfx='roket',serong=az)
            d=pg.evaluate("([o])=>AVATAR3D.foto(o,{w:330,h:330,potong:'badan'})",[o]);open(f'/tmp/w/bk_{n:02d}.webp','wb').write(base64.b64decode(d.split(',')[1]));n+=1
