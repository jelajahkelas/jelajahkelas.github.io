from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=b.new_context(viewport={'width':1000,'height':620},service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:400]) if '3d' in m.text else None)
    pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
    pg.evaluate("""async()=>{P=newProfile({name:'Uji',cls:'k5'});P.gender='L';P.avatar=avNorm({v:3,hair:'topi',hc:'h16',shirt:'hoodie',cc:'c3',bw:'celana',body:'sedang',skin:'s3'});P.unlimited=true;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);avTokoh();await gd3Muat();uhOpen();uhLevel(0)}""")
    K=pg.evaluate("Object.keys(UHS)")
    K+=K[:(3-len(K)%3)%3]
    for i in range(0,len(K),3):
        pg.evaluate("ks=>{UHG.L={t:'x',c:ks.map(k=>[k,k])};UHG.sel=[0,0,0]}",K[i:i+3]);pg.wait_for_timeout(1800);pg.locator('#uhC').screenshot(path=f'/tmp/w/uh_{i//3:02d}.png')
    print(er[:4],pg.evaluate("[UHG.st,GAME3D.laju.mati]"))
