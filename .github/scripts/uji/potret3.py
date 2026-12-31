import sys
from playwright.sync_api import sync_playwright as P
from PIL import Image,ImageDraw
aw=sys.argv[1];W,H=(390,844) if sys.argv[2]=='hp' else (1366,768);tema=sys.argv[3] if len(sys.argv)>3 else ''
s=open('/tmp/w/potret.py').read();src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');b=src.index('""")',a)+4;STUB=src[a:b]
i=s.index('SEED="""');SEED=s[i+8:s.index('"""',i+9)]
hid="document.querySelectorAll('.onb').forEach(e=>e.hidden=true);"
GURUJS="""()=>{APP.profiles=__mk();APP.teacher={name:'Muhammad Farid',user:'uji',school:'SDN 1 Contoh',cls:'k5',kkm:75,days:[1,2,3,4,5,6],unlimited:true,created:Date.now()-9e8};document.querySelectorAll('.onb').forEach(e=>e.hidden=true);
          const S=COURSE.find(c=>c.id==='k5').subjects;for(let d=9;d>=0;d--){const D=dayKey(new Date(Date.now()-d*864e5)),s=sessionOf(D,true);students().forEach((q,i)=>s.att[q.id]=(i*5+d*3)%11===0?'S':(i*7+d)%13===0?'A':(i+d)%17===0?'I':'H');if(d%3===0){const u=S[d%S.length],e={id:'e'+d,subj:u.id,subjName:u.name,ui:0,unit:u.units[0].t,game:'kuis',fmt:'giliran',n:10,results:{}};students().forEach((q,i)=>e.results[q.id]={score:55+((i*13+d*7)%46),correct:8,total:10});s.evals.push(e)}}
          FBX.user={uid:'u',email:'guru@contoh.id'};FBX.admin=false;FBX.me={role:'teacher',name:'Muhammad Farid'};setSession({role:'teacher',uid:'u'});document.body.classList.add('teacher');go('tdash')}"""
MASUK="()=>{APP.profiles=__mk();P=APP.profiles[1];APP.cur=P.id;P.clsName='5A';"+hid+"afterLogin()}"
S=[('buka',None,"()=>{document.querySelectorAll('#boot,#loading').forEach(e=>e.remove());try{WEL.force=true}catch(e){};showWelcome()}"),('masuk',None,"()=>showLogin()"),('daftar0',None,"()=>{onbIntro(0)}"),('daftar1',None,"()=>{const b=[...document.querySelectorAll('#auth .primary')].pop();b&&b.click()}"),('daftarguru',None,"()=>{closeAuth();teacherSetup()}"),('daftarortu',None,"()=>{$('#onb').hidden=true;parentSetup()}"),
('mapel',1,"()=>{go('learn');setTimeout(()=>$('#subjBtn').click(),900)}"),('permata',1,"()=>{go('learn');setTimeout(()=>$('#gemBtn').click(),900)}"),('lencana',1,"()=>{go('profile');$('#bdHead').click()}"),('laporan',1,"()=>{try{closeModal()}catch(e){};go('profile');$('#prCard').click()}"),
('gdash2',2,"()=>{go('tdash');setTimeout(()=>scrollTo(0,900),300)}"),('gdash3',2,"()=>scrollTo(0,1900)"),('gprofil',2,"()=>openTProfile()"),('gwiz',2,"()=>{closeModal();go('teval');setTimeout(()=>$('#evWiz').click(),400)}"),('gtugas',2,"()=>{closeModal();go('ttask');setTimeout(()=>$('#tkWiz').click(),400)}"),('graporanak',2,"()=>{closeModal();RP.pid=APP.profiles[1].id;go('trapor')}"),('gset2',2,"()=>{go('tset');setTimeout(()=>scrollTo(0,1200),300)}")]
with P() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);F=[];g=None;st=0
    for n,m,js in S:
        if n=='selesai':continue
        if g is None or (m and st!=m):
            if g:g.close()
            g=br.new_context(viewport={'width':W,'height':H},service_workers='block').new_page();g.on('pageerror',lambda e:print('ERR',n,str(e)[:160]));exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(3000);g.evaluate(SEED)
            if tema:g.evaluate("t=>{THEME.set(t);applyUITheme()}",tema)
            g.evaluate(MASUK) if m==1 else g.evaluate(GURUJS) if m==2 else 0;g.wait_for_timeout(3000);st=m or 0
        try:
            g.evaluate("()=>{try{closeModal();closePop()}catch(e){};document.querySelectorAll('.aved,.fsov').forEach(e=>0)}");g.evaluate(js)
        except Exception as e:print(n,str(e)[:160])
        g.wait_for_timeout(2200);f=f'/tmp/w/r_{aw}_{n}.png';g.screenshot(path=f);F.append((n,f))
        if n in('avatar','runtun'):g.reload();g.wait_for_timeout(3000);g.evaluate(SEED);g.evaluate(MASUK);g.wait_for_timeout(2000)
sz,k=((300,649),5) if W<500 else ((683,384),3)
o=Image.new('RGB',((sz[0]+8)*k,(sz[1]+8)*((len(F)+k-1)//k)),'#888')
for i,(n,f) in enumerate(F):
    im=Image.open(f).convert('RGB').resize(sz);ImageDraw.Draw(im).text((4,2),n,fill='red');o.paste(im,(i%k*(sz[0]+8),i//k*(sz[1]+8)))
o.save(f'/tmp/w/R_{aw}_{sys.argv[2]}.jpg',quality=86)
