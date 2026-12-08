/* JELAS — pemutar video animasi pembelajaran (papan tulis, narasi TTS id-ID, teks karaoke) */
(()=>{
const W=1080,H=1920,TAU=Math.PI*2;
const C={w:'#f4f1e8',y:'#ffe27a',p:'#ff9ec0',b:'#8fd4ff',g:'#b4ef9a',o:'#ffb35c',dim:'rgba(244,241,232,.35)'};
const FONT='"Fredoka","Nunito",system-ui,sans-serif',CAPF='"Nunito","Fredoka",system-ui,sans-serif';
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,ease=t=>1-Math.pow(1-clamp(t),3),easeIO=t=>(t=clamp(t),t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2);
const pop=t=>{t=clamp(t);return t<1?1+Math.sin(t*Math.PI)*.18*(1-t)+(ease(t)-1):1};
const lerp=(a,b,t)=>a+(b-a)*t,hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const ULI={};['lambai','ide','hitung','baca','sorak','tulis','piala'].forEach(k=>{const i=new Image();i.src='pets/uli-'+k+'.webp';ULI[k]=i});

/* ---------- gambar kapur ---------- */
let g; // context lapisan kapur (koordinat logis W×H)
function stroke(col,w){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round'}
function poly(pts,p,col=C.w,w=9,dash){if(p<=0)return;let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}
  let r=L*clamp(p);stroke(col,w);g.setLineDash(dash||[]);g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length&&r>0;i++){const d=seg[i-1],t=Math.min(1,r/d);g.lineTo(lerp(pts[i-1][0],pts[i][0],t),lerp(pts[i-1][1],pts[i][1],t));r-=d}g.stroke();g.setLineDash([])}
function line(x1,y1,x2,y2,p,col,w,dash){poly([[x1,y1],[x2,y2]],p,col,w,dash)}
function circ(cx,cy,r,p,col=C.w,w=9,a0=-Math.PI/2){if(p<=0)return;stroke(col,w);g.beginPath();g.arc(cx,cy,r,a0,a0+TAU*clamp(p));g.stroke()}
function sector(cx,cy,r,a0,a1){g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,a0,a1);g.closePath()}
function hatch(path,bx,by,bw,bh,p,col,gap=17,w=7){if(p<=0)return;g.save();path();g.clip();stroke(col,w);const n=Math.ceil((bw+bh)/gap),m=Math.ceil(n*clamp(p));g.beginPath();
  for(let i=0;i<m;i++){const o=i*gap+hash(i)*5;g.moveTo(bx+o+hash(i+9)*4,by-4);g.lineTo(bx+o-bh-4,by+bh+4)}g.stroke();g.restore()}
function txt(s,x,y,size,col=C.w,p=1,align='center',wt=600){if(p<=0)return;const n=Math.ceil(s.length*clamp(p));g.font=`${wt} ${size}px ${FONT}`;g.fillStyle=col;g.textAlign=align;g.textBaseline='alphabetic';
  if(n>=s.length){g.fillText(s,x,y);return}const full=g.measureText(s).width,sx=align==='center'?x-full/2:align==='right'?x-full:x;g.textAlign='left';g.fillText(s.slice(0,n),sx,y)}
function frac(a,b,x,y,size,col=C.w,p=1){if(p<=0)return;g.font=`600 ${size}px ${FONT}`;const w=Math.max(g.measureText(String(a)).width,g.measureText(String(b)).width)+size*.32;
  txt(String(a),x,y-size*.14,size,col,clamp(p*3));line(x-w/2,y,x+w/2,y,clamp(p*3-1),col,Math.max(5,size*.07));txt(String(b),x,y+size*.86,size,col,clamp(p*3-2));return w}
function arrow(x1,y1,x2,y2,p,col=C.w,w=7,bend=0){if(p<=0)return;const mx=(x1+x2)/2-(y2-y1)*bend,my=(y1+y2)/2+(x2-x1)*bend,pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push([(1-t)*(1-t)*x1+2*(1-t)*t*mx+t*t*x2,(1-t)*(1-t)*y1+2*(1-t)*t*my+t*t*y2])}
  poly(pts,p,col,w);if(p>=.98){const a=Math.atan2(y2-my,x2-mx),h=w*3.4;poly([[x2-h*Math.cos(a-.5),y2-h*Math.sin(a-.5)],[x2,y2],[x2-h*Math.cos(a+.5),y2-h*Math.sin(a+.5)]],1,col,w)}}
