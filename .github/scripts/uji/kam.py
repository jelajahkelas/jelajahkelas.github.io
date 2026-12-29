from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def buka(lv,w,h,n=2):
        c=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=w<1200,is_mobile=w<1200);pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.route('**/petualangan/?*',lambda r:(lambda x:r.fulfill(response=x,body=x.text().replace("function loadLevel(i){LV=","function loadLevel(i){i=%d;LV="%(lv-1),1)))(r.fetch()))
        pg.goto('http://localhost:8770/petualangan/?sx=L&local=1&g=5');pg.wait_for_timeout(2500)
        if n>2:pg.evaluate("document.getElementById('ptBack').click()");pg.wait_for_timeout(400);pg.evaluate(f"document.querySelector('.np [data-n=\"{n}\"]').click()");pg.wait_for_timeout(500)
        pg.evaluate("document.getElementById('ptGo').click()");pg.wait_for_timeout(800);pg.evaluate("document.querySelector('#lvGrid button').click()");pg.wait_for_timeout(5000);return c,pg,er
    c,pg,er=buka(1,800,360);pg.screenshot(path='/tmp/w/k1.png');pg.keyboard.down('d');pg.wait_for_timeout(2500);pg.screenshot(path='/tmp/w/k2.png');pg.wait_for_timeout(6000);pg.keyboard.up('d');pg.wait_for_timeout(2500);pg.screenshot(path='/tmp/w/k3.png');print(er);c.close()
    for i,(lv,w,h,n) in enumerate([(24,800,360,2),(9,800,360,4),(5,1280,720,2),(1,390,760,2)]):
        c,pg,er=buka(lv,w,h,n);pg.screenshot(path=f'/tmp/w/k{4+i}.png');print(lv,er,flush=True);c.close()
