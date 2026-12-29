from playwright.sync_api import sync_playwright as P
def bersih(pg):pg.evaluate("[...document.querySelectorAll('body *')].filter(e=>/^Pasang aplikasi JELAS/.test(e.textContent.trim())&&getComputedStyle(e).position==='fixed').forEach(e=>e.remove());closeModal&&closeModal()");pg.wait_for_timeout(200)
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':390,'height':800},service_workers='block',has_touch=True,is_mobile=True);pg=c.new_page();er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:200]));s=lambda n:(bersih(pg),pg.screenshot(path=f'/tmp/w/au_{n}.png'))
    pg.goto('http://localhost:8770/');pg.wait_for_timeout(3000)
    pg.evaluate("""()=>{P=newProfile({name:'Uji Coba',cls:'k5'});P.gender='L';P.gems=340;P.xp=520;P.avatar=avNorm({v:3,hair:'topi',hc:'h16',shirt:'hoodie',cc:'c3',bw:'celana',body:'sedang',skin:'s3',bg:'b2'});document.querySelectorAll('.onb').forEach(e=>e.hidden=true);try{afterLogin()}catch(e){};ensureDay()}""");pg.evaluate("document.querySelectorAll('.onb').forEach(e=>e.hidden=true);closeModal()");pg.wait_for_timeout(8000);s('01learn')
    pg.evaluate("scrollBy(0,700)");pg.wait_for_timeout(600);s('02learn2')
    for i,t in enumerate(['smod','team','league','quest','shop','profile']):
        pg.evaluate(f"try{{go('{t}')}}catch(e){{}}");pg.evaluate("scrollTo(0,0)");pg.wait_for_timeout(2500);s(f'1{i}{t}')
        pg.evaluate("scrollBy(0,720)");pg.wait_for_timeout(700);s(f'1{i}{t}_b')
    pg.evaluate("window.__qs=unitQs(SUBJ().units[0],8).filter(q=>q.opts);beginRun({kind:'game',qs:__qs,mode:'kuis',title:'Uji'})");pg.wait_for_timeout(2500);s('20kuis');pg.evaluate("document.querySelector('.opt').click()");pg.wait_for_timeout(500);s('21kuis')
    pg.evaluate("[...document.querySelectorAll('button')].find(b=>/PERIKSA/i.test(b.textContent)).click()");pg.wait_for_timeout(1500);s('22periksa')
    pg.evaluate("try{game.correct=6;game.results=[true,true,true,false,true,true,true,false];finish()}catch(e){console.log(e)}");pg.wait_for_timeout(3500);s('23hasil')
    print(er);c.close()
    c=b.new_context(viewport={'width':390,'height':800},service_workers='block',has_touch=True,is_mobile=True);pg=c.new_page();pg.goto('http://localhost:8770/');pg.wait_for_timeout(3000)
    pg.evaluate("()=>{P=newProfile({name:'Guru Uji',cls:'k5'});P.teacher={name:'Guru Uji',user:'uji',school:'SD Uji',classes:[]};document.querySelectorAll('.onb').forEach(e=>e.hidden=true);document.body.classList.add('teacher');try{hydrate(document);go('learn')}catch(e){}}");pg.wait_for_timeout(4000);s('30guru')
    for i,t in enumerate(['tdash','tatt','teval','team','tset']):
        pg.evaluate(f"try{{go('{t}')}}catch(e){{}}");pg.wait_for_timeout(2000);s(f'3{i+1}{t}')
