from playwright.sync_api import sync_playwright as P
src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');STUB=src[a:src.index('""")',a)+4]
with P() as p:
    g=p.chromium.launch().new_context(viewport={'width':390,'height':844},service_workers='block').new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:200]));exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2800)
    g.evaluate("()=>{document.querySelectorAll('.onb').forEach(e=>e.hidden=true);P=newProfile({name:'Budi',cls:'k5'});P.gender='L';P.streak=4;P.lastDay=dayKey();APP.profiles=[P];afterLogin()}");g.wait_for_timeout(2500);g.evaluate("closeModal();openStreak('me')");g.wait_for_timeout(900);g.screenshot(path='/tmp/w/ap1.png')
    g.evaluate("()=>{$('#skX').click();const d=document.createElement('div');d.id='uji';d.style='position:fixed;inset:0;background:#fff;z-index:9999';d.innerHTML=`<div class=\"done\" style=\"text-align:center;padding-top:60px\"><span class=\"bigflame\" style=\"display:inline-block\">${ICONS.flame}</span><div class=\"bignum\">4</div><h2>hari beruntun!</h2></div><div class=\"fsflame\">${ICONS.flame}</div>`;document.body.appendChild(d);hydrate(d)}");g.wait_for_timeout(900);g.screenshot(path='/tmp/w/ap2.png');print(g.evaluate("[...document.querySelectorAll('#uji image')].map(e=>e.getAttribute('href'))"))
from PIL import Image
o=Image.new('RGB',(790,844));[o.paste(Image.open(f'/tmp/w/ap{i}.png').convert('RGB'),((i-1)*400,0)) for i in(1,2)];o.save('/tmp/w/AP.jpg')
