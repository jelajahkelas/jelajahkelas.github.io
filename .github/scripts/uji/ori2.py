from playwright.sync_api import sync_playwright as P
AV="P=newProfile({name:'Uji',cls:'k5'});P.gender='L';P.unlimited=true;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);avTokoh();"
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for k,(w,h) in {'l':(800,360),'t':(820,1100)}.items():
        c=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=True,is_mobile=True)
        er=[];pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.goto('http://localhost:8770/petualangan/?sx=L&local=1&g=5');pg.wait_for_timeout(3000);pg.screenshot(path=f'/tmp/w/s_{k}_pb0.png')
        pg.evaluate("document.getElementById('ptGo').click()");pg.wait_for_timeout(800);pg.evaluate("document.querySelector('#lvGrid button').click()");pg.wait_for_timeout(5000);pg.screenshot(path=f'/tmp/w/s_{k}_pb1.png')
        pg.goto('http://localhost:8770/');pg.wait_for_timeout(2000);pg.evaluate("async()=>{"+AV+"await gd3Muat();uhOpen();uhLevel(0)}");pg.wait_for_timeout(3000);pg.screenshot(path=f'/tmp/w/s_{k}_uh.png')
        for md in('katak','lari','basket'):
            pg.goto('http://localhost:8770/');pg.wait_for_timeout(2000)
            pg.evaluate("""async md=>{"""+AV+"""S=SUBJ();L=LEVELS.find(l=>l.id==='sd');setLvColor(L);GROUP.relay=null;const Q=unitQs(S.units[0],8).filter(q=>q.opts);window.buildQs=n=>Q.slice(0,n);await gd3Muat();MODE=md;GROUP.per=5;GROUP.names=['Ani','Budi'];startDuel()}""",md);pg.wait_for_timeout(13000);pg.screenshot(path=f'/tmp/w/s_{k}_d{md}.png')
        print(k,er[:3],flush=True);c.close()
