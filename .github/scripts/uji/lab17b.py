# selesaikan setiap percobaan sampai benar; potret keadaan awal dan akhir
import sys
from playwright.sync_api import sync_playwright as P
from PIL import Image
s=open('/tmp/w/potret.py').read();src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');b=src.index('""")',a)+4;STUB=src[a:b];i=s.index('SEED="""');SEED=s[i+8:s.index('"""',i+9)]
R="""(async()=>{const J=document.querySelector('#jlab'),R=[...J.querySelectorAll('input[type=range]')],set=(i,v)=>{R[i].value=v;R[i].dispatchEvent(new Event('input',{bubbles:true}))},T=ms=>new Promise(o=>setTimeout(o,ms)),btn=t=>[...J.querySelectorAll('.lhtml .cd')].find(b=>b.textContent.includes(t)),tap=(sel)=>{const e=J.querySelector(sel);e.dispatchEvent(new MouseEvent('click',{bubbles:true}))},cek=()=>J.querySelector('.lbtn').click(),ok=()=>J.querySelector('.lf').classList.contains('ok');%s
if(!ok()&&!J.querySelector('.lf').classList.contains('auto')){await T(150);cek()}await T(350);return [ok(),J.querySelector('.lmsg').innerText.slice(0,90)]})()"""
A=None
W,H=(int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '360x640').split('x'));F=[]
with P() as p:
    g=p.chromium.launch().new_page(viewport={'width':W,'height':H});er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2500);g.evaluate(SEED)
    g.evaluate("()=>{instOffer=()=>{};APP.profiles=__mk();P=APP.profiles[1];APP.cur=P.id;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);afterLogin()}");g.wait_for_timeout(1000);g.evaluate("()=>labLoad()");g.wait_for_timeout(1500)
    for v,L in [('statis12',[3]),('aturan1',[1,2]),('kuman1',[1,2]),('seni1',[1,2]),('salat2',[1,2,3]),('gizi3',[1,2]),('siklus3',[1,2,3]),('pancasila3',[2]),('pecahan4',[2]),('jam4',[4]),('kpk5',[3]),('sudut5',[3]),('bumi5',[2,3]),('volume6',[3]),('kalipecahan6',[2]),('bagipecahan6',[0,1,2,3])]:
        for t in L:
            g.evaluate("v=>JLAB.open(v,{})",v);g.evaluate("t=>JLAB._task(t)",t);g.wait_for_timeout(450);
            if v=='bagipecahan6' and t<2:g.evaluate("()=>{const b=document.querySelector('#jlab .lhtml .cd');b.click();b.click();b.click()}")
            f=f'/tmp/w/s17_{v}_{t}.png';g.screenshot(path=f);F.append(f);g.evaluate("()=>JLAB.close()")
    print(len(F),er)
n=9
R=[F[i:i+n] for i in range(0,len(F),n)]
o=Image.new('RGB',(n*224,len(R)*400),'#222')
for y,r in enumerate(R):[o.paste(Image.open(f).convert('RGB').resize((220,391)),(x*224,y*400)) for x,f in enumerate(r)]
o.save('/tmp/w/S17.jpg',quality=88)
