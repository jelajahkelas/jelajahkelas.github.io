from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for w,h,n in((390,800,'hp'),(1280,760,'pc')):
        c=b.new_context(viewport={'width':w,'height':h},service_workers='block');pg=c.new_page();er=[];nf=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('response',lambda r:nf.append(r.url) if r.status==404 else None)
        pg.goto('http://localhost:8770/');pg.wait_for_timeout(3000)
        pg.evaluate("()=>{P=newProfile({name:'Guru Uji',cls:'k5'});P.teacher={name:'Guru Uji',user:'uji',school:'SD Uji',classes:[]};document.querySelectorAll('.onb').forEach(e=>e.hidden=true);document.body.classList.add('teacher');try{hydrate(document);go('learn')}catch(e){console.log(e)}}");pg.wait_for_timeout(7000);pg.screenshot(path=f'/tmp/w/g2_{n}.png');print(n,er,set(nf))
