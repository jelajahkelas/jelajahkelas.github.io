/* JELAS · Lab interaktif ("Coba sendiri") setelah video.
   Setiap lab berisi beberapa tugas yang dikerjakan dengan menyentuh/menggeser benda,
   disesuaikan dengan materi (bukan game umum). Dibuka lewat JLAB.open(id,{onDone}). */
(function(){
const NS='http://www.w3.org/2000/svg',VB=1000;
const css=`#jlab{position:fixed;inset:0;z-index:9990;background:linear-gradient(#eef7ff,#fdfbf5);display:flex;flex-direction:column;font-family:var(--body,system-ui,sans-serif);color:#1f2a44;touch-action:none;-webkit-user-select:none;user-select:none}
#jlab .lt{display:flex;align-items:center;gap:10px;padding:max(10px,env(safe-area-inset-top)) 14px 6px}
#jlab .lx{width:42px;height:42px;border-radius:50%;border:0;background:#fff;box-shadow:0 2px 0 #d5dbe3;font-size:22px;font-weight:900;color:#5b6575;cursor:pointer}
#jlab .lbar{flex:1;height:14px;border-radius:9px;background:#e3e8ef;overflow:hidden}#jlab .lbar i{display:block;height:100%;background:#58cc02;border-radius:9px;transition:width .4s}
#jlab .lh{padding:2px 18px 0;font-size:13px;font-weight:900;letter-spacing:.06em;color:#1cb0f6;text-transform:uppercase}
#jlab .lq{padding:2px 18px 6px;font-size:clamp(17px,4.6vw,22px);font-weight:800;line-height:1.3}
#jlab .ls{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:0 8px}
#jlab svg.st{width:100%;height:100%;max-width:640px;touch-action:none;overflow:visible}
#jlab .lf{padding:10px 16px calc(14px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px;transition:background .2s}
#jlab .lf.ok{background:#d7ffb8}#jlab .lf.no{background:#ffdfe0}
#jlab .lmsg{font-weight:800;font-size:16px;line-height:1.35;min-height:0}#jlab .lf.ok .lmsg{color:#2b7a0b}#jlab .lf.no .lmsg{color:#c0262d}
#jlab .lbtn{border:0;border-radius:16px;padding:15px;font:900 17px inherit;letter-spacing:.04em;text-transform:uppercase;color:#fff;background:#58cc02;box-shadow:0 4px 0 #46a302;cursor:pointer;font-family:inherit}
#jlab .lbtn:active{transform:translateY(3px);box-shadow:0 1px 0 #46a302}#jlab .lf.no .lbtn{background:#ff4b4b;box-shadow:0 4px 0 #d33131}
#jlab .lbtn.sec{background:#fff;color:#1cb0f6;box-shadow:0 4px 0 #d5dbe3}
#jlab .lend{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:24px}
#jlab .lend b{font-size:28px}#jlab .lend p{font-size:17px;font-weight:700;color:#5b6575;max-width:420px}
#jlab text{font-family:inherit;font-weight:800;pointer-events:none}
#jlab .drag{cursor:grab}#jlab .drag.on{cursor:grabbing}
#jlab .lhtml{width:100%;max-width:640px;height:100%;overflow:auto;display:flex;flex-direction:column;gap:12px;padding:4px 2px 8px;touch-action:pan-y}
#jlab .pool{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:52px}
#jlab .cd{background:#fff;border:3px solid #c9d2dd;border-radius:14px;padding:10px 13px;font-weight:800;font-size:16px;line-height:1.25;box-shadow:0 3px 0 #d5dbe3;cursor:pointer;text-align:left;font-family:inherit;color:#1f2a44}
#jlab .cd.sel{border-color:#1cb0f6;background:#ddf4ff;box-shadow:0 3px 0 #1cb0f6;transform:translateY(-2px)}
#jlab .cd .no{display:inline-grid;place-items:center;min-width:26px;height:26px;border-radius:50%;background:#1cb0f6;color:#fff;font-size:14px;margin-right:8px}
#jlab .bins{display:flex;gap:8px;flex:1;min-height:170px}#jlab .bin{flex:1;min-width:0;border:3px dashed var(--c);border-radius:18px;background:var(--b);padding:6px;display:flex;flex-direction:column;gap:6px;cursor:pointer}
#jlab .bin h4{margin:2px 0 4px;text-align:center;color:var(--c);font-size:clamp(11px,3.3vw,15px);font-weight:900;overflow-wrap:anywhere;hyphens:auto}#jlab .bin .cd{font-size:14px;padding:7px 9px}
#jlab .olist{display:flex;flex-direction:column;gap:8px}#jlab .olist .cd{width:100%}
#jlab .sent{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;min-height:62px;border-bottom:4px solid #c9d2dd;padding:8px;font-size:20px;font-weight:800}
#jlab .wd{font-size:20px;padding:10px 16px;background:#ddf4ff;border-color:#1cb0f6}
#jlab .blank{display:inline-block;min-width:70px;border-bottom:4px dashed #1cb0f6;text-align:center;color:#1c7ed6;margin:0 6px;cursor:pointer}
#jlab .srow{font-size:20px;font-weight:800;padding:12px 6px;border-bottom:2px solid #e9ecef}
#jlab .keys{display:flex;gap:10px;justify-content:center}#jlab .key{font-size:22px;padding:12px 22px;border-radius:30px}`;
let S=null;
function el(tag,a={},p){const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function tx(p,s,x,y,o={}){const t=el('text',{x,y,'text-anchor':o.a||'middle','font-size':o.s||40,fill:o.c||'#1f2a44','dominant-baseline':'middle'},p);if(o.w)t.setAttribute('font-weight',o.w);t.textContent=s;return t}
function snd(ok){try{if(typeof tone==='function')tone(ok?[660,880]:[300,220],.1)}catch(e){}try{if(typeof haptic==='function')haptic(ok?15:[30,40,30])}catch(e){}}
function pt(svg,e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
/* benda yang bisa digeser: o.x,o.y posisi; onDrop(o) dipanggil saat dilepas */
function piece(svg,parent,x,y,draw,opt={}){const g=el('g',{class:'drag'},parent);draw(g);const o={g,x,y,home:[x,y],data:opt.data};
 o.set=(nx,ny,anim)=>{o.x=nx;o.y=ny;g.style.transition=anim?'transform .25s':'none';g.setAttribute('transform',`translate(${nx},${ny})`)};o.set(x,y);
 let d=null;g.addEventListener('pointerdown',e=>{if(S&&S.lock)return;e.preventDefault();const p=pt(svg,e);d={dx:p.x-o.x,dy:p.y-o.y};g.classList.add('on');parent.appendChild(g);try{g.setPointerCapture(e.pointerId)}catch(_){}opt.onPick&&opt.onPick(o)});
 g.addEventListener('pointermove',e=>{if(!d)return;const p=pt(svg,e);o.set(Math.max(20,Math.min(VB-20,p.x-d.dx)),Math.max(20,Math.min(S.H-20,p.y-d.dy)))});
 const up=()=>{if(!d)return;d=null;g.classList.remove('on');opt.onDrop&&opt.onDrop(o)};g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);return o}
function tap(g,fn){g.style.cursor='pointer';g.addEventListener('pointerdown',e=>{if(S&&S.lock)return;e.preventDefault();fn(e)})}
const LABS={};window.LABS=LABS;
function open(id,opt={}){const L=LABS[id];if(!L)return false;close();
 if(!document.getElementById('jlabcss')){const s=document.createElement('style');s.id='jlabcss';s.textContent=css;document.head.appendChild(s)}
 const root=document.createElement('div');root.id='jlab';root.innerHTML=`<div class="lt"><button class="lx" aria-label="Tutup">✕</button><div class="lbar"><i style="width:0"></i></div></div><div class="lh">Coba sendiri · ${L.title}</div><div class="lq"></div><div class="ls"></div><div class="lf"><div class="lmsg"></div><button class="lbtn">Periksa</button></div>`;
 document.body.appendChild(root);S={L,i:0,root,opt,lock:false,H:1000,tries:0};root.querySelector('.lx').onclick=()=>{close();opt.onClose&&opt.onClose()};
 try{history.pushState({jlab:1},'')}catch(e){}S.pop=()=>{if(S){close();opt.onClose&&opt.onClose()}};addEventListener('popstate',S.pop);
 task();return true}
function task(){const L=S.L,T0=L.tasks[S.i],T=Object.assign({},T0,{html:T0.html||T0.setup.html,tip:T0.tip||T0.setup.tip}),r=S.root;S.lock=false;S.tries=0;r.querySelector('.lbar i').style.width=(S.i/L.tasks.length*100)+'%';r.querySelector('.lq').textContent=T.q;
 const st=r.querySelector('.ls');st.innerHTML='';S.H=T.h||1000;let box=null;if(T.html){box=document.createElement('div');box.className='lhtml';st.appendChild(box)}const svg=T.html?el('svg',{}):el('svg',{class:'st',viewBox:`0 0 ${VB} ${S.H}`,preserveAspectRatio:'xMidYMid meet'},st);
 const f=r.querySelector('.lf'),msg=r.querySelector('.lmsg'),btn=r.querySelector('.lbtn');f.className='lf';msg.textContent=T.tip||'';btn.textContent=T.btn||'Periksa';
 const api={box,svg,el,tx,piece:(x,y,draw,o)=>piece(svg,o&&o.layer||svg,x,y,draw,o),tap,live:fn=>{S.live=fn},anim:fn=>{let raf;const t0=performance.now();const lp=now=>{if(!S||S.svg!==svg)return;fn((now-t0)/1000);raf=requestAnimationFrame(lp)};raf=requestAnimationFrame(lp)}};S.svg=svg;
 const h=T.setup(api)||{};btn.onclick=()=>{if(f.classList.contains('ok')){S.i++;if(S.i>=L.tasks.length)end();else task();return}
  const res=h.check?h.check():{ok:true};S.tries++;if(res.ok){S.lock=true;f.className='lf ok';msg.textContent='✓ '+(res.msg||T.why||'Benar!');btn.textContent=S.i+1>=L.tasks.length?'Selesai':'Lanjut';snd(true);h.win&&h.win()}
  else{f.className='lf no';msg.textContent=res.msg||'Belum tepat. Coba lagi!';btn.textContent='Periksa lagi';snd(false)}}}
function end(){const r=S.root,L=S.L;r.querySelector('.lbar i').style.width='100%';['.lq','.ls','.lf','.lh'].forEach(s=>r.querySelector(s).remove());
 r.insertAdjacentHTML('beforeend',`<div class="lend"><div style="font-size:72px">🎉</div><b>Hebat!</b><p>${L.done||'Kamu sudah mencoba sendiri. Sekarang lanjut ke soal latihan.'}</p><button class="lbtn" style="min-width:240px">Lanjut</button></div>`);
 snd(true);const o=S.opt;r.querySelector('.lend .lbtn').onclick=()=>{close();o.onDone&&o.onDone()}}
function close(){if(!S)return;removeEventListener('popstate',S.pop);S.root.remove();S=null}
window.JLAB={open,close,list:()=>Object.keys(LABS),_task:i=>{if(S){S.i=i;task()}}};

/* ================= LAB: Struktur atom (IPA kelas 8) ================= */
const EL=['','H Hidrogen','He Helium','Li Litium','Be Berilium','B Boron','C Karbon','N Nitrogen','O Oksigen','F Fluorin','Ne Neon'];
function atomLab(goal){return api=>{const{svg,el,tx}=api;const CX=500,CY=430,RN=95,R1=190,R2=300;
 el('circle',{cx:CX,cy:CY,r:R2,fill:'none',stroke:'#9ec5e8','stroke-width':4,'stroke-dasharray':'14 12'},svg);el('circle',{cx:CX,cy:CY,r:R1,fill:'none',stroke:'#9ec5e8','stroke-width':4,'stroke-dasharray':'14 12'},svg);
 el('circle',{cx:CX,cy:CY,r:RN,fill:'#fff4e6',stroke:'#f59f00','stroke-width':5},svg);tx(svg,'inti',CX,CY+RN+28,{s:26,c:'#e8590c'});
 const name=tx(svg,'',CX,52,{s:56,c:'#1c7ed6'}),info=tx(svg,'',CX,108,{s:34,c:'#5b6575'});
 el('rect',{x:30,y:790,width:940,height:180,rx:30,fill:'#fff',stroke:'#d5dbe3','stroke-width':4},svg);tx(svg,'Geser partikel dari sini ke atom',500,815,{s:30,c:'#8a94a6'});
 const layer=el('g',{},svg);const P=[];const kinds={p:['#fa5252','+','proton'],n:['#adb5bd','','neutron'],e:['#228be6','−','elektron']};
 const draw=k=>g=>{const[c,s]=kinds[k];const r=k==='e'?26:34;el('circle',{r,fill:c,stroke:'#1f2a44','stroke-width':3},g);el('circle',{r:r*.32,cx:-r*.35,cy:-r*.35,fill:'rgba(255,255,255,.6)'},g);if(s)tx(g,s,0,2,{s:r*1.3,c:'#fff'})};
 const where=o=>{const d=Math.hypot(o.x-CX,o.y-CY);if(o.data.k==='e')return Math.abs(d-R1)<55?1:Math.abs(d-R2)<55?2:0;return d<RN+12?'n':0};
 const upd=()=>{const np=P.filter(o=>o.data.k==='p'&&where(o)==='n').length,nn=P.filter(o=>o.data.k==='n'&&where(o)==='n').length,ne=P.filter(o=>o.data.k==='e'&&where(o)).length;
  name.textContent=np?EL[np]||('unsur no. '+np):'belum ada proton';info.textContent=`${np} proton · ${nn} neutron · ${ne} elektron`+(np?(ne===np?' · netral':ne>np?' · bermuatan −':' · bermuatan +'):'');return{np,nn,ne}};
 const tidy=()=>{const nuc=P.filter(o=>o.data.k!=='e'&&where(o)==='n');nuc.sort((a,b)=>a.data.k<b.data.k?1:-1);nuc.forEach((o,i)=>{const a=i*2.39996,r=26*Math.sqrt(i);o.set(CX+Math.cos(a)*r,CY+Math.sin(a)*r,true)});
  [1,2].forEach(sh=>{const es=P.filter(o=>o.data.k==='e'&&where(o)===sh),R=sh===1?R1:R2;es.forEach((o,i)=>{o.ang=(i/es.length)*Math.PI*2-Math.PI/2;o.sh=R;o.set(CX+Math.cos(o.ang)*R,CY+Math.sin(o.ang)*R,true)})});P.filter(o=>!where(o)).forEach(o=>{if(o.home[0]<0){o.g.remove();P.splice(P.indexOf(o),1)}else o.set(o.home[0],o.home[1],true)});upd()};
 const add=(k,x,y,tray)=>{const o=api.piece(x,y,draw(k),{layer,data:{k},onDrop:()=>{if(o.tray&&where(o)){o.tray=false;o.home=[-300,-300];add(k,x,y,true)}tidy()}});o.home=[x,y];o.tray=!!tray;P.push(o);return o};
 /* persediaan tak terbatas: setiap partikel yang dipakai langsung diganti */
 [['p',190],['n',500],['e',810]].forEach(([k,x])=>{tx(svg,kinds[k][2],x,948,{s:36,c:kinds[k][0]});add(k,x,875,true)});
 (goal.pre||[]).forEach(([k,sh])=>{const o=add(k,0,0);o.home=[-200,-200];if(k==='e'){o.set(CX+(sh===2?R2:R1),CY)}else o.set(CX,CY)});tidy();
 api.anim(t=>{P.forEach(o=>{if(o.data.k==='e'&&where(o)&&!o.g.classList.contains('on')){o.ang=(o.ang||0)+.012*(o.sh===R1?1:.7);o.set(CX+Math.cos(o.ang)*o.sh,CY+Math.sin(o.ang)*o.sh)}})});
 return{check:()=>{const c=upd();return goal.check(c)}}}}
LABS.atom8={title:'Membangun atom',done:'Kamu sudah membangun atom sendiri. Ingat: jumlah proton menentukan jenis unsur, dan atom netral punya elektron sama banyak dengan proton.',tasks:[
 {q:'Bangun atom Helium: 2 proton dan 2 neutron di inti, lalu 2 elektron di lintasan.',h:1000,setup:atomLab({check:c=>c.np===2&&c.nn===2&&c.ne===2?{ok:true,msg:'Helium! Proton dan neutron di inti, elektron berputar di lintasan.'}:{ok:false,msg:c.np!==2?'Jumlah proton di inti harus 2.':c.nn!==2?'Neutron di inti harus 2.':'Elektron di lintasan harus 2.'}})},
 {q:'Atom ini punya 3 proton tetapi baru 1 elektron. Tambahkan elektron sampai atomnya netral.',setup:atomLab({pre:[['p'],['p'],['p'],['n'],['n'],['n'],['n'],['e',1]],check:c=>c.ne===c.np&&c.np===3?{ok:true,msg:'Netral! Atom netral punya elektron sama banyak dengan proton (3 = 3).'}:{ok:false,msg:c.np!==3?'Jangan ubah protonnya, tetap 3.':c.ne<3?'Elektronnya masih kurang. Muatannya masih positif.':'Elektronnya kelebihan.'}})},
 {q:'Ini atom Karbon (6 proton). Ubah menjadi Nitrogen! Petunjuk: jenis unsur ditentukan oleh jumlah proton.',setup:atomLab({pre:[['p'],['p'],['p'],['p'],['p'],['p'],['n'],['n'],['n'],['n'],['n'],['n'],['e',1],['e',1],['e',2],['e',2],['e',2],['e',2]],check:c=>c.np===7?{ok:true,msg:'Nitrogen! Menambah satu proton mengubah unsurnya. Menambah neutron atau elektron tidak mengubah jenis unsur.'}:{ok:false,msg:c.np<7?'Belum Nitrogen. Apa yang menentukan jenis unsur?':'Protonnya kelebihan.'}})}]};

/* ================= LAB: Bilangan biner (Informatika kelas 7) ================= */
function binLab(n,bits){return api=>{const{svg,el,tx}=api;const vals=bits.map((_,i)=>2**(bits.length-1-i)),W=bits.length===3?260:210,x0=500-(bits.length-1)*W/2;const on=bits.map(()=>false);const L=[];
 tx(svg,'Jadikan nilainya',500,90,{s:40,c:'#5b6575'});tx(svg,String(n),500,175,{s:110,c:'#1c7ed6'});const sum=tx(svg,'',500,880,{s:44,c:'#2b8a3e'}),code=tx(svg,'',500,800,{s:60,c:'#1f2a44'});
 vals.forEach((v,i)=>{const x=x0+i*W,g=el('g',{},svg);tx(g,'nilai '+v,x,330,{s:32,c:'#1c7ed6'});const glow=el('circle',{cx:x,cy:470,r:95,fill:'#fff3bf',opacity:0},g);const b=el('circle',{cx:x,cy:470,r:72,fill:'#ced4da',stroke:'#1f2a44','stroke-width':5},g);
  el('rect',{x:x-28,y:540,width:56,height:44,rx:8,fill:'#868e96',stroke:'#1f2a44','stroke-width':4},g);const t=tx(g,'0',x,660,{s:64,c:'#868e96'});
  L.push({glow,b,t});api.tap(g,()=>{on[i]=!on[i];upd()})});
 const upd=()=>{let s=0;on.forEach((o,i)=>{const l=L[i];l.b.setAttribute('fill',o?'#ffd43b':'#ced4da');l.glow.setAttribute('opacity',o?1:0);l.t.textContent=o?'1':'0';l.t.setAttribute('fill',o?'#2b8a3e':'#868e96');if(o)s+=vals[i]});
  code.textContent=on.map(o=>o?'1':'0').join(' ');sum.textContent='nilai sekarang: '+(on.map((o,i)=>o?vals[i]:0).filter(Boolean).join(' + ')||'0')+' = '+s;return s};upd();
 return{check:()=>{const s=upd();return s===n?{ok:true,msg:`Tepat! ${on.map(o=>o?1:0).join('')} dalam biner = ${n}.`}:{ok:false,msg:s<n?`Nilainya baru ${s}, masih kurang ${n-s}.`:`Nilainya ${s}, kelebihan ${s-n}.`}}}}}
LABS.biner7={title:'Lampu biner',done:'Kamu sudah bisa membuat angka dengan lampu nyala-mati, persis seperti cara komputer menyimpan angka.',tasks:[
 {q:'Ketuk lampu untuk menyalakan atau mematikannya. Buat nilainya menjadi 5.',setup:binLab(5,[0,0,0])},
 {q:'Sekarang buat nilai 6.',setup:binLab(6,[0,0,0])},
 {q:'Ada lampu keempat bernilai 8! Buat nilai 11.',setup:binLab(11,[0,0,0,0])}]};

/* ================= LAB: Massa jenis & mengapung (IPA kelas 7) ================= */
function tankDraw(svg,el,y0=430){el('rect',{x:120,y:y0-60,width:760,height:470,rx:20,fill:'rgba(230,248,255,.5)',stroke:'#7b8a97','stroke-width':8},svg);
 const w=el('rect',{x:124,y:y0,width:752,height:406,fill:'#74c0fc',opacity:.75},svg);el('line',{x1:124,y1:y0,x2:876,y2:y0,stroke:'#fff','stroke-width':6},svg);return w}
LABS.apung7={title:'Mengapung atau tenggelam?',done:'Kamu sudah membuktikan sendiri: benda mengapung kalau massa jenisnya lebih kecil dari air, dan bentuk berongga membuat massa jenis rata-rata jadi kecil.',tasks:[
 {q:'Geser penggeser untuk membentuk kertas timah, dari bola padat sampai perahu. Cari bentuk yang mengapung, lalu tekan Periksa.',h:1000,setup:api=>{const{svg,el,tx}=api;tankDraw(svg,el,460);
  const obj=el('g',{},svg),lab=tx(svg,'',500,110,{s:40,c:'#1c7ed6'}),dj=tx(svg,'',500,170,{s:32,c:'#5b6575'});let v=0,y=300,vy=0;
  el('rect',{x:150,y:940,width:700,height:14,rx:7,fill:'#d5dbe3'},svg);const kn=el('circle',{cx:150,cy:947,r:34,fill:'#1cb0f6',stroke:'#fff','stroke-width':6},svg);tx(svg,'bola',150,890,{s:34,c:'#8a94a6'});tx(svg,'perahu',850,890,{s:34,c:'#8a94a6'});
  let drag=false;const mv=e=>{if(!drag)return;const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(svg.getScreenCTM().inverse());v=Math.max(0,Math.min(1,(q.x-150)/700));kn.setAttribute('cx',150+v*700);y=300;vy=0};
  kn.addEventListener('pointerdown',e=>{drag=true;try{kn.setPointerCapture(e.pointerId)}catch(_){}});kn.addEventListener('pointermove',mv);kn.addEventListener('pointerup',()=>drag=false);
  const rho=()=>lerp(2.7,.35,v);
  api.anim(t=>{const r=rho();const W=lerp(70,260,v),Hh=lerp(70,60,v);const floatY=460-Hh*.5+Hh*Math.min(1,r);const target=r<1?floatY:835-Hh/2;vy+=(target-y)*.02;vy*=.86;y+=vy;
   obj.innerHTML='';if(v<.35){const R=lerp(38,30,v/.35);el('circle',{cx:500,cy:y,r:R,fill:'#ced4da',stroke:'#495057','stroke-width':4},obj)}else{el('path',{d:`M${500-W/2} ${y-Hh/2} L${500+W/2} ${y-Hh/2} L${500+W*.36} ${y+Hh/2} L${500-W*.36} ${y+Hh/2} Z`,fill:'#e9ecef',stroke:'#495057','stroke-width':4},obj)}
   lab.textContent=v<.35?'bola padat':v<.7?'mangkuk kecil':'perahu lebar';dj.textContent='massa jenis rata-rata ≈ '+r.toFixed(1)+' g/cm³ (air = 1)'});
  return{check:()=>rho()<1?{ok:true,msg:'Mengapung! Bentuk perahu berisi udara, jadi massa jenis rata-ratanya lebih kecil dari air.'}:{ok:false,msg:'Masih tenggelam. Massa jenis rata-ratanya masih lebih besar dari 1. Coba bentuk yang lebih berongga.'}}}},
 {q:'Massa jenis air = 1 g/cm³. Geser setiap benda ke kotak yang tepat: MENGAPUNG atau TENGGELAM.',setup:api=>{const{svg,el,tx}=api;
  const B=[[60,520,420,'MENGAPUNG','#d3f9d8','#2b8a3e'],[520,520,420,'TENGGELAM','#d0ebff','#1864ab']];B.forEach(([x,y,w,l,f,c])=>{el('rect',{x,y,width:w,height:420,rx:30,fill:f,stroke:c,'stroke-width':5,'stroke-dasharray':'16 12'},svg);tx(svg,l,x+w/2,y+40,{s:34,c})});
  const items=[['kayu',.6,'#c08552'],['besi',7.9,'#868e96'],['gabus',.2,'#f4d58d'],['batu',2.6,'#8d7b68'],['es',.92,'#d0ebff'],['kaca',2.5,'#a5d8ff']];const pcs=[];
  items.forEach(([n,r,c],i)=>{const x=190+(i%3)*310,y=170+Math.floor(i/3)*170;pcs.push(api.piece(x,y,g=>{el('rect',{x:-95,y:-60,width:190,height:120,rx:22,fill:'#fff',stroke:'#1f2a44','stroke-width':4},g);el('rect',{x:-80,y:-46,width:44,height:44,rx:10,fill:c,stroke:'#1f2a44','stroke-width':3},g);tx(g,n,20,-24,{s:30});tx(g,r+' g/cm³',0,28,{s:26,c:'#5b6575'})},{data:{r}}))});
  return{check:()=>{let wrong=0,left=0;pcs.forEach(o=>{const inF=o.x>60&&o.x<480&&o.y>520,inT=o.x>520&&o.x<940&&o.y>520;if(!inF&&!inT)left++;else if((o.data.r<1)!==inF)wrong++});
   return left?{ok:false,msg:'Masih ada benda yang belum dimasukkan ke kotak.'}:wrong?{ok:false,msg:`Ada ${wrong} benda di kotak yang salah. Bandingkan angkanya dengan 1.`}:{ok:true,msg:'Semua tepat! Lebih kecil dari 1 mengapung, lebih besar dari 1 tenggelam.'}}}}}]};

/* ================= alat umum: kartu dipilah, kartu diurutkan, pilihan jawaban ================= */
function wrapT(s,n){const w=s.split(' '),L=[''];w.forEach(x=>{if((L[L.length-1]+' '+x).trim().length>n&&L[L.length-1])L.push(x);else L[L.length-1]=(L[L.length-1]+' '+x).trim()});return L}
function card(g,s,w,h,o={}){const{el}=window.__lab;el('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:20,fill:o.f||'#fff',stroke:o.c||'#1f2a44','stroke-width':4},g);if(o.ic)o.ic(g);const L=wrapT(s,o.n||Math.floor(w/17)),fs=o.s||(L.length>2?24:28);L.forEach((l,i)=>tx(g,l,o.ic?18:0,(i-(L.length-1)/2)*fs*1.15,{s:fs}))}
/* pilah: items [[teks,indeksKotak]], bins [[nama,warna]] */
function sortTask(items,bins,o={}){const f=api=>{const B=api.box;const pool=document.createElement('div');pool.className='pool';const bw=document.createElement('div');bw.className='bins';B.append(pool,bw);let sel=null;
 const cards=items.map(([t,b])=>{const c=document.createElement('button');c.className='cd';c.textContent=t;c.dataset.b=b;return c}).sort((a,b)=>hashS(a.textContent)-hashS(b.textContent));cards.forEach(c=>pool.appendChild(c));
 const BX=bins.map(([n,col],i)=>{const d=document.createElement('div');d.className='bin';d.style.setProperty('--c',col);d.style.setProperty('--b',col+'18');d.innerHTML=`<h4>${n}</h4>`;d.dataset.i=i;bw.appendChild(d);return d});
 cards.forEach(c=>c.onclick=e=>{e.stopPropagation();if(S.lock)return;if(c.parentElement!==pool){pool.appendChild(c);c.classList.remove('sel');sel=null;return}cards.forEach(x=>x.classList.remove('sel'));sel=sel===c?null:c;if(sel)c.classList.add('sel')});
 BX.forEach(d=>d.onclick=()=>{if(S.lock||!sel)return;d.appendChild(sel);sel.classList.remove('sel');sel=null});
 return{check:()=>{const left=cards.filter(c=>c.parentElement===pool).length,wrong=cards.filter(c=>c.parentElement!==pool&&c.parentElement.dataset.i!==c.dataset.b).length;return left?{ok:false,msg:'Masih ada kartu yang belum dimasukkan ke kotak.'}:wrong?{ok:false,msg:`Ada ${wrong} kartu di kotak yang salah. ${o.hint||'Baca lagi pelan-pelan.'}`}:{ok:true,msg:o.why}}}};f.html=true;f.tip='Ketuk kartu, lalu ketuk kotaknya. Ketuk kartu di kotak untuk mengeluarkannya.';return f}

function hashS(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%9973;return h}
/* urutkan: items dalam urutan benar; diletakkan di slot bernomor */
function orderTask(items,o={}){const f=api=>{const B=api.box,L=document.createElement('div');L.className='olist';B.appendChild(L);const seq=[];
 const cards=items.map((t,i)=>{const c=document.createElement('button');c.className='cd';c.dataset.i=i;c.innerHTML=`<span class="no" style="visibility:hidden">0</span>${t}`;return c}).sort((a,b)=>hashS(a.textContent)-hashS(b.textContent));cards.forEach(c=>L.appendChild(c));
 const upd=()=>cards.forEach(c=>{const k=seq.indexOf(c),n=c.querySelector('.no');n.style.visibility=k<0?'hidden':'visible';n.textContent=k+1+(o.lbl&&k>=0?'':'');c.classList.toggle('sel',k>=0);if(o.lbl){let t=c.querySelector('.lb');if(!t){t=document.createElement('small');t.className='lb';t.style.cssText='display:block;color:#1c7ed6;font-size:12px;margin-top:4px';c.appendChild(t)}t.textContent=k>=0?o.lbl[k]:''}});
 cards.forEach(c=>c.onclick=()=>{if(S.lock)return;const k=seq.indexOf(c);if(k>=0)seq.splice(k);else seq.push(c);upd()});
 return{check:()=>{if(seq.length<items.length)return{ok:false,msg:'Ketuk semua kartu sesuai urutannya.'};const w=seq.filter((c,k)=>+c.dataset.i!==k).length;if(w){const s0=seq.findIndex((c,k)=>+c.dataset.i!==k);seq.splice(s0);upd();return{ok:false,msg:`Urutan ke-${s0+1} belum tepat. Urutan sesudahnya dihapus, coba lagi. ${o.hint||''}`}}return{ok:true,msg:o.why}}}};f.html=true;f.tip='Ketuk kartu satu per satu sesuai urutan. Ketuk lagi untuk membatalkan.';return f}

function chips(api,opts,y,onPick){const{svg,el,tx}=api;const n=opts.length,w=Math.min(n<=2?420:220,900/n-16);let sel=-1;const G=[];opts.forEach((t,i)=>{const x=500+(i-(n-1)/2)*(w+16),g=el('g',{},svg);const r=el('rect',{x:x-w/2,y:y-48,width:w,height:96,rx:22,fill:'#fff',stroke:'#d5dbe3','stroke-width':5},g);tx(g,t,x,y,{s:w>300?40:t.length>8?26:36});G.push(r);api.tap(g,()=>{sel=i;G.forEach((q,j)=>{q.setAttribute('stroke',j===i?'#1cb0f6':'#d5dbe3');q.setAttribute('fill',j===i?'#ddf4ff':'#fff')});onPick&&onPick(i)})});return()=>sel}

/* ================= Matematika ================= */
function stripTask(n1,d1,n2,d2,op){return api=>{const{svg,el,tx}=api;const X=80,W=840,Y=330,H=150;let d=d1,f=n1,rem=new Set(),add=0;const g=el('g',{},svg);
 tx(svg,`${n1}/${d1} ${op} ${n2}/${d2} = ?`,500,90,{s:64,c:'#1f2a44'});const info=tx(svg,'',500,560,{s:40,c:'#1c7ed6'});
 const piece2=el('g',{},svg);el('rect',{x:X,y:640,width:W/d2*n2,height:110,rx:10,fill:'#4dabf7',stroke:'#1f2a44','stroke-width':4},piece2);tx(svg,`${n2}/${d2}`,X+W/d2*n2+20,695,{s:40,c:'#1c7ed6',a:'start'});
 const draw=()=>{g.innerHTML='';const pw=W/d;for(let i=0;i<d;i++){const col=i<f&&!rem.has(i)?'#ff922b':i>=f&&i<f+add?'#4dabf7':'#fff';const r=el('rect',{x:X+i*pw,y:Y,width:pw,height:H,fill:col,stroke:'#1f2a44','stroke-width':4},g);
   if(i<f+add)api.tap(r,()=>{if(d!==d2){info.textContent='Ukuran potongannya belum sama! Potong dulu.';return}if(op==='−'&&i<f){rem.has(i)?rem.delete(i):rem.add(i)}draw()})}
  const left=op==='−'?f-rem.size:f+add;info.textContent=d!==d2?`pita: ${f}/${d}`:`pita: ${left}/${d}`};
 const bt=el('g',{},svg);el('rect',{x:300,y:820,width:400,height:100,rx:24,fill:'#1cb0f6'},bt);tx(bt,'✂ potong jadi 2',500,870,{s:36,c:'#fff'});api.tap(bt,()=>{if(d*2>d2*1&&d>=d2){info.textContent='Sudah cukup kecil.';return}d*=2;f*=2;rem.clear();draw()});
 if(op==='+'){const ad=el('g',{},svg);el('rect',{x:700,y:640,width:220,height:110,rx:20,fill:'#fff',stroke:'#1cb0f6','stroke-width':5},ad);tx(ad,'+ tambah',810,695,{s:34,c:'#1c7ed6'});api.tap(ad,()=>{if(d!==d2){info.textContent='Ukuran potongannya belum sama! Potong dulu.';return}if(add<n2)add++;draw()})}
 draw();const ans=op==='−'?n1*(d2/d1)-n2:n1*(d2/d1)+n2;
 return{check:()=>{if(d!==d2)return{ok:false,msg:`Potong dulu pitanya sampai ukuran potongannya sama dengan 1/${d2}.`};const left=op==='−'?f-rem.size:f+add;
  if(op==='−'&&rem.size!==n2)return{ok:false,msg:`Ketuk ${n2} potongan oranye untuk dipakai (diambil).`};if(op==='+'&&add!==n2)return{ok:false,msg:`Tambahkan ${n2} potongan biru.`};
  return left===ans?{ok:true,msg:`Benar! ${n1}/${d1} = ${n1*(d2/d1)}/${d2}, jadi hasilnya ${ans}/${d2}.`}:{ok:false,msg:'Coba hitung lagi potongannya.'}}}}}
LABS.pecahan7={title:'Memotong pita',done:'Kamu sudah membuktikan sendiri: samakan dulu ukuran potongannya (penyebut), baru dikurangi atau ditambah.',tasks:[
 {q:'Pita 3/4 meter dipakai 1/8 meter. Potong pitanya sampai ukurannya sama, lalu ketuk 1 potongan yang dipakai.',setup:stripTask(3,4,1,8,'−')},
 {q:'Sekarang 1/2 + 1/4. Samakan dulu ukurannya, lalu tambahkan potongan biru.',setup:stripTask(1,2,1,4,'+')}]};
function dealTask(a,b,tot,opts,ans,who='Ani',part){return api=>{const{svg,el,tx}=api;tx(svg,`Ani : Budi = ${a} : ${b}`,500,70,{s:56});tx(svg,`Jumlah kelereng: ${tot}`,500,135,{s:38,c:'#5b6575'});
 const pile=el('g',{},svg),J=[el('g',{},svg),el('g',{},svg)];let given=0,rounds=0;const info=tx(svg,'',500,630,{s:44,c:'#1c7ed6'});
 [['Ani',260,'#228be6'],['Budi',740,'#e64980']].forEach(([n,x,c],i)=>{el('rect',{x:x-170,y:200,width:340,height:330,rx:30,fill:'rgba(255,255,255,.7)',stroke:'#1f2a44','stroke-width':5},svg);tx(svg,n,x,570,{s:40,c})});
 const draw=()=>{pile.innerHTML='';J[0].innerHTML='';J[1].innerHTML='';const cols=['#74c0fc','#1971c2','#0b4f8a','#4dabf7','#1864ab','#a5d8ff'];
  for(let i=0;i<tot-given;i++)el('circle',{cx:160+(i%14)*52,cy:700+Math.floor(i/14)*50,r:22,fill:'#adb5bd',stroke:'#495057','stroke-width':2},pile);
  for(let r=0;r<rounds;r++){for(let i=0;i<a;i++)el('circle',{cx:260-(a-1)*24+i*48,cy:495-r*48,r:20,fill:cols[r%6],stroke:'#1f2a44','stroke-width':2},J[0]);for(let i=0;i<b;i++)el('circle',{cx:740-(b-1)*24+i*48,cy:495-r*48,r:20,fill:['#faa2c1','#c2255c','#7a1238','#f783ac','#a61e4d','#fcc2d7'][r%6],stroke:'#1f2a44','stroke-width':2},J[1])}
  info.textContent=`putaran: ${rounds}`+(given>=tot?' · kelereng habis!':'')};
 const bt=el('g',{},svg);el('rect',{x:220,y:810,width:560,height:100,rx:24,fill:'#1cb0f6'},bt);tx(bt,'bagikan 1 putaran',500,860,{s:42,c:'#fff'});api.tap(bt,()=>{if(given+a+b<=tot){given+=a+b;rounds++;draw()}});draw();
 const pick=chips(api,opts,1010,null);
 return{check:()=>{if(given<tot)return{ok:false,msg:'Bagikan dulu sampai kelerengnya habis.'};const s=pick();if(s<0)return{ok:false,msg:'Pilih berapa kelereng Ani.'};return opts[s]==String(ans)?{ok:true,msg:`Benar! ${rounds} putaran × ${part||a} = ${ans} kelereng untuk ${who}.`}:{ok:false,msg:'Hitung lagi: banyak putaran dikali bagian Ani.'}}}}}
LABS.rasio7={title:'Membagi kelereng',done:'Cara putaran: satu putaran = jumlah perbandingan, lalu kalikan bagian masing-masing.',tasks:[
 {q:'Bagikan 20 kelereng dengan perbandingan 3 : 2. Ketuk "bagikan 1 putaran" sampai habis, lalu pilih kelereng Ani.',h:1080,setup:dealTask(3,2,20,['8','10','12','15'],12)},
 {q:'Sekarang 1 : 3 dengan 16 kelereng. Berapa kelereng Budi? Pilih jawabannya (Budi = bagian 3).',h:1080,setup:dealTask(1,3,16,['4','8','12','13'],12,'Budi',3)}]};
function numLine(api,lo,hi,y){const{svg,el,tx}=api;const X0=70,X1=930,sx=(X1-X0)/(hi-lo);el('line',{x1:X0-30,y1:y,x2:X1+30,y2:y,stroke:'#1f2a44','stroke-width':6},svg);
 for(let v=lo;v<=hi;v++){const x=X0+(v-lo)*sx;el('line',{x1:x,y1:y-(v%5===0?22:12),x2:x,y2:y+(v%5===0?22:12),stroke:'#1f2a44','stroke-width':v===0?6:3},svg);if(v%5===0||hi-lo<=12)tx(svg,String(v),x,y+56,{s:v===0?42:36,c:v<0?'#e03131':v>0?'#1c7ed6':'#1f2a44'})}return{X:v=>X0+(v-lo)*sx,V:x=>Math.round((x-X0)/sx+lo)}}
LABS.bulat7={title:'Garis bilangan',done:'Di garis bilangan, makin ke kiri makin kecil. Tanda sama hasilnya positif, tanda beda hasilnya negatif.',tasks:[
 {q:'Geser setiap bilangan ke tempatnya di garis bilangan. Lihat mana yang paling kecil!',setup:api=>{const{svg,el,tx}=api;const nl=numLine(api,-15,15,620);const vals=[2,-13,-6,10];const pcs=[];
  vals.forEach((v,i)=>pcs.push(api.piece(200+i*200,250,g=>{el('rect',{x:-70,y:-46,width:140,height:92,rx:20,fill:'#fff',stroke:v<0?'#e03131':'#1c7ed6','stroke-width':5},g);tx(g,String(v),0,2,{s:44,c:v<0?'#e03131':'#1c7ed6'})},{data:{v},onDrop:p=>{if(Math.abs(p.y-540)<160){const val=nl.V(p.x);p.val=val;p.set(nl.X(val),540,true)}else{p.val=undefined;p.set(p.home[0],p.home[1],true)}}})));
  tx(svg,'↓ letakkan di atas garis',500,420,{s:34,c:'#8a94a6'});
  return{check:()=>{const left=pcs.filter(p=>p.val===undefined).length;if(left)return{ok:false,msg:'Letakkan semua bilangan di atas garis.'};const w=pcs.filter(p=>p.val!==p.data.v);return w.length?{ok:false,msg:`${w[0].data.v} belum di tempatnya. Negatif ada di kiri nol.`}:{ok:true,msg:'Tepat! Urutan dari kecil: −13, −6, 2, 10. Makin kiri makin kecil.'}}}}},
 {q:'3 × (−2): loncat 3 kali, setiap loncat 2 langkah ke KIRI. Ketuk "loncat" 3 kali, lalu pilih hasilnya.',h:1000,setup:api=>{const{svg,el,tx}=api;const nl=numLine(api,-8,8,520);let pos=0,n=0;const fr=el('g',{},svg);const arcs=el('g',{},svg);
  const draw=()=>{fr.innerHTML='';el('circle',{cx:nl.X(pos),cy:470,r:30,fill:'#40c057',stroke:'#1f2a44','stroke-width':4},fr);tx(fr,String(n),nl.X(pos),472,{s:30,c:'#fff'})};draw();
  const bt=el('g',{},svg);el('rect',{x:330,y:660,width:340,height:96,rx:24,fill:'#1cb0f6'},bt);tx(bt,'loncat ↶',500,708,{s:38,c:'#fff'});
  api.tap(bt,()=>{if(n>=3)return;const a=pos;pos-=2;n++;el('path',{d:`M${nl.X(a)} 470 Q ${(nl.X(a)+nl.X(pos))/2} 340 ${nl.X(pos)} 470`,fill:'none',stroke:'#e8590c','stroke-width':6,'stroke-dasharray':'14 10'},arcs);draw()});
  const pick=chips(api,['6','−5','−6','−8'],880);return{check:()=>{if(n<3)return{ok:false,msg:'Loncat dulu 3 kali.'};const s=pick();return s===2?{ok:true,msg:'3 × (−2) = −6. Positif kali negatif hasilnya negatif.'}:{ok:false,msg:s<0?'Pilih hasilnya.':'Lihat posisi katak sekarang.'}}}}}]};

/* ================= IPA ================= */
LABS.ilmiah7={title:'Langkah metode ilmiah',done:'Metode ilmiah: rumuskan masalah, buat hipotesis, uji dengan percobaan, analisis data, lalu simpulkan.',tasks:[
 {q:'Tanaman di dekat jendela tumbuh miring. Susun langkah ilmuwan menyelidikinya dengan urutan yang benar.',setup:orderTask(['Merumuskan masalah: kenapa tanaman miring?','Membuat hipotesis: tanaman tumbuh ke arah cahaya','Melakukan percobaan dan mencatat data','Menganalisis data','Menarik kesimpulan'],{why:'Urutannya tepat! Masalah → hipotesis → percobaan → analisis → kesimpulan.',fs:24})},
 {q:'Alat ukur mana yang paling teliti? Pilah ke kotak ketelitiannya.',setup:sortTask([['penggaris',0],['jangka sorong',1],['mikrometer sekrup',2]],[['1 mm','#868e96'],['0,1 mm','#1c7ed6'],['0,01 mm','#2b8a3e']],{why:'Mikrometer sekrup paling teliti (0,01 mm), lalu jangka sorong (0,1 mm), lalu penggaris (1 mm).',cols:3})}]};
LABS.muai7={title:'Celah rel kereta',done:'Benda memuai saat panas dan menyusut saat dingin. Celah dan kabel kendur memberi ruang untuk itu.',tasks:[
 {q:'Atur lebar celah rel, lalu tekan "siang panas!". Cari celah yang membuat rel tidak melengkung.',setup:api=>{const{svg,el,tx}=api;let gap=0,heat=0,run=false;const rail=el('g',{},svg),info=tx(svg,'',500,150,{s:40,c:'#1c7ed6'});
  el('rect',{x:150,y:860,width:700,height:14,rx:7,fill:'#d5dbe3'},svg);const kn=el('circle',{cx:150,cy:867,r:34,fill:'#1cb0f6',stroke:'#fff','stroke-width':6},svg);tx(svg,'rapat',150,810,{s:34,c:'#8a94a6'});tx(svg,'lebar',850,810,{s:34,c:'#8a94a6'});
  let dr=false;kn.addEventListener('pointerdown',e=>{if(S.lock)return;dr=true;run=false;heat=0;try{kn.setPointerCapture(e.pointerId)}catch(_){}});kn.addEventListener('pointermove',e=>{if(!dr)return;const q=pt(svg,e);gap=Math.max(0,Math.min(1,(q.x-150)/700));kn.setAttribute('cx',150+gap*700)});kn.addEventListener('pointerup',()=>dr=false);
  const bt=el('g',{},svg);el('rect',{x:300,y:900,width:400,height:90,rx:24,fill:'#ff922b'},bt);tx(bt,'☀ siang panas!',500,945,{s:36,c:'#fff'});api.tap(bt,()=>{run=true;heat=0});
  api.anim(()=>{if(run)heat=Math.min(1,heat+.012);const G=6+gap*60,exp=heat*34,over=Math.max(0,exp-G);rail.innerHTML='';for(let i=0;i<9;i++)el('rect',{x:110+i*95,y:520,width:40,height:46,rx:6,fill:'#a0703c'},rail);
   const half=380+exp/2,ybend=over*5;['L','R'].forEach((s2,j)=>{const x0=j?500+G/2-exp/2*0:110,x1=j?890:500-G/2;const a=j?500+G/2-(G>exp?exp/2:G/2):110,b=j?890:500-G/2+(G>exp?exp/2:G/2);
    el('path',{d:`M${a} 500 Q ${(a+b)/2} ${500-ybend} ${b} 500 L ${b} 530 Q ${(a+b)/2} ${530-ybend} ${a} 530 Z`,fill:'#868e96',stroke:'#1f2a44','stroke-width':4},rail)});
   info.textContent=!run?`celah: ${Math.round(G/6)} mm`:over>0?'Rel saling dorong dan melengkung!':'Aman! Celahnya cukup.'});
  return{check:()=>{const G=6+gap*60;return !run?{ok:false,msg:'Tekan "siang panas!" dulu untuk menguji.'}:G>=34?{ok:true,msg:'Celah memberi ruang saat besi memuai, jadi rel tidak melengkung.'}:{ok:false,msg:'Rel masih melengkung. Celahnya kurang lebar.'}}}}},
 {q:'Mana yang memanfaatkan pemuaian? Pilah kartunya.',setup:sortTask([['Celah pada sambungan rel',0],['Kabel listrik dipasang kendur',0],['Tutup botol logam disiram air panas',0],['Kaca jendela dipasang agak longgar',0],['Air dibekukan jadi es batu',1],['Garam larut dalam air',1]],[['Pemuaian','#e8590c'],['Bukan','#868e96']],{why:'Celah rel, kabel kendur, tutup botol, dan kaca longgar semuanya memberi ruang untuk memuai.',fs:24})}]};

/* ================= IPS ================= */
LABS.lokasi7={title:'Lokasi relatif & absolut',done:'Lokasi relatif dilihat dari sekitarnya, lokasi absolut memakai garis lintang dan bujur.',tasks:[
 {q:'Pilah setiap keterangan: lokasi RELATIF atau ABSOLUT?',setup:sortTask([['Sekolahku dekat pasar',0],['Di seberang sungai',0],['Di sebelah masjid raya',0],['8° LS, 118° BT',1],['2° LU, 99° BT',1],['6° LU sampai 11° LS',1]],[['Relatif','#e8590c'],['Absolut','#1c7ed6']],{why:'Relatif memakai patokan sekitar, absolut memakai angka lintang dan bujur.'})},
 {q:'Letakkan pin di titik 2° LS, 120° BT. Ingat: LS di bawah khatulistiwa.',setup:api=>{const{svg,el,tx}=api;const X=v=>140+(v-100)*24,Y=v=>460-v*40;
  el('rect',{x:80,y:150,width:880,height:620,rx:20,fill:'#d0ebff',stroke:'#1f2a44','stroke-width':4},svg);
  for(let b=100;b<=135;b+=5){el('line',{x1:X(b),y1:150,x2:X(b),y2:770,stroke:'#74c0fc','stroke-width':2},svg);tx(svg,b+'°',X(b),805,{s:30,c:'#1c7ed6'})}
  for(let l=-6;l<=6;l+=2){el('line',{x1:80,y1:Y(l),x2:960,y2:Y(l),stroke:l===0?'#e03131':'#74c0fc','stroke-width':l===0?5:2},svg);tx(svg,l===0?'0°':Math.abs(l)+'° '+(l>0?'LU':'LS'),74,Y(l),{s:28,c:l===0?'#e03131':'#1c7ed6',a:'end'})}
  tx(svg,'khatulistiwa',860,Y(0)-20,{s:30,c:'#e03131'});
  const pin=api.piece(500,930,g=>{el('path',{d:'M0 0 C -30 -40 -30 -80 0 -80 C 30 -80 30 -40 0 0 Z',fill:'#e03131',stroke:'#1f2a44','stroke-width':4},g);el('circle',{cx:0,cy:-55,r:12,fill:'#fff'},g)},{onDrop:p=>{}});
  return{check:()=>{const b=(pin.x-140)/24+100,l=(460-pin.y)/40;return Math.abs(b-120)<=1.5&&Math.abs(l+2)<=.6?{ok:true,msg:'Tepat! 2° LS (di bawah khatulistiwa) dan 120° BT.'}:{ok:false,msg:`Pinmu di sekitar ${Math.abs(l).toFixed(0)}° ${l>=0?'LU':'LS'}, ${b.toFixed(0)}° BT. Cari 2° LS dan 120° BT.`}}}}}]};
LABS.gempa7={title:'Lempeng & gempa',done:'Lempeng yang tersangkut menyimpan tenaga, lalu lepas tiba-tiba sebagai gempa. Saat gempa, lindungi kepala di bawah meja kokoh.',tasks:[
 {q:'Geser lempeng kanan ke kiri untuk mendorong. Perhatikan tenaganya menumpuk sampai lempeng lepas!',setup:api=>{const{svg,el,tx}=api;let push=0,snapped=false,shake=0;const G=el('g',{},svg),info=tx(svg,'',500,130,{s:40,c:'#1c7ed6'});
  const plateR=api.piece(720,520,g=>{el('rect',{x:-230,y:-60,width:460,height:120,rx:12,fill:'#9c6644',stroke:'#1f2a44','stroke-width':4},g);el('rect',{x:-230,y:-80,width:460,height:26,rx:8,fill:'#69db7c',stroke:'#1f2a44','stroke-width':4},g);tx(g,'⇦ geser',0,10,{s:34,c:'#fff'})},{onDrop:p=>{p.set(Math.max(p.x,700),520,true)}});
  api.anim(t=>{push=snapped?0:Math.max(0,Math.min(1,(720-plateR.x)/1+0))*0;const d=Math.max(0,750-plateR.x);if(!snapped)push=Math.min(1,d/40);if(push>=1&&!snapped){snapped=true;shake=1;snd(true)}if(shake>0)shake=Math.max(0,shake-.01);
   G.innerHTML='';el('rect',{x:60,y:600,width:880,height:90,fill:'#ff922b',opacity:.8},G);const sx=Math.sin(t*50)*14*shake;el('rect',{x:40+sx,y:460,width:440,height:120,rx:12,fill:'#b08968',stroke:'#1f2a44','stroke-width':4},G);el('rect',{x:40+sx,y:440,width:440,height:26,rx:8,fill:'#8ce99a',stroke:'#1f2a44','stroke-width':4},G);
   el('rect',{x:880,y:250,width:60,height:180,rx:30,fill:'#fff',stroke:'#1f2a44','stroke-width':4},G);el('rect',{x:885,y:425-170*(snapped?0:push),width:50,height:170*(snapped?0:push),rx:25,fill:push>.8?'#fa5252':'#ffa94d'},G);tx(G,'tenaga',910,465,{s:30});
   if(shake>0)for(let i=0;i<3;i++)el('circle',{cx:490,cy:450,r:60+i*70+((t*200)%70),fill:'none',stroke:'#e8590c','stroke-width':5,opacity:shake},G);
   info.textContent=snapped?(shake>0?'GEMPA! Tenaga lepas tiba-tiba.':'Tenaga sudah lepas.'):push>0?'Tersangkut… tenaga menumpuk!':'Geser lempeng kanan ke kiri'});svg.insertBefore(G,svg.firstChild);
  return{check:()=>snapped?{ok:true,msg:'Lempeng tersangkut, tenaga menumpuk, lalu lepas sekaligus. Hentakan itulah gempa.'}:{ok:false,msg:'Dorong terus lempengnya sampai tenaganya penuh.'}}}},
 {q:'Saat gempa di dalam kelas, mana yang BENAR dan mana yang SALAH?',setup:sortTask([['Berlindung di bawah meja kokoh',0],['Melindungi kepala dengan tangan atau tas',0],['Menjauhi kaca dan lemari',0],['Berlari sambil berdesakan',1],['Berdiri di dekat jendela kaca',1],['Memakai lift',1]],[['Benar','#2b8a3e'],['Salah','#e03131']],{why:'Lindungi kepala, berlindung di bawah meja kokoh, dan jauhi kaca.',fs:24})}]};

/* ================= Bahasa ================= */
LABS.toba7={title:'Struktur teks deskripsi',done:'Teks deskripsi: identifikasi, deskripsi bagian, lalu simpulan atau kesan.',tasks:[
 {q:'Susun kalimat-kalimat ini menjadi teks deskripsi yang urut.',setup:orderTask(['Danau Toba adalah danau vulkanik terbesar di Indonesia.','Di tengahnya ada Pulau Samosir yang hijau.','Airnya biru jernih dan anginnya sejuk.','Pemandangan Danau Toba sungguh menakjubkan.'],{lbl:['identifikasi','deskripsi bagian','deskripsi bagian','kesan'],why:'Identifikasi dulu, lalu deskripsi bagian, ditutup dengan kesan.',fs:24})},
 {q:'Pilah: mana kata konkret (bisa ditangkap pancaindra) dan mana yang bukan?',setup:sortTask([['air biru jernih',0],['angin sejuk',0],['ombak berdebur',0],['harapan',1],['kebahagiaan',1],['ide',1]],[['Konkret','#1c7ed6'],['Bukan konkret','#868e96']],{why:'Kata konkret bisa dilihat, didengar, atau dirasakan pancaindra.'})}]};
LABS.fantasi7={title:'Struktur cerita fantasi',done:'Orientasi (tenang), komplikasi (badai), resolusi (sampai pelabuhan).',tasks:[
 {q:'Susun cerita fantasi ini: mana orientasi, komplikasi, dan resolusi?',setup:orderTask(['Sinta menemukan sepatu ajaib yang bisa berjalan di atas air.','Di tengah laut, sepatunya kehilangan keajaiban dan Sinta mulai tenggelam!','Seekor penyu raksasa menolongnya dan mengantarnya ke pantai.'],{lbl:['orientasi','komplikasi','resolusi'],why:'Awal mengenalkan tokoh, lalu masalah muncul, lalu masalah selesai.',fs:24})},
 {q:'Pilah kalimat ini ke bagian ceritanya.',setup:sortTask([['Di sebuah desa di kaki gunung, hiduplah Bayu.',0],['Tiba-tiba naga datang menyemburkan api!',1],['Bayu dan naga akhirnya berteman.',2]],[['Orientasi','#1c7ed6'],['Komplikasi','#e8590c'],['Resolusi','#2b8a3e']],{why:'Pengenalan → masalah → penyelesaian.',cols:1,cw:900,fs:26,bh:360})}]};
function wordTask(words,ans,why){const f=api=>{const B=api.box,sen=document.createElement('div'),pool=document.createElement('div');sen.className='sent';pool.className='pool';B.append(sen,pool);
 const ws=words.map((w,i)=>{const c=document.createElement('button');c.className='cd wd';c.textContent=w;return c}).sort((a,b)=>hashS(a.textContent+1)-hashS(b.textContent+1));ws.forEach(c=>{pool.appendChild(c);c.onclick=()=>{if(S.lock)return;(c.parentElement===pool?sen:pool).appendChild(c)}});
 return{check:()=>{const got=[...sen.children].map(c=>c.textContent);if(got.length<ans.length)return{ok:false,msg:'Pakai semua kata.'};return got.join(' ')===ans.join(' ')?{ok:true,msg:why}:{ok:false,msg:'Urutan katanya belum tepat. Ketuk kata di kalimat untuk mengembalikannya.'}}}};f.html=true;f.tip='Ketuk kata untuk menyusun kalimat.';return f}

LABS.intro7={title:'Introducing myself',done:'My name is…, I am … years old, I am from… Kamu sudah bisa memperkenalkan diri!',tasks:[
 {q:'Susun kata menjadi kalimat perkenalan: "Nama saya Rina."',setup:wordTask(['name','My','Rina.','is'],['My','name','is','Rina.'],'My name is Rina.')},
 {q:'Susun: "Saya berumur tiga belas tahun."',setup:wordTask(['thirteen','I','old.','am','years'],['I','am','thirteen','years','old.'],'I am thirteen years old.')},
 {q:'Susun: "Saya dari Bima."',setup:wordTask(['from','am','Bima.','I'],['I','am','from','Bima.'],'I am from Bima.')}]};
function keyTask(sents){const f=api=>{const B=api.box;let key=null;const keys=document.createElement('div');keys.className='keys';const K=[['am','#7048e8'],['is','#e8590c'],['are','#1c7ed6']];const kb=[];
 const rows=sents.map(([a,b,ans])=>{const r=document.createElement('div');r.className='srow';r.innerHTML=`${a} <span class="blank">___</span> ${b}`;const bl=r.querySelector('.blank');bl.dataset.ans=ans;bl.onclick=()=>{if(S.lock||!key)return;bl.textContent=key[0];bl.style.color=key[1];bl.dataset.v=key[0]};B.appendChild(r);return bl});
 K.forEach(k=>{const b=document.createElement('button');b.className='cd key';b.textContent='🔑 '+k[0];b.style.color=k[1];b.onclick=()=>{key=k;kb.forEach(x=>x.classList.toggle('sel',x===b))};kb.push(b);keys.appendChild(b)});B.appendChild(keys);
 return{check:()=>{if(rows.some(b=>!b.dataset.v))return{ok:false,msg:'Isi semua titik-titik dengan kunci.'};const w=rows.filter(b=>b.dataset.v!==b.dataset.ans).length;return w?{ok:false,msg:`Ada ${w} kunci yang tidak cocok. Hitung orangnya: satu → is, banyak → are, I → am.`}:{ok:true,msg:'Semua kunci cocok!'}}}};f.html=true;f.tip='Ketuk kunci dulu, lalu ketuk titik-titiknya.';return f}

LABS.tobe7={title:'Kunci am, is, are',done:'I → am. He, she, it, satu orang → is. You, we, they, banyak orang → are.',tasks:[
 {q:'Geser kunci yang cocok ke setiap kalimat.',setup:keyTask([['I','happy.','am'],['Rani','kind.','is'],['They','my friends.','are'],['The cat','cute.','is']])},
 {q:'Satu lagi! Perhatikan jumlah orangnya.',setup:keyTask([['Dika and Rani','students.','are'],['You','smart.','are'],['He','from Bima.','is'],['We','ready.','are']])}]};

/* ================= Pancasila & PAI ================= */
LABS.lahir7={title:'Garis waktu Pancasila',done:'29 Mei–1 Juni sidang BPUPK, 1 Juni usul nama Pancasila, 22 Juni Piagam Jakarta, 18 Agustus 1945 PPKI menetapkan Pancasila.',tasks:[
 {q:'Susun peristiwa kelahiran Pancasila sesuai urutan waktunya (1945).',setup:orderTask(['Sidang pertama BPUPK membahas dasar negara','Soekarno berpidato mengusulkan nama Pancasila','Panitia Sembilan menghasilkan Piagam Jakarta','PPKI menetapkan UUD 1945 dan Pancasila'],{lbl:['29 Mei','1 Juni','22 Juni','18 Agustus'],why:'Urutannya tepat!',fs:24})}]};
LABS.norma7={title:'Siapa yang menegur?',done:'Agama → dosa, kesusilaan → hati nurani, kesopanan → ditegur masyarakat, hukum → sanksi dari negara.',tasks:[
 {q:'Pilah setiap kejadian ke norma yang menegurnya.',setup:sortTask([['Mencontek lalu merasa bersalah',1],['Pergi tanpa pamit, ditegur tetangga',2],['Naik motor tanpa helm, ditilang',3],['Meninggalkan salat',0],['Berbohong lalu hati tidak tenang',1],['Mencuri, dihukum penjara',3]],[['Agama','#2b8a3e'],['Kesusilaan','#e03131'],['Kesopanan','#e8590c'],['Hukum','#1c7ed6']],{why:'Lihat siapa yang menegur: Allah, hati nurani, masyarakat, atau negara.',fs:22,bh:380,hint:'Tanyakan: siapa yang menegur?'})}]};
LABS.pedoman7={title:'Sumber ajaran & alif lam',done:'Sumber ajaran: Al-Qur\'an, hadis/sunah, lalu ijtihad. Qamariyah dibaca jelas, syamsiyah dibaca lebur.',tasks:[
 {q:'Susun sumber ajaran Islam dari yang utama.',setup:orderTask(['Al-Qur\'an','Hadis atau sunah','Ijtihad'],{why:'Al-Qur\'an pertama, hadis/sunah kedua, ijtihad ketiga.'})},
 {q:'Pilah: alif lam dibaca JELAS (qamariyah) atau LEBUR (syamsiyah)?',setup:sortTask([['al-qamar',0],['al-kitāb',0],['al-bait',0],['asy-syams',1],['an-nūr',1],['ar-raḥmān',1]],[['Jelas (qamariyah)','#1c7ed6'],['Lebur (syamsiyah)','#e8590c'],],{why:'Syamsiyah: lam lebur dan huruf sesudahnya bertasydid (asy-syams, an-nūr, ar-raḥmān).',cols:3,cw:280})}]};
LABS.sujud7={title:'Sujud apa?',done:'Syukur karena nikmat, sahwi karena lupa dalam salat, tilawah karena ayat sajdah.',tasks:[
 {q:'Pilah setiap kejadian ke sujud yang tepat.',setup:sortTask([['Mendapat nilai rapor yang bagus',0],['Selamat dari kecelakaan',0],['Ragu jumlah rakaat salat',1],['Lupa duduk tasyahud awal',1],['Membaca ayat sajdah',2],['Mendengar ayat sajdah dibacakan',2]],[['Syukur','#2b8a3e'],['Sahwi','#e8590c'],['Tilawah','#1c7ed6']],{why:'Lihat sebabnya: nikmat, lupa, atau ayat sajdah.',fs:24})}]};

/* ================= Informatika, PJOK, Seni ================= */
function robotTask(grid,start,goal,walls,best){return api=>{const{svg,el,tx}=api;const N=grid,C=Math.min(110,640/N),X0=500-N*C/2,Y0=110;const prog=[];let pos=[...start],run=false;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const w=walls.some(([a,b])=>a===i&&b===j);el('rect',{x:X0+i*C,y:Y0+j*C,width:C-4,height:C-4,rx:12,fill:w?'#495057':'#e7f5ff',stroke:'#a5d8ff','stroke-width':3},svg)}
 tx(svg,'★',X0+goal[0]*C+C/2-2,Y0+goal[1]*C+C/2,{s:C*.6,c:'#fab005'});const bot=el('g',{},svg),list=el('g',{},svg),info=tx(svg,'',500,Y0+N*C+40,{s:32,c:'#1c7ed6'});
 const drawB=()=>{bot.innerHTML='';const x=X0+pos[0]*C+C/2-2,y=Y0+pos[1]*C+C/2-2;el('rect',{x:x-C*.32,y:y-C*.32,width:C*.64,height:C*.64,rx:14,fill:'#40c057',stroke:'#1f2a44','stroke-width':4},bot);el('circle',{cx:x,cy:y-C*.32,r:6,fill:'#1f2a44'},bot)};
 const drawL=()=>{list.innerHTML='';prog.forEach((d,i)=>{const x=80+(i%12)*72,y=Y0+N*C+100+Math.floor(i/12)*70;el('rect',{x:x-30,y:y-30,width:60,height:60,rx:12,fill:'#fff',stroke:'#1cb0f6','stroke-width':3},list);tx(list,{U:'↑',D:'↓',L:'←',R:'→'}[d],x,y,{s:34,c:'#1c7ed6'})})};
 const D={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]};const by=Y0+N*C+250;[['L','←'],['U','↑'],['D','↓'],['R','→']].forEach(([d,s2],i)=>{const g=el('g',{},svg);el('rect',{x:120+i*150,y:by,width:120,height:100,rx:22,fill:'#1cb0f6'},g);tx(g,s2,180+i*150,by+52,{s:52,c:'#fff'});api.tap(g,()=>{if(run)return;prog.push(d);drawL()})});
 const del=el('g',{},svg);el('rect',{x:740,y:by,width:150,height:100,rx:22,fill:'#fff',stroke:'#ff4b4b','stroke-width':4},del);tx(del,'hapus',815,by+52,{s:30,c:'#ff4b4b'});api.tap(del,()=>{if(run)return;prog.pop();drawL()});
 drawB();drawL();info.textContent='Susun perintah, lalu tekan Periksa untuk menjalankan.';let res=null;
 const exec=()=>{pos=[...start];let ok=true,hit=false;for(const d of prog){const n=[pos[0]+D[d][0],pos[1]+D[d][1]];if(n[0]<0||n[1]<0||n[0]>=N||n[1]>=N||walls.some(([a,b])=>a===n[0]&&b===n[1])){hit=true;break}pos=n}drawB();return{hit,goal:pos[0]===goal[0]&&pos[1]===goal[1]}};
 return{check:()=>{const r=exec();setTimeout(()=>{if(!r.goal){pos=[...start];drawB()}},900);return r.hit?{ok:false,msg:'Robot menabrak tembok atau keluar papan. Periksa urutan langkahnya.'}:r.goal?{ok:true,msg:`Sampai! Algoritmamu ${prog.length} langkah${prog.length<=best?', paling pendek!':'.'}`}:{ok:false,msg:'Robot belum sampai di bintang. Tambah atau ubah langkahnya.'}}}}}
LABS.komputasi7={title:'Algoritma robot',done:'Algoritma adalah langkah-langkah yang urut dan logis. Komputer menjalankannya persis sesuai urutan.',tasks:[
 {q:'Susun algoritma (urutan panah) agar robot hijau sampai ke bintang.',h:1000,setup:robotTask(5,[0,4],[4,0],[[1,3],[2,1],[3,3]],8)},
 {q:'Pilah setiap contoh ke langkah berpikir komputasional.',setup:sortTask([['Merapikan kamar dipecah: baju, buku, mainan',0],['Semua buku sama-sama masuk rak',1],['Peta kereta hanya menggambar stasiun',2],['Pungut sampah, lipat baju, sapu lantai',3]],[['Dekomposisi','#e8590c'],['Pola','#2b8a3e'],['Abstraksi','#7048e8'],['Algoritma','#1c7ed6']],{why:'Pecah masalah, cari pola, fokus yang penting, lalu susun langkah.',fs:22,bh:380})}]};
LABS.sprint7={title:'Aba-aba start jongkok',done:'Bersedia, siap, ya! Start jongkok membuat dorongan awal paling kuat.',tasks:[
 {q:'Susun aba-aba dan gerakan start jongkok dengan urutan yang benar.',setup:orderTask(['BERSEDIA: lutut belakang di tanah, tangan di belakang garis','SIAP: lutut diangkat, pinggul sedikit lebih tinggi dari bahu','YA: dorong kuat ke depan, langkah pendek dan cepat','Badan tegak perlahan, lari sampai finis'],{why:'Bersedia → siap → ya → lari sampai finis.',fs:22})},
 {q:'Mana gerakan yang BENAR saat start?',setup:sortTask([['Tangan tepat di belakang garis start',0],['Pandangan ke bawah, badan tenang',0],['Langkah pertama pendek dan cepat',0],['Tangan menginjak garis start',1],['Langsung berdiri tegak saat aba-aba ya',1],['Menoleh ke pelari lain',1]],[['Benar','#2b8a3e'],['Salah','#e03131']],{why:'Tangan di belakang garis, badan tenang, dorong kuat dengan langkah pendek.',fs:22})}]};
LABS.pivot7={title:'Pivot tanpa traveling',done:'Saat pivot, satu kaki tetap menempel sebagai poros. Kaki lain boleh berputar.',tasks:[
 {q:'Kaki P adalah poros. Putar kaki lainnya ke bintang tanpa memindahkan kaki P!',setup:api=>{const{svg,el,tx}=api;const CX=500,CY=480,R=230;el('circle',{cx:CX,cy:CY,r:R,fill:'none',stroke:'#a5d8ff','stroke-width':5,'stroke-dasharray':'14 12'},svg);
  const goal=[CX+Math.cos(-2.2)*R,CY+Math.sin(-2.2)*R];tx(svg,'★',goal[0],goal[1],{s:80,c:'#fab005'});const foot=(c,l)=>g=>{el('ellipse',{rx:42,ry:66,fill:'#fff',stroke:c,'stroke-width':7},g);tx(g,l,0,4,{s:40,c})};
  const P=api.piece(CX,CY,foot('#e8590c','P'),{onDrop:p=>{}});const F=api.piece(CX+R,CY,foot('#1c7ed6',''),{onDrop:p=>{const a=Math.atan2(p.y-P.y,p.x-P.x);p.set(P.x+Math.cos(a)*R,P.y+Math.sin(a)*R,true)}});
  return{check:()=>{const moved=Math.hypot(P.x-CX,P.y-CY)>25;if(moved){P.set(CX,CY,true);return{ok:false,msg:'Traveling! Kaki poros P tidak boleh pindah. Coba lagi.'}}return Math.hypot(F.x-goal[0],F.y-goal[1])<70?{ok:true,msg:'Pivot yang benar: kaki P diam di tempat, kaki lain berputar seperti jangka.'}:{ok:false,msg:'Putar kaki biru sampai menyentuh bintang.'}}}}},
 {q:'Pilah: dribbling, pivot, atau traveling (pelanggaran)?',setup:sortTask([['Memantulkan bola sambil berlari',0],['Berputar dengan satu kaki diam',1],['Berjalan 3 langkah sambil memeluk bola',2],['Kaki poros terangkat lalu pindah',2]],[['Dribbling','#e8590c'],['Pivot','#1c7ed6'],['Traveling','#e03131']],{why:'Dribbling memantulkan, pivot berporos satu kaki, traveling melangkah tanpa memantulkan.',fs:24})}]};
LABS.arsir7={title:'Cahaya dan arsir',done:'Bagian yang jauh dari cahaya paling gelap, dan bayangan jatuh berlawanan arah dengan lampu.',tasks:[
 {q:'Geser lampu ke KANAN ATAS. Perhatikan sisi gelap dan bayangan apel ikut berpindah.',setup:api=>{const{svg,el,tx}=api;const A=el('g',{},svg);const lamp=api.piece(200,200,g=>{el('circle',{r:46,fill:'#ffd43b',stroke:'#1f2a44','stroke-width':4},g);for(let i=0;i<8;i++){const a=i*Math.PI/4;el('line',{x1:Math.cos(a)*58,y1:Math.sin(a)*58,x2:Math.cos(a)*80,y2:Math.sin(a)*80,stroke:'#fab005','stroke-width':6},g)}},{});
  const defs=el('defs',{},svg);const gr=el('radialGradient',{id:'apg',cx:.5,cy:.5,r:.7},defs);const s1=el('stop',{offset:'0','stop-color':'#ffe3e3'},gr);el('stop',{offset:'.55','stop-color':'#fa5252'},gr);el('stop',{offset:'1','stop-color':'#7a1c1c'},gr);
  api.anim(()=>{const dx=lamp.x-500,dy=lamp.y-560,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;gr.setAttribute('cx',(.5+ux*.25).toFixed(3));gr.setAttribute('cy',(.5+uy*.25).toFixed(3));gr.setAttribute('fx',(.5+ux*.3).toFixed(3));gr.setAttribute('fy',(.5+uy*.3).toFixed(3));
   A.innerHTML='';el('ellipse',{cx:500-ux*170,cy:735,rx:190,ry:36,fill:'rgba(0,0,0,.22)'},A);el('line',{x1:100,y1:740,x2:900,y2:740,stroke:'#c08552','stroke-width':8},A);el('circle',{cx:500,cy:560,r:170,fill:'url(#apg)',stroke:'#1f2a44','stroke-width':5},A);el('path',{d:'M500 395 q 10 -40 30 -60',stroke:'#6b4a2b','stroke-width':12,fill:'none'},A);el('ellipse',{cx:560,cy:345,rx:46,ry:20,fill:'#69db7c',transform:'rotate(-20 560 345)'},A)});svg.insertBefore(A,svg.firstChild);svg.insertBefore(defs,svg.firstChild);
  return{check:()=>lamp.x>620&&lamp.y<420?{ok:true,msg:'Lampu di kanan atas: sisi gelap pindah ke kiri bawah, bayangan jatuh ke kiri.'}:{ok:false,msg:'Geser lampunya ke kanan atas apel.'}}}},
 {q:'Lampu ada di KIRI ATAS. Ketuk bagian apel yang harus diarsir paling rapat (paling gelap).',setup:api=>{const{svg,el,tx}=api;tx(svg,'☀',170,170,{s:110,c:'#fab005'});el('circle',{cx:500,cy:560,r:240,fill:'#fff',stroke:'#1f2a44','stroke-width':6},svg);let pick=-1;const Z=[[380,440,'kiri atas'],[620,440,'kanan atas'],[380,680,'kiri bawah'],[620,680,'kanan bawah']],G=[];
  Z.forEach(([x,y],i)=>{const c=el('circle',{cx:x,cy:y,r:90,fill:'rgba(28,176,246,.08)',stroke:'#a5d8ff','stroke-width':4,'stroke-dasharray':'10 8'},svg);G.push(c);api.tap(c,()=>{pick=i;G.forEach((q,j)=>q.setAttribute('fill',j===i?'rgba(31,42,68,.55)':'rgba(28,176,246,.08)'))})});
  return{check:()=>pick<0?{ok:false,msg:'Ketuk salah satu bagian apel.'}:pick===3?{ok:true,msg:'Kanan bawah paling jauh dari cahaya, jadi diarsir paling rapat.'}:{ok:false,msg:'Belum. Cari bagian yang paling JAUH dari lampu.'}}}}]};
LABS.motif7={title:'Stempel motif',done:'Ragam hias adalah pola yang diulang-ulang. Bentuk bangun = geometris, tumbuhan = flora, hewan = fauna.',tasks:[
 {q:'Lanjutkan pola ragam hias! Ketuk kotak kosong untuk mengganti motifnya sampai polanya berulang dengan rapi.',setup:api=>{const{svg,el,tx}=api;const M=['▲','●','✿'],C=['#1c7ed6','#e8590c','#2b8a3e'];const pat=[0,1,2];const N=4,cs=150,X0=500-N*cs/2,Y0=200,cells=[];
  for(let r=0;r<N;r++)for(let c=0;c<N;c++){const i=r*N+c,want=pat[i%3],given=[0,1,2,3,4,5,8,11,12].includes(i);const g=el('g',{},svg);el('rect',{x:X0+c*cs,y:Y0+r*cs,width:cs-8,height:cs-8,rx:16,fill:given?'#fff4e6':'#fff',stroke:given?'#c08552':'#1cb0f6','stroke-width':4,'stroke-dasharray':given?'':'10 8'},g);const t=tx(g,given?M[want]:'',X0+c*cs+cs/2-4,Y0+r*cs+cs/2,{s:70,c:given?C[want]:'#adb5bd'});
   const cell={want,v:given?want:-1};cells.push(cell);if(!given)api.tap(g,()=>{cell.v=(cell.v+1)%3;t.textContent=M[cell.v];t.setAttribute('fill',C[cell.v])})}
  tx(svg,'urutan: ▲ ● ✿ ▲ ● ✿ …',500,850,{s:36,c:'#5b6575'});
  return{check:()=>{const e=cells.filter(c=>c.v<0).length;if(e)return{ok:false,msg:'Masih ada kotak kosong.'};const w=cells.filter(c=>c.v!==c.want).length;return w?{ok:false,msg:`Ada ${w} kotak yang tidak mengikuti pola. Baca dari kiri ke kanan, baris demi baris.`}:{ok:true,msg:'Polanya berulang rapi, seperti dicap dengan stempel!'}}}}},
 {q:'Pilah motif ke jenisnya.',setup:sortTask([['Kawung (bulatan lonjong)',0],['Segitiga berjajar',0],['Sulur daun',1],['Bunga melati',1],['Burung digayakan',2],['Kupu-kupu digayakan',2]],[['Geometris','#1c7ed6'],['Flora','#2b8a3e'],['Fauna','#e8590c']],{why:'Bentuk bangun = geometris, tumbuhan = flora, hewan = fauna.',fs:24})}]};

/* ================= KELAS 9 ================= */
function bookS(g,x,y,s=1){const{el}=window.__lab||{el};el('rect',{x:x-44*s,y:y-54*s,width:88*s,height:108*s,rx:8,fill:'#4dabf7',stroke:'#1f2a44','stroke-width':4},g);el('rect',{x:x-44*s,y:y-54*s,width:14*s,height:108*s,fill:'#1971c2'},g);el('rect',{x:x-22*s,y:y-38*s,width:52*s,height:14*s,rx:4,fill:'#fff',opacity:.8},g)}
function pencilS(g,x,y){el('rect',{x:x-70,y:y-14,width:120,height:28,fill:'#fab005',stroke:'#1f2a44','stroke-width':3},g);el('path',{d:`M${x+50} ${y-14} L${x+86} ${y} L${x+50} ${y+14} Z`,fill:'#f4c48c',stroke:'#1f2a44','stroke-width':3},g);el('rect',{x:x-92,y:y-14,width:22,height:28,fill:'#fa5252',stroke:'#1f2a44','stroke-width':3},g)}
LABS.spldv9={title:'Eliminasi',done:'Eliminasi: kurangkan atau jumlahkan dua persamaan supaya satu variabel hilang, lalu cari nilainya.',tasks:[
 {q:'Coret barang yang sama di kedua struk: ketuk satu barang di struk Rani, lalu barang yang sama di struk Dika. Lalu pilih harga 1 buku.',setup:api=>{const{svg,el,tx}=api;window.__lab={el};
  [['Rani · Rp7.000',260],['Dika · Rp4.000',740]].forEach(([n,x])=>{el('rect',{x:x-200,y:120,width:400,height:560,rx:24,fill:'#fff',stroke:'#adb5bd','stroke-width':4},svg);tx(svg,n,x,170,{s:38})});
  const R=[['b',190,330],['b',330,330],['p',260,520]],D=[['b',740,330],['p',740,520]];let pick=null,pairs=0;const info=tx(svg,'',500,740,{s:38,c:'#1c7ed6'});
  const mk=(arr,side)=>arr.map(([k,x,y])=>{const g=el('g',{},svg);if(k==='b')bookS(g,x,y,1.1);else pencilS(g,x,y);const hl=el('rect',{x:x-100,y:y-80,width:200,height:160,rx:20,fill:'none',stroke:'#1cb0f6','stroke-width':6,opacity:0},g);const o={k,x,y,g,hl,side,gone:false};
   api.tap(g,()=>{if(o.gone)return;if(!pick||pick.side===side){if(pick)pick.hl.setAttribute('opacity',0);pick=o;hl.setAttribute('opacity',1);return}if(pick.k!==o.k){info.textContent='Itu barang berbeda! Coret yang sama.';pick.hl.setAttribute('opacity',0);pick=null;return}
    [pick,o].forEach(q=>{q.gone=true;q.hl.setAttribute('opacity',0);el('line',{x1:q.x-80,y1:q.y-70,x2:q.x+80,y2:q.y+70,stroke:'#fa5252','stroke-width':12,'stroke-linecap':'round'},q.g);q.g.setAttribute('opacity',.55)});pick=null;pairs++;info.textContent=pairs===2?'Sisa 1 buku di struk Rani. Selisih harganya?':'Bagus! Coret pasangan berikutnya.'})});
  mk(R,'r');mk(D,'d');const pk=chips(api,['Rp2.000','Rp3.000','Rp4.000','Rp7.000'],880);
  return{check:()=>pairs<2?{ok:false,msg:'Coret dulu semua barang yang sama di kedua struk.'}:pk()===1?{ok:true,msg:'7.000 − 4.000 = 3.000. Sisa satu buku, jadi harga buku Rp3.000.'}:{ok:false,msg:pk()<0?'Pilih harga satu buku.':'Hitung selisih harga kedua struk.'}}}},
 {q:'x + y = 8 dan x − y = 2. Supaya y hilang, kedua persamaan dijumlahkan atau dikurangkan? Lalu pilih nilai x.',setup:api=>{const{svg,el,tx}=api;el('rect',{x:160,y:80,width:680,height:330,rx:30,fill:'#fff',stroke:'#495057','stroke-width':5},svg);tx(svg,'x + y = 8',500,170,{s:64});tx(svg,'x − y = 2',500,270,{s:64});
  const res=tx(svg,'',500,370,{s:60,c:'#2b8a3e'});let op=-1;const o=chips(api,['jumlahkan (+)','kurangkan (−)'],520,i=>{op=i;res.textContent=i===0?'2x = 10   (y hilang!)':'2y = 6   (x yang hilang)';res.setAttribute('fill',i===0?'#2b8a3e':'#e8590c')});
  tx(svg,'x = ?',500,700,{s:50,c:'#1c7ed6'});const xv=chips(api,['4','5','6','10'],820);
  return{check:()=>op!==0?{ok:false,msg:op<0?'Pilih dijumlahkan atau dikurangkan.':'Kalau dikurangkan, yang hilang x. Kita ingin y hilang: +y dan −y habis kalau dijumlahkan.'}:xv()===1?{ok:true,msg:'2x = 10, jadi x = 5. Lalu y = 8 − 5 = 3.'}:{ok:false,msg:xv()<0?'Pilih nilai x.':'2x = 10, berapa x?'}}}},
 {q:'Ketuk satu titik (x, y) yang memenuhi 2x + y = 9.',setup:api=>{const{svg,el,tx}=api;const X=v=>150+v*110,Y=v=>820-v*110;let sel=null;const info=tx(svg,'',500,70,{s:44,c:'#1c7ed6'});
  for(let i=0;i<=7;i++){el('line',{x1:X(i),y1:Y(0),x2:X(i),y2:Y(6),stroke:'#e9ecef','stroke-width':3},svg);tx(svg,String(i),X(i),Y(0)+40,{s:30,c:'#868e96'})}for(let j=0;j<=6;j++){el('line',{x1:X(0),y1:Y(j),x2:X(7),y2:Y(j),stroke:'#e9ecef','stroke-width':3},svg);tx(svg,String(j),X(0)-36,Y(j),{s:30,c:'#868e96'})}
  el('line',{x1:X(0),y1:Y(0),x2:X(7),y2:Y(0),stroke:'#1f2a44','stroke-width':5},svg);el('line',{x1:X(0),y1:Y(0),x2:X(0),y2:Y(6),stroke:'#1f2a44','stroke-width':5},svg);tx(svg,'x',X(7)+30,Y(0),{s:34});tx(svg,'y',X(0),Y(6)-34,{s:34});
  const dots=[];for(let i=0;i<=7;i++)for(let j=0;j<=6;j++){const c=el('circle',{cx:X(i),cy:Y(j),r:28,fill:'#fff',stroke:'#adb5bd','stroke-width':3},svg);dots.push(c);api.tap(c,()=>{dots.forEach(d=>{d.setAttribute('fill','#fff');d.setAttribute('r',28)});c.setAttribute('fill','#1cb0f6');c.setAttribute('r',34);sel=[i,j];info.textContent=`(${i}, ${j}) → 2×${i} + ${j} = ${2*i+j}`})}
  return{check:()=>!sel?{ok:false,msg:'Ketuk salah satu titik.'}:2*sel[0]+sel[1]===9?{ok:true,msg:`(${sel[0]}, ${sel[1]}) benar karena 2×${sel[0]} + ${sel[1]} = 9. Titik lain yang benar: (3, 3) dan (4, 1).`}:{ok:false,msg:`2×${sel[0]} + ${sel[1]} = ${2*sel[0]+sel[1]}, bukan 9. Coba titik lain.`}}}}]};

function slider(api,y,lo,hi,v0,onCh,labs){const{svg,el,tx}=api;el('rect',{x:150,y:y-7,width:700,height:14,rx:7,fill:'#d5dbe3'},svg);let v=v0;const kn=el('circle',{cx:150+(v0-lo)/(hi-lo)*700,cy:y,r:36,fill:'#1cb0f6',stroke:'#fff','stroke-width':6},svg);
 if(labs){tx(svg,labs[0],150,y-58,{s:32,c:'#8a94a6'});tx(svg,labs[1],850,y-58,{s:32,c:'#8a94a6'})}let d=false;kn.addEventListener('pointerdown',e=>{if(S.lock)return;d=true;try{kn.setPointerCapture(e.pointerId)}catch(_){}});
 kn.addEventListener('pointermove',e=>{if(!d)return;const q=pt(svg,e);const f=Math.max(0,Math.min(1,(q.x-150)/700));v=lo+f*(hi-lo);kn.setAttribute('cx',150+f*700);onCh&&onCh(v)});kn.addEventListener('pointerup',()=>d=false);onCh&&onCh(v);return()=>v}
LABS.tekanan9={title:'Tekanan & hukum Pascal',done:'Tekanan = gaya : luas. Luas kecil → tekanan besar. Pada zat cair, tekanan diteruskan sama besar (hukum Pascal), jadi piston besar menghasilkan gaya besar.',tasks:[
 {q:'Gaya tekanmu tetap 20 N. Atur lebar mata pisau sampai tekanannya cukup untuk memotong apel (minimal 40 N/cm²), lalu tekan Periksa.',setup:api=>{const{svg,el,tx}=api;const G=el('g',{},svg),info=tx(svg,'',500,90,{s:44,c:'#1c7ed6'});let A=2;
  const get=slider(api,880,.2,2,2,v=>{A=v;G.innerHTML='';const w=20+v*90;el('circle',{cx:500,cy:620,r:150,fill:'#fa5252',stroke:'#1f2a44','stroke-width':5},G);el('rect',{x:500-w/2,y:200,width:w,height:250,fill:'#ced4da',stroke:'#1f2a44','stroke-width':4},G);el('rect',{x:440,y:130,width:120,height:80,rx:12,fill:'#8d5524'},G);el('line',{x1:500,y1:470,x2:500,y2:450,stroke:'#fa5252','stroke-width':10},G);
   const P=20/v;info.textContent=`luas ${v.toFixed(1)} cm² → tekanan ${P.toFixed(0)} N/cm²`;tx(G,'↓ 20 N',640,180,{s:40,c:'#e8590c'})},['tajam (kecil)','tumpul (besar)']);
  return{check:()=>20/A>=40?{ok:true,msg:`Tekanan ${Math.round(20/A)} N/cm². Bidang tekan kecil membuat tekanan besar, jadi pisau tajam mudah memotong.`}:{ok:false,msg:`Tekanan baru ${Math.round(20/A)} N/cm². Perkecil luas bidang tekannya.`}}}},
 {q:'Tanganmu hanya menekan 100 N pada piston kecil (2 cm²). Atur luas piston besar supaya mobil 5.000 N terangkat, lalu tekan Periksa.',setup:api=>{const{svg,el,tx}=api;const G=el('g',{},svg),info=tx(svg,'',500,80,{s:40,c:'#1c7ed6'});let A=20;
  slider(api,900,10,200,20,v=>{A=Math.round(v);const F=100*A/2;G.innerHTML='';const w=60+A*1.6;el('rect',{x:120,y:400,width:70,height:330,fill:'#ffd43b',stroke:'#1f2a44','stroke-width':4},G);el('rect',{x:120,y:680,width:240+w,height:50,fill:'#ffd43b',stroke:'#1f2a44','stroke-width':4},G);
   el('rect',{x:360,y:400,width:w,height:330,fill:'#ffd43b',stroke:'#1f2a44','stroke-width':4},G);el('rect',{x:360,y:390,width:w,height:24,fill:'#868e96'},G);el('rect',{x:120,y:390,width:70,height:24,fill:'#868e96'},G);
   const up=F>=5000;el('rect',{x:360+w/2-90,y:(up?250:330),width:180,height:60,rx:20,fill:'#e03131',stroke:'#1f2a44','stroke-width':4},G);tx(G,'5.000 N',360+w/2,(up?230:310),{s:30,c:'#e03131'});
   info.textContent=`piston besar ${A} cm² → gaya ${F.toLocaleString('id-ID')} N`},['kecil','besar']);
  return{check:()=>100*A/2>=5000?{ok:true,msg:`Luas ${A} cm² = ${A/2} kali piston kecil, jadi gayanya ${A/2} kali: ${(100*A/2).toLocaleString('id-ID')} N. Mobil terangkat!`}:{ok:false,msg:`Gayanya baru ${(100*A/2).toLocaleString('id-ID')} N. Perbesar piston besarnya.`}}}},
 {q:'Pilah contoh ini ke hukum yang menjelaskannya.',setup:sortTask([['Dongkrak hidrolik',0],['Rem hidrolik mobil',0],['Kapal laut mengapung',1],['Telur mengapung di air garam',1],['Dinding bendungan makin ke bawah makin tebal',2],['Telinga sakit saat menyelam dalam',2]],[['Pascal','#1c7ed6'],['Archimedes','#2b8a3e'],['Hidrostatis (makin dalam makin besar)','#e8590c']],{why:'Pascal: tekanan diteruskan. Archimedes: gaya apung. Hidrostatis: makin dalam, tekanan makin besar.',fs:22})}]};

LABS.digital9={title:'Uang elektronik',done:'Uang elektronik adalah catatan angka di bank; yang berpindah adalah data (nontunai). Jaga PIN dan OTP-mu!',tasks:[
 {q:'Rani membeli es teh Rp5.000. Geser koin "5.000" dari HP Rani ke HP penjual, lalu jawab pertanyaannya.',setup:api=>{const{svg,el,tx}=api;let a=20000,b=50000,paid=false;
  [[230,'HP Rani'],[770,'HP penjual']].forEach(([x,n])=>{el('rect',{x:x-150,y:180,width:300,height:440,rx:40,fill:'#343a40'},svg);el('rect',{x:x-130,y:210,width:260,height:380,rx:24,fill:'#e7f5ff'},svg);tx(svg,n,x,270,{s:34,c:'#495057'});tx(svg,'saldo',x,360,{s:30,c:'#868e96'})});const A=tx(svg,'',230,420,{s:46,c:'#1f2a44'}),B=tx(svg,'',770,420,{s:46,c:'#1f2a44'});
  const upd=()=>{A.textContent='Rp'+a.toLocaleString('id-ID');B.textContent='Rp'+b.toLocaleString('id-ID')};upd();
  const coin=api.piece(230,530,g=>{el('circle',{r:56,fill:'#ffd43b',stroke:'#e67700','stroke-width':6},g);tx(g,'5.000',0,2,{s:30,c:'#7a4b00'})},{onDrop:p=>{if(!paid&&p.x>620&&p.y<640){paid=true;a-=5000;b+=5000;upd();p.set(770,530,true);snd(true)}else if(!paid)p.set(230,530,true)}});
  tx(svg,'Apakah ada uang kertas yang berpindah?',500,720,{s:38});const ch=chips(api,['Ya','Tidak, hanya data'],840);
  return{check:()=>!paid?{ok:false,msg:'Geser dulu koinnya ke HP penjual.'}:ch()!==1?{ok:false,msg:ch()<0?'Jawab pertanyaannya.':'Lihat lagi: hanya angka saldo yang berubah.'}:{ok:true,msg:'Saldo Rani 20.000 → 15.000, penjual 50.000 → 55.000. Yang berpindah hanya data: pembayaran nontunai.'}}}},
 {q:'Pilah: pembayaran TUNAI atau NONTUNAI?',setup:sortTask([['Uang kertas',0],['Uang koin',0],['Scan kode QR (QRIS)',1],['Transfer bank',1],['Kartu debit',1],['Dompet digital',1]],[['Tunai','#e8590c'],['Nontunai','#1c7ed6']],{why:'Nontunai: yang berpindah data, bukan uang fisik.'})},
 {q:'Mana yang AMAN dan mana yang BERBAHAYA saat memakai uang elektronik?',setup:sortTask([['Mengecek ulang nominal sebelum bayar',0],['PIN disimpan sendiri, tidak ditulis di HP',0],['Belanja di toko online resmi',0],['Memberi kode OTP ke orang yang mengaku petugas bank',1],['Mengeklik tautan hadiah dari nomor tak dikenal',1],['Meminjam di pinjaman online ilegal',1]],[['Aman','#2b8a3e'],['Bahaya','#e03131']],{why:'Literasi finansial: jaga PIN dan OTP, cek nominal, pakai layanan resmi.',fs:22})}]};

/* ketuk kata penanda: rows [[kalimat, indeksKataBenar]] */
function pickWordTask(rows,o={}){const f=api=>{const B=api.box;const R=rows.map(([s,ans])=>{const r=document.createElement('div');r.className='srow';r.style.cssText='display:flex;flex-wrap:wrap;gap:6px;justify-content:center';let pick=-1;const bs=s.split(' ').map((w,i)=>{const b=document.createElement('button');b.className='cd';b.style.cssText='width:auto;font-size:18px;padding:6px 10px';b.textContent=w;b.onclick=()=>{if(S.lock)return;pick=i;bs.forEach(x=>x.classList.toggle('sel',x===b))};r.appendChild(b);return b});B.appendChild(r);return{get:()=>pick,ans,bs}});
 return{check:()=>{if(R.some(r=>r.get()<0))return{ok:false,msg:'Ketuk satu kata di setiap kalimat.'};const w=R.filter(r=>![].concat(r.ans).includes(r.get()));return w.length?{ok:false,msg:`Ada ${w.length} kalimat yang belum tepat. ${o.hint||''}`}:{ok:true,msg:o.why}}}};f.html=true;f.tip=o.tip||'Ketuk kata yang menjadi penanda.';return f}
LABS.faktaopini9={title:'Fakta, opini, asumsi',done:'Fakta bisa dibuktikan, opini adalah pendapat, asumsi adalah dugaan yang perlu dicek. Baca, cek sumber, baru bagikan!',tasks:[
 {q:'Pilah kalimat ini: FAKTA, OPINI, atau ASUMSI?',setup:sortTask([['Suhu hari ini 31 °C.',0],['Indonesia merdeka tahun 1945.',0],['Bakso ini paling enak.',1],['Sebaiknya kita pakai topi.',1],['Jalan basah, pasti habis hujan.',2],['Katanya besok libur.',2]],[['Fakta','#1c7ed6'],['Opini','#e8590c'],['Asumsi','#7048e8']],{why:'Fakta bisa dibuktikan. Opini memakai kata seperti paling dan sebaiknya. Asumsi adalah dugaan tanpa bukti.',hint:'Tanya: bisa dibuktikan? pendapat? atau dugaan?'})},
 {q:'Ketuk kata yang menandakan OPINI di setiap kalimat.',setup:pickWordTask([['Film itu menurut saya seru.',[2,3]],['Nasi goreng ibu paling lezat.',3],['Kamu sebaiknya tidur lebih awal.',1]],{why:'Menurut saya, paling, dan sebaiknya adalah penanda opini.',hint:'Cari kata yang menunjukkan pendapat.'})},
 {q:'Ada pesan berantai di grup. Urutkan langkah warganet yang bijak.',setup:orderTask(['Baca pesannya sampai habis.','Cek sumber resmi (sekolah, pemerintah, berita tepercaya).','Bandingkan dengan berita lain.','Bagikan hanya jika terbukti benar.'],{why:'Baca, cek sumber, bandingkan, baru bagikan. Begitulah cara melawan hoaks.'})}]};

/* rawat pot cabai: ikhtiar dulu, baru tawakal */
function rawatTask(){const f=api=>{const B=api.box;const W=document.createElement('div');W.style.cssText='display:flex;flex-direction:column;align-items:center;gap:10px';
 W.innerHTML='<svg viewBox="0 0 300 300" style="width:min(70vw,260px);height:auto"><circle id="rsun" cx="250" cy="50" r="30" fill="#ffd43b" opacity=".15"/><g id="rpl"></g><path d="M95 220h110l-14 70h-82z" fill="#fd7e14"/><rect x="85" y="208" width="130" height="20" rx="8" fill="#ffa94d"/><g id="rdrop"></g></svg><div id="rlog" style="font-weight:800;font-size:17px;min-height:24px;text-align:center"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%"></div>';
 B.appendChild(W);const pl=W.querySelector('#rpl'),log=W.querySelector('#rlog'),G=W.querySelector('div:last-child');const done=new Set();let seq=[];
 const draw=()=>{const n=done.size,h=30+n*45,wl=seq[0]==='doa'&&n===0;let s=`<path d="M150 212 Q${150+(wl?40:0)} ${212-h*.6} ${150+(wl?60:0)} ${212-h}" stroke="${wl?'#a9b14a':'#2f9e44'}" stroke-width="8" fill="none" stroke-linecap="round"/>`;for(let i=0;i<n+1;i++){const y=200-i*40;if(y<212-h)break;s+=`<ellipse cx="${i%2?175:125}" cy="${y}" rx="24" ry="10" fill="#51cf66" transform="rotate(${i%2?-25:25} ${i%2?175:125} ${y})"/>`}if(n===3)for(let i=0;i<3;i++)s+=`<path d="M${135+i*16} ${120+i*14}q-4 22 4 34q6-12 4-34z" fill="#e03131"/>`;pl.innerHTML=s;W.querySelector('#rsun').setAttribute('opacity',done.has('jemur')?1:.15)};
 [['siram','💧 Siram'],['pupuk','🌱 Beri pupuk'],['jemur','☀️ Taruh di tempat terang'],['doa','🤲 Berdoa & tawakal']].forEach(([id,l])=>{const b=document.createElement('button');b.className='cd';b.style.cssText='width:100%;text-align:center;font-size:16px';b.textContent=l;b.onclick=()=>{if(S.lock)return;seq.push(id);if(id==='doa'){log.textContent=done.size<3?'Berdoa itu baik, tapi tanamannya belum dirawat…':'Sudah ikhtiar, lalu berserah diri kepada Allah. 🤍';b.classList.add('sel')}else{done.add(id);b.classList.add('sel');log.textContent=['','Ikhtiar ke-1 ✔','Ikhtiar ke-2 ✔','Ikhtiar lengkap! ✔'][done.size]}draw()};G.appendChild(b)});draw();
 return{check:()=>{const last=seq[seq.length-1];if(done.size<3)return{ok:false,msg:'Ikhtiar belum lengkap: siram, pupuk, dan taruh di tempat terang.'};if(last!=='doa')return{ok:false,msg:'Sudah ikhtiar. Lalu apa? Berdoa dan tawakal.'};const fi=seq.indexOf('doa');if(fi<seq.findIndex(x=>x!=='doa'))return{ok:true,msg:'Bagus! Tapi ingat: ikhtiar dulu, baru tawakal.'};return{ok:true,msg:'Tepat! Ikhtiar dulu (siram, pupuk, jemur), baru berdoa dan tawakal.'}}}};f.html=true;f.tip='Rawat tanamannya, lalu tutup dengan doa.';return f}
LABS.takdir9={title:'Ikhtiar dan tawakal',done:'Takdir muallaq bisa berubah karena usaha. Ikhtiar, berdoa, tawakal, lalu qanaah: menerima hasil dengan rela dan bersyukur.',tasks:[
 {q:'Rawat pot cabai ini. Lakukan semua ikhtiar, lalu berdoa dan tawakal.',setup:rawatTask()},
 {q:'Pilah: takdir MUBRAM (tidak bisa diubah) atau MUALLAQ (bisa berubah karena usaha)?',setup:sortTask([['Matahari terbit dari timur',0],['Pintar karena rajin belajar',1],['Bumi berputar pada porosnya',0],['Sehat karena rajin olahraga',1],['Panen banyak karena tanaman dirawat',1],['Siang dan malam silih berganti',0]],[['Mubram','#495057'],['Muallaq','#2b8a3e']],{why:'Mubram pasti terjadi dan tidak bisa diubah manusia. Muallaq bisa berubah karena ikhtiar.',hint:'Tanya: bisakah usaha manusia mengubahnya?'})},
 {q:'Urutkan sikap seorang muslim saat menginginkan sesuatu.',setup:orderTask(['Ikhtiar: berusaha sungguh-sungguh.','Berdoa: memohon kepada Allah.','Tawakal: berserah diri kepada Allah.','Qanaah: menerima hasil dengan rela dan bersyukur.'],{why:'Ikhtiar, berdoa, tawakal, lalu qanaah. Hati menjadi tenang.'})}]};
function lerp(a,b,t){return a+(b-a)*t}
})();
