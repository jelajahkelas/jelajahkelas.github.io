# foto semua tugas: labfoto.py [id,id|-] [w] [h]
import sys
from playwright.sync_api import sync_playwright as P
a=sys.argv;ids=a[1].split(',') if len(a)>1 and a[1]!='-' else None;w=int(a[2]) if len(a)>2 else 360;h=int(a[3]) if len(a)>3 else 700
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':w,'height':h})
    er=[];pg.on('pageerror',lambda e:er.append(str(e)[:160]));pg.goto('http://localhost:8770/vidtest.html');pg.add_script_tag(url='/vid-unit.js');pg.wait_for_timeout(500);pg.evaluate("JLAB.open('saraf9',{})");pg.wait_for_timeout(4000)
    for i in ids or pg.evaluate("JLAB.list()"):
        pg.evaluate("i=>JLAB.open(i,{})",i);pg.wait_for_timeout(700)
        for T in range(12):
            if not pg.evaluate("t=>{try{JLAB._task(t);return !!document.querySelector('#jlab .lq')}catch(e){return false}}",T):break
            pg.wait_for_timeout(600);pg.screenshot(path=f'/tmp/w/lf/{i}_{T}.png')
    print('err',er[:6])
