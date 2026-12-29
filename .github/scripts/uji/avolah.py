import sys,base64
from playwright.sync_api import sync_playwright as P
CF={'L':dict(jk='L',body='sedang',hair='topi',shirt='gambar',bw='sarung',acc='kaca_kotak',mt='polos',pose='santai',cRambut='#27406F',cBaju='#26BF66',cBawah='#24262C',cKulit='#D08B5B',gfx='roket',cSepatu='#E9ECEF'),'P':dict(jk='P',body='berisi',hair='hijab',shirt='olahraga',bw='rok',acc='',mt='polos',pose='santai',cRambut='#F4F1F1',cBaju='#FF488E',cBawah='#2B3350',cKulit='#EDB98A',gfx='roket',cSepatu='#2F6FD6')}
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' else None);pg.goto('http://localhost:8770/vidtest.html');pg.evaluate("import('./avatar3d.js?v=5').then(()=>1)")
    ids=pg.evaluate("GERAK3D.daftar()");print(ids)
    for jk in 'LP':
        o=CF[jk];o['hair']=sys.argv[1] if jk=='P' and len(sys.argv)>1 else o['hair'];pg.evaluate("async o=>{await AVATAR3D.olahraga(o);await new Promise(r=>setTimeout(r,1500))}",o)
        for n,i in enumerate(ids):
            d=pg.evaluate("([i,o])=>GERAK3D._bingkai(i,.42,{figur:()=>AVATAR3D.olahraga(o)},360,360,0)",[i,o]);open(f'/tmp/w/ol_{jk}{n:02d}.png','wb').write(base64.b64decode(d.split(',')[1]))
    print(er[:4])
