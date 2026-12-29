import base64,time
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.goto('http://localhost:8770/vidtest.html');pg.evaluate("import('./avatar3d.js?v=5').then(()=>1)")
    n=0
    for jk,body in[('L','gemuk'),('L','kurus'),('P','gemuk'),('P','mungil')]:
        o=dict(jk=jk,body=body,hair='pendek' if jk=='L' else 'hijab',shirt='hoodie' if body=='gemuk' else 'kaos',bw='celana',acc='',mt='polos',pose='santai',cRambut='#2C1B18' if jk=='L' else '#F4F1F1',cBaju='#26BF66',cBawah='#24262C',cKulit='#D08B5B',gfx='roket',cSepatu='#E9ECEF')
        pg.evaluate("async o=>{await AVATAR3D.olahraga(o);await new Promise(r=>setTimeout(r,900))}",o)
        t=pg.evaluate("async o=>{const f={figur:()=>AVATAR3D.olahraga(o)};const t=performance.now();const K=await GERAK3D._K(f);return [performance.now()-t,JSON.stringify(K,(k,v)=>typeof v=='number'?+v.toFixed(3):v)]}",o);print(jk,body,t)
        for i,u,A,m in[('pu',0,90,1),('pu',.45,90,1),('pl',0,90,1),('br',.45,90,1),('cr',0,90,1),('sup',.45,90,1),('bd',.22,90,1),('pu',.45,0,0),('br',.45,0,0),('bur',.45,0,0),('mc',.25,0,0),('sq',.5,0,0)]:
            d=pg.evaluate("([i,u,o,A,m])=>GERAK3D._bingkai(i,u,{figur:()=>AVATAR3D.olahraga(o)},330,280,A,m)",[i,u,o,A,m]);open(f'/tmp/w/rg_{n:03d}.png','wb').write(base64.b64decode(d.split(',')[1]));n+=1
    print(er)
