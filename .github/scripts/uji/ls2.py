from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();er=[]
    for w,h in((360,640),(820,1100)):
        g=b.new_page(viewport={'width':w,'height':h});g.on('pageerror',lambda e:er.append(str(e)[:200]));g.goto('http://localhost:8770/vidtest.html');g.add_script_tag(url='/vid-unit.js');g.wait_for_timeout(600);g.evaluate("JLAB.open('simpan2',{})");g.wait_for_timeout(1500)
        s=lambda k:g.screenshot(path=f'/tmp/w/ls{w}_{k}.png')
        for t in range(4):
            s(f'{t}a')
            if t%2==0:
                for i in range(10):g.evaluate("document.querySelector('.ldl:not(.k)').click()")
                g.wait_for_timeout(500);s(f'{t}k');g.wait_for_timeout(1700);s(f'{t}b')
                print(g.evaluate("[document.querySelectorAll('.ldl').length,document.querySelectorAll('.ldg').length]"))
                if t==0:g.evaluate("[...document.querySelectorAll('.ldo .cd')].find(x=>x.textContent=='32').click()");g.wait_for_timeout(300);print(g.evaluate("document.querySelector('#jlab .lf').innerText"))
                g.evaluate("a=>[...document.querySelectorAll('.ldo .cd')].find(x=>x.textContent==a).click()",['42','','32'][t])
            else:
                for i,a in enumerate({1:['3','1','7'],3:['4','1','8']}[t]):
                    g.evaluate("a=>[...document.querySelectorAll('.sso .cd')].find(x=>x.textContent==a).click()",a);g.wait_for_timeout(900)
                    if i==1:s(f'{t}b')
            g.wait_for_timeout(900);s(f'{t}c');print(w,t,g.evaluate("[document.querySelector('#jlab .lf').className,document.documentElement.scrollWidth]"));g.evaluate("document.querySelector('#jlab .lbtn').click()");g.wait_for_timeout(1400)
        s('z');g.close()
    print('ERR',er)
from PIL import Image
L=['0a','0k','0b','0c','1a','1b','1c','z'];o=Image.new('RGB',(360*4,640*2));[o.paste(Image.open(f'/tmp/w/ls360_{k}.png').convert('RGB'),(i%4*360,i//4*640)) for i,k in enumerate(L)];o.save('/tmp/w/ls.jpg',quality=85)
