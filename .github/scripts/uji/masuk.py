# uji masuk saat server macet/lambat/luring. Firebase ditiru; tiap skenario harus keluar dari layar "Memuat"
import json,sys,time
from playwright.sync_api import sync_playwright as P
STUB="""(()=>{const C=%s;window.__C=C;window.__tulis=JSON.parse(sessionStorage.getItem('__t')||'[]');const no=()=>new Promise(()=>{});
const data=src=>({users:C.peran==='guru'?{role:'teacher',name:'Guru Uji',upd:5,created:1}:{role:'student',name:'Murid',cls:'k4',username:'uji',pin:'1234',upd:src==='cache'?100:(C.baru?900:100),p:JSON.stringify({id:'s1',name:'Murid',cls:'k4',stats:{},today:{day:'2027-01-01',xp:0,lessons:0,perfect:0,correct:0,games:0},week:{id:'x',xp:0},prog:{},subj:{k4:'mtk'},gems:5,hearts:5,streak:0,bestStreak:0,lastDay:null,days:[],freeze:0,goal:20,ach:{},hist:[],avatar:null,color:'#A9DEFF',created:1,uji:src==='cache'?50:(C.baru?777:50),xp:src==='cache'?50:(C.baru?777:50),upd:src==='cache'?100000:(C.baru?900000:100000)})},
 classes:{teacherUid:'u1',name:'Guru Uji',code:'ABC234',members:{},upd:7,data:JSON.stringify({teacher:{name:'Guru Uji',cls:'k4',days:[1,2,3,4,5],created:1},roster:[{id:'r1',name:'Ani',cls:'k4',xp:5,upd:1}],sessions:[],bank:[],deleted:[]})}});
const snap=(d,c)=>({exists:!!d,data:()=>d,id:'x',metadata:{fromCache:c,hasPendingWrites:false},docs:[],forEach(){},size:0,empty:true});
const doc=p=>{const k=p.split('/')[0];return{path:p,get:o=>{const src=(o&&o.source)||'server',t=performance.now();
   if(src==='cache'){if(C.cache==='macet'&&!window.__nofs)return no();if(C.cache==='kosong'||window.__nofs||!data('cache')[k])return Promise.reject({code:'unavailable'});return Promise.resolve(snap(data('cache')[k],true))}
   if(C.cache==='macet'&&!window.__nofs)return no();
   if(C.server==='macet')return no();if(C.server==='lambat'&&t<(C.ms||20000))return no();
   if(p==='config/admin')return Promise.reject({code:'permission-denied'});
   return new Promise(r=>setTimeout(()=>r(snap(k==='users'&&C.kosong?null:data('server')[k],false)),150))},
  set:(v)=>{window.__tulis.push([p,performance.now()|0,v&&v.p?JSON.parse(v.p).uji:null,v&&v.data?JSON.parse(v.data).roster.length:null]);return Promise.resolve()},update:()=>Promise.resolve(),delete:()=>Promise.resolve(),onSnapshot:()=>()=>{},collection:()=>col,}};
const col={get:()=>C.server==='macet'?no():Promise.resolve(snap(null,false)),where:()=>col,orderBy:()=>col,limit:()=>col,onSnapshot:()=>()=>{},doc:x=>doc('lain/'+x),add:()=>Promise.resolve({id:'x'}),startAfter:()=>col,count:()=>col};
const ss=sessionStorage.getItem('jk_nofs');window.__nofs=!!ss;
const db={doc,collection:()=>col,collectionGroup:()=>col,enablePersistence:()=>Promise.resolve(),clearPersistence:()=>Promise.resolve(),terminate:()=>Promise.resolve(),settings(){},batch:()=>({set(){},update(){},delete(){},commit:()=>Promise.resolve()}),runTransaction:no};
const u={uid:'u1',email:C.peran==='guru'?'guru@contoh.id':'uji@murid.jelajahkelas.app',emailVerified:true,providerData:[{providerId:'password'}],getIdToken:()=>Promise.resolve('t'),reload:()=>Promise.resolve()};
const auth={currentUser:C.auth==='macet'&&!window.__nofs?null:u,onAuthStateChanged(f){if(!(C.auth==='macet'&&!window.__nofs))setTimeout(()=>f(u),200);return()=>{}},setPersistence:()=>Promise.resolve(),getRedirectResult:()=>Promise.resolve({}),signOut:()=>Promise.resolve(),useDeviceLanguage(){},updateCurrentUser:()=>Promise.resolve(),app:{}};
const app={name:'x',auth:()=>auth,firestore:()=>db,delete:()=>Promise.resolve()};
window.firebase={apps:[app],initializeApp:()=>app,auth:Object.assign(()=>auth,{Auth:{Persistence:{LOCAL:'l'}},GoogleAuthProvider:function(){}}),firestore:Object.assign(()=>db,{FieldValue:{serverTimestamp(){},increment(){},delete(){},arrayUnion(){},arrayRemove(){}}})}})()"""
S=[('normal murid',{},3),('server macet, ada salinan',{'server':'macet'},12),('server lambat 20 dtk, data server lebih baru',{'server':'lambat','baru':1},40),
('lambat 12 dtk, server sama',{'server':'lambat','ms':12000},25),
('server macet, tanpa salinan',{'server':'macet','cache':'kosong'},25),('simpanan HP macet',{'cache':'macet'},25),('auth macet',{'auth':'macet'},20),
('normal guru',{'peran':'guru'},3),('guru server macet, ada salinan',{'peran':'guru','server':'macet'},25),('guru tanpa salinan',{'peran':'guru','server':'macet','cache':'kosong'},25)]
only=sys.argv[1:] 
with P() as p:
  b=p.chromium.launch()
  for n,c,ms in S:
    if only and not any(o in n for o in only):continue
    x=b.new_context(viewport={'width':390,'height':844},service_workers='block');g=x.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:160]));g.add_init_script(STUB%json.dumps(c));g.goto('http://localhost:8770/',wait_until='commit');t=time.time();out='MACET'
    while time.time()-t<ms+20:
        g.wait_for_timeout(300)
        try:
            st=g.evaluate("()=>{const l=document.querySelector('#loading');if(!l||document.querySelector('#boot')||!l.hidden||typeof SESSION==='undefined')return '';if(document.querySelector('#ofRetry')&&!document.querySelector('#auth').hidden)return 'layar Belum tersambung';if(document.body.classList.contains('teacher'))return 'guru masuk, murid '+APP.profiles.length;if(document.body.classList.contains('fb-student')&&P)return 'murid masuk data '+P.uji;return ''}")
        except Exception:st=''
        if st:out=st;break
    dt=round(time.time()-t,1);ex=''
    if out=='MACET':g.screenshot(path='/tmp/w/macet.png');print(g.evaluate("()=>[document.querySelector('#loading').hidden,!!document.querySelector('#boot'),FBX.authSiap,String(FBX.lama),document.querySelector('#loading').innerText,sessionStorage.length,Object.keys(sessionStorage).join()]"))
    if 'lambat 12' in n or 'lebih baru' in n and out!='MACET':
        g.evaluate("()=>{P.uji+=5;save()}");g.wait_for_timeout(2500);ex=' | sebelum pasti: tulis users '+str(g.evaluate("__tulis.filter(a=>a[0].startsWith('users/')&&a[2]!=null)"))+' tunda '+str(g.evaluate("!!localStorage.getItem('jk_tunda')"));g.wait_for_timeout(30000);ex+=' | sesudah: xp '+str(g.evaluate("P.uji"))+' tulis '+str(g.evaluate("__tulis.filter(a=>a[0].startsWith('users/')&&a[2]!=null)"))
    if 'guru' in n:g.wait_for_timeout(2000);ex=' tulis kelas '+str(g.evaluate("__tulis.filter(a=>a[0].startsWith('classes/'))"))
    print(f'{n:48s} {dt:5}s  {out}{ex}',er[:2]);x.close()
