from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':360,'height':680},has_touch=True);pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.goto('http://localhost:8770/vidtest.html');pg.add_script_tag(url='/vid-unit.js');pg.wait_for_timeout(500);k=0
    def buka(i,t):pg.evaluate(f"JLAB.open('{i}',{{}});JLAB._task({t})");pg.wait_for_timeout(500)
    def xy(x,y):return pg.evaluate("([x,y])=>{const m=document.querySelector('#jlab svg.st').getScreenCTM();return[m.a*x+m.e,m.d*y+m.f]}",[x,y])
    def drag(a,d):
        A=xy(*a);D=xy(*d);pg.mouse.move(*A);pg.mouse.down()
        for i in range(1,9):pg.mouse.move(A[0]+(D[0]-A[0])*i/8,A[1]+(D[1]-A[1])*i/8);pg.wait_for_timeout(16)
        pg.mouse.up();pg.wait_for_timeout(300)
    def tap(x,y):pg.mouse.click(*xy(x,y));pg.wait_for_timeout(150)
    def cek(n):
        global k
        pg.click('#jlab .lbtn');pg.wait_for_timeout(450);print(n,'|',pg.inner_text('#jlab .lmsg')[:90]);pg.screenshot(path=f'/tmp/w/lf/z{k:02d}.png');k+=1
    buka('muai7',0);drag((150,860),(300,860));tap(500,985);pg.wait_for_timeout(2300);cek('rel sempit');drag((255,860),(800,860));tap(500,985);pg.wait_for_timeout(2600);cek('rel lebar')
    buka('gempa7',0);drag((900,560),(700,560));pg.wait_for_timeout(200);cek('gempa')
    buka('tekanan9',0);drag((850,1040),(200,1040));cek('pisau')
    buka('tekanan9',1);drag((187,1040),(620,1040));cek('dongkrak')
    buka('arsir7',1);tap(650,690);cek('arsir')
    buka('spldv9',1);tap(290,640);tap(380,880);cek('spldv')
    buka('spldv9',0);tap(190,330);tap(740,330);tap(260,520);tap(740,520);tap(380,880);cek('struk')
    buka('pivot7',0);drag((790,500),(330,265));cek('pivot')
    buka('bulat7',0)
    for i,v in enumerate([2,-13,-6,10]):drag((140+i*240,190),(70+(v+15)*860/30,520))
    cek('garis')
    buka('bulat7',1)
    for _ in range(3):tap(500,680);pg.wait_for_timeout(600)
    tap(620,930);cek('loncat')
    buka('rasio7',0)
    for _ in range(4):tap(500,930)
    tap(615,1145);cek('kelereng')
    buka('pecahan7',0);tap(500,860);tap(80,330);cek('pita -')
    buka('pecahan7',1);tap(500,860);tap(790,665);cek('pita +')
    buka('komputasi7',0)
    for d in 'RRUUUURR':tap({'R':660,'U':300}[d],10+750+205)
    cek('robot')
    buka('digital9',0);drag((230,530),(770,500));tap(740,840);cek('koin')
    buka('sujud7',0);pg.click('#jlab .kb >> nth=2');pg.wait_for_timeout(350);pg.screenshot(path=f'/tmp/w/lf/z{k:02d}.png');k+=1
    print(er)
