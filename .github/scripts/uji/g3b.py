from playwright.sync_api import sync_playwright as P
SET="""async md=>{P=newProfile({name:'Uji',cls:'k5'});P.gender='L';P.unlimited=true;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);const s=SUBJ();const Q=unitQs(s.units[0],60).filter(q=>q.opts&&q.opts.length==4);Q.sort((a,b)=>String(b.q).length-String(a.q).length);window.__qs=Q.slice(0,8);try{await gd3Muat()}catch(e){};beginRun({kind:'game',qs:__qs,mode:md,title:'Uji'});}"""
J={'tembak':"{const t=M.targets.find(t=>t.i==K);M.down(t.x+t.w/2,t.y+M.th/2)}",'pancing':"{const f=M.fish.find(f=>f.i==K);f.x=arc.W/2;f.y=arc.H*.5;M.bx=arc.W/2;M.hs='down'}",'katak':"M.jumpTo(M.pads.find(p=>p.i==K))",'basket':"M.throwTo(M.hoops.find(h=>h.i==K))",'buah':"{const f=M.fr.find(f=>f.i==K);f.t=M.T*.4;M.slice(f)}",'memori':"M.phase='pick';M.choose(M.cards.find(c=>c.i==K))",'lari':"M.choose(M.btns.find(b=>b.k==K))",'zona':"{const z=M.zones.find(z=>z.i==K);M.p.x=z.x+z.w/2;M.p.y=z.y+z.h/2}",'balap':"arcResolve(K)",'ular':"{const f=M.fruits.find(f=>f.i==K);M.wait=false;M.grace=0;M.w.x=f.x-8;M.w.y=f.y}",'kelompok':"{const c=M.cards.find(c=>c.i==K);M.place(c,M.bins[1])}",'urut':"M.tap(M.cards.find(c=>c.k==0))"}
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for ok in(1,0):
        for md in J:
            c=b.new_context(viewport={'width':390,'height':760},service_workers='block');pg=c.new_page();er=[]
            pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:300]) if 'game3d' in m.text else None)
            pg.goto('http://localhost:8770/');pg.wait_for_timeout(2000);pg.evaluate(SET,md);pg.wait_for_timeout(1500)
            pg.evaluate("[...document.querySelectorAll('button')].filter(b=>/MULAI/i.test(b.textContent)&&b.offsetParent).forEach(b=>b.click())");pg.wait_for_timeout(1500)
            pg.evaluate("ok=>{const K=ok?arc.ci:(arc.ci+1)%3;"+J[md]+"}",ok);pg.wait_for_timeout(900)
            pg.screenshot(path=f'/tmp/w/j{ok}_{md}.png');print(ok,md,pg.evaluate("[arc.state,arc.picked,arc.ci,GAME3D.laju.mati]"),er[:3],flush=True);c.close()
    # tanpa webgl
    c=b.new_context(viewport={'width':390,'height':760},service_workers='block');c.add_init_script("const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/.test(t)?null:g.call(this,t,...a)}")
    pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.goto('http://localhost:8770/');pg.wait_for_timeout(2000);pg.evaluate(SET,'katak');pg.wait_for_timeout(1500);pg.screenshot(path='/tmp/w/j_nogl.png');print('nogl',pg.evaluate("!!window.GAME3D"),er)
    print(pg.evaluate("[...document.querySelectorAll('#qcard *')].filter(e=>e.scrollHeight>e.clientHeight+6&&e.clientHeight>20&&getComputedStyle(e).overflowY!='visible').map(e=>[e.id,e.className,e.clientHeight,e.scrollHeight,getComputedStyle(e).overflowY])"))
