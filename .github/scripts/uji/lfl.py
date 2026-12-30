from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);er=[]
    for w,h in((360,640),(820,1100)):
        pg=b.new_page(viewport={'width':w,'height':h});pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.goto('http://localhost:8770/vidtest.html');pg.add_script_tag(url='/vid-unit.js');pg.wait_for_timeout(600);pg.evaluate("JLAB.open('fluida11',{})");pg.wait_for_timeout(5000)
        s=lambda k:pg.screenshot(path=f'/tmp/w/lf{w}_{k}.png');cek=lambda:pg.evaluate("document.querySelector('#jlab .lbtn').click()")
        st=lambda:pg.evaluate("[document.querySelector('#jlab .lf').className,document.querySelector('#jlab .lmsg').textContent]")
        rg=lambda v:pg.evaluate("v=>{const i=document.querySelector('#jlab input[type=range]');i.value=v;i.dispatchEvent(new Event('input'))}",v)
        cek();pg.wait_for_timeout(500);print(w,st())
        rg(100);pg.wait_for_timeout(300);cek();print(st());rg(67);pg.wait_for_timeout(1500);s('0');cek();pg.wait_for_timeout(500);print(st());cek();pg.wait_for_timeout(2500)
        rg(80);pg.wait_for_timeout(2500);s('1');cek();pg.wait_for_timeout(500);print(st());cek();pg.wait_for_timeout(1500);s('2')
        for a in('2','4','2'):
            pg.evaluate("a=>[...document.querySelectorAll('#jlab .ops .cd')].find(x=>x.textContent===a).click()",a);pg.wait_for_timeout(1500)
        print(st());cek();pg.wait_for_timeout(1500);s('3');pg.close()
    print(er)
