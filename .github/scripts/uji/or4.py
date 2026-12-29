import sys
from playwright.sync_api import sync_playwright as P
g=sys.argv[1];w=int(sys.argv[2]);h=int(sys.argv[3])
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' else None)
    pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
    pg.evaluate(f"()=>{{P=newProfile({{name:'Uji',cls:'k5'}});P.gender='{g}';P.avatar=avNorm({{v:3,hair:'{"topi" if g=="L" else "h_pashmina"}',hc:'h16',shirt:'{"hoodie" if g=="L" else "gamis"}',cc:'c3',bw:'sarung',body:'gemuk',skin:'s3',acc:'kaca_bulat'}});document.querySelectorAll('.onb').forEach(e=>e.hidden=true);spFit().intro=true;SP_GESER=(6-SP_PROG.indexOf(spProg())+{sys.argv[4]})%6;openSport(0)}}");pg.wait_for_timeout(5000)
    s=lambda n:pg.screenshot(path=f'/tmp/w/or_{g}_{n}.png')
    pg.wait_for_timeout(7000);print('tinggi isi',pg.evaluate("[document.querySelector('#sportOv').scrollHeight,innerHeight]"));s(0)
    pg.click('#spGo');pg.wait_for_timeout(2500);s(1);print(pg.evaluate("[document.querySelector('#sportOv').scrollHeight,innerHeight]"))
    pg.click('#spStart');log=[]
    for i in range(400):
        t=pg.evaluate("(()=>{const a=document.querySelector('#sportOv');return (a.querySelector('.spname')||{}).textContent+'|'+(a.querySelector('.sptime')||{}).textContent+'|'+(a.querySelector('.spbadge')||{}).textContent})()")
        if not log or log[-1]!=t:log.append(t)
        if i==22:s(2);break
        if 'Istirahat' in t and not any('Istirahat' in x for x in log[:-1]):s(3)
        if pg.query_selector('#spCam') and pg.query_selector('#spStart'):s(4);pg.click('#spStart')
        if 'Selesai' in t:s(5);break
        pg.wait_for_timeout(400)
    print(log);pg.evaluate("document.querySelector('[data-f=ok]')&&document.querySelector('[data-f=ok]').click()");pg.wait_for_timeout(800);s(6)
    pg.evaluate("openSport(0)");pg.wait_for_timeout(500);pg.click('#spSemua');pg.wait_for_timeout(2500);s(7);print(pg.evaluate("[spProg().n,JSON.stringify(P.fit.lv)]"));print(er[:8])
