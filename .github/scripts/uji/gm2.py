from playwright.sync_api import sync_playwright as P
import re
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);er=[]
    c=b.new_context(viewport={'width':390,'height':760},service_workers='block',device_scale_factor=2);pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
    I="()=>{P=newProfile({name:'Uji',cls:'k5'});P.gender='L';P.avatar=avNorm({v:3,hair:'topi',hc:'h16',shirt:'hoodie',cc:'c3',bw:'celana',body:'sedang',skin:'s3'});P.unlimited=true;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);avTokoh();window.__qs=unitQs(SUBJ().units[0],8).filter(q=>q.opts)}"
    pg.evaluate(I)
    pg.evaluate("beginRun({kind:'game',qs:__qs,mode:'ular',title:'Uji'})");pg.wait_for_timeout(1500);pg.mouse.move(100,500);pg.keyboard.down('ArrowRight');pg.wait_for_timeout(700);pg.keyboard.up('ArrowRight');pg.wait_for_timeout(700);pg.screenshot(path='/tmp/w/h0.png')
    print(pg.evaluate("(()=>{const e=[...document.querySelectorAll('#arcade *,.arcade *,body *')].find(x=>/^\\d+$/.test(x.textContent.trim())&&x.getBoundingClientRect().left>290&&x.getBoundingClientRect().top<110&&x.getBoundingClientRect().top>80);if(!e)return null;const r=e.getBoundingClientRect();return [e.className,e.id,r.width,r.height,e.parentElement.className,getComputedStyle(e.parentElement).height]})()"))
    pg.evaluate("beginRun({kind:'game',qs:__qs,mode:'katak',title:'Uji'})");pg.wait_for_timeout(1800);pg.keyboard.press('2');pg.wait_for_timeout(260);pg.screenshot(path='/tmp/w/h1.png')
    pg.evaluate("quitAsk&&0;try{arcStop()}catch(e){};uhOpen();uhData().un=15")
    for k,(li,sel) in enumerate(((1,[2,0,0]),(5,[0,0,0]),(6,[0,0,0]),(6,[2,1,0]))):
        pg.evaluate("([l,s])=>{uhLevel(l);UHG.sel=s;}",[li,sel]);pg.wait_for_timeout(500);pg.click('#uhW');pg.wait_for_timeout([4500,5600,5600,5800][k]);pg.screenshot(path=f'/tmp/w/h{2+k}.png')
    pg.evaluate("()=>{const d=uhData();d.fx[0]=Object.keys(UH_FAIL);uhMenu();uhAlbum()}");pg.wait_for_timeout(400);pg.screenshot(path='/tmp/w/h6.png');pg.evaluate("uhClose()")
    pg.evaluate("()=>{document.body.insertAdjacentHTML('beforeend','<canvas id=zz width=780 height=300 style=\"position:fixed;inset:0;z-index:99999;width:390px;background:#bfe8ff\"></canvas>');const c=zz.getContext('2d');c.scale(3,3);[0,.5,1].forEach((h,i)=>drawFrogTop(c,30+i*45,45,.9,['#FF5A5F','#3DA5D9','#26BF66'][i],1,h,0,0,1));uhRobot(c,170,75,40,'#7C8AA8',false,500);uhRobot(c,215,75,40,'#4CC38A',true,900)}");pg.screenshot(path='/tmp/w/h7.png',clip={'x':0,'y':0,'width':390,'height':150});pg.evaluate("zz.remove()")
    print(er)
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);er=[]
    c=b.new_context(viewport={'width':390,'height':760},service_workers='block',device_scale_factor=2);pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500);pg.evaluate(I);pg.evaluate("P.stats=Object.assign(P.stats||{},{lessons:60});P.xp=5000;P.bestStreak=40;P.stats.perfect=30;P.stats.chests=20;P.stats.tests=10")
    pg.evaluate("go('profile')");pg.wait_for_timeout(1500);pg.evaluate("(document.querySelector('.bimg')||document.body).scrollIntoView({block:'center'})");pg.wait_for_timeout(600);pg.screenshot(path='/tmp/w/i0.png')
    pg.evaluate("document.body.insertAdjacentHTML('beforeend','<div id=zz style=\"position:fixed;inset:0;z-index:99999;background:#f4f6fb;overflow:hidden;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:8px\">'+['katak','ular','pancing','lompat','lari','zona','kelompok','kuis','susun','adv'].map(x=>'<div style=\"border-radius:14px;overflow:hidden;height:130px;display:grid;font-weight:800\">'+gArt(x)+'</div>').join('')+'</div>')");pg.add_style_tag(content='#zz img{width:100%;height:130px;object-fit:cover}');pg.wait_for_timeout(800);pg.screenshot(path='/tmp/w/i1.png');pg.evaluate("zz.innerHTML=[...Array(12)].map((_,i)=>'<img src=lencana/m'+(i+1)+'.webp?v=2 style=\"height:115px;object-fit:contain\">').join('')");pg.wait_for_timeout(600);pg.screenshot(path='/tmp/w/i2.png');pg.evaluate("zz.remove()")
    pg.evaluate("beginRun({kind:'game',qs:__qs,mode:'ular',title:'Uji'})");pg.wait_for_timeout(3000);pg.evaluate("document.querySelectorAll('button').forEach(b=>/^MULAI!?$/.test(b.textContent.trim())&&b.offsetParent&&b.click())");pg.wait_for_timeout(500);pg.keyboard.down('ArrowRight');pg.wait_for_timeout(700);pg.keyboard.up('ArrowRight');pg.wait_for_timeout(1200);pg.screenshot(path='/tmp/w/i3.png');print(er)
