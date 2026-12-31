# jalankan pelajaran sungguhan dari awal sampai selesai: jawab salah lalu benar, lalu ulangi yang salah
from playwright.sync_api import sync_playwright as P
s=open('/tmp/w/potret.py').read();src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');b=src.index('""")',a)+4;STUB=src[a:b]
i=s.index('SEED="""');SEED=s[i+8:s.index('"""',i+9)]
JWB="""salah=>{const q=game.qs[game.i];if(q.match||q.trace||q.warna||q.baca){answer(0);return}let k=q.opts.indexOf(q.ans);if(salah)k=q.opts.findIndex(o=>o!==q.ans);
 if(q.ketik){const e=$('#ketikIn');e.value=salah?'999999':q.ans.replace(/<[^>]+>/g,'');e.dispatchEvent(new Event('input'))}else if(!game.lesson||game.mode!=='kuis'){answer(k);return}else selectOpt(k);$('#checkBtn').click()}"""
with P() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for cls,sid in (('k5','mtk'),('k7',None),('k11',None),('tk',None)):
      for W,H in ((390,844),(360,640),(1366,768)):
        if cls!='k5' and W==360:continue
        g=br.new_context(viewport={'width':W,'height':H},service_workers='block').new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
        exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2500);g.evaluate(SEED)
        g.evaluate("c=>{instOffer=()=>{};APP.profiles=__mk();P=APP.profiles[1];APP.cur=P.id;P.cls=c;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);afterLogin()}",cls);g.wait_for_timeout(1500)
        g.evaluate("()=>{try{closeModal()}catch(e){};const u=SUBJ().units[0];const qs=mixTypes(uniqQs(unitQs(u,10),5),u);beginRun({kind:'lesson',ui:0,ni:0,idx:0,replay:false,qs,mode:'kuis',title:u.t})}")
        n=0;tag=[];pan=[]
        while n<30:
            g.wait_for_timeout(350)
            if g.evaluate("()=>$('#vPlay').hidden"):break
            tag.append(g.evaluate("()=>$('#qtag').textContent"));g.evaluate(JWB,n in(0,2));g.wait_for_timeout(350)
            t=g.evaluate("()=>{const f=$('#feedback'),r=f.getBoundingClientRect();return [Math.round(r.height),$('#fbText').innerText.replace(/\\n/g,' | ').slice(0,170)]}")
            if n in(0,2):pan.append(t)
            g.evaluate("()=>$('#nextBtn').click()");n+=1
        g.wait_for_timeout(1500)
        r=g.evaluate("()=>{const v=$('#vDone'),b=v.querySelector('[data-next]').getBoundingClientRect(),u=v.querySelector('[data-ulang]');return [v.querySelector('h2').textContent,Math.round(b.bottom)<=innerHeight,u&&u.textContent,u&&u.getBoundingClientRect().bottom<=innerHeight,document.documentElement.scrollWidth]}")
        g.screenshot(path=f'/tmp/w/al_{cls}_{W}.png');print(cls,W,len(tag),tag[0],'…',tag[-1],pan,r,er)
        g.context.close()
