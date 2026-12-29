from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':360,'height':700});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.goto('http://localhost:8770/vidtest.html');pg.add_script_tag(url='/vid-unit.js');pg.wait_for_timeout(500);pg.evaluate("JLAB.open('virus10',{})");pg.wait_for_timeout(5000)
    for n in ['Kapsid','DNA','Ekor','Serabut']:pg.locator('#jlab .cd',has_text=n).first.click();pg.wait_for_timeout(1300);n=='DNA' and pg.screenshot(path='/tmp/w/ll0.png')
    pg.screenshot(path='/tmp/w/ll1.png');pg.locator('#jlab button',has_text='Periksa').click();pg.wait_for_timeout(800);pg.screenshot(path='/tmp/w/ll2.png')
    pg.evaluate("JLAB._task(1)");pg.wait_for_timeout(1200);pg.locator('#jlab .cd',has_text='pecah').first.click();pg.wait_for_timeout(500);pg.screenshot(path='/tmp/w/ll3.png')
    for i,n in enumerate(['Menempel','Menyuntik','Membuat','Merakit','pecah']):
        pg.locator('#jlab .cd',has_text=n).first.click(timeout=20000);pg.wait_for_timeout(1500);pg.screenshot(path=f'/tmp/w/ll{4+i}.png');pg.wait_for_timeout(3500)
    pg.screenshot(path='/tmp/w/ll9.png');print(er)
