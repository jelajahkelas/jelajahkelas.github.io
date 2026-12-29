import base64
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' else None);pg.goto('http://localhost:8770/vidtest.html');pg.evaluate("import('./avatar3d.js?t='+Date.now()).then(()=>1)")
    n=0
    for jk,h in(('L','topi'),('P','h_topi'),('L','kupluk'),('L','peci'),('L','sorban')):
        for az in(.35,1.57,3.14):
            o=dict(jk=jk,body='sedang',hair=h,shirt='kaos',bw='celana',acc='',mt='polos',pose='santai',cRambut='#1f3f85' if h!='sorban' else '#ffffff',cBaju='#D6303F',cBawah='#2b3350',cKulit='#EDB98A',gfx='roket',serong=az)
            d=pg.evaluate("([o])=>AVATAR3D.foto(o,{w:400,h:400,potong:'kepala'})",[o]);open(f'/tmp/w/tp_{n:02d}.webp','wb').write(base64.b64decode(d.split(',')[1]));n+=1
    print(er[:4])
