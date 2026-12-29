from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for md in ['katak','lari','balap','pacu','basket','ular']:
        c=b.new_context(viewport={'width':1100,'height':620},service_workers='block');pg=c.new_page();er=[]
        pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:300]) if 'game3d' in m.text else None)
        pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
        r=pg.evaluate("""async md=>{P=newProfile({name:'Uji',cls:'k5'});P.unlimited=true;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);S=SUBJ();L=LEVELS.find(l=>l.id==='sd');setLvColor(L);GROUP.relay=null;const s=S;const Q=unitQs(s.units[0],8).filter(q=>q.opts);window.buildQs=n=>Q.slice(0,n);await gd3Muat();MODE=md;GROUP.per=5;GROUP.names=['Ani','Budi'];try{startDuel();return 'ok'}catch(e){return ''+e.stack}}""",md)
        print(md,r[:500],er,flush=True);pg.wait_for_timeout(9000)
        if md in('katak','lari','balap','pacu'):pg.evaluate("DUEL.sides[0].game.correct=2;DUEL.sides[1].game.correct=1;if(DUEL.pond){pondJump(0,1,true)}");pg.wait_for_timeout(2500)
        pg.screenshot(path=f'/tmp/w/duo_{md}.png');print(md,r,pg.evaluate("[DUEL.kind,DUEL.race,DUEL.count,GAME3D.laju.mati]"),er[:3],flush=True);c.close()
