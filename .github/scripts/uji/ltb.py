from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();er=[]
    for w,h in((360,640),(820,1100)):
        pg=b.new_page(viewport={'width':w,'height':h});pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.goto('http://localhost:8770/vidtest.html');pg.add_script_tag(url='/vid-unit.js');pg.wait_for_timeout(600)
        pg.evaluate("JLAB.open('tambah1',{})");pg.wait_for_timeout(1500);n=0
        s=lambda k:pg.screenshot(path=f'/tmp/w/lt{w}_{k}.png')
        for t in range(4):
            s(f'{t}a')
            if t%2==0:
                pg.evaluate("document.querySelector('.tbo .cd').click()");pg.wait_for_timeout(700)
                for i in range(pg.evaluate("document.querySelectorAll('.tbb').length")):pg.evaluate("i=>document.querySelectorAll('.tbb')[i].click()",i)
                pg.wait_for_timeout(900);s(f'{t}b');ans=[5,0,8][t];pg.evaluate("a=>[...document.querySelectorAll('.tbo .cd')].find(x=>x.textContent==a).click()",ans)
            else:
                pg.evaluate("document.querySelectorAll('.lpi')[2].click()");pg.wait_for_timeout(300)
                for i in range([0,3,0,2][t]):
                    pg.evaluate("i=>document.querySelectorAll('.lpi')[i+1].click()",i);pg.wait_for_timeout(900)
                    if i==0:s(f'{t}b')
                    pg.wait_for_timeout(1100)
            pg.wait_for_timeout(900);s(f'{t}c');print(w,t,pg.evaluate("document.querySelector('#jlab .lf').className"));pg.evaluate("document.querySelector('#jlab .lbtn').click()");pg.wait_for_timeout(1400)
        s('z');pg.close()
    print(er)
