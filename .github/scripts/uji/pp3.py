import sys
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);
    for lv in [int(x) for x in sys.argv[1:]] or [1,4,7,10]:
        c=b.new_context(viewport={'width':844,'height':390},service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:300]) if '3d' in m.text else None)
        pg.add_init_script("window.__lv=%d"%lv)
        pg.route('**/petualangan/?*',lambda r:(lambda x:r.fulfill(response=x,body=x.text().replace("function loadLevel(i){LV=","function loadLevel(i){i=window.__lv-1;LV=",1)))(r.fetch()))
        pg.goto('http://localhost:8770/petualangan/?sx=L&local=1&g=5');pg.wait_for_timeout(3500);pg.screenshot(path='/tmp/w/pp_home.png')
        pg.evaluate("document.getElementById('ptGo').click()");pg.wait_for_timeout(900);pg.evaluate("document.querySelector('#lvGrid button').click()")
        pg.wait_for_timeout(2500);pg.keyboard.down('d');pg.wait_for_timeout(500);pg.keyboard.press('w');pg.wait_for_timeout(200);pg.screenshot(path=f'/tmp/w/pp_{lv}.png');print(lv,er[:3],flush=True);c.close()