function ell(cx,cy,rx,ry,p,col,w=7){if(p<=0)return;stroke(col,w);g.beginPath();g.ellipse(cx,cy,rx,ry,-.08,-Math.PI/2,-Math.PI/2+TAU*1.04*clamp(p));g.stroke()}
function martabak(cx,cy,r,p,seed=1){circ(cx,cy,r,p,C.w,9);if(p<1)return;g.fillStyle='rgba(244,241,232,.45)';for(let i=0;i<14;i++){const a=hash(i*seed+3)*TAU,d=Math.sqrt(hash(i*seed+7))*r*.8;g.beginPath();g.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d,3.5+hash(i)*3,0,TAU);g.fill()}}
function cuts(cx,cy,r,n,p,col=C.w){for(let i=0;i<n;i++){const a=-Math.PI/2+i*TAU/n;line(cx,cy,cx+Math.cos(a)*r,cy+Math.sin(a)*r,clamp(p*n-i),col,7)}}
function piece(cx,cy,r,a0,a1,p,col=C.o){hatch(()=>sector(cx,cy,r,a0,a1),cx-r,cy-r,2*r,2*r,p,col);if(p>=1){stroke(C.w,8);sector(cx,cy,r,a0,a1);g.stroke()}}
function bar(x,y,w,h,n,k,pd,ph,col=C.p){if(pd<=0)return;poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],pd,C.w,8);for(let i=1;i<n;i++)line(x+w*i/n,y,x+w*i/n,y+h,clamp(pd*2-1-(i-1)/n),C.w,6);
  hatch(()=>{g.beginPath();g.rect(x,y,w*k/n,h)},x,y,w*k/n,h,ph,col,16,7)}
function stars(cx,cy,R,p,t){if(p<=0)return;for(let i=0;i<6;i++){const a=i*TAU/6+t*.6,r=R*(.9+.1*Math.sin(t*3+i)),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,s=12*ease(p)*(1+.3*Math.sin(t*5+i));
  line(x-s,y,x+s,y,1,C.y,5);line(x,y-s,x,y+s,1,C.y,5)}}

