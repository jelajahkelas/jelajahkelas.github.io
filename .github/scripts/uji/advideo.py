# halaman Video admin: saringan status, daftar, popover
from playwright.sync_api import sync_playwright as P
from PIL import Image
src=open('/home/claude/jelajahkelas.github.io/.github/scripts/uji/masuk.py').read();exec(src[:src.index('S=[')])
with P() as p:
    b=p.chromium.launch();F=[]
    for W,H in((360,760),(1280,760)):
        g=b.new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:150]));g.add_init_script("window.ADMIN_WEB=1;"+STUB%'{}');g.goto('http://localhost:8770/');g.wait_for_timeout(2500)
        g.evaluate("""async()=>{const a=FB.db.doc;FB.db.doc=p=>p.startsWith('vrek/')?{get:()=>{const id=p.slice(5),m=JVID.meta().find(x=>x.id===id),N=k=>{const n={};for(let i=0;i<k;i++)n['k'+i]=1;return n},D={zat4:{n:N(17),upd:5},siklus3:{n:N(16),upd:5,minta:9,jadi:9,mp4b:2e7},salat2:{n:N(40),upd:5,minta:Date.now()-6e4},kpk5:{n:N(4)}}[id];return Promise.resolve({exists:!!D,data:()=>D})},onSnapshot:()=>()=>{}}:a(p);
          document.querySelectorAll('.onb,#auth').forEach(e=>e.hidden=true);setSession({role:'admin',uid:'u1'});FBX.admin=true;openAdmin()}""");g.wait_for_timeout(2500)
        g.evaluate("()=>{const b=[...document.querySelectorAll('[data-adsec]')].find(b=>/Video/i.test(b.textContent));b.click()}");g.wait_for_timeout(5000)
        def pot(n):
            f=f'/tmp/w/av_{W}_{n}.png';g.screenshot(path=f);F.append((W,f))
        pot(0);print(W,g.evaluate("()=>[...document.querySelectorAll('.advsar button')].map(b=>b.innerText.replace(/\\n/g,' ')+(b.getAttribute('aria-pressed')==='true'?'*':''))"),'lebar lebih',g.evaluate("document.documentElement.scrollWidth-innerWidth"))
        g.evaluate("()=>document.querySelector('[data-avf=proses]').click()");g.wait_for_timeout(300);pot(1)
        g.evaluate("()=>document.querySelector('[data-avf=kosong]').click()");g.wait_for_timeout(300);print('baris',g.evaluate("document.querySelectorAll('.advfi').length"),g.evaluate("$('#avMore')&&$('#avMore').textContent"))
        g.evaluate("()=>$('#avC').click()");g.wait_for_timeout(400);pot(2);g.evaluate("()=>document.querySelector('#pop .gpb[data-c=k5]').click()");g.wait_for_timeout(300);g.evaluate("()=>document.querySelector('[data-avf=naskah]').click()");g.wait_for_timeout(300);pot(3)
        g.evaluate("()=>document.querySelector('.advfi').click()");g.wait_for_timeout(400);pot(4);print('galat',er)
hp=[f for w,f in F if w==360];o=Image.new('RGB',(5*364,760));[o.paste(Image.open(f).convert('RGB'),(i*364,0)) for i,f in enumerate(hp)];o.save('/tmp/w/av.jpg',quality=88)
