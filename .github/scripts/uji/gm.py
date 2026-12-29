import sys
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();er=[];bad=set()
    for i,(w,h,t) in enumerate(((390,800,''),(1280,900,''),(390,800,'malam'),(1280,900,'malam'))):
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,service_workers='block');pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('response',lambda r:bad.add(r.url) if r.status==404 else None)
        pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
        pg.evaluate("t=>{P=newProfile({name:'Guru Uji',cls:'k5'});P.teacher={name:'Guru Uji',user:'uji',school:'SD Uji',classes:[]};document.querySelectorAll('.onb').forEach(e=>e.hidden=true);document.body.classList.add('teacher');if(t)document.documentElement.dataset.theme=t;try{hydrate(document);go('learn')}catch(e){}}",t);pg.wait_for_timeout(3500)
        pg.evaluate("document.querySelectorAll('.instsheet').forEach(e=>e.remove())");pg.screenshot(path=f'/tmp/w/gm{i}a.png')
        if w<900:pg.evaluate("document.body.classList.add('tnav-open')");pg.wait_for_timeout(700);pg.screenshot(path=f'/tmp/w/gm{i}b.png')
        if i==0:print(pg.evaluate("[...document.querySelectorAll('#sideNav .nav.tnav,.tbot button,.side button')].map(e=>[e.dataset.tab||e.id||'',e.querySelector('[data-icon]')?.dataset.icon||'',e.textContent.trim().slice(0,20),getComputedStyle(e).display].join('|'))"))
    print(er,bad)