/* ---------- naskah ---------- */
const VIDS={};
VIDS.pecahan4={title:'Pecahan',sub:'Matematika · Kelas 4',uli:'hitung',audio:'vid/pecahan4/',unit:{c:'k4',s:'mtk',t:'Pecahan'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Halo! Coba tebak, ya. Kamu boleh ambil satu potong [martabak].',uli:'lambai',min:2.2},
  {say:'Mau [setengah] martabak, atau [seperdelapan] martabak?',uli:'ide',min:2.4},
  {say:'Banyak yang pilih seperdelapan, karena [delapan] lebih besar dari [dua]. Benarkah begitu?',uli:'baca',min:3}],
  draw(k,t){const sh=ease(k(1,0,.7));
   if(sh<1){g.globalAlpha=1-sh;martabak(540,760,240,k(0,.1,1.2),2);txt('?',540,820,170,C.y,k(0,1.3,.3));g.globalAlpha=1}
   frac(1,2,290,720,190,C.y,k(1,'@1',.9));txt('atau',540,760,70,C.w,k(1,'@3',.4));frac(1,8,790,720,190,C.y,k(1,'@4',.9));
   ell(790,815,95,110,k(2,'@5',.7),C.p,8);ell(290,815,95,110,k(2,'@9',.7),C.b,8);
   txt('8 lebih besar dari 2...',540,1160,62,C.w,k(2,'@6',1.2));const q=k(2,'@10',.4);if(q>0){g.save();g.translate(540,1330);g.scale(pop(q)*(1+.06*Math.sin(t*6)),pop(q)*(1+.06*Math.sin(t*6)));txt('jadi 1/8 lebih besar?',0,0,58,C.p);g.restore()}}},
 {label:'Ayo buktikan',beats:[
  {say:'Kita buktikan! Ini dua martabak yang [sama besar].',uli:'tulis',min:2.6},
  {say:'Martabak kiri dibagi [dua] sama besar. Kita ambil [satu] potong.',uli:'hitung',min:3},
  {say:'Martabak kanan dibagi [delapan] sama besar. Kita juga ambil [satu] potong.',uli:'hitung',min:3.4},
  {say:'Sekarang, kita bandingkan potongannya!',uli:'ide',min:2},
  {say:'Wah! [Setengah] jauh lebih besar. Makin banyak dibagi, potongannya makin [kecil].',uli:'sorak',min:2.6}],
  draw(k,t){const L=[290,700],R=[790,700],r=190,mv=easeIO(k(3,.2,1.3)),dy=470*mv;
   martabak(L[0],L[1],r,k(0,0,1),2);martabak(R[0],R[1],r,k(0,.6,1),5);
   cuts(L[0],L[1],r,2,k(1,'@2',.7));frac(1,2,L[0],330,100,C.y,k(1,'@7',.8));
   cuts(R[0],R[1],r,8,k(2,'@2',1.2));frac(1,8,R[0],330,100,C.y,k(2,'@8',.8));
   if(mv>0){g.globalAlpha=.5;stroke(C.w,5);g.setLineDash([14,14]);sector(L[0],L[1],r,Math.PI/2,Math.PI*1.5);g.stroke();sector(R[0],R[1],r,-Math.PI/2,-Math.PI/4);g.stroke();g.setLineDash([]);g.globalAlpha=1}
   piece(L[0],L[1]+dy,r,Math.PI/2,Math.PI*1.5,k(1,'@7',1));piece(R[0],R[1]+dy,r,-Math.PI/2,-Math.PI/4,k(2,'@8',.7));
   const gt=k(3,1.5,.5);if(gt>0){g.save();g.translate(560,1180);g.scale(pop(gt),pop(gt));txt('>',0,50,170,C.y);g.restore()}
   stars(L[0]-95,L[1]+dy,150,k(4,.3,.6),t)}},
 {label:'Nama-nama angkanya',beats:[
  {say:'Angka bawah namanya [penyebut]. Artinya, dibagi menjadi berapa bagian.',uli:'baca',min:3},
  {say:'Angka atas namanya [pembilang]. Artinya, berapa bagian yang kita ambil.',uli:'baca',min:3},
  {say:'Catat, ya! Kalau pembilangnya sama, [penyebut makin besar], potongannya [makin kecil].',uli:'tulis',min:3.2}],
  draw(k,t,S){const fx=420;frac(1,8,fx,800,250,C.w,k(0,0,.8));
   ell(fx,930,95,120,k(0,'@3',.6),C.b,8);arrow(640,1110,fx+115,960,k(0,'@3+.3',.6),C.b,7,-.2);txt('penyebut',800,1140,64,C.b,k(0,'@3+.6',.6));
   txt('dibagi 8 bagian',800,1215,44,C.w,k(0,'@5',.8));
   ell(fx,680,95,120,k(1,'@3',.6),C.g,8);arrow(640,540,fx+115,650,k(1,'@3+.3',.6),C.g,7,.2);txt('pembilang',800,530,64,C.g,k(1,'@3+.6',.6));
   txt('diambil 1 bagian',800,600,44,C.w,k(1,'@5',.8))}},
 {label:'Pecahan senilai',beats:[
  {say:'Sekarang, lihat tiga cokelat batang yang [sama panjang].',uli:'ide',min:2.4},
  {say:'Yang pertama dibagi dua, diambil satu. Ini [satu per dua].',uli:'hitung',min:2.6},
  {say:'Yang kedua dibagi empat, diambil dua. Ini [dua per empat].',uli:'hitung',min:2.6},
  {say:'Yang ketiga dibagi delapan, diambil empat. Ini [empat per delapan].',uli:'hitung',min:2.8},
  {say:'Lihat! Bagian yang diwarnai [sama panjang]. Jadi ketiganya [senilai].',uli:'sorak',min:3},
  {say:'Rahasianya: kalikan angka atas dan bawah dengan angka yang [sama].',uli:'ide',min:3.4}],
  draw(k,t){const x=230,w=560,h=90,Y=[690,860,1030];
   [[2,1],[4,2],[8,4]].forEach(([n,m],i)=>{bar(x,Y[i],w,h,n,m,k(0,'@3+'+(i*.3),.9),k(i+1,'@4',.9));frac(m,n,125,Y[i]+42,70,C.y,k(i+1,'@6',.7))});
   line(x+w/2,650,x+w/2,1150,k(4,'@1',.7),C.w,6,[18,16]);
   const ry=1330;[[1,2,170],[2,4,400],[4,8,630]].forEach(([a,b,cx],i)=>{frac(a,b,cx,ry,88,C.w,k(4,'@6+'+(i*.35),.5));if(i)txt('=',cx-115,ry+35,80,C.w,k(4,'@6+'+(.2+i*.35),.3))});
   [[170,400],[400,630]].forEach(([a,b],i)=>{arrow(a+15,ry-110,b-15,ry-110,k(5,.2+i*1.2,.6),C.p,6,.35);txt('×2',(a+b)/2,ry-160,46,C.p,k(5,.6+i*1.2,.3));
    arrow(a+15,ry+130,b-15,ry+130,k(5,.5+i*1.2,.6),C.p,6,-.35);txt('×2',(a+b)/2,ry+210,46,C.p,k(5,.9+i*1.2,.3))})}},
 {label:'Ringkasan',beats:[
  {say:'Ingat dua hal ini, ya.',uli:'tulis',min:1.4},
  {say:'Satu. Kalau pembilangnya sama, makin besar penyebutnya, makin [kecil] potongannya.',uli:'baca',min:3},
  {say:'Dua. Pecahan [senilai] didapat dengan mengalikan atas dan bawah dengan angka yang sama.',uli:'baca',min:3}],
  draw(k,t){txt('Ingat!',540,330,96,C.y,k(0,0,.5));
   txt('1',110,520,72,C.o,k(1,0,.2));martabak(280,500,95,k(1,.1,.6),3);cuts(280,500,95,2,k(1,.5,.3));piece(280,500,95,Math.PI/2,Math.PI*1.5,k(1,.7,.4));
   txt('>',440,535,100,C.y,k(1,1,.2));martabak(600,500,95,k(1,1.1,.6),6);cuts(600,500,95,8,k(1,1.5,.5));piece(600,500,95,-Math.PI/2,-Math.PI/4,k(1,1.9,.3));
   txt('Pembilang sama:',110,700,52,C.w,k(1,2,.6),'left');txt('penyebut besar → potongan kecil',110,770,52,C.w,k(1,2.4,.8),'left');
   txt('2',110,980,72,C.o,k(2,0,.2));[[1,2,250],[2,4,430],[4,8,610]].forEach(([a,b,cx],i)=>{frac(a,b,cx,950,80,C.y,k(2,.2+i*.3,.4));if(i)txt('=',cx-90,980,70,C.w,k(2,.3+i*.3,.2))});
   txt('Senilai: atas & bawah',110,1160,52,C.w,k(2,1.2,.6),'left');txt('dikali angka yang sama',110,1230,52,C.w,k(2,1.6,.8),'left')}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Mana yang lebih besar: [sepertiga], atau [seperlima]?',uli:'ide',min:3},
  {say:'Pikirkan dulu. Lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.6}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,400);g.rotate(-.05);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   frac(1,3,290,760,200,C.y,k(0,'@5',.8));frac(1,5,790,760,200,C.y,k(0,'@7',.8));const q=k(0,'@7+.5',.4);
   if(q>0){const sc=pop(q)*(1+.08*Math.sin(t*5));g.save();g.translate(540,840);g.scale(sc,sc);circ(0,-55,95,1,C.p,8);txt('?',0,0,130,C.p);g.restore()}
   txt('Jawab di soal berikutnya!',540,1180,62,C.w,k(1,.6,1));stars(540,340,250,k(1,.2,.5),t)}}]};

