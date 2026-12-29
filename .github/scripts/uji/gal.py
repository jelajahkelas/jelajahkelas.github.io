from playwright.sync_api import sync_playwright as P
import sys
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for w,h,n in((390,844,'hp'),(1280,800,'pc')):
        c=b.new_context(viewport={'width':w,'height':h},service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
        pg.evaluate("()=>{P=newProfile({name:'Uji',cls:'k5'});P.gender='L';document.querySelectorAll('.onb').forEach(e=>e.hidden=true);go('learn');window.phOnline=window.phOnline||(()=>false);const r=plRoot();const v=document.querySelector('.main.wrap')||document.querySelector('main');const d=document.createElement('div');d.id='ujig';d.style.cssText='position:fixed;inset:0;overflow:auto;z-index:99999;background:var(--bg,#fff);padding:12px';d.innerHTML='<div style=\"max-width:1000px;margin:auto\">'+r+'</div>';document.body.append(d);hydrate(d)}");pg.wait_for_timeout(1500)
        H=pg.evaluate("ujig.scrollHeight");pg.set_viewport_size({'width':w,'height':min(H+20,3200)});pg.wait_for_timeout(700);pg.screenshot(path=f'/tmp/w/gal_{n}.png');print(n,H,er)
