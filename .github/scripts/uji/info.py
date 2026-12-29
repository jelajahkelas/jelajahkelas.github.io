import sys
from playwright.sync_api import sync_playwright as P
A=['tembak','lari','balap','pancing','katak','ular','basket','buah','memori','benarsalah','susun','kelompok','urut','zona','lompat','kuis']
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for md in A:
        w,h=(800,380) if md=='lompat' else (390,760)
        c=b.new_context(viewport={'width':w,'height':h},service_workers='block',device_scale_factor=1.5);pg=c.new_page();er=[]
        pg.on('pageerror',lambda e:er.append(str(e)[:200]))
        pg.goto('http://localhost:8770/');pg.wait_for_timeout(2000)
        pg.evaluate("""async md=>{P=newProfile({name:'Uji',cls:'k5'});P.gender='L';P.avatar=avNorm({v:3,hair:'topi',hc:'h16',shirt:'hoodie',cc:'c3',bw:'celana',body:'sedang',skin:'s3'});P.unlimited=true;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);avTokoh();const s=SUBJ();window.__qs=unitQs(s.units[0],12).filter(q=>q.opts&&q.opts.length==4).slice(0,8);const G=await gd3Muat();window.__R=(await import('./game3d.js?v=2')).ren();beginRun({kind:'game',qs:__qs,mode:md,title:'Uji'})}""",md)
        pg.wait_for_timeout(1500);pg.evaluate("[...document.querySelectorAll('button')].filter(b=>/MULAI|SIAP/i.test(b.textContent)&&b.offsetParent).forEach(b=>b.click())");pg.wait_for_timeout(3500)
        pg.screenshot(path=f'/tmp/w/i_{md}.png');print(md,pg.evaluate("[__R.info.render.calls,__R.info.render.triangles]"),er[:2],flush=True);c.close()
