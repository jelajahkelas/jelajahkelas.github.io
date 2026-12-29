import sys
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);er=[]
    c=b.new_context(viewport={'width':390,'height':800},service_workers='block',has_touch=True,is_mobile=True,device_scale_factor=2);pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:200]) if m.type=='warning' and 'lompat' in m.text else None);pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
    pg.evaluate("""()=>{P=newProfile({name:'Uji',cls:'k8'});P.gender='L';P.avatar=avNorm({v:3,hair:'topi',hc:'h16',shirt:'hoodie',cc:'c3',bw:'celana',body:'sedang',skin:'s3'});P.unlimited=true;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);afterLogin();const s=SUBJ();beginRun({kind:'lesson',ui:0,ni:0,idx:0,qs:unitQs(s.units[0],12).filter(q=>q.opts&&!q.match&&!q.ketik).slice(0,3),mode:'kuis',title:'Uji',subj:s})}""")
    for i in range(40):
        pg.wait_for_timeout(700)
        if pg.evaluate("!!TG.lj"):break
    print('siap',i);pg.evaluate("document.querySelectorAll('.instsheet').forEach(e=>e.remove())")
    # waktu dikendalikan supaya tiap frame terlihat
    pg.evaluate("""()=>{window.__q=[];const R=requestAnimationFrame;window.__T=1000;window.__raf=[];window.requestAnimationFrame=f=>{if(/dari\\+\\(ke-dari\\)/.test(f+'')){__raf.push(f);return 1}return R(f)};window.__maju=ms=>{__T+=ms;const q=__raf;__raf=[];q.forEach(f=>f(__T))}}""")
    J="()=>{const q=game.qs[game.i],bs=[...document.querySelectorAll('#opts .opt')];bs[q.opts.indexOf(q.ans)].click();document.querySelector('#checkBtn').click()}"
    pg.evaluate(J);pg.evaluate("__maju(0)");r=pg.evaluate("(()=>{const b=document.querySelector('#tgPanggung').getBoundingClientRect();return [b.x,b.y,b.width,b.height]})()")
    CL=dict(x=0,y=0,width=390,height=800)
    # kendalikan juga animasi CSS/WAAPI lewat currentTime
    for k in range(75):
        pg.evaluate("()=>{__maju(33.3);document.getAnimations().forEach(a=>{if(!a.__m){a.pause();a.__m=1;a.currentTime=a.currentTime||0}else if(a.effect){a.currentTime=(a.currentTime||0)+33.3;const e=a.effect.getComputedTiming().endTime;if(isFinite(e)&&a.currentTime>=e)a.finish()}})}")
        pg.screenshot(path=f'/tmp/w/vf{k:03d}.png',clip=CL)
    pg.evaluate("document.getAnimations().forEach(a=>{try{a.play()}catch(e){}});__maju(900)")
    pg.evaluate("document.querySelector('#nextBtn').click()");pg.wait_for_timeout(700)
    pg.evaluate("()=>{const q=game.qs[game.i],bs=[...document.querySelectorAll('#opts .opt')];bs[q.opts.findIndex(o=>o!==q.ans)].click();document.querySelector('#checkBtn').click()}");pg.wait_for_timeout(700);pg.screenshot(path='/tmp/w/lpf90.png',clip=dict(x=r[0],y=r[1],width=r[2],height=225));print(er)
