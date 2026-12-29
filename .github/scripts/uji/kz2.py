from playwright.sync_api import sync_playwright as P
SET="""([cls,t,kind])=>{const id=(COURSE.find(c=>c.id===cls)||COURSE[0]).id;P=newProfile({name:'Uji',cls:id});P.gender='P';P.avatar=avNorm({v:3,gender:'P'});P.unlimited=true;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);if(t)document.documentElement.dataset.theme=t;try{afterLogin()}catch(e){}}"""
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);er=[]
    def baru(w,h,cls,t=''):
        c=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=w<900,is_mobile=w<900);pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500);pg.evaluate(SET,[cls,t,'']);pg.wait_for_timeout(500);return pg
    HIL="document.querySelectorAll('.instsheet').forEach(e=>e.remove())"
    U="""()=>{const r=e=>{const q=document.querySelector(e);if(!q||q.hidden||!q.offsetParent&&getComputedStyle(q).position!=='fixed')return null;const b=q.getBoundingClientRect();return [Math.round(b.top),Math.round(b.bottom)]};return [r('#opts'),r('#tgPanggung'),r('#checkBar'),TG.pos+'/'+TG.n]}"""
    # sampai tamat
    pg=baru(390,800,'k8');pg.evaluate("()=>{const s=SUBJ();const qs=unitQs(s.units[0],12).filter(q=>q.opts&&!q.match&&!q.ketik).slice(0,5);beginRun({kind:'lesson',ui:0,ni:0,idx:0,qs,mode:'kuis',title:'Uji',subj:s})}");pg.wait_for_timeout(2000);pg.evaluate(HIL)
    for i in range(12):
        st=pg.evaluate("game?[game.correct,game.lesson.target]:null")
        if not st:break
        print(i,st,pg.evaluate(U))
        pg.evaluate("()=>{const q=game.qs[game.i],bs=[...document.querySelectorAll('#opts .opt')];bs[q.opts.indexOf(q.ans)].click();document.querySelector('#checkBtn').click()}")
        if i==1:
            for k in range(4):pg.wait_for_timeout(110);pg.screenshot(path=f'/tmp/w/ky_l{k}.png')
        if st[0]==st[1]-1:pg.wait_for_timeout(1100);pg.screenshot(path='/tmp/w/ky_akhir.png');print('akhir',pg.evaluate(U));break
        pg.wait_for_timeout(700);pg.evaluate("document.querySelector('#nextBtn').click()");pg.wait_for_timeout(900)
    pg.evaluate("document.querySelector('#nextBtn').click()");pg.wait_for_timeout(2500);pg.screenshot(path='/tmp/w/ky_done.png')
    # jenis soal lain & ukuran
    for n,(w,h,cls,t,f) in enumerate(((390,800,'k5','','ketik'),(390,800,'k5','','match'),(360,640,'k11','','x'),(390,640,'tk-a','','x'),(1280,760,'k5','malam','x'),(820,1180,'k5','','x'))):
        pg=baru(w,h,cls,t);r=pg.evaluate("""f=>{const s=SUBJ();let qs=[];for(let u=0;u<6&&qs.length<5;u++)qs=qs.concat(unitQs(s.units[u]||s.units[0],12).filter(q=>q.opts));if(f!=='x')qs=mixTypes(qs,s.units[0]);const a=qs.filter(q=>q[f]),r=qs.filter(q=>!q[f]);qs=f==='x'?qs.sort((x,y)=>(y.q+y.opts).length-(x.q+x.opts).length):a.concat(r);beginRun({kind:'lesson',ui:0,ni:0,idx:0,qs:qs.slice(0,8),mode:'kuis',title:'Uji',subj:s});return a.length}""",f);pg.wait_for_timeout(2300);pg.evaluate(HIL);print(n,f,r,pg.evaluate(U));pg.screenshot(path=f'/tmp/w/ky{n}.png')
    # kuis bebas (bukan pelajaran)
    pg=baru(390,800,'k5');print(pg.evaluate("()=>{try{const s=SUBJ();L=LEVELS.find(l=>l.id===CLS().lv)||LEVELS[1];S={id:s.id,name:s.name,make:()=>unitQs(s.units[0],10).filter(q=>q.opts),fit:s.fit};MODE='kuis';PLAY='solo';launch();return 'ok'}catch(e){return ''+e}}"));pg.wait_for_timeout(2000);pg.evaluate(HIL);print('bebas',pg.evaluate("game&&[game.mode,!!game.lesson]"),pg.evaluate(U));pg.screenshot(path='/tmp/w/ky6.png')
    pg.evaluate("document.querySelector('#opts .opt').click()");pg.wait_for_timeout(1000);pg.screenshot(path='/tmp/w/ky7.png');
    pg.evaluate("document.querySelector('#nextBtn')&&document.querySelector('#nextBtn').click()");pg.wait_for_timeout(600)
    print('grup',pg.evaluate("()=>{PLAY='group';GROUP.format='giliran';MODE='kuis';launch();return [!!game.group,document.body.classList.contains('tgon'),TG.el.hidden]}"));pg.wait_for_timeout(900);pg.screenshot(path='/tmp/w/ky8.png');print(er)
