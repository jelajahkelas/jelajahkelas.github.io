from playwright.sync_api import sync_playwright as P
from PIL import Image
import sys
R='/home/claude/jelajahkelas.github.io/playstore/'
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':400,'height':711},device_scale_factor=2.72,service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    def s(n):pg.screenshot(path='/tmp/w/t.png');Image.open('/tmp/w/t.png').convert('RGB').resize((1082,1922),Image.LANCZOS).save(R+n+'.png',optimize=True)
    pg.goto('http://localhost:8770/');pg.wait_for_timeout(3000)
    print(pg.evaluate("(()=>{try{for(const f of ['duoWelcome','welDuo','showWelcome'])if(typeof window[f]==='function'){window[f]();return f}}catch(e){return ''+e}})()"));pg.wait_for_timeout(1500);s('ss1-sambutan')
    pg.evaluate("()=>{P=newProfile({name:'Sari',cls:'k4'});P.gender='P';P.gems=340;P.streak=12;P.bestStreak=12;P.xp=860;P.avatar=avNorm({v:3,hair:'h_panjang',hc:'h10',shirt:'kaos',cc:'c5',bw:'celana',body:'sedang',skin:'s2',bg:'l_taman'});document.querySelectorAll('.onb').forEach(e=>e.hidden=true);go('learn');renderTop();rerenderMascots();avatarSVG(P.avatar,{nobg:true})}");pg.wait_for_timeout(9000);s('ss2-belajar')
    pg.evaluate("go('profile')");pg.wait_for_timeout(3000);s('ss5-profil')
    pg.evaluate("go('learn')");pg.wait_for_timeout(500);pg.click('.node:not(.locked):not([disabled])');pg.wait_for_timeout(1200);pg.screenshot(path='/tmp/w/t1.png')
    print(pg.evaluate("[...document.querySelectorAll('.popover button,#pop button')].map(b=>b.textContent+'|'+b.id)"))
    try:pg.get_by_text('MULAI +10 XP').click(timeout=2500);pg.wait_for_timeout(2500)
    except Exception as e:print(str(e)[:200])
    s('ss3-soal');print(er)
