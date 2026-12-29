import sys
from playwright.sync_api import sync_playwright as P
A=sys.argv[1:] or ['tembak','lari','balap','pancing','katak','ular','basket','buah','memori','benarsalah','susun','kelompok','urut','zona','lompat']
pc=False
if A[0]=='pc':pc=True;A=A[1:]
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for md in A:
        w,h=(1280,720) if pc else ((800,380) if md=='lompat' else (390,760))
        c=b.new_context(viewport={'width':w,'height':h},service_workers='block',device_scale_factor=1 if pc else 1.5);pg=c.new_page();er=[]
        pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.type+': '+m.text[:300]) if 'game3d' in m.text else None)
        pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
        pg.evaluate("""async()=>{P=newProfile({name:'Uji',cls:'k5'});P.gender='L';P.avatar=avNorm({v:3,hair:'topi',hc:'h16',shirt:'hoodie',cc:'c3',bw:'celana',body:'sedang',skin:'s3'});P.unlimited=true;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);avTokoh();const s=SUBJ();window.__qs=unitQs(s.units[0],8).filter(q=>q.opts);await gd3Muat()}""")
        r=pg.evaluate("""md=>{try{beginRun({kind:'game',qs:__qs,mode:md,title:'Uji'});return 'ok '+MODE+' '+!!window.GAME3D}catch(e){return ''+(e.stack||e)}}""",md);pg.wait_for_timeout(2500)
        pg.evaluate("[...document.querySelectorAll('button')].filter(b=>/MULAI|SIAP/i.test(b.textContent)&&b.offsetParent).forEach(b=>b.click())");pg.wait_for_timeout(700)
        if md in('ular','lompat','zona'):
            pg.keyboard.down('ArrowRight');pg.wait_for_timeout(1200);pg.keyboard.up('ArrowRight')
        pg.wait_for_timeout(5500 if md in('buah','lompat') else 2200);pg.screenshot(path=f'/tmp/w/g3_{md}{"_pc" if pc else ""}.png')
        print(md,r,pg.evaluate("[arc.W,arc.H,arc.state,window.GAME3D&&GAME3D.laju.mati]"),er[:3],flush=True);c.close()
