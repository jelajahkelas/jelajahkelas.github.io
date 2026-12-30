from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();er=[]
    for w,h in((360,640),(820,1100)):
        pg=b.new_page(viewport={'width':w,'height':h});pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.goto('http://localhost:8770/vidtest.html');pg.add_script_tag(url='/vid-unit.js');pg.wait_for_timeout(600);pg.evaluate("JLAB.open('skala6',{})");pg.wait_for_timeout(2500)
        s=lambda k:pg.screenshot(path=f'/tmp/w/ls{w}_{k}.png');cek=lambda:pg.evaluate("document.querySelector('#jlab .lbtn').click()");st=lambda:pg.evaluate("[document.querySelector('#jlab .lf').className,document.querySelector('#jlab .lmsg').textContent]")
        t=lambda n:pg.evaluate("n=>[...document.querySelectorAll('.pbn')].find(x=>x.textContent===n).click()",n)
        cek();pg.wait_for_timeout(300);print(w,st());t('Pelabuhan');pg.wait_for_timeout(400);s('0a');cek();pg.wait_for_timeout(300);print(st());t('Museum');pg.wait_for_timeout(400);s('0b');cek();pg.wait_for_timeout(400);print(st());cek();pg.wait_for_timeout(1500)
        s('1a');cek();pg.wait_for_timeout(300);print(st());pg.evaluate("()=>{const i=document.querySelector('#jlab input[type=range]');i.value=80;i.dispatchEvent(new Event('input'))}");pg.wait_for_timeout(600);s('1b');cek();pg.wait_for_timeout(300);print(st());cek();pg.wait_for_timeout(1500);s('2')
        for a in('6','5','2'):pg.evaluate("a=>[...document.querySelectorAll('#jlab .ops .cd')].find(x=>x.textContent===a).click()",a);pg.wait_for_timeout(1500)
        print(st());cek();pg.wait_for_timeout(1500);s('3');pg.close()
    print(er)
