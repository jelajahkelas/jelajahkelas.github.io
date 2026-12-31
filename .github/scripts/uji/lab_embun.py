from playwright.sync_api import sync_playwright as P
from PIL import Image
import sys
vid='embun4'
with P() as p:
    b=p.chromium.launch();er=[];L=[]
    for w,h in((360,640),(820,1100)):
        g=b.new_page(viewport={'width':w,'height':h});g.on('pageerror',lambda e:er.append(str(e)[:200]));g.goto('http://localhost:8770/vidtest.html');g.add_script_tag(url='/vid-unit.js');g.wait_for_timeout(600);g.evaluate(f"JLAB.open('{vid}',{{}})");g.wait_for_timeout(2500)
        def s(k):
            f=f'/tmp/w/ul{w}_{k}.png';g.screenshot(path=f);w==360 and L.append(f)
        ck=lambda:(g.evaluate("(document.querySelector('#jlab .lbtn')||{click(){}}).click()"),g.wait_for_timeout(1000),g.evaluate("(document.querySelector('#jlab .lf')||{}).innerText"))[2]
        s('a');print(ck());g.evaluate("()=>{const r=document.querySelector('#jlab input[type=range]');r.value=100;r.dispatchEvent(new Event('input',{bubbles:true}))}");g.wait_for_timeout(300);s('b');print(ck());g.wait_for_timeout(500);g.evaluate("document.querySelector('#jlab .lbtn').click()");g.wait_for_timeout(1500);s('c')
        for i in(1,2,3):
            g.evaluate("i=>{JLAB.close&&JLAB.close()}",i)
        g.evaluate(f"JLAB.open('{vid}',{{mulai:2}})");g.wait_for_timeout(1200)
        print(w,g.evaluate("document.documentElement.scrollWidth"));g.close()
    print('galat',er)
o=Image.new('RGB',(370*len(L),640));[o.paste(Image.open(f).convert('RGB'),(i*370,0)) for i,f in enumerate(L)];o.save('/tmp/w/ul.jpg',quality=88)
