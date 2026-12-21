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
#jlab .drag{cursor:grab}#jlab .drag.on{cursor:grabbing}`;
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
function task(){const L=S.L,T=L.tasks[S.i],r=S.root;S.lock=false;S.tries=0;r.querySelector('.lbar i').style.width=(S.i/L.tasks.length*100)+'%';r.querySelector('.lq').textContent=T.q;
 const st=r.querySelector('.ls');st.innerHTML='';S.H=T.h||1000;const svg=el('svg',{class:'st',viewBox:`0 0 ${VB} ${S.H}`,preserveAspectRatio:'xMidYMid meet'},st);
 const f=r.querySelector('.lf'),msg=r.querySelector('.lmsg'),btn=r.querySelector('.lbtn');f.className='lf';msg.textContent=T.tip||'';btn.textContent=T.btn||'Periksa';
 const api={svg,el,tx,piece:(x,y,draw,o)=>piece(svg,o&&o.layer||svg,x,y,draw,o),tap,live:fn=>{S.live=fn},anim:fn=>{let raf;const t0=performance.now();const lp=now=>{if(!S||S.svg!==svg)return;fn((now-t0)/1000);raf=requestAnimationFrame(lp)};raf=requestAnimationFrame(lp)}};S.svg=svg;
 const h=T.setup(api)||{};btn.onclick=()=>{if(f.classList.contains('ok')){S.i++;if(S.i>=L.tasks.length)end();else task();return}
  const res=h.check?h.check():{ok:true};S.tries++;if(res.ok){S.lock=true;f.className='lf ok';msg.textContent='✓ '+(res.msg||T.why||'Benar!');btn.textContent=S.i+1>=L.tasks.length?'Selesai':'Lanjut';snd(true);h.win&&h.win()}
  else{f.className='lf no';msg.textContent=res.msg||'Belum tepat. Coba lagi!';btn.textContent='Periksa lagi';snd(false)}}}
function end(){const r=S.root,L=S.L;r.querySelector('.lbar i').style.width='100%';['.lq','.ls','.lf','.lh'].forEach(s=>r.querySelector(s).remove());
 r.insertAdjacentHTML('beforeend',`<div class="lend"><div style="font-size:72px">🎉</div><b>Hebat!</b><p>${L.done||'Kamu sudah mencoba sendiri. Sekarang lanjut ke soal latihan.'}</p><button class="lbtn" style="min-width:240px">Lanjut</button></div>`);
 snd(true);const o=S.opt;r.querySelector('.lend .lbtn').onclick=()=>{close();o.onDone&&o.onDone()}}
function close(){if(!S)return;removeEventListener('popstate',S.pop);S.root.remove();S=null}
window.JLAB={open,close,list:()=>Object.keys(LABS)};

/* ================= LAB: Struktur atom (IPA kelas 8) ================= */
const EL=['','H Hidrogen','He Helium','Li Litium','Be Berilium','B Boron','C Karbon','N Nitrogen','O Oksigen','F Fluorin','Ne Neon'];
function atomLab(goal){return api=>{const{svg,el,tx}=api;const CX=500,CY=430,RN=95,R1=190,R2=300;
 el('circle',{cx:CX,cy:CY,r:R2,fill:'none',stroke:'#9ec5e8','stroke-width':4,'stroke-dasharray':'14 12'},svg);el('circle',{cx:CX,cy:CY,r:R1,fill:'none',stroke:'#9ec5e8','stroke-width':4,'stroke-dasharray':'14 12'},svg);
 el('circle',{cx:CX,cy:CY,r:RN,fill:'#fff4e6',stroke:'#f59f00','stroke-width':5},svg);tx(svg,'inti',CX,CY+RN+28,{s:26,c:'#e8590c'});
 const name=tx(svg,'',CX,52,{s:50,c:'#1c7ed6'}),info=tx(svg,'',CX,104,{s:30,c:'#5b6575'});
 el('rect',{x:30,y:790,width:940,height:180,rx:30,fill:'#fff',stroke:'#d5dbe3','stroke-width':4},svg);tx(svg,'Geser partikel dari sini ke atom',500,815,{s:26,c:'#8a94a6'});
 const layer=el('g',{},svg);const P=[];const kinds={p:['#fa5252','+','proton'],n:['#adb5bd','','neutron'],e:['#228be6','−','elektron']};
 const draw=k=>g=>{const[c,s]=kinds[k];const r=k==='e'?26:34;el('circle',{r,fill:c,stroke:'#1f2a44','stroke-width':3},g);el('circle',{r:r*.32,cx:-r*.35,cy:-r*.35,fill:'rgba(255,255,255,.6)'},g);if(s)tx(g,s,0,2,{s:r*1.3,c:'#fff'})};
 const where=o=>{const d=Math.hypot(o.x-CX,o.y-CY);if(o.data.k==='e')return Math.abs(d-R1)<55?1:Math.abs(d-R2)<55?2:0;return d<RN+12?'n':0};
 const upd=()=>{const np=P.filter(o=>o.data.k==='p'&&where(o)==='n').length,nn=P.filter(o=>o.data.k==='n'&&where(o)==='n').length,ne=P.filter(o=>o.data.k==='e'&&where(o)).length;
  name.textContent=np?EL[np]||('unsur no. '+np):'belum ada proton';info.textContent=`${np} proton · ${nn} neutron · ${ne} elektron`+(np?(ne===np?' · netral':ne>np?' · bermuatan −':' · bermuatan +'):'');return{np,nn,ne}};
 const tidy=()=>{const nuc=P.filter(o=>o.data.k!=='e'&&where(o)==='n');nuc.sort((a,b)=>a.data.k<b.data.k?1:-1);nuc.forEach((o,i)=>{const a=i*2.39996,r=26*Math.sqrt(i);o.set(CX+Math.cos(a)*r,CY+Math.sin(a)*r,true)});
  [1,2].forEach(sh=>{const es=P.filter(o=>o.data.k==='e'&&where(o)===sh),R=sh===1?R1:R2;es.forEach((o,i)=>{o.ang=(i/es.length)*Math.PI*2-Math.PI/2;o.sh=R;o.set(CX+Math.cos(o.ang)*R,CY+Math.sin(o.ang)*R,true)})});P.filter(o=>!where(o)).forEach(o=>{if(o.home[0]<0){o.g.remove();P.splice(P.indexOf(o),1)}else o.set(o.home[0],o.home[1],true)});upd()};
 const add=(k,x,y,tray)=>{const o=api.piece(x,y,draw(k),{layer,data:{k},onDrop:()=>{if(o.tray&&where(o)){o.tray=false;o.home=[-300,-300];add(k,x,y,true)}tidy()}});o.home=[x,y];o.tray=!!tray;P.push(o);return o};
 /* persediaan tak terbatas: setiap partikel yang dipakai langsung diganti */
 [['p',190],['n',500],['e',810]].forEach(([k,x])=>{tx(svg,kinds[k][2],x,948,{s:30,c:kinds[k][0]});add(k,x,875,true)});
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
  el('rect',{x:150,y:940,width:700,height:14,rx:7,fill:'#d5dbe3'},svg);const kn=el('circle',{cx:150,cy:947,r:34,fill:'#1cb0f6',stroke:'#fff','stroke-width':6},svg);tx(svg,'bola',150,895,{s:26,c:'#8a94a6'});tx(svg,'perahu',850,895,{s:26,c:'#8a94a6'});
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
function lerp(a,b,t){return a+(b-a)*t}
})();
