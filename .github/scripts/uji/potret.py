# potret semua layar murid, guru, orang tua. pakai: potret.py <awalan> [hp|pc] [tema]
import sys,re
from playwright.sync_api import sync_playwright as P
from PIL import Image,ImageDraw
aw=sys.argv[1];mode=sys.argv[2] if len(sys.argv)>2 else 'hp';tema=sys.argv[3] if len(sys.argv)>3 else '';only=sys.argv[4].split(',') if len(sys.argv)>4 else None
W,H=(390,844) if mode=='hp' else (1366,768)
src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');b=src.index('""")',a)+4;STUB=src[a:b]
SEED="""(()=>{const nm=['Aisyah Putri','Budi Santoso','Citra Lestari','Dimas Pratama','Eka Rahmawati','Fajar Nugroho','Gita Amelia','Hafiz Ramadhan'];
 const mk=(n,i)=>{const p=newProfile({name:n,cls:'k5'});p.no=i+1;p.gender=i%2?'L':'P';p.xp=420+i*137;p.gems=230+i*10;p.streak=3+i;p.lastDay=dayKey();p.stats=Object.assign(p.stats||{},{lessons:14+i*3});p.xpd={};p.tmd={};for(let d=0;d<14;d++){const k=dayKey(new Date(Date.now()-d*864e5));p.xpd[k]=20+((i*7+d*13)%50);p.tmd[k]=300+((i*11+d*17)%14)*60}p.lh=[];const S=COURSE.find(c=>c.id==='k5').subjects;for(let j=0;j<12;j++){const s=S[(i+j)%S.length];p.lh.push({at:Date.now()-j*4.1e7,s:s.name,u:s.units[j%s.units.length].t,a:60+((i*9+j*7)%41),sec:260+j*20,k:'lesson'});}p.prog={};S.forEach((s,j)=>p.prog['k5/'+s.id]={done:(i*3+j*5)%20});p.week={id:p.week&&p.week.id,xp:180+((i*61)%240)};return p};
 window.__mk=()=>nm.map(mk)})()"""
MURID=['learn','smod','team','league','quest','shop','profile','+more'];GURU=['+more','tdash','tatt','teval','tbank','tper','tmod','ttask','trapor','tstud','tadm','tset'];ORTU=['prog','week','task','+more']
ADM=['ringkasan','pengguna','kelas','laporan','atur','+more']
with P() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    def buka():
        c=br.new_context(viewport={'width':W,'height':H},service_workers='block');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
        exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2500);g.evaluate(SEED)
        if tema:g.evaluate("t=>{THEME.set(t);applyUITheme()}",tema)
        return g,er
    hasil={}
    def foto(g,n):f=f'/tmp/w/p_{aw}_{mode}_{n}.png';g.screenshot(path=f);return f
    peran={'murid':MURID,'guru':GURU,'ortu':ORTU,'admin':ADM}
    for r,L in peran.items():
        if only and r not in only:continue
        g,er=buka();F=[]
        if r=='murid':g.evaluate("()=>{APP.profiles=__mk();P=APP.profiles[1];APP.cur=P.id;P.clsName='5A';document.querySelectorAll('.onb').forEach(e=>e.hidden=true);afterLogin()}")
        else:g.evaluate("""()=>{APP.profiles=__mk();APP.teacher={name:'Muhammad Farid',user:'uji',school:'SDN 1 Contoh',cls:'k5',kkm:75,days:[1,2,3,4,5,6],unlimited:true,created:Date.now()-9e8};document.querySelectorAll('.onb').forEach(e=>e.hidden=true);
          const S=COURSE.find(c=>c.id==='k5').subjects;for(let d=9;d>=0;d--){const D=dayKey(new Date(Date.now()-d*864e5)),s=sessionOf(D,true);students().forEach((q,i)=>s.att[q.id]=(i*5+d*3)%11===0?'S':(i*7+d)%13===0?'A':(i+d)%17===0?'I':'H');if(d%3===0){const u=S[d%S.length],e={id:'e'+d,subj:u.id,subjName:u.name,ui:0,unit:u.units[0].t,game:'kuis',fmt:'giliran',n:10,results:{}};students().forEach((q,i)=>e.results[q.id]={score:55+((i*13+d*7)%46),correct:8,total:10});s.evals.push(e)}}
          FBX.user={uid:'u',email:'guru@contoh.id'};FBX.admin=false;FBX.me={role:'teacher',name:'Muhammad Farid'};setSession({role:'teacher',uid:'u'});document.body.classList.add('teacher');go('tdash')}""")
        g.wait_for_timeout(3500)
        if r=='ortu':g.evaluate("""()=>{const a=APP.profiles,snap=d=>({exists:!!d,data:()=>d,id:'x'});FBX.me={role:'parent',name:'Ibu Siti',kids:['k1','k2']};const D={'users/u':FBX.me,'users/k1':{name:a[1].name,p:JSON.stringify(a[1]),clsName:'5A',classId:'c'},'users/k2':{name:a[0].name,p:JSON.stringify(a[0]),clsName:'5A'},'classes/c/tasks/t2/done/k1':{score:90,at:Date.now()}};
          const S=COURSE.find(c=>c.id==='k5').subjects,ts=[{id:'t1',title:'Latihan pecahan',due:dayKey(),n:10,subjName:S[0].name,unit:S[0].units[0].t},{id:'t2',title:'Siklus air',due:dayKey(new Date(Date.now()-864e5)),n:10,subjName:'IPAS',unit:'Siklus air'}];
          FB.db.doc=k=>({get:()=>Promise.resolve(snap(D[k])),set:()=>Promise.resolve(),update:()=>Promise.resolve(),delete:()=>Promise.resolve(),onSnapshot:f=>{setTimeout(()=>f(snap(D[k])),30);return()=>{}}});
          const oc=FB.db.collection;FB.db.collection=k=>/tasks$/.test(k)?{get:()=>Promise.resolve({docs:ts.map(t=>({id:t.id,data:()=>t}))})}:oc(k);
          document.body.classList.remove('teacher');parMount(FBX.user)}""");g.wait_for_timeout(900)
        if r=='admin':g.evaluate("()=>{FBX.admin=true;document.body.classList.remove('teacher');openAdmin()}");g.wait_for_timeout(1500)
        for t in L:
            try:g.evaluate("""([r,t])=>{try{closeModal()}catch(e){};if(t==='+more'){if(r==='murid')go('learn');const m=document.querySelector({murid:'.smore',guru:'#tBot [data-bt=more]',ortu:'#paMore',admin:'.admore'}[r]);m&&m.click();return}document.body.classList.remove('tnav-open');if(r==='admin'){const b=document.querySelector(`#adminPanel [data-adsec="${t}"]`);b&&b.click();return}if(r==='ortu'){const b=document.querySelector(`#parentApp [data-tab="${t}"]`);b&&b.click();const s=document.querySelector('#parentApp');s&&(s.scrollTop=0);scrollTo(0,0)}else{go(t);scrollTo(0,0)}}""",[r,t])
            except Exception as e:print(r,t,str(e)[:150])
            g.wait_for_timeout(1500 if t!='learn' else 3500);F.append((t,foto(g,r+'_'+t)))
            ov=g.evaluate("document.documentElement.scrollWidth");
            if ov>W:print('MELEBAR',r,t,ov)
        print(r,er[:3]);hasil[r]=F;g.close()
for r,F in hasil.items():
    s=(300,649) if mode=='hp' else (683,384);n=6 if mode=='hp' else 3;o=Image.new('RGB',((s[0]+8)*min(n,len(F)),(s[1]+8)*((len(F)+n-1)//n)),'#888')
    for i,(t,f) in enumerate(F):
        im=Image.open(f).convert('RGB').resize(s);ImageDraw.Draw(im).text((4,2),t,fill='red');o.paste(im,(i%n*(s[0]+8),i//n*(s[1]+8)))
    o.save(f'/tmp/w/P_{aw}_{mode}_{r}.jpg',quality=84)
