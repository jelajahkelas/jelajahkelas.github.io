from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':412,'height':860},device_scale_factor=2)
    pg.goto('http://localhost:8770/index.html');pg.wait_for_timeout(3500)
    pg.evaluate("()=>{P=newProfile({name:'Siswa',cls:'k9',subj:'ipa',goal:20,color:'#3D8BFF',gender:'l'});P.subj.k9='ipa';progOf().done=NODES.length*4+1;document.querySelectorAll('.onb,#boot,.modal').forEach(x=>{x.hidden=true;x.style.display='none'});const s=document.createElement('style');s.textContent='.mascot,.pz,[data-mascot],.uli{visibility:hidden!important}';document.head.appendChild(s);renderPath()}");pg.wait_for_timeout(600)
    for tr in range(12):
        pg.evaluate("startNode(4,0)");pg.wait_for_timeout(1500)
        if pg.locator('.opt').count()==4:break
        pg.evaluate("(document.querySelector('.back')||{click(){}}).click()");pg.wait_for_timeout(700)
        pg.evaluate("renderPath()");pg.wait_for_timeout(300)
    t=pg.evaluate("document.body.innerText.slice(0,400)");print(t)
    key={'asam':'asam','basa':'basa','netralisasi':'netralisasi','eksoterm':'eksoterm','dinaikkan':'dinaikkan'}
    ans='netralisasi' if 'garam dan air' in t else 'eksoterm' if 'melepaskan kalor' in t else 'dinaikkan' if 'Laju reaksi' in t else 'basa' if 'biru' in t else 'asam'
    print(ans);pg.screenshot(path='q0.png')
    import re
    pg.locator('.opt',has_text=re.compile(ans+'$')).first.click();pg.wait_for_timeout(300);pg.screenshot(path='q1.png')
    pg.locator('button',has_text=re.compile('^Periksa$',re.I)).first.click();pg.wait_for_timeout(1300);pg.screenshot(path='q2.png')
    for lab,i,n in(('saraf9',3,'lab1'),('dunia9',0,'lab2')):
        g=b.new_page(viewport={'width':412,'height':860},device_scale_factor=2);g.goto('http://localhost:8770/vidtest.html');g.wait_for_timeout(500);g.evaluate(f"JLAB.open('{lab}',{{}})");g.wait_for_timeout(5000);g.evaluate(f"JLAB._task({i})");g.wait_for_timeout(1500);g.screenshot(path=n+'.png')
    for v,t,n in(('bumi6',20,'v1'),('reaksi9',30,'v2'),('pecahan4',34,'v3')):
        g=b.new_page(viewport={'width':412,'height':860},device_scale_factor=2);g.goto('http://localhost:8770/vidtest.html');g.wait_for_timeout(500);g.evaluate(f"JVID.open('{v}',{{rec:true}})");g.wait_for_selector('#jvid canvas',timeout=30000);g.wait_for_timeout(1200);g.evaluate(f"JVID._seek({t})");g.wait_for_timeout(200);g.screenshot(path=n+'.png')
