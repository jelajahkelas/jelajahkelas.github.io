# jendela video admin: keadaan tombol "Buat video / sedang dibuat / unduh"
from playwright.sync_api import sync_playwright as P
from PIL import Image
src=open('/home/claude/jelajahkelas.github.io/.github/scripts/uji/masuk.py').read();exec(src[:src.index('S=[')])
with P() as p:
    g=p.chromium.launch().new_page(viewport={'width':360,'height':760});er=[];g.on('pageerror',lambda e:er.append(str(e)[:150]));g.add_init_script(STUB%'{}');g.goto('http://localhost:8770/');g.wait_for_timeout(3000)
    g.evaluate("()=>new Promise((o,n)=>{const s=document.createElement('script');s.src='vid.js?v='+VID_V;s.onload=o;s.onerror=n;document.head.appendChild(s)})")
    F=[]
    g.evaluate("()=>{window.tourAsk=()=>false;ADV.meta=JVID.meta();window.advDraw0=1;const m=ADV.meta.find(x=>x.id==='zat4');const c=COURSE.find(c=>c.id===m.unit.c),s=c.subjects.find(s=>s.id===m.unit.s),ui=s.units.findIndex(u=>u.t===m.unit.t);window.__b=x=>{const n={};for(let i=0;i<m.n-(x.krg||0);i++)n['k'+i]=1;ADV.pub.zat4=x.ai?1:0;ADV.st.zat4=Object.assign({n,upd:5},x);try{advPop(c,s,ui)}catch(e){console.error(e);throw e}}}")
    for i,x in enumerate(["{krg:3}","{}","{minta:Date.now()-3e5}","{minta:10,jadi:10,mp4b:21e6}","{minta:10,jadi:10,mp4b:21e6,ai:1}","{kirim:6,done:6,terbit:7,ai:1,minta:10,jadi:10,mp4b:21e6}","{kirim:6,done:6,terbit:7,balik:9,ai:1}"]):
        g.evaluate("()=>__b(%s)"%x);g.wait_for_timeout(500);f=f'/tmp/w/mt{i}.png';g.screenshot(path=f);F.append(f);print(x,g.evaluate("()=>[...document.querySelectorAll('#mbox .advbtns>*')].map(e=>e.innerText.replace(/\\n/g,' '))"),g.evaluate("document.querySelector('#mbox .sub').innerText"))
    print(g.evaluate("()=>{__b({minta:10,jadi:10,mp4b:21e6});return document.querySelector('.advdl').href}"),'galat',er)
o=Image.new('RGB',(7*364,760));[o.paste(Image.open(f).convert('RGB'),(i*364,0)) for i,f in enumerate(F)];o.save('/tmp/w/mt.jpg',quality=88)
