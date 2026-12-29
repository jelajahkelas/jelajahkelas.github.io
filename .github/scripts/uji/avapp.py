import sys
from playwright.sync_api import sync_playwright as P
g=sys.argv[1];w=int(sys.argv[2]);h=int(sys.argv[3]);guru=len(sys.argv)>4
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:200]) if m.type in('error','warning') and 'GPU' not in m.text else None)
    pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
    old={'L':"{v:2,skin:'s3',hair:'shortCurly',hc:'h2',brow:'angry',eyes:'hearts',mouth:'tongue',acc:'round',shirt:'graphicShirt',cc:'c3',gfx:'deer',bg:'b2'}",'P':"{v:2,skin:'s2',hair:'hijab',hc:'h10',brow:'default',eyes:'happy',mouth:'smile',acc:'prescription01',shirt:'collarAndSweater',cc:'c5',gfx:'bear',bg:'bintang'}"}[g]
    print(pg.evaluate(f"()=>{{P=newProfile({{name:'Uji',cls:'k5'}});APP.profiles=[P];P.gender='{g}';P.gems=100;P.avatar={old};P.avOwned=['brow:angry','eyes:hearts','mouth:tongue','acc:round','shirt:graphicShirt','gfx:deer','hair:shortCurly','hc:h10','hair:bob'];document.querySelectorAll('.onb').forEach(e=>e.hidden=true);{'document.body.classList.add(\"teacher\");' if guru else ''}ensureDay();return JSON.stringify([P.avatar,P.avOwned,P.gems])}}"))
    s=lambda n:pg.screenshot(path=f'/tmp/w/ap_{g}{w}_{n}.png')
    pg.evaluate("go('profile')");pg.wait_for_timeout(700);s(0);pg.wait_for_timeout(9000);s(1)
    pg.evaluate("openAvatarEditor()");pg.wait_for_timeout(9000);s(2)
    def tab(t,n,ms=8000):
        pg.click(f'#avEd [data-t="{t}"]');pg.wait_for_timeout(ms);s(n)
    tab('shirt',3);pg.click('#avEd [data-id="pramuka"]');pg.wait_for_timeout(5000);tab('bw',4);pg.click('#avEd [data-hc="k6"]');tab('pose',5);pg.click('#avEd [data-id="lambai"]');pg.wait_for_timeout(3000)
    if g=='P':tab('mt',6);pg.click('#avEd [data-id="bunga"]');pg.wait_for_timeout(4000)
    else:tab('acc',6);pg.click('#avEd [data-id="headphone"]');pg.wait_for_timeout(4000)
    s(7);print('biaya',pg.evaluate("document.querySelector('#avSave').textContent"));pg.click('#avSave');pg.wait_for_timeout(1500);s(8);pg.evaluate("[...document.querySelectorAll('#mbox button')].filter(b=>/beli|ya/i.test(b.textContent)).slice(-1)[0]?.click()");pg.wait_for_timeout(7000);s(9)
    print(pg.evaluate("JSON.stringify([P.avatar,P.avOwned,P.gems])"));print(pg.evaluate("[document.querySelectorAll('svg[data-a3]').length,document.documentElement.scrollWidth,innerWidth]"));print(er[:8])
