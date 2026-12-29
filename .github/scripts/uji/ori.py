import sys
from playwright.sync_api import sync_playwright as P
A=sys.argv[2:] or ['tembak','lari','balap','pancing','katak','ular','basket','buah','memori','benarsalah','susun','kelompok','urut','zona','lompat','kuis']
UK={'p':(390,760),'l':(800,360),'t':(820,1100),'pc':(1280,720)};k=sys.argv[1]
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for md in A:
        w,h=UK[k];hp=k!='pc'
        c=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=hp,is_mobile=hp,device_scale_factor=1);pg=c.new_page();er=[]
        pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('console',lambda m:er.append(m.text[:200]) if 'game3d' in m.text else None)
        pg.goto('http://localhost:8770/');pg.wait_for_timeout(1800)
        pg.evaluate("""async md=>{P=newProfile({name:'Uji',cls:'k5'});P.gender='L';P.avatar=avNorm({v:3,hair:'topi',hc:'h16',shirt:'hoodie',cc:'c3',bw:'celana',body:'sedang',skin:'s3'});P.unlimited=true;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);avTokoh();const s=SUBJ();window.__qs=unitQs(s.units[0],20).filter(q=>q.opts&&q.opts.length==4).slice(0,8);const G=await gd3Muat();beginRun({kind:'game',qs:__qs,mode:md,title:'Uji'})}""",md)
        pg.wait_for_timeout(1300);pg.evaluate("[...document.querySelectorAll('button')].filter(b=>/MULAI|SIAP/i.test(b.textContent)&&b.offsetParent).forEach(b=>b.click())");pg.wait_for_timeout(2600)
        pg.screenshot(path=f'/tmp/w/o_{k}_{md}.png');print(k,md,pg.evaluate("[arc.W,arc.H,document.body.className.slice(0,90),document.documentElement.scrollHeight>innerHeight+4]"),er[:2],flush=True);c.close()
