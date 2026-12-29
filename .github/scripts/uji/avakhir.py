from playwright.sync_api import sync_playwright as P
with P() as p:
  for mode in('3d','datar'):
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] if mode=='3d' else ['--disable-gpu','--disable-3d-apis']);c=b.new_context(viewport={'width':360,'height':640},device_scale_factor=1.5,service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' and 'TUNNEL' not in m.text else None)
    pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500);s=lambda n:pg.screenshot(path=f'/tmp/w/ak_{mode}_{n}.png')
    pg.evaluate("()=>{P=newProfile({name:'Uji',cls:'k5',gender:'P'});APP.profiles=[P];P.gender='P';P.gems=100;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);ensureDay();go('profile');openAvatarEditor()}");pg.wait_for_timeout(7000);s(0)
    pg.click('#avEd [data-t="body"]');pg.wait_for_timeout(9000);s(1);pg.click('#avEd [data-id="berisi"]');pg.click('#avEd [data-t="shirt"]');pg.click('#avEd [data-id="batik"]');pg.wait_for_timeout(1000);pg.click('#avSave');pg.wait_for_timeout(800)
    pg.get_by_text('Ya, beli',exact=False).last.click();pg.wait_for_timeout(5000);s(2);print(mode,pg.evaluate("JSON.stringify([P.avatar,P.avOwned,P.gems,document.querySelector('#avEd').hidden])"))
    if mode=='3d':
        pg.evaluate("go('shop')");pg.wait_for_timeout(2500);s(3)
        pg.evaluate("(()=>{spFit().intro=true;openSport(0)})()");pg.wait_for_timeout(6000);s(4)
        pg.evaluate("document.querySelectorAll('.onb').forEach(e=>e.hidden=true)")
        print(pg.evaluate("['hat','fro','straight01','hijab','peci'].map(h=>avNorm({v:2,hair:h,shirt:'blazerAndShirt',acc:'kurt'},'P').hair+'/'+avNorm({hair:h}).hair).join()"))
    print(er[:6]);b.close()