/* ---------- sticky note (catatan pojok) ---------- */
function noteState(V,si,k){if(V!==VIDS.pecahan4)return null;if(si<2||si>3)return null;if(si===2){const a=k(2,.4,1.1);return a>0?{a,lines:1}:null}return{a:1,lines:1+(k(5,2.6,.5)>0?1:0),grow:k(5,2.6,.5)}}

/* ---------- pemutar ---------- */
let S=null;
function voiceID(){try{const vs=speechSynthesis.getVoices();return vs.find(v=>/^id[-_]ID/i.test(v.lang)&&/google/i.test(v.name))||vs.find(v=>/^id/i.test(v.lang))||null}catch(e){return null}}
const clean=s=>s.replace(/[\[\]]/g,'');
function words(s){const out=[];let kw=false,pos=0;s.split(/(\s+)/).forEach(tok=>{if(!tok)return;if(/^\s+$/.test(tok)){pos+=tok.length;return}const st=tok.startsWith('['),en=tok.includes(']'),c=clean(tok);
  out.push({w:c,kw:kw||st,at:pos});pos+=c.length;if(st)kw=true;if(en)kw=false});return out}
function beatCount(V){return V.scenes.reduce((a,s)=>a+s.beats.length,0)}
function open(id,opt={}){const V=VIDS[id];if(!V)return false;close();
  const el=document.createElement('div');el.id='jvid';el.innerHTML=`<style>
#jvid{position:fixed;inset:0;z-index:99999;background:#0f211b;display:flex;align-items:center;justify-content:center;touch-action:manipulation;user-select:none;-webkit-user-select:none}
#jvid canvas{display:block;border-radius:14px;box-shadow:0 10px 40px #0008}
#jvid .vx{position:absolute;top:max(10px,env(safe-area-inset-top));right:10px;left:auto;margin:0;padding:0;z-index:2;width:46px;height:46px;border:0;border-radius:50%;background:#0007;color:#fff;font:700 24px system-ui;cursor:pointer}
#jvid .vbar{position:absolute;left:50%;transform:translateX(-50%);bottom:max(14px,env(safe-area-inset-bottom));display:flex;gap:12px}
#jvid .vbar button{margin:0;padding:0;width:54px;height:54px;border:0;border-radius:50%;background:#ffffffe6;color:#1d3b31;font:700 22px system-ui;cursor:pointer;box-shadow:0 3px 10px #0005}
#jvid .vbar button.big{width:64px;height:64px;font-size:26px;background:#ffd84d}
#jvid .vcov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#0f211bd9;color:#fff;font-family:${FONT};text-align:center;padding:24px}
#jvid .vcov img{width:150px;height:150px;animation:jvb 1.6s ease-in-out infinite}
#jvid .vcov h2{margin:0;font-size:38px;color:#ffe27a}#jvid .vcov p{margin:0;font-size:18px;opacity:.85}
#jvid .vcov button{border:0;border-radius:999px;padding:14px 30px;font:700 20px ${FONT};background:#ffd84d;color:#1d3b31;cursor:pointer;box-shadow:0 4px 0 #c9a520}
#jvid .vcov button.sec{background:#ffffff26;color:#fff;box-shadow:none}
@keyframes jvb{50%{transform:translateY(-10px)}}
</style><canvas></canvas><button class="vx" aria-label="Tutup">✕</button>
<div class="vbar"><button data-a="prev" aria-label="Bagian sebelumnya">⏮</button><button class="big" data-a="play" aria-label="Jeda">⏸</button><button data-a="next" aria-label="Bagian berikutnya">⏭</button><button data-a="mute" aria-label="Suara">🔊</button></div>`;
  document.body.appendChild(el);const cv=el.querySelector('canvas');
  const lay=document.createElement('canvas'),bg=document.createElement('canvas'),gr=document.createElement('canvas');
  S={V,id,el,cv,ctx:cv.getContext('2d'),lay,lg:lay.getContext('2d'),bg,gr,si:0,bi:0,lt:-.7,play:false,ended:false,muted:false,spk:null,bnd:-1,cps:14.5,rec:!!opt.rec,onDone:opt.onDone,onEnd:opt.onEnd,clock:0,uliPose:V.scenes[0].beats[0].uli,uliT:9,wipe:null};
  mkGrain(gr);
  if(V.audio&&!V.wt){fetch(V.audio+'waktu.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{V.wt=j}).catch(()=>{})}
  el.querySelector('.vx').onclick=close;
  el.querySelector('.vbar').onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;e.stopPropagation();
    if(a==='play')toggle();if(a==='prev')jump(S.si-(S.bi===0&&S.lt<1.2?1:0));if(a==='next')jump(S.si+1);if(a==='mute'){S.muted=!S.muted;e.target.textContent=S.muted?'🔇':'🔊';if(S.aud)S.aud.muted=S.muted;else if(S.muted)stopSpeech();else if(S.play)speakBeat()}};
  cv.onclick=()=>toggle();
  addEventListener('resize',fit);fit();
  if(S.rec){S.play=true;return true}
  cover(`<img src="pets/uli-${V.uli}.webp" alt=""><h2>${V.title}</h2><p>${V.sub}</p><button data-go>▶ Putar video</button>`,c=>c.querySelector('[data-go]').onclick=()=>{c.remove();start()});
  try{document.fonts.load(`600 40px Fredoka`);document.fonts.load(`800 40px Nunito`).then(()=>S&&!S.play&&frame())}catch(e){}
  frame();return true}
function cover(html,bind){const c=document.createElement('div');c.className='vcov';c.innerHTML=html;S.el.appendChild(c);bind(c);c.onclick=e=>e.stopPropagation()}
function start(){S.play=true;S.last=performance.now();try{speechSynthesis.getVoices()}catch(e){}loop()}
function fit(){if(!S)return;const vw=innerWidth,vh=innerHeight,sc=Math.min(vw/W,vh/H),cw=Math.round(W*sc),ch=Math.round(H*sc),dpr=Math.min(devicePixelRatio||1,2);
  S.cv.style.width=cw+'px';S.cv.style.height=ch+'px';const pw=Math.round(cw*dpr),ph=Math.round(ch*dpr);
  [S.cv,S.lay,S.bg].forEach(c=>{c.width=pw;c.height=ph});S.k=pw/W;drawBoard();if(!S.play||S.rec)frame()}
function mkGrain(c){c.width=c.height=192;const x=c.getContext('2d'),d=x.createImageData(192,192);for(let i=0;i<d.data.length;i+=4){const r=Math.random();d.data[i+3]=r<.3?90+Math.random()*165:r<.45?40:0}x.putImageData(d,0,0)}
function drawBoard(){const x=S.bg.getContext('2d'),k=S.k;x.setTransform(k,0,0,k,0,0);const gr=x.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#2c5547');gr.addColorStop(1,'#1d3d33');x.fillStyle=gr;x.fillRect(0,0,W,H);
  for(let i=0;i<9;i++){const cx=hash(i+1)*W,cy=hash(i+20)*H,r=200+hash(i+40)*320,rg=x.createRadialGradient(cx,cy,0,cx,cy,r);rg.addColorStop(0,'rgba(255,255,255,.055)');rg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rg;x.fillRect(0,0,W,H)}
  x.strokeStyle='rgba(255,255,255,.035)';x.lineWidth=40;x.lineCap='round';for(let i=0;i<5;i++){x.beginPath();const y=300+i*330;x.moveTo(80,y+hash(i)*60);x.bezierCurveTo(400,y-90,700,y+120,1000,y-hash(i+3)*60);x.stroke()}
  x.lineWidth=26;x.strokeStyle='#8a5a32';x.strokeRect(13,13,W-26,H-26);x.lineWidth=4;x.strokeStyle='#b07a48';x.strokeRect(24,24,W-48,H-48)}
function stopSpeech(){S.spk=null;try{speechSynthesis.cancel()}catch(e){}if(S.aud){try{S.aud.pause()}catch(e){}S.aud=null}}
function curBeat(){return S.V.scenes[S.si].beats[S.bi]}
function beatId(si,bi){return S.id+'_'+(si+1)+'_'+(bi+1)}
function audFor(si,bi){const V=S.V,id=beatId(si,bi);if(!V.audio||!V.wt||!V.wt[id])return null;S.ac=S.ac||{};if(!S.ac[id]){const a=new Audio(V.audio+id+'.mp3'+(V.wt._v?'?v='+V.wt._v:''));a.preload='auto';S.ac[id]=a}return S.ac[id]}
function speakBeat(){stopSpeech();const b=curBeat(),t=clean(b.say);S.bnd=-1;S.spoken=false;S.est=t.length/S.cps+.3;S.aud=null;S.wt=null;
  const wt=S.V.wt&&S.V.wt[beatId(S.si,S.bi)];
  if(wt){S.wt=wt;S.est=wt.d}
  if(S.rec){S.fake=true;return}
  const a=audFor(S.si,S.bi);
  if(a){S.fake=false;S.aud=a;a.muted=S.muted;try{a.currentTime=0}catch(e){}const me=a;a.onended=()=>{if(S&&S.aud===me)S.spoken=true};a.onerror=()=>{if(S&&S.aud===me){S.aud=null;S.wt=null;S.fake=true}};
   const pr=a.play();pr&&pr.catch&&pr.catch(()=>{if(S&&S.aud===me){S.fake=true}});
   const nx=S.bi+1<S.V.scenes[S.si].beats.length?[S.si,S.bi+1]:[S.si+1,0];if(nx[0]<S.V.scenes.length)audFor(nx[0],nx[1]);return}
  if(S.muted||!window.speechSynthesis){S.fake=true;return}S.fake=false;
  try{const u=new SpeechSynthesisUtterance(t),v=voiceID();u.lang='id-ID';if(v)u.voice=v;u.rate=.95;const t0=performance.now(),me=u;S.spk=u;
   u.onboundary=e=>{if(S&&S.spk===me&&e.charIndex!=null)S.bnd=e.charIndex};
   u.onend=()=>{if(!S||S.spk!==me)return;S.spoken=true;const sec=(performance.now()-t0)/1000;if(sec>.8)S.cps=lerp(S.cps,t.length/sec,.5)};
   u.onerror=()=>{if(S&&S.spk===me)S.fake=true};speechSynthesis.speak(u)}catch(e){S.fake=true}}
function jump(si){if(!S)return;si=clamp(si,0,S.V.scenes.length-1);S.si=si;S.bi=0;S.lt=-.7;S.ended=false;S.uliPose=curBeat().uli;S.uliT=0;S.wipe=null;stopSpeech();
  S.el.querySelectorAll('.vcov').forEach(c=>c.remove());if(!S.play){S.play=true;S.last=performance.now();setPlayIcon();loop()}frame()}
function setPlayIcon(){const b=S.el.querySelector('[data-a=play]');if(b)b.textContent=S.play?'⏸':'▶'}
function toggle(){if(!S||S.ended)return;S.play=!S.play;setPlayIcon();if(S.play){S.last=performance.now();if(S.aud&&!S.spoken){S.aud.play().catch(()=>{})}else if(!S.aud&&!S.spoken){S.lt=Math.min(S.lt,0)}loop()}else{if(S.aud)S.aud.pause();else stopSpeech();frame()}}
function tick(dt){if(!S||!S.play||S.ended)return;S.clock+=dt;S.uliT+=dt;const prev=S.lt;S.lt+=dt;if(S.wipe){S.wipe.t+=dt;if(S.wipe.t>.75)S.wipe=null}
  if(prev<0&&S.lt>=0)speakBeat();if(S.lt<0)return;
  const b=curBeat();if(S.fake&&S.lt>=S.est)S.spoken=true;
  const done=S.spoken&&S.lt>=(b.min||1.2)+.25||(!S.fake&&S.lt>S.est*1.9+3);if(S.aud&&!S.spoken&&S.lt>S.est+4)S.spoken=true;
  if(done){const sc=S.V.scenes[S.si];if(S.bi<sc.beats.length-1){S.bi++;S.lt=0;speakBeat()}else if(S.si<S.V.scenes.length-1){S.wipe={si:S.si,t:0};S.si++;S.bi=0;S.lt=-.75}else{finish();return}
   const nb=curBeat();if(nb.uli!==S.uliPose){S.uliPose=nb.uli;S.uliT=0}}}
function finish(){S.ended=true;S.play=false;stopSpeech();frame();if(S.rec)return;try{S.onEnd&&S.onEnd()}catch(e){}
  cover(`<img src="pets/uli-piala.webp" alt=""><h2>Hebat, videonya selesai!</h2><p>Sekarang coba jawab soalnya.</p><button data-go>Mulai belajar</button><button class="sec" data-re>↺ Putar lagi</button>`,c=>{
   c.querySelector('[data-go]').onclick=()=>{const f=S.onDone;close();f&&f()};c.querySelector('[data-re]').onclick=()=>{c.remove();S.ended=false;jump(0)}})}
function loop(){if(!S||!S.play||S.rec)return;const n=performance.now(),dt=Math.min(.1,(n-S.last)/1000);S.last=n;tick(dt);frame();if(S&&S.play)requestAnimationFrame(loop)}
function wordT(n){const b=curBeat(),ws=words(b.say);n=Math.min(n,ws.length-1);if(S.wt&&S.wt.w.length===ws.length)return S.wt.w[n];return ws[n].at/S.cps}
function kFor(si,bi,lt){return (b,d=0,dur=.8)=>{if(b<bi)return 1;if(b>bi)return 0;if(typeof d==='string'){const m=d.match(/^@(\d+)([+-][\d.]+)?$/);d=wordT(+m[1])+(m[2]?+m[2]:0)}return clamp((lt-d)/dur)}}
function drawScene(si,k){const L=S.lg,kk=S.k;L.setTransform(1,0,0,1,0,0);L.clearRect(0,0,S.lay.width,S.lay.height);L.setTransform(kk,0,0,kk,0,0);g=L;
  try{S.V.scenes[si].draw(k,S.clock,S)}catch(e){console.warn(e)}
  L.setTransform(1,0,0,1,0,0);L.globalCompositeOperation='destination-out';L.globalAlpha=.7;L.fillStyle=L.createPattern(S.gr,'repeat');L.fillRect(0,0,S.lay.width,S.lay.height);L.globalAlpha=1;L.globalCompositeOperation='source-over'}
function frame(){if(!S)return;const x=S.ctx,k=S.k,V=S.V;x.setTransform(1,0,0,1,0,0);x.drawImage(S.bg,0,0);
  const kc=kFor(S.si,S.bi,S.lt);drawScene(S.si,kc);x.drawImage(S.lay,0,0);
  if(S.wipe){const w=S.wipe,p=easeIO(w.t/.75),wx=p*(W+200)-100;drawScene(w.si,()=>1);x.save();x.beginPath();x.rect(wx*k,0,(W-wx)*k+2,S.cv.height);x.clip();x.drawImage(S.bg,0,0);x.drawImage(S.lay,0,0);x.restore();
   x.setTransform(k,0,0,k,0,0);x.fillStyle='#e8e2d4';x.save();x.translate(wx,960);x.rotate(.12);rr(x,-45,-130,90,260,18);x.fill();x.fillStyle='#5a3b22';rr(x,-45,-130,90,80,18);x.fill();x.restore()}
  x.setTransform(k,0,0,k,0,0);
  /* progres per adegan */
  const n=V.scenes.length,gw=(W-120-(n-1)*10)/n;V.scenes.forEach((s,i)=>{const f=i<S.si?1:i>S.si?0:(S.bi+clamp(S.lt/Math.max(1,S.est||2)))/s.beats.length;x.fillStyle='rgba(255,255,255,.22)';rr(x,60+i*(gw+10),44,gw,10,5);x.fill();if(f>0){x.fillStyle='#ffe27a';rr(x,60+i*(gw+10),44,gw*clamp(f),10,5);x.fill()}});
  /* label bagian */
  const lb=(S.si+1)+' · '+V.scenes[S.si].label;x.font=`700 40px ${FONT}`;const lw=x.measureText(lb).width+56;x.fillStyle='rgba(0,0,0,.25)';rr(x,60,84,lw,68,34);x.fill();x.strokeStyle='#ffe27a';x.lineWidth=4;rr(x,60,84,lw,68,34);x.stroke();x.fillStyle='#ffe27a';x.textAlign='left';x.textBaseline='middle';x.fillText(lb,88,120);
  /* catatan pojok */
  const ns=noteState(V,S.si,kc);if(ns)drawNote(x,ns);
  /* Uli */
  const im=ULI[S.uliPose]||ULI.hitung,pu=pop(clamp(S.uliT/.45)),bob=Math.sin(S.clock*2.4)*7,us=230;
  if(im.complete&&im.naturalWidth){x.save();x.translate(950,1515+bob);x.scale(pu,pu);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(0,0,95,16,0,0,TAU);x.fill();x.drawImage(im,-us/2,-us+10,us,us);x.restore()}
  /* teks karaoke */
  caption(x);}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function drawNote(x,ns){const a=ease(ns.a),gw=ns.lines>1?ease(ns.grow):0,h=280+gw*140,fx=lerp(540-200,660,a),fy=lerp(780-140,170,a),sc=lerp(1.5,1,a);
  x.save();x.translate(fx+200,fy);x.scale(sc,sc);x.rotate(lerp(0,.03,a));x.translate(-200,0);x.globalAlpha=clamp(ns.a*4);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=18;x.shadowOffsetY=6;x.fillStyle='#fff3a8';rr(x,0,0,400,h,12);x.fill();x.shadowColor='transparent';
  x.fillStyle='#e85d75';x.beginPath();x.arc(200,8,14,0,TAU);x.fill();x.fillStyle='#a0651a';x.textAlign='left';x.textBaseline='alphabetic';x.font=`700 30px ${FONT}`;x.fillText('CATATAN',28,56);
  x.fillStyle='#262626';x.font=`600 38px ${FONT}`;['Pembilang sama:','penyebut besar','→ potongan kecil'].forEach((s,i)=>x.fillText(s,28,110+i*50));
  if(gw>.3){x.globalAlpha=clamp((gw-.3)*2);x.strokeStyle='#d9c96a';x.lineWidth=3;x.beginPath();x.moveTo(28,286);x.lineTo(372,286);x.stroke();x.fillText('1/2 = 2/4 = 4/8',28,340);x.font=`600 32px ${FONT}`;x.fillText('(× angka yang sama)',28,392)}
  x.restore()}
function caption(x){if(S.lt<0&&S.bi===0)return;const b=curBeat(),ws=words(b.say),txt=clean(b.say);
  let ci=S.bnd>=0&&!S.fake?S.bnd:txt.length*clamp(S.lt/Math.max(.5,S.est-.2));if(S.wt&&S.wt.w.length===ws.length){const at=S.aud?S.aud.currentTime:S.lt;let k=-1;S.wt.w.forEach((v,i)=>{if(v<=at+.04)k=i});ci=k<0?0:ws[k].at+.5}if(S.spoken)ci=txt.length;
  x.font=`800 50px ${CAPF}`;x.textBaseline='alphabetic';x.textAlign='left';const maxW=860,lines=[[]];let lw=0;const sp=x.measureText(' ').width;
  ws.forEach(o=>{const w=x.measureText(o.w).width;if(lw+w>maxW&&lines[lines.length-1].length){lines.push([]);lw=0}o.wd=w;lines[lines.length-1].push(o);lw+=w+sp});
  const lh=66,bh=lines.length*lh+44,by=1772-bh;x.fillStyle='rgba(8,20,16,.72)';rr(x,60,by,W-120,bh,28);x.fill();
  lines.forEach((ln,i)=>{const tw=ln.reduce((a,o)=>a+o.wd,0)+sp*(ln.length-1);let cx=540-tw/2;const y=by+22+lh*(i+1)-16;
   ln.forEach(o=>{const said=ci>o.at,now=said&&ci<o.at+o.w.length+1;x.fillStyle=o.kw?(said?'#ffd84d':'rgba(255,216,77,.45)'):(said?'#fff':'rgba(255,255,255,.42)');
    if(now){x.fillStyle=o.kw?'#ffd84d':'#fff';x.save();x.fillStyle='rgba(255,216,77,.22)';rr(x,cx-6,y-48,o.wd+12,62,10);x.fill();x.restore();x.fillStyle=o.kw?'#ffd84d':'#fff'}
    x.fillText(o.w,cx,y);cx+=o.wd+sp})})}
function close(){if(!S)return;stopSpeech();if(S.ac)Object.values(S.ac).forEach(a=>{try{a.pause();a.src=''}catch(e){}});removeEventListener('resize',fit);S.el.remove();S=null}
/* rekam/pratinjau deterministik */
function seek(sec){if(!S)return;S.play=true;const dt=1/30;for(let t=0;t<sec&&!S.ended;t+=dt)tick(dt);frame()}
window.JVID={open,close,list:()=>Object.keys(VIDS),meta:()=>Object.entries(VIDS).map(([id,V])=>({id,title:V.title,sub:V.sub,unit:V.unit,audio:V.audio,n:beatCount(V)})),script:id=>{const V=VIDS[id];return V&&{title:V.title,sub:V.sub,scenes:V.scenes.map(s=>({label:s.label,beats:s.beats.map(b=>clean(b.say))}))}},_tick:dt=>{tick(dt);frame()},_seek:seek,_st:()=>S&&{si:S.si,bi:S.bi,lt:S.lt,ended:S.ended,total:beatCount(S.V)}};
})();
