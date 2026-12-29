from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();er=[];n=0
    for tema in('','malam'):
        c=b.new_context(viewport={'width':390,'height':900},service_workers='block',has_touch=True,is_mobile=True);pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('response',lambda r:er.append(r.url) if r.status==404 else None);pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
        pg.evaluate("""t=>{P=newProfile({name:'Uji',cls:'k8'});P.gender='L';P.gems=90;P.created=Date.now()-2e10;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);if(t)document.documentElement.dataset.theme=t;try{afterLogin()}catch(e){}
        P.streak=12;P.bestStreak=35;P.xp=2600;P.hearts=3;P.lastDay=t?dayKey():P.lastDay;Object.assign(P.stats,{perfect:12,games:['a','b','c'],tests:2,matches:20,chests:6});P.mbadges=['2026-10','2026-11'];try{topbar&&topbar()}catch(e){};try{renderPath()}catch(e){}}""",tema)
        for i,js in enumerate(("0","go('profile')","bdPage()","bdDetail(BADGES[0],true)","$('#bdShare').click()","$('#scOv').hidden=true;document.querySelectorAll('.bdov,#bdOv').forEach(e=>e.hidden=true);mbAll()","closeModal();mbOpen('2026-11')","closeModal();openStreak('me')","$('#skX').click();go('league')","openModal('<div class=lgx-b style=\"display:grid;grid-template-columns:repeat(3,1fr)\">'+TIERS.map((x,i)=>window.lgBadge(i,i>6)).join('')+'<img src=liga/medal1.webp><img src=liga/medal2.webp><img src=liga/medal3.webp></div>')")):
            try:pg.evaluate(js)
            except Exception as e:print(tema,js,str(e)[:90])
            pg.evaluate("document.querySelectorAll('.onb').forEach(e=>e.hidden=true);document.querySelectorAll('.instsheet').forEach(e=>e.remove())");pg.wait_for_timeout(1500);pg.screenshot(path=f'/tmp/w/lb{int(bool(tema))}{i}.png')
        c.close()
    print(er)
