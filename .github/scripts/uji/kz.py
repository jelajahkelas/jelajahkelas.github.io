import sys
from playwright.sync_api import sync_playwright as P
W=[(390,800,'k5',''),(390,800,'k5','malam'),(1280,760,'k5',''),(390,640,'tk-a',''),(800,380,'k8','')]
sel=[int(x) for x in sys.argv[1:]] or range(len(W))
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for i in sel:
        w,h,cls,t=W[i];c=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=w<900,is_mobile=w<900,device_scale_factor=1.5 if w<900 else 1);pg=c.new_page();er=[];nf=set()
        pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:300]) if 'kuis3d' in m.text or 'game3d' in m.text else None);pg.on('response',lambda r:nf.add(r.url) if r.status==404 else None)
        pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
        print(pg.evaluate("""([cls,t])=>{const id=(COURSE.find(c=>c.id===cls)||COURSE[0]).id;P=newProfile({name:'Uji',cls:id});P.gender='L';P.avatar=avNorm({v:3,hair:'topi',hc:'h16',shirt:'hoodie',cc:'c3',bw:'celana',body:'sedang',skin:'s3'});P.unlimited=true;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);if(t)document.documentElement.dataset.theme=t;try{afterLogin()}catch(e){};const s=SUBJ();const qs=unitQs(s.units[0],10).filter(q=>q.opts);beginRun({kind:'lesson',ui:0,ni:0,idx:0,qs,mode:'kuis',title:'Uji',subj:s});return id+' '+game.mode+' '+qs.length}""",[cls,t]))
        pg.wait_for_timeout(3500);pg.evaluate("document.querySelectorAll('.instsheet').forEach(e=>e.remove())");pg.screenshot(path=f'/tmp/w/kz{i}a.png')
        def jwb(ok):
            pg.evaluate("ok=>{const q=game.qs[game.i],bs=[...document.querySelectorAll('#opts .opt')];const k=q.opts.findIndex((o,j)=>(o===q.ans)===ok);bs[k]&&bs[k].click()}",ok);pg.wait_for_timeout(500);pg.screenshot(path=f'/tmp/w/kz{i}{"b" if ok else "d"}.png')
            pg.evaluate("[...document.querySelectorAll('button')].filter(b=>/^\\s*(PERIKSA|Periksa)/i.test(b.textContent)&&b.offsetParent&&!b.disabled).forEach(b=>b.click())");pg.wait_for_timeout(900);pg.screenshot(path=f'/tmp/w/kz{i}{"c" if ok else "e"}.png')
            pg.evaluate("[...document.querySelectorAll('button')].filter(b=>/^\\s*(LANJUT|MENGERTI)/i.test(b.textContent)&&b.offsetParent&&!b.disabled).slice(0,1).forEach(b=>b.click())");pg.wait_for_timeout(1500)
        jwb(True);jwb(False);print(i,er,nf);c.close()
