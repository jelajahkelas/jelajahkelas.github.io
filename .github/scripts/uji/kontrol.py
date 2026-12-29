import sys;sys.path.insert(0,'/tmp/w')
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);er=[]
    c=b.new_context(viewport={'width':1100,'height':600},service_workers='block');pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.goto('http://localhost:8770/petualangan/?sx=L&local=1&g=5');pg.wait_for_timeout(2500);D="__duo."
    pg.evaluate("document.getElementById('ptGo').click()");pg.wait_for_timeout(500);pg.evaluate("document.querySelector('#lvGrid button').click()");pg.wait_for_timeout(1500)
    H=lambda i:pg.evaluate(f"document.getElementById('{i}').hidden")
    pg.keyboard.down('d');pg.wait_for_timeout(300);pg.evaluate("dispatchEvent(new Event('blur'))");print('blur melepas tombol:',pg.evaluate("__duo.P[0].inp.r")==0);pg.keyboard.up('d')
    pg.evaluate("document.getElementById('bCos2').click()");pg.wait_for_timeout(300);pg.keyboard.press('Escape');pg.wait_for_timeout(300);print('Esc menutup kostum, tanpa jeda:',H('pCos') and H('pPause'))
    x0=pg.evaluate("__duo.P[0].x");pg.keyboard.down('d');pg.wait_for_timeout(900);pg.keyboard.up('d');print('lanjut jalan:',pg.evaluate("__duo.P[0].x")>x0)
    pg.keyboard.press('Escape');pg.wait_for_timeout(200);print('Esc jeda:',not H('pPause'));pg.keyboard.press('Escape');pg.wait_for_timeout(200);print('Esc lanjut:',H('pPause'))
    # tamatkan level 1
    pg.evaluate("__duo.unlockDoor()");pg.evaluate("__duo.P.forEach(p=>{p.x=__duo.door.x+2;p.y=__duo.door.y+16;p.vx=0})");pg.wait_for_timeout(3500);print('menang:',not H('pRes'));pg.screenshot(path='/tmp/w/kr.png')
    pg.evaluate("document.getElementById('rsNext').click()");pg.wait_for_timeout(1200);print('level 2:',pg.evaluate("__duo.LV")==1,er);c.close()
    c=b.new_context(viewport={'width':800,'height':360},service_workers='block',has_touch=True,is_mobile=True);pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.goto('http://localhost:8770/petualangan/?sx=L&g=5');pg.wait_for_timeout(3000);pg.screenshot(path='/tmp/w/kh.png');pg.evaluate("document.querySelector('.np [data-n=\"3\"]').click()");pg.wait_for_timeout(500);print('3 pemain di HP -> online:',not pg.evaluate("document.getElementById('pOnline').hidden"),er)
