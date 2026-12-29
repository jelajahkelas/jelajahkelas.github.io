import base64
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:400]) if m.type=='error' else None);pg.goto('http://localhost:8770/vidtest.html');pg.evaluate("import('./avatar3d.js').then(()=>1)")
    n=0;R=('kurus','sedang','atletis','berisi','gemuk','tinggi','mungil')
    for jk,az,x in(('L',.16,{}),('L',1.4,{}),('P',.16,{}),('P',1.4,{'hair':'h_panjang','bw':'rok'})):
        for i,h in enumerate(R):
            o=dict(jk=jk,body=h,hair='belah' if jk=='L' else 'hijab',shirt=['kaos','kemeja','olahraga','garis','hoodie','jas','koko'][i],bw=['celana','rok','olah'][i%3],acc='',mt='polos',pose=['santai','pinggang','santai'][i%3],cRambut='#2C1B18' if jk=='L' else '#F4F1F1',cBaju='#3D8BFF',cBawah='#2b3350',cKulit='#EDB98A',gfx='roket',serong=az);o.update(x)
            d=pg.evaluate("([o])=>AVATAR3D.foto(o,{w:280,h:400,potong:'penuh'})",[o]);open(f'/tmp/w/rg_{n:02d}.webp','wb').write(base64.b64decode(d.split(',')[1]));n+=1
    print(er[:4])
