from playwright.sync_api import sync_playwright as P
from PIL import Image,ImageDraw
src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');STUB=src[a:src.index('""")',a)+4]
with P() as p:
    br=p.chromium.launch();gal=[]
    g=br.new_context(viewport={'width':360,'height':760},service_workers='block').new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:160]));g.on('response',lambda r:gal.append(r.url) if r.status>=400 and '8770' in r.url else 0);exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2800)
    g.evaluate("()=>{document.querySelectorAll('.onb').forEach(e=>e.hidden=true);P=newProfile({name:'Budi',cls:'k5'});P.gender='L';APP.profiles=[P];afterLogin()}");g.wait_for_timeout(2500);g.evaluate('closeModal()')
    # semua kelas & mapel: hiasan ada, gambarnya bisa dimuat, tidak menabrak titik level
    r=g.evaluate("""async()=>{const buruk=[],pakai=new Set();let n=0;for(const c of COURSE){if(c.lv==='tk')continue;P.cls=c.id;for(const s of c.subjects){P.subj=P.subj||{};try{setSubj&&0}catch(e){};P.sub=s.id;P.subject=s.id;
      const u0=UNIT_3D[c.id+' '+s.id];s.units.forEach((u,i)=>{n++;if(!u0||!u0[i])buruk.push(c.id+' '+s.id+' '+u.t);else pakai.add(u0[i])});if(u0&&u0.length!==s.units.length)buruk.push('jumlah '+c.id+' '+s.id)}}
      const gg=[];for(const x of pakai){const ok=await new Promise(r=>{const im=new Image();im.onload=()=>r(im.width>50);im.onerror=()=>r(false);im.src='props/'+x+'.webp'});if(!ok)gg.push(x)}return [n,pakai.size,buruk.slice(0,8),gg]}""");print(r)
    F=[]
    for w,h in((360,760),(1366,768)):
        g.set_viewport_size({'width':w,'height':h})
        for cl in('k5','k10'):
            g.evaluate("c=>{P.cls=c;go('learn');renderPath();renderTop()}",cl);g.wait_for_timeout(1200)
            print(w,cl,g.evaluate("""()=>{const o=[];document.querySelectorAll('.unit').forEach((u,i)=>{const d=u.querySelector('.deco');if(!d)return;const a=d.getBoundingClientRect();if(a.right>innerWidth+1||a.left<-1)o.push('keluar'+i);u.querySelectorAll('.node,.nlb').forEach(n=>{const r=document.createRange();r.selectNodeContents(n);const b=n.className.includes('nlb')?r.getBoundingClientRect():n.getBoundingClientRect();if(b.left<a.right-8&&b.right>a.left+8&&b.top<a.bottom-8&&b.bottom>a.top+8)o.push('tabrak'+i+':'+(n.textContent||n.className).slice(0,14)+Math.round(Math.min(b.right-a.left,a.right-b.left)))})});return o.slice(0,12)}"""))
            for k in range(3):
                g.evaluate("k=>{document.querySelectorAll('.modal,#tour,[id*=tour]').forEach(e=>e.id==='modal'?closeModal():e.remove());[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()==='Lewati'&&b.offsetWidth).forEach(b=>b.click());const u=document.querySelectorAll('.unit')[k*2+1];if(u)scrollTo(0,u.getBoundingClientRect().top+scrollY-80)}",k);g.wait_for_timeout(900);f=f'/tmp/w/dc_{w}_{cl}_{k}.png';g.screenshot(path=f);F.append(f)
    print('404',gal[:5])
H=500;x=0;o=Image.new('RGB',(6*243+0,1000),'#888')
for f in F[:6]:im=Image.open(f).convert('RGB');im=im.resize((237,500));o.paste(im,(x,0));x+=243
x=0
for f in(F[6],F[9]):im=Image.open(f).convert('RGB').resize((725,408));o.paste(im,(x,508));x+=731
o.save('/tmp/w/DC.jpg',quality=88)
