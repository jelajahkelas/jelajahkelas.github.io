from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':844,'height':390},device_scale_factor=2,service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    pg.goto('http://localhost:8770/petualangan/?sx=L&local=1&g=5');pg.wait_for_timeout(2500);pg.screenshot(path='/tmp/w/pp0.png')
    pg.evaluate("""()=>{const c=document.createElement('canvas');c.width=1400;c.height=560;c.id='lbr';c.style.cssText='position:fixed;left:0;top:0;width:844px;z-index:99999;background:#cfeaff';document.body.append(c);const g=c.getContext('2d');PETIDS.forEach((id,r)=>['idle','run','jump','fall','push','load','joy','dead','h1','h2'].forEach((st,k)=>{g.save();g.translate(70+k*138,130+r*138);g.scale(4.6,4.6);const h=st[0]==='h'&&st.length===2;drawChar(g,id,{st:h?'idle':st,ph:1.2,t:1.3+k*.2,lk:k%3-1,hat:st==='h1'?['caping','mahkota','peci','koki'][r]:st==='h2'?['helm','pesulap','pita','koboi'][r]:'',acc:st==='h1'?'syal':st==='h2'?['jubah','sayap','kacamata','medali'][r]:''});g.restore()}))}""");pg.screenshot(path='/tmp/w/pp1.png')
    pg.evaluate("lbr.remove()")
    print(pg.evaluate("[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.id+'|'+b.textContent.slice(0,30))"),er)
