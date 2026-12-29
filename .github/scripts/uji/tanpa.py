from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':390,'height':800},device_scale_factor=1.5,service_workers='block');pg=c.new_page();er=[];nf=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('response',lambda r:nf.append(r.url) if r.status==404 else None)
    pg.goto('http://localhost:8770/');pg.wait_for_timeout(700);s=lambda n:pg.screenshot(path=f'/tmp/w/tp_{n}.png');s('00boot');pg.wait_for_timeout(2500)
    pg.evaluate("()=>{const x=document.createElement('div');x.id='uji';x.className='onb';x.style.zIndex=99999;x.innerHTML='<div class=\"onbin dwel\"><div class=\"dmid\"><div class=\"mascot dmas big\" data-mascot data-mood=\"happy\"></div><h1 class=\"dlogo\">jelas</h1></div></div>';document.body.append(x);hydrate(x)}");pg.wait_for_timeout(500);s('01masuk');pg.evaluate("uji.remove()")
    print(pg.evaluate("""()=>{P=newProfile({name:'Uji',cls:'k5'});P.gender='L';P.petV=0;P.pets=['uli','harimau','merak'];P.owned={cap:['ink','gold'],body:['purple']};P.pet='harimau';P.gems=100;P.avatar=avNorm({v:3,hair:'topi',hc:'h16',shirt:'hoodie',cc:'c3',bw:'celana',body:'sedang',skin:'s3',bg:'b2'});document.querySelectorAll('.onb').forEach(e=>e.hidden=true);try{afterLogin()}catch(e){console.log(e)};const g=P.gems;ensureDay();return [g,P.gems,P.pet,P.pets,P.owned,P.petV]}"""))
    pg.evaluate("document.querySelectorAll('.onb').forEach(e=>e.hidden=true);closeModal()");pg.wait_for_timeout(9000);s('02jalur')
    for i in range(3):
        pg.evaluate("scrollBy(0,900)");pg.wait_for_timeout(700);s(f'03jalur{i}')
    for t in['shop','profile','team','quest','league']:
        pg.evaluate(f"try{{go('{t}')}}catch(e){{console.log(e)}}");pg.wait_for_timeout(1500);s('04'+t)
    pg.evaluate("go('learn');quitAsk&&openModal(`<div class=\"done\"><div class=\"mascot\" data-mascot data-mood=\"happy\"></div><h2 class=\"gold\">Hebat!</h2></div><div class=\"mascot\" data-mascot data-mood=\"sad\" style=\"width:110px;margin:0 auto\"></div>`)");pg.evaluate("hydrate(document)");pg.wait_for_timeout(6000);s('05selesai');pg.evaluate("closeModal()")
    pg.evaluate("uhOpen()");pg.wait_for_timeout(1200);s('06antar');pg.evaluate("uhLevel(0)");pg.wait_for_timeout(5000);s('07antar')
    pg.evaluate("(document.querySelector('#uhOv')||{}).hidden=true")
    pg.evaluate("rkAjakCard&&openModal(rkAjakCard())");pg.wait_for_timeout(800);s('08ajak');pg.evaluate("closeModal();startAdv&&0") if False else None
    print('galat',er);print('404',set(nf))
