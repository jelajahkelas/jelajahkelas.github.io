# selesaikan setiap percobaan sampai benar; potret keadaan awal dan akhir
import sys
from playwright.sync_api import sync_playwright as P
from PIL import Image
s=open('/tmp/w/potret.py').read();src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');b=src.index('""")',a)+4;STUB=src[a:b];i=s.index('SEED="""');SEED=s[i+8:s.index('"""',i+9)]
R="""(async()=>{const J=document.querySelector('#jlab'),R=[...J.querySelectorAll('input[type=range]')],set=(i,v)=>{R[i].value=v;R[i].dispatchEvent(new Event('input',{bubbles:true}))},T=ms=>new Promise(o=>setTimeout(o,ms)),btn=t=>[...J.querySelectorAll('.lhtml .cd')].find(b=>b.textContent.includes(t)),tap=(sel)=>{const e=J.querySelector(sel);e.dispatchEvent(new MouseEvent('click',{bubbles:true}))},cek=()=>J.querySelector('.lbtn').click(),ok=()=>J.querySelector('.lf').classList.contains('ok');%s
if(!ok()&&!J.querySelector('.lf').classList.contains('auto')){await T(150);cek()}await T(350);return [ok(),J.querySelector('.lmsg').innerText.slice(0,90)]})()"""
A={('statis12',0):"tap('g[data-i=\"1\"]')",('statis12',1):"set(0,33)",('statis12',2):"set(0,60)",
('aturan1',0):"for(const b of J.querySelectorAll('.hlm b')){b.click();await T(30)}await T(700)",
('kuman1',0):"btn('Sabun').click();const A=J.querySelector('.cuc'),r=A.getBoundingClientRect();const ev=(t,x,y)=>A.dispatchEvent(new PointerEvent(t,{bubbles:true,clientX:r.left+r.width*x/100,clientY:r.top+r.height*y/100}));ev('pointerdown',50,18);for(let y=12;y<80;y+=6)for(let x=15;x<85;x+=6)ev('pointermove',x,y);ev('pointerup',50,50);await T(200);btn('Bilas').click();await T(900)",
('seni1',0):"for(const[a,b]of[['Merah','Kuning'],['Merah','Biru'],['Biru','Kuning']]){btn(a).click();btn(b).click();await T(1500)}",
('pecahan2',0):"set(0,50)",('pecahan2',1):"tap('path[data-i=\"0\"]')",('pecahan2',2):"for(let i=0;i<8;i++)tap(`g[data-i=\"${i%2}\"]`)",('pecahan2',3):"tap('path[data-i=\"0\"]');tap('path[data-i=\"1\"]')",
('salat2',0):"for(const j of [5,12.5,16,18.3,20.5]){set(0,(j-3)/19*100);btn('waktunya').click();await T(900)}",
('gizi3',0):"for(const n of ['Nasi','Telur','Bayam','Pisang'])btn(n).click()",
('siklus3',0):"for(const h of [24,2,31]){set(0,h/32*100);btn('Ini dia').click();await T(900)}",
('pancasila3',0):"tap('g[data-i=\"1\"]')",('pancasila3',1):"for(let i=0;i<5;i++){tap(`g[data-i=\"${i}\"]`);await T(80)}",
('pecahan4',0):"set(0,10)",('pecahan4',1):"for(let i=0;i<4;i++)tap(`rect[data-i=\"${i}\"]`)",('pecahan4',3):"for(let i=0;i<4;i++)tap(`rect[data-i=\"${i}\"]`)",
('jam4',0):"set(0,25)",('jam4',1):"set(0,37.5)",('jam4',2):"set(0,56)",('jam4',3):"set(0,69)",
('kpk5',0):"for(let i=0;i<3;i++)btn('Andi').click();for(let i=0;i<2;i++)btn('Budi').click()",('kpk5',1):"set(0,43)",('kpk5',2):"for(let i=0;i<3;i++)btn('Biru').click();for(let i=0;i<2;i++)btn('Jingga').click()",
('sudut5',0):"set(0,25)",('sudut5',1):"set(0,36)",('sudut5',2):"set(0,9)",('sudut5',4):"set(0,65)",
('bumi5',0):"for(const v of [40,97,8]){set(0,v);btn('Sudah').click();await T(900)}",('bumi5',1):"set(0,80);btn('hujan').click();await T(2700)",
('volume6',0):"set(0,60);set(1,50);set(2,25)",('volume6',1):"set(0,40);set(1,75);set(2,50)",('volume6',2):"for(let i=0;i<3;i++){btn('Tuang').click();await T(1100)}btn('1/3').click()",
('kalipecahan6',0):"set(0,33);set(1,50)",('kalipecahan6',1):"set(0,75);set(1,67)",
('bagipecahan6',0):"for(let i=0;i<6;i++)btn('＋').click()",('bagipecahan6',1):"for(let i=0;i<6;i++)btn('＋').click()"}
W,H=(int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '360x640').split('x'));F=[]
with P() as p:
    g=p.chromium.launch().new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2500);g.evaluate(SEED)
    g.evaluate("()=>{instOffer=()=>{};APP.profiles=__mk();P=APP.profiles[1];APP.cur=P.id;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);afterLogin()}");g.wait_for_timeout(1000);g.evaluate("()=>labLoad()");g.wait_for_timeout(1500)
    for (v,t),js in A.items():
        g.evaluate("v=>JLAB.open(v,{})",v);g.evaluate("t=>JLAB._task(t)",t);g.wait_for_timeout(500)
        f=f'/tmp/w/l17_{v}_{t}a.png';g.screenshot(path=f);F.append(f)
        ov=g.evaluate("()=>{const b=document.querySelector('#jlab .lhtml');return b?b.scrollHeight-b.clientHeight:0}")
        r=g.evaluate(R%js);g.wait_for_timeout(100);f=f[:-5]+'b.png';g.screenshot(path=f);F.append(f)
        if not r[0] or ov>4:print('!!' if not r[0] else 'gulir',v,t+1,r,'lebih',ov)
        g.evaluate("()=>JLAB.close()")
    print(len(A),'percobaan, galat',er[:3])
n=12
for q in range(0,len(F),n):
    o=Image.new('RGB',(n*(W//2+4),H//2),'#222');[o.paste(Image.open(f).convert('RGB').resize((W//2,H//2)),(k*(W//2+4),0)) for k,f in enumerate(F[q:q+n])];o.save(f'/tmp/w/L17_{q//n}.jpg',quality=88)
