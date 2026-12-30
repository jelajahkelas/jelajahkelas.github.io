from playwright.sync_api import sync_playwright as P
from PIL import Image
with P() as p:
    b=p.chromium.launch();er=[];L=[]
    for w,h in((360,640),(820,1100)):
        g=b.new_page(viewport={'width':w,'height':h});g.on('pageerror',lambda e:er.append(str(e)[:200]));g.goto('http://localhost:8770/vidtest.html');g.add_script_tag(url='/vid-unit.js');g.wait_for_timeout(600);g.evaluate("JLAB.open('induksi12',{})");g.wait_for_timeout(2500)
        def s(k):
            f=f'/tmp/w/li{w}_{k}.png';g.screenshot(path=f);w==360 and L.append(f)
        ck=lambda:(g.evaluate("document.querySelector('#jlab .lbtn').click()"),g.wait_for_timeout(900),g.evaluate("[document.querySelector('#jlab .lf').className,document.querySelector('#jlab .lf').innerText]"))[2]
        s('a');print(ck());R=lambda v:g.evaluate("v=>{const r=document.querySelector('#jlab input[type=range]');r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}))}",v)
        R(100);g.wait_for_timeout(140);s('b');g.wait_for_timeout(900);print(ck());s('c');g.evaluate("document.querySelector('#jlab .lbtn').click()");g.wait_for_timeout(1500)
        s('d');R(100);g.wait_for_timeout(200);print(ck());g.evaluate("document.querySelector('#jlab .lbtn').click()")if False else None
        R(7);g.wait_for_timeout(200);print(ck());s('e');g.evaluate("document.querySelector('#jlab .lbtn').click()");g.wait_for_timeout(1500);s('f')
        print(g.evaluate("document.documentElement.scrollWidth"));g.close()
    print(er)
o=Image.new('RGB',(360*len(L),640));[o.paste(Image.open(f).convert('RGB'),(i*360,0)) for i,f in enumerate(L)];o.save('/tmp/w/li.jpg',quality=85)
