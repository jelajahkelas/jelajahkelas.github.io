from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':800,'height':390},service_workers='block');pg=c.new_page();er=[];nf=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('response',lambda r:nf.append(r.url) if r.status==404 else None)
    pg.goto('http://localhost:8770/');pg.wait_for_timeout(3000)
    pg.evaluate("()=>{P=newProfile({name:'Uji',cls:'k5'});P.gender='P';P.avatar=avNorm({v:3,hair:'h_panjang',hc:'h10',shirt:'gamis',cc:'c5',body:'sedang',skin:'s2'});document.querySelectorAll('.onb').forEach(e=>e.hidden=true);window.TC=document.createElement('canvas');TC.width=800;TC.height=390;TC.style.cssText='position:fixed;inset:0;z-index:99999;background:#bfe8ff';document.body.append(TC);avTokoh()}")
    pg.wait_for_timeout(9000);print(pg.evaluate("[AVT.ok,(avTokoh()||{}).naturalWidth]"));pg.wait_for_timeout(600)
    pg.evaluate("()=>{const x=TC.getContext('2d');avTokoh();[0,1,2,3].forEach(i=>{x.fillStyle='#5a3';x.fillRect(0,300,800,90);uhTokoh(x,80+i*90,300,28,i*.4,i?'walk':'idle',i*.8,1)});const G=Object.values(typeof GAMES!=='undefined'?{}:{});}")
    # tokoh petualangan blok
    print(pg.evaluate("""()=>{const x=TC.getContext('2d');let o=null;for(const k of Object.keys(window))if(window[k]&&window[k].drawHero)o=k;try{const g=(typeof ARC!=='undefined'?ARC:{});for(const k in g)if(g[k]&&g[k].drawHero){g[k].hh=60;g[k].G=300;g[k].hero={x:0,y:0,vx:1,vy:0,run:20,face:1,onPlat:0};g[k].drawHero(x,560,300);g[k].hero.y=-60;g[k].hero.vy=-3;g[k].hero.face=-1;g[k].drawHero(x,680,240);return k}}catch(e){return ''+e}return o}"""))
    pg.screenshot(path='/tmp/w/s_game.png');print(er,set(nf))
