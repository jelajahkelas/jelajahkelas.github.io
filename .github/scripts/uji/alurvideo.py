# urutan video -> simulasi -> video 2 -> simulasi 2 -> pelajaran (kelas 4 IPAS unit 2), plus unit bervideo tunggal
from playwright.sync_api import sync_playwright as P
from PIL import Image
s=open('/tmp/w/potret.py').read();src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');b=src.index('""")',a)+4;STUB=src[a:b];i=s.index('SEED="""');SEED=s[i+8:s.index('"""',i+9)]
with P() as p:
    g=p.chromium.launch().new_page(viewport={'width':360,'height':740});er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2500);g.evaluate(SEED)
    g.evaluate("()=>{instOffer=()=>{};APP.profiles=__mk();P=APP.profiles[1];APP.cur=P.id;P.cls='k4';P.vw={};P.lw={};document.querySelectorAll('.onb').forEach(e=>e.hidden=true);afterLogin();P.subj.k4='ipas';progOf().done=4;go('learn');renderPath()}");g.wait_for_timeout(1200)
    g.evaluate("()=>vidLoad().then(labLoad)");g.wait_for_timeout(1500)
    g.evaluate("()=>{document.querySelector('[data-vid=zat4]').scrollIntoView({block:'start'});scrollBy(0,-90)}");g.wait_for_timeout(400);g.screenshot(path='/tmp/w/av0.png')
    g.evaluate("()=>{window.JJ=[];const vo=JVID.open,lo=JLAB.open;JVID.open=(id,o)=>{JJ.push('video '+id);setTimeout(()=>{o.onEnd&&o.onEnd();o.onDone&&o.onDone()},50);return true};JLAB.open=(id,o)=>{JJ.push('simulasi '+id);setTimeout(()=>o.onDone&&o.onDone(),50);return true};window._lo=lo}")
    g.evaluate("()=>{const r=document.querySelector('[data-vid=zat4]');r.querySelector('.node').click();document.querySelector('#nodeGo').click()}");g.wait_for_timeout(2500)
    print(g.evaluate("()=>[...JJ,game?'pelajaran '+game.lesson.title:'?']"))
    for c,sb in (('k12','fisika'),('k8','ipa')):
        print(c,g.evaluate("([c,s])=>{P.cls=c;P.subj[c]=s;return SUBJ().units.map((u,i)=>[u.t,belajarUrut(i).map(q=>q.join(':')).join(' > ')]).filter(x=>x[1]).slice(0,3)}",[c,sb]))
    F=['/tmp/w/av0.png'];g.evaluate("()=>{try{game=null}catch(e){}_lo('zat4',{})}");g.wait_for_timeout(1500)
    for v in(0,40,100):
        g.evaluate("v=>{const r=document.querySelector('#jlab input[type=range]');r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}))}",v);g.wait_for_timeout(2600);f=f'/tmp/w/av{v+1}.png';g.screenshot(path=f);F.append(f)
    print(g.evaluate("()=>document.querySelector('#jlab .lbtn').click()"));g.wait_for_timeout(700);print(g.evaluate("()=>document.querySelector('#jlab .lf').innerText"),er)
    o=Image.new('RGB',(370*len(F),740));[o.paste(Image.open(f).convert('RGB'),(i*370,0)) for i,f in enumerate(F)];o.save('/tmp/w/AV.jpg',quality=88)
