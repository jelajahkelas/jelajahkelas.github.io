import base64
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:400]) if m.type=='error' else None);pg.goto('http://localhost:8770/vidtest.html');pg.evaluate("import('./avatar3d.js').then(()=>1)")
    n=0
    for jk,hr,bw in(('L','belah','celana'),('P','r_kuncir','celana'),('P','hijab','rok')):
        for az,ps in((0,'santai'),(1.57,'santai'),(3.14,'santai'),(.5,'pinggang')):
            o=dict(jk=jk,body='sedang',hair=hr,shirt='kaos',bw=bw,acc='',mt='polos',pose=ps,cRambut='#2C1B18' if hr!='hijab' else '#F4F1F1',cBaju='#3D8BFF',cBawah='#8A94A3',cKulit='#EDB98A',gfx='roket',serong=az)
            d=pg.evaluate("([o])=>AVATAR3D.foto(o,{w:330,h:600,potong:'penuh'})",[o]);open(f'/tmp/w/pr_{n:02d}.webp','wb').write(base64.b64decode(d.split(',')[1]));n+=1
    print(er[:4])
