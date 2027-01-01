/* JELAS — pemutar video animasi pembelajaran (papan tulis, narasi TTS id-ID, teks karaoke) */
(()=>{
const W=1080,H=1920,TAU=Math.PI*2;
const C={w:'#f4f1e8',y:'#ffe27a',p:'#ff9ec0',b:'#8fd4ff',g:'#b4ef9a',o:'#ffb35c',dim:'rgba(244,241,232,.35)'};
const CINE={w:'#e9ecf5',y:'#ffd43b',p:'#f783ac',b:'#74c0fc',g:'#8ce99a',o:'#ffa94d',dim:'rgba(233,236,245,.35)'};
const CHALK=Object.assign({},C),VEC={w:'#2b3550',y:'#e67700',p:'#d6336c',b:'#1c7ed6',g:'#2b8a3e',o:'#f76707',dim:'rgba(43,53,80,.3)'};
const PIX={w:'#f1f2f6',y:'#ffd43b',p:'#ff6b9d',b:'#4cc9f0',g:'#7bed9f',o:'#ffa94d',dim:'rgba(241,242,246,.35)'};
const TH={pixel:{bg:'#0b0f1e',track:'rgba(255,255,255,.18)',fill:'#7bed9f',chipBg:'transparent',chip:'#f1f2f6'},chalk:{bg:'#0f211b',track:'rgba(255,255,255,.22)',fill:'#ffe27a',chipBg:'rgba(0,0,0,.25)',chip:'#ffe27a'},cinema:{bg:'#02040a',track:'rgba(255,255,255,.16)',fill:'#ffd43b',chipBg:'transparent',chip:'#e9ecf5'},vector:{bg:'#cfe3f3',track:'rgba(43,53,80,.14)',fill:'#f59f00',chipBg:'rgba(255,255,255,.9)',chip:'#2b3550'},lab:{bg:'#e6edf5',track:'rgba(28,126,214,.16)',fill:'#1c7ed6',chipBg:'rgba(255,255,255,.92)',chip:'#2b3550'},kertas:{bg:'#ffe8cc',track:'rgba(232,89,12,.16)',fill:'#e8590c',chipBg:'rgba(255,255,255,.92)',chip:'#5a3b22'},iso:{bg:'#eef2ff',track:'rgba(76,110,245,.16)',fill:'#4c6ef5',chipBg:'rgba(255,255,255,.92)',chip:'#2b3550'},krayon:{bg:'#f6eedb',track:'rgba(90,59,34,.15)',fill:'#e8590c',chipBg:'rgba(255,252,243,.92)',chip:'#5a3b22'}};
const FONT='"Fredoka","Nunito",system-ui,sans-serif',CAPF='"Nunito","Fredoka",system-ui,sans-serif';
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,ease=t=>1-Math.pow(1-clamp(t),3),easeIO=t=>(t=clamp(t),t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2);
const pop=t=>{t=clamp(t);return t<1?1+Math.sin(t*Math.PI)*.18*(1-t)+(ease(t)-1):1};
const lerp=(a,b,t)=>a+(b-a)*t,hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
/* Pendamping video: benda (bukan makhluk bernyawa), sesuai aturan pemilik JELAS (9 Des 2026):
   animasi tidak menampilkan makhluk bernyawa yang utuh berwajah/bermata. */
function helperIcon(x,pose){if(!x.roundRect)x.roundRect=function(a,b,w,h,r){this.moveTo(a+r,b);this.arcTo(a+w,b,a+w,b+h,r);this.arcTo(a+w,b+h,a,b+h,r);this.arcTo(a,b+h,a,b,r);this.arcTo(a,b,a+w,b,r);this.closePath()};const P=(f,s,w)=>{x.fillStyle=f;x.fill();if(s){x.strokeStyle=s;x.lineWidth=w||5;x.stroke()}},K='#2b3550';x.lineJoin='round';x.lineCap='round';
  switch(pose){
  case'ide':x.beginPath();x.arc(0,-70,52,Math.PI*.8,Math.PI*2.2);x.lineTo(22,-14);x.lineTo(-22,-14);x.closePath();P('#ffe066',K);x.beginPath();x.rect(-22,-14,44,26);P('#adb5bd',K);x.strokeStyle='#fab005';x.lineWidth=7;[[-90,-70],[-75,-128],[0,-150],[75,-128],[90,-70]].forEach(([a,b])=>{x.beginPath();x.moveTo(a*.82,b*.82-12);x.lineTo(a,b-12);x.stroke()});break;
  case'hitung':x.beginPath();x.roundRect(-55,-140,110,150,16);P('#74c0fc',K);x.beginPath();x.roundRect(-40,-125,80,32,6);P('#e7f5ff',K,4);for(let i=0;i<3;i++)for(let j=0;j<3;j++){x.beginPath();x.roundRect(-40+i*28,-82+j*28,22,20,5);P(i===2&&j===2?'#ff922b':'#fff',K,3)}break;
  case'tulis':x.save();x.rotate(.6);x.beginPath();x.roundRect(-18,-150,36,120,6);P('#ffd43b',K);x.beginPath();x.moveTo(-18,-30);x.lineTo(18,-30);x.lineTo(0,8);x.closePath();P('#ffe8cc',K);x.beginPath();x.moveTo(-6,-4);x.lineTo(6,-4);x.lineTo(0,8);x.closePath();P(K);x.beginPath();x.roundRect(-18,-160,36,18,5);P('#ff8787',K);x.restore();break;
  case'baca':x.beginPath();x.moveTo(0,-110);x.quadraticCurveTo(-50,-130,-100,-112);x.lineTo(-100,-10);x.quadraticCurveTo(-50,-28,0,-8);x.closePath();P('#fff',K);x.beginPath();x.moveTo(0,-110);x.quadraticCurveTo(50,-130,100,-112);x.lineTo(100,-10);x.quadraticCurveTo(50,-28,0,-8);x.closePath();P('#fff',K);x.strokeStyle='#91a7ff';x.lineWidth=4;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-82,-90+i*22);x.lineTo(-20,-84+i*22);x.stroke();x.beginPath();x.moveTo(20,-84+i*22);x.lineTo(82,-90+i*22);x.stroke()}break;
  case'teropong':x.save();x.rotate(-.5);x.beginPath();x.roundRect(-90,-110,150,44,12);P('#748ffc',K);x.beginPath();x.roundRect(52,-118,36,60,8);P('#4c6ef5',K);x.restore();x.beginPath();x.moveTo(-10,-60);x.lineTo(-40,0);x.moveTo(-10,-60);x.lineTo(20,0);x.strokeStyle=K;x.lineWidth=7;x.stroke();break;
  case'eksperimen':x.beginPath();x.moveTo(-18,-150);x.lineTo(-18,-100);x.lineTo(-62,-8);x.quadraticCurveTo(-66,4,-50,4);x.lineTo(50,4);x.quadraticCurveTo(66,4,62,-8);x.lineTo(18,-100);x.lineTo(18,-150);x.closePath();P('#e7f5ff',K);x.beginPath();x.moveTo(-40,-50);x.lineTo(40,-50);x.lineTo(60,-8);x.quadraticCurveTo(62,2,50,2);x.lineTo(-50,2);x.quadraticCurveTo(-62,2,-60,-8);x.closePath();P('#63e6be');[[-14,-26,8],[16,-36,6],[2,-14,5]].forEach(([a,b,r])=>{x.beginPath();x.arc(a,b,r,0,TAU);P('#fff')});break;
  case'lambai':x.beginPath();x.roundRect(-95,-150,190,110,30);x.moveTo(-30,-40);x.lineTo(-50,-2);x.lineTo(10,-40);P('#fff',K);x.fillStyle=K;x.font=`700 54px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText('Hai!',0,-95);break;
  default:{x.beginPath();for(let i=0;i<10;i++){const r=i%2?38:88,a=-Math.PI/2+i*Math.PI/5;x.lineTo(Math.cos(a)*r,-70+Math.sin(a)*r)}x.closePath();P('#ffd43b',K)}}}

/* ---------- suara tambahan: efek & musik latar (WebAudio, tanpa file) ---------- */
const AU={ac:null};
function auInit(){try{if(!AU.ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;const a=AU.ac=new A();AU.m=a.createGain();AU.m.connect(a.destination);AU.mus=a.createGain();AU.mus.gain.value=0;AU.mus.connect(AU.m);AU.fx=a.createGain();AU.fx.gain.value=.6;AU.fx.connect(AU.m);
   const n=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.nb=n;AU.next=0;AU.step=0}
  if(AU.ac.state==='suspended')AU.ac.resume()}catch(e){AU.ac=null}}
function auVol(){if(AU.ac&&S)AU.m.gain.setTargetAtTime(S.muted?0:1,AU.ac.currentTime,.05)}
function nz(t,dur,f0,f1,q,g0,type='bandpass',out){const a=AU.ac,s=a.createBufferSource(),f=a.createBiquadFilter(),gn=a.createGain();s.buffer=AU.nb;f.type=type;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q;
  gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(g0,t+Math.min(.02,dur/3));gn.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(gn);gn.connect(out||AU.fx);s.start(t,Math.random()*1.5);s.stop(t+dur+.05)}
function ton(t,f0,f1,dur,g0,type='sine',out){const a=AU.ac,o=a.createOscillator(),gn=a.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(g0,t+.012);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(gn);gn.connect(out||AU.fx);o.start(t);o.stop(t+dur+.05)}
const mf=m=>440*Math.pow(2,(m-69)/12);
function sfx(name,dur){if(AU.log)AU.log.push([name,dur||0]);if(!AU.ac||!S||S.muted)return;const t=AU.ac.currentTime+.01,r=Math.random;try{switch(name){
  case'chalk':{const n=Math.max(2,Math.round((dur||.8)/.11));for(let i=0;i<n;i++)nz(t+i*.11+r()*.03,.07+r()*.03,2200+r()*1800,3600,1.4,.09+r()*.05);break}
  case'pop':ton(t,320,900,.13,.32);ton(t,700,1500,.07,.1,'triangle');break;
  case'ding':ton(t,mf(84),mf(84),.7,.22);ton(t+.09,mf(91),mf(91),.8,.16);break;
  case'slide':ton(t,260,720,(dur||.45),.12,'triangle');break;
  case'cut':nz(t,.14,5000,2500,.7,.28,'highpass');ton(t,180,90,.08,.15);break;
  case'whoosh':nz(t,.5,300,2600,.9,.2);break;
  case'erase':nz(t,.35,700,1500,.6,.13);nz(t+.3,.35,900,1700,.6,.12);break;
  case'hmm':ton(t,mf(69),mf(69),.2,.16,'triangle');ton(t+.22,mf(65),mf(64),.35,.16,'triangle');break;
  case'sparkle':for(let i=0;i<6;i++)ton(t+i*.06,1600+r()*1800,1600+r()*1800,.18,.07,'sine');break;
  case'tada':[72,76,79,84].forEach((m,i)=>ton(t+i*.1,mf(m),mf(m),i===3?.9:.3,.18,'triangle'));ton(t+.3,mf(60),mf(60),.9,.12,'sine');break;
  case'hop':ton(t,330,760,.16,.16,'triangle');break;
  case'blip':ton(t,880,880,.05,.07,'square');ton(t+.06,1320,1320,.06,.06,'square');break;
  case'rumble':nz(t,dur||1.6,120,60,.8,.5,'lowpass');ton(t,55,40,dur||1.6,.18,'sawtooth');break;
  case'boom':nz(t,1.2,600,80,.7,.6,'lowpass');ton(t,90,35,.9,.3,'square');break;
  case'tick':{const n=Math.round((dur||2)/.5);for(let i=0;i<n;i++)ton(t+i*.5,i%2?1500:2000,i%2?1500:2000,.04,.12,'square');break}
  case'bubble':for(let i=0;i<4;i++)ton(t+i*.09+r()*.04,250+r()*200,900+r()*600,.12,.12);break;
  case'drip':ton(t,1400,420,.14,.22);break;
  case'heat':nz(t,(dur||1),900,700,.5,.06,'lowpass');for(let i=0;i<8;i++)nz(t+r()*(dur||1),.02,3000,3000,2,.12);break;
  case'cool':for(let i=0;i<5;i++)ton(t+i*.08,2400+i*300,2600+i*300,.35,.05,'sine');break;
  case'click':ton(t,1800,1800,.03,.12,'square');break}}catch(e){}}
const MOOD={ceria:{bpm:104,ch:[[60,64,67],[55,59,62],[57,60,64],[53,57,60]],rt:[48,43,45,41]},chip:{bpm:112,wave:'square',ch:[[57,60,64],[53,57,60],[55,59,62],[52,55,59]],rt:[45,41,43,40]},sains:{bpm:90,ch:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],rt:[45,41,48,43]}};
function musTick(){if(!AU.ac||!S||!S.play||S.V.music==='none')return;const a=AU.ac,M=MOOD[S.V.music]||MOOD.ceria,sp=60/M.bpm/2;if(AU.next<a.currentTime)AU.next=a.currentTime+.05;
  while(AU.next<a.currentTime+.3){const st=AU.step,bar=Math.floor(st/8)%4,ix=st%8,t=AU.next,ch=M.ch[bar];
   if(ix===0||ix===4)ton(t,mf(M.rt[bar]),mf(M.rt[bar]),sp*3.4,M.wave?.05:.16,M.wave?'triangle':'sine',AU.mus);
   if(ix===2||ix===6)ch.forEach(n=>ton(t,mf(n),mf(n),sp*1.2,M.wave?.009:.025,M.wave||'triangle',AU.mus));
   const h=hash(st*7.31+Math.floor(st/64)*3.17);if(h<.5&&ix!==7){const pool=[ch[0]+12,ch[1]+12,ch[2]+12,ch[0]+24];const n=pool[Math.floor(hash(st*1.73)*pool.length)];ton(t,mf(n),mf(n),sp*1.5,M.wave?.016:.05,M.wave||'triangle',AU.mus)}
   if(ix%2===1)nz(t,.04,7000,8000,1,.012,'highpass',AU.mus);
   AU.next+=sp;AU.step++}}
function musOn(on){if(!AU.ac)return;clearInterval(AU.iv);if(on){AU.iv=setInterval(musTick,90);musTick()}AU.mus.gain.setTargetAtTime(on?.8:0,AU.ac.currentTime,on?.6:.15)}

/* ---------- gambar kapur ---------- */
let g; // context lapisan kapur (koordinat logis W×H)
function stroke(col,w){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round'}
function poly(pts,p,col=C.w,w=9,dash){if(p<=0)return;let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}
  let r=L*clamp(p);stroke(col,w);g.setLineDash(dash||[]);g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length&&r>0;i++){const d=seg[i-1],t=Math.min(1,r/d);g.lineTo(lerp(pts[i-1][0],pts[i][0],t),lerp(pts[i-1][1],pts[i][1],t));r-=d}g.stroke();g.setLineDash([])}
function line(x1,y1,x2,y2,p,col,w,dash){poly([[x1,y1],[x2,y2]],p,col,w,dash)}
function circ(cx,cy,r,p,col=C.w,w=9,a0=-Math.PI/2){if(p<=0)return;stroke(col,w);g.beginPath();g.arc(cx,cy,r,a0,a0+TAU*clamp(p));g.stroke()}
function sector(cx,cy,r,a0,a1){g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,a0,a1);g.closePath()}
function hatch(path,bx,by,bw,bh,p,col,gap=17,w=7,dir=1){if(p<=0)return;g.save();path();g.clip();stroke(col,w);const n=Math.ceil((bw+bh)/gap),m=Math.ceil(n*clamp(p));g.beginPath();
  for(let i=0;i<m;i++){const o=i*gap+hash(i)*5;if(dir>0){g.moveTo(bx+o+hash(i+9)*4,by-4);g.lineTo(bx+o-bh-4,by+bh+4)}else{g.moveTo(bx+bw-o-hash(i+9)*4,by-4);g.lineTo(bx+bw-o+bh+4,by+bh+4)}}g.stroke();g.restore()}
function txt(s,x,y,size,col=C.w,p=1,align='center',wt=600){if(p<=0)return;const n=Math.ceil(s.length*clamp(p));g.font=`${wt} ${size}px ${FONT}`;g.fillStyle=col;g.textAlign=align;g.textBaseline='alphabetic';
  if(n>=s.length){g.fillText(s,x,y);return}const full=g.measureText(s).width,sx=align==='center'?x-full/2:align==='right'?x-full:x;g.textAlign='left';g.fillText(s.slice(0,n),sx,y)}
function frac(a,b,x,y,size,col=C.w,p=1){if(p<=0)return;g.font=`600 ${size}px ${FONT}`;const w=Math.max(g.measureText(String(a)).width,g.measureText(String(b)).width)+size*.32;
  txt(String(a),x,y-size*.14,size,col,clamp(p*3));line(x-w/2,y,x+w/2,y,clamp(p*3-1),col,Math.max(5,size*.07));txt(String(b),x,y+size*.86,size,col,clamp(p*3-2));return w}
function arrow(x1,y1,x2,y2,p,col=C.w,w=7,bend=0,dash){if(p<=0)return;const mx=(x1+x2)/2-(y2-y1)*bend,my=(y1+y2)/2+(x2-x1)*bend,pts=[];for(let i=0;i<=24;i++){const t=i/24;pts.push([(1-t)*(1-t)*x1+2*(1-t)*t*mx+t*t*x2,(1-t)*(1-t)*y1+2*(1-t)*t*my+t*t*y2])}
  poly(pts,p,col,w,dash);if(p>=.98){const a=Math.atan2(y2-my,x2-mx),h=w*3.4;poly([[x2-h*Math.cos(a-.5),y2-h*Math.sin(a-.5)],[x2,y2],[x2-h*Math.cos(a+.5),y2-h*Math.sin(a+.5)]],1,col,w)}}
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
VIDS.pecahan4={title:'Pecahan',sub:'Matematika · Kelas 4',uli:'hitung',music:'ceria',audio:'vid/pecahan4/',unit:{c:'k4',s:'mtk',t:'Pecahan'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Halo! Coba tebak, ya. Kamu boleh ambil satu potong [martabak].',uli:'lambai',min:2.2,fx:[['chalk',.1,1.2],['pop',1.3]]},
  {say:'Mau [setengah] martabak, atau [seperdelapan] martabak?',uli:'ide',min:2.4,fx:[['chalk','@1',.9],['pop','@3'],['chalk','@4',.9]]},
  {say:'Banyak yang pilih seperdelapan, karena [delapan] lebih besar dari [dua]. Benarkah begitu?',uli:'baca',min:3,fx:[['chalk','@5',.7],['chalk','@6',1.2],['chalk','@9',.7],['hmm','@10']]}],
  draw(k,t){const sh=ease(k(1,0,.7));
   if(sh<1){g.globalAlpha=1-sh;martabak(540,760,240,k(0,.1,1.2),2);txt('?',540,820,170,C.y,k(0,1.3,.3));g.globalAlpha=1}
   frac(1,2,290,720,190,C.y,k(1,'@1',.9));txt('atau',540,760,70,C.w,k(1,'@3',.4));frac(1,8,790,720,190,C.y,k(1,'@4',.9));
   ell(790,815,95,110,k(2,'@5',.7),C.p,8);ell(290,815,95,110,k(2,'@9',.7),C.b,8);
   txt('8 lebih besar dari 2...',540,1160,62,C.w,k(2,'@6',1.2));const q=k(2,'@10',.4);if(q>0){g.save();g.translate(540,1330);g.scale(pop(q)*(1+.06*Math.sin(t*6)),pop(q)*(1+.06*Math.sin(t*6)));txt('jadi 1/8 lebih besar?',0,0,58,C.p);g.restore()}}},
 {label:'Ayo buktikan',beats:[
  {say:'Kita buktikan! Ini dua martabak yang [sama besar].',uli:'tulis',min:2.6,fx:[['chalk',0,1],['chalk',.6,1]]},
  {say:'Martabak kiri dibagi [dua] sama besar. Kita ambil [satu] potong.',uli:'hitung',min:3,fx:[['cut','@2'],['chalk','@7',1]]},
  {say:'Martabak kanan dibagi [delapan] sama besar. Kita juga ambil [satu] potong.',uli:'hitung',min:3.4,fx:[['cut','@2'],['cut','@2+.3'],['cut','@2+.6'],['cut','@2+.9'],['chalk','@8',.7]]},
  {say:'Sekarang, kita bandingkan potongannya!',uli:'ide',min:2,fx:[['slide',.2,1],['pop',1.5]]},
  {say:'Wah! [Setengah] jauh lebih besar. Makin banyak dibagi, potongannya makin [kecil].',uli:'sorak',min:2.6,fx:[['ding',0],['sparkle',.3]]}],
  draw(k,t){const L=[290,700],R=[790,700],r=190,mv=easeIO(k(3,.2,1.3)),dy=470*mv;
   martabak(L[0],L[1],r,k(0,0,1),2);martabak(R[0],R[1],r,k(0,.6,1),5);
   cuts(L[0],L[1],r,2,k(1,'@2',.7));frac(1,2,L[0],330,100,C.y,k(1,'@7',.8));
   cuts(R[0],R[1],r,8,k(2,'@2',1.2));frac(1,8,R[0],330,100,C.y,k(2,'@8',.8));
   if(mv>0){g.globalAlpha=.5;stroke(C.w,5);g.setLineDash([14,14]);sector(L[0],L[1],r,Math.PI/2,Math.PI*1.5);g.stroke();sector(R[0],R[1],r,-Math.PI/2,-Math.PI/4);g.stroke();g.setLineDash([]);g.globalAlpha=1}
   piece(L[0],L[1]+dy,r,Math.PI/2,Math.PI*1.5,k(1,'@7',1));piece(R[0],R[1]+dy,r,-Math.PI/2,-Math.PI/4,k(2,'@8',.7));
   const gt=k(3,1.5,.5);if(gt>0){g.save();g.translate(560,1180);g.scale(pop(gt),pop(gt));txt('>',0,50,170,C.y);g.restore()}
   stars(L[0]-95,L[1]+dy,150,k(4,.3,.6),t)}},
 {label:'Nama-nama angkanya',beats:[
  {say:'Angka bawah namanya [penyebut]. Artinya, dibagi menjadi berapa bagian.',uli:'baca',min:3,fx:[['chalk',0,.8],['pop','@3'],['chalk','@5',.8]]},
  {say:'Angka atas namanya [pembilang]. Artinya, berapa bagian yang kita ambil.',uli:'baca',min:3,fx:[['pop','@3'],['chalk','@5',.8]]},
  {say:'Catat, ya! Kalau pembilangnya sama, [penyebut makin besar], potongannya [makin kecil].',uli:'tulis',min:3.2,fx:[['whoosh',.4],['pop',1.4]]}],
  draw(k,t,S){const fx=420;frac(1,8,fx,800,250,C.w,k(0,0,.8));
   ell(fx,930,95,120,k(0,'@3',.6),C.b,8);arrow(640,1110,fx+115,960,k(0,'@3+.3',.6),C.b,7,-.2);txt('penyebut',800,1140,64,C.b,k(0,'@3+.6',.6));
   txt('dibagi 8 bagian',800,1215,44,C.w,k(0,'@5',.8));
   ell(fx,680,95,120,k(1,'@3',.6),C.g,8);arrow(640,540,fx+115,650,k(1,'@3+.3',.6),C.g,7,.2);txt('pembilang',800,530,64,C.g,k(1,'@3+.6',.6));
   txt('diambil 1 bagian',800,600,44,C.w,k(1,'@5',.8))}},
 {label:'Pecahan senilai',beats:[
  {say:'Sekarang, lihat tiga cokelat batang yang [sama panjang].',uli:'ide',min:2.4,fx:[['chalk','@3',1.5]]},
  {say:'Yang pertama dibagi dua, diambil satu. Ini [satu per dua].',uli:'hitung',min:2.6,fx:[['chalk','@4',.9],['pop','@6']]},
  {say:'Yang kedua dibagi empat, diambil dua. Ini [dua per empat].',uli:'hitung',min:2.6,fx:[['chalk','@4',.9],['pop','@6']]},
  {say:'Yang ketiga dibagi delapan, diambil empat. Ini [empat per delapan].',uli:'hitung',min:2.8,fx:[['chalk','@4',.9],['pop','@6']]},
  {say:'Lihat! Bagian yang diwarnai [sama panjang]. Jadi ketiganya [senilai].',uli:'sorak',min:3,fx:[['chalk','@1',.7],['ding','@6'],['sparkle','@6+.3']]},
  {say:'Rahasianya: kalikan angka atas dan bawah dengan angka yang [sama].',uli:'ide',min:3.4,fx:[['hop',.2],['hop',.5],['hop',1.4],['hop',1.7]]}],
  draw(k,t){const x=230,w=560,h=90,Y=[690,860,1030];
   [[2,1],[4,2],[8,4]].forEach(([n,m],i)=>{bar(x,Y[i],w,h,n,m,k(0,'@3+'+(i*.3),.9),k(i+1,'@4',.9));frac(m,n,125,Y[i]+42,70,C.y,k(i+1,'@6',.7))});
   line(x+w/2,650,x+w/2,1150,k(4,'@1',.7),C.w,6,[18,16]);
   const ry=1330;[[1,2,170],[2,4,400],[4,8,630]].forEach(([a,b,cx],i)=>{frac(a,b,cx,ry,88,C.w,k(4,'@6+'+(i*.35),.5));if(i)txt('=',cx-115,ry+35,80,C.w,k(4,'@6+'+(.2+i*.35),.3))});
   [[170,400],[400,630]].forEach(([a,b],i)=>{arrow(a+15,ry-110,b-15,ry-110,k(5,.2+i*1.2,.6),C.p,6,.35);txt('×2',(a+b)/2,ry-160,46,C.p,k(5,.6+i*1.2,.3));
    arrow(a+15,ry+130,b-15,ry+130,k(5,.5+i*1.2,.6),C.p,6,-.35);txt('×2',(a+b)/2,ry+210,46,C.p,k(5,.9+i*1.2,.3))})}},
 {label:'Ringkasan',beats:[
  {say:'Ingat dua hal ini, ya.',uli:'tulis',min:1.4,fx:[['pop',0]]},
  {say:'Satu. Kalau pembilangnya sama, makin besar penyebutnya, makin [kecil] potongannya.',uli:'baca',min:3,fx:[['chalk',.1,1.5],['chalk',2,1.2]]},
  {say:'Dua. Pecahan [senilai] didapat dengan mengalikan atas dan bawah dengan angka yang sama.',uli:'baca',min:3,fx:[['chalk',.2,1.2],['chalk',1.2,1.4]]}],
  draw(k,t){txt('Ingat!',540,330,96,C.y,k(0,0,.5));
   txt('1',110,520,72,C.o,k(1,0,.2));martabak(280,500,95,k(1,.1,.6),3);cuts(280,500,95,2,k(1,.5,.3));piece(280,500,95,Math.PI/2,Math.PI*1.5,k(1,.7,.4));
   txt('>',440,535,100,C.y,k(1,1,.2));martabak(600,500,95,k(1,1.1,.6),6);cuts(600,500,95,8,k(1,1.5,.5));piece(600,500,95,-Math.PI/2,-Math.PI/4,k(1,1.9,.3));
   txt('Pembilang sama:',110,700,52,C.w,k(1,2,.6),'left');txt('penyebut besar → potongan kecil',110,770,52,C.w,k(1,2.4,.8),'left');
   txt('2',110,980,72,C.o,k(2,0,.2));[[1,2,250],[2,4,430],[4,8,610]].forEach(([a,b,cx],i)=>{frac(a,b,cx,950,80,C.y,k(2,.2+i*.3,.4));if(i)txt('=',cx-90,980,70,C.w,k(2,.3+i*.3,.2))});
   txt('Senilai: atas & bawah',110,1160,52,C.w,k(2,1.2,.6),'left');txt('dikali angka yang sama',110,1230,52,C.w,k(2,1.6,.8),'left')}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Mana yang lebih besar: [sepertiga], atau [seperlima]?',uli:'ide',min:3,fx:[['pop',0],['chalk','@5',.8],['chalk','@7',.8],['hmm','@7+.5']]},
  {say:'Pikirkan dulu. Lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.6,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,400);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   frac(1,3,290,760,200,C.y,k(0,'@5',.8));frac(1,5,790,760,200,C.y,k(0,'@7',.8));const q=k(0,'@7+.5',.4);
   if(q>0){const sc=pop(q)*(1+.08*Math.sin(t*5));g.save();g.translate(540,840);g.scale(sc,sc);circ(0,-55,95,1,C.p,8);txt('?',0,0,130,C.p);g.restore()}
   txt('Jawab di soal berikutnya!',540,1180,62,C.w,k(1,.6,1));stars(540,340,250,k(1,.2,.5),t)}}]};


/* ---------- alat gambar tambahan ---------- */
function dot(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function popAt(p,x,y,fn){if(p<=0)return;const s=pop(p),fl=S&&(S.th==='vector'||S.th==='cinema'||S.th==='krayon'||S.th==='iso'||S.th==='kertas')?Math.sin(S.clock*1.7+x*.013+y*.007)*4*ease(clamp(p)):0;g.save();g.translate(x,y+fl);if(S&&S.th==='kertas')g.rotate(Math.sin(S.clock*1.3+x*.01)*.018+(1-ease(clamp(p)))*.25);g.scale(s,s);fn();g.restore()}
/* ---------- kehalusan sinematik: bayangan lembut, latar kabur, kabur gerak ---------- */
function softShadow(x,y,rx,ry=rx*.28,a=.28){/* bayangan lembut di bawah benda (gradasi, tanpa tepi keras) */
 if(S&&S.th==='pixel'){for(let yy=-ry;yy<ry;yy+=Q)for(let xx=-rx;xx<rx;xx+=Q){const d=(xx/rx)**2+(yy/ry)**2;if(d<1&&h2((x+xx)/Q|0,(y+yy)/Q|0)<(1-d)*a*2.2)pr(x+xx,y+yy,Q,Q,'rgba(0,0,0,.45)')}return}
 g.save();g.translate(x,y);g.scale(1,ry/rx);const gr=g.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,`rgba(0,0,0,${a})`);gr.addColorStop(.5,`rgba(0,0,0,${(a*.45).toFixed(3)})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,rx,0,TAU);g.fill();g.restore()}
const BLURC={};
function blurBg(key,amt,fn){/* latar kabur (seperti fokus kamera ke depan): digambar kecil lalu diperbesar halus. key=null bila latar bergerak */
 let c=key&&BLURC[key];if(!c){const sc=1/amt;c=document.createElement('canvas');c.width=Math.ceil(1080*sc);c.height=Math.ceil(1920*sc);const x2=c.getContext('2d');x2.scale(sc,sc);const og=g;g=x2;try{fn()}finally{g=og}if(key)BLURC[key]=c}
 g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,0,0,1080,1920);g.restore()}
function mblur(vx,vy,fn,n=5){/* kabur gerak: jejak samar di belakang benda yang bergerak cepat (vx,vy = pergeseran ±1/15 detik, px) */
 const sp=Math.hypot(vx,vy);if(sp<6){fn();return}const m=Math.min(n,1+Math.round(sp/14));for(let i=m;i>=1;i--){g.save();g.globalAlpha*=.42*(1-i/(m+1));g.translate(-vx*i/m,-vy*i/m);fn();g.restore()}fn()}
function mblurAt(pos,t,fn){/* pos(t)→[x,y]; menggambar fn(x,y) dengan kabur gerak otomatis sesuai kecepatan */const[x1,y1]=pos(t),[x0,y0]=pos(t-1/15);g.save();g.translate(x1,y1);mblur(x1-x0,y1-y0,()=>fn(0,0));g.restore()}
function reveal(p,x,y,w,h,fn){if(p<=0)return;g.save();g.beginPath();g.rect(x-20,y-20,(w+40)*clamp(p),h+40);g.clip();fn();g.restore()}
function rbox(x,y,w,h,r,p,col=C.w,lw=8){if(p<=0)return;reveal(p,x,y,w,h,()=>{stroke(col,lw);rr(g,x,y,w,h,r);g.stroke()})}
function marble(x,y,r,col,p){popAt(p,x,y,()=>{g.globalAlpha=.32;dot(0,0,r-3,col);g.globalAlpha=1;circ(0,0,r,1,col,6);dot(-r*.35,-r*.35,r*.18,'rgba(255,255,255,.85)')})}
function face(x,y,r,p,col=C.w){/* piring (pengganti wajah anak) */if(p<=0)return;circ(x,y,r,p,col,7);if(p<1)return;circ(x,y,r*.62,1,C.dim,5)}
function cross(x,y,s,p,col=C.p){line(x-s,y-s,x+s,y+s,clamp(p*2),col,12);line(x+s,y-s,x-s,y+s,clamp(p*2-1),col,12)}
function check(x,y,s,p,col=C.g){poly([[x-s,y],[x-s*.3,y+s*.7],[x+s,y-s*.6]],p,col,12)}
function qmark(x,y,size,p,t,col=C.p){popAt(p,x,y,()=>{const s=1+.06*Math.sin(t*5);g.scale(s,s);txt('?',0,size*.35,size,col)})}
function fcirc(x,y,r,fill,sc,lw=6){g.beginPath();g.arc(x,y,r,0,TAU);if(fill){g.fillStyle=fill;g.fill()}if(sc){stroke(sc,lw);g.stroke()}}
function frect(x,y,w,h,r,fill,sc,lw=6){rr(g,x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(sc){stroke(sc,lw);g.stroke()}}
function ball(x,y,r,col){fcirc(x,y,r,col,'rgba(20,40,80,.35)',3);dot(x-r*.35,y-r*.35,r*.25,'rgba(255,255,255,.7)')}
const tri=u=>{u=((u%2)+2)%2;return u<1?u:2-u};
function parts(kind,x,y,w,h,t,p,col='#4dabf7',r=15){if(p<=0)return;g.save();g.beginPath();g.rect(x+4,y+4,w-8,h-8);g.clip();g.globalAlpha=clamp(p*2);
  if(kind==='padat'){const n=5,s=r*2.25,ox=x+w/2-s*2,oy=y+h/2-s*2;for(let i=0;i<n;i++)for(let j=0;j<n;j++)ball(ox+i*s+Math.sin(t*23+i*3+j*7)*2.4,oy+j*s+Math.cos(t*19+i*5+j)*2.4,r,col)}
  if(kind==='cair'){const s=r*2.5;for(let i=0;i<15;i++){const c=i%5,row=Math.floor(i/5);const bx=x+w/2-s*2+c*s+Math.sin(t*1.3+i*1.7)*s*.3,by=y+h-r-8-row*s*.85+Math.cos(t*1.9+i*2.3)*4;ball(bx,by,r,col)}}
  if(kind==='gas'){for(let i=0;i<8;i++){const bx=x+r+6+tri(t*(.25+hash(i)*.2)+hash(i+3)*2)*(w-2*r-12),by=y+r+6+tri(t*(.2+hash(i+7)*.25)+hash(i+11)*2)*(h-2*r-12);ball(bx,by,r,col)}}
  g.restore()}
function glass(x,y0,y1,p,fill){if(p<=0)return;const tw=190,bw=155,path=()=>{g.beginPath();g.moveTo(x-tw,y0);g.lineTo(x-bw,y1);g.lineTo(x+bw,y1);g.lineTo(x+tw,y0)};if(fill){path();g.fillStyle='rgba(208,235,255,.45)';g.fill()}
  g.save();g.beginPath();g.rect(x-tw-20,y0-20,(tw*2+40),(y1-y0+40)*clamp(p));g.clip();path();stroke(C.w,7);g.stroke();g.restore()}
function glassWater(x,y0,y1,lvl,col='rgba(77,171,247,.55)'){const tw=190,bw=155,yl=lerp(y1,y0,lvl),wl=lerp(bw,tw,lvl);g.beginPath();g.moveTo(x-wl+4,yl);g.lineTo(x-bw+4,y1-4);g.lineTo(x+bw-4,y1-4);g.lineTo(x+wl-4,yl);g.closePath();g.fillStyle=col;g.fill()}
function ice(x,y,s,p){popAt(p,x,y,()=>{frect(-s/2,-s/2,s,s,s*.18,'#e7f5ff','#74c0fc',5);dot(-s*.22,-s*.22,s*.09,'#fff')})}
function drop(x,y,r,p,col='#4dabf7'){popAt(p,x,y,()=>{g.beginPath();g.moveTo(0,-r*1.8);g.quadraticCurveTo(r*1.1,-r*.2,0,r);g.quadraticCurveTo(-r*1.1,-r*.2,0,-r*1.8);g.fillStyle=col;g.fill()})}
function chip(x,y,s,col,p,size=38){popAt(p,x,y,()=>{g.font=`700 ${size}px ${FONT}`;if(s.length<=2){fcirc(0,0,size*.78,col,null);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='alphabetic';g.fillText(s,0,size*.34);return}const w=g.measureText(s).width+36;frect(-w/2,-size*.85,w,size*1.4,size*.7,col,null);g.fillStyle='#fff';g.textAlign='center';g.fillText(s,0,size*.28)})}

/* ===== Pecahan · Kelas 2 (papan tulis) ===== */
VIDS.pecahan2={title:'Setengah dan Seperempat',sub:'Matematika · Kelas 2',uli:'hitung',music:'ceria',audio:'vid/pecahan2/',unit:{c:'k2',s:'mtk',t:'Pecahan'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Halo! Ada satu roti, dan dua anak yang [lapar].',uli:'lambai',min:2.4,fx:[['chalk',0,1.4],['pop','@3'],['pop','@5']]},
  {say:'Rotinya dipotong begini. Adil, nggak?',uli:'ide',min:2.4,fx:[['cut','@1'],['slide','@1+.6',.5],['hmm','@3+.3']]},
  {say:'Nggak adil! Satu potongnya [besar], satunya [kecil].',uli:'baca',min:2.6,fx:[['erase',0],['chalk','@4',.6],['chalk','@6',.6]]}],
  draw(k,t){const X=240,Y=500,Wd=600,Hd=240,sep=ease(k(1,'@1+.6',.6)),cutp=k(1,'@1',.5);
   if(sep<=0){rbox(X,Y,Wd,Hd,60,k(0,0,1.3));for(let i=0;i<4;i++)line(X+120+i*110,Y+50,X+170+i*110,Y+90,k(0,1.2+i*.1,.2),C.dim,6);line(X+210,Y-30,X+210,Y+Hd+30,cutp,C.p,7,[14,12])}
   else{const L=[X-50*sep,210],Rr=[X+210+50*sep,390];[L,Rr].forEach(([x,w],i)=>{hatch(()=>{rr(g,x,Y,w,Hd,i?40:40)},x,Y,w,Hd,1,C.o,20,6);stroke(C.w,8);rr(g,x,Y,w,Hd,40);g.stroke()})}
   face(200,1000,70,k(0,'@3',.5));face(880,1000,70,k(0,'@5',.5));txt('Ani',200,1120,44,C.w,k(0,'@3',.5));txt('Beni',880,1120,44,C.w,k(0,'@5',.5));
   qmark(540,420,120,k(1,'@3',.4),t);
   cross(540,420,60,k(2,0,.5));txt('kecil',X+105-50,880,56,C.y,k(2,'@6',.5));txt('besar',X+405+50,880,56,C.y,k(2,'@4',.5))}},
 {label:'Setengah',beats:[
  {say:'Supaya adil, rotinya dibagi dua [sama besar].',uli:'ide',min:2.6,fx:[['chalk',0,1],['cut','@3'],['slide','@5',.5],['ding','@6+.2']]},
  {say:'Satu bagiannya disebut [setengah]. Ditulis satu per dua.',uli:'tulis',min:3,fx:[['chalk','@0',.8],['pop','@3'],['chalk','@5',1]]},
  {say:'Ingat, setengah artinya dua bagian yang [sama besar].',uli:'sorak',min:2.6,fx:[['sparkle','@5']]}],
  draw(k,t){const X=240,Y=440,Wd=600,Hd=240,sep=ease(k(0,'@5',.6));
   if(sep<=0){rbox(X,Y,Wd,Hd,60,k(0,0,1));line(X+300,Y-30,X+300,Y+Hd+30,k(0,'@3',.5),C.p,7,[14,12])}
   else[[X-40*sep,0],[X+300+40*sep,1]].forEach(([x,i])=>{if(i===0||true){hatch(()=>{rr(g,x,Y,300,Hd,40)},x,Y,300,Hd,i===0?k(1,'@0',.8):k(2,'@5',.6),C.o,20,6)}stroke(C.w,8);rr(g,x,Y,300,Hd,40);g.stroke()});
   check(700,800,40,k(0,'@6+.2',.4));
   txt('setengah',X+110,800,60,C.y,k(1,'@3',.5));frac(1,2,540,980,150,C.y,k(1,'@5',.9));
   txt('2 bagian sama besar',540,1220,60,C.w,k(2,'@3',.9));stars(540,560,330,k(2,'@5',.5),t)}},
 {label:'Seperempat',beats:[
  {say:'Sekarang ada empat anak. Kuenya harus dibagi empat.',uli:'ide',min:3,fx:[['pop','@3'],['pop','@3+.25'],['pop','@3+.5'],['pop','@3+.75'],['chalk','@5',1.2]]},
  {say:'Bagi dua dulu, lalu bagi dua [lagi].',uli:'hitung',min:2.6,fx:[['cut','@0'],['cut','@4']]},
  {say:'Tiap anak dapat satu bagian. Namanya [seperempat].',uli:'sorak',min:2.8,fx:[['slide',0,.5],['chalk','@3',.6],['pop','@5'],['ding','@5+.3']]}],
  draw(k,t){const cx=470,cy=640,r=230,ex=ease(k(2,0,.6));
   [0,1,2,3].forEach(i=>{face(190+i*200,1180,62,k(0,'@3+'+(i*.25),.4));txt(['Ani','Beni','Cici','Dodi'][i],190+i*200,1290,42,C.w,k(0,'@3+'+(i*.25),.4))});
   if(ex<=0){martabak(cx,cy,r,k(0,'@5',1.2),4);line(cx,cy-r-20,cx,cy+r+20,k(1,'@0',.5),C.p,7,[14,12]);line(cx-r-20,cy,cx+r+20,cy,k(1,'@4',.5),C.p,7,[14,12])}
   else for(let i=0;i<4;i++){const a0=-Math.PI/2+i*Math.PI/2,mid=a0+Math.PI/4,ox=Math.cos(mid)*28*ex,oy=Math.sin(mid)*28*ex;if(i===1)hatch(()=>sector(cx+ox,cy+oy,r,a0,a0+Math.PI/2),cx+ox-r,cy+oy-r,2*r,2*r,k(2,'@3',.6),C.o);stroke(C.w,8);sector(cx+ox,cy+oy,r,a0,a0+Math.PI/2);g.stroke()}
   frac(1,4,880,560,120,C.y,k(2,'@5',.8));txt('seperempat',880,790,46,C.y,k(2,'@5+.4',.5))}},
 {label:'Setengah kumpulan',beats:[
  {say:'Bagaimana kalau bendanya banyak? Ini delapan kelereng.',uli:'ide',min:3,fx:[0,1,2,3,4,5,6,7].map(i=>['pop','@4+'+(i*.14)])},
  {say:'Kita bagi ke [dua] kotak sama banyak.',uli:'hitung',min:3.4,fx:[['chalk','@3',.9],['slide','@4',1.3]]},
  {say:'Satu kotak berisi empat. Jadi, setengah dari delapan adalah [empat].',uli:'sorak',min:3.4,fx:[['click','@2'],['click','@2+.3'],['click','@2+.6'],['click','@2+.9'],['ding','@8']]}],
  draw(k,t){const cols=[C.b,C.p,C.y,C.g];const bx=[140,580];
   rbox(140,860,360,300,30,k(1,'@3',.6));rbox(580,860,360,300,30,k(1,'@3+.2',.6));
   for(let i=0;i<8;i++){const sx=165+i*107,sy=600,bi=i%2,j=Math.floor(i/2),tx=bx[bi]+90+(j%2)*180,ty=940+Math.floor(j/2)*140,m=easeIO(k(1,'@4+'+(i*.12),.7));marble(lerp(sx,tx,m),lerp(sy,ty,m),36,cols[i%4],k(0,'@4+'+(i*.14),.4))}
   for(let j=0;j<4;j++)txt(String(j+1),bx[0]+90+(j%2)*180,940+Math.floor(j/2)*140-50,40,C.w,k(2,'@2+'+(j*.3),.2));
   ell(320,1010,200,175,k(2,'@3',.7),C.y,7);
   const q=k(2,'@8',.5);if(q>0){frac(1,2,250,1300,70,C.y,q);txt('dari 8 = 4',500,1325,70,C.y,q)}}},
 {label:'Ringkasan',beats:[
  {say:'Setengah artinya dibagi [dua] sama besar.',uli:'baca',min:2.4,fx:[['chalk',0,1.2],['pop','@4']]},
  {say:'Seperempat artinya dibagi [empat] sama besar.',uli:'baca',min:2.4,fx:[['chalk',0,1.2],['pop','@4']]}],
  draw(k,t){txt('Ingat!',540,300,96,C.y,k(0,0,.5));
   rbox(110,440,300,170,40,k(0,0,.8));line(260,420,260,630,k(0,.6,.3),C.p,6,[12,10]);hatch(()=>{rr(g,110,440,150,170,40)},110,440,150,170,k(0,.8,.5),C.o,18,6);frac(1,2,560,520,100,C.y,k(0,'@4',.6));txt('= 2 bagian',700,560,52,C.w,k(0,'@4+.4',.6),'left');
   martabak(260,900,120,k(1,0,.8),2);line(260,770,260,1030,k(1,.6,.3),C.p,6,[12,10]);line(130,900,390,900,k(1,.8,.3),C.p,6,[12,10]);hatch(()=>sector(260,900,120,-Math.PI/2,0),140,780,240,240,k(1,1,.5),C.o);frac(1,4,560,880,100,C.y,k(1,'@4',.6));txt('= 4 bagian',700,920,52,C.w,k(1,'@4+.4',.6),'left')}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Berapa setengah dari [enam] kelereng?',uli:'ide',min:3,fx:[['pop',0],...[0,1,2,3,4,5].map(i=>['pop','@4+'+(i*.12)]),['hmm','@5+.3']]},
  {say:'Hitung dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.6,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,380);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   const cols=[C.b,C.p,C.y,C.g];for(let i=0;i<6;i++)marble(230+i*125,700,42,cols[i%4],k(0,'@4+'+(i*.12),.4));
   frac(1,2,330,960,90,C.y,k(0,'@4',.5));txt('dari 6 =',600,990,76,C.w,k(0,'@4',.5));qmark(850,960,140,k(0,'@5+.3',.4),t);
   txt('Jawab di soal berikutnya!',540,1220,62,C.w,k(1,.6,1));stars(540,340,250,k(1,.2,.5),t)}}]};

/* ===== KPK dan FPB · Kelas 5 (papan tulis) ===== */
const NLX=n=>100+n*73;
VIDS.kpk5={title:'KPK dan FPB',sub:'Matematika · Kelas 5',uli:'hitung',music:'ceria',audio:'vid/kpk5/',unit:{c:'k5',s:'mtk',t:'KPK dan FPB'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Andi berenang setiap [dua] hari. Budi setiap [tiga] hari.',uli:'lambai',min:3,fx:[['chalk',0,1.2],['chalk','@5',1.2]]},
  {say:'Hari ini mereka berenang bersama. Kapan mereka [bertemu lagi]?',uli:'ide',min:3,fx:[['chalk',0,1.4],['pop','@1'],['hmm','@7']]}],
  draw(k,t){txt('Andi: tiap 2 hari',110,440,64,C.b,k(0,0,1),'left');txt('Budi: tiap 3 hari',110,560,64,C.p,k(0,'@5',1),'left');
   for(let d=0;d<=12;d++){const x=80+d*72;rbox(x,720,62,62,12,k(1,d*.07,.25),C.w,5);txt(String(d),x+31,768,36,C.w,k(1,d*.07+.1,.2))}
   txt('hari ini',111,700,40,C.y,k(1,'@1',.4));popAt(k(1,'@1',.4),111,860,()=>{txt('★',0,20,70,C.y)});
   qmark(540,1080,170,k(1,'@7',.4),t)}},
 {label:'Lompat kelipatan',beats:[
  {say:'Kita lompat! Andi melompat dua-dua: dua, empat, enam, delapan, sepuluh, dua belas.',uli:'hitung',min:4,fx:[['chalk',0,1],...[5,6,7,8,9,10].map(i=>['hop','@'+i+'-.25'])]},
  {say:'Budi melompat tiga-tiga: tiga, enam, sembilan, dua belas.',uli:'hitung',min:3.4,fx:[3,4,5,6].map(i=>['hop','@'+i+'-.25'])},
  {say:'Lihat! Mereka sama-sama mendarat di [enam].',uli:'ide',min:2.6,fx:[['ding','@6'],['sparkle','@6+.2']]},
  {say:'Enam adalah kelipatan sama yang [paling kecil]. Itulah [KPK].',uli:'sorak',min:3,fx:[['chalk','@0',1.2],['whoosh','@7']]}],
  draw(k,t){const y=780;line(NLX(0)-30,y,NLX(12)+30,y,k(0,0,.8),C.w,7);for(let n=0;n<=12;n++){line(NLX(n),y-14,NLX(n),y+14,k(0,.3+n*.03,.2),C.w,5);txt(String(n),NLX(n),y+70,40,C.w,k(0,.4+n*.03,.2))}
   txt('Andi',110,480,52,C.b,k(0,'@2',.4),'left');txt('Budi',110,400,52,C.p,k(1,'@0',.4),'left');
   [5,6,7,8,9,10].forEach((w,i)=>{arrow(NLX(2*i)+4,y-8,NLX(2*i+2)-4,y-8,k(0,'@'+w+'-.35',.4),C.b,6,-.7);if(k(0,'@'+w+'-.0',.1)>0)dot(NLX(2*i+2),y,13,C.b)});
   [3,4,5,6].forEach((w,i)=>{arrow(NLX(3*i)+4,y-8,NLX(3*i+3)-4,y-8,k(1,'@'+w+'-.35',.4),C.p,6,-.9);if(k(1,'@'+w,.1)>0)circ(NLX(3*i+3),y,24,1,C.p,6)});
   ell(NLX(6),y+40,62,80,k(2,'@6',.6),C.y,8);ell(NLX(12),y+40,62,80,k(2,'@6+.4',.6),C.dim,6);
   txt('KPK dari 2 dan 3 = 6',540,1130,76,C.y,k(3,'@7',1))}},
 {label:'FPB',beats:[
  {say:'Sekarang FPB. Ada dua belas apel dan delapan jeruk.',uli:'ide',min:3.2,fx:[...Array.from({length:12},(_,i)=>['pop','@3+'+(i*.06)]),...Array.from({length:8},(_,i)=>['pop','@7+'+(i*.07)])]},
  {say:'Mau dibagi ke beberapa keranjang, isinya harus [sama] persis.',uli:'baca',min:3,fx:[['chalk','@5',1]]},
  {say:'Paling banyak berapa keranjang? Coba [empat] keranjang!',uli:'hitung',min:3.6,fx:[['chalk','@5',1],['slide','@6+.3',1.2]]},
  {say:'Pas! Empat adalah faktor sama yang [paling besar]. Itulah [FPB].',uli:'sorak',min:3,fx:[['ding',0],['chalk','@1',1.2],['whoosh','@8']]}],
  draw(k,t){const BX=[70,320,570,820],mv=i=>easeIO(k(2,'@6+'+(.3+i*.05),.7));
   for(let b=0;b<4;b++){rbox(BX[b],1000,210,230,30,k(2,'@5+'+(b*.15),.4));}
   for(let i=0;i<12;i++){const sx=200+(i%6)*112,sy=470+Math.floor(i/6)*95,b=i%4,s=Math.floor(i/4),tx=BX[b]+40+s*65,ty=1070,m=mv(i);marble(lerp(sx,tx,m),lerp(sy,ty,m),lerp(36,26,m),C.p,k(0,'@3+'+(i*.06),.4))}
   for(let i=0;i<8;i++){const sx=160+i*105,sy=680,b=i%4,s=Math.floor(i/4),tx=BX[b]+72+s*65,ty=1160,m=mv(12+i);marble(lerp(sx,tx,m),lerp(sy,ty,m),lerp(36,26,m),C.o,k(0,'@7+'+(i*.07),.4))}
   g.globalAlpha=1-k(2,0,.3);txt('isi tiap keranjang harus sama',540,880,54,C.w,k(1,'@5',.9));g.globalAlpha=1;
   txt('FPB dari 12 dan 8 = 4',540,880,76,C.y,k(3,'@1',1));check(540,1300,40,k(3,0,.4))}},
 {label:'Pohon faktor',beats:[
  {say:'Cara cepatnya pakai [pohon faktor]. Dua belas dipecah jadi dua kali enam.',uli:'tulis',min:3.6,fx:[['chalk','@0',.6],['chalk','@7',.8],['pop','@9'],['pop','@11']]},
  {say:'Enam dipecah lagi jadi dua kali tiga. Yang dilingkari adalah bilangan [prima].',uli:'tulis',min:3.6,fx:[['chalk','@1',.8],['pop','@4'],['pop','@6'],['chalk','@8',1.2]]},
  {say:'Jadi, dua belas sama dengan dua kali dua kali tiga.',uli:'sorak',min:3,fx:[['chalk','@1',1.5],['ding','@8']]}],
  draw(k,t){txt('12',540,500,110,C.w,k(0,'@3',.4));line(500,520,380,640,k(0,'@7',.4),C.w,7);line(580,520,700,640,k(0,'@7+.2',.4),C.w,7);
   txt('2',360,740,96,C.w,k(0,'@9',.3));txt('6',720,740,96,C.w,k(0,'@11',.3));
   line(690,760,590,870,k(1,'@1',.4),C.w,7);line(750,760,850,870,k(1,'@1+.2',.4),C.w,7);txt('2',570,970,96,C.w,k(1,'@4',.3));txt('3',870,970,96,C.w,k(1,'@6',.3));
   [[360,705],[570,935],[870,935]].forEach(([x,y],i)=>circ(x,y,64,k(1,'@8+'+(i*.3),.5),C.y,7));txt('prima',220,960,50,C.y,k(1,'@11',.5));
   txt('12 = 2 × 2 × 3',540,1200,96,C.y,k(2,'@1',1.4))}},
 {label:'Ringkasan',beats:[
  {say:'[KPK] dipakai untuk mencari kapan bertemu lagi. Ambil kelipatan sama yang terkecil.',uli:'baca',min:3.6,fx:[['pop',0],['chalk',.5,2]]},
  {say:'[FPB] dipakai untuk membagi sama banyak. Ambil faktor sama yang terbesar.',uli:'baca',min:3.6,fx:[['pop',0],['chalk',.5,2]]}],
  draw(k,t){txt('Ingat!',540,300,96,C.y,k(0,0,.5));
   chip(220,480,'KPK',C.b,k(0,0,.4),60);txt('kapan bertemu lagi?',110,620,52,C.w,k(0,.4,.8),'left');txt('kelipatan sama terkecil',110,690,52,C.w,k(0,'@7',.9),'left');
   chip(220,880,'FPB',C.p,k(1,0,.4),60);txt('membagi sama banyak',110,1020,52,C.w,k(1,.4,.8),'left');txt('faktor sama terbesar',110,1090,52,C.w,k(1,'@7',.9),'left')}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Berapa KPK dari [empat] dan [enam]?',uli:'ide',min:3,fx:[['pop',0],['chalk','@4',.8],['hmm','@6+.3']]},
  {say:'Coba lompat di kepalamu, lalu jawab di soal berikutnya!',uli:'sorak',min:2.6,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,400);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   txt('KPK dari 4 dan 6 =',470,780,80,C.w,k(0,'@4',1));qmark(900,760,150,k(0,'@6+.3',.4),t);
   txt('Jawab di soal berikutnya!',540,1180,62,C.w,k(1,.6,1));stars(540,340,250,k(1,.2,.5),t)}}]};
VIDS.kpk5.note=(si,k)=>{const L=['KPK = kelipatan','sama terkecil'],X=['FPB = faktor','sama terbesar'];if(si===1){const a=k(3,'@7',1);return a>0?{a,lines:L}:null}if(si===2)return{a:1,lines:L,extra:X,grow:k(3,'@8',.6)};return null};

/* ===== Wujud zat dan perubahannya · IPAS Kelas 4 (vektor/sains) ===== */
const ZN={padat:[230,1000],cair:[850,1000],gas:[540,520]};
function znode(nm,p,t){const [x,y]=ZN[nm];popAt(p,x,y,()=>{fcirc(0,0,115,'#fff',C.w,6);parts(nm,-80,-80,160,160,t,1,nm==='gas'?'#adb5bd':'#4dabf7',nm==='padat'?13:14);txt(nm[0].toUpperCase()+nm.slice(1),0,nm==='gas'?-140:170,48,C.w)})}
function zatBox(kind){const T=V3D.THREE,G=new T.Group(),s=1.6,h=s/2;G.add(new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(s,s,s)),new T.LineBasicMaterial({color:0x495057})));
 const gl=new T.Mesh(new T.BoxGeometry(s,s,s),new T.MeshStandardMaterial({color:0xd0ebff,transparent:true,opacity:.14,depthWrite:false}));G.add(gl);
 const P=[];if(kind==='padat'){for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++)P.push([(x-1.5)*.36,(y-1.5)*.36,(z-1.5)*.36])}
 else{const R=((s0)=>()=>(s0=(s0*16807)%2147483647)/2147483647)(kind==='cair'?11:23);const n=kind==='cair'?40:14;for(let i=0;i<n;i++)P.push([(R()-.5)*1.2,kind==='cair'?-h+.16+R()*.6:(R()-.5)*1.2,(R()-.5)*1.2,R()*6.28,R()*6.28,R()*6.28])}
 const col=kind==='gas'?0xadb5bd:0x4dabf7,M=new T.InstancedMesh(new T.SphereGeometry(.15,16,12),new T.MeshStandardMaterial({color:col,roughness:.35}),P.length);G.add(M);const m4=new T.Matrix4();
 const step=t=>{P.forEach((p,i)=>{let x=p[0],y=p[1],z=p[2];if(kind==='padat'){x+=Math.sin(t*14+i)*.02;y+=Math.cos(t*13+i*1.7)*.02}
  else if(kind==='cair'){x+=Math.sin(t*.9+p[3])*.12;z+=Math.cos(t*.8+p[4])*.12;y+=Math.sin(t*1.3+p[5])*.04}
  else{const b=v=>{const L=1.28,w=v+L/2,q=((w%(2*L))+2*L)%(2*L);return(q<L?q:2*L-q)-L/2};x=b(p[0]+t*.9*Math.cos(p[3]));y=b(p[1]+t*.8*Math.sin(p[4]));z=b(p[2]+t*.7*Math.cos(p[5]))}
  m4.makeTranslation(Math.max(-.64,Math.min(.64,x)),Math.max(-.64,Math.min(.64,y)),Math.max(-.64,Math.min(.64,z)));M.setMatrixAt(i,m4)});M.instanceMatrix.needsUpdate=true};step(0);return{G,step}}
function zat3(){return V3D.get('zat3',S=>{const B=['padat','cair','gas'].map(zatBox);B.forEach(b=>S.scene.add(b.G));return{B}})}
VIDS.zat4={need3d:true,title:'Wujud Zat',sub:'IPAS · Kelas 4',uli:'eksperimen',music:'sains',theme:'vector',audio:'vid/zat4/',unit:{c:'k4',s:'ipas',t:'Wujud zat dan perubahannya'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Pernahkah kamu melihat es batu yang lama-lama [hilang]?',uli:'ide',min:3.6,fx:[['pop','@3'],['drip','@6+.6'],['drip','@6+1.4'],['drip','@6+2.2']]},
  {say:'Ke mana perginya es itu? Ayo kita [selidiki]!',uli:'teropong',min:2.6,fx:[['hmm','@4'],['pop','@6']]}],
  draw(k,t){const m=k(0,'@6',3),x=540,y0=520,y1=960;glass(x,y0,y1,k(0,0,.6),true);glassWater(x,y0,y1,.18+m*.22);
   ice(x-40,lerp(700,850,m),lerp(150,30,m)*(m>=1?0:1),k(0,'@3',.4));ice(x+60,lerp(760,870,m),lerp(110,20,m)*(m>=1?0:1),k(0,'@3+.2',.4));
   qmark(300,560,120,k(1,'@4',.4),t,C.p);qmark(780,500,90,k(1,'@4+.2',.4),t,C.b);
   popAt(k(1,'@6',.4),800,1130,()=>{circ(0,0,70,1,C.w,12);line(50,50,120,120,1,C.w,18)})}},
 {label:'Partikel',beats:[
  {say:'Semua benda tersusun dari butiran super kecil, namanya [partikel].',uli:'teropong',min:3.4,fx:[['pop','@3'],['sparkle','@7']]},
  {say:'Pada benda [padat], partikelnya rapat dan hanya bergetar.',uli:'eksperimen',min:3,fx:[['pop','@2'],['click','@4'],['click','@4+.25'],['click','@4+.5']]},
  {say:'Pada benda [cair], partikelnya agak renggang dan bisa bergeser.',uli:'eksperimen',min:3,fx:[['pop','@2'],['bubble','@6']]},
  {say:'Pada [gas], partikelnya renggang dan bergerak bebas ke mana-mana.',uli:'ide',min:3.2,fx:[['pop','@1'],['whoosh','@5']]}],
  draw(k,t){const S=zat3(),z=k(0,'@3',.6),m=easeIO(k(1,0,1));const sc=[lerp(1.6,1,m),k(2,'@2',.5),k(3,'@1',.5)];S.B.forEach((b,i)=>{b.step(t);b.G.position.set(i===0?lerp(0,-.9,m):-.9,i===0?lerp(0,2.15,m):i===1?0:-2.15,0);const v=i?ease(sc[i]):sc[0]*ease(z);b.G.scale.setScalar(Math.max(.001,v));b.G.visible=v>0.01});
   V3D.orbit(S,24+Math.sin(t*.3)*6,18,13.5);d3(S);if(m<1){g.save();g.globalAlpha=1-m;arrow(880,420,700,560,k(0,'@7',.4),C.p,7,.2);txt('partikel',860,390,54,C.p,k(0,'@7',.4));g.restore()}
   [['Padat',0,1,'rapat, bergetar'],['Cair',1,2,'renggang, bergeser'],['Gas',2,3,'bebas ke mana-mana']].forEach(([nm,i,b,d])=>{if(i===0&&m<.5)return;const p=i?sc[i]:m;const[x,y]=V3D.proj(S,[.55,S.B[i].G.position.y,0],R3);txt(nm,x,y-6,62,'#2b3550',p,'left',900);txt(d,x,y+50,38,C.b,k(b,'@4',.4),'left',800)})}},
 {label:'Perubahan wujud',beats:[
  {say:'Kalau dipanaskan, es [mencair] menjadi air.',uli:'eksperimen',min:2.8,fx:[['pop',0],['pop',.2],['pop',.4],['heat','@1',1],['slide','@3',.5]]},
  {say:'Dipanaskan lagi, air [menguap] menjadi uap.',uli:'eksperimen',min:2.8,fx:[['heat','@0',1],['bubble','@3']]},
  {say:'Kalau didinginkan, uap [mengembun] menjadi titik air.',uli:'ide',min:2.8,fx:[['cool','@1'],['drip','@3+.3']]},
  {say:'Air yang didinginkan terus akan [membeku] menjadi es.',uli:'ide',min:2.8,fx:[['cool','@2'],['click','@5']]},
  {say:'Ada juga yang langsung dari padat ke gas, namanya [menyublim]. Contohnya kapur barus.',uli:'sorak',min:3.6,fx:[['whoosh','@5'],['sparkle','@8']]}],
  draw(k,t){chip(230,230,'panas',C.o,k(0,'@1',.4),34);chip(420,230,'dingin',C.b,k(2,'@1',.4),34);
   znode('padat',k(0,0,.4),t);znode('cair',k(0,.2,.4),t);znode('gas',k(0,.4,.4),t);
   arrow(350,950,730,950,k(0,'@3',.6),C.o,9,-.22);txt('mencair',540,1018,42,C.o,k(0,'@3+.4',.4));
   arrow(820,880,640,600,k(1,'@3',.6),C.o,9,.25);txt('menguap',870,700,46,C.o,k(1,'@3+.4',.4),'left');
   arrow(600,640,760,890,k(2,'@3',.6),C.b,9,.25);txt('mengembun',590,800,42,C.b,k(2,'@3+.4',.4),'right');
   arrow(730,1060,350,1060,k(3,'@5',.6),C.b,9,-.22);txt('membeku',540,1200,46,C.b,k(3,'@5+.4',.4));
   arrow(260,880,440,600,k(4,'@5',.6),C.o,9,-.25,[16,14]);txt('menyublim',210,700,46,C.o,k(4,'@5+.4',.4),'right')}},
 {label:'Di sekitar kita',beats:[
  {say:'Gelas berisi es jadi basah di bagian luar. Kenapa, ya?',uli:'teropong',min:3,fx:[['pop',.2],['drip','@3'],['drip','@3+.5'],['hmm','@7']]},
  {say:'Uap air di udara menyentuh gelas yang dingin, lalu [mengembun] jadi titik air.',uli:'ide',min:3.6,fx:[['whoosh','@0'],['cool','@5'],['drip','@9'],['ding','@9+.4']]}],
  draw(k,t){const x=540,y0=540,y1=1000;glass(x,y0,y1,k(0,0,.5),true);glassWater(x,y0,y1,.6);ice(x-50,700,110,k(0,.2,.4));ice(x+60,740,90,k(0,.3,.4));
   const d=k(0,'@3',1.5);for(let i=0;i<10;i++){const side=i%2?1:-1,yy=600+Math.floor(i/2)*80,xx=x+side*(190-(yy-y0)*35/460)+side*14;drop(xx,yy+(hash(i)*30),12,clamp(d*1.4-i*.1),'#4dabf7')}
   const v=k(1,0,2.2);if(v>0)for(let i=0;i<12;i++){const side=i%2?1:-1,ph=(t*.25+hash(i))%1,sx=x+side*(470-ph*230),sy=560+hash(i+4)*380;g.globalAlpha=clamp(v)*(1-ph)*.9;ball(sx,sy,11,'#adb5bd');g.globalAlpha=1}
   chip(540,1200,'mengembun',C.b,k(1,'@9',.4),46)}},
 {label:'Ringkasan',beats:[
  {say:'Mencair, menguap, dan menyublim terjadi karena [dipanaskan].',uli:'baca',min:3,fx:[['pop',0],['pop',.6],['pop',1.2],['heat','@6',.8]]},
  {say:'Mengembun dan membeku terjadi karena [didinginkan].',uli:'baca',min:2.8,fx:[['pop',0],['pop',.6],['cool','@5']]}],
  draw(k,t){txt('Ingat!',540,300,96,C.y,k(0,0,.5));
   [['padat → cair','mencair'],['cair → gas','menguap'],['padat → gas','menyublim']].forEach(([a,b],i)=>{const p=k(0,i*.6,.4),y=450+i*120;if(p<=0)return;g.globalAlpha=clamp(p*2);txt(a,110,y,48,C.w,1,'left');chip(800,y-16,b,C.o,p,40);g.globalAlpha=1});
   [['gas → cair','mengembun'],['cair → padat','membeku']].forEach(([a,b],i)=>{const p=k(1,i*.6,.4),y=900+i*120;if(p<=0)return;g.globalAlpha=clamp(p*2);txt(a,110,y,48,C.w,1,'left');chip(800,y-16,b,C.b,p,40);g.globalAlpha=1})}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Kapur barus di lemari lama-lama habis. Itu peristiwa [apa]?',uli:'ide',min:3.4,fx:[['pop',0],['whoosh','@5'],['hmm','@8+.2']]},
  {say:'Ingat diagram tadi, lalu jawab di soal berikutnya!',uli:'sorak',min:2.6,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,380);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   const p=k(0,'@1',.4),m=k(0,'@5',2.5);popAt(p,540,760,()=>{frect(-260,-170,520,300,24,'#f1e3c8',C.w,6);frect(-230,-120,460,200,14,'#fff8eb',C.w,4);fcirc(0,-145,10,C.w,null);
    for(let i=0;i<5;i++)fcirc(-160+i*80,0,lerp(30,4,m),'#f8f9fa','#adb5bd',3)});
   qmark(870,560,130,k(0,'@8+.2',.4),t,C.p);
   txt('Jawab di soal berikutnya!',540,1180,62,C.w,k(1,.6,1));stars(540,340,250,k(1,.2,.5),t)}}]};


/* ===== Perkalian pecahan · Kelas 6 (papan tulis) ===== */
function rectH(x,y,w,h,p,col,dir,gap=18){hatch(()=>{g.beginPath();g.rect(x,y,w,h)},x,y,w,h,p,col,gap,6,dir)}
function glow(x,y,w,h,p,t,col=C.y){if(p<=0)return;g.save();g.globalAlpha=clamp(p*2)*(.75+.25*Math.sin(t*6));stroke(col,10);rr(g,x-6,y-6,w+12,h+12,14);g.stroke();g.restore()}
function expr(items,y,size,k0){/* items: [jenis,isi,x,p,warna] */items.forEach(([kd,v,x,p,col])=>{if(kd==='f')frac(v[0],v[1],x,y,size,col||C.w,p);else txt(v,x,y+size*.36,size,col||C.w,p)})}
VIDS.kalipecahan6={title:'Perkalian Pecahan',sub:'Matematika · Kelas 6',uli:'hitung',music:'ceria',audio:'vid/kalipecahan6/',unit:{c:'k6',s:'mtk',t:'Perkalian pecahan'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Ibu punya [setengah] loyang kue bolu.',uli:'lambai',min:2.6,fx:[['chalk',0,1.2],['chalk','@2',.9],['pop','@4']]},
  {say:'Kamu boleh makan [sepertiganya]. Berapa bagian dari satu loyang yang kamu makan?',uli:'ide',min:4,fx:[['chalk','@3',.6],['chalk','@3+.6',.8],['hmm','@4+.2']]},
  {say:'Ini sama dengan setengah [dikali] sepertiga. Ayo kita buktikan!',uli:'tulis',min:3.4,fx:[['chalk','@3',.5],['pop','@4'],['chalk','@5',.5],['pop','@6']]}],
  draw(k,t){const X=270,Y=380,Z=540;rbox(X,Y,Z,Z,26,k(0,0,1));line(X+Z/2,Y-24,X+Z/2,Y+Z+24,k(0,.7,.4),C.w,6,[16,14]);
   rectH(X,Y,Z/2,Z,k(0,'@2',.9),C.o,1);frac(1,2,X+Z/4,300,70,C.y,k(0,'@2+.4',.5));txt('sudah habis',X+Z*.75,Y+Z/2+12,40,C.dim,k(0,'@4',.5));
   line(X,Y+Z/3,X+Z/2,Y+Z/3,k(1,'@3',.4),C.w,6);line(X,Y+2*Z/3,X+Z/2,Y+2*Z/3,k(1,'@3+.2',.4),C.w,6);rectH(X,Y,Z/2,Z/3,k(1,'@3+.6',.8),C.p,-1,14);
   qmark(940,640,150,k(1,'@4+.2',.4),t);
   expr([['f',[1,2],300,k(2,'@3',.5),C.o],['t','×',420,k(2,'@4',.3)],['f',[1,3],540,k(2,'@5',.5),C.p],['t','=',660,k(2,'@6',.3)]],1100,90);qmark(780,1110,120,k(2,'@6',.4),t)}},
 {label:'Model luas',beats:[
  {say:'Kita panjangkan garisnya ke seluruh loyang.',uli:'tulis',min:2.6,fx:[['chalk','@1',1.2]]},
  {say:'Sekarang loyangnya terbagi menjadi [enam] kotak sama besar.',uli:'hitung',min:3.6,fx:[0,1,2,3,4,5].map(i=>['click','@4+'+(i*.3)])},
  {say:'Yang kamu makan hanya [satu] kotak. Jadi hasilnya [seperenam]!',uli:'sorak',min:3.4,fx:[['pop','@4'],['ding','@7'],['sparkle','@7+.2']]}],
  draw(k,t){const X=270,Y=380,Z=540;rbox(X,Y,Z,Z,26,1);line(X+Z/2,Y-24,X+Z/2,Y+Z+24,1,C.w,6,[16,14]);rectH(X,Y,Z/2,Z,1,C.o,1);rectH(X,Y,Z/2,Z/3,1,C.p,-1,14);
   line(X,Y+Z/3,X+Z/2,Y+Z/3,1,C.w,6);line(X,Y+2*Z/3,X+Z/2,Y+2*Z/3,1,C.w,6);
   line(X+Z/2,Y+Z/3,X+Z,Y+Z/3,k(0,'@1',.8),C.w,6,[16,14]);line(X+Z/2,Y+2*Z/3,X+Z,Y+2*Z/3,k(0,'@1+.3',.8),C.w,6,[16,14]);
   for(let i=0;i<6;i++){const c=i%2,r=Math.floor(i/2);popAt(k(1,'@4+'+(i*.3),.3),X+Z/4+c*Z/2,Y+Z/6+r*Z/3,()=>{g.fillStyle='rgba(20,45,38,.75)';g.beginPath();g.arc(0,0,40,0,TAU);g.fill();txt(String(i+1),0,22,62,C.w)})}
   glow(X,Y,Z/2,Z/3,k(2,'@4',.4),t);
   expr([['f',[1,2],300,1,C.o],['t','×',420,1],['f',[1,3],540,1,C.p],['t','=',660,1],['f',[1,6],800,k(2,'@7',.6),C.y]],1100,90);stars(800,1180,150,k(2,'@7+.2',.5),t)}},
 {label:'Rahasianya',beats:[
  {say:'Coba perhatikan angka-angkanya.',uli:'ide',min:2.2,fx:[['chalk',.1,1]]},
  {say:'Pembilang dikali pembilang. Satu kali satu sama dengan [satu].',uli:'hitung',min:3.6,fx:[['hop','@0+.2'],['hop','@0+.7'],['chalk','@3',.8],['ding','@8']]},
  {say:'Penyebut dikali penyebut. Dua kali tiga sama dengan [enam].',uli:'hitung',min:3.6,fx:[['hop','@0+.2'],['hop','@0+.7'],['chalk','@3',.8],['ding','@8']]},
  {say:'Catat, ya! Atas kali atas, bawah kali bawah.',uli:'tulis',min:2.8,fx:[['whoosh',.3],['pop',1.2]]}],
  draw(k,t){const y=760,S2=170;expr([['f',[1,2],230,k(0,.1,.6)],['t','×',380,k(0,.3,.3)],['f',[1,3],530,k(0,.4,.6)],['t','=',680,k(0,.6,.3)],['f',[1,6],840,k(0,.7,.6)]],y,S2);
   arrow(250,560,510,560,k(1,'@0+.2',.4),C.y,7,-.35);arrow(560,560,820,560,k(1,'@0+.7',.4),C.y,7,-.35);
   ell(230,650,62,90,k(1,'@3',.4),C.y,6);ell(530,650,62,90,k(1,'@5',.4),C.y,6);ell(840,650,62,90,k(1,'@8',.4),C.y,7);txt('1 × 1 = 1',120,430,64,C.y,k(1,'@3',1),'left');
   arrow(250,1010,510,1010,k(2,'@0+.2',.4),C.p,7,.35);arrow(560,1010,820,1010,k(2,'@0+.7',.4),C.p,7,.35);
   ell(230,860,62,90,k(2,'@3',.4),C.p,6);ell(530,860,62,90,k(2,'@5',.4),C.p,6);ell(840,860,62,90,k(2,'@8',.4),C.p,7);txt('2 × 3 = 6',120,1200,64,C.p,k(2,'@3',1),'left')}},
 {label:'Coba lagi',beats:[
  {say:'Sekarang, dua per tiga dikali tiga per empat.',uli:'ide',min:3,fx:[['chalk','@1',.6],['chalk','@5',.6],['chalk','@6',1]]},
  {say:'Tiga per empat: bagi [empat] ke samping, arsir tiga.',uli:'tulis',min:3.4,fx:[['cut','@4'],['cut','@4+.2'],['cut','@4+.4'],['chalk','@7',1]]},
  {say:'Dua per tiga: bagi [tiga] ke bawah, arsir dua.',uli:'tulis',min:3.4,fx:[['cut','@4'],['cut','@4+.2'],['chalk','@7',1]]},
  {say:'Yang [bertumpuk] ada enam kotak, dari dua belas kotak.',uli:'hitung',min:3.6,fx:[['pop','@1'],['chalk','@4',.6],['chalk','@8',.6]]},
  {say:'Cocok dengan rahasia tadi! Dua kali tiga enam. Tiga kali empat dua belas.',uli:'sorak',min:4,fx:[['ding','@0+.4'],['chalk','@5',.8],['chalk','@9',.8]]},
  {say:'Enam per dua belas bisa disederhanakan menjadi [setengah].',uli:'sorak',min:3,fx:[['chalk','@3',.8],['pop','@7'],['sparkle','@7+.2']]}],
  draw(k,t){const X=200,Y=470,Wd=480,Hd=480;
   expr([['f',[2,3],140,k(0,'@1',.5),C.p],['t','×',245,k(0,'@3',.3)],['f',[3,4],350,k(0,'@5',.5),C.b],['t','=',455,k(0,'@6',.3)]],290,72);
   const r4=k(4,'@0+.4',.5);if(r4>0)frac(6,12,560,290,72,C.y,r4);else qmark(560,300,90,k(0,'@6',.4),t);
   rbox(X,Y,Wd,Hd,18,k(0,'@6',.8));
   for(let i=1;i<4;i++)line(X+Wd*i/4,Y,X+Wd*i/4,Y+Hd,k(1,'@4+'+((i-1)*.2),.3),C.w,5);rectH(X,Y,Wd*3/4,Hd,k(1,'@7',.9),C.b,1,20);
   for(let i=1;i<3;i++)line(X,Y+Hd*i/3,X+Wd,Y+Hd*i/3,k(2,'@4+'+((i-1)*.2),.3),C.w,5);rectH(X,Y,Wd,Hd*2/3,k(2,'@7',.9),C.p,-1,20);
   glow(X,Y,Wd*3/4,Hd*2/3,k(3,'@1',.4),t);
   txt('6 kotak',820,620,52,C.y,k(3,'@4',.6));txt('dari 12',820,700,52,C.w,k(3,'@8',.6));
   txt('2×3 = 6',800,820,48,C.y,k(4,'@5',.6));txt('3×4 = 12',800,890,48,C.y,k(4,'@9',.6));
   expr([['f',[6,12],300,k(5,'@3',.6)],['t','=',450,k(5,'@5',.3)],['f',[1,2],590,k(5,'@7',.6),C.y]],1110,90);
   txt(':6',375,1080,40,C.o,k(5,'@5',.4));txt(':6',375,1240,40,C.o,k(5,'@5',.4));stars(590,1150,130,k(5,'@7+.2',.5),t)}},
 {label:'Bilangan kebalikan',beats:[
  {say:'Ada juga bilangan [kebalikan]. Caranya, pembilang dan penyebut [ditukar].',uli:'ide',min:4,fx:[['chalk','@0',.6],['slide','@8',.8],['pop','@8+.8']]},
  {say:'Kalau dikali dengan kebalikannya, hasilnya selalu [satu].',uli:'hitung',min:3.4,fx:[['chalk',.2,1.2],['ding','@6'],['sparkle','@6+.2']]},
  {say:'Kebalikan dari lima adalah [seperlima]. Karena lima sama dengan lima per satu.',uli:'baca',min:4,fx:[['chalk','@0',.8],['pop','@4'],['chalk','@7',.8]]}],
  draw(k,t){const y=560,sz=150,m=easeIO(k(0,'@8',.9));
   frac(2,7,300,y,sz,C.w,k(0,'@0',.6));
   if(m>0){const ax=300,bx=760,ty=y-sz*.14,by=y+sz*.86;const p2=[lerp(ax,bx,m)-Math.sin(m*Math.PI)*0,lerp(ty,by,m)-Math.sin(m*Math.PI)*120],p7=[lerp(ax,bx,m),lerp(by,ty,m)+Math.sin(m*Math.PI)*120];
    txt('7',p7[0],p7[1],sz,C.y);txt('2',p2[0],p2[1],sz,C.y);if(m>.6)line(bx-55,y,bx+55,y,clamp((m-.6)*2.5),C.y,10);arrow(390,y-30,670,y-30,m,C.dim,5,-.3)}
   txt('kebalikan',530,y+200,48,C.y,k(0,'@8+.8',.5));
   expr([['f',[2,7],180,k(1,.2,.4)],['t','×',290,k(1,.4,.3)],['f',[7,2],400,k(1,.6,.4),C.y],['t','=',510,k(1,.9,.3)],['f',[14,14],630,k(1,1.1,.4)],['t','=',750,k(1,'@6',.3)],['t','1',850,k(1,'@6',.5),C.y]],940,80);
   expr([['t','5',180,k(2,'@0',.4)],['t','→',320,k(2,'@4',.3)],['f',[1,5],460,k(2,'@4',.5),C.y]],1230,80);txt('(5 = 5/1)',570,1260,44,C.dim,k(2,'@7',.6),'left')}},
 {label:'Ringkasan',beats:[
  {say:'Perkalian pecahan: atas kali atas, bawah kali bawah, lalu [sederhanakan].',uli:'baca',min:4,fx:[['pop',0],['chalk',.5,2]]},
  {say:'Bilangan kebalikan: tukar pembilang dan penyebut. Hasil kalinya selalu [satu].',uli:'baca',min:4,fx:[['pop',0],['chalk',.5,2]]}],
  draw(k,t){txt('Ingat!',540,300,96,C.y,k(0,0,.5));
   chip(170,480,'×',C.o,k(0,0,.4),84);txt('atas × atas',290,460,54,C.w,k(0,.3,.6),'left');txt('bawah × bawah',290,540,54,C.w,k(0,.8,.6),'left');txt('lalu sederhanakan',290,620,54,C.y,k(0,'@9',.6),'left');
   chip(170,860,'↕',C.b,k(1,0,.4),84);txt('tukar atas & bawah',290,840,54,C.w,k(1,.3,.8),'left');txt('2/7 × 7/2 = 1',290,920,54,C.y,k(1,'@9',.8),'left')}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Berapa sepertiga dikali tiga per empat?',uli:'ide',min:3.4,fx:[['pop',0],['chalk','@2',.5],['chalk','@4',.6],['hmm','@6+.2']]},
  {say:'Atas kali atas, bawah kali bawah, lalu sederhanakan. Ayo, mulai!',uli:'sorak',min:3,fx:[['tick',.1,2.4],['sparkle',2.6]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,400);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   expr([['f',[1,3],250,k(0,'@2',.5),C.y],['t','×',390,k(0,'@3',.3)],['f',[3,4],530,k(0,'@4',.5),C.y],['t','=',670,k(0,'@4+.4',.3)]],760,130);qmark(830,780,150,k(0,'@6+.2',.4),t);
   txt('Jawab di soal berikutnya!',540,1180,62,C.w,k(1,.6,1));stars(540,340,250,k(1,.2,.5),t)}}]};
VIDS.kalipecahan6.note=(si,k)=>{const L=['atas × atas','bawah × bawah'];if(si===2){const a=k(3,.3,1);return a>0?{a,lines:L}:null}if(si===3)return{a:1,lines:L};return null};


/* ===== Pembagian pecahan · Kelas 6 (papan tulis) ===== */
function loaf(x,y,w,h,p,fill){if(p<=0)return;if(fill)rectH(x,y,w,h,1,C.o,1,22);rbox(x,y,w,h,40,p);for(let i=0;i<3;i++)line(x+w*.25+i*w*.22,y+h*.28,x+w*.33+i*w*.22,y+h*.55,clamp(p*2-1),C.dim,6)}
function flipFrac(a,b,x,y,sz,m,col=C.y){/* a/b di x berubah jadi b/a di tempat yang sama */const ty=y-sz*.14,by=y+sz*.86;if(m<=0){frac(a,b,x,y,sz,C.w,1);return}
  const lift=Math.sin(m*Math.PI)*sz*.55;txt(String(a),x-lift*.6,lerp(ty,by,easeIO(m)),sz,col);txt(String(b),x+lift*.6,lerp(by,ty,easeIO(m)),sz,col);g.font=`600 ${sz}px ${FONT}`;const w=Math.max(g.measureText(String(a)).width,g.measureText(String(b)).width)+sz*.32;line(x-w/2,y,x+w/2,y,1,col,Math.max(5,sz*.07))}
VIDS.bagipecahan6={title:'Pembagian Pecahan',sub:'Matematika · Kelas 6',uli:'hitung',music:'ceria',audio:'vid/bagipecahan6/',unit:{c:'k6',s:'mtk',t:'Pembagian pecahan'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Ada [tiga] roti. Setiap anak mendapat [setengah] roti.',uli:'lambai',min:3,fx:[['pop','@1'],['pop','@1+.3'],['pop','@1+.6'],['chalk','@6',.6]]},
  {say:'Berapa anak yang kebagian roti?',uli:'ide',min:2.4,fx:[['chalk',.2,1.2],['hmm','@4']]},
  {say:'Banyak yang menjawab satu setengah. Benarkah begitu?',uli:'baca',min:3,fx:[['chalk','@3',.8],['hmm','@5+.2']]}],
  draw(k,t){[110,420,730].forEach((x,i)=>popAt(k(0,'@1+'+(i*.3),.4),x+120,595,()=>loaf(-120,-75,240,150,1,true)));
   txt('setiap anak:',300,830,52,C.w,k(0,'@6',.6));frac(1,2,560,820,80,C.y,k(0,'@6+.4',.5));
   expr([['t','3',300,k(1,0,.3)],['t',':',400,k(1,.3,.3)],['f',[1,2],500,k(1,.6,.4),C.y],['t','=',620,k(1,.9,.3)]],1040,100);qmark(740,1060,130,k(1,'@4',.4),t);
   const q=k(2,'@3',.6);if(q>0){txt('1½ ?',540,1280,80,C.p,q)}}},
 {label:'Ayo buktikan',beats:[
  {say:'Kita potong setiap roti menjadi [dua] bagian.',uli:'tulis',min:2.8,fx:[['cut','@3'],['cut','@3+.3'],['cut','@3+.6'],['slide','@5',.6]]},
  {say:'Sekarang hitung potongannya: satu, dua, tiga, empat, lima, enam!',uli:'hitung',min:4,fx:[3,4,5,6,7,8].map(i=>['click','@'+i])},
  {say:'Jadi, tiga dibagi setengah sama dengan [enam]. Bukan satu setengah!',uli:'sorak',min:3.4,fx:[['ding','@6'],['sparkle','@6+.2'],['erase','@7+.3']]}],
  draw(k,t){const sep=ease(k(0,'@5',.6));[110,420,730].forEach((x,i)=>{if(sep<=0){loaf(x,520,240,150,1,true);line(x+120,495,x+120,695,k(0,'@3+'+(i*.3),.3),C.p,6,[12,10])}
    else{[0,1].forEach(j=>{const xx=x+j*120+(j?14:-14)*sep;rectH(xx,520,120,150,1,C.o,1,22);rbox(xx,520,120,150,30,1)})}});
   const pos=[];[110,420,730].forEach(x=>{pos.push(x+60-14);pos.push(x+180+14)});
   pos.forEach((x,i)=>popAt(k(1,'@'+(i+3),.3),x,595,()=>{g.fillStyle='rgba(20,45,38,.8)';g.beginPath();g.arc(0,0,36,0,TAU);g.fill();txt(String(i+1),0,20,56,C.y)}));
   expr([['t','3',300,1],['t',':',400,1],['f',[1,2],500,1,C.y],['t','=',620,1],['t','6',740,k(2,'@6',.4),C.y]],1040,100);
   const x2=k(2,'@7+.3',.5);if(x2>0){txt('1½',540,1280,80,C.p,1);cross(540,1250,70,x2)}}},
 {label:'Kenapa dikali?',beats:[
  {say:'Membagi dengan setengah, sama saja dengan mengalikan dengan [dua].',uli:'ide',min:3.4,fx:[['chalk',0,1],['slide','@6',.6],['pop','@7']]},
  {say:'Dua per satu adalah [kebalikan] dari satu per dua.',uli:'baca',min:3,fx:[['chalk','@4',.8]]},
  {say:'Coba lagi: dua dibagi sepertiga. Dua batang, potong masing-masing jadi tiga.',uli:'tulis',min:4,fx:[['chalk','@0',.6],['chalk','@5',.8],['cut','@9'],['cut','@9+.3']]},
  {say:'Hasilnya [enam] potong. Sama dengan dua kali tiga!',uli:'sorak',min:3,fx:[...[0,1,2,3,4,5].map(i=>['click',i*.18]),['ding','@1'],['chalk','@3',.8]]}],
  draw(k,t){const m=k(0,'@6',.8);expr([['t','3',200,k(0,0,.3)],['t',m>.5?'×':':',300,k(0,.2,.3),m>.5?C.y:C.w]],420,110);flipFrac(1,2,420,420,110,m);txt('= 3 × 2 = 6',520,452,90,C.y,k(0,'@7',.6),'left');
   txt('kebalikan',420,640,46,C.y,k(1,'@4',.5));arrow(420,610,420,575,k(1,'@4',.3),C.y,6);
   expr([['t','2',200,k(2,'@0',.3)],['t',':',290,k(2,'@1',.3)],['f',[1,3],390,k(2,'@2',.4),C.y]],820,80);
   [0,1].forEach(b=>{const y=780+b*110;rbox(500,y,420,80,16,k(2,'@5+'+(b*.2),.4));[1,2].forEach(j=>line(500+140*j,y,500+140*j,y+80,k(2,'@9+'+((j-1)*.3),.3),C.p,5))});
   for(let i=0;i<6;i++){const b=Math.floor(i/3),j=i%3;popAt(k(3,i*.18,.25),570+j*140,820+b*110,()=>txt(String(i+1),0,18,48,C.y))}
   txt('2 × 3 = 6',540,1120,80,C.y,k(3,'@3',.6))}},
 {label:'Pecahan dibagi pecahan',beats:[
  {say:'Sekarang tiga per empat dibagi seperdelapan.',uli:'ide',min:3,fx:[['chalk',.2,1],['chalk','@5',.6]]},
  {say:'Berapa kali seperdelapan muat di dalam tiga per empat? Kita ukur!',uli:'hitung',min:3.4,fx:[['hmm','@10']]},
  {say:'Satu, dua, tiga, empat, lima, enam. Pas [enam] kali!',uli:'sorak',min:3.6,fx:[...[0,1,2,3,4,5].map(i=>['hop','@'+i+'-.2']),['ding','@8']]},
  {say:'Cek dengan cara cepat: tiga per empat kali delapan per satu, sama dengan [enam]. Cocok!',uli:'sorak',min:4,fx:[['chalk','@3',1.2],['ding','@11'],['sparkle','@12']]}],
  draw(k,t){const X=140,Wd=800,y=700;line(X,y,X+Wd,y,k(0,0,.6),C.w,7);for(let i=0;i<=8;i++)line(X+Wd*i/8,y-(i%4?14:26),X+Wd*i/8,y+(i%4?14:26),k(0,.3+i*.05,.2),C.w,5);
   txt('0',X,y+80,44,C.w,k(0,.3,.3));txt('1',X+Wd,y+80,44,C.w,k(0,.7,.3));
   rectH(X,y-170,Wd*3/4,70,k(0,'@1',.8),C.b,1,18);rbox(X,y-170,Wd*3/4,70,12,k(0,'@1',.6),C.b,6);frac(3,4,X+Wd*3/8,y-220,52,C.b,k(0,'@2',.4));
   frac(1,8,X+Wd*15/16,y-110,52,C.p,k(0,'@5',.4));
   for(let i=0;i<6;i++){arrow(X+Wd*i/8+6,y-30,X+Wd*(i+1)/8-6,y-30,k(2,'@'+i+'-.3',.35),C.p,6,-.6);popAt(k(2,'@'+i,.2),X+Wd*(i+.5)/8,y+70,()=>txt(String(i+1),0,0,44,C.p))}
   qmark(860,430,100,k(1,'@10',.4),t);
   expr([['f',[3,4],230,k(2,'@8',.4)],['t',':',330,k(2,'@8',.3)],['f',[1,8],430,k(2,'@8',.4),C.p],['t','=',530,k(2,'@8',.3)],['t','6',630,k(2,'@8',.4),C.y]],960,80);
   expr([['f',[3,4],230,k(3,'@3',.4)],['t','×',330,k(3,'@5',.3),C.y],['f',[8,1],430,k(3,'@6',.4),C.y],['t','=',530,k(3,'@9',.3)],['f',[24,4],650,k(3,'@9',.4)],['t','= 6',790,k(3,'@11',.4),C.y]],1200,80);check(930,1215,34,k(3,'@12',.4))}},
 {label:'Aturannya',beats:[
  {say:'Jadi aturannya: tanda bagi diganti menjadi [kali].',uli:'tulis',min:3,fx:[['pop','@4']]},
  {say:'Lalu pecahan pembaginya [dibalik].',uli:'tulis',min:2.6,fx:[['slide','@3',.7],['pop','@3+.7']]},
  {say:'Catat, ya! Membagi sama dengan mengalikan dengan kebalikannya.',uli:'sorak',min:3.4,fx:[['whoosh',.4],['pop',1.4]]}],
  draw(k,t){const y=720,sz=150,op=k(0,'@4',.5);frac(3,4,250,y,sz,C.w,1);
   if(op<1){g.globalAlpha=1-op;txt(':',430,y+54,sz,C.w);g.globalAlpha=1}if(op>0)popAt(op,430,y,()=>txt('×',0,54,sz,C.y));
   flipFrac(1,8,620,y,sz,k(1,'@3',.8));txt('dibalik',620,y+270,50,C.y,k(1,'@3+.7',.4));txt('ganti',430,y+270,50,C.y,k(0,'@4',.4))}},
 {label:'Berat per meter',beats:[
  {say:'Pita dua per lima meter beratnya empat per lima gram. Berapa berat [satu meter]?',uli:'ide',min:4.4,fx:[['chalk',.1,1.2],['pop','@6'],['hmm','@11']]},
  {say:'Dua bagian beratnya empat per lima gram. Jadi satu bagian beratnya [dua per lima] gram.',uli:'hitung',min:4.4,fx:[['pop','@9'],['pop','@9+.3']]},
  {say:'Satu meter ada lima bagian. Lima kali dua per lima, sama dengan [dua] gram.',uli:'hitung',min:4.4,fx:[0,1,2,3,4].map(i=>['click','@3+'+(i*.2)]).concat([['ding','@11']])},
  {say:'Dengan aturan tadi: empat per lima dibagi dua per lima, hasilnya juga [dua]. Cocok!',uli:'sorak',min:4.4,fx:[['chalk','@3',1.4],['ding','@11'],['sparkle','@12']]}],
  draw(k,t){const X=140,Wd=800,y=600,h=80,sg=Wd/5;
   rbox(X,y,Wd,h,14,k(0,.1,.9));for(let i=1;i<5;i++)line(X+sg*i,y,X+sg*i,y+h,k(0,.6+i*.08,.2),C.w,5);rectH(X,y,sg*2,h,k(0,.9,.6),C.p,1,16);
   txt('1 meter',X+Wd/2,y-110,44,C.w,k(0,'@10',.4));line(X,y-90,X+Wd,y-90,k(0,'@10',.4),C.dim,4,[10,10]);
   frac(2,5,X+sg,y+h+90,56,C.p,k(0,'@6-.6',.4));txt('m',X+sg+60,y+h+120,40,C.p,k(0,'@6-.6',.4),'left');chip(X+sg,y+h+230,'4/5 g',C.p,k(0,'@6',.4),44);
   qmark(X+sg*3.5,y-10,100,k(0,'@11',.4),t,C.y);
   for(let i=0;i<5;i++){const pp=i<2?k(1,'@9+'+(i*.3),.3):k(2,'@3+'+(i*.2),.3);popAt(pp,X+sg*(i+.5),y-30,()=>{g.fillStyle='rgba(20,45,38,.85)';rr(g,-68,-48,136,64,14);g.fill();txt('2/5 g',0,0,40,C.y)})}
   txt('5 × 2/5 = 10/5 = 2 g',540,1000,64,C.y,k(2,'@5',1.2));
   expr([['f',[4,5],160,k(3,'@3',.4)],['t',':',250,k(3,'@5',.3)],['f',[2,5],340,k(3,'@5',.4)],['t','=',430,k(3,'@6',.3)],['f',[4,5],520,k(3,'@6',.4)],['t','×',610,k(3,'@6',.3),C.y],['f',[5,2],700,k(3,'@6+.3',.4),C.y],['t','= 2',820,k(3,'@11',.4),C.y]],1200,64)}},
 {label:'Ringkasan',beats:[
  {say:'Membagi pecahan sama dengan mengalikan dengan [kebalikan] pembaginya.',uli:'baca',min:3.6,fx:[['pop',0],['chalk',.5,2]]},
  {say:'Hasil bagi bisa lebih besar dari angka awalnya, karena kita menghitung berapa kali [muat].',uli:'baca',min:4,fx:[['pop',0],['chalk',.5,2]]}],
  draw(k,t){txt('Ingat!',540,300,96,C.y,k(0,0,.5));
   chip(170,480,':',C.o,k(0,0,.4),84);txt('bagi = kali kebalikan',290,470,54,C.w,k(0,.3,.8),'left');expr([['f',[3,4],330,k(0,'@7',.4)],['t',':',420,k(0,'@7',.3)],['f',[1,8],510,k(0,'@7',.4)],['t','=',600,k(0,'@7',.3)],['f',[3,4],690,k(0,'@7',.4)],['t','×',780,k(0,'@7',.3),C.y],['f',[8,1],870,k(0,'@7+.3',.4),C.y]],600,56);
   chip(170,900,'?',C.b,k(1,0,.4),84);txt('berapa kali muat?',290,890,54,C.w,k(1,.3,.8),'left');txt('3 : 1/2 = 6',290,980,54,C.y,k(1,'@13',.8),'left')}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Berapa setengah dibagi [seperempat]?',uli:'ide',min:3,fx:[['pop',0],['chalk','@3',.5],['chalk','@5',.6],['hmm','@5+.4']]},
  {say:'Balik pembaginya, lalu kalikan. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,400);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   expr([['f',[1,2],270,k(0,'@3',.5),C.y],['t',':',410,k(0,'@4',.3)],['f',[1,4],550,k(0,'@5',.5),C.y],['t','=',690,k(0,'@5+.3',.3)]],760,130);qmark(840,780,150,k(0,'@5+.4',.4),t);
   txt('Jawab di soal berikutnya!',540,1180,62,C.w,k(1,.6,1));stars(540,340,250,k(1,.2,.5),t)}}]};
VIDS.bagipecahan6.note=(si,k)=>{const L=['bagi = kali','kebalikan pembagi'];if(si===4){const a=k(2,.3,1);return a>0?{a,lines:L}:null}if(si===5)return{a:1,lines:L};return null};


/* ===== Sudut · Kelas 5 (papan tulis) ===== */
const RAD=d=>d*Math.PI/180;
function angType(d){d=Math.round(d);return d<=0?['nol',C.w]:d<90?['lancip',C.g]:d===90?['siku-siku',C.b]:d<180?['tumpul',C.o]:d===180?['lurus',C.y]:d<360?['refleks',C.p]:['penuh',C.y]}
function arm(cx,cy,R,deg,p,col,ar=90,base=C.w){if(p<=0)return;line(cx,cy,cx+R,cy,clamp(p*2),base,9);const a=RAD(deg);line(cx,cy,cx+R*Math.cos(a),cy-R*Math.sin(a),clamp(p*2-1),C.w,9);
  if(p>=1&&deg>0.5){const r=Math.abs(deg-90)<.5?0:ar;if(r){stroke(col,8);g.beginPath();g.arc(cx,cy,ar,0,-a,true);g.stroke()}else{stroke(col,7);g.beginPath();g.moveTo(cx+55,cy);g.lineTo(cx+55,cy-55);g.lineTo(cx,cy-55);g.stroke()}}dot(cx,cy,10,C.y)}
function protractor(cx,cy,R,p){if(p<=0)return;stroke(C.w,7);g.beginPath();g.arc(cx,cy,R,Math.PI,Math.PI+Math.PI*clamp(p*1.4));g.stroke();line(cx-R-20,cy,cx+R+20,cy,clamp(p*2-.4),C.w,7);
  if(p<.6)return;const q=clamp((p-.6)/.4);for(let d=0;d<=180;d+=10){if(d/180>q)break;const a=RAD(d),l=d%30?22:40;line(cx+(R-l)*Math.cos(a),cy-(R-l)*Math.sin(a),cx+R*Math.cos(a),cy-R*Math.sin(a),1,C.w,d%30?4:6);if(d%30===0){const rr2=R-80;txt(String(d),cx+rr2*Math.cos(a),cy-rr2*Math.sin(a)+14,40,C.w)}}}
function clockFace(cx,cy,R,p,hDeg,mDeg){if(p<=0)return;circ(cx,cy,R,p,C.w,9);if(p<1)return;for(let i=1;i<=12;i++){const a=RAD(90-i*30);txt(String(i),cx+(R-60)*Math.cos(a),cy-(R-60)*Math.sin(a)+20,52,C.w);line(cx+(R-18)*Math.cos(a),cy-(R-18)*Math.sin(a),cx+(R-4)*Math.cos(a),cy-(R-4)*Math.sin(a),1,C.w,6)}
  const hm=(deg,l,w,col)=>{const a=RAD(90-deg);line(cx,cy,cx+l*Math.cos(a),cy-l*Math.sin(a),1,col,w)};hm(mDeg,R*.8,9,C.b);hm(hDeg,R*.52,14,C.p);dot(cx,cy,14,C.y)}
const SUDT=[0,50,90,135,180,250,360];
VIDS.sudut5={title:'Sudut',sub:'Matematika · Kelas 5',uli:'hitung',music:'ceria',audio:'vid/sudut5/',unit:{c:'k5',s:'mtk',t:'Sudut'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Coba buka pintu kelasmu pelan-pelan. Celah antara pintu dan dinding itulah [sudut].',uli:'lambai',min:4,fx:[['chalk',0,1],['slide','@2',1.4],['pop','@11']]},
  {say:'Makin lebar pintunya dibuka, makin [besar] sudutnya.',uli:'ide',min:3,fx:[['slide','@1',1.2]]},
  {say:'Besar sudut diukur dengan satuan [derajat]. Lambangnya bulatan kecil di atas angka.',uli:'tulis',min:4,fx:[['pop','@6'],['chalk','@8',.8]]}],
  draw(k,t){const hx=280,hy=860,L=460,o=lerp(lerp(0,45,easeIO(k(0,'@2',1.6))),120,easeIO(k(1,'@1',1.4)));
   line(120,hy,960,hy,k(0,0,.8),C.w,10);for(let i=0;i<9;i++)line(150+i*95,hy,120+i*95,hy+36,k(0,.4+i*.04,.2),C.dim,5);
   const a=RAD(o);if(k(0,'@2',.2)>0){line(hx,hy,hx+L*Math.cos(a),hy-L*Math.sin(a),1,C.o,24);dot(hx,hy,16,C.y);if(o>3){stroke(C.y,8);g.beginPath();g.arc(hx,hy,140,0,-a,true);g.stroke()}}
   txt('pintu',hx+(L+70)*Math.cos(a),hy-(L+70)*Math.sin(a)+14,44,C.o,k(0,'@3',.4));txt('dinding',820,hy+90,44,C.w,k(0,.6,.4));
   popAt(k(0,'@11',.4),hx+190*Math.cos(a/2),hy-190*Math.sin(a/2),()=>txt('sudut',0,0,48,C.y));
   txt(Math.round(o)+'°',760,520,140,C.y,k(2,'@6',.5));txt('derajat',760,640,56,C.w,k(2,'@8',.5))}},
 {label:'Jenis-jenis sudut',beats:[
  {say:'Kalau kedua garis berimpit, besarnya [nol] derajat.',uli:'hitung',min:2.8,fx:[['chalk',0,1]]},
  {say:'Kurang dari sembilan puluh derajat, namanya sudut [lancip].',uli:'ide',min:3.2,fx:[['slide',.2,1],['pop','@7']]},
  {say:'Tepat sembilan puluh derajat, namanya sudut [siku-siku]. Tandanya kotak kecil.',uli:'ide',min:3.6,fx:[['slide',.2,1],['pop','@5'],['chalk','@8',.5]]},
  {say:'Antara sembilan puluh dan seratus delapan puluh derajat, namanya sudut [tumpul].',uli:'ide',min:3.6,fx:[['slide',.2,1],['pop','@11']]},
  {say:'Seratus delapan puluh derajat membentuk garis lurus. Itu sudut [lurus].',uli:'hitung',min:3.4,fx:[['slide',.2,1],['pop','@9']]},
  {say:'Lebih dari seratus delapan puluh derajat, namanya sudut [refleks].',uli:'ide',min:3.4,fx:[['slide',.2,1.2],['pop','@8']]},
  {say:'Satu putaran penuh, tiga ratus enam puluh derajat. Itu sudut [penuh].',uli:'sorak',min:3.4,fx:[['slide',.2,1.2],['ding','@9'],['sparkle','@9+.2']]}],
  draw(k,t){let d=0;SUDT.forEach((v,b)=>{if(b)d=lerp(d,v,easeIO(k(b,.2,1.3)))});const cx=470,cy=720;arm(cx,cy,330,d,k(0,0,.8),angType(d)[1]);
   const [nm,col]=angType(d);txt(Math.round(d)+'°',540,1170,130,col,k(0,.6,.4));if(k(1,.2,.01)>0||d>0)txt(nm==='nol'?'':'sudut '+nm,540,1290,70,col,1)}},
 {label:'Mengukur dengan busur',beats:[
  {say:'Untuk mengukur sudut, kita pakai [busur derajat].',uli:'tulis',min:3,fx:[['chalk',0,1.6]]},
  {say:'Letakkan titik tengah busur tepat di [titik sudut].',uli:'ide',min:3,fx:[['pop','@4']]},
  {say:'Garis pertama harus lurus dengan angka [nol].',uli:'ide',min:2.8,fx:[['chalk','@1',.8]]},
  {say:'Lalu baca angka yang dilewati garis kedua. Ini [enam puluh] derajat!',uli:'sorak',min:3.6,fx:[['chalk','@2',.8],['ding','@8'],['sparkle','@8+.2']]}],
  draw(k,t){const cx=540,cy=980,R=390;protractor(cx,cy,R,k(0,0,1.8));
   const pc=k(1,'@4',.4);if(pc>0){g.globalAlpha=pc*(.6+.4*Math.sin(t*6));circ(cx,cy,30,1,C.y,6);g.globalAlpha=1;dot(cx,cy,12,C.y)}
   line(cx,cy,cx+R+60,cy,k(2,'@1',.6),C.p,10);ell(cx+R-80,cy-40,48,40,k(2,'@5',.4),C.p,6);
   const a=RAD(60);line(cx,cy,cx+(R+60)*Math.cos(a),cy-(R+60)*Math.sin(a),k(3,'@2',.6),C.p,10);ell(cx+(R-80)*Math.cos(a),cy-(R-80)*Math.sin(a)-14,52,44,k(3,'@8',.4),C.y,7);
   txt('60°',300,520,120,C.y,k(3,'@8',.4))}},
 {label:'Sudut pada jam',beats:[
  {say:'Jam juga punya sudut! Satu putaran jam adalah tiga ratus enam puluh derajat.',uli:'ide',min:4,fx:[['chalk',0,1.4],['tick','@4',1.5]]},
  {say:'Ada dua belas angka, jadi jarak antar angka adalah [tiga puluh] derajat.',uli:'hitung',min:4,fx:[['chalk','@8',.8],['pop','@9']]},
  {say:'Pukul tiga: jarum panjang di dua belas, jarum pendek di tiga.',uli:'hitung',min:3.4,fx:[['slide',.3,1],['click','@8']]},
  {say:'Jaraknya tiga angka. Tiga kali tiga puluh, sama dengan [sembilan puluh] derajat. Siku-siku!',uli:'sorak',min:4.4,fx:[['click','@0'],['click','@0+.3'],['click','@0+.6'],['chalk','@3',1],['ding','@8'],['sparkle','@10']]}],
  draw(k,t){const cx=540,cy=700,R=300,hd=lerp(300,90,easeIO(k(2,.3,1.2)));clockFace(cx,cy,R,k(0,0,1.2),k(2,.3,.01)>0?hd:300,0);
   const s=k(1,'@8',.5);if(s>0){stroke(C.y,10);g.beginPath();g.arc(cx,cy,R+30,RAD(-90),RAD(-90)+RAD(30)*s);g.stroke();txt('30°',cx+150,cy-R-40,52,C.y,s)}
   txt('360° : 12 = 30°',540,1160,66,C.w,k(1,'@8',.9));
   const q=k(3,0,1);if(q>0){stroke(C.g,10);g.beginPath();g.arc(cx,cy,110,RAD(-90),RAD(-90)+RAD(90)*q);g.stroke()}
   txt('3 × 30° = 90°',540,1270,72,C.g,k(3,'@3',1))}},
 {label:'Ringkasan',beats:[
  {say:'Lancip kurang dari sembilan puluh. Siku-siku tepat sembilan puluh. Tumpul di antara sembilan puluh dan seratus delapan puluh.',uli:'baca',min:5,fx:[['pop',0],['pop','@5'],['pop','@10']]},
  {say:'Lurus seratus delapan puluh. Refleks lebih dari itu. Penuh tiga ratus enam puluh.',uli:'baca',min:4.4,fx:[['pop',0],['pop','@3'],['pop','@7']]}],
  draw(k,t){txt('Ingat!',540,300,96,C.y,k(0,0,.5));
   [['lancip','< 90°',C.g,40,0,0],['siku-siku','= 90°',C.b,90,0,'@5'],['tumpul','90°–180°',C.o,135,0,'@10'],['lurus','= 180°',C.y,180,1,0],['refleks','180°–360°',C.p,250,1,'@3'],['penuh','= 360°',C.y,360,1,'@7']].forEach(([n,r,col,d,b,w],i)=>{const p=k(b,w,.5),y=470+i*140;if(p<=0)return;g.save();g.globalAlpha=clamp(p*2);
    g.save();g.translate(170,y);g.scale(.32,.32);arm(0,0,200,d,1,col,70);g.restore();txt(n,290,y+10,56,col,1,'left');txt(r,700,y+10,50,C.w,1,'left');g.restore()})}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Pukul [dua], berapa derajat sudut terkecil antara kedua jarum?',uli:'ide',min:4,fx:[['pop',0],['tick','@2',1],['hmm','@10']]},
  {say:'Hitung jarak angkanya, lalu kalikan tiga puluh. Ayo, mulai!',uli:'sorak',min:3,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   clockFace(540,760,260,k(0,'@1',1),60,0);qmark(880,560,130,k(0,'@10',.4),t);
   txt('Jawab di soal berikutnya!',540,1180,62,C.w,k(1,.6,1));stars(540,300,250,k(1,.2,.5),t)}}]};


/* ===== Siklus makhluk hidup · IPAS Kelas 3 (vektor/sains) ===== */
function leafV(x,y,s,rot,p){popAt(p,x,y,()=>{g.rotate(rot);g.scale(s,s);g.beginPath();g.ellipse(0,0,110,52,0,0,TAU);g.fillStyle='#69db7c';g.fill();stroke('#2b8a3e',5);g.stroke();line(-100,0,100,0,1,'#2b8a3e',4);for(let i=-2;i<=2;i++){line(i*35,0,i*35+22,-30,1,'#2b8a3e',3);line(i*35,0,i*35+22,30,1,'#2b8a3e',3)}})}
function eggs(x,y,n,p){for(let i=0;i<n;i++)popAt(clamp(p*n-i),x+(i-(n-1)/2)*30,y+(i%2)*10,()=>fcirc(0,0,13,'#fff3bf','#e0a800',4))}
function cater(x,y,s,t,p,dir=1){popAt(p,x,y,()=>{g.scale(s*dir,s);for(let i=5;i>=0;i--){const cx=-i*34,cy=Math.sin(t*6+i*.9)*6;fcirc(cx,cy,i?24:30,i%2?'#8ce99a':'#51cf66','#2b8a3e',4);if(i&&i<5){line(cx-6,cy+22,cx-10,cy+36,1,'#2b8a3e',4);line(cx+6,cy+22,cx+10,cy+36,1,'#2b8a3e',4)}}
  const hy=Math.sin(t*6)*6;line(0,hy-28,-10,hy-52,1,'#2b8a3e',4);line(12,hy-26,18,hy-50,1,'#2b8a3e',4)})}
function pupa(x,y,s,t,p){popAt(p,x,y,()=>{g.scale(s,s);line(0,-110,0,-60,1,'#8d6e63',5);line(-60,-110,60,-110,1,'#8d6e63',10);g.rotate(Math.sin(t*2)*.08);g.beginPath();g.moveTo(0,-62);g.bezierCurveTo(48,-40,44,50,0,80);g.bezierCurveTo(-44,50,-48,-40,0,-62);g.fillStyle='#a9e34b';g.fill();stroke('#5c940d',5);g.stroke();line(-22,-10,22,-4,1,'#5c940d',3);line(-24,20,24,26,1,'#5c940d',3)})}
function bfly(x,y,s,t,p){popAt(p,x,y,()=>{g.scale(s,s);const f=.55+.45*Math.abs(Math.sin(t*5));[[-1],[1]].forEach(([d])=>{g.save();g.scale(d*f,1);g.beginPath();g.ellipse(48,-36,56,44,-.5,0,TAU);g.fillStyle='#ff922b';g.fill();stroke('#d9480f',5);g.stroke();
   g.beginPath();g.ellipse(40,34,38,32,.5,0,TAU);g.fillStyle='#cc5de8';g.fill();stroke('#862e9c',5);g.stroke();dot(58,-40,10,'#fff');dot(40,36,7,'#fff');g.restore()});
  g.beginPath();g.ellipse(0,0,10,48,0,0,TAU);g.fillStyle='#343a40';g.fill();line(-4,-44,-24,-80,1,'#343a40',4);line(4,-44,24,-80,1,'#343a40',4);dot(-24,-80,5,'#343a40');dot(24,-80,5,'#343a40')})}
function hopper(x,y,s,t,p,adult){popAt(p,x,y,()=>{g.scale(s,s);const b=Math.sin(t*4)*3;line(-20,10+b,-60,-34,1,'#2f9e44',7);line(-60,-34,-90,30,1,'#2f9e44',6);line(20,14+b,30,40,1,'#2f9e44',5);line(0,14+b,-4,40,1,'#2f9e44',5);
  g.beginPath();g.ellipse(0,b,70,24,0,0,TAU);g.fillStyle='#82c91e';g.fill();stroke('#2f9e44',4);g.stroke();
  if(adult){g.beginPath();g.ellipse(-10,b-12,62,16,-.12,0,TAU);g.fillStyle='rgba(216,245,162,.95)';g.fill();stroke('#5c940d',3);g.stroke()}
  fcirc(72,b-6,24,'#94d82d','#2f9e44',4);line(78,b-28,120,b-70,1,'#2f9e44',3);line(70,b-28,96,b-76,1,'#2f9e44',3)})}
function cycArrow(cx,cy,R,a0,a1,p,col){if(p<=0)return;const pts=[];for(let i=0;i<=24;i++){const a=RAD(lerp(a0,a1,i/24));pts.push([cx+R*Math.cos(a),cy+R*Math.sin(a)])}poly(pts,p,col,9);if(p>=.98){const a=RAD(a1),dx=-Math.sin(a),dy=Math.cos(a),ex=cx+R*Math.cos(a),ey=cy+R*Math.sin(a),h=26;poly([[ex-h*dx-h*.6*Math.cos(a),ey-h*dy-h*.6*Math.sin(a)],[ex,ey],[ex-h*dx+h*.6*Math.cos(a),ey-h*dy+h*.6*Math.sin(a)]],1,col,9)}}
const SK={cx:540,cy:760,R:320};
function stageAt(i){const a=RAD(-90+i*90);return[SK.cx+SK.R*Math.cos(a),SK.cy+SK.R*Math.sin(a)]}
VIDS.siklus3={title:'Siklus Makhluk Hidup',sub:'IPAS · Kelas 3',uli:'teropong',music:'sains',theme:'vector',audio:'vid/siklus3/',unit:{c:'k3',s:'ipas',t:'Siklus makhluk hidup'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Lihat ulat ini! Kalau sudah besar, ulat ini akan menjadi apa, ya?',uli:'teropong',min:3.6,fx:[['pop',.2],['pop',.6],['hmm','@9']]},
  {say:'Jawabannya: [kupu-kupu]! Kok bisa berubah sejauh itu?',uli:'ide',min:3.4,fx:[['whoosh','@0'],['pop','@1'],['sparkle','@1+.2'],['hmm','@4']]}],
  draw(k,t){const mv=k(0,.6,4);leafV(540,780,2.2,-.08,k(0,0,.5));cater(lerp(380,700,mv),760,1.4,t,k(0,.6,.4));
   qmark(800,500,130,k(0,'@9',.4),t,C.p);const b=k(1,'@1',.5);if(b>0){g.globalAlpha=clamp(b*2);bfly(800,480,1.5,t,b);g.globalAlpha=1;stars(800,480,180,k(1,'@1+.2',.5),t)}}},
 {label:'Siklus kupu-kupu',beats:[
  {say:'Semua berawal dari [telur] kecil di bawah daun.',uli:'teropong',min:3,fx:[['pop','@4'],['pop','@4+.2'],['pop','@4+.4'],['pop','@4+.6']]},
  {say:'Telur menetas menjadi [ulat]. Ulat makan daun terus sampai gemuk.',uli:'eksperimen',min:3.8,fx:[['slide',0,.5],['pop','@3'],['click','@6'],['click','@6+.3'],['click','@6+.6']]},
  {say:'Lalu ulat membungkus dirinya menjadi [kepompong].',uli:'ide',min:3,fx:[['slide',0,.5],['pop','@5']]},
  {say:'Beberapa hari kemudian, keluarlah [kupu-kupu] yang cantik!',uli:'sorak',min:3.2,fx:[['slide',0,.5],['pop','@5'],['sparkle','@5+.2']]},
  {say:'Kupu-kupu bertelur lagi, dan semuanya [berulang]. Inilah siklus hidup.',uli:'sorak',min:3.6,fx:[['slide',0,.5],['ding','@5'],['chalk','@6',.8]]}],
  draw(k,t){const st=['telur','ulat','kepompong','kupu-kupu'],cols=[C.y,C.g,'#5c940d',C.o];
   for(let i=0;i<4;i++){const [x,y]=stageAt(i),p=k(i,i?'@'+(i===2?5:i===3?5:3):'@4',.5);if(p<=0)continue;fcirc(x,y,118,'#fff',null);
    if(i===0){leafV(x,y+10,.9,-.1,1);eggs(x,y-4,4,clamp(p*1.2))}if(i===1)cater(x+50,y+10,.8,t,1);if(i===2)pupa(x,y+20,.9,t,1);if(i===3)bfly(x,y,.9,t,1);
    circ(x,y,118,1,cols[i],6);chip(x,y+(i===0?-160:160),st[i],cols[i],p,42)}
   cycArrow(SK.cx,SK.cy,SK.R,-90+26,0-26,k(1,'@3-.5',.5),C.w);cycArrow(SK.cx,SK.cy,SK.R,26,90-26,k(2,'@5-.5',.5),C.w);cycArrow(SK.cx,SK.cy,SK.R,90+26,180-26,k(3,'@5-.5',.5),C.w);cycArrow(SK.cx,SK.cy,SK.R,180+26,270-26,k(4,0,.5),C.w);
   const c=k(4,'@6',.6);if(c>0){popAt(c,SK.cx,SK.cy,()=>{txt('siklus',0,-10,56,C.b);txt('hidup',0,50,56,C.b)})}}},
 {label:'Metamorfosis',beats:[
  {say:'Perubahan bentuk tubuh seperti ini disebut [metamorfosis].',uli:'ide',min:3.2,fx:[['whoosh','@5'],['pop','@5+.3']]},
  {say:'Kupu-kupu melewati empat tahap, termasuk kepompong. Namanya metamorfosis [sempurna].',uli:'sorak',min:4.4,fx:[['pop',.4],['pop',.7],['pop',1],['pop',1.3],['ding','@10']]}],
  draw(k,t){popAt(k(0,'@5',.5),540,420,()=>{txt('METAMORFOSIS',0,0,96,C.p)});txt('= perubahan bentuk tubuh',540,520,50,C.w,k(0,'@5+.4',.6));
   const X=[150,400,650,900];X.forEach((x,i)=>{const p=k(1,.4+i*.3,.4);if(p<=0)return;fcirc(x,800,95,'#fff','rgba(43,53,80,.2)',4);if(i===0){leafV(x,810,.75,-.1,1);eggs(x,800,3,1)}if(i===1)cater(x+40,810,.62,t,1);if(i===2)pupa(x,820,.7,t,1);if(i===3)bfly(x,800,.72,t,1);if(i<3)arrow(x+100,800,x+150,800,1,C.w,6)});
   chip(540,1080,'metamorfosis sempurna',C.g,k(1,'@10',.5),50)}},
 {label:'Belalang berbeda',beats:[
  {say:'Belalang berbeda. Telurnya menetas menjadi [nimfa], yaitu belalang kecil tanpa sayap.',uli:'teropong',min:4.4,fx:[['pop',.2],['pop','@4'],['hop','@4+.5']]},
  {say:'Nimfa tumbuh dan berganti kulit, menjadi belalang [dewasa] yang bersayap.',uli:'eksperimen',min:3.8,fx:[['hop',.3],['pop','@7'],['sparkle','@8']]},
  {say:'Tanpa kepompong! Ini metamorfosis [tidak sempurna].',uli:'sorak',min:3.4,fx:[['erase','@0'],['ding','@4']]}],
  draw(k,t){const y=700,bub=(x,r,p)=>popAt(p,x,y,()=>fcirc(0,0,r,'#fff','rgba(43,53,80,.2)',4));bub(180,100,k(0,.2,.4));leafV(180,y+12,.75,-.1,k(0,.2,.4));eggs(180,y,3,k(0,.2,.6));chip(180,y+160,'telur',C.y,k(0,.2,.4),42);
   arrow(290,y,370,y,k(0,'@4',.4),C.w,7);bub(500,110,k(0,'@4',.4));hopper(490,y+10,.72,t,k(0,'@4',.4),false);chip(500,y+170,'nimfa',C.g,k(0,'@4+.3',.4),42);
   arrow(620,y,700,y,k(1,.3,.4),C.w,7);bub(860,130,k(1,'@7',.4));hopper(840,y+10,1,t,k(1,'@7',.4),true);chip(860,y+190,'dewasa',C.o,k(1,'@7+.3',.4),42);
   const nk=k(2,0,.5);if(nk>0){txt('kepompong',540,1110,52,C.dim,1);cross(540,1095,80,nk,C.p)}chip(540,1260,'metamorfosis tidak sempurna',C.p,k(2,'@4',.5),46)}},
 {label:'Ringkasan',beats:[
  {say:'Sempurna: telur, ulat, kepompong, kupu-kupu.',uli:'baca',min:3.4,fx:[['pop',0],['pop','@1'],['pop','@2'],['pop','@3'],['pop','@4']]},
  {say:'Tidak sempurna: telur, nimfa, dewasa. Tanpa kepompong.',uli:'baca',min:3.4,fx:[['pop',0],['pop','@2'],['pop','@3'],['pop','@4']]}],
  draw(k,t){txt('Ingat!',540,300,96,C.o,k(0,0,.5));chip(540,440,'sempurna',C.g,k(0,0,.4),44);
   [150,400,650,900].forEach((x,i)=>{const p=k(0,'@'+(i+1),.4);if(p<=0)return;fcirc(x,600,80,'#fff','rgba(43,53,80,.2)',4);if(i===0){leafV(x,608,.6,-.1,1);eggs(x,600,3,1)}if(i===1)cater(x+32,608,.5,t,1);if(i===2)pupa(x,616,.58,t,1);if(i===3)bfly(x,600,.6,t,1)});
   chip(540,840,'tidak sempurna',C.p,k(1,0,.4),44);
   [250,540,830].forEach((x,i)=>{const p=k(1,'@'+(i+2),.4);if(p<=0)return;fcirc(x,1010,85,'#fff','rgba(43,53,80,.2)',4);if(i===0){leafV(x,1018,.6,-.1,1);eggs(x,1010,3,1)}if(i===1)hopper(x-8,1016,.55,t,1,false);if(i===2)hopper(x-14,1016,.62,t,1,true)})}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Urutkan metamorfosis kupu-kupu. Mana yang [pertama]?',uli:'ide',min:3.6,fx:[['pop',0],['pop','@2'],['pop','@2+.2'],['pop','@2+.4'],['pop','@2+.6'],['hmm','@7']]},
  {say:'Ingat siklusnya, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,360);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   [[3,280,620],[1,800,620],[0,280,960],[2,800,960]].forEach(([i,x,y],j)=>{const p=k(0,'@2+'+(j*.2),.4);if(p<=0)return;fcirc(x,y,120,'#fff','rgba(43,53,80,.25)',4);if(i===0){leafV(x,y+8,.8,-.1,1);eggs(x,y,3,1)}if(i===1)cater(x+45,y+10,.72,t,1);if(i===2)pupa(x,y+18,.8,t,1);if(i===3)bfly(x,y,.82,t,1)});
   qmark(540,790,130,k(0,'@7',.4),t,C.p);txt('Jawab di soal berikutnya!',540,1250,58,C.w,k(1,.6,1));stars(540,320,250,k(1,.2,.5),t)}}]};


/* ===== Gaya sinematik (luar angkasa) ===== */
function starfield(t){for(let i=0;i<230;i++){const x=hash(i*3.1)*W,y=hash(i*7.7)*H,r=hash(i*1.3)<.88?1.6+hash(i)*1.4:2.8+hash(i)*1.6,a=.35+.65*Math.abs(Math.sin(t*(.4+hash(i*5)*1.4)+i));g.globalAlpha=a;dot(x+Math.sin(t*.05+i)*2,y,r,i%9?'#e9ecf5':'#ffe8a3')}g.globalAlpha=1}
function cam(cx,cy,z,fn){g.save();g.translate(540,760);g.scale(z,z);g.translate(-cx,-cy);fn();g.restore()}
function sun(x,y,r,t,p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);const pr=1+.03*Math.sin(t*2);let gr=g.createRadialGradient(x,y,r*.6,x,y,r*2.6*pr);gr.addColorStop(0,'rgba(255,200,80,.55)');gr.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.6*pr,0,TAU);g.fill();
  gr=g.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);gr.addColorStop(0,'#fffbe6');gr.addColorStop(.45,'#ffd43b');gr.addColorStop(1,'#f76707');g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.restore()}
const LAND=[[0,.35,.55,.35],[1.2,-.2,.45,.5],[2.3,.5,.6,.25],[3.4,-.35,.35,.4],[4.4,.15,.7,.3],[5.4,-.55,.4,.2],[0.6,-.7,.5,.18]];
function earth(x,y,r,rot,light,p=1,night=.82){if(p<=0)return;g.save();g.globalAlpha=clamp(p);g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();
  let gr=g.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);gr.addColorStop(0,'#4dabf7');gr.addColorStop(1,'#0b3d91');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);
  LAND.forEach(([lon,lat,rx,ry])=>{const a=lon+rot,c=Math.cos(a);if(c<=-.15)return;const sx=x+r*Math.sin(a)*Math.cos(lat),sy=y-r*Math.sin(lat);g.beginPath();g.ellipse(sx,sy,Math.max(2,r*rx*Math.max(.05,c)),r*ry,0,0,TAU);g.fillStyle='#51cf66';g.fill();g.beginPath();g.ellipse(sx-r*rx*.2*c,sy-r*ry*.2,r*rx*.45*Math.max(.05,c),r*ry*.4,0,0,TAU);g.fillStyle='#8ce99a';g.fill()});
  g.globalAlpha=.25*clamp(p);for(let i=0;i<5;i++){const a=rot*1.3+i*1.3,c=Math.cos(a);if(c<0)continue;g.beginPath();g.ellipse(x+r*Math.sin(a)*.9,y-r*(.6-i*.3),r*.35*c,r*.06,0,0,TAU);g.fillStyle='#fff';g.fill()}g.globalAlpha=clamp(p);
  const lx=Math.cos(light),ly=Math.sin(light);gr=g.createLinearGradient(x+lx*r,y+ly*r,x-lx*r,y-ly*r);gr.addColorStop(0,'rgba(2,4,14,0)');gr.addColorStop(.46,'rgba(2,4,14,0)');gr.addColorStop(.56,`rgba(2,4,14,${night})`);gr.addColorStop(1,`rgba(2,4,14,${night+.08})`);g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);g.restore();
  stroke('rgba(116,192,252,.55)',Math.max(2,r*.03));g.beginPath();g.arc(x,y,r+r*.015,0,TAU);g.stroke();g.restore()}
function planet(x,y,r,c1,c2,p=1,ring,bands){if(p<=0)return;g.save();g.globalAlpha=clamp(p);if(ring){stroke('rgba(240,220,170,.7)',r*.12);g.beginPath();g.ellipse(x,y,r*1.9,r*.5,-.25,Math.PI,TAU);g.stroke()}
  const gr=g.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
  if(bands){g.save();g.beginPath();g.arc(x,y,r,0,TAU);g.clip();g.globalAlpha=.35*clamp(p);[-.5,-.15,.2,.5].forEach((b,i)=>{g.fillStyle=i%2?'#a0522d':'#f4e1c1';g.fillRect(x-r,y+b*r,2*r,r*.14)});g.restore()}
  if(ring){stroke('rgba(240,220,170,.7)',r*.12);g.beginPath();g.ellipse(x,y,r*1.9,r*.5,-.25,0,Math.PI);g.stroke()}g.restore()}
function glowTxt(s,x,y,size,col,p,align='center'){if(p<=0)return;g.save();g.shadowColor=col;g.shadowBlur=24;txt(s,x,y,size,col,p,align);g.restore()}
const PLN=[['Merkurius',260,16,'#ced4da','#868e96'],['Venus',410,28,'#ffe8cc','#e8590c'],['Bumi',570,30,'#74c0fc','#1864ab'],['Mars',720,22,'#ffa8a8','#c92a2a'],['Jupiter',980,88,'#ffe3bf','#b35c1e',0,1],['Saturnus',1300,70,'#fff3bf','#c9a227',1],['Uranus',1590,46,'#c5f6fa','#3bc9db'],['Neptunus',1830,44,'#a5d8ff','#1c7ed6']];
VIDS.bumi6={title:'Kok Bisa Ada Siang dan Malam?',sub:'IPAS · Kelas 6 · 3D',uli:'teropong',music:'sains',theme:'cinema',cap:'chunk',need3d:true,audio:'vid/bumi6/',unit:{c:'k6',s:'ipas',t:'Bumi dan antariksa'},scenes:[
 {label:'Pertanyaan',beats:[
  {say:'Kok bisa ada [siang] dan [malam]?',uli:'teropong',min:4,fx:[['whoosh',.2]]},
  {say:'Dan kenapa satu tahun lamanya [tiga ratus enam puluh lima] hari?',uli:'hmm',min:5,fx:[['hmm','@9']]},
  {say:'Ayo kita terbang ke [luar angkasa]!',uli:'sorak',min:3.5,fx:[['whoosh','@3',2]]}],
  draw(k,t){starfield(t);const S=b6earth();const z=easeIO(k(2,'@3',2.5));b6spin(S,.2*t);V3D.orbit(S,lerp(25,0,z),lerp(8,12,z),lerp(5.2,8.8,z));d3s(S);sunGlow(-60,760,170,1);
   glowTxt('SIANG?',260,420,64,C.y,k(0,'@3',.5));glowTxt('MALAM?',820,420,64,C.b,k(0,'@5',.5));glowTxt('365 hari?',540,1240,76,C.y,k(1,'@4',.6))}},
 {label:'Rotasi',beats:[
  {say:'Bumi selalu [berputar] pada porosnya. Namanya [rotasi].',uli:'teropong',min:5,fx:[['whoosh',.2],['pop','@6']]},
  {say:'Satu kali putaran lamanya [dua puluh empat jam]: satu hari.',uli:'hitung',min:6,fx:[['tick','@5',3.5],['ding','@8']]},
  {say:'Lihat titik merah: itu Indonesia. Saat menghadap matahari, [siang]. Saat membelakangi, [malam].',uli:'ide',min:8,fx:[['pop','@9'],['pop','@12']]},
  {say:'Bumi berputar dari barat ke timur. Jadi matahari terbit dari [timur].',uli:'sorak',min:5.5,fx:[['ding','@10']]}],
  draw(k,t){starfield(t);const S=b6earth();const c=easeIO(k(1,'@5',3.5));let sp=.22*t+TAU*c;const w2=easeIO(k(2,0,1.2));if(w2>0){const tg=lerp(-2.4,-.5,easeIO(k(2,'@10',2.2)))+k(3,0,10)*2.2;let b=sp%TAU;b=b-TAU*Math.round((b-tg)/TAU);sp=lerp(b,tg,w2)}b6spin(S,sp);S.axis.visible=k(0,'@3',.1)>0;S.pin.visible=k(2,0,.1)>0;V3D.orbit(S,0,10,8.8);d3s(S);sunGlow(-60,760,170,1);
   glowTxt('ROTASI',540,1240,92,C.y,k(0,'@6',.5));if(k(1,'@5',.1)>0&&k(2,0,.1)<=0)glowTxt(Math.round(c*24)+' jam',540,300,90,C.y,1);
   if(S.pin.visible){const pw=new V3D.THREE.Vector3();S.scene.updateMatrixWorld(true);S.pin.getWorldPosition(pw);const day=pw.x<-.02,front=pw.z>-.1;const[x,y]=V3D.proj(S,[pw.x,pw.y,pw.z],RS);
    if(front){spot(x,y,80,.35*k(2,'@3',.4));glowTxt(day?'SIANG':'MALAM',x,y-70,58,day?'#fff3bf':C.b,k(2,'@5',.4))}glowTxt('cahaya matahari →',250,300,40,'#ffe066',k(2,'@9',.5))}
   const d=k(3,0,.6);if(d>0){glowTxt('barat',230,760,46,C.w,d);glowTxt('timur',850,760,46,C.w,d);arrow(380,1090,700,1090,d,C.o,10)}}},
 {label:'Revolusi',beats:[
  {say:'Sambil berputar, bumi juga [mengelilingi] matahari. Namanya [revolusi].',uli:'teropong',min:6,fx:[['whoosh',.2],['pop','@7']]},
  {say:'Satu putaran penuh: tiga ratus enam puluh lima seperempat hari. Itulah [satu tahun].',uli:'hitung',min:7,fx:[['tick','@0',5],['ding','@10']]},
  {say:'Poros bumi [miring]. Jadi bagian bumi yang condong ke matahari bergantian. Itu sebabnya [musim] berganti.',uli:'ide',min:8,fx:[['pop','@3'],['pop','@14']]}],
  draw(k,t){starfield(t);const S=b6orb();const dd=k(1,0,6);const ph=TAU*(.06*t*0+dd)+(k(2,0,.1)>0?TAU*k(2,0,7):0);b6place(S,ph,t);V3D.orbit(S,0,lerp(28,40,k(0,0,3)),25);d3s(S);
   const[sx,sy]=V3D.proj(S,[0,0,0],RS);sunGlow(sx,sy,110,1);glowTxt('REVOLUSI',540,1250,88,C.y,k(0,'@7',.5));if(dd>0&&k(2,0,.1)<=0)glowTxt(Math.round(dd*365)+' hari',540,300,90,C.y,1);
   if(k(1,'@10',.1)>0&&k(2,0,.1)<=0)glowTxt('= 1 tahun',540,400,60,'#fff3bf',k(1,'@10',.5));
   if(k(2,'@3',.1)>0){const ep=S.earthG.position;const[x,y]=V3D.proj(S,[ep.x,ep.y,ep.z],RS);glowTxt('poros miring',x,y-90,44,C.w,k(2,'@3',.5))}glowTxt('MUSIM berganti',540,300,70,C.y,k(2,'@14',.5))}},
 {label:'Tahun kabisat',beats:[
  {say:'Sisa [seperempat] hari setiap tahun dikumpulkan.',uli:'hitung',min:4.5,fx:[['pop','@1']]},
  {say:'Empat kali seperempat, jadi [satu hari]. Setiap empat tahun ada tahun [kabisat]: tiga ratus enam puluh enam hari.',uli:'ide',min:8,fx:[['slide','@0',1.5],['ding','@5'],['tada','@11']]}],
  draw(k,t){starfield(t);const m=easeIO(k(1,0,1.6));[0,1,2,3].forEach(i=>{const p=k(0,'@1+'+(i*.4),.4);if(p<=0)return;const x=lerp(180+i*240,540,m),y=lerp(640,640,m);g.save();g.globalAlpha=clamp(p*2);g.translate(x,y);g.fillStyle=['#ffd43b','#ffa94d','#ff8787','#74c0fc'][i];g.beginPath();g.moveTo(0,0);g.arc(0,0,150,-Math.PI/2+i*Math.PI/2,i*Math.PI/2);g.closePath();g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.stroke();g.restore();
    glowTxt('tahun '+(i+1),180+i*240,820,40,C.w,p*(1-m));glowTxt('+¼',180+i*240,500,52,C.y,p*(1-m))});
   glowTxt('= 1 hari',540,850,70,C.y,k(1,'@5',.5));glowTxt('KABISAT',540,1060,96,C.y,k(1,'@11',.5));glowTxt('366 hari',540,1180,70,'#fff3bf',k(1,'@11',.5))}},
 {label:'Tata surya',beats:[
  {say:'Bumi hanyalah satu dari [delapan] planet yang mengelilingi matahari.',uli:'teropong',min:6,fx:[['whoosh',.2],['pop','@5']]},
  {say:'Yang paling dekat dengan matahari: [Merkurius].',uli:'ide',min:4.5,fx:[['pop','@6']]},
  {say:'Yang paling besar: [Yupiter], raksasa gas bergaris-garis.',uli:'ide',min:5,fx:[['pop','@4']]}],
  draw(k,t){starfield(t);const S=b6ts();S.step(t);V3D.orbit(S,0,lerp(55,38,easeIO(k(0,0,4))),lerp(46,36,easeIO(k(0,0,4))));d3s(S);const[sx,sy]=V3D.proj(S,[0,0,0],RS);sunGlow(sx,sy,70,1);
   S.P.forEach((p,i)=>{const v=p.m.position,[x,y]=V3D.proj(S,[v.x,v.y,v.z],RS);glowTxt(p.n,x,y-26-p.r*60,30,'rgba(233,236,245,.85)',k(0,'@5',.6))});
   const hl=(i,p)=>{if(p<=0)return;const v=S.P[i].m.position,[x,y]=V3D.proj(S,[v.x,v.y,v.z],RS);spot(x,y,i===4?90:55,p*(.9));};hl(0,k(1,'@6',.4)*(1-k(2,0,.3)));hl(4,k(2,'@4',.4));
   glowTxt('8 PLANET',540,1250,80,C.y,k(0,'@5',.5)*(1-k(1,0,.3)));glowTxt('MERKURIUS: terdekat',540,1250,58,C.y,k(1,'@6',.5)*(1-k(2,0,.3)));glowTxt('YUPITER: terbesar',540,1250,62,C.y,k(2,'@4',.5))}},
 {label:'Bonus: galaksi',beats:[
  {say:'Kita terbang lebih jauh lagi...',uli:'teropong',min:4,fx:[['whoosh',0,3]]},
  {say:'Matahari ternyata hanya [satu bintang] di galaksi [Bima Sakti].',uli:'ide',min:6,fx:[['sparkle','@5'],['pop','@8']]},
  {say:'Bima Sakti berisi [ratusan miliar] bintang! Semuanya ciptaan Allah. [Masyaallah].',uli:'sorak',min:7,fx:[['sparkle','@3'],['tada','@8']]}],
  draw(k,t){starfield(t);const S=b6gal();const z=easeIO(k(0,0,4)*.5+k(1,0,4)*.5);S.G.rotation.y=t*.03;V3D.orbit(S,20,lerp(30,58,z),lerp(5,26,z),S.mk(z));d3s(S);
   const m=S.sunM.getWorldPosition(new V3D.THREE.Vector3()),[x,y]=V3D.proj(S,[m.x,m.y,m.z],RS);if(k(1,'@5',.1)>0){spot(x,y,60,.5*(1-k(2,0,.4)));glowTxt('Matahari kita di sini',clamp(x,300,780),y-80,44,C.y,k(1,'@5',.5)*(1-k(2,0,.4)))}
   glowTxt('BIMA SAKTI',540,300,96,C.y,k(1,'@8',.6));glowTxt('ratusan miliar bintang',540,1250,58,'#fff3bf',k(2,'@3',.5))}},
 {label:'Ringkasan',beats:[
  {say:'[Rotasi]: bumi berputar pada porosnya, dua puluh empat jam, membuat siang dan malam.',uli:'baca',min:7,fx:[['pop',0]]},
  {say:'[Revolusi]: bumi mengelilingi matahari, satu tahun, membuat musim berganti.',uli:'baca',min:6.5,fx:[['pop',0]]}],
  draw(k,t){starfield(t);[['ROTASI','berputar pada poros','24 jam → siang & malam',0],['REVOLUSI','mengelilingi matahari','1 tahun → musim berganti',1]].forEach(([a,b,c,i])=>{const p=k(i,0,.5);if(p<=0)return;const y=480+i*430;g.save();g.globalAlpha=p;frect(110,y-170,860,340,36,'rgba(20,30,60,.78)',i?'#74c0fc':'#ffd43b',6);glowTxt(a,540,y-60,84,i?C.b:C.y,1);txt(b,540,y+30,48,'#e9ecf5',1,'center',800);txt(c,540,y+110,48,'#fff3bf',1,'center',900);g.restore()})}},
 {label:'Tantangan',beats:[{say:'Tantangan! Perputaran bumi pada porosnya disebut [apa]? Jawab di soal berikutnya.',uli:'sorak',min:6,fx:[['pop',0]]}],
  draw(k,t){starfield(t);glowTxt('TANTANGAN!',540,600,96,C.y,k(0,0,.5));glowTxt('bumi berputar pada porosnya = … ?',540,760,48,'#e9ecf5',k(0,'@3',.5))}}]};
const RS=[0,150,1080,1296];function d3s(S){g.drawImage(V3D.render(S),RS[0],RS[1],RS[2],RS[3])}
function sunGlow(x,y,r,p=1){g.save();g.globalAlpha*=p;g.globalCompositeOperation='lighter';g.fillStyle=RGa(x,y,r*.2,r*3,[[0,'rgba(255,214,102,.8)'],[.35,'rgba(255,170,50,.28)'],[1,'rgba(255,140,0,0)']]);g.beginPath();g.arc(x,y,r*3,0,TAU);g.fill();g.restore()}
function b6earth(){return V3D.get('b6earth',S=>{const T=V3D.THREE;S.light.position.set(-60,0,0);const tilt=new T.Group();tilt.rotation.z=-23.5*Math.PI/180;const e=V3D.planetMesh('bumi',1.3);tilt.add(e);
  const ax=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0,-1.9,0),new T.Vector3(0,1.9,0)]),new T.LineDashedMaterial({color:0xe9ecf5,dashSize:.12,gapSize:.08}));ax.computeLineDistances();tilt.add(ax);
  const pin=new T.Mesh(new T.SphereGeometry(.11,16,12),new T.MeshBasicMaterial({color:0xff2d2d}));pin.position.copy(V3D.lonlat(107,-6.2,1.31));e.add(pin);S.scene.add(tilt);return{earth:e,axis:ax,pin}},V3D.spaceRig)}
function b6spin(S,a){S.earth.rotation.y=a-107*Math.PI/180}
function b6orb(){return V3D.get('b6orb',S=>{const T=V3D.THREE;S.light.position.set(0,0,0);const sun=V3D.planetMesh('matahari',1.1);S.scene.add(sun,V3D.orbitLine(4.6));const eg=new T.Group();const tilt=new T.Group();tilt.rotation.z=-23.5*Math.PI/180;const e=V3D.planetMesh('bumi',.6);tilt.add(e);
  const ax=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0,-1,0),new T.Vector3(0,1,0)]),new T.LineBasicMaterial({color:0xe9ecf5}));tilt.add(ax);eg.add(tilt);S.scene.add(eg);return{earthG:eg,e}},()=>V3D.spaceRig(.1))}
function b6place(S,ph,t){S.earthG.position.set(Math.cos(ph)*4.6,0,-Math.sin(ph)*4.6);S.e.rotation.y=t*2}
function b6ts(){return V3D.get('b6ts',S=>{S.light.position.set(0,0,0);S.scene.add(V3D.planetMesh('matahari',1));const D=[['Merkurius','merkurius',1.7,.12,4.1],['Venus','venus',2.3,.2,1.6],['Bumi','bumi',3,.22,1],['Mars','mars',3.7,.16,.53],['Yupiter','yupiter',5.2,.6,.084],['Saturnus','saturnus',6.7,.5,.034],['Uranus','uranus',7.9,.33,.012],['Neptunus','neptunus',9,.32,.006]];
  const P=D.map(([n,id,r,s,w],i)=>{const m=V3D.planetMesh(id,s);S.scene.add(m,V3D.orbitLine(r,0x8ea0c8,.35));return{n,m,r:s,d:r,w,a0:-.45-i*.2}});return{P,step:t=>P.forEach(p=>{const a=p.a0+t*p.w*.06;p.m.position.set(Math.cos(a)*p.d,0,-Math.sin(a)*p.d);p.m.rotation.y=t})}},()=>V3D.spaceRig(.45))}
function b6gal(){return V3D.get('b6gal',S=>{const T=V3D.THREE;const G=new T.Group();G.add(V3D.galaxy(9000,10));const sm=new T.Sprite(new T.SpriteMaterial({map:V3D.dotTex(),color:0xffe066,depthWrite:false}));sm.scale.set(.5,.5,.5);const a=2.2,r=6.4;sm.position.set(Math.cos(a)*r,0,Math.sin(a)*r);G.add(sm);S.scene.add(G);
  return{G,sunM:sm,mk:z=>{const p=sm.getWorldPosition(new T.Vector3());return[p.x*(1-z),0,p.z*(1-z)]}}},()=>V3D.spaceRig(1))}
/* ===== Narasi iklan (bukan video pelajaran; dipakai untuk video promosi MP4) ===== */
/* ===== Pendidikan Pancasila Kelas 3: Ayo mengenal Pancasila (vektor, tanpa tokoh bergambar) ===== */
function star5(r,col){g.beginPath();for(let i=0;i<10;i++){const rr2=i%2?r*.42:r,a=-Math.PI/2+i*Math.PI/5;g.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2)}g.closePath();g.fillStyle=col;g.fill()}
function silaSym(i,x,y,s,p){/* lambang sila ke-(i+1) di lingkaran berwarna, s = skala (1 → jari-jari 170) */popAt(p,x,y,()=>{g.scale(s,s);const R=170,bg=['#212529','#c92a2a','#fff','#c92a2a','#fff'][i];fcirc(0,0,R,bg,i===2||i===4?'#2b3550':'#2b3550',8);
 if(i===0){g.save();g.shadowColor='#ffd43b';g.shadowBlur=30;star5(120,'#ffd43b');g.restore()}
 if(i===1){for(let j=0;j<12;j++){const a=j*TAU/12,cx=Math.cos(a)*100,cy=Math.sin(a)*100;g.save();g.translate(cx,cy);g.rotate(a);stroke('#ffd43b',11);g.beginPath();if(j%2)g.arc(0,0,22,0,TAU);else rr(g,-16,-26,32,52,12);g.stroke();g.restore()}}
 if(i===2){frect(-16,10,32,120,8,'#8d6e63');for(let j=0;j<6;j++)line(-70+j*28,10,-74+j*28,110,1,'#8d6e63',5);[[-70,-20,62],[70,-20,62],[0,-60,80],[-40,-90,55],[45,-90,55],[0,0,70]].forEach(([a,b,r])=>fcirc(a,b,r,'#2f9e44',null));[[-20,-70,14],[40,-30,12],[-60,-10,10]].forEach(([a,b,r])=>fcirc(a,b,r,'#69db7c',null))}
 if(i===3){g.fillStyle='#111';g.beginPath();g.moveTo(-58,-40);g.quadraticCurveTo(-120,-60,-130,-120);g.quadraticCurveTo(-95,-80,-48,-78);g.lineTo(48,-78);g.quadraticCurveTo(95,-80,130,-120);g.quadraticCurveTo(120,-60,58,-40);g.lineTo(52,40);g.quadraticCurveTo(40,110,0,118);g.quadraticCurveTo(-40,110,-52,40);g.closePath();g.fill();[-1,1].forEach(d=>{g.beginPath();g.ellipse(d*72,-50,26,14,d*.5,0,TAU);g.fill()})}
 if(i===4){stroke('#2f9e44',7);g.beginPath();g.moveTo(-40,130);g.quadraticCurveTo(-60,0,-20,-120);g.stroke();for(let j=0;j<8;j++){const t2=j/8,px=lerp(-48,-22,t2),py=lerp(80,-110,t2);[-1,1].forEach(d=>{g.save();g.translate(px+d*16,py);g.rotate(d*.5);g.beginPath();g.ellipse(0,0,10,18,0,0,TAU);g.fillStyle='#f59f00';g.fill();g.restore()})}
  stroke('#2f9e44',7);g.beginPath();g.moveTo(40,130);g.quadraticCurveTo(60,20,30,-110);g.stroke();[[52,60],[58,-10],[44,-80]].forEach(([a,b])=>{g.save();g.translate(a,b);g.rotate(.6);g.beginPath();g.ellipse(0,0,30,12,0,0,TAU);g.fillStyle='#69db7c';g.fill();g.restore();fcirc(a+26,b-18,22,'#f8f9fa','#adb5bd',4);fcirc(a+40,b-2,16,'#f8f9fa','#adb5bd',4)})}})}
const SILA=[['Ketuhanan Yang Maha Esa'],['Kemanusiaan yang adil','dan beradab'],['Persatuan Indonesia'],['Kerakyatan yang dipimpin oleh','hikmat kebijaksanaan dalam','permusyawaratan/perwakilan'],['Keadilan sosial bagi seluruh','rakyat Indonesia']],SILAN=['bintang','rantai','pohon beringin','kepala banteng','padi dan kapas'];
function calendar(x,y,s,day,mon,p,yr){popAt(p,x,y,()=>{g.scale(s,s);frect(-130,-150,260,300,28,'#fff','#2b3550',7);g.save();rr(g,-130,-150,260,90,28);g.clip();g.fillStyle='#e03131';g.fillRect(-130,-150,260,90);g.restore();line(-130,-60,130,-60,1,'#2b3550',6);
 [-70,70].forEach(a=>{frect(a-9,-172,18,46,9,'#868e96')});txt(mon,0,-88,56,'#fff');txt(day,0,yr?42:62,yr?120:140,'#2b3550');if(yr)txt(yr,0,118,50,'#495057')})}
function podium(x,y,p,t){popAt(p,x,y,()=>{g.scale(1.3,1.3);g.beginPath();g.moveTo(-120,0);g.lineTo(120,0);g.lineTo(95,260);g.lineTo(-95,260);g.closePath();g.fillStyle='#8d5a3b';g.fill();stroke('#2b3550',6);g.stroke();frect(-150,-24,300,34,10,'#a9744f','#2b3550',6);
 g.save();g.translate(0,110);star5(36,'#ffd43b');g.restore();line(40,-24,90,-150,1,'#495057',8);frect(70,-205,44,70,20,'#343a40');
 for(let i=0;i<3;i++){const a=((t*.9+i/3)%1);g.globalAlpha=1-a;stroke(C.b,7);g.beginPath();g.arc(92,-170,60+a*140,-1.2,.2);g.stroke()}g.globalAlpha=1})}
function bubble(x,y,w,p,col){popAt(p,x,y,()=>{frect(-w/2,-42,w,84,30,'#fff',col,6);g.beginPath();g.moveTo(-14,40);g.lineTo(-26,70);g.lineTo(10,40);g.fillStyle='#fff';g.fill();stroke(col,6);g.stroke();for(let i=0;i<3;i++)dot(-28+i*28,0,9,col)})}
function table9(x,y,p,ok){popAt(p,x,y,()=>{for(let i=0;i<9;i++){const a=-Math.PI/2+i*TAU/9,cx=Math.cos(a)*235,cy=Math.sin(a)*235;g.save();g.translate(cx,cy);g.rotate(a+Math.PI/2);frect(-34,-30,68,60,14,'#ffd8a8','#2b3550',5);g.restore()}
 fcirc(0,0,180,'#c0884f','#2b3550',7);fcirc(0,0,150,null,'rgba(255,255,255,.35)',4);frect(-60,-40,120,80,8,'#fff','#adb5bd',4);for(let i=0;i<3;i++)line(-44,-18+i*18,44,-18+i*18,1,'#adb5bd',4);if(ok>0)check(0,0,70,ok,C.g)})}
function sajadah(x,y,p){popAt(p,x,y,()=>{frect(-80,-120,160,240,16,'#2b8a3e','#2b3550',6);frect(-62,-102,124,204,10,null,'#ffd43b',5);g.beginPath();g.moveTo(-40,-30);g.lineTo(-40,-70);g.quadraticCurveTo(0,-110,40,-70);g.lineTo(40,-30);stroke('#ffd43b',6);g.stroke();for(let i=0;i<4;i++)line(-60+i*40,120,-60+i*40,138,1,'#ffd43b',5)})}
function backpack(x,y,p){popAt(p,x,y,()=>{stroke('#2b3550',6);g.beginPath();g.arc(0,-110,40,Math.PI,0);g.stroke();frect(-95,-110,190,230,46,'#1c7ed6','#2b3550',6);frect(-60,10,120,80,20,'#4dabf7','#2b3550',5);line(-60,40,60,40,1,'#2b3550',4);frect(-20,-70,40,26,8,'#ffd43b','#2b3550',4)})}
function broom(x,y,s,rot,p){popAt(p,x,y,()=>{g.scale(s,s);g.rotate(rot);line(0,-150,0,40,1,'#a9744f',12);g.beginPath();g.moveTo(-18,40);g.lineTo(18,40);g.lineTo(55,140);g.lineTo(-55,140);g.closePath();g.fillStyle='#f59f00';g.fill();stroke('#2b3550',5);g.stroke();for(let i=-2;i<=2;i++)line(i*8,50,i*20,136,1,'#e67700',4)})}

VIDS.pancasila3={title:'Ayo Mengenal Pancasila',sub:'Pendidikan Pancasila · Kelas 3',uli:'baca',music:'ceria',theme:'vector',audio:'vid/pancasila3/',unit:{c:'k3',s:'pancasila',t:'Ayo mengenal Pancasila'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Setiap tanggal [satu Juni], ada hari penting untuk bangsa kita. Hari apa, ya?',uli:'ide',min:3.8,fx:[['pop','@2'],['hmm','@10']]},
  {say:'Itu [Hari Lahir Pancasila]! Pancasila adalah [dasar negara] Indonesia.',uli:'sorak',min:3.8,fx:[['whoosh','@1'],['ding','@3'],['pop','@6']]}],
  draw(k,t){const sl=ease(k(1,'@1',.6));calendar(lerp(540,300,sl),lerp(720,640,sl),lerp(1.6,1.15,sl),'1','JUNI',k(0,'@2',.5));
   qmark(860,480,140,k(0,'@10',.4)*(1-k(1,0,.3)),t,C.p);
   const h=k(1,'@1',.5);if(h>0){popAt(h,730,600,()=>{txt('Hari Lahir',0,-20,74,C.p);txt('Pancasila',0,62,86,C.p)});stars(730,620,260,k(1,'@3',.5),t)}
   chip(540,1080,'dasar negara Indonesia',C.b,k(1,'@6',.5),54)}},
 {label:'Lima sila',beats:[
  {say:'Pancasila punya [lima sila]. Setiap sila punya lambangnya sendiri.',uli:'baca',min:3.6,fx:[['pop','@3'],['pop','@3+.15'],['pop','@3+.3'],['pop','@3+.45'],['pop','@3+.6']]},
  {say:'Sila pertama, lambangnya [bintang]: Ketuhanan Yang Maha Esa.',uli:'baca',min:3.6,fx:[['slide',0,.4],['sparkle','@4']]},
  {say:'Sila kedua, lambangnya [rantai]: Kemanusiaan yang adil dan beradab.',uli:'baca',min:3.8,fx:[['slide',0,.4],['pop','@4']]},
  {say:'Sila ketiga, lambangnya [pohon beringin]: Persatuan Indonesia.',uli:'baca',min:3.4,fx:[['slide',0,.4],['pop','@4']]},
  {say:'Sila keempat, [kepala banteng]: Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan perwakilan.',uli:'baca',min:5.4,fx:[['slide',0,.4],['pop','@3']]},
  {say:'Sila kelima, [padi dan kapas]: Keadilan sosial bagi seluruh rakyat Indonesia.',uli:'sorak',min:4,fx:[['slide',0,.4],['pop','@3'],['tada','@11']]}],
  draw(k,t){const RX=i=>180+i*180,RY=1240,intro=k(0,'@3',.3);
   for(let i=0;i<5;i++){const b=i+1,isW=i===3||i===4?'@2':'@4',p=k(b,isW,.45),out=i<4?ease(k(b+1,0,.5)):ease(k(5,'@10',.6));
    if(p<=0){const q=clamp(intro*5-i);if(q>0){g.globalAlpha=.9;fcirc(RX(i),RY,58,'#fff','rgba(43,53,80,.25)',4);txt(String(i+1),RX(i),RY+16,48,C.dim,q);g.globalAlpha=1}continue}
    const x=lerp(540,RX(i),out),y=lerp(600,RY,out),s=lerp(1.25,.34,out);silaSym(i,x,y,s,p);
    if(out<1){g.globalAlpha=1-out;chip(540,330,'Sila ke-'+(i+1),[C.y,C.p,C.g,C.b,C.o][i],p,50);SILA[i].forEach((l,j)=>txt(l,540,880+j*66,SILA[i].length>2?52:60,C.w,k(b,isW,1.2)));txt(SILAN[i],540,880+SILA[i].length*66+20,46,C.dim,p);g.globalAlpha=1}}
   popAt(k(5,'@10+.4',.5),540,700,()=>{txt('Pancasila',0,0,120,C.p);txt('dasar negara Indonesia',0,90,52,C.w)});
   if(k(0,0,1)>0&&k(1,0,.1)<=0){popAt(k(0,'@3',.5),540,640,()=>{txt('5',0,60,300,C.p)});txt('sila',540,800,80,C.w,k(0,'@4',.4))}}},
 {label:'Lahirnya Pancasila',beats:[
  {say:'Pada [satu Juni] seribu sembilan ratus empat puluh lima, Insinyur [Soekarno] berpidato tentang dasar negara.',uli:'tulis',min:5.4,fx:[['pop','@1'],['pop','@10'],['whoosh','@12']]},
  {say:'Gagasan itu lalu [dimusyawarahkan] para tokoh bangsa, sampai disepakati bersama.',uli:'ide',min:4.4,fx:[['pop','@3'],['bubble','@3+.3'],['bubble','@3+.6'],['bubble','@3+.9'],['ding','@8']]},
  {say:'Teladan mereka: [cinta tanah air] dan mau [bermusyawarah].',uli:'sorak',min:3.4,fx:[['pop','@2'],['pop','@7'],['sparkle','@7+.2']]}],
  draw(k,t){const fo=1-k(1,0,.5);if(fo>0){g.globalAlpha=fo;calendar(280,720,1.1,'1','JUNI',k(0,'@1',.5),'1945');podium(770,720,k(0,'@10',.5),t);chip(770,1150,'Ir. Soekarno',C.o,k(0,'@10+.2',.5),52);txt('pidato dasar negara',540,1260,52,C.w,k(0,'@12',.8));g.globalAlpha=1}
   const tb=k(1,.45,.5);if(tb>0){table9(540,640,tb,k(1,'@8',.5));[[220,420,C.b],[890,470,C.p],[880,880,C.g],[210,900,C.o]].forEach(([x,y,c],i)=>bubble(x,y,150,k(1,'@3+'+(i*.3),.4)*(1-k(1,'@8',.4)),c));chip(540,980,'musyawarah',C.b,k(1,'@3',.5),52)}
   chip(540,1130,'cinta tanah air',C.p,k(2,'@2',.5),54);chip(540,1250,'mau bermusyawarah',C.g,k(2,'@7',.5),54)}},
 {label:'Pelajar Pancasila',beats:[
  {say:'Kita juga bisa menjadi [pelajar Pancasila]. Bagaimana caranya?',uli:'ide',min:3.4,fx:[['pop','@4'],['hmm','@6']]},
  {say:'[Beriman]: rajin berdoa dan beribadah.',uli:'baca',min:2.8,fx:[['pop',.1],['ding','@0+.3']]},
  {say:'[Mandiri]: menyiapkan tas sekolah sendiri.',uli:'tulis',min:2.8,fx:[['pop',.1],['ding','@0+.3']]},
  {say:'[Gotong royong]: membersihkan kelas bersama-sama.',uli:'sorak',min:3.2,fx:[['pop',.1],['pop',.3],['pop',.5],['ding','@1']]}],
  draw(k,t){txt('Pelajar Pancasila',540,400,80,C.p,k(0,'@4',.8));const R=[[600,C.g,'beriman','berdoa dan beribadah'],[880,C.b,'mandiri','siapkan tas sendiri'],[1160,C.o,'gotong royong','bersihkan kelas bersama']];
   R.forEach(([y,c,a,b],i)=>{const p=k(i+1,0,.5);if(p<=0)return;if(i===0)sajadah(220,y,p);if(i===1)backpack(220,y+10,p);if(i===2){broom(150,y,.62,-.15,p);broom(230,y,.62,0,k(3,.2,.5));broom(310,y,.62,.15,k(3,.4,.5))}
    chip(640,y-40,a,c,p,56);txt(b,640,y+60,46,C.w,k(i+1,.4,1))})}},
 {label:'Ringkasan',beats:[
  {say:'Pancasila punya [lima sila]. Hari lahirnya [satu Juni].',uli:'baca',min:3.4,fx:[['pop','@3'],['pop','@3+.15'],['pop','@3+.3'],['pop','@3+.45'],['pop','@3+.6'],['ding','@6']]},
  {say:'Pelajar Pancasila: [beriman], [mandiri], dan [gotong royong].',uli:'sorak',min:3.6,fx:[['pop','@2'],['pop','@3'],['pop','@5'],['sparkle','@6']]}],
  draw(k,t){txt('Ingat!',540,330,96,C.o,k(0,0,.5));for(let i=0;i<5;i++)silaSym(i,140+i*200,540,.48,k(0,'@3+'+(i*.15),.4));calendar(540,850,.95,'1','JUNI',k(0,'@6',.5));
   [['beriman',C.g,'@2',240],['mandiri',C.b,'@3',540],['gotong royong',C.o,'@5',860]].forEach(([s,c,w,x])=>chip(x,1170,s,c,k(1,w,.45),44))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Hari Lahir Pancasila diperingati setiap tanggal [berapa]?',uli:'ide',min:3.6,fx:[['pop',0],['pop','@2'],['pop','@2+.2'],['pop','@2+.4'],['hmm','@8']]},
  {say:'Ingat-ingat, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,360);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   [['17','AGT',230],['1','JUNI',540],['2','MEI',850]].forEach(([d,m,x],i)=>calendar(x,720,.85,d,m,k(0,'@2+'+(i*.2),.4)));qmark(540,1020,130,k(0,'@8',.4),t,C.p);
   txt('Jawab di soal berikutnya!',540,1250,58,C.w,k(1,.6,1));stars(540,340,250,k(1,.2,.5),t)}}]};
VIDS.pancasila3.note=(si,k)=>{const L=['Hari Lahir Pancasila','1 Juni 1945'];if(si===2){const a=k(0,'@3',1);return a>0?{a,lines:L}:null}return null};
/* ===== Bahasa Inggris Kelas 4: Membaca jam (vektor, POV jam) ===== */
function vclock(cx,cy,R,p,hDeg,mDeg,o={}){popAt(p,cx,cy,()=>{fcirc(0,0,R+22,'#ffd8a8','#2b3550',8);fcirc(0,0,R,'#fff','#2b3550',5);
 const sec=(a0,a1,col)=>{g.beginPath();g.moveTo(0,0);g.arc(0,0,R-8,RAD(a0-90),RAD(a1-90));g.closePath();g.fillStyle=col;g.fill()};
 (o.sh||[]).forEach(([a0,a1,col])=>{if(a1>a0)sec(a0,a1,col)});
 if(o.split>0)line(0,-R,0,lerp(-R,R,o.split),1,'#868e96',6,[18,14]);
 for(let i=0;i<60;i++){const a=RAD(i*6-90),r0=i%5?R-22:R-36;line(Math.cos(a)*r0,Math.sin(a)*r0,Math.cos(a)*(R-8),Math.sin(a)*(R-8),1,'#2b3550',i%5?3:7)}
 for(let i=1;i<=12;i++){const a=RAD(i*30-90),hl=o.num===i;if(hl){g.save();g.globalAlpha=o.numA==null?1:o.numA;fcirc(Math.cos(a)*(R-82),Math.sin(a)*(R-82),R*.15,'#ffe066',null);g.restore()}txt(String(i),Math.cos(a)*(R-82),Math.sin(a)*(R-82)+R*.075,R*.2,'#2b3550',1,'center',700)}
 const hand=(deg,len,w,col,glow)=>{const a=RAD(deg-90);if(glow>0){g.save();g.globalAlpha=glow*.5;line(0,0,Math.cos(a)*len,Math.sin(a)*len,1,'#ffe066',w+22);g.restore()}line(0,0,Math.cos(a)*len,Math.sin(a)*len,1,col,w)};
 hand(hDeg,R*.5,R*.075,'#f76707',o.hg||0);hand(mDeg,R*.8,R*.05,'#1c7ed6',o.mg||0);fcirc(0,0,R*.06,'#2b3550',null)})}
function digital(x,y,s,p){popAt(p,x,y,()=>{frect(-150,-62,300,124,24,'#2b3550',null);g.font=`700 84px ${FONT}`;g.fillStyle='#8ce99a';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,4)})}
function sayBubble(x,y,s,p,size=60){popAt(p,x,y,()=>{g.font=`700 ${size}px ${FONT}`;const w=g.measureText(s).width+80;frect(-w/2,-60,w,120,40,'#fff','#1c7ed6',7);g.beginPath();g.moveTo(-30,58);g.lineTo(-50,110);g.lineTo(20,58);g.fillStyle='#fff';g.fill();stroke('#1c7ed6',7);g.stroke();line(-28,58,18,58,1,'#fff',10);g.fillStyle='#1c7ed6';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,4)})}
const hm=(h,m)=>[(h%12)*30+m*.5,m*6],GP='rgba(64,192,87,.28)',GT='rgba(240,62,62,.22)';
VIDS.jam4={title:'What Time Is It?',sub:'Bahasa Inggris · Kelas 4',uli:'baca',music:'ceria',theme:'vector',audio:'vid/jam4/',unit:{c:'k4',s:'eng',t:'Membaca jam'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Temanmu bertanya, [What time is it?] Artinya apa, ya?',uli:'lambai',min:3.6,fx:[['pop','@2'],['hmm','@6']]},
  {say:'Artinya, [jam berapa sekarang]? Yuk, belajar menjawabnya!',uli:'ide',min:3.4,fx:[['ding','@1'],['sparkle','@4']]}],
  draw(k,t){const [h,m]=hm(7,0);vclock(540,820,300,k(0,0,.5),h,m);sayBubble(540,330,'What time is it?',k(0,'@2',.5),66);
   qmark(900,560,130,k(0,'@6',.4)*(1-k(1,0,.3)),t,C.p);chip(540,1240,'= jam berapa sekarang?',C.b,k(1,'@1',.5),54)}},
 {label:"O'clock",beats:[
  {say:"Lihat jarum [panjang]. Kalau menunjuk angka [dua belas], kita sebut [o'clock].",uli:'baca',min:4.4,fx:[['pop','@1'],['ding','@6'],['pop','@10']]},
  {say:"Jarum [pendek] di angka tujuh. Jadi, [seven o'clock], pukul tujuh tepat.",uli:'sorak',min:4,fx:[['pop','@1'],['pop','@6'],['tada','@8']]}],
  draw(k,t){const [h,m]=hm(7,0),mg=k(0,'@1',.4)*(1-k(1,0,.4)),hg=k(1,'@1',.4);
   vclock(540,760,330,k(0,0,.4),h,m,{mg,hg,num:k(0,'@6',.1)>0?(k(1,'@3',.1)>0?7:12):0});
   chip(540,1180,"o'clock",C.b,k(0,'@10',.5)*(1-k(1,'@6',.3)),60);chip(540,1180,"seven o'clock",C.o,k(1,'@6',.5),62);digital(540,1310,'07.00',k(1,'@8',.5))}},
 {label:'Past dan to',beats:[
  {say:'Bagi jam menjadi dua. Sisi kanan adalah [past], artinya [lewat].',uli:'ide',min:4,fx:[['chalk',.2,.8],['slide','@4'],['pop','@7']]},
  {say:'Sisi kiri adalah [to], artinya [kurang].',uli:'ide',min:3,fx:[['slide','@0'],['pop','@3']]}],
  draw(k,t){const r=k(0,'@4',.8),l=k(1,'@0',.8);vclock(540,760,330,1,0,0,{split:k(0,.2,.8),sh:[[0,180*ease(r),GP],[360-180*ease(l),360,GT]]});
   chip(810,1180,'past',C.g,k(0,'@7',.5),62);txt('lewat',810,1280,52,C.w,k(0,'@9',.6));chip(270,1180,'to',C.p,k(1,'@3',.5),62);txt('kurang',270,1280,52,C.w,k(1,'@5',.6));
   cycArrow(540,760,385,-80,80,k(0,'@4',.8),C.g);cycArrow(540,760,385,100,260,k(1,'@0',.8),C.p)}},
 {label:'Half past',beats:[
  {say:'Jarum panjang bergerak ke angka enam, setengah putaran. Itu [half past].',uli:'hitung',min:4.6,fx:[['slide','@2',1.2],['pop','@9']]},
  {say:'Pukul tujuh tiga puluh dibaca [half past seven].',uli:'sorak',min:3.2,fx:[['pop','@0'],['tada','@5']]}],
  draw(k,t){const s=easeIO(k(0,'@2',1.4)),[h,m]=hm(7,30*s);vclock(540,760,330,1,h,m,{sh:[[0,m,GP]],mg:k(0,'@2',.3)*(1-k(1,0,.4)),num:s>=1?6:0});
   chip(540,1180,'half past',C.g,k(0,'@9',.5)*(1-k(1,'@5',.3)),60);chip(540,1180,'half past seven',C.g,k(1,'@5',.5),60);digital(540,1310,'07.30',k(1,'@0',.5))}},
 {label:'Quarter past',beats:[
  {say:'Kalau jarum panjang di angka tiga, seperempat putaran: [quarter past].',uli:'hitung',min:4.4,fx:[['slide','@3',.9],['pop','@8']]},
  {say:'Pukul delapan lewat lima belas: [quarter past eight].',uli:'sorak',min:3.2,fx:[['pop','@0'],['tada','@5']]}],
  draw(k,t){const s=easeIO(k(0,'@3',1)),[h,m]=hm(8,15*s);vclock(540,760,330,1,h,m,{sh:[[0,m,GP]],mg:k(0,'@1',.3)*(1-k(1,0,.4)),num:s>=1?3:0});
   chip(540,1180,'quarter past',C.g,k(0,'@8',.5)*(1-k(1,'@5',.3)),60);chip(540,1180,'quarter past eight',C.g,k(1,'@5',.5),58);digital(540,1310,'08.15',k(1,'@0',.5))}},
 {label:'Quarter to',beats:[
  {say:'Kalau jarum panjang di angka [sembilan], tinggal seperempat lagi: [quarter to].',uli:'hitung',min:4.6,fx:[['slide','@0',1.2],['pop','@5'],['pop','@9']]},
  {say:'Pukul delapan empat puluh lima: [quarter to nine], kurang seperempat jam sembilan.',uli:'sorak',min:4.8,fx:[['pop','@0'],['tada','@5'],['pop','@11']]}],
  draw(k,t){const s=easeIO(k(0,0,1.4)),[h,m]=hm(8,45*s),q=k(0,'@6',.8);vclock(540,760,330,1,h,m,{sh:[[m,m+90*ease(q),GT]],mg:k(0,'@0',.3)*(1-k(1,0,.4)),hg:k(1,'@8',.4),num:k(1,'@11',.1)>0?9:(s>=1?9:0)});
   chip(540,1180,'quarter to',C.p,k(0,'@9',.5)*(1-k(1,'@5',.3)),60);chip(540,1180,'quarter to nine',C.p,k(1,'@5',.5),60);digital(540,1310,'08.45',k(1,'@0',.5))}},
 {label:'Ringkasan',beats:[
  {say:"[O'clock] tepat. [Quarter past] lewat seperempat. [Half past] lewat setengah.",uli:'baca',min:4.6,fx:[['pop','@0'],['pop','@2'],['pop','@6']]},
  {say:'[Quarter to] artinya kurang seperempat.',uli:'sorak',min:2.8,fx:[['pop','@0'],['sparkle','@3']]}],
  draw(k,t){txt('Ingat!',540,320,96,C.o,k(0,0,.5));const Q=[[300,610,7,0,"o'clock",C.b,k(0,'@0',.5),null],[780,610,7,15,'quarter past',C.g,k(0,'@2',.5),GP],[300,1060,7,30,'half past',C.g,k(0,'@6',.5),GP],[780,1060,7,45,'quarter to',C.p,k(1,'@0',.5),GT]];
   Q.forEach(([x,y,hh,mm,lb,c,p,sc])=>{if(p<=0)return;const [h,m]=hm(hh,mm);vclock(x,y,165,p,h,m,{sh:sc?(mm===45?[[270,360,sc]]:[[0,m,sc]]):[]});chip(x,y+240,lb,c,p,46)})}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Pukul tujuh tiga puluh, bahasa Inggrisnya [apa]?',uli:'ide',min:3.6,fx:[['pop',0],['pop','@1'],['hmm','@7']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   const [h,m]=hm(7,30);vclock(540,760,280,k(0,'@1',.5),h,m);digital(540,1150,'07.30',k(0,'@1+.3',.5));qmark(880,520,130,k(0,'@7',.4),t,C.p);
   txt('Jawab di soal berikutnya!',540,1290,58,C.w,k(1,.6,1));stars(540,330,250,k(1,.2,.5),t)}}]};
VIDS.jam4.note=(si,k)=>{const L=['past = lewat','to = kurang'];if(si===2){const a=k(1,'@5',1);return a>0?{a,lines:L}:null}if(si>2&&si<6)return{a:1,lines:L};return null};
/* ===== PAI Kelas 2: Alhamdulillah, aku bisa salat (vektor, tanpa musik, tanpa tokoh) ===== */
function mixHex(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return'rgb('+A.map((v,i)=>Math.round(lerp(v,B[i],clamp(t)))).join(',')+')'}
function masjid(x,y,s,p,col='#2b3550'){popAt(p,x,y,()=>{g.scale(s,s);g.fillStyle=col;
 g.fillRect(-230,-120,400,200);g.beginPath();g.moveTo(-200,-120);g.quadraticCurveTo(-200,-330,-30,-330);g.quadraticCurveTo(140,-330,140,-120);g.closePath();g.fill();
 line(-30,-330,-30,-380,1,col,8);g.beginPath();g.arc(-30,-400,22,RAD(40),RAD(320));g.arc(-22,-400,17,RAD(300),RAD(60),true);g.fill();
 g.fillRect(200,-420,60,500);g.beginPath();g.moveTo(190,-420);g.lineTo(270,-420);g.lineTo(230,-500);g.closePath();g.fill();g.fillRect(180,-300,100,22);
 frect(206,-390,48,40,8,'#adb5bd',null);
 g.fillStyle='#ffd43b';g.beginPath();g.moveTo(-70,80);g.lineTo(-70,-10);g.quadraticCurveTo(-30,-70,10,-10);g.lineTo(10,80);g.closePath();g.fill();
 [-170,100].forEach(a=>{g.beginPath();g.moveTo(a,-20);g.lineTo(a,-60);g.quadraticCurveTo(a+20,-90,a+40,-60);g.lineTo(a+40,-20);g.closePath();g.fill()})})}
function waves(x,y,t,p,col,dir=1){if(p<=0)return;g.save();g.globalAlpha=clamp(p);for(let i=0;i<3;i++){const a=(t*.8+i/3)%1;g.globalAlpha=clamp(p)*(1-a);stroke(col,8);g.beginPath();g.arc(x,y,40+a*170,dir>0?-.7:Math.PI-.7,dir>0?.7:Math.PI+.7);g.stroke()}g.restore()}
function sajadahS(x,y,w,h,p,col='#2b8a3e'){popAt(p,x,y,()=>{frect(-w/2,-h/2,w,h,10,col,'#2b3550',4);frect(-w/2+10,-h/2+10,w-20,h-20,6,null,'#ffd43b',3);g.beginPath();g.moveTo(-w*.22,-h*.05);g.lineTo(-w*.22,-h*.28);g.quadraticCurveTo(0,-h*.45,w*.22,-h*.28);g.lineTo(w*.22,-h*.05);stroke('#ffd43b',4);g.stroke()})}
const WAKTU=['Subuh','Zuhur','Asar','Magrib','Isya'],RKT=[2,4,4,3,4];
function skyDay(st,t){const SK=[['#364fc7','#f783ac'],['#4dabf7','#d0ebff'],['#339af0','#ffe8cc'],['#5f3dc4','#ff922b'],['#10173a','#2b3a7a']],U=[-.06,.5,.74,1.02,1.12];
 const i=Math.min(3,Math.floor(st)),f=st-i,top=mixHex(SK[i][0],SK[i+1][0],f),bot=mixHex(SK[i][1],SK[i+1][1],f),u=lerp(U[i],U[i+1],f);
 g.save();rr(g,60,200,960,800,40);g.clip();const gr=g.createLinearGradient(0,200,0,880);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(60,200,960,800);
 const night=clamp(Math.max(1-st*1.5,st-3));if(night>0){g.globalAlpha=night;for(let j=0;j<26;j++){const sx=90+(j*137)%900,sy=230+(j*89)%500;fcirc(sx,sy,3+(j%3)*1.5+Math.sin(t*2+j),'#fff',null)}g.globalAlpha=1}
 const mo=clamp(st-3.2);if(mo>0){g.globalAlpha=mo;fcirc(800,360,62,'#fff3bf',null);fcirc(828,342,56,mixHex('#10173a','#2b3a7a',.25),null);g.globalAlpha=1}
 const sx=lerp(140,940,u),sy=880-560*Math.sin(Math.PI*clamp(u));if(u>-.05&&u<1.08)sun(sx,sy,62,t,1);
 g.fillStyle='rgba(16,23,58,.85)';g.fillRect(60,880,960,120);masjid(540,880,.62,1,'#1b2040');g.restore();frect(60,200,960,800,40,null,'#2b3550',6)}
VIDS.salat2={title:'Aku Bisa Salat',sub:'PAI · Kelas 2',uli:'baca',music:'none',theme:'vector',audio:'vid/salat2/',unit:{c:'k2',s:'pai',t:'Alhamdulillah, aku bisa salat'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Dari masjid terdengar suara memanggil. Suara apa itu, ya?',uli:'lambai',min:3.8,fx:[['whoosh','@2'],['hmm','@5']]},
  {say:'Itu [azan], panggilan untuk salat.',uli:'ide',min:2.8,fx:[['ding','@1'],['pop','@2']]}],
  draw(k,t){masjid(540,900,1.25,k(0,0,.6));const sp=k(0,'@2',.4);if(sp>0){[[812,385,1],[812,385,-1]].forEach(([x,y,d])=>waves(x,y,t,sp,C.b,d))}
   qmark(250,420,130,k(0,'@5',.4)*(1-k(1,0,.3)),t,C.p);chip(540,1110,'azan',C.b,k(1,'@1',.5),64);txt('panggilan untuk salat',540,1240,56,C.w,k(1,'@2',.8))}},
 {label:'Azan dan ikamah',beats:[
  {say:'Setelah mendengar azan, kita berwudu lalu datang ke masjid.',uli:'baca',min:3.8,fx:[['pop',.6],['pop',.9],['pop',1.2],['pop',1.5],['pop',1.8],['pop',2.1]]},
  {say:'Saat salat akan dimulai, dikumandangkan [ikamah].',uli:'ide',min:3.2,fx:[['ding','@5'],['pop','@5+.2']]},
  {say:'Ikamah adalah tanda salat [segera dimulai].',uli:'sorak',min:3,fx:[['sparkle','@4']]}],
  draw(k,t){frect(140,230,800,760,30,'#fff4e6','#2b3550',6);popAt(k(0,0,.5),540,300,()=>{g.fillStyle='#e8590c';g.beginPath();g.moveTo(-80,60);g.lineTo(-80,-10);g.quadraticCurveTo(0,-90,80,-10);g.lineTo(80,60);g.closePath();g.fill();txt('mihrab',0,110,40,C.dim)});
   for(let r=0;r<3;r++)for(let c=0;c<4;c++)sajadahS(255+c*190,540+r*170,150,130,k(0,.6+(r*4+c)*.1,.4),['#2b8a3e','#1971c2','#c2255c'][r]);
   waves(540,300,t,k(1,'@4',.4)*(1-k(2,'@4',.5)*.6),C.o,1);waves(540,300,t,k(1,'@4',.4)*(1-k(2,'@4',.5)*.6),C.o,-1);
   chip(540,1110,'ikamah',C.o,k(1,'@5',.5),64);txt('tanda salat segera dimulai',540,1240,54,C.w,k(2,'@4',.8))}},
 {label:'Lima waktu',beats:[
  {say:'Salat fardu ada [lima waktu] dalam sehari semalam.',uli:'teropong',min:3.4,fx:[['pop','@3']]},
  {say:'[Subuh] saat fajar. [Zuhur] saat tengah hari.',uli:'teropong',min:3.6,fx:[['pop','@0'],['slide','@2',1],['pop','@3']]},
  {say:'[Asar] saat sore. [Magrib] saat matahari terbenam.',uli:'teropong',min:3.8,fx:[['slide','@0',.8],['pop','@0'],['slide','@3',1],['pop','@3']]},
  {say:'Lalu [Isya] saat malam tiba.',uli:'sorak',min:2.8,fx:[['cool','@1',1],['pop','@1'],['sparkle','@1+.6']]}],
  draw(k,t){const st=k(1,'@3',1.1)+k(2,'@0',1)+k(2,'@3',1.1)+k(3,'@1',1.1);skyDay(st,t);
   const p0=k(0,'@3',.5)*(1-k(1,0,.4));if(p0>0)popAt(p0,540,520,()=>{frect(-230,-90,460,180,40,'rgba(255,255,255,.9)',null);txt('5 waktu',0,32,100,C.p)});
   const W=[k(1,'@0',.45),k(1,'@3',.45),k(2,'@0',.45),k(2,'@3',.45),k(3,'@1',.45)],act=Math.round(st);
   WAKTU.forEach((w,i)=>{if(W[i]<=0)return;chip(140+i*200,1130,w,act===i?C.o:C.b,W[i],44)})}},
 {label:'Jumlah rakaat',beats:[
  {say:'Subuh [dua] rakaat. Zuhur [empat], asar juga [empat].',uli:'hitung',min:4,fx:[['pop','@1'],['pop','@1+.15'],['pop','@4'],['pop','@7']]},
  {say:'Magrib [tiga] rakaat, isya [empat] rakaat.',uli:'hitung',min:3.4,fx:[['pop','@1'],['pop','@4']]},
  {say:'Semuanya [tujuh belas] rakaat dalam sehari semalam.',uli:'sorak',min:3.4,fx:[['ding','@1'],['tada','@1+.3']]}],
  draw(k,t){txt('Jumlah rakaat',540,330,78,C.p,k(0,0,.6));const P=[k(0,'@1',.6),k(0,'@4',.6),k(0,'@7',.6),k(1,'@1',.6),k(1,'@4',.6)];
   WAKTU.forEach((w,i)=>{const x=140+i*200;txt(w,x,1110,44,C.w,k(0,0,.5));for(let j=0;j<RKT[i];j++){sajadahS(x,1010-j*118,150,100,clamp(P[i]*RKT[i]-j),['#2b8a3e','#1971c2','#1971c2','#c2255c','#7048e8'][i])}
    popAt(P[i],x,1010-RKT[i]*118,()=>{fcirc(0,0,44,'#fff',C.w,5);txt(String(RKT[i]),0,22,64,C.w)})});
   txt('2 + 4 + 4 + 3 + 4 = 17',540,1250,62,C.w,k(2,'@0',1));stars(540,1230,330,k(2,'@1+.3',.5),t)}},
 {label:'Awal dan akhir',beats:[
  {say:'Salat dimulai dengan [takbiratul ihram].',uli:'baca',min:3,fx:[['pop','@3']]},
  {say:'Lalu diakhiri dengan [salam].',uli:'baca',min:2.6,fx:[['slide',0,.8],['pop','@3']]},
  {say:'Jangan [berbicara] saat salat. Berbicara dengan sengaja [membatalkan] salat.',uli:'ide',min:4.4,fx:[['pop','@1'],['erase','@1+.3'],['pop','@7']]}],
  draw(k,t){const a=k(0,'@3',.5),b=k(1,0,1),c=k(1,'@3',.5);
   if(a>0){popAt(a,230,560,()=>{fcirc(0,0,44,C.g,'#2b3550',5);txt('mulai',0,-70,44,C.g)});chip(260,700,'takbiratul ihram',C.g,a,46);txt('Allāhu akbar',260,800,46,C.w,k(0,'@3+.3',1))}
   arrow(290,560,790,560,b,C.dim,8);
   if(c>0){popAt(c,850,560,()=>{fcirc(0,0,44,C.o,'#2b3550',5);txt('selesai',0,-70,44,C.o)});chip(830,700,'salam',C.o,c,50);txt('Assalāmu‘alaikum',800,800,44,C.w,k(1,'@3+.3',1))}
   const d=k(2,'@1',.5);if(d>0){popAt(d,540,1000,()=>{frect(-150,-80,300,160,50,'#fff','#2b3550',6);for(let i=0;i<3;i++)fcirc(-60+i*60,0,14,C.w,null)});cross(540,1000,110,k(2,'@1+.3',.5),C.p)}
   chip(540,1220,'membatalkan salat',C.p,k(2,'@7',.5),52)}},
 {label:'Ringkasan',beats:[
  {say:'[Azan] memanggil kita. [Ikamah] tanda salat segera dimulai.',uli:'baca',min:3.8,fx:[['pop','@0'],['pop','@3']]},
  {say:'Salat fardu [lima waktu], jumlahnya [tujuh belas] rakaat.',uli:'sorak',min:3.8,fx:[['pop','@2'],['pop','@2+.15'],['pop','@2+.3'],['pop','@2+.45'],['pop','@2+.6'],['tada','@5']]}],
  draw(k,t){txt('Ingat!',540,330,96,C.o,k(0,0,.5));chip(540,480,'azan = panggilan salat',C.b,k(0,'@0',.5),50);chip(540,600,'ikamah = salat segera dimulai',C.o,k(0,'@3',.5),48);
   WAKTU.forEach((w,i)=>{const p=k(1,'@2+'+(i*.15),.4),x=140+i*200;popAt(p,x,860,()=>{fcirc(0,0,72,'#fff',C.w,5);txt(String(RKT[i]),0,26,76,C.w)});txt(w,x,990,42,C.w,p)});
   chip(540,1150,'17 rakaat sehari semalam',C.g,k(1,'@5',.5),52)}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Salat subuh terdiri atas berapa [rakaat]?',uli:'ide',min:3.6,fx:[['pop',0],['pop','@4'],['hmm','@6']]},
  {say:'Ingat-ingat, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,C.o);g.restore()}
   chip(540,520,'Salat Subuh = … rakaat',C.b,k(0,'@1',.5),58);[1,2,3,4].forEach((n,i)=>popAt(k(0,'@4+'+(i*.12),.4),240+i*200,780,()=>{fcirc(0,0,76,'#fff',C.w,6);txt(String(n),0,30,84,C.w)}));
   qmark(540,1030,120,k(0,'@6',.4),t,C.p);txt('Jawab di soal berikutnya!',540,1250,58,C.w,k(1,.6,1));stars(540,330,250,k(1,.2,.5),t)}}]};
VIDS.salat2.note=(si,k)=>si===4?{a:1,lines:['Subuh 2 · Zuhur 4','Asar 4 · Magrib 3','Isya 4']}:null;
/* ===== Gaya ke-4: PIXEL ART 8-bit, potongan melintang (dari video referensi pemilik, 9 Des 2026) =====
   Adegan digambar di kanvas kecil (1 piksel = Q satuan logis) lalu diperbesar tanpa penghalusan.
   Label memakai huruf piksel 5×7 berbayang hitam + garis penunjuk tipis (gaya callout). */
const Q=4,PF={};
(()=>{const D={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,17,25,21,19,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],X:[17,17,10,4,10,17,17],Y:[17,17,17,10,4,4,4],Z:[31,1,2,4,8,16,31],
 0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],3:[31,2,4,2,1,17,14],4:[2,6,10,18,31,2,2],5:[31,16,30,1,1,17,14],6:[6,8,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,2,12],
 ' ':[0,0,0,0,0,0,0],'.':[0,0,0,0,0,12,12],',':[0,0,0,0,12,4,8],'!':[4,4,4,4,4,0,4],'?':[14,17,1,2,4,0,4],'-':[0,0,0,31,0,0,0],'/':[0,1,2,4,8,16,0],':':[0,12,12,0,12,12,0],'°':[12,18,18,12,0,0,0],'+':[0,4,4,31,4,4,0],'=':[0,0,31,0,31,0,0],'>':[16,24,28,30,28,24,16],'<':[1,3,7,15,7,3,1]};Object.assign(PF,D)})();
function pxText(s,x,y,u,col='#fff',align='left',p=1,sh='#0b0f1e'){if(p<=0)return;s=String(s).toUpperCase();const n=Math.ceil(s.length*clamp(p)),w=s.length*6*u-u;let x0=align==='center'?x-w/2:align==='right'?x-w:x;
 const draw=(ox,oy,c)=>{g.fillStyle=c;for(let i=0;i<n;i++){const G=PF[s[i]];if(!G)continue;for(let r=0;r<7;r++){const b=G[r];if(!b)continue;for(let c2=0;c2<5;c2++)if(b&(16>>c2))g.fillRect(x0+i*6*u+c2*u+ox,y+r*u+oy,u,u)}}};
 if(sh){draw(-u*.5,0,sh);draw(u*.5,0,sh);draw(0,-u*.5,sh);draw(0,u*.6,sh);draw(u*.6,u*.6,sh)}draw(0,0,col);return w}
function hud(fn){if(S&&S.hq)S.hq.push(fn);else fn()}
function callout(tx,ty,lx,ly,s,p,col='#fff',u=6){if(p<=0)return;hud(()=>{const w=String(s).length*6*u-u,a=clamp(p*2),up=ly>ty,ay=up?ly-14:ly+7*u+12;
 const ex=Math.abs(lx-tx)<Math.abs(lx+w-tx)?lx:lx+w,ex2=lerp(ex,tx,0),pl=clamp(p*1.6);g.save();g.globalAlpha=a;
 g.fillStyle='#0b0f1e';g.fillRect(tx-9,ty-9,18,18);g.fillStyle=col;g.fillRect(tx-5,ty-5,10,10);
 [[7,'#0b0f1e'],[3,col]].forEach(([lw,c])=>{g.strokeStyle=c;g.lineWidth=lw;g.lineCap='butt';g.beginPath();g.moveTo(tx,ty);g.lineTo(lerp(tx,ex2,pl),lerp(ty,ay,pl));if(pl>=1){g.lineTo(ex===lx?lx+w:lx,ay)}g.stroke()});
 g.restore();pxText(s,lx,ly,u,col,'left',clamp(p*1.5-.4))})}
function brackets(x,y,w,h,p,t){if(p<=0)return;hud(()=>{const L=44,blink=Math.sin(t*9)>-.6;if(!blink)return;g.save();g.globalAlpha=clamp(p*2);[[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]].forEach(([a,b,dx,dy])=>{[[10,'#0b0f1e'],[5,'#fff']].forEach(([lw,c])=>{g.strokeStyle=c;g.lineWidth=lw;g.lineCap='square';g.beginPath();g.moveTo(a,b+dy*L);g.lineTo(a,b);g.lineTo(a+dx*L,b);g.stroke()})});g.restore()})}
const snp=v=>Math.round(v/Q)*Q;
function pr(x,y,w,h,col){g.fillStyle=col;g.fillRect(snp(x),snp(y),Math.max(Q,snp(w)),Math.max(Q,snp(h)))}
function pdisk(cx,cy,r,col){g.fillStyle=col;for(let yy=-r;yy<=r;yy+=Q){const hw=Math.sqrt(Math.max(0,r*r-yy*yy));g.fillRect(snp(cx-hw),snp(cy+yy),Math.max(Q,snp(hw*2)),Q)}}
function pring(cx,cy,r,col,n=48){g.fillStyle=col;for(let i=0;i<n;i++){const a=i*TAU/n;g.fillRect(snp(cx+Math.cos(a)*r),snp(cy+Math.sin(a)*r),Q,Q)}}
const HX={};function rgbOf(h){return HX[h]||(HX[h]=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)])}
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];const bay=(x,y)=>(BAY[(y&3)*4+(x&3)]+.5)/16,h2=(x,y)=>hash(x*12.9898+y*78.233);
function ramp(pal,t,x,y){const v=clamp(t)*(pal.length-1),i=Math.floor(v);return pal[Math.min(pal.length-1,i+(v-i>bay(x,y)?1:0))]}
function pxc(key,w,h,fn){const M=S.pxc||(S.pxc={});if(M[key])return M[key];const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),d=im.data;
 const P=(X,Y,col)=>{X=X|0;Y=Y|0;if(X<0||Y<0||X>=w||Y>=h||!col)return;const o=(Y*w+X)*4,c3=rgbOf(col);d[o]=c3[0];d[o+1]=c3[1];d[o+2]=c3[2];d[o+3]=255};
 fn(P,w,h);x.putImageData(im,0,0);M[key]=c;return c}
function blit(c,x,y,s=1){g.imageSmoothingEnabled=false;g.drawImage(c,snp(x),snp(y),c.width*Q*s,c.height*Q*s)}
function pixScene(si,k,L,kk){if(!S.pc){S.pc=document.createElement('canvas');S.pc.width=W/Q;S.pc.height=H/Q;S.pg=S.pc.getContext('2d')}const P=S.pg;P.setTransform(1,0,0,1,0,0);P.clearRect(0,0,S.pc.width,S.pc.height);P.setTransform(1/Q,0,0,1/Q,0,0);P.imageSmoothingEnabled=false;g=P;S.hq=[];P.save();P.beginPath();P.rect(0,180,W,1120);P.clip();
 try{S.V.scenes[si].draw(k,S.clock,S)}catch(e){console.warn(e)}P.restore();
 L.imageSmoothingEnabled=false;L.setTransform(1,0,0,1,0,0);L.drawImage(S.pc,0,0,S.lay.width,S.lay.height);L.setTransform(kk,0,0,kk,0,0);L.fillStyle='rgba(0,0,0,.07)';for(let y=0;y<H;y+=8)L.fillRect(0,y,W,3);g=L;const q=S.hq;S.hq=null;q.forEach(f=>{try{f()}catch(e){console.warn(e)}})}
/* ===== IPAS Kelas 5: Berkenalan dengan bumi (gaya pixel, potongan melintang) ===== */
const SKY=['#2f5fa8','#3f78bf','#5a93d1','#7fb0e0','#a9cdee'];
function pxSky(P,w,y0,y1){for(let y=y0;y<y1;y++)for(let x=0;x<w;x++)P(x,y,ramp(SKY,(y-y0)/(y1-y0),x,y))}
function pxSoil(P,x,y,deep){const n=h2(x,y),c=deep?['#5e3820','#6e4428','#7a4a2a']:['#7a4a2a','#8f5a33','#6e4428'];P(x,y,n<.08?'#9a9aa3':c[Math.floor(h2(x>>1,y>>1)*3)])}
function pxRock(P,x,y,t=0){const n=h2(x>>1,(y>>1)+t*7);P(x,y,n<.1?'#4a4650':['#6b6b75','#7a7680','#5e5a63','#857d74'][Math.floor(h2((x+y*3)>>2,t)*4)])}
function pxTree(P,x,y,s=1){for(let j=0;j<12*s;j++){P(x,y-j,'#5b3a22');P(x+1,y-j,'#4a2e1a')}const r=8*s;for(let yy=-r;yy<=r;yy++)for(let xx=-r-2;xx<=r+2;xx++){const d=(xx*xx)/((r+2)*(r+2))+(yy*yy)/(r*r);if(d<=1){const l=-xx*.5-yy;P(x+xx,y-12*s-r*.6+yy,l>r*.6?'#57b84a':l>-r*.3?'#3f9b3f':'#2f7d32')}}}
function pxHouse(P,x,y){for(let yy=0;yy<10;yy++)for(let xx=0;xx<16;xx++)P(x+xx,y-yy,(xx>=6&&xx<=9&&yy<6)?'#6b4226':(yy>=4&&yy<=6&&(xx===2||xx===3||xx===12||xx===13))?'#7ec8e3':'#f4e1c1');for(let r=0;r<7;r++)for(let xx=-1+r;xx<=16-r;xx++)P(x+xx,y-10-r,r===0?'#8e2b20':'#c0392b')}
/* bumi utuh & bumi dibelah (setengah lingkaran) */
function cGlobe(){return pxc('globe',146,146,(P)=>{const c=73,R=70;for(let y=0;y<146;y++)for(let x=0;x<146;x++){const dx=x-c,dy=y-c,d=Math.hypot(dx,dy)/R;if(d>1)continue;const land=h2(Math.floor((x+dy*.3)/9),Math.floor(y/8))+h2(Math.floor(x/5),Math.floor(y/5))*.4>1.02;let col=land?(h2(x>>2,y>>2)<.5?'#3fa34d':'#4fb85a'):'#2a6fd1';const sh=(dx+dy)/R;if(sh>.55&&bay(x,y)<(sh-.55)*2)col=land?'#2a7a37':'#1d4f9e';if(sh<-.75&&bay(x,y)<.4)col=land?'#7bd389':'#5a9be8';if(d>.96)col='#1d3f7a';P(x,y,col)}})}
function cHalf(){return pxc('half',262,132,(P)=>{const cx=131,cy=130,R=125;for(let y=0;y<132;y++)for(let x=0;x<262;x++){const d=Math.hypot(x-cx,y-cy)/R;if(d>1||y>cy)continue;let col;
 if(d>.985)col=h2(Math.floor(Math.atan2(y-cy,x-cx)*14),1)>.55?'#3fa34d':'#2a6fd1';else if(d>.955)col=h2(x,y)<.2?'#6e5139':'#8d6e4f';
 else if(d>.55)col=ramp(['#e8622a','#cf4a27','#b3342a','#962a25'],(d-.55)/.4+ (h2(x>>2,y>>2)-.5)*.25,x,y);else if(d>.19)col=ramp(['#ffd166','#ffb43b','#f08c2b'],(d-.19)/.36,x,y);else col=ramp(['#ffffff','#fff3b0','#ffe066'],d/.19,x,y);P(x,y,col)}})}
function pxStars(t){for(let i=0;i<46;i++){const x=hash(i*3.1)*1080,y=190+hash(i*7.7)*480;if(Math.sin(t*2+i)>-.3)pr(x,y,Q,Q,i%5?'#c9d6ff':'#fff')}}
function vnz(x,y){const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=h2(xi,yi),b=h2(xi+1,yi),c=h2(xi,yi+1),d=h2(xi+1,yi+1);return lerp(lerp(a,b,u),lerp(c,d,u),v)}
function fbm(x,y){return vnz(x,y)*.55+vnz(x*2.1,y*2.1)*.3+vnz(x*4.3,y*4.3)*.15}
const LANDM_B64='AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/v8/IOD//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//+H/////3//AAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD//3/+//////8PAAAAAAAAAHj8AwAAAD8AAAAAAAAAAAAAAAAAAAAAAAAACPD//wP4//////8BAACA/z8AAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAABw+J3///n//////38AAACA/wMAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAIA4BDDyP+D///////8BAAAAPA4AAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAPzH0PP/P4D///////8AAAAAAAAAAAAA8AEAAID/HwAAAAAAAAAAAAAAAAAAAKD/gz//DwAA/v////8BAAAAAAAAAADABwAA4P//PwAA4N8AAAAAAAAAAAAAAAYYADD5BgAA+P////8BAAAAAAAAAAD4AAAA/P//HwAAAAEAAAAAAAAAAAAAgP8Bhvf5fwAA8P///38AAAAAAAAAAAAcAATg/////4cPAAYAAAAAAAAAAAAAgP9/x2/8/wEA8P///z8AAAAAAAAAAAAPAJ7u//////8fgD8AAAAAAwAAAAAAAOf/D3b8/x8A4P///z8AAAAAAAAAAAAPAO////////8///8HAAAAAADw/wAAAID/P/j4//8A4P///zcAAAAAAPwHAAAQgN//////////////DwAAAAD+//+h/4//f/7Do/8B4P7//w8AAAAA4P8fAAAAn9///////////////99/A8D///////+7D+7Pg/8BgP///wEAAAAA/P//AwL7/5//////////////////HwD////////////vh/kPwP//BwAAAAAA+P//H/P//9///////////////////8P8////////////Afw/wP//ASAIAAAA/v//X////////////////////////eH////////////fAP4ZgP8fAPA/AAAA/+N/8P//////////////////////QMD7///////////Pw/8HAP8PAOA/AADA//F//v////////////////////9/AAD8///////////DAPAPAP4HAAADAADw//z///////////////////////9/AID///////////8Aw6QDAPwDAAAAAAD8P/7///////////////////////9fAMD//////////z8AwA8AAPgDAAAAAAD+H/7/////////////////////cf8BAID///3//////z8AwH8AAMABAAAAAAD+P/7///////////////////9/wH8AAAD8NwD//////x8AwH8MAAAAAAAAAAD+f3D///////////////////99cAAAAADACwD8/////38AwP8eAAAAAAAAgAGcH/z//////////////////wMAOAAAAADADADw//////8AgP8/AAAAAAAA4AMAX/T//////////////////wAAfgAAAAAwAADg//////8PkP9/AAAAAAAAwANwH/7/////////////////PwAAfwAAAAAeAADA//////9/wP//AAAAAAAA4APwA/7/////////////////HwAAPwAAAIAAAAAA/v//////8///BwAAAAAAuA/g8///////////////////PwAAHwAAAAAAAACA/P//////4///DwAAAAAAPA78/////////////////////wUADwAAAAAAAAAA+f//////5///DwAAAAAAvD///////////////////////wcABwAAAAAAAAAA8P//////////DwAAAAAAhJ///////////////////////wUAAgAAAAAAAAAA8P//////////DAAAAAAAgOH//////////////////////w2AAAAAAAAAAAAA4P////////8xPAAAAAAAAPT//////////////////////w0AAAAAAAAAAAAAgP////////8PfgAAAAAAgP///////////////////////wQAAAAAAAAAAAAAgP////////8HeAAAAAAAAP7/////////////////////fwQAAAAAAAAAAAAAAP////////+/AAAAAAAAAPz//////B/+////////////PwQAAAAAAAAAAAAAAP////////9/AAAAAAAAAPj////j/w/+////////////HwAAAAAAAAAAAAAAAP////////8MAAAAAAAAAPj/+f8B/If/////////////DwQAAAAAAAAAAAAAAP///////z8EAAAAAAAAeP3H8/8B8If/////////////Bz4AAAAAAAAAAAAAgP///////x8AAAAAAAAA+H+gw/8A4A/+//////////9/AA8AAAAAAAAAAAAAAP///////z8AAAAAAAAA+H8gj//x4R/8//////////8/AAEAAAAAAAAAAAAAAP///////wcAAAAAAAAA+B8wuN///z/+/////////98fAAMAAAAAAAAAAAAAAP///////wMAAAAAAAAA+A8wEMf//x/8/////////2cOAAMAAAAAAAAAAAAAAP7//////wEAAAAAAAAA+A8AEM7//x/8/////////wMegAEAAAAAAAAAAAAAAP7//////wAAAAAAAAAA+AcABob//z/8/////////zccwAEAAAAAAAAAAAAAAPz//////wAAAAAAAAAAQOB/AAA3/////////////x888AEAAAAAAAAAAAAAAPj//////wAAAAAAAAAAQPh/AAAg/////////////w8c/gEAAAAAAAAAAAAAAPj/////fwAAAAAAAAAA4P8/AAAA/////////////w+MHwAAAAAAAAAAAAAAAMD/////HwAAAAAAAAAA8P9/AACA/////////////x/gAwAAAAAAAAAAAAAAAID/////DwAAAAAAAAAA+P//BweA/////////////x/AAAAAAAAAAAAAAAAAAID/////BwAAAAAAAAAA/P//D3/M/////////////z9AAAAAAAAAAAAAAAAAAAD5////BwAAAAAAAAAA/P///////////////////z8AAAAAAAAAAAAAAAAAAAD+/z8HBgAAAAAAAAAA/P///////8///////////z8AAAAAAAAAAAAAAAAAAAD0/w8ABgAAAAAAAAAA/////////5///////////z8AAAAAAAAAAAAAAAAAAADu/wcADgAAAAAAAACA//////+//x///////////x8AAAAAAAAAAAAAAAAAAADY/wcADAAAAAAAAADA//////8//z/k/////////w8AAAAAAAAAAAAAAAAAAACQ/wcACAAAAAAAAADg//////9//v/I/////////w8AAAAAAAAAAAAAAAAAAAAw/wcAAAAAAAAAAADg//////9//v8cgP///////ycAAAAAAAAAAAAAAAAAAABg/gMAAAAAAAAAAADw/////////P9/AP///////zEAAAAAAAAAAAAAAAAAAAAA/AMAPQAAAAAAAAD4////////+P//AP7/////fxAAAAAAAAAAAAAAAAAAAAAA+AcYYAAAAAAAAAD4////////+f9/APz/B///DgAAAAAAAAAAAAAAAAAAAAAA/AcewAMAAAAAAAD4////////8f9/AOD/B/9/BAAAAAAAAAAAAAAAAQAAAAAA+A8eADgAAAAAAADw////////4f8/AOD/Af4/BgAAAAAAAAAAAAAAAAAAAAAA8N8PQPwCAAAAAADw////////4/8fAOD/APw/AiAAAAAAAAAAAAAAAAAAAAAAgP8PAAAAAAAAAADw////////x/8HAOB/APx/ADAAAAAAAAAAAAAAAAAAAAAAAP4PAAAAAAAAAAD4////////h/8BAOA/APz/ADAAAAAAAAAAAAAAAAAAAAAAAID/AAAAAAAAAAD4////////j/8AAMAPAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAAAAAAAD4////////nx8AAMAPAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD8AQAAAAAAAAD4////////vwcAAIAPAMD/AfAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAD4/////////wAAAIAPAMD8AaABAAAAAAAAAAAAAAAAAAAAAADAAGgAAAAAAADw////////f0AAAAAPAMD4AUADAAAAAAAAAAAAAAAAAAAAAADAAf9TAAAAAADg/////////38AAAAPAED4AMgBAAAAAAAAAAAAAAAAAAAAAACAE/9/AAAAAADA/////////38AAAAXAMAgAIACAAAAAAAAAAAAAAAAAAAAAAAA7///AAAAAACA/////////z8AAAASAMAAAIIDAAAAAAAAAAAAAAAAAAAAAAAAzP//AQAAAACA/////////z8AAAAwAIABAMAHAAAAAAAAAAAAAAAAAAAAAAAAwP//AwAAAAAA/v///////x8AAAAwAAADAAMDAAAAAAAAAAAAAAAAAAAAAAAAgP//fwAAAAAA/A/+/////x8AAAAAAAgHAAcAAAAAAAAAAAAAAAAAAAAAAAAAgP///wAAAAAAEAD8/////w8AAAAAADAOwAMAAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAAAAADA/////wcAAAAAAGAO4AMAAAAAAAAAAAAAAAAAAAAAAAAA4P///wEAAAAAAADA/////wMAAAAAAOAN+AMAAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADg/////wEAAAAAAIAP/gcYAAAAAAAAAAAAAAAAAAAAAAAA8P///wMAAAAAAADg/////wAAAAAAAIAP/vMYAAAAAAAAAAAAAAAAAAAAAAAB+P///w8AAAAAAADg////PwAAAAAAAAAP/gPIAQAAAAAAAAAAAAAAAAAAAAAA+P///38AAAAAAADg////PwAAAAAAAAAf/HmAAwAAAAAAAAAAAAAAAAAAAAAA+P////8BAAAAAADA////HwAAAAAAAAB+/DkA9wEAAAAAAAAAAAAAAAAAAAAA+P////8fAAAAAACA////DwAAAAAAAAA8wHhU/g8AAAAAAAAAAAAAAAAAAAAA+P////8/AAAAAAAA////DwAAAAAAAAA4AGgA+D8QAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAAAwAEAAwD8OAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA////BwAAAAAAAADAAQAAxP+AAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA/v//DwAAAAAAAACAPwCAwP8AAAAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//BwAAAAAAAAAA4D8GAM8AAgAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//DwAAAAAAAAAAAAgBAIADEAAAAAAAAAAAAAAAAAAAwP////9/AAAAAAAA/P//HwAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAgP////9/AAAAAAAA/P//HwAAAAAAAAAAAADAAQQAAAAAAAAAAAAAAAAAAAAAgP////8/AAAAAAAA/v//HyAAAAAAAAAAAACAHwQAAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA/v//HzAAAAAAAAAAAADAHw4AAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzAAAAAAAAAAAADuDx4AAAAAAAAAAAAAAAAAAAAAAP7///8fAAAAAAAA////H3wAAAAAAAAAAAD/Hx4AAAAAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAA////Dz8AAAAAAAAAAAD/Pz4AAACAAAAAAAAAAAAAAAAAAPD///8fAAAAAAAA////Az8AAAAAAAAAAMD//z8AAABgAAAAAAAAAAAAAAAAAOD///8PAAAAAAAA////AR8AAAAAAAAAAMD//z8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAOD///8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAPz///8BAAEAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P9/gA8AAAAAAAAAgP////8BAAIAAAAAAAAAAAAAAAAAAMD///8DAAAAAAAA/P//gA8AAAAAAAAAwP////8HAAAAAAAAAAAAAAAAAAAAAOD//38AAAAAAAAA/P//AA8AAAAAAAAAwP////8HAAAAAAAAAAAAAAAAAAAAAOD//x8AAAAAAAAA+P9/AAcAAAAAAAAA4P////8PAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAIAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAAAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAAAAAAAAAAAwP////8/AAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA8P8PAAAAAAAAAAAAwP////8/AAAAAAAAAAAAAAAAAAAAAOD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wEAAAAAAAAAwP8DAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wAAAAAAAAAAwP8BAAAAAAAAAAAAAP8D/P8PAAAAAAAAAAAAAAAAAAAAAPD/fwAAAAAAAAAAwH8AAAAAAAAAAAAAgP8A+P8PAAAAAAAAAAAAAAAAAAAAAPD/PwAAAAAAAAAAgAEAAAAAAAAAAAAAgAcA6P8HAAAAAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P8HAAACAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAEAAAAAAAAAAAAAAAAAPz/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAIAAAAAAAAAAAAAAAAAPz/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGwAAAA8AAAAAAAAAAAAAAAAAPg/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAPAAAAAAAAAAAAAAAAAPwPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAIADAAAAAAAAAAAAAAAAAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAMABAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH6AAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAIAfAAAAgHB/fADGfwAAAAAAAAAAAAAAAAAAAAAAAIAHAAAAAAAAAAAAAAAAAPz/DwCA/////////z8AAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAg4P///wP8//////////9nAAAAAAAAAAAAAAAAAAAAAHg/AAAAAAAAAAAAAABg+P///wH/////////////DwAAAAAAAAAAAAAAAAAAAPM/AAAAAAAAAAA9fwb+//////H/////////////3wMAAAAAAAAAAAAAAAAAAP5+AAAAAAAA//////////////j//////////////z8AAAAAAAAAAAAAAA4AAHh+AAAAAACA////////////f////////////////z8AAAAAAAAAYAAA4P//eP9/AAAAAADw/////////////////////////////wcAAAAAAAAAkfY3gP////9/AAAAAAD8/////////////////////////////wEAAAAAALD///////////8PAAAAAID/////////////////////////////fwAAAAAAgP///////////38AAAAAwP//////////////////////////////fwAAAADA/////////////wMAAAAA/P///////////////////////////////wAAAAAA////////////PwAAAPwA/////////////////////////////////wUAAAAf8P///////////3ADAP4B+v//////////////////////////////HwAAAAAAwP///////////wDgwB8A/v//////////////////////////////HwAAAAAA/v////////////8PAAD8////////////////////////////////HwAAAAAA/P////////////8/8P///////////////////////////////////wEAAPj///////////////////////////////////////////////////////8AAPh/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
let LANDM=null;function landAt(lon,lat){if(!LANDM){const s=atob(LANDM_B64);LANDM=new Uint8Array(s.length);for(let i=0;i<s.length;i++)LANDM[i]=s.charCodeAt(i)}let x=Math.floor(((lon+180)%360+360)%360),y=Math.min(179,Math.max(0,Math.floor(90-lat)));const i=y*360+x;return(LANDM[i>>3]>>(i&7))&1}
function cGlobe2(){return pxc('globe2',190,190,(P)=>{const c=95,R=95;for(let y=0;y<190;y++)for(let x=0;x<190;x++){const dx=x-c,dy=y-c,d=Math.hypot(dx,dy)/R;if(d>1)continue;
 const z=Math.sqrt(1-Math.min(1,d*d)),ux=dx/R/(.6+.4*z),uy=dy/R/(.6+.4*z),cl=fbm(ux*4+11,uy*6+2);const px_=dx/R,py_=-dy/R,pz_=Math.sqrt(Math.max(0,1-px_*px_-py_*py_)),c0=Math.cos(-.1),s0=Math.sin(-.1),la_=Math.asin(Math.max(-1,Math.min(1,py_*c0+pz_*s0)))*180/Math.PI,lo_=112+Math.atan2(px_,pz_*c0-py_*s0)*180/Math.PI,ld=landAt(lo_,la_),n=ld?(fbm(ux*6,uy*6)>.5?.7:.6):.4;
 let col=ld?(n>.66?'#2f8f3f':'#4fb85a'):'#2a6fd1';if(Math.abs(la_)>66)col=ld?'#e9f2fb':col;if(cl>.71)col=cl>.76?'#ffffff':'#dfe9f5';
 const sh=(dx+dy)/R;if(sh>.5&&bay(x,y)<(sh-.5)*1.6)col=n>.56?'#226b2f':'#1b4c99';if(sh<-.8&&bay(x,y)<.35)col='#8fc1f2';if(d>.97)col='#16346a';P(x,y,col)}})}
function cDisk(){return pxc('disk',190,190,(P)=>{const c=95,R=95;for(let y=0;y<190;y++)for(let x=0;x<190;x++){const d=Math.hypot(x-c,y-c)/R;if(d>1)continue;let col;
 if(d>.975)col=h2(Math.floor(Math.atan2(y-c,x-c)*14),1)>.55?'#3fa34d':'#2a6fd1';else if(d>.94)col=h2(x,y)<.2?'#6e5139':'#8d6e4f';
 else if(d>.55)col=ramp(['#e8622a','#cf4a27','#b3342a','#962a25'],(d-.55)/.39+(h2(x>>2,y>>2)-.5)*.25,x,y);else if(d>.19)col=ramp(['#ffd166','#ffb43b','#f08c2b'],(d-.19)/.36,x,y);else col=ramp(['#ffffff','#fff3b0','#ffe066'],d/.19,x,y);P(x,y,col)}})}
const ECX=540,ECY=820,ER=380;
function diskEarth(t,a=1,sx=1){g.save();g.globalAlpha=a;g.imageSmoothingEnabled=false;g.translate(ECX,ECY);g.scale(sx,1);g.drawImage(cDisk(),-ER,-ER,ER*2,ER*2);g.restore();if(sx<.98)return;g.save();g.globalAlpha=a*.9;
 for(let i=0;i<40;i++){const ph=t*.35+i*1.7,a0=hash(i)*TAU,r=ER*(.75+.14*Math.sin(ph)),an=a0+.1*Math.cos(ph);pr(ECX+Math.cos(an)*r,ECY+Math.sin(an)*r,Q,Q,i%3?'#ff9f43':'#ffd166')}
 for(let i=0;i<16;i++){const an=hash(i+3)*TAU+t*.2,r=ER*(.24+hash(i+9)*.28)+Math.sin(t*3+i)*8;pr(ECX+Math.cos(an)*r,ECY+Math.sin(an)*r,Q,Q,'#fff3b0')}g.restore()}
function splitEarth(k,t,b,w,np){/* bumi bulat → garis belah → separuh kanan terlempar, separuh kiri berputar memperlihatkan isinya */
 const G=cGlobe2(),D=cDisk(),cut=k(b,w,.5),o=easeIO(k(b,w+'+.5',2.4)),th=o*Math.PI/2,R2=ER*2,sc=np?1:pop(k(b,0,.6));g.imageSmoothingEnabled=false;
 if(o<=0){g.save();g.translate(ECX,ECY);g.scale(sc,sc);g.drawImage(G,-ER,-ER,R2,R2);g.restore()}
 else{g.save();g.beginPath();g.rect(ECX,0,W,H);g.clip();g.globalAlpha=1-o;g.translate(ECX+o*620,ECY+o*120);g.rotate(o*.5);g.drawImage(G,-ER,-ER,R2,R2);g.restore();
  g.save();g.beginPath();g.rect(0,0,ECX,H);g.clip();g.translate(ECX,ECY);g.scale(Math.cos(th),1);g.drawImage(G,-ER,-ER,R2,R2);g.restore();
  diskEarth(t,1,Math.max(.001,Math.sin(th)))}
 if(cut>0&&o<.35){const y0=ECY-ER-40,len=(R2+80)*cut;g.save();g.globalAlpha=1-o*2.8;pr(ECX-10,y0,20,len,'rgba(255,224,102,.55)');pr(ECX-4,y0,8,len,'#ffffff');g.restore()}
 if(o>0&&o<.6)for(let i=0;i<16;i++){const f=o/.6,a=hash(i)*TAU;pr(ECX+Math.cos(a)*f*ER*1.1,ECY+Math.sin(a)*f*ER*.9,Q*2,Q*2,i%2?'#ffe066':'#ffffff')}}
const HX0=20,HY0=660;/* letak bumi dibelah: pusat (540,1180), R=500 */
function halfEarth(t,a=1){g.save();g.globalAlpha=a;blit(cHalf(),HX0,HY0);g.globalAlpha=a*.9;for(let i=0;i<34;i++){const ph=t*.35+i*1.7,a0=.15+hash(i)*2.85,r=380+70*Math.sin(ph),an=a0+.1*Math.cos(ph);pr(540+Math.cos(an)*r,1180-Math.sin(an)*r,Q,Q,i%3?'#ff9f43':'#ffd166')}
 for(let i=0;i<14;i++){const an=hash(i+3)*Math.PI,r=110+hash(i+9)*150+Math.sin(t*3+i)*12;pr(540+Math.cos(an+t*.2)*r,1180-Math.sin(an+t*.2)*r,Q,Q,'#fff3b0')}g.restore()}
/* potongan melintang untuk tenaga endogen */
const FX=y=>110-(y-72)*.156;
function cEndo(part){return pxc('endo'+part,270,280,(P)=>{for(let y=0;y<280;y++)for(let x=0;x<270;x++){const left=x<FX(Math.max(72,y));
  const vol=y<70&&(Math.abs(x-215)<9?y>=24:y>=20+(Math.abs(x-215)-9)*1.05);
  if(part==='L'){if(!left||y<70||y>=200)continue}else if(left&&y>=70&&y<200){P(x,y,ramp(SKY,1,x,y));continue}
  if(y<70&&!vol){P(x,y,ramp(SKY,y/70,x,y));continue}
  if(vol){P(x,y,(x>215?'#5f5350':'#7a6a64'));if(h2(x,y)<.08)P(x,y,'#8d7d76');continue}
  if(y<73){P(x,y,y===70?'#7bd389':'#4caf50');continue}
  if(y<200){const b=Math.floor((y+3*Math.sin(x*.05))/16);if(b<=5)pxSoil(P,x,y,b>4);else pxRock(P,x,y,b);if(Math.abs(x-215)<3&&y<205)P(x,y,'#3b2b2b');continue}
  const ch=((x-215)/28)**2+((y-214)/13)**2<1;P(x,y,ch?ramp(['#ffe066','#ffb43b','#ff8c1a'],((x-215)/28)**2+((y-214)/13)**2,x,y):ramp(['#e0602a','#c43c22','#a1261f'],(y-200)/80+(h2(x>>2,y>>2)-.5)*.4,x,y))}
 if(part==='L'){pxHouse(P,18,69);pxHouse(P,52,69)}else{pxHouse(P,128,69);pxTree(P,95,70,.8);pxTree(P,160,70,.8)}})}
/* batu untuk erosi (tingkat 0..5) */
function cRock(L){return pxc('rock'+L,120,90,(P)=>{for(let y=0;y<90;y++)for(let x=0;x<120;x++){const e=((x-60)/56)**2+((y-62)/46)**2,n=h2(x>>2,y>>2);if(y>84||e>1-L*.085-(n-.5)*.12*L)continue;const l=(-(x-60)*.6-(y-62))/50;let col=l>.45?'#a7a3ad':l>-.1?'#8a8590':'#6b6772';if(h2(x,y)<.06)col='#5a5560';
  if(L>=2&&(Math.abs(x-48-Math.sin(y*.4)*3)<1&&y>30&&y<70||Math.abs(y-50-Math.sin(x*.5)*2)<1&&x>58&&x<88))col='#2b2830';P(x,y,col)}})}
function cEkso(){return pxc('ekso',270,280,(P)=>{pxSky(P,270,0,200);for(let y=0;y<200;y++)for(let x=0;x<270;x++){const m1=30+Math.abs(x-60)*1.05,m2=95+Math.abs(x-200)*.7;if(y>=m2&&y<200)P(x,y,ramp(['#8aa3c2','#6f88a8'],(y-m2)/100,x,y));if(y>=m1&&y<200)P(x,y,y<52+h2(x,2)*6?(x>60?'#d7e3f0':'#f1f5f9'):(x>60?'#6e7f96':'#7d8fa6'))}
 for(let y=200;y<280;y++)for(let x=0;x<270;x++){const riv=x>172&&y<216+Math.sin(x*.2)*2;if(riv){P(x,y,(h2(x>>1,y)<.12)?'#9fd3ff':'#3a86d4');continue}P(x,y,y<204?(y===200?'#7bd389':'#4caf50'):'#7a4a2a');if(y>=204)pxSoil(P,x,y,y>240)}
 [12,30,150].forEach(x=>pxTree(P,x,200,.9))})}
/* lereng untuk tanah longsor: bukit melengkung, bidang gelincir, massa tanah jadi butiran yang mengalir */
const LG=x=>228-150/(1+Math.exp((x-118)/26)),LXA=72,LXB=168,LD=18;
const LB=x=>x>LXA&&x<LXB?LG(x)+LD*Math.pow(Math.sin(Math.PI*(x-LXA)/(LXB-LXA)),.75):LG(x);
const lsMass=(x,y)=>x>LXA&&x<LXB&&y>=Math.ceil(LG(x))&&y<LB(x);
function dkHex(h,t){const c=rgbOf(h);return'#'+c.map(v=>Math.round(v*(1-t)).toString(16).padStart(2,'0')).join('')}
function lsBack(x,y){const m=118+16*Math.sin(x*.03+1)+7*Math.sin(x*.09),m2=150+10*Math.sin(x*.05+3);if(y>=m2)return ramp(['#5f7f73','#4f6f63'],(y-m2)/60,x,y);if(y>=m)return ramp(['#8aa3c2','#7590b0'],(y-m)/60,x,y);return ramp(SKY,y/200,x,y)}
function lsCell(x,y,wet){const d=y-LG(x);let c;
 if(x>=196&&d<3)c=d<1?((x>>2)%3===0?'#c9ccd2':'#7a7680'):'#5e5a63';
 else if(d<1)c='#7bd389';else if(d<2)c='#4caf50';else if(d<24)pxSoil((a,b,k)=>c=k,x,y,d>15);else pxRock((a,b,k)=>c=k,x,y,2);
 return wet&&!(x>=196&&d<3)&&d<24?dkHex(c,.3):c}
function lsHouse(P){const x0=232,y0=Math.ceil(LG(240))-1;for(let y=0;y<13;y++)for(let x=0;x<20;x++){const door=x>=8&&x<12&&y>5,win=(x>=2&&x<6||x>=14&&x<18)&&y>=3&&y<7;P(x0+x,y0-y,door?'#6e4428':win?(y===5||x===4||x===16?'#3a86d4':'#9fd3ff'):(x===0||x===19?'#d8c9a8':'#efe3c4'))}
 for(let y=0;y<9;y++)for(let x=-2-y;x<22+y;x++)if(x+y>=-2&&x-y<=21)P(x0+x+0,y0-13-(8-y),y===8?'#8f2d2d':((x+y)&3)?'#c0392b':'#a83224')}
function lsMap(mode){return pxc('ls'+mode,270,280,(P)=>{const wet=mode!=='dry';for(let y=0;y<280;y++)for(let x=0;x<270;x++){
  if(y<LG(x)||(mode==='scar'&&lsMass(x,y))){P(x,y,lsBack(x,y));continue}
  if(mode==='scar'&&x>=LXB&&x<228&&y-LG(x)<2){pxSoil((p,q,kk)=>P(x,y,dkHex(kk,.3)),x,y+3,false);continue}if(mode==='scar'&&x>LXA&&x<LXB){const d=y-LB(x);P(x,y,d<1?'#4a2e1a':d<7?dkHex(h2(x,y)<.5?'#6e4428':'#7a4a2a',.35):lsCell(x,y,true));continue}
  P(x,y,lsCell(x,y,wet))}lsHouse(P)})}
function lsParts(){if(S.lsP)return S.lsP;const src=[];for(let x=LXA+1;x<LXB;x++)for(let y=Math.ceil(LG(x));y<LB(x);y++){let c=lsCell(x,y,true);if(y-LG(x)<2&&h2(x,y*3)<.6)pxSoil((p,q,kk)=>c=dkHex(kk,.3),x,y+5,false);src.push({x0:x,y0:y,c})};
 const N=src.length,xc=190,R=36,ws=[];let sw=0;for(let x=xc-R-14;x<=xc+R;x++){const v=Math.pow(Math.max(0,1-((x-xc)/(x<xc?R+14:R))**2),.8);ws.push([x,v]);sw+=v}
 const tg=[];ws.forEach(([x,v])=>{const hh=Math.max(0,Math.round(v/sw*N+(h2(x,9)-.5)*3*v)),b=Math.ceil(LB(x))-1;for(let j=0;j<hh;j++)tg.push([x,b-j])});
 let e=0;while(tg.length<N){const x=xc-6+(e%12),b=Math.ceil(LB(x))-1;let top=b;tg.forEach(([tx,ty])=>{if(tx===x&&ty<=top)top=ty-1});tg.push([x,top]);e++}tg.length=N;
 src.sort((p,q)=>q.x0-p.x0||p.y0-q.y0);tg.sort((p,q)=>q[0]-p[0]||p[1]-q[1]);
 src.forEach((p,i)=>{p.x1=tg[i][0];p.y1=tg[i][1];p.h0=LB(p.x0)-p.y0;p.h1=LB(p.x1)-p.y1;const f=(p.x0-LXA)/(LXB-LXA);p.dl=.16*(1-f)+.06*h2(p.x0,p.y0);p.du=.62+.18*h2(p.y0,p.x0);p.j=h2(p.x0*3,p.y0*5)});
 const tr={};[96,124,150].forEach(tx=>{let b=null,bd=1e9;src.forEach(p=>{const dd=Math.abs(p.x0-tx)+Math.abs(p.y0-Math.ceil(LG(tx)));if(dd<bd){bd=dd;b=p}});tr[tx]=b});
 return S.lsP={src,tr}}
function lsPos(p,sl){const l=clamp((sl-p.dl)/p.du),u=l<.5?2*l*l:1-2*(1-l)*(1-l),x=lerp(p.x0,p.x1,u);return[x,LB(x)-lerp(p.h0,p.h1,u)-Math.sin(Math.PI*u)*p.j*2.5,u]}
const lsX=x=>x*Q,lsY=y=>180+y*Q;
/* pemandangan dari atas (bisa disambung ke segala arah) */
function cTop(){return pxc('top1',270,280,(P)=>{const PX=y=>135+10*Math.sin(y*TAU/280);
 for(let y=0;y<280;y++)for(let x=0;x<270;x++){const n=h2(x>>2,y>>2);let c=n<.33?'#4caf50':n<.66?'#45a64a':'#52b356';if(h2(x,y)<.05)c='#7bd389';
  if(x>172&&x<262&&y>14&&y<124){const fx=(x-172)%30,fy=(y-14)%36;c=fx<2||fy<2?'#c5a46d':((y>>2)&1?'#9ccc65':'#8bc34a')}
  if(x>14&&x<94&&y>190&&y<262){const fx=(x-14)%27,fy=(y-190)%24;c=fx<2||fy<2?'#c5a46d':((x>>2)&1?'#a5d46a':'#8bc34a')}
  const d=Math.abs(x-PX(y));if(d<5)c=d>3.5?'#b08850':(h2(x,y)<.1?'#a8835a':'#c8a26b');P(x,y,c)}
 [[52,52],[206,170],[226,206]].forEach(([hx,hy])=>{for(let y=-7;y<8;y++)for(let x=-10;x<11;x++)P(hx+x+2,hy+y+2,'#2e6b3a');for(let y=-7;y<8;y++)for(let x=-10;x<11;x++)P(hx+x,hy+y,y===0?'#7f1d1d':y<0?'#e04a3a':'#b03024')});
 const T=[[20,20],[95,30],[112,96],[30,120],[70,150],[160,150],[105,200],[175,250],[240,140],[250,250],[160,40],[60,95],[120,255],[200,100],[15,175],[250,30],[110,150]];
 T.forEach(([cx,cy],i)=>{const r=6+(i%3)*1.5;for(let y=-r-2;y<=r+2;y++)for(let x=-r-2;x<=r+2;x++){if((x-2)**2+(y-2)**2<=r*r)P(cx+x,cy+y,'#2a5e2f')}
   for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){const d=(x*x+y*y)/(r*r);if(d>1)continue;const l=-x-y;P(cx+x,cy+y,l>r*.5?'#69c45c':l>-r*.4?'#3f9b3f':'#2f7d32')}})})}
/* anak dilihat dari atas (berjalan ke atas): rambut, bahu berseragam, tas punggung */
function kidTop(x,y,ph,u=Q){const D=(a,b,w,h,c)=>pr(x+a*u,y+b*u,w*u,h*u,c),l=Math.round(ph*2);
 softShadow(x+u,y+2*u,6*u,4*u,.5);
 D(-2,1-l,2,4,'#b03024');D(0,1+l,2,4,'#c0392b');D(-2,4-l,2,1,'#222');D(0,4+l,2,1,'#222');
 D(-5,-1+l,1,3,'#d9a066');D(4,-1-l,1,3,'#d9a066');D(-4,-1,8,3,'#f4f4f4');D(-2,1,4,3,'#2a6fd1');D(-2,1,4,1,'#1f5bb8');
 D(-2,-4,4,4,'#1a1a1a');D(-1,-5,2,1,'#1a1a1a');D(-1,-3,1,1,'#3a3a3a')}
/* anak berjalan: tanpa wajah (kepala polos), seragam SD, tas punggung */
function walker(fx,fy,ph,u=Q){const D=(x,y,w,h,c)=>pr(fx+x*u,fy+y*u,w*u,h*u,c),sk='#d9a066',l=Math.round(ph*2);
 D(-2-l,-11,2,10,'#b03024');D(-2-l,-1,3,1,'#222');D(0+l,-11,2,10,'#c0392b');D(0+l,-1,3,1,'#2b2b2b');
 D(-5,-20,2,8,'#2a6fd1');D(-3,-21,6,9,'#f4f4f4');D(-3,-12,6,1,'#2b2b2b');D(-1+l,-20,2,7,'#e6e6e6');D(-1+l,-13,2,2,sk);
 D(-1,-22,2,1,sk);D(-3,-27,6,5,sk);D(-2,-28,4,1,sk);D(-3,-29,6,2,'#1a1a1a');D(-3,-27,2,2,'#1a1a1a');D(-2,-30,4,1,'#1a1a1a')}
function roots(x,y,col,p){if(p<=0)return;[[-60,50],[-30,90],[0,110],[35,85],[65,45],[-45,20],[50,20]].forEach(([dx,dy],i)=>{const n=8;for(let j=0;j<=n*clamp(p*1.4-i*.06);j++){const f=j/n;pr(x+dx*f+Math.sin(f*6+i)*6,y+dy*f,Q*2,Q*2,col)}})}
function ptree(x,y,s,p){if(p<=0)return;const yy=y-(1-ease(clamp(p)))*0;pr(x-4,yy-60*s,8,60*s,'#5b3a22');pdisk(x,yy-70*s-28*s,36*s*pop(clamp(p)),'#2f7d32');pdisk(x-8,yy-70*s-36*s,24*s*pop(clamp(p)),'#3f9b3f');pdisk(x-14,yy-70*s-44*s,10*s*pop(clamp(p)),'#57b84a')}
let PXC=null;function px3(S,x,y,w,h,f=4){const c=V3D.render(S);if(!PXC){PXC=document.createElement('canvas')}const cw=Math.round(w/f),ch=Math.round(h/f);if(PXC.width!==cw||PXC.height!==ch){PXC.width=cw;PXC.height=ch}const s=PXC.getContext('2d');s.imageSmoothingEnabled=true;s.clearRect(0,0,cw,ch);s.drawImage(c,0,0,cw,ch);g.save();g.imageSmoothingEnabled=false;g.drawImage(PXC,x,y,w,h);g.restore()}
const B5R=[0,820-648,1080,1296];
function b5cut(){return V3D.get('b5cut',S=>{const T=V3D.THREE,P=Math.PI,tex=V3D.planetTex('bumi');const mat=new T.MeshStandardMaterial({map:tex,roughness:1,side:T.DoubleSide});
  const G=new T.Group();G.add(new T.Mesh(new T.SphereGeometry(1,48,32,P,1.5*P),mat));const wedge=new T.Mesh(new T.SphereGeometry(1,24,16,P/2,P/2),mat.clone());wedge.material.transparent=true;G.add(wedge);
  const R=[1,.9,.55,.3],C=[0x7a5230,0xff9f43,0xffc93c,0xfff3b0];const faces=new T.Group();R.forEach((r,i)=>{const m=new T.MeshBasicMaterial({color:C[i],side:T.DoubleSide});const a=new T.Mesh(new T.CircleGeometry(r,48,-P/2,P),m);a.position.z=.002*i;faces.add(a);const b=new T.Mesh(new T.CircleGeometry(r,48,-P/2,P),m);b.rotation.y=-P/2;b.position.x=.002*i;faces.add(b)});
  G.add(faces);S.scene.add(G);return{G,wedge,faces}})}
VIDS.bumi5={need3d:true,title:'Berkenalan dengan Bumi',sub:'IPAS · Kelas 5',uli:'teropong',music:'chip',theme:'pixel',audio:'vid/bumi5/',unit:{c:'k5',s:'ipas',t:'Berkenalan dengan bumi'},scenes:[
 {label:'Tebak dulu',nocam:1,beats:[
  {say:'Setiap hari kita berjalan di atas tanah. Apa yang ada jauh di bawahnya?',uli:'teropong',min:4.4,fx:[['blip','@6'],['hmm','@8']]},
  {say:'Ayo kita selami ke dalam bumi!',uli:'eksperimen',min:3,fx:[['whoosh','@2',1.4]]}],
  draw(k,t){/* kamera dari atas: anak berjalan di jalan setapak → kamera naik menembus awan → bumi bulat (pusat & ukuran = awal adegan berikutnya) */
   const top=cTop(),z=easeIO(k(1,'@0',3.4)),s=2*Math.exp(Math.log(.025)*z),CY=lerp(740,ECY,z),Rg=ER*s/.05,la=1-clamp((z-.3)/.22),CX=540;
   pxStars(t);g.imageSmoothingEnabled=false;
   if(z>0){g.fillStyle='#2a6fd1';g.beginPath();g.arc(CX,CY,Rg,0,TAU);g.fill();const ga=clamp((z-.3)/.25);if(ga>0){g.save();g.globalAlpha=ga;g.drawImage(cGlobe2(),CX-Rg,CY-Rg,Rg*2,Rg*2);g.restore()}}
   const wk=k(0,0,3.6),wy=lerp(830,740,easeIO(wk)),ph=wk>0&&wk<1?Math.sin(t*9):0;
   if(la>0){g.save();g.globalAlpha=la;if(z>0){g.beginPath();g.arc(CX,CY,Rg,0,TAU);g.clip()}g.translate(CX,CY);g.scale(s,s);g.translate(-540,-740);
     for(let ty=-1;ty<=1;ty++)for(let tx=-1;tx<=1;tx++)if(z>0||(tx===0&&ty===0))blit(top,tx*1080,180+ty*1120);
     kidTop(540,wy,ph);const q=k(0,'@6',.4)*(1-k(1,0,.3));if(q>0)for(let r=0;r<3;r++){const f=(t*.7+r/3)%1;g.save();g.globalAlpha=la*q*(1-f);pring(540,wy,14+f*60,'#ffe066',36);g.restore()}
     g.restore()}
   const cz=z>.12&&z<.62;if(cz)for(let i=0;i<16;i++){const zc=.24+hash(i*5)*.3,f=Math.exp(Math.log(.025)*(z-zc)),a2=1-Math.abs(z-zc)/.14;if(a2<=0)continue;
     const x=CX+(hash(i)*1400-700)*f,y=CY+(hash(i*3)*1300-650)*f,r=(150+hash(i*7)*120)*f;g.save();g.globalAlpha=clamp(a2*1.6)*.95;pdisk(x,y,r,'#ffffff');pdisk(x+r*.7,y+r*.2,r*.7,'#f1f5f9');pdisk(x-r*.7,y+r*.25,r*.6,'#e8eef6');g.restore()}
   if(z<.05){hud(()=>{if(k(0,'@8',.3)>0&&Math.sin(t*5)>-.5)pxText('?',640,620,12,'#ffd43b')});callout(560,760,560,1210,'APA DI BAWAH SANA?',k(0,'@8',.6)*(1-k(1,0,.3)))}
   callout(540,ECY-ER,620,250,'BUMI',k(1,'@5',.6),'#7bed9f')}},
 {label:'Lapisan bumi',cont:1,nocam:1,beats:[
  {say:'Bumi kita berlapis-lapis, seperti telur yang dibelah.',uli:'teropong',min:6.2,fx:[['blip','@0'],['whoosh','@5',.5],['boom','@5+.5']]},
  {say:'Lapisan paling luar adalah [kerak bumi], tempat kita tinggal.',uli:'baca',min:3.8,fx:[['blip','@3']]},
  {say:'Di bawahnya ada [mantel], batuan sangat panas yang bergerak pelan.',uli:'baca',min:4,fx:[['blip','@3']]},
  {say:'Paling dalam ada [inti bumi]. Inti luar cair, inti dalam padat.',uli:'eksperimen',min:4.6,fx:[['blip','@3'],['blip','@6'],['blip','@9']]},
  {say:'Suhu intinya sangat panas, lebih dari [lima ribu] derajat Celsius!',uli:'eksperimen',min:4,fx:[['heat','@6',1.2]]}],
  draw(k,t){pxStars(t);const S=b5cut(),o=easeIO(k(0,'@5',2.2));S.faces.visible=o>0;S.wedge.visible=o<1;S.wedge.position.set(o*2.2,o*.6,o*2.2);S.wedge.rotation.y=o*.8;S.wedge.material.opacity=1-o;S.G.rotation.y=t*.12*(1-o);
   V3D.orbit(S,lerp(10,62,o)+Math.sin(t*.4)*4*o,lerp(12,26,o),6.4);px3(S,...B5R,4);const pp=(r,an)=>V3D.proj(S,[.01,r*Math.sin(an),r*Math.cos(an)],B5R);
   const[x1,y1]=pp(.95,.7),[x2,y2]=pp(.74,.45),[x3,y3]=pp(.43,-.5),[x4,y4]=pp(.12,-.2);
   callout(x1,y1,190,300,'KERAK BUMI',k(1,'@3',.6),'#7bed9f');callout(x2,y2,760,300,'MANTEL',k(2,'@3',.6),'#ff9f43');const fi=1-k(4,'@5',.3);
   callout(x3,y3,700,1230,'INTI LUAR',k(3,'@6',.6)*fi,'#ffd43b');callout(x4,y4,200,1230,'INTI DALAM',k(3,'@9',.6)*fi,'#fff3b0');
   const h=k(4,'@6',.6);if(h>0){hud(()=>pxText('LEBIH DARI 5000°C',540,1230,6,Math.sin(t*8)>0?'#ff6b9d':'#ffd43b','center',h));callout(540,840,240,1230,'',h,'#ff6b9d')}}},
 {label:'Tenaga endogen',beats:[
  {say:'Tenaga dari [dalam bumi] disebut tenaga [endogen].',uli:'eksperimen',min:3.6,fx:[['blip','@6']]},
  {say:'Saat lempeng bergeser tiba-tiba, tanah berguncang. Itulah [gempa bumi]!',uli:'ide',vcr:'> LAMBAT',min:4.6,fx:[['rumble','@3',1.8],['blip','@7']]},
  {say:'Magma naik dan mendorong ke atas. Gunung pun [meletus]!',uli:'ide',min:4.2,fx:[['heat','@0',1.2],['boom','@8']]}],
  draw(k,t){const q=k(1,'@2',.5),sh=k(1,'@3',.1)>0&&k(1,'@6+.6',.1)<1?1:0;g.save();if(sh)g.translate(snp((hash(Math.floor(t*30))-.5)*28),snp((hash(Math.floor(t*30)+3)-.5)*16));
   blit(cEndo('B'),0,180);blit(cEndo('L'),0,180+snp(q*12));for(let y=72;y<200;y+=1)pr(FX(y)*Q,180+y*Q,Q,Q,'#1f1b24');
   for(let i=0;i<24;i++){const a=(t*.25+hash(i))%1;pr(80+hash(i*3)*920,1300-a*300,Q,Q*2,i%2?'#ffd166':'#ff9f43')}
   const ar=k(0,'@2',.4);if(ar>0&&Math.sin(t*6)>-.4)[300,540,780].forEach(x=>{pr(x-4,1150,8,40,'#ffe066');pr(x-12,1150,24,Q,'#ffe066');pr(x-8,1146,16,Q,'#ffe066')});
   const w=k(1,'@3',2.2);if(w>0&&w<1)for(let r=0;r<3;r++){const rr2=(w*3-r*.5)*260;if(rr2>0)pring(400,860,rr2,'#ffd43b',60)}
   const m=k(2,'@0',2.4);if(m>0){const top=lerp(1040,290,m);pr(852,top,16,1060-top,'#ff8c1a');pr(856,top,8,1060-top,'#ffd166')}
   const e=k(2,'@8',2.5);if(e>0){const lf=clamp(e*1.3);for(let f=0;f<=lf;f+=.02){const dx=f*190;[-1,1].forEach(sd=>{const X=860+sd*(36+dx),Y=180+4*(20+(Math.abs(X/4-215)-9)*1.05);pr(X-8,Y-4,16,12,f<lf-.05?'#ff8c1a':'#ffe066')})}for(let i=0;i<40;i++){const ft=(e*1.6+hash(i))%1,vx=(hash(i*5)-.5)*520,vy=-380-hash(i*9)*260;const x=860+vx*ft,y=270+vy*ft+520*ft*ft;if(y<1300&&y>190)pr(x,y,12,12,i%3?'#ff8c1a':'#ffe066')}
    for(let i=0;i<10;i++){const ft=(t*.25+i/10)%1,x=860+Math.sin(i*2.3)*40*ft+ft*60,y=260-ft*70;if(y>190)pdisk(x,y,20+ft*44,i%2?'#8d8d96':'#6b6b75')}}
   g.restore();callout(540,1110,140,1240,'TENAGA ENDOGEN',k(0,'@6',.6),'#ffd43b');callout(400,860,460,250,'LEMPENG BERGESER',k(1,'@1',.6)*(1-k(2,0,.3)));callout(140,440,60,250,'GEMPA BUMI',k(1,'@7',.6)*(1-k(2,0,.3)),'#ff6b9d');
   callout(860,1050,690,1230,'MAGMA',k(2,'@0',.6),'#ff9f43');callout(860,275,330,250,'GUNUNG MELETUS',k(2,'@8',.6),'#ff6b9d')}},
 {label:'Tenaga eksogen',beats:[
  {say:'Ada juga tenaga dari [luar bumi], yaitu [eksogen]: air, angin, dan es.',uli:'teropong',min:5,fx:[['blip','@6'],['blip','@8'],['blip','@9'],['blip','@11']]},
  {say:'Hujan dan angin mengikis batu sedikit demi sedikit.',uli:'teropong',vcr:'>> RATUSAN TAHUN',min:4.6,fx:[['whoosh','@2',1]]},
  {say:'Itulah [pelapukan] dan [erosi].',uli:'ide',min:2.8,fx:[['blip','@1'],['blip','@3']]}],
  draw(k,t){blit(cEkso(),0,180);const er=k(1,'@1',3.2),L=Math.min(5,Math.floor(er*6));blit(cRock(L),120,620);
   const sand=er*1;if(sand>0){for(let i=0;i<Math.floor(sand*14);i++)pr(600+i*10,972-Math.max(0,6-Math.abs(i-6))*Q*(sand),Q*2,Q,'#d9b26f')}
   const rn=k(0,'@8',.5)*(1-k(2,'@3',1)*.5);if(rn>0)for(let i=0;i<70;i++){const x=(hash(i)*1180+t*140)%1180-50,y=180+((hash(i+7)*820+t*900)%820);pr(x,y,Q,12,'rgba(165,216,255,.85)')}
   const wd=k(0,'@9',.5);if(wd>0)for(let i=0;i<6;i++){const x=((hash(i*4)*1300+t*420)%1300)-150,y=240+hash(i*2)*320;pr(x,y,90,Q,'rgba(255,255,255,.75)');pr(x+30,y+12,50,Q,'rgba(255,255,255,.5)')}
   if(er>0&&er<1)for(let i=0;i<18;i++){const f=(t*.6+hash(i))%1;pr(lerp(560,760,f)+f*f*600,lerp(900,1000,Math.min(1,f*2)),Q*2,Q*2,'#d9b26f')}
   callout(520,560,430,250,'AIR',k(0,'@8',.6),'#4cc9f0');callout(860,430,760,250,'ANGIN',k(0,'@9',.6));callout(240,340,60,250,'ES',k(0,'@11',.6),'#c9d6ff');
   callout(540,780,60,1150,'TENAGA EKSOGEN',k(0,'@6',.6)*(1-k(1,0,.3)),'#7bed9f');callout(330,820,60,1150,'PELAPUKAN',k(2,'@1',.6),'#ffd43b');callout(900,1005,740,1150,'EROSI',k(2,'@3',.6),'#4cc9f0')}},
 {label:'Tanah longsor',beats:[
  {say:'Di lereng, [akar pohon] mencengkeram dan menahan tanah.',uli:'baca',min:4,fx:[['blip','@2']]},
  {say:'Kalau hutan [ditebang], tidak ada lagi akar yang menahan.',uli:'ide',min:4,fx:[['click','@2'],['click','@2+.2'],['click','@2+.4']]},
  {say:'Saat hujan deras, tanah pun [longsor]!',uli:'ide',min:3.4,fx:[['rumble','@4',1.6]]},
  {say:'Jadi, jaga hutan dan tanam pohon di lereng.',uli:'sorak',min:3.4,fx:[['pop','@4'],['pop','@4+.2'],['sparkle','@5']]}],
  draw(k,t){const cut=k(1,'@2',.4),sl=k(2,'@4',2.8),wet=k(2,0,2.2),TR=[30,54,96,124,150];
   g.save();if(sl>0&&sl<.8){const q=1-sl/.8,f=Math.floor(t*30);g.translate(snp((hash(f)-.5)*20*q),snp((hash(f+5)-.5)*12*q))}
   if(sl<=0){blit(lsMap('dry'),0,180);if(wet>0){g.globalAlpha=wet;blit(lsMap('wet'),0,180);g.globalAlpha=1}
     const cr=k(2,'@1',1.6);if(cr>0){const n=Math.round(cr*LD*.8);for(let j=0;j<n;j++){const x=LXA+1+((j>>1)&1)+(h2(j,3)<.3?1:0),y=Math.ceil(LG(x))+j;pr(lsX(x),lsY(y),Q,Q,'#24150c')}
       for(let i=0;i<6;i++){const f=(t*.8+hash(i*7))%1;if(cr<.4)break;const x=LXA+3+f*(70+hash(i)*20);pr(lsX(x),lsY(LG(x)-1-Math.abs(Math.sin(f*20+i))*2),Q,Q,'#8f5a33')}}}
   else{blit(lsMap('scar'),0,180);const L=lsParts();const sl0=Math.max(0,sl-.035);g.globalAlpha=.4;L.src.forEach(p=>{const[x0,y0,u0]=lsPos(p,sl0),[x,y,u]=lsPos(p,sl);if(u>0&&u<1&&Math.abs(x-x0)+Math.abs(y-y0)>.8){g.fillStyle=p.c;g.fillRect(snp(lsX((x+x0)/2)),snp(lsY((y+y0)/2)),Q,Q)}});g.globalAlpha=1;
     L.src.forEach(p=>{const[x,y]=lsPos(p,sl);g.fillStyle=p.c;g.fillRect(snp(lsX(x)),snp(lsY(y)),Q,Q)});
     Object.entries(L.tr).forEach(([tx,p])=>{const[x,y,u]=lsPos(p,sl);if(u<.35)pr(lsX(x)-6,lsY(y)-24,12,24,'#5b3a22');else pr(lsX(x)-14,lsY(y)-10,28,10,'#5b3a22')});
     if(sl<1){const fr=lerp(LXB-12,224,clamp(sl*1.15));for(let i=0;i<10;i++){const a2=(t*1.1+hash(i))%1,x=lsX(fr-hash(i*3)*40),y=lsY(LG(fr))-16-a2*110;pdisk(x-a2*60*hash(i*5),y,14+a2*34,`rgba(150,112,80,${(.5*(1-a2)*(1-sl)).toFixed(2)})`)}}}
   const rc=cut>0?'#6b4a2a':(Math.sin(t*6)>0&&k(0,'@2',.1)>0?'#ffe066':'#e9c46a');
   TR.forEach((tx,i)=>{const x=lsX(tx),y=lsY(Math.ceil(LG(tx)));if(cut<=0){roots(x,y+8,rc,k(0,0,1.2));ptree(x,y,i<2?.8:1,1)}else if(sl<=0||tx<LXA){if(k(1,0,1)<1&&cut<1)roots(x,y+8,rc,1);pr(x-6,y-24,12,24,'#5b3a22')}});
   const rn=k(2,0,.4)*(1-k(3,'@2',1));if(rn>0)for(let i=0;i<80;i++){const x=(hash(i)*1180+t*160)%1180-50,y=180+((hash(i+7)*1100+t*1100)%1100);pr(x,y,Q,12,`rgba(165,216,255,${(.8*rn).toFixed(2)})`)}
   g.restore();
   const pl=k(3,'@4',1.2);if(pl>0){const gx=lerp(LXA,LXB,clamp(pl*1.3));for(let x=LXA+1;x<gx;x++){const y=Math.ceil(LB(x));if(x<150)pr(lsX(x),lsY(y),Q,Q,(x&1)?'#4caf50':'#7bd389')}
     [86,110,134,40].forEach((tx,i)=>{const y=tx<LXA?Math.ceil(LG(tx)):Math.ceil(LB(tx));ptree(lsX(tx),lsY(y),.55,clamp(pl*1.6-i*.25))})}
   callout(lsX(124),lsY(LG(124))+50,520,300,'AKAR POHON',k(0,'@2',.6)*(1-k(1,0,.3)),'#ffe066');callout(lsX(96),lsY(LG(96))-20,520,300,'DITEBANG',k(1,'@2',.6)*(1-k(2,0,.3)),'#ff6b9d');
   callout(lsX(LXA+2),lsY(LG(LXA)+8),60,300,'RETAK',k(2,'@2',.6)*(1-k(2,'@4',.3)),'#ffd43b');
   callout(lsX(200),lsY(LG(200))-30,560,300,'LONGSOR!',k(2,'@4+1',.6)*(1-k(3,0,.3)),'#ff6b9d');hud(()=>pxText('JAGA HUTAN, TANAM POHON!',540,300,6,'#7bed9f','center',k(3,'@0',1.2)))}},
 {label:'Ringkasan',beats:[
  {say:'Bumi berlapis: [kerak], [mantel], dan [inti].',uli:'baca',min:3.6,fx:[['blip','@2'],['blip','@3'],['blip','@5']]},
  {say:'Tenaga [endogen] dari dalam bumi, tenaga [eksogen] dari luar.',uli:'sorak',min:4,fx:[['blip','@1'],['blip','@6'],['tada','@8']]}],
  draw(k,t){pxStars(t);g.save();g.translate(540,450);g.scale(.62,.62);g.translate(-540,-820);diskEarth(t,k(0,0,.5));g.restore();
   hud(()=>{const r=(s,y,c,p)=>pxText(s,80,y,6,c,'left',p);r('KERAK - MANTEL - INTI',720,'#f1f2f6',k(0,'@2',1.6));r('ENDOGEN = DARI DALAM',850,'#ffd43b',k(1,'@1',.8));r('GEMPA, GUNUNG MELETUS',920,'#c9d6ff',k(1,'@1+.6',.8));
    r('EKSOGEN = DARI LUAR',1050,'#7bed9f',k(1,'@6',.8));r('EROSI, PELAPUKAN',1120,'#c9d6ff',k(1,'@6+.6',.8))})}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Lapisan bumi paling luar disebut [apa]?',uli:'ide',min:3.6,fx:[['blip',0],['blip','@3'],['hmm','@6']]},
  {say:'Ingat-ingat, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){pxStars(t);diskEarth(t,1);hud(()=>{const s=k(0,0,.4);if(s>0&&(Math.sin(t*5)>-.6))pxText('TANTANGAN!',540,250,11,'#ffa94d','center',s);pxText('JAWAB DI SOAL BERIKUTNYA!',540,1230,6,'#f1f2f6','center',k(1,.6,1))});
   callout(276,556,60,390,'? ? ?',k(0,'@3',.6),'#ffd43b')}}]};
VIDS.promo1={title:'Iklan JELAS 25 detik',sub:'Narasi video promosi',uli:'lambai',music:'ceria',theme:'vector',audio:'vid/promo1/',unit:null,promo:true,preview:'vid/promo1/preview.mp4',times:[0,3,6,12,18,25],scenes:[
 {label:'Iklan JELAS',beats:[
  {say:'PR pecahan bikin pusing?',uli:'ide',min:1.5},
  {say:'Tenang, ada JELAS!',uli:'sorak',min:1.5},
  {say:'Belajar lewat jalur seperti game, video animasi tiap bab, dan latihan soal lengkap dengan pembahasan.',uli:'hitung',min:4},
  {say:'Gratis untuk siswa, dari TK sampai SMA, ringan, dan hemat kuota.',uli:'baca',min:3},
  {say:'Yuk, unduh JELAS gratis di Google Play sekarang!',uli:'sorak',min:2.5}],
  draw(k,t){txt('JELAS',540,560,200,C.p,k(1,0,.4));txt('Jelajah Kelas',540,680,64,C.b,k(1,.2,.4))}}]};

/* ---------- sticky note (catatan pojok) ---------- */
VIDS.pecahan4.note=(si,k)=>{const L=['Pembilang sama:','penyebut besar','→ potongan kecil'],X=['1/2 = 2/4 = 4/8','(× angka yang sama)'];if(si===2){const a=k(2,.4,1.1);return a>0?{a,lines:L}:null}if(si===3){const gr=k(5,2.6,.5);return{a:1,lines:L,extra:X,grow:gr}}return null};
/* ===== Bahasa Indonesia Kelas 1: Awas kuman! (vektor; manusia tanpa wajah; kuman tanpa wajah) ===== */
const NV='#2b3550',SKIN='#f5c49b';
function kmRoom(kind){/* latar ruangan, dikaburkan supaya fokus ke benda depan */g.save();rr(g,60,190,960,1110,40);g.clip();
 blurBg('km'+kind,7,()=>{const gr=g.createLinearGradient(0,190,0,1300);gr.addColorStop(0,kind==='dapur'?'#e3f4f7':'#fff4e0');gr.addColorStop(1,kind==='dapur'?'#c9e7ee':'#ffe3bd');g.fillStyle=gr;g.fillRect(60,190,960,1110);
  if(kind==='dapur'){for(let y=600;y<1300;y+=80)for(let x=60;x<1020;x+=80)frect(x+3,y+3,74,74,8,(x/80+y/80)%2?'#d8eef3':'#ecf8fa',null);frect(120,260,260,240,16,'#a5d8ff','#fff',14);line(250,260,250,500,1,'#fff',10);frect(700,300,260,40,10,'#c08552',null);[740,800,870,920].forEach((x,i)=>frect(x,220+(i%2)*20,40,80-(i%2)*20,10,['#ff8787','#ffd43b','#69db7c','#74c0fc'][i],null))}
  else{frect(640,250,300,230,16,'#a5d8ff','#fff',14);line(790,250,790,480,1,'#fff',10);frect(60,860,960,440,0,'#d9a46a',null);frect(60,860,960,26,0,'#b07d3a',null);fcirc(220,420,70,'#69db7c',null);frect(190,470,60,90,12,'#e8590c',null)}});
 g.restore();frect(60,190,960,1110,40,null,NV,6)}
function hand(x,y,s,p,o={}){popAt(p,x,y,()=>{g.scale(s,s);if(o.rot)g.rotate(o.rot);const P=[[-90,-40,180,170,60],[-86,-170,40,150,20],[-42,-192,40,172,20],[2,-186,40,166,20],[46,-160,40,140,20],[-60,120,120,150,10]];
  const thumb=()=>{g.save();g.translate(-80,40);g.rotate(-.75);frect(-20,-110,40,120,20,null,null);g.restore()};
  stroke(NV,14);P.forEach(r=>{rr(g,...r);g.stroke()});g.save();g.translate(-80,40);g.rotate(-.75);rr(g,-20,-110,40,120,20);g.stroke();g.restore();
  g.fillStyle=SKIN;P.slice(0,5).forEach(r=>{rr(g,...r);g.fill()});g.save();g.translate(-80,40);g.rotate(-.75);rr(g,-20,-110,40,120,20);g.fill();g.restore();rr(g,...P[5]);g.fillStyle=o.sleeve||'#4dabf7';g.fill();
  [[-66,-160],[-22,-180],[22,-174],[66,-148]].forEach(([a,b])=>frect(a-12,b,24,18,8,'#fde3cf',null));
  if(o.dirt){g.globalAlpha=clamp(o.dirt)*.55;[[-30,20,34],[40,60,26],[0,-60,22],[-60,80,20]].forEach(([a,b,r])=>fcirc(a,b,r,'#a0764a',null));g.globalAlpha=1}
  if(o.foam){g.globalAlpha=clamp(o.foam);for(let i=0;i<16;i++){const a=h2(i,3)*180-90,b=h2(i,7)*260-160,r=14+h2(i,9)*20;fcirc(a,b,r,'#ffffff','#bfe3ff',3);dot(a-r*.3,b-r*.3,r*.25,'#e7f5ff')}g.globalAlpha=1}
  if(o.shine){g.save();g.globalAlpha=clamp(o.shine);stars(0,-40,170,1,S.clock);g.restore()}})}
function germ(x,y,r,t,i,col='#69db7c',a=1){if(a<=0||r<=0)return;g.save();g.globalAlpha*=clamp(a);g.translate(x,y);g.rotate(Math.sin(t*1.3+i)*.3);
 for(let j=0;j<8;j++){const an=j*TAU/8+i,l=r*(1.35+.12*Math.sin(t*6+j+i));line(Math.cos(an)*r*.8,Math.sin(an)*r*.8,Math.cos(an)*l,Math.sin(an)*l,1,NV,Math.max(2,r*.12));fcirc(Math.cos(an)*l,Math.sin(an)*l,r*.16,col,NV,Math.max(2,r*.08))}
 g.beginPath();for(let j=0;j<=20;j++){const an=j*TAU/20,rr2=r*(1+.1*Math.sin(an*3+t*3+i));g.lineTo(Math.cos(an)*rr2,Math.sin(an)*rr2)}g.closePath();g.fillStyle=col;g.fill();stroke(NV,Math.max(3,r*.12));g.stroke();
 fcirc(-r*.3,-r*.2,r*.22,'rgba(255,255,255,.45)',null);fcirc(r*.25,r*.3,r*.14,'rgba(0,0,0,.12)',null);g.restore()}
const GCOL=['#69db7c','#b197fc','#ffa94d','#63e6be'];
function lens(x,y,R,p,inner){popAt(p,x,y,()=>{g.save();g.rotate(.8);frect(R*.95,-26,R*.9,52,26,'#7b5a3a',NV,8);g.restore();fcirc(0,0,R+18,'#adb5bd',NV,8);
 g.save();g.beginPath();g.arc(0,0,R,0,TAU);g.clip();g.fillStyle='#fde3cf';g.fillRect(-R,-R,2*R,2*R);inner();g.restore();
 g.save();g.globalAlpha=.35;stroke('#fff',16);g.beginPath();g.arc(0,0,R*.78,RAD(200),RAD(250));g.stroke();g.restore();fcirc(0,0,R,null,NV,6)})}
function donut(x,y,s,p){popAt(p,x,y,()=>{g.scale(s,s);fcirc(0,0,70,'#e8a15c',NV,6);g.beginPath();for(let j=0;j<=24;j++){const a=j*TAU/24,r=60+5*Math.sin(a*5);g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fillStyle='#ff8fb8';g.fill();
 fcirc(0,0,22,'#fff6e8',NV,5);['#ffd43b','#74c0fc','#fff','#69db7c'].forEach((c,i)=>[0,1,2].forEach(j=>{const a=i*1.6+j*2.1;line(Math.cos(a)*42,Math.sin(a)*42,Math.cos(a)*42+8,Math.sin(a)*42+5,1,c,6)}))})}
function kidFront(x,y,s,p,o={}){popAt(p,x,y,()=>{g.scale(s,s);/* anak tanpa wajah: kepala polos, seragam SD */
 frect(-60,150,50,150,20,'#b03024',NV,6);frect(10,150,50,150,20,'#b03024',NV,6);frect(-72,290,70,30,14,'#343a40',null);frect(2,290,70,30,14,'#343a40',null);
 frect(-95,-40,190,210,50,'#ffffff',NV,6);frect(-95,110,190,70,20,'#c0392b',NV,6);
 const ar=o.hold?1:0;g.save();g.translate(-95,-10);g.rotate(ar?-.9:.25);frect(-22,0,44,150,22,'#fff',NV,6);fcirc(0,150,22,SKIN,NV,5);g.restore();g.save();g.translate(95,-10);g.rotate(ar?.9:-.25);frect(-22,0,44,150,22,'#fff',NV,6);fcirc(0,150,22,SKIN,NV,5);g.restore();
 if(o.xray>0){g.save();g.globalAlpha=clamp(o.xray);g.beginPath();g.ellipse(10,60,52,40,-.3,0,TAU);g.fillStyle='#ffa8a8';g.fill();stroke('#e03131',5);g.stroke();g.restore()}
 frect(-16,-62,32,26,8,SKIN,NV,5);fcirc(0,-120,64,SKIN,NV,6);g.beginPath();g.arc(0,-130,66,Math.PI*1.02,Math.PI*1.98);g.lineTo(52,-110);g.quadraticCurveTo(0,-150,-52,-110);g.closePath();g.fillStyle='#212529';g.fill();
 if(o.pain>0){g.save();g.globalAlpha=clamp(o.pain);[[-150,-40],[150,-40],[-160,80],[160,80]].forEach(([a,b],i)=>{const d=a<0?-1:1;poly([[a,b],[a+d*26,b-16],[a+d*10,b+6],[a+d*38,b-6]],1,'#e03131',8)});g.restore()}})}
function faucet(x,y,p,flow,t){popAt(p,x,y,()=>{frect(-40,-60,80,70,16,'#ced4da',NV,6);frect(-20,-130,40,80,10,'#adb5bd',NV,6);frect(-70,-150,140,36,18,'#74c0fc',NV,6);
 frect(30,-40,110,40,18,'#ced4da',NV,6);frect(110,-40,40,70,12,'#ced4da',NV,6);
 if(flow>0){const L=380*ease(clamp(flow));g.save();g.globalAlpha=.8;for(let i=0;i<3;i++){const w=22-i*6;g.fillStyle=i?'#d0ebff':'#4dabf7';g.beginPath();g.moveTo(130-w/2,30);for(let yy=0;yy<=L;yy+=20)g.lineTo(130-w/2+Math.sin(yy*.05+t*14+i)*3,30+yy);g.lineTo(130+w/2,30+L);for(let yy=L;yy>=0;yy-=20)g.lineTo(130+w/2+Math.sin(yy*.05+t*14+i)*3,30+yy);g.closePath();g.fill()}g.restore()}})}
function soap(x,y,s,p){popAt(p,x,y,()=>{g.scale(s,s);softShadow(0,52,110,22,.25);frect(-90,-50,180,100,40,'#ff8fb8',NV,6);frect(-60,-32,90,26,13,'rgba(255,255,255,.55)',null);txt('sabun',0,30,36,'#fff',1,'center',700)})}
function fly(x,y,t,s=1,i=0){g.save();g.translate(x,y);g.scale(s,s);const f=.45+.55*Math.abs(Math.sin(t*55+i));g.save();g.globalAlpha=.6;g.save();g.translate(-8,-14);g.scale(1,f);g.beginPath();g.ellipse(-14,-14,26,14,-.6,0,TAU);g.fillStyle='#d0ebff';g.fill();stroke(NV,3);g.stroke();g.restore();
 g.save();g.translate(8,-14);g.scale(1,f);g.beginPath();g.ellipse(14,-14,26,14,.6,0,TAU);g.fillStyle='#d0ebff';g.fill();stroke(NV,3);g.stroke();g.restore();g.restore();
 g.beginPath();g.ellipse(0,0,28,18,0,0,TAU);g.fillStyle='#343a40';g.fill();fcirc(26,-4,13,'#495057',null);for(let j=-1;j<=1;j++)line(j*10,12,j*14,30,1,'#343a40',4);g.restore()}
function plateFood(x,y,s,p){popAt(p,x,y,()=>{g.scale(s,s);softShadow(0,40,240,40,.28);g.beginPath();g.ellipse(0,0,230,80,0,0,TAU);g.fillStyle='#fff';g.fill();stroke(NV,6);g.stroke();g.beginPath();g.ellipse(0,0,180,58,0,0,TAU);stroke('#dee2e6',4);g.stroke();
 g.beginPath();g.ellipse(-60,-20,100,58,0,Math.PI,0);g.lineTo(40,0);g.lineTo(-160,0);g.closePath();g.fillStyle='#f8f9fa';g.fill();stroke(NV,5);g.stroke();
 g.beginPath();g.ellipse(80,-10,70,36,0,0,TAU);g.fillStyle='#fff';g.fill();stroke(NV,5);g.stroke();fcirc(86,-14,22,'#ffc107',NV,4);[[150,-26],[176,-6],[140,6]].forEach(([a,b])=>{g.beginPath();g.ellipse(a,b,22,11,.4,0,TAU);g.fillStyle='#51cf66';g.fill()})})}
function tudung(x,y,s,a=1){if(a<=0)return;g.save();g.globalAlpha*=a;g.translate(x,y);g.scale(s,s);g.beginPath();g.ellipse(0,0,260,220,0,Math.PI,0);g.closePath();g.fillStyle='#e9b872';g.fill();
 g.save();g.clip();stroke('#b07d3a',5);for(let i=-300;i<300;i+=34){line(i,0,i+150,-240,1,'#b07d3a',4);line(i,0,i-150,-240,1,'#c9954f',4)}g.restore();g.beginPath();g.ellipse(0,0,260,220,0,Math.PI,0);g.closePath();stroke(NV,7);g.stroke();
 frect(-270,-14,540,28,14,'#c0392b',NV,6);fcirc(0,-226,24,'#c0392b',NV,6);g.restore()}
function kIcon(n,x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);
 if(n==='kaki'){g.beginPath();g.ellipse(0,20,44,70,0,0,TAU);g.fillStyle=SKIN;g.fill();stroke(NV,6);g.stroke();[[-30,-56,15],[-8,-66,13],[12,-64,12],[28,-56,11],[40,-44,10]].forEach(([a,b,r])=>fcirc(a,b,r,SKIN,NV,5))}
 if(n==='kelapa'){fcirc(0,10,62,'#8d5a2b',NV,6);[[-18,-10],[0,-20],[18,-10]].forEach(([a,b])=>fcirc(a,b,8,'#5c3a1a',null));g.beginPath();g.moveTo(0,-50);g.quadraticCurveTo(40,-90,80,-70);g.quadraticCurveTo(40,-60,0,-50);g.fillStyle='#51cf66';g.fill();stroke(NV,4);g.stroke()}
 if(n==='kipas'){g.beginPath();g.moveTo(0,40);g.arc(0,40,96,Math.PI*1.15,Math.PI*1.85);g.closePath();g.fillStyle='#ff8fb8';g.fill();stroke(NV,6);g.stroke();for(let i=0;i<7;i++){const a=Math.PI*(1.15+i*.7/6);line(0,40,Math.cos(a)*90,40+Math.sin(a)*90,1,'#c2255c',3)}frect(-10,36,20,60,8,'#c08552',NV,4)}
 if(n==='koper'){frect(-70,-40,140,110,16,'#4dabf7',NV,6);frect(-26,-68,52,32,10,null,NV,8);line(-70,0,70,0,1,'#1c7ed6',5);fcirc(-46,76,10,NV,null);fcirc(46,76,10,NV,null)}
 if(n==='kue'){g.restore();donut(x,y,.72*s,1);return}
 if(n==='bola'){fcirc(0,0,56,'#fff',NV,6);g.save();g.beginPath();g.arc(0,0,56,0,TAU);g.clip();[[0,0],[-50,-30],[50,-30],[0,58]].forEach(([a,b])=>{g.beginPath();for(let j=0;j<5;j++){const an=j*TAU/5-Math.PI/2;g.lineTo(a+Math.cos(an)*20,b+Math.sin(an)*20)}g.closePath();g.fillStyle=NV;g.fill()});g.restore()}
 if(n==='piring'){g.beginPath();g.ellipse(0,10,72,30,0,0,TAU);g.fillStyle='#fff';g.fill();stroke(NV,5);g.stroke();g.beginPath();g.ellipse(-8,0,40,26,0,Math.PI,0);g.fillStyle='#f8f9fa';g.fill();stroke(NV,4);g.stroke();line(80,-30,80,40,1,NV,6);line(-90,-30,-90,40,1,NV,6)}
 g.restore()}
function sylCard(x,y,p,icon,a,b,hi){popAt(p,x,y,()=>{softShadow(0,150,140,24,.22);frect(-150,-140,300,280,36,'#fff',NV,6);kIcon(icon,0,-40,1);g.font=`700 64px ${FONT}`;const wa=g.measureText(a).width,wb=g.measureText(b).width,x0=-(wa+wb)/2;g.textAlign='left';g.textBaseline='alphabetic';
 if(hi>0){frect(x0-10,58,wa+20,78,18,mixHex('#ffffff','#ffd43b',hi),null)}g.fillStyle='#e8590c';g.fillText(a,x0,118);g.fillStyle=NV;g.fillText(b,x0+wa,118)})}
function wordHi(s,n,x,y,size,p,hcol='#e8590c'){if(p<=0)return;g.save();g.globalAlpha*=clamp(p*2);g.font=`700 ${size}px ${FONT}`;const A=s.slice(0,n),B=s.slice(n),wa=g.measureText(A).width,wb=g.measureText(B).width,x0=x-(wa+wb)/2;g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=hcol;g.fillText(A,x0,y);g.fillStyle=NV;g.fillText(B,x0+wa,y);g.restore()}
const kGerm=(i,t)=>[[-40,-30],[50,20],[-10,60],[60,-60],[-70,40]][i%5];
VIDS.kuman1={title:'Awas Kuman!',sub:'Bahasa Indonesia · Kelas 1',uli:'baca',music:'ceria',theme:'vector',audio:'vid/kuman1/',unit:{c:'k1',s:'bindo',t:'Awas kuman!'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Tanganmu kelihatan bersih. Tapi, benarkah tanganmu [bersih]?',uli:'lambai',min:3.6,fx:[['pop','@0'],['hmm','@4']]},
  {say:'Ayo, kita lihat dengan [kaca pembesar]!',uli:'teropong',min:2.8,fx:[['whoosh','@4']]},
  {say:'Wah, ada [kuman]! Kuman sangat kecil dan tidak terlihat mata.',uli:'ide',min:4,fx:[['pop','@2'],['bubble','@3']]}],
  draw(k,t){kmRoom('dapur');const lp=k(1,'@4',.7),lx=lerp(1200,620,ease(lp)),hx=lerp(540,380,ease(lp));softShadow(hx,1180,150,26,.25);hand(hx,880,1.25,k(0,0,.6),{sleeve:'#4dabf7'});
   qmark(820,470,130,k(0,'@4',.4)*(1-k(1,0,.3)),t,'#e8590c');
   if(lp>0){const gv=k(2,'@2',.6);lens(lx,700,230,1,()=>{g.fillStyle='#f5c49b';g.fillRect(-230,-230,460,460);for(let i=0;i<14;i++){const a=h2(i,2)*460-230,b=h2(i,5)*460-230;fcirc(a,b,30+h2(i,8)*30,'#f0b98a',null)}
     for(let i=0;i<6;i++){const q=clamp(gv*1.6-i*.12);if(q<=0)continue;const a=h2(i,11)*300-150+Math.sin(t*1.5+i)*10,b=h2(i,13)*300-150+Math.cos(t*1.3+i)*10;germ(a,b,26+h2(i,4)*16,t,i,GCOL[i%4],q)}})}
   chip(620,1060,'kuman',C.g,k(2,'@2',.5),56)}},
 {label:'Kuman bikin sakit',beats:[
  {say:'Kalau makan dengan tangan kotor, kuman ikut masuk ke [perut].',uli:'ide',min:4.4,fx:[['whoosh','@5'],['pop','@9']]},
  {say:'Perut jadi [sakit]. Aduh!',uli:'ide',min:2.6,fx:[['hmm','@2']]}],
  draw(k,t){kmRoom('makan');const mv=k(0,'@5',1.6);hand(300,880,.9,1,{dirt:1});donut(318,672,.85,k(0,0,.5));softShadow(780,1240,170,28,.28);kidFront(780,900,1,k(0,'@1',.5),{xray:k(0,'@8',.5),hold:k(1,'@0',.1)>0,pain:k(1,'@2',.4)*(.6+.4*Math.sin(t*10))});
   for(let i=0;i<5;i++){const st=clamp(mv*1.4-i*.1),pos=tt=>{const u=easeIO(clamp(tt*1.4-i*.1)),[ox,oy]=kGerm(i);const x0=300+ox*.6,y0=780+oy*.6,x1=790+ox*.35,y1=960+oy*.3,mx=(x0+x1)/2,my=Math.min(y0,y1)-260;return[(1-u)*(1-u)*x0+2*u*(1-u)*mx+u*u*x1,(1-u)*(1-u)*y0+2*u*(1-u)*my+u*u*y1]};
    mblurAt(()=>pos(mv),0,()=>germ(0,0,lerp(26,16,st),t,i,GCOL[i%4]));void pos}
   chip(780,470,'perut',C.p,k(0,'@9',.5),54);chip(780,470,'sakit',C.p,k(1,'@2',.5),58)}},
 {label:'Cuci tangan',beats:[
  {say:'Ayo, cuci tangan pakai [sabun] dan [air mengalir]!',uli:'sorak',min:3.6,fx:[['pop','@4'],['drip','@6',1.2]]},
  {say:'Gosok telapak, sela jari, dan kuku. Kuman pun [pergi]!',uli:'tulis',min:4.2,fx:[['bubble','@0',1.4],['whoosh','@8'],['sparkle','@8+.4']]},
  {say:'Cuci tangan [sebelum makan] dan sesudah bermain.',uli:'baca',min:3.6,fx:[['ding','@2'],['ding','@5']]}],
  draw(k,t){kmRoom('dapur');const fl=k(0,'@6',.6),fm=k(1,'@0',2),gone=k(1,'@8',1.1),c2=k(2,0,.6);
   frect(120,1060,840,180,40,'#e9ecef',NV,6);faucet(380,500,k(0,'@6',.4),fl,t);soap(840,1010,.8,k(0,'@4',.5));
   const hy=lerp(860,850,c2),rub=fm>0&&fm<1?Math.sin(t*16)*16:0;hand(520+rub,hy,1,k(0,0,.5),{dirt:1-fm,foam:fm*(1-gone),shine:gone*(1-c2*.5)});
   for(let i=0;i<5;i++){if(gone>=1)break;const pos=tt=>{const u=ease(clamp(tt)),[ox,oy]=kGerm(i);return[520+ox+u*(i%2?600:-600),780+oy-u*(300+i*80)]};mblurAt(()=>pos(gone),0,()=>germ(0,0,24,t,i,GCOL[i%4],1-gone*.8))}
   if(c2>0){kIcon('piring',300,1150,c2);chip(300,1260,'sebelum makan',C.o,k(2,'@2',.5),44);kIcon('bola',780,1150,k(2,'@5',.5));chip(780,1260,'sesudah bermain',C.b,k(2,'@5',.5),44)}}},
 {label:'Makanan bersih',beats:[
  {say:'Lihat, ada [lalat] terbang di atas makanan.',uli:'teropong',min:3.4,fx:[['pop','@0'],['whoosh','@2']]},
  {say:'Lalat membawa kuman. Makanan bisa jadi [kotor].',uli:'ide',min:3.4,fx:[['drip','@2']]},
  {say:'Tutup makanan dengan [tudung saji]. Lalat tidak bisa masuk!',uli:'sorak',min:4,fx:[['slide','@0'],['pop','@3'],['tada','@6']]}],
  draw(k,t){kmRoom('makan');plateFood(540,980,1.15,k(0,'@0',.5));const fi=k(0,'@2',.8),cv=k(2,'@0',.7),out=k(2,'@5',1.2);
   const fp=tt=>{const a=tt*2.2;let x=540+Math.cos(a)*230+Math.sin(a*3.1)*40,y=740+Math.sin(a*1.7)*90;const e=ease(fi);x=lerp(1250,x,e);y=lerp(300,y,e);const o=ease(out);return[lerp(x,1300,o),lerp(y,240,o)]};
   if(fi>0){const dr=k(1,'@2',2);if(dr>0)for(let i=0;i<4;i++){const q=(dr*2+i*.25)%1,[fx,fy]=fp(t-q*.6);germ(fx,fy+30+q*120,12,t,i,GCOL[i%4],(1-q)*clamp(dr*3)*(1-cv))}
     mblurAt(fp,t,()=>fly(0,0,t,1.3))}
   if(cv>0){const y=lerp(380,960,easeIO(cv));mblur(0,cv<1?(easeIO(cv)-easeIO(Math.max(0,cv-.07)))*580:0,()=>tudung(540,y,1.05,1))}
   chip(540,420,'lalat',C.p,k(0,'@2',.5)*(1-k(2,0,.3)),54);chip(540,1230,'tudung saji',C.o,k(2,'@3',.5),54);if(k(2,'@6',.4)>0)popAt(k(2,'@6',.4),870,620,()=>check(0,0,60,1,'#2f9e44'))}},
 {label:'Huruf K',beats:[
  {say:'Kata [kuman] diawali huruf [k].',uli:'baca',min:3,fx:[['pop','@1'],['ding','@4']]},
  {say:'Ini [K] besar, dan ini [k] kecil.',uli:'tulis',min:3.4,fx:[['pop','@1'],['pop','@5']]}],
  draw(k,t){frect(110,230,860,1040,40,'#2f6b4f',NV,8);frect(140,260,800,980,28,null,'rgba(255,255,255,.25)',4);const w=k(0,'@1',.5),fade=k(1,0,.5);
   if(fade<1){g.save();g.globalAlpha=1-fade;germ(260,560,50,t,1,GCOL[0]);germ(820,520,40,t,2,GCOL[1]);wordHi('kuman',k(0,'@4',.2)>0?1:0,540,780,190,w,'#ffd43b');g.restore();g.save();g.globalAlpha=1-fade;g.restore()}
   const hl=k(0,'@4',.4)*(1-fade);if(hl>0){g.save();g.globalAlpha=hl;stroke('#ffd43b',8);g.beginPath();g.arc(330,712,88,0,TAU);g.stroke();g.restore()}
   const big=k(1,'@1',.5),sm=k(1,'@5',.5);popAt(big,330,820,()=>{txt('K',0,120,380,'#fff',1,'center',700)});popAt(sm,750,820,()=>{txt('k',0,120,380,'#ffd43b',1,'center',700)});
   txt('besar',330,1110,64,'#fff',k(1,'@2',.5));txt('kecil',750,1110,64,'#ffd43b',k(1,'@6',.5))}},
 {label:'Suku kata',beats:[
  {say:'Huruf k bertemu a, i, u, e, o. Jadi [ka], [ki], [ku], [ke], [ko]!',uli:'hitung',min:5.2,fx:[['pop','@3'],['pop','@4'],['pop','@5'],['pop','@6'],['pop','@7'],['ding','@9'],['ding','@10'],['ding','@11'],['ding','@12'],['ding','@13']]},
  {say:'Ka, [kaki]. Ke, [kelapa]. Ki, [kipas].',uli:'baca',min:4.4,fx:[['pop','@1'],['pop','@3'],['pop','@5']]},
  {say:'Ko, [koper]. Ku, [kue]. Ayo, baca bersama!',uli:'sorak',min:4,fx:[['pop','@1'],['pop','@3'],['tada','@5']]}],
  draw(k,t){const V5=['a','i','u','e','o'],out=k(1,0,.5);if(out<1){g.save();g.globalAlpha=1-out;
    popAt(k(0,0,.5),540,380,()=>{fcirc(0,0,90,'#e8590c',NV,6);txt('k',0,34,110,'#fff',1,'center',700)});
    V5.forEach((v,i)=>{const x=180+i*180,q=k(0,'@'+(3+i),.4),m=easeIO(k(0,'@'+(9+i),.6));popAt(q,x,lerp(640,900,m),()=>{if(m>0)frect(-72,-56,144,112,36,mixHex('#ffffff','#ffd43b',m),NV,6);else fcirc(0,0,62,'#fff',NV,6);txt(m>.5?'k'+v:v,0,26,m>.5?72:74,m>.5?'#e8590c':NV,1,'center',700)});
     if(m>0&&m<1){g.save();g.globalAlpha=1-m;line(540,470,x,lerp(640,900,m)-60,1,'#e8590c',6,[12,10]);g.restore()}});g.restore()}
   const W=[['kaki','ka','ki',1,'@1',230,560],['kelapa','ke','lapa',1,'@3',540,560],['kipas','ki','pas',1,'@5',850,560],['koper','ko','per',2,'@1',380,1000],['kue','ku','e',2,'@3',700,1000]];
   W.forEach(([ic,a,b,bt,w,x,y])=>{const p=k(bt,w,.5);if(p>0)sylCard(x,y,p,ic,a,b,Math.max(0,Math.sin((t-0)*3))*k(bt,w,.3)*(bt===2?1:1-k(2,'@5',.3))+k(2,'@5',.2)*.0)})}},
 {label:'Ringkasan',beats:[
  {say:'Kuman membuat sakit. Cuci tangan pakai [sabun] sebelum makan.',uli:'baca',min:4,fx:[['pop','@0'],['pop','@6']]},
  {say:'Tutup makanan. Kuman diawali huruf [k]: ka, ki, ku, ke, ko.',uli:'sorak',min:4.8,fx:[['pop','@0'],['pop','@5'],['sparkle','@6']]}],
  draw(k,t){txt('Ingat!',540,310,96,'#e8590c',k(0,0,.5),'center',700);const R=[[540,500,k(0,'@0',.5),'Kuman membuat sakit',()=>germ(-330,0,40,t,0,GCOL[0])],[540,720,k(0,'@6',.5),'Cuci tangan pakai sabun',()=>soap(-330,0,.45,1)],[540,940,k(1,'@0',.5),'Tutup makanan',()=>tudung(-330,30,.22,1)],[540,1160,k(1,'@5',.5),'k → ka ki ku ke ko',()=>{fcirc(-330,0,52,'#e8590c',NV,5);txt('k',-330,22,64,'#fff',1,'center',700)}]];
   R.forEach(([x,y,p,s,ic])=>popAt(p,x,y,()=>{softShadow(0,96,420,22,.18);frect(-420,-80,840,160,40,'#fff',NV,6);ic();txt(s,-250,18,50,NV,1,'left',700)}))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Suku kata awal dari [kaki] adalah apa?',uli:'ide',min:3.8,fx:[['pop',0],['pop','@5'],['hmm','@7']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,'#e8590c',1,'center',700);g.restore()}
   popAt(k(0,'@5',.5),540,720,()=>{softShadow(0,200,200,30,.22);frect(-220,-200,440,400,40,'#fff',NV,6);kIcon('kaki',0,-40,1.5);g.font=`700 90px ${FONT}`;g.textAlign='center';g.fillStyle=NV;g.fillText('_ _ ki',0,150)});
   qmark(880,520,130,k(0,'@7',.4),t,'#e8590c');txt('Jawab di soal berikutnya!',540,1200,58,NV,k(1,.6,1),'center',700);stars(540,330,250,k(1,.2,.5),t)}}]};
VIDS.kuman1.note=(si,k)=>{if(si===2){const a=k(2,'@2',1);return a>0?{a,lines:['Cuci tangan + sabun','sebelum makan']}:null}if(si===3)return{a:1,lines:['Cuci tangan + sabun','sebelum makan']};if(si===5){const a=k(0,'@9',1);return a>0?{a,lines:['k + a = ka','ka ki ku ke ko']}:null}return null};
/* ===== Seni Rupa Kelas 1: Garis, bentuk, dan warna (vektor) ===== */
const PR={r:'#e03131',y:'#fcc419',b:'#1c7ed6',o:'#fd7e14',u:'#7048e8',h:'#2f9e44'};
function artRoom(){g.save();rr(g,60,190,960,1110,40);g.clip();
 blurBg('artroom',7,()=>{const gr=g.createLinearGradient(0,190,0,1300);gr.addColorStop(0,'#fff7e0');gr.addColorStop(1,'#ffe8b8');g.fillStyle=gr;g.fillRect(60,190,960,1110);
  [[130,260,200,150,'#ffc9c9'],[380,240,170,210,'#d0ebff'],[760,270,200,160,'#d3f9d8']].forEach(([x,y,w,h,c],i)=>{frect(x,y,w,h,10,'#fff','#c9a26b',10);frect(x+20,y+20,w-40,h-40,6,c,null);if(i===0)fcirc(x+w/2,y+h/2,40,'#ff6b6b',null);if(i===1){g.beginPath();g.moveTo(x+w/2,y+40);g.lineTo(x+w-40,y+h-40);g.lineTo(x+40,y+h-40);g.closePath();g.fillStyle='#4dabf7';g.fill()}if(i===2)frect(x+60,y+40,80,80,4,'#51cf66',null)});
  frect(60,1060,960,240,0,'#e9c48f',null);frect(60,1060,960,20,0,'#c9a26b',null)});
 g.restore();frect(60,190,960,1110,40,null,NV,6)}
function ptAt(pts,p){let L=0;const S2=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);S2.push(d);L+=d}let r=clamp(p)*L;for(let i=0;i<S2.length;i++){if(r<=S2[i]||i===S2.length-1){const f=S2[i]?clamp(r/S2[i]):0;return[lerp(pts[i][0],pts[i+1][0],f),lerp(pts[i][1],pts[i+1][1],f),Math.atan2(pts[i+1][1]-pts[i][1],pts[i+1][0]-pts[i][0])]}r-=S2[i]}return pts[pts.length-1]}
function pencil(x,y,a=-.9){g.save();g.translate(x,y);g.rotate(a+Math.PI);softShadow(80,40,90,16,.18);g.beginPath();g.moveTo(0,0);g.lineTo(46,-17);g.lineTo(46,17);g.closePath();g.fillStyle='#f3c98b';g.fill();stroke(NV,5);g.stroke();
 g.beginPath();g.moveTo(0,0);g.lineTo(16,-6);g.lineTo(16,6);g.closePath();g.fillStyle=NV;g.fill();frect(46,-17,170,34,4,'#fcc419',NV,5);line(46,-6,216,-6,1,'#f59f00',4);frect(216,-17,26,34,4,'#adb5bd',NV,5);frect(242,-17,34,34,10,'#ff8fb8',NV,5);g.restore()}
function drawPath(pts,p,col,w,pen=1){if(p<=0)return;poly(pts,p,col,w);if(p<1&&pen){const[x,y]=ptAt(pts,p);pencil(x,y)}}
const arcPts=(cx,cy,r,a0,a1,n=48)=>Array.from({length:n+1},(_,i)=>{const a=lerp(a0,a1,i/n);return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
function blob(x,y,r,col,t,i=0,a=1){if(a<=0||r<=0)return;g.save();g.globalAlpha*=clamp(a);softShadow(x,y+r*.9,r*1.05,r*.22,.22);g.beginPath();for(let j=0;j<=28;j++){const an=j*TAU/28,rr2=r*(1+.07*Math.sin(an*4+t*2+i)+.04*Math.sin(an*7-t*3));g.lineTo(x+Math.cos(an)*rr2,y+Math.sin(an)*rr2)}g.closePath();g.fillStyle=col;g.fill();stroke(NV,5);g.stroke();
 g.beginPath();g.ellipse(x-r*.35,y-r*.38,r*.24,r*.13,-.6,0,TAU);g.fillStyle='rgba(255,255,255,.55)';g.fill();g.restore()}
function brushStick(x,y,a,col){g.save();g.translate(x,y);g.rotate(a);frect(-9,-260,18,200,9,'#c08552',NV,5);frect(-13,-70,26,40,4,'#adb5bd',NV,5);g.beginPath();g.moveTo(-13,-30);g.quadraticCurveTo(-16,10,0,24);g.quadraticCurveTo(16,10,13,-30);g.closePath();g.fillStyle=col||'#495057';g.fill();stroke(NV,5);g.stroke();g.restore()}
function mixPaint(cx,cy,A,B,R,m,t){/* dua warna mendekat, diaduk kuas berputar, lalu jadi warna baru */const e=easeIO(clamp(m/.55)),d=lerp(250,0,e),sw=clamp((m-.4)/.5);
 if(sw<1){const v=m<.55?(easeIO(clamp(m/.55))-easeIO(clamp((m-.04)/.55)))*250:0;g.save();g.globalAlpha=1-clamp((sw-.6)/.4);mblur(v,0,()=>blob(cx-d,cy,R,A,t,1));mblur(-v,0,()=>blob(cx+d,cy,R,B,t,2));g.restore()}
 if(sw>0){blob(cx,cy,R*1.25,mixHex(A,B,.5),t,3,1);const res=clamp((sw-.35)/.65);g.save();g.beginPath();g.arc(cx,cy,R*1.2,0,TAU);g.clip();for(let j=0;j<14;j++){const a=j*.55+t*5,r=R*.15+j*R*.07;stroke(j%2?A:B,14);g.globalAlpha=(1-res)*.9;g.beginPath();g.arc(cx,cy,r,a,a+1.6);g.stroke()}g.restore();
  const RC=mixRes(A,B);if(res>0)blob(cx,cy,R*1.25,RC,t,3,res);if(sw<1)brushStick(cx+Math.cos(t*7)*R*.45,cy+Math.sin(t*7)*R*.3,.35,RC)}}
const mixRes=(A,B)=>{const s=[A,B].sort().join();return s===[PR.r,PR.y].sort().join()?PR.o:s===[PR.r,PR.b].sort().join()?PR.u:PR.h};
function eqRow(x,y,A,B,Rr,p){popAt(p,x,y,()=>{fcirc(-230,0,40,A,NV,5);txt('+',-150,22,70,NV,1,'center',700);fcirc(-70,0,40,B,NV,5);txt('=',10,22,70,NV,1,'center',700);fcirc(90,0,44,Rr,NV,5);txt(Rr===PR.o?'jingga':Rr===PR.u?'ungu':'hijau',150,20,52,NV,1,'left',700)})}
function picHouse(o){/* gambar rumah, matahari, pelangi. o.fill 0..1 warna, o.shape 0..1 bentuk abu, o.glow garis */const F=o.fill,SH=o.shape||0,GL=o.glow||0,lw=7;
 const MH=(a2,b2,u)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a2.slice(i,i+2),16),parseInt(b2.slice(i,i+2),16),clamp(u))).toString(16).padStart(2,'0')).join(''),col=c=>MH(MH('#ffffff','#dee2e6',SH),c,F),ln=GL>0?MH(NV,'#f76707',GL):NV;
 [PR.r,PR.o,PR.y,PR.h,PR.b,PR.u].forEach((c,i)=>{g.beginPath();g.arc(365,760,250-i*22,Math.PI,TAU);stroke(MH('#dee2e6',c,F),24);if(F>0||SH>0)g.stroke()});g.beginPath();g.arc(365,760,262,Math.PI,TAU);stroke(ln,GL>0?6+GL*4:5);g.stroke();
 fcirc(820,420,80,col('#ffd43b'),ln,lw);for(let i=0;i<8;i++){const a=i*TAU/8;line(820+Math.cos(a)*100,420+Math.sin(a)*100,820+Math.cos(a)*140,420+Math.sin(a)*140,1,GL>0?ln:'#f59f00',8)}
 frect(380,820,320,240,6,col('#ff8787'),ln,lw);g.beginPath();g.moveTo(350,824);g.lineTo(540,650);g.lineTo(730,824);g.closePath();g.fillStyle=col('#4dabf7');g.fill();stroke(ln,lw);g.stroke();
 frect(420,870,90,90,4,col('#fff3bf'),ln,lw);frect(580,920,80,140,4,col('#8d5a2b'),ln,lw);line(110,1060,970,1060,1,ln,lw)}
VIDS.seni1={title:'Garis, Bentuk, dan Warna',sub:'Seni Rupa · Kelas 1',uli:'tulis',music:'ceria',theme:'krayon',audio:'vid/seni1/',unit:{c:'k1',s:'seni',t:'Garis, bentuk, dan warna'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Lihat gambar ini. Ada pelangi, matahari, dan rumah.',uli:'lambai',min:3.6,fx:[['pop','@3'],['pop','@4'],['pop','@7']]},
  {say:'Gambar dibuat dari tiga unsur: [garis], [bentuk], dan [warna]!',uli:'ide',min:4.4,fx:[['chalk','@5',.6],['pop','@6'],['sparkle','@8']]}],
  draw(k,t){artRoom();frect(90,240,900,880,24,'#fff',NV,5);const gl=k(1,'@5',.4),sh=k(1,'@6',.4),wa=k(1,'@8',.5),F=k(0,0,.8)*(1-gl)+wa;
   picHouse({fill:clamp(F),shape:sh*(1-wa),glow:gl*(1-wa*.7)});
   chip(250,1210,'garis',PR.o,k(1,'@5',.5),50);chip(540,1210,'bentuk',PR.b,k(1,'@6',.5),50);chip(830,1210,'warna',PR.r,k(1,'@8',.5),50)}},
 {label:'Garis',beats:[
  {say:'Garis [lurus] seperti tepi meja.',uli:'tulis',min:3,fx:[['chalk','@0',1],['pop','@3']]},
  {say:'Garis [lengkung] seperti pelangi.',uli:'tulis',min:3,fx:[['chalk','@0',1.2],['sparkle','@3']]},
  {say:'Ada juga garis [zigzag] dan garis [bergelombang].',uli:'tulis',min:3.6,fx:[['chalk','@3',.8],['chalk','@6',.8]]}],
  draw(k,t){artRoom();const t1=k(0,'@0',1),tb=k(0,'@3',.6);
   if(tb>0){g.save();g.globalAlpha=tb;softShadow(540,620,330,26,.25);frect(240,400,600,40,10,'#c08552',NV,6);frect(280,440,40,170,8,'#a9713e',NV,6);frect(760,440,40,170,8,'#a9713e',NV,6);g.restore()}
   drawPath([[200,400],[880,400]],t1,tb>0?'#f76707':NV,12);chip(540,320,'lurus',PR.o,k(0,'@1',.5),48);
   const c1=k(1,'@0',1.2),rb=k(1,'@3',.6);[PR.r,PR.o,PR.y,PR.h,PR.b,PR.u].forEach((c,i)=>{if(rb<=0)return;g.beginPath();g.arc(540,1000,250-i*22,Math.PI,Math.PI+Math.PI*ease(rb));stroke(c,22);g.stroke()});
   drawPath(arcPts(540,1000,262,Math.PI,TAU),c1,rb>0?'#f76707':NV,10);chip(540,1060,'lengkung',PR.b,k(1,'@1',.5),48);
   const z=k(2,'@3',.8),w=k(2,'@6',.8);const ZP=[];for(let i=0;i<=8;i++)ZP.push([130+i*44,1190+(i%2?-40:40)]);const WP=[];for(let i=0;i<=40;i++)WP.push([590+i*9.5,1190+Math.sin(i*.45)*36]);
   drawPath(ZP,z,NV,9);drawPath(WP,w,NV,9);txt('zigzag',306,1290,40,NV,k(2,'@3',.4),'center',700);txt('bergelombang',780,1290,40,NV,k(2,'@6',.4),'center',700)}},
 {label:'Bentuk',beats:[
  {say:'Ujung garis bertemu, jadilah [bentuk].',uli:'ide',min:3,fx:[['chalk','@0',1.2],['pop','@4']]},
  {say:'Jam dinding berbentuk [lingkaran].',uli:'baca',min:2.8,fx:[['pop','@0'],['ding','@3']]},
  {say:'Ada juga [segitiga] dan [persegi].',uli:'hitung',min:3.2,fx:[['chalk','@2',.8],['chalk','@4',.8]]}],
  draw(k,t){artRoom();const dr=k(0,'@0',1.3),fl=k(0,'@4',.4),ck=k(1,'@0',.6),mv=easeIO(k(2,0,.7)),cx=540,cy=lerp(700,520,mv),R=lerp(230,150,mv);
   if(fl>0&&ck<1){g.save();g.globalAlpha=1-ck;softShadow(cx,cy+R+30,R,22,.22);fcirc(cx,cy,R,mixHex('#ffffff','#ffd8a8',fl),null);g.restore()}
   if(ck>0){g.save();g.globalAlpha=ck;softShadow(cx,cy+R+30,R,22,.22);vclock(cx,cy,R,1,(t*6)%360,(t*72)%360);g.restore()}
   drawPath(arcPts(cx,cy,R,-Math.PI/2,Math.PI*1.5,60),dr,ck>0?'rgba(0,0,0,0)':NV,10);chip(540,lerp(1050,770,mv),'lingkaran',PR.o,k(1,'@3',.5),48);
   const tr=k(2,'@2',.8),sq=k(2,'@4',.8);drawPath([[300,900],[440,1150],[160,1150],[300,900]],tr,NV,10);if(tr>=1){g.save();g.globalAlpha=k(2,'@3',.4);g.beginPath();g.moveTo(300,900);g.lineTo(440,1150);g.lineTo(160,1150);g.closePath();g.fillStyle='#4dabf7';g.fill();g.restore();poly([[300,900],[440,1150],[160,1150],[300,900]],1,NV,10)}
   drawPath([[660,920],[900,920],[900,1160],[660,1160],[660,920]],sq,NV,10);if(sq>=1){g.save();g.globalAlpha=k(2,'@4+.6',.4);frect(660,920,240,240,0,'#51cf66',null);g.restore();poly([[660,920],[900,920],[900,1160],[660,1160],[660,920]],1,NV,10)}
   chip(300,1230,'segitiga',PR.b,k(2,'@2',.5),44);chip(780,1230,'persegi',PR.h,k(2,'@4',.5),44)}},
 {label:'Warna dasar',beats:[
  {say:'Ini tiga warna dasar: [merah], [kuning], dan [biru].',uli:'baca',min:3.8,fx:[['pop','@4'],['pop','@5'],['pop','@7']]}],
  draw(k,t){artRoom();popAt(k(0,0,.6),540,760,()=>{softShadow(0,330,380,40,.25);g.beginPath();g.ellipse(0,0,400,300,-.15,0,TAU);g.fillStyle='#e0b47a';g.fill();stroke(NV,6);g.stroke();fcirc(250,120,52,'#fff3d6',NV,5)});
   [[330,640,PR.r,'@4','merah'],[560,560,PR.y,'@5','kuning'],[760,700,PR.b,'@7','biru']].forEach(([x,y,c,w,l],i)=>{const p=k(0,w,.5);if(p>0){blob(x,y,90*pop(p),c,t,i);chip(x,y+150,l,c,p,44)}});
   brushStick(380+Math.sin(t*2)*10,1060,-.5,PR.r)}},
 {label:'Campur warna',beats:[
  {say:'Merah dicampur kuning menjadi [jingga].',uli:'eksperimen',min:3.6,fx:[['whoosh','@1'],['bubble','@2',1],['tada','@4']]},
  {say:'Merah dicampur biru menjadi [ungu].',uli:'eksperimen',min:3.6,fx:[['whoosh','@1'],['bubble','@2',1],['tada','@4']]},
  {say:'Biru dicampur kuning menjadi [hijau].',uli:'eksperimen',min:3.6,fx:[['whoosh','@1'],['bubble','@2',1],['tada','@4']]}],
  draw(k,t){artRoom();const PAIR=[[PR.r,PR.y],[PR.r,PR.b],[PR.b,PR.y]];
   PAIR.forEach(([A,B],i)=>{const on=k(i,0,.01)>0&&(i===2||k(i+1,0,.01)<=0);if(on){const m=k(i,'@1',2.2);mixPaint(540,560,A,B,120,m,t);txt(['jingga','ungu','hijau'][i],540,800,80,mixRes(A,B),k(i,'@4',.5),'center',700)}
    eqRow(560,930+i*130,A,B,mixRes(A,B),k(i,'@4',.5))})}},
 {label:'Di sekitar kita',beats:[
  {say:'Lihat sekitarmu! Ada garis, bentuk, dan warna di mana-mana.',uli:'teropong',min:5,fx:[['pop','@3'],['pop','@4'],['sparkle','@6']]}],
  draw(k,t){g.save();rr(g,60,190,960,1110,40);g.clip();g.fillStyle='#fff7e0';g.fillRect(60,190,960,1110);frect(60,1000,960,300,0,'#e9c48f',null);
   frect(620,260,300,260,10,'#a5d8ff','#fff',14);line(770,260,770,520,1,'#fff',10);vclock(300,400,110,1,(t*6)%360,(t*72)%360);
   softShadow(540,1180,360,30,.25);frect(200,860,680,40,10,'#c08552',NV,6);frect(240,900,40,200,8,'#a9713e',NV,6);frect(800,900,40,200,8,'#a9713e',NV,6);
   ball(420,800,60,'#ff6b6b');frect(600,700,120,160,20,'#69db7c',NV,6);fcirc(660,680,50,'#ffd43b',NV,6);g.restore();frect(60,190,960,1110,40,null,NV,6);
   const a=k(0,'@3',.5),b=k(0,'@4',.5),c=k(0,'@6',.5),pl=.5+.5*Math.sin(t*6);
   if(a>0){line(200,860,880,860,a,'#f76707',10+pl*4);chip(540,960,'garis',PR.o,a,44)}
   if(b>0){g.save();g.globalAlpha=b;stroke('#f76707',8+pl*4);g.beginPath();g.arc(300,400,128,0,TAU);g.stroke();rr(g,610,250,320,280,14);g.stroke();g.restore();chip(300,580,'bentuk',PR.b,b,44)}
   if(c>0){stars(420,800,90,c,t);stars(660,720,100,c,t);chip(560,640,'warna',PR.r,c,44)}}},
 {label:'Ringkasan',beats:[
  {say:'Garis bisa lurus atau lengkung. Bentuk ada lingkaran, segitiga, persegi.',uli:'baca',min:5,fx:[['pop','@0'],['pop','@5']]},
  {say:'Warna dasar dicampur jadi warna [baru]!',uli:'sorak',min:3,fx:[['pop','@0'],['sparkle','@5']]}],
  draw(k,t){txt('Ingat!',540,310,96,'#e8590c',k(0,0,.5),'center',700);
   const R=[[540,520,k(0,'@0',.5),'Garis',()=>{line(-340,-20,-220,-20,1,NV,8);g.beginPath();g.arc(-280,40,60,Math.PI,TAU);stroke(NV,8);g.stroke()}],[540,780,k(0,'@5',.5),'Bentuk',()=>{fcirc(-350,0,36,'#ffd8a8',NV,5);g.beginPath();g.moveTo(-270,-36);g.lineTo(-230,36);g.lineTo(-310,36);g.closePath();g.fillStyle='#4dabf7';g.fill();stroke(NV,5);g.stroke();frect(-210,-34,68,68,0,'#51cf66',NV,5)}],[540,1040,k(1,'@0',.5),'Warna',()=>{fcirc(-350,0,30,PR.r,NV,4);fcirc(-290,0,30,PR.y,NV,4);fcirc(-230,0,30,PR.b,NV,4)}]];
   R.forEach(([x,y,p,s,ic])=>popAt(p,x,y,()=>{softShadow(0,110,420,22,.18);frect(-420,-90,840,180,40,'#fff',NV,6);ic();txt(s,-100,22,64,NV,1,'left',700)}))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Biru dicampur kuning menjadi warna [apa]?',uli:'ide',min:3.8,fx:[['pop',0],['pop','@1'],['hmm','@6']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,'#e8590c',1,'center',700);g.restore()}
   const p=k(0,'@1',.5);if(p>0){blob(300,720,100,PR.b,t,1,p);txt('+',540,750,110,NV,p,'center',700);blob(780,720,100,PR.y,t,2,p);txt('= ?',540,1020,120,'#e8590c',k(0,'@6',.4),'center',700)}
   txt('Jawab di soal berikutnya!',540,1220,58,NV,k(1,.6,1),'center',700);stars(540,330,250,k(1,.2,.5),t)}}]};
VIDS.seni1.note=(si,k)=>{const L=['merah + kuning = jingga','merah + biru = ungu','biru + kuning = hijau'];if(si===4){const n=[0,1,2].filter(i=>k(i,'@4',.1)>0).length;return n?{a:1,lines:L.slice(0,n)}:null}if(si===5)return{a:1,lines:L};return null};
/* ===== PJOK Kelas 3: Makanan bergizi (vektor; anak tanpa wajah, ikan tanpa mata) ===== */
function food(n,x,y,s=1,p=1){popAt(p,x,y,()=>{g.scale(s,s);softShadow(0,62,80,14,.2);
 if(n==='nasi'){g.beginPath();g.moveTo(-80,-10);g.quadraticCurveTo(-70,70,0,70);g.quadraticCurveTo(70,70,80,-10);g.closePath();g.fillStyle='#74c0fc';g.fill();stroke(NV,6);g.stroke();g.beginPath();g.ellipse(0,-10,80,16,0,0,TAU);g.fillStyle='#fff';g.fill();stroke(NV,5);g.stroke();
  g.beginPath();g.arc(0,-14,62,Math.PI,TAU);g.fillStyle='#fff';g.fill();stroke(NV,5);g.stroke();for(let i=0;i<9;i++)g.fillStyle='#e9ecef',g.fillRect(-40+h2(i,1)*80,-60+h2(i,2)*40,10,5)}
 if(n==='jagung'){g.beginPath();g.ellipse(0,-6,34,70,0,0,TAU);g.fillStyle='#fcc419';g.fill();stroke(NV,5);g.stroke();for(let r=-50;r<50;r+=16)for(let c=-20;c<=20;c+=14)fcirc(c,r,6,'#f59f00',null);g.beginPath();g.moveTo(-34,30);g.quadraticCurveTo(-60,-30,-20,-70);g.quadraticCurveTo(-26,0,0,64);g.closePath();g.fillStyle='#51cf66';g.fill();stroke(NV,4);g.stroke()}
 if(n==='ubi'){g.beginPath();g.ellipse(0,0,84,46,.3,0,TAU);g.fillStyle='#9c36b5';g.fill();stroke(NV,6);g.stroke();line(-80,-20,-104,-36,1,'#5f3dc4',5);[[-20,-10],[24,14],[40,-16]].forEach(([a,b])=>line(a,b,a+10,b+4,1,'#d0bfff',4))}
 if(n==='roti'){frect(-80,-30,160,90,20,'#e8a15c',NV,6);g.beginPath();g.ellipse(0,-30,80,40,0,Math.PI,TAU);g.fillStyle='#d9822b';g.fill();stroke(NV,6);g.stroke();[-30,0,30].forEach(a=>line(a-10,-46,a+10,-30,1,'#fff3e0',5))}
 if(n==='telur'){g.beginPath();g.ellipse(0,4,52,66,0,0,TAU);g.fillStyle='#fff8ee';g.fill();stroke(NV,6);g.stroke();g.beginPath();g.ellipse(-16,-20,10,18,-.4,0,TAU);g.fillStyle='rgba(255,255,255,.9)';g.fill()}
 if(n==='ikan'){g.beginPath();g.ellipse(-10,0,80,42,0,0,TAU);g.fillStyle='#ff922b';g.fill();stroke(NV,6);g.stroke();g.beginPath();g.moveTo(66,0);g.lineTo(110,-38);g.lineTo(110,38);g.closePath();g.fillStyle='#ff922b';g.fill();stroke(NV,6);g.stroke();
  g.beginPath();g.moveTo(-10,-40);g.quadraticCurveTo(10,-70,30,-38);g.fillStyle='#fd7e14';g.fill();stroke(NV,4);g.stroke();for(let i=0;i<3;i++){g.beginPath();g.arc(-10+i*24,0,18,-1,1);stroke('#e8590c',4);g.stroke()}}
 if(n==='brokoli'){frect(-14,0,28,64,8,'#8ce99a',NV,5);[[-34,-10,32],[0,-34,36],[34,-10,32],[0,0,30]].forEach(([a,b,r])=>fcirc(a,b,r,'#2f9e44',NV,5))}
 if(n==='wortel'){g.beginPath();g.moveTo(-20,-50);g.lineTo(20,-50);g.lineTo(0,70);g.closePath();g.fillStyle='#fd7e14';g.fill();stroke(NV,6);g.stroke();[-1,0,1].forEach(j=>{g.beginPath();g.ellipse(j*14,-70,9,24,j*.4,0,TAU);g.fillStyle='#51cf66';g.fill();stroke(NV,4);g.stroke()});[-20,0,20].forEach(b=>line(-8,b,6,b,1,'#e8590c',4))}
 if(n==='pisang'){g.beginPath();g.moveTo(-80,-30);g.quadraticCurveTo(0,70,80,-30);g.quadraticCurveTo(0,30,-80,-30);g.closePath();g.fillStyle='#ffd43b';g.fill();stroke(NV,6);g.stroke();frect(-92,-40,18,16,4,'#5c3a1a',null)}
 if(n==='apel'){fcirc(-18,6,46,'#fa5252',null);fcirc(18,6,46,'#fa5252',null);g.beginPath();g.arc(-18,6,46,Math.PI*.6,Math.PI*1.6);g.arc(18,6,46,Math.PI*1.4,Math.PI*.4);stroke(NV,6);g.stroke();line(0,-40,6,-64,1,'#5c3a1a',6);g.beginPath();g.ellipse(24,-56,20,10,-.4,0,TAU);g.fillStyle='#51cf66';g.fill();stroke(NV,4);g.stroke()}
 if(n==='jeruk'){fcirc(0,0,54,'#ff922b',NV,6);for(let i=0;i<6;i++)dot(Math.cos(i)*26,Math.sin(i*1.7)*26,4,'#e8590c');g.beginPath();g.ellipse(12,-56,18,9,-.3,0,TAU);g.fillStyle='#51cf66';g.fill()}
 if(n==='air'){g.beginPath();g.moveTo(-46,-70);g.lineTo(46,-70);g.lineTo(36,70);g.lineTo(-36,70);g.closePath();g.fillStyle='rgba(208,235,255,.7)';g.fill();g.save();g.clip();g.fillStyle='#74c0fc';g.fillRect(-60,-30+Math.sin(S.clock*3)*4,120,110);g.restore();g.beginPath();g.moveTo(-46,-70);g.lineTo(46,-70);g.lineTo(36,70);g.lineTo(-36,70);g.closePath();stroke(NV,6);g.stroke()}})}
function battery(x,y,s,lv,p,t){popAt(p,x,y,()=>{g.scale(s,s);softShadow(0,96,120,16,.2);frect(-110,-70,220,140,24,'#fff',NV,7);frect(110,-28,22,56,8,NV,null);const L=clamp(lv),c=L<.3?'#fa5252':L<.7?'#fcc419':'#40c057';
 for(let i=0;i<4;i++){const on=L>i/4+.01;frect(-94+i*50,-54,42,108,8,on?c:'#f1f3f5',null)}if(L<.3&&Math.sin(t*8)>0){g.save();g.globalAlpha=.6;frect(-110,-70,220,140,24,null,'#fa5252',9);g.restore()}
 g.beginPath();g.moveTo(10,-46);g.lineTo(-26,6);g.lineTo(2,6);g.lineTo(-10,46);g.lineTo(28,-8);g.lineTo(0,-8);g.closePath();g.fillStyle='#fff';g.fill();stroke(NV,5);g.stroke()})}
function bolt(x,y,s,a=1){g.save();g.globalAlpha*=a;g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(10,-46);g.lineTo(-26,6);g.lineTo(2,6);g.lineTo(-10,46);g.lineTo(28,-8);g.lineTo(0,-8);g.closePath();g.fillStyle='#ffd43b';g.fill();stroke(NV,5);g.stroke();g.restore()}
function shield(x,y,s,p){popAt(p,x,y,()=>{g.scale(s,s);g.beginPath();g.moveTo(0,-150);g.quadraticCurveTo(110,-120,130,-110);g.quadraticCurveTo(130,60,0,150);g.quadraticCurveTo(-130,60,-130,-110);g.quadraticCurveTo(-110,-120,0,-150);g.closePath();g.fillStyle='rgba(81,207,102,.35)';g.fill();stroke('#2f9e44',10);g.stroke();check(0,-6,50,1,'#2f9e44')})}
function giziPlate(x,y,R,P,t){/* piring gizi seimbang: pokok, lauk, sayur, buah */softShadow(x,y+R+20,R*1.05,30,.25);fcirc(x,y,R+30,'#fff',NV,7);const Q=[['pokok','#f1f3f5',Math.PI,Math.PI*1.5],['sayur','#d3f9d8',Math.PI*1.5,TAU],['buah','#ffe8cc',0,Math.PI*.5],['lauk','#fff3bf',Math.PI*.5,Math.PI]];
 Q.forEach(([n,c,a0,a1],i)=>{const p=P[i];if(p<=0)return;g.save();g.globalAlpha=clamp(p*2);g.beginPath();g.moveTo(x,y);g.arc(x,y,R*ease(clamp(p)),a0,a1);g.closePath();g.fillStyle=c;g.fill();g.restore();
  const am=(a0+a1)/2,cx=x+Math.cos(am)*R*.52,cy=y+Math.sin(am)*R*.52,IC={pokok:['nasi'],sayur:['brokoli','wortel'],buah:['pisang','apel'],lauk:['telur','ikan']}[n];IC.forEach((ic,j)=>food(ic,cx+(j-(IC.length-1)/2)*80,cy-10,.55,clamp(p*1.5-j*.2)))});
 line(x-R-20,y,x+R+20,y,1,NV,5);line(x,y-R-20,x,y+R+20,1,NV,5);fcirc(x,y,R+30,null,NV,7)}
function bed(x,y,p,t){popAt(p,x,y,()=>{softShadow(0,110,330,26,.25);frect(-320,-40,640,120,20,'#c08552',NV,6);frect(-330,-170,50,260,14,'#a9713e',NV,6);frect(280,-110,50,200,14,'#a9713e',NV,6);
 frect(-270,-90,150,60,26,'#fff',NV,5);fcirc(-200,-110,44,SKIN,NV,5);g.beginPath();g.arc(-200,-118,46,Math.PI*1.05,Math.PI*1.95);g.lineTo(-170,-110);g.quadraticCurveTo(-200,-130,-232,-110);g.closePath();g.fillStyle='#212529';g.fill();
 g.beginPath();g.moveTo(-160,-40);g.quadraticCurveTo(-140,-130+Math.sin(t*1.6)*6,40,-110+Math.sin(t*1.6)*6);g.quadraticCurveTo(240,-100,270,-40);g.closePath();g.fillStyle='#4dabf7';g.fill();stroke(NV,6);g.stroke();
 [0,1,2].forEach(i=>{const a=(t*.5+i/3)%1;g.save();g.globalAlpha=(1-a);txt('z',-120+a*120+i*10,-200-a*160,40+i*14,NV,1,'center',700);g.restore()})})}
VIDS.gizi3={title:'Makanan Bergizi',sub:'PJOK · Kelas 3',uli:'eksperimen',music:'ceria',theme:'vector',audio:'vid/gizi3/',unit:{c:'k3',s:'pjok',t:'Makanan bergizi'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Mau berlari dan bermain? Tubuh butuh [tenaga].',uli:'lambai',min:3.4,fx:[['pop','@0'],['hmm','@6']]},
  {say:'Dari mana tenaga itu? Dari [makanan]!',uli:'ide',min:3,fx:[['pop','@5'],['ding','@5+.6']]}],
  draw(k,t){kmRoom('makan');const lv=lerp(.15,1,easeIO(k(1,'@5',1.4)));const bz=k(0,0,1);kidFront(320,840,.95,bz);ball(470+Math.abs(Math.sin(t*4))*0,1190-Math.abs(Math.sin(t*4))*90,48,'#ff6b6b');
   battery(780,560,1.2,lv,k(0,'@6',.5),t);qmark(780,800,110,k(0,'@6',.4)*(1-k(1,'@5',.3)),t,'#e8590c');plateFood(760,1040,.7,k(1,'@5',.5));
   const fb=k(1,'@5+.3',1.2);if(fb>0&&fb<1)for(let i=0;i<3;i++){const u=easeIO(clamp(fb*1.4-i*.2)),pos=tt=>[lerp(760,780,u),lerp(960,600,u)];mblurAt(pos,0,()=>bolt(0,0,.7,1-u*.3))}
   chip(780,380,'tenaga',C.o,k(0,'@6',.5),52)}},
 {label:'Sumber tenaga',beats:[
  {say:'[Nasi] adalah makanan pokok, sumber [tenaga].',uli:'baca',min:3.6,fx:[['pop','@0'],['ding','@5']]},
  {say:'Selain nasi, ada [jagung], [ubi], dan [roti].',uli:'hitung',min:3.6,fx:[['pop','@3'],['pop','@4'],['pop','@6']]}],
  draw(k,t){kmRoom('makan');const up=easeIO(k(1,0,.6));food('nasi',540,lerp(720,520,up),lerp(1.8,1.3,up),k(0,'@0',.5));chip(540,lerp(950,700,up),'makanan pokok',C.b,k(0,'@2',.5),46);
   const en=k(0,'@5',1.2);battery(850,620,.6,lerp(.3,1,en),k(0,'@5',.4)*(1-up),t);if(en>0&&en<1)for(let i=0;i<4;i++){const u=easeIO(clamp(en*1.5-i*.15));mblurAt(()=>[lerp(600,850,u),lerp(640,620,u)-Math.sin(u*Math.PI)*160],0,()=>bolt(0,0,.45))}
   [['jagung',270,'@3'],['ubi',540,'@4'],['roti',810,'@6']].forEach(([n,x,w])=>{food(n,x,1010,1,k(1,w,.5));txt(n,x,1180,46,NV,k(1,w,.5),'center',700)})}},
 {label:'Lauk: protein',beats:[
  {say:'[Telur] dan [ikan] adalah lauk, sumber [protein].',uli:'baca',min:3.6,fx:[['pop','@0'],['pop','@2'],['ding','@6']]},
  {say:'Protein membantu tubuh [tumbuh] tinggi dan kuat.',uli:'sorak',min:3.6,fx:[['slide','@3',1.2],['sparkle','@5']]}],
  draw(k,t){kmRoom('makan');const sh=easeIO(k(1,0,.6));food('telur',lerp(330,250,sh),lerp(620,470,sh),lerp(1.6,1,sh),k(0,'@0',.5));food('ikan',lerp(740,250,sh),lerp(620,700,sh),lerp(1.5,.9,sh),k(0,'@2',.5));
   chip(540,lerp(880,920,sh),'protein',C.p,k(0,'@6',.5)*(1-sh),56);
   if(sh>0){const gr=easeIO(k(1,'@3',1.6));g.save();g.globalAlpha=sh;frect(860,300,70,900,12,'#fff3bf',NV,5);for(let i=0;i<=9;i++)line(860,1200-i*90,890,1200-i*90,1,NV,4);g.restore();
    const s2=lerp(.7,1.05,gr);softShadow(640,1240,140*s2,24,.25);kidFront(640,1240-330*s2,s2,sh);line(700,1240-470*s2-14,930,1240-470*s2-14,sh,'#e8590c',5,[14,10]);chip(420,330,'tumbuh',C.g,k(1,'@3',.5),52)}}},
 {label:'Sayur dan buah',beats:[
  {say:'[Sayur] dan [buah] mengandung [vitamin] dan [mineral].',uli:'eksperimen',min:4,fx:[['pop','@0'],['pop','@2'],['sparkle','@4']]},
  {say:'Tubuh jadi sehat dan tidak mudah [sakit].',uli:'sorak',min:3.4,fx:[['pop','@2'],['whoosh','@4'],['tada','@6']]}],
  draw(k,t){kmRoom('makan');const mv=easeIO(k(1,0,.6));
   [['brokoli',210,560,'@0'],['wortel',400,520,'@0+.2'],['pisang',640,520,'@2'],['apel',830,560,'@2+.2'],['jeruk',540,700,'@2+.4']].forEach(([n,x,y,w],i)=>food(n,lerp(x,130+i*145,mv),lerp(y,500,mv),lerp(1.3,.8,mv),k(0,w,.5)));
   chip(540,lerp(900,450,mv),'vitamin & mineral',C.g,k(0,'@4',.5)*(1-mv),48);
   if(mv>0){kidFront(540,890,.9,mv);shield(540,900,1.6,k(1,'@2',.5));const hit=k(1,'@4',1.6);for(let i=0;i<4;i++){const sd=i%2?1:-1,pos=tt=>{const u=clamp(tt*1.3-i*.15);const x=u<.5?lerp(540+sd*560,540+sd*220,u*2):lerp(540+sd*220,540+sd*620,(u-.5)*2),y=u<.5?lerp(700+i*90,780+i*60,u*2):lerp(780+i*60,500+i*120,(u-.5)*2);return[x,y]};
     if(hit>0&&hit<1)mblurAt(pos,hit,()=>germ(0,0,30,t,i,GCOL[i%4]))}chip(540,1250,'sehat',C.g,k(1,'@2',.5),52)}}},
 {label:'Gizi seimbang',beats:[
  {say:'Makanan [gizi seimbang] berisi empat kelompok.',uli:'hitung',min:3.4,fx:[['pop','@1'],['ding','@4']]},
  {say:'Makanan pokok, lauk, sayur, dan buah. Jangan lupa [air putih]!',uli:'baca',min:4.8,fx:[['pop','@1'],['pop','@2'],['pop','@3'],['pop','@5'],['drip','@8']]}],
  draw(k,t){kmRoom('makan');giziPlate(500,760,320,[k(1,'@1',.6),k(1,'@3',.6),k(1,'@5',.6),k(1,'@2',.6)],t);
   txt('4',500,800,180,'#e8590c',k(0,'@4',.4)*(1-k(1,0,.3)),'center',700);
   [['pokok',230,400,'@1'],['sayur',770,400,'@3'],['buah',770,1150,'@5'],['lauk',230,1150,'@2']].forEach(([l,x,y,w])=>chip(x,y,l,C.b,k(1,w,.5),44));
   food('air',935,760,1,k(1,'@8',.5));chip(540,290,'gizi seimbang',C.o,k(0,'@1',.5),52)}},
 {label:'Waktu luang',beats:[
  {say:'Isi waktu luang dengan [bergerak] dan bermain.',uli:'sorak',min:3.4,fx:[['hop','@3',1.4]]},
  {say:'Lalu [istirahat] yang cukup.',uli:'baca',min:3,fx:[['pop','@1']]}],
  draw(k,t){const n=k(1,0,.6);g.save();rr(g,60,190,960,1110,40);g.clip();const gr=g.createLinearGradient(0,190,0,1300);gr.addColorStop(0,mixHex('#a5d8ff','#10173a',n));gr.addColorStop(1,mixHex('#e7f5ff','#364fc7',n));g.fillStyle=gr;g.fillRect(60,190,960,1110);
   if(n<1){g.save();g.globalAlpha=1-n;frect(60,1050,960,250,0,'#69db7c',null);sun(860,340,70,t);const j=Math.abs(Math.sin(t*5)),jy=-j*120;softShadow(420,1180,120*(1-j*.4),20,.3*(1-j*.5));const pos=tt=>[420,1180-330*.9-Math.abs(Math.sin(tt*5))*120];mblurAt(pos,t,()=>kidFront(0,0,.9,1));
    const bj=Math.abs(Math.sin(t*5+1.5));softShadow(700,1190,50,12,.25);mblurAt(tt=>[700,1150-Math.abs(Math.sin(tt*5+1.5))*200],t,()=>ball(0,0,46,'#ff6b6b'));void jy;void bj;g.restore()}
   if(n>0){g.save();g.globalAlpha=n;fcirc(840,360,60,'#fff3bf',null);fcirc(866,340,54,mixHex('#a5d8ff','#10173a',n),null);for(let i=0;i<14;i++)fcirc(100+h2(i,3)*880,230+h2(i,5)*400,3+h2(i,7)*3,'#fff',null);frect(60,1100,960,200,0,'#5c3a1a',null);bed(540,960,1,t);g.restore()}
   g.restore();frect(60,190,960,1110,40,null,NV,6);chip(540,300,'bergerak',C.o,k(0,'@3',.5)*(1-n),52);chip(540,300,'istirahat',C.b,k(1,'@1',.5),52)}},
 {label:'Ringkasan',beats:[
  {say:'Nasi memberi tenaga. Telur dan ikan membantu tumbuh.',uli:'baca',min:4.2,fx:[['pop','@0'],['pop','@3']]},
  {say:'Sayur dan buah membuat sehat. Makanlah [gizi seimbang]!',uli:'sorak',min:4.2,fx:[['pop','@0'],['sparkle','@7']]}],
  draw(k,t){txt('Ingat!',540,300,96,'#e8590c',k(0,0,.5),'center',700);
   const R=[[540,500,k(0,'@0',.5),'Nasi → tenaga',()=>food('nasi',-330,10,.55,1)],[540,720,k(0,'@3',.5),'Telur, ikan → tumbuh',()=>{food('telur',-360,0,.45,1);food('ikan',-280,10,.38,1)}],[540,940,k(1,'@0',.5),'Sayur, buah → sehat',()=>{food('brokoli',-360,0,.45,1);food('apel',-280,10,.45,1)}],[540,1160,k(1,'@7',.5),'Gizi seimbang',()=>{fcirc(-320,0,56,'#fff',NV,5);line(-376,0,-264,0,1,NV,3);line(-320,-56,-320,56,1,NV,3)}]];
   R.forEach(([x,y,p,s,ic])=>popAt(p,x,y,()=>{softShadow(0,96,420,22,.18);frect(-420,-80,840,160,40,'#fff',NV,6);ic();txt(s,-230,18,48,NV,1,'left',700)}))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Makanan sumber [tenaga] adalah apa?',uli:'ide',min:3.6,fx:[['pop',0],['pop','@3'],['hmm','@5']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,'#e8590c',1,'center',700);g.restore()}
   battery(540,700,1.6,.2+.1*Math.sin(t*2),k(0,'@3',.5),t);qmark(540,1010,150,k(0,'@5',.4),t,'#e8590c');txt('Jawab di soal berikutnya!',540,1220,58,NV,k(1,.6,1),'center',700);stars(540,330,250,k(1,.2,.5),t)}}]};
VIDS.gizi3.note=(si,k)=>{const L=['pokok → tenaga','lauk → tumbuh','sayur, buah → sehat'];if(si===1)return k(0,'@5',1)>0?{a:1,lines:L.slice(0,1)}:null;if(si===2)return{a:1,lines:k(0,'@6',1)>0?L.slice(0,2):L.slice(0,1)};if(si===3)return{a:1,lines:k(0,'@4',1)>0?L:L.slice(0,2)};return null};
/* ---------- gaya ke-6: ISOMETRIK 3D (theme:'iso') — benda 3D miring 30°, tiga sisi berbayang, lantai berpetak ---------- */
const ISO={ox:540,oy:700,u:60};
function isoP(x,y,z){const c=.866,s=.5;return[ISO.ox+(x-y)*c*ISO.u,ISO.oy+(x+y)*s*ISO.u-z*ISO.u]}
function shadeHex(h,f){const c=rgbOf(h);return'rgb('+c.map(v=>Math.round(f>1?v+(255-v)*(f-1):v*f)).join(',')+')'}
const ISOV=(()=>{const v=[1,1,1.25],n=Math.hypot(...v);return v.map(a=>a/n)})(),ISOL=(()=>{const v=[.25,.65,1],n=Math.hypot(...v);return v.map(a=>a/n)})();
function isoFace(P3,col,a=1,o={}){/* P3: titik 3D; diwarnai sesuai arah normal */if(a<=0)return;const n=o.n,d=n?n[0]*ISOL[0]+n[1]*ISOL[1]+n[2]*ISOL[2]:1,f=o.flat?1:.62+.48*Math.max(0,d);
 g.beginPath();P3.forEach((p,i)=>{const[X,Y]=isoP(...p);i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();g.save();g.globalAlpha*=a;g.fillStyle=shadeHex(col,f);g.fill();if(o.edge!==0){g.lineJoin='round';g.strokeStyle=o.edgeCol||shadeHex(col,.55);g.lineWidth=o.lw||3;g.stroke()}g.restore()}
function nrm(A,B,Cc){const u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[Cc[0]-A[0],Cc[1]-A[1],Cc[2]-A[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;return n.map(a=>a/l)}
function isoSolid(faces,cen,col,a=1,o={}){/* faces: daftar poligon 3D; buang sisi belakang, urutkan dari jauh */const F=faces.map(P=>{let n=nrm(P[0],P[1],P[2]);const m=P.reduce((s,p)=>[s[0]+p[0]/P.length,s[1]+p[1]/P.length,s[2]+p[2]/P.length],[0,0,0]);if((m[0]-cen[0])*n[0]+(m[1]-cen[1])*n[1]+(m[2]-cen[2])*n[2]<0)n=n.map(v=>-v);return{P,n,dep:m[0]+m[1]+m[2]*.8,vis:n[0]*ISOV[0]+n[1]*ISOV[1]+n[2]*ISOV[2]>1e-4}});
 if(o.back)F.filter(f=>!f.vis).sort((p,q)=>p.dep-q.dep).forEach(f=>isoFace(f.P,col,a*.5,{n:f.n,edge:o.edge,lw:o.lw}));F.filter(f=>f.vis).sort((p,q)=>p.dep-q.dep).forEach(f=>isoFace(f.P,col,a,{n:f.n,edge:o.sideEdge===0&&f.n[2]<.9?0:o.edge,lw:o.lw,edgeCol:o.edgeCol}))}
function isoBox(x,y,z,w,d,h,col,a=1,o={}){const V=(i,j,k)=>[x+i*w,y+j*d,z+k*h];isoSolid([[V(0,0,1),V(1,0,1),V(1,1,1),V(0,1,1)],[V(0,1,0),V(1,1,0),V(1,1,1),V(0,1,1)],[V(1,0,0),V(1,1,0),V(1,1,1),V(1,0,1)],[V(0,0,0),V(1,0,0),V(1,0,1),V(0,0,1)],[V(0,0,0),V(0,1,0),V(0,1,1),V(0,0,1)],[V(0,0,0),V(1,0,0),V(1,1,0),V(0,1,0)]],[x+w/2,y+d/2,z+h/2],col,a,o)}
function isoExtrude(pts,z0,z1,col,a=1,o={}){const n=pts.length,F=[pts.map(([x,y])=>[x,y,z1])];for(let i=0;i<n;i++){const[a1,b1]=pts[i],[a2,b2]=pts[(i+1)%n];F.push([[a1,b1,z0],[a2,b2,z0],[a2,b2,z1],[a1,b1,z1]])}F.push(pts.map(([x,y])=>[x,y,z0]));
 const cx=pts.reduce((s,p)=>s+p[0],0)/n,cy=pts.reduce((s,p)=>s+p[1],0)/n;isoSolid(F,[cx,cy,(z0+z1)/2],col,a,o)}
function isoCone(pts,zb,apex,col,a=1,o={}){const n=pts.length,F=[pts.map(([x,y])=>[x,y,zb])];for(let i=0;i<n;i++){const[a1,b1]=pts[i],[a2,b2]=pts[(i+1)%n];F.push([[a1,b1,zb],[a2,b2,zb],apex])}
 const cx=pts.reduce((s,p)=>s+p[0],0)/n,cy=pts.reduce((s,p)=>s+p[1],0)/n;isoSolid(F,[(cx*3+apex[0])/4,(cy*3+apex[1])/4,(zb*3+apex[2])/4],col,a,o)}
const circPts=(cx,cy,r,n=40)=>Array.from({length:n},(_,i)=>{const a=i*TAU/n;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]});
function isoFloor(x0,y0,x1,y1,a=1){if(a<=0)return;g.save();g.globalAlpha*=a;for(let x=x0;x<=x1;x++){const[A,B]=[isoP(x,y0,0),isoP(x,y1,0)];line(A[0],A[1],B[0],B[1],1,'rgba(76,110,245,.16)',2)}for(let y=y0;y<=y1;y++){const[A,B]=[isoP(x0,y,0),isoP(x1,y,0)];line(A[0],A[1],B[0],B[1],1,'rgba(76,110,245,.16)',2)}g.restore()}
function isoShadow(x,y,w,d,a=.22){const c=isoP(x+w/2+.25,y+d/2+.25,0);softShadow(c[0],c[1],(w+d)*.62*ISO.u,(w+d)*.3*ISO.u,a)}
function isoLabel(s,p3,p,col='#2b3550',size=44){const[X,Y]=isoP(...p3);chip(X,Y,s,col,p,size)}
function isoCubes(L,t){/* L: [{x,y,z,col,dz}] digambar dari belakang ke depan; dz = tinggi jatuh (kabur gerak) */L.slice().sort((a,b)=>(a.x+a.y+a.z)-(b.x+b.y+b.z)||a.z-b.z).forEach(c=>{if(c.a<=0)return;const v=(c.v||0)*ISO.u;mblur(0,v,()=>isoBox(c.x,c.y,c.z+(c.dz||0),1,1,1,c.col,c.a==null?1:c.a,{lw:2.5}))})}
function isoGrid(x,y,z,w,d,h,col='rgba(255,255,255,.55)',a=1){if(a<=0)return;g.save();g.globalAlpha*=a;const L2=(p,q)=>{const[A,B]=[isoP(...p),isoP(...q)];line(A[0],A[1],B[0],B[1],1,col,2)};
 for(let i=1;i<w;i++){L2([x+i,y,z+h],[x+i,y+d,z+h]);L2([x+i,y+d,z],[x+i,y+d,z+h])}for(let j=1;j<d;j++){L2([x,y+j,z+h],[x+w,y+j,z+h]);L2([x+w,y+j,z],[x+w,y+j,z+h])}for(let k2=1;k2<h;k2++){L2([x,y+d,z+k2],[x+w,y+d,z+k2]);L2([x+w,y,z+k2],[x+w,y+d,z+k2])}g.restore()}
function setIso(ox,oy,u){ISO.ox=ox;ISO.oy=oy;ISO.u=u}
const BLU='#4dabf7',ORA='#ffa94d',GRN='#69db7c',PUR='#b197fc',WAT='#74c0fc';
function cubesLayer(w,d,z,col,p,t,stag=.6){const L=[];for(let j=0;j<d;j++)for(let i=0;i<w;i++){const n=j*w+i,q=clamp(p*(1+stag)-n/(w*d)*stag),e=q<=0?-1:q>=1?0:1-easeIO(q),e0=q<=0?-1:1-easeIO(Math.max(0,q-.08));if(q<=0)continue;L.push({x:i,y:j,z,col,dz:e*5,v:(e0-e)*5,a:clamp(q*4)})}return L}
VIDS.volume6={title:'Volume Bangun Ruang',sub:'Matematika · Kelas 6',uli:'hitung',music:'ceria',theme:'iso',audio:'vid/volume6/',unit:{c:'k6',s:'mtk',t:'Volume'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Kotak ini bisa diisi berapa [kubus kecil]?',uli:'lambai',min:3.2,fx:[['pop','@5'],['hmm','@4']]},
  {say:'Banyaknya isi itu disebut [volume].',uli:'ide',min:3.4,fx:[['pop','@1',1.4],['ding','@4']]}],
  draw(k,t){setIso(560,640,80);isoFloor(-2,-2,7,6,k(0,0,.6));const fl=k(1,'@1',1.8);isoCubes([...cubesLayer(4,3,0,BLU,clamp(fl*2),t),...cubesLayer(4,3,1,ORA,clamp(fl*2-1),t)],t);
   isoBox(0,0,0,4,3,2,'#dbe4ff',.18,{back:1,lw:3,edgeCol:'#4c6ef5'});isoBox(5.2,-1.2,0,1,1,1,BLU,k(0,'@5',.5));const[X,Y]=isoP(5.7,-.7,1.2);chip(X,Y-40,'1 kubus',C.b,k(0,'@5',.5),36);
   qmark(840,420,120,k(0,'@4',.4)*(1-k(1,0,.3)),t,'#f76707');chip(540,1180,'volume = banyaknya isi',C.o,k(1,'@4',.5),50)}},
 {label:'Balok',beats:[
  {say:'Lapisan bawah: empat kali tiga, ada [dua belas] kubus.',uli:'hitung',min:4.4,fx:[['hop','@0',1.6],['pop','@2'],['pop','@4'],['ding','@6']]},
  {say:'Ada dua lapisan. Dua belas kali dua, [dua puluh empat]!',uli:'hitung',min:4,fx:[['hop','@0',1.2],['pop','@2'],['tada','@6']]},
  {say:'Jadi, volume balok sama dengan [panjang kali lebar kali tinggi].',uli:'tulis',min:4.2,fx:[['pop','@5']]}],
  draw(k,t){setIso(560,600,80);isoFloor(-2,-2,7,6,1);isoShadow(0,0,4,3);isoCubes([...cubesLayer(4,3,0,BLU,k(0,'@0',1.6),t),...cubesLayer(4,3,1,ORA,k(1,'@0',1.4),t)],t);
   isoLabel('4',[2,3.6,0],k(0,'@2',.5),C.b,40);isoLabel('3',[4.6,1.5,0],k(0,'@4',.5),C.b,40);isoLabel('2',[4.6,3.3,1],k(1,'@2',.5),C.o,40);
   chip(540,1020,'4 × 3 = 12',C.b,k(0,'@6',.5),52);chip(540,1120,'12 × 2 = 24',C.o,k(1,'@6',.5),52);
   popAt(k(2,'@5',.5),540,1240,()=>{frect(-440,-60,880,110,30,'#fff','#4c6ef5',5);txt('V = p × l × t',0,22,62,'#2b3550',1,'center',700)})}},
 {label:'Luas alas × tinggi',beats:[
  {say:'Panjang kali lebar adalah [luas alas].',uli:'baca',min:3.2,fx:[['pop','@3']]},
  {say:'Volume sama dengan luas alas kali [tinggi].',uli:'ide',min:3.6,fx:[['slide','@5',1.2],['tada','@5+1.2']]}],
  draw(k,t){setIso(560,700,85);isoFloor(-2,-2,7,6,1);const al=k(0,'@3',.6),hh=2*easeIO(k(1,'@5',1.2));isoShadow(0,0,4,3,.18*clamp(hh));
   if(hh>.02){isoBox(0,0,0,4,3,hh,GRN,1);isoGrid(0,0,0,4,3,Math.max(1,Math.round(hh)),'rgba(255,255,255,.4)',clamp(hh-1.9)*10)}
   isoFace([[0,0,hh],[4,0,hh],[4,3,hh],[0,3,hh]],ORA,al*(1-clamp(hh*2))+(hh>.02?0:0),{n:[0,0,1]});if(hh<=.02)isoFace([[0,0,0],[4,0,0],[4,3,0],[0,3,0]],ORA,al,{n:[0,0,1]});
   isoLabel('luas alas',[2,1.5,hh],al,C.o,42);if(hh>.05){const[A,B]=[isoP(4.4,3,0),isoP(4.4,3,hh)];line(A[0],A[1],B[0],B[1],1,'#f76707',6);chip(B[0]+70,(A[1]+B[1])/2,'t',C.o,1,40)}
   popAt(k(1,'@5+1',.5),540,1180,()=>{frect(-440,-60,880,110,30,'#fff','#4c6ef5',5);txt('V = luas alas × t',0,22,58,'#2b3550',1,'center',700)})}},
 {label:'Contoh',beats:[
  {say:'Contoh: balok enam kali delapan kali tiga sentimeter.',uli:'baca',min:4,fx:[['pop','@2'],['pop','@4'],['pop','@6']]},
  {say:'Volumenya enam kali delapan kali tiga, [seratus empat puluh empat] sentimeter kubik.',uli:'hitung',min:5,fx:[['pop','@1'],['tada','@6']]}],
  draw(k,t){setIso(540,560,46);isoFloor(-2,-2,9,10,1);isoShadow(0,0,6,8);isoBox(0,0,0,6,8,3,PUR,k(0,0,.6));isoGrid(0,0,0,6,8,3,'rgba(255,255,255,.5)',k(0,0,.6));
   isoLabel('6 cm',[3,8.8,0],k(0,'@2',.5),C.p,38);isoLabel('8 cm',[6.9,4,0],k(0,'@4',.5),C.p,38);isoLabel('3 cm',[6.9,8.6,1.5],k(0,'@6',.5),C.p,38);
   popAt(k(1,'@1',.5),540,1150,()=>{frect(-460,-70,920,130,30,'#fff','#7048e8',5);txt('6 × 8 × 3 = ',-80,26,64,'#2b3550',1,'center',700);txt('144 cm³',230,26,64,'#d6336c',k(1,'@6',.4),'center',700)})}},
 {label:'Prisma dan tabung',beats:[
  {say:'Cara yang sama berlaku untuk [prisma] dan [tabung].',uli:'ide',min:3.8,fx:[['slide','@5',1],['slide','@7',1]]},
  {say:'Alas tabung berupa lingkaran. Luasnya [pi kali r kali r].',uli:'tulis',min:4.2,fx:[['pop','@3'],['pop','@5']]}],
  draw(k,t){setIso(540,640,72);isoFloor(-6,-3,6,5,1);const hp=2.6*easeIO(k(0,'@5',1.1)),hc=2.6*easeIO(k(0,'@7',1.1)),TRI=[[-5,0],[-2,0],[-3.5,2.4]],CIR=circPts(2.6,.4,1.4);
   isoShadow(-5,0,3,2.4,.2);isoShadow(1.2,-1,2.8,2.8,.2);
   if(hp>.02)isoExtrude(TRI,0,hp,ORA,1,{sideEdge:1});else isoFace(TRI.map(([x,y])=>[x,y,0]),ORA,k(0,'@3',.4),{n:[0,0,1]});
   if(hc>.02)isoExtrude(CIR,0,hc,WAT,1,{sideEdge:0});else isoFace(CIR.map(([x,y])=>[x,y,0]),WAT,k(0,'@4',.4),{n:[0,0,1]});
   isoLabel('prisma',[-3.5,1,hp+.6],k(0,'@5',.5),C.o,42);isoLabel('tabung',[2.6,.4,hc+.9],k(0,'@7',.5),C.b,42);
   const hb=k(1,'@3',.5);if(hb>0){g.save();g.globalAlpha=.6+.4*Math.sin(t*6);isoFace(CIR.map(([x,y])=>[x,y,hc]),'#ffd43b',hb,{n:[0,0,1],edge:0});g.restore();const[A,B]=[isoP(2.6,.4,hc),isoP(4,.4,hc)];line(A[0],A[1],B[0],B[1],hb,'#e03131',5);chip((A[0]+B[0])/2,(A[1]+B[1])/2-30,'r',C.p,hb,34)}
   popAt(k(1,'@5',.5),540,1180,()=>{frect(-440,-60,880,110,30,'#fff','#4c6ef5',5);txt('V = π × r × r × t',0,22,58,'#2b3550',1,'center',700)})}},
 {label:'Limas dan kerucut',beats:[
  {say:'Limas dan kerucut runcing di atas.',uli:'teropong',min:3,fx:[['pop','@0'],['pop','@2']]},
  {say:'Isinya hanya [sepertiga] dari prisma atau tabung yang sama.',uli:'ide',min:4.2,fx:[['ding','@2']]},
  {say:'Tiga kali tuang, baru tabung [penuh]!',uli:'eksperimen',min:4.6,fx:[['drip',.2,3.6],['tada','@5']]}],
  draw(k,t){setIso(540,640,72);isoFloor(-6,-3,6,5,1);const sw=easeIO(k(1,0,.8)),R=1.4,H=3;
   if(sw<1){g.save();g.globalAlpha=1-sw;isoShadow(-5,-.5,3,3,.2);isoCone([[-5,-.5],[-2,-.5],[-2,2.5],[-5,2.5]],0,[-3.5,1,3],ORA,k(0,'@0',.5));isoShadow(1.2,-1,2.8,2.8,.2);isoCone(circPts(2.6,.4,R),0,[2.6,.4,3],WAT,k(0,'@2',.5),{sideEdge:0});
    isoLabel('limas',[-3.5,1,3.6],k(0,'@0',.5),C.o,40);isoLabel('kerucut',[2.6,.4,3.6],k(0,'@2',.5),C.b,40);g.restore()}
   if(sw>0){g.save();g.globalAlpha=sw;const pr=k(2,0,3.6)*3,i=Math.min(2,Math.floor(pr)),ph=pr>=3?1:pr-i,cl=pr<=0?0:Math.min(3,i+easeIO(ph))/3,hw=pr<=0?H:pr>=3?0:H*(1-easeIO(ph)),A=[-2.6,.4],B=[2.6,.4];
    isoCone(circPts(...A,R),H,[A[0],A[1],0],'#dbe4ff',.25,{back:1,sideEdge:0});if(hw>.05)isoCone(circPts(...A,R*hw/H),hw,[A[0],A[1],0],WAT,.9,{sideEdge:0});
    isoExtrude(circPts(...B,R),0,H,'#dbe4ff',.22,{back:1,sideEdge:0});if(cl>.01)isoExtrude(circPts(...B,R),0,H*cl,WAT,.9,{sideEdge:0});isoExtrude(circPts(...B,R),0,H,'#dbe4ff',.12,{sideEdge:0});
    if(pr>0&&pr<3&&ph<.95){const[sx,sy]=isoP(A[0]+R*.7,A[1]-R*.7,hw),[ex,ey]=isoP(B[0],B[1],H*cl+.1);g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo((sx+ex)/2,Math.min(sy,ey)-120,ex,ey);stroke(WAT,12);g.stroke()}
    const[cx,cy]=isoP(B[0],B[1],H+1);chip(cx,cy,(pr<=0?0:Math.min(3,i+(ph>=.99?1:0)))+'×',C.b,k(2,0,.4),44);g.restore();
    popAt(k(1,'@2',.5),540,1180,()=>{frect(-460,-60,920,110,30,'#fff','#4c6ef5',5);txt('V = ⅓ × luas alas × t',0,22,56,'#2b3550',1,'center',700)})}}},
 {label:'Ringkasan',beats:[
  {say:'Balok: panjang kali lebar kali tinggi. Prisma dan tabung: luas alas kali tinggi.',uli:'baca',min:5.4,fx:[['pop','@0'],['pop','@6']]},
  {say:'Limas dan kerucut: sepertiga luas alas kali tinggi.',uli:'sorak',min:3.6,fx:[['pop','@0'],['sparkle','@3']]}],
  draw(k,t){txt('Ingat!',540,310,96,'#e8590c',k(0,0,.5),'center',700);
   const R=[[540,520,k(0,'@0',.5),'V = p × l × t',()=>{setIso(-330,25,26);isoBox(0,0,0,2,1.5,1.4,PUR)}],[540,790,k(0,'@6',.5),'V = luas alas × t',()=>{setIso(-330,30,24);isoExtrude(circPts(0,0,1.2,24),0,2.2,WAT,1,{sideEdge:0})}],[540,1060,k(1,'@0',.5),'V = ⅓ × luas alas × t',()=>{setIso(-330,30,24);isoCone(circPts(0,0,1.2,24),0,[0,0,2.6],ORA,1,{sideEdge:0})}]];
   R.forEach(([x,y,p,s,ic])=>popAt(p,x,y,()=>{softShadow(0,110,430,22,.18);frect(-440,-95,880,190,40,'#fff','#4c6ef5',6);ic();txt(s,-200,22,54,'#2b3550',1,'left',700)}))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Volume balok sembilan kali lima kali enam sentimeter adalah [berapa]?',uli:'ide',min:4.6,fx:[['pop',0],['pop','@3'],['hmm','@10']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,104,'#e8590c',1,'center',700);g.restore()}
   setIso(560,660,34);const p=k(0,'@3',.6);if(p>0){isoShadow(0,0,9,5,.2*p);isoBox(0,0,0,9,5,6,GRN,p);isoGrid(0,0,0,9,5,6,'rgba(255,255,255,.45)',p);isoLabel('9 cm',[4.5,5.9,0],p,C.g,36);isoLabel('5 cm',[9.9,2.5,0],p,C.g,36);isoLabel('6 cm',[9.9,5.6,3],p,C.g,36)}
   qmark(900,860,120,k(0,'@10',.4),t,'#f76707');txt('Jawab di soal berikutnya!',540,1220,58,'#2b3550',k(1,.6,1),'center',700);stars(540,330,250,k(1,.2,.5),t)}}]};
VIDS.volume6.note=(si,k)=>{const L=['balok: p×l×t','prisma, tabung: La×t','limas, kerucut: ⅓La×t'];if(si===2||si===3)return{a:1,lines:L.slice(0,1)};if(si===4)return{a:1,lines:L.slice(0,2)};if(si===5)return{a:1,lines:k(1,'@2',.1)>0?L:L.slice(0,2)};return null};
/* ---------- gaya ke-7: KERTAS GUNTINGAN (theme:'kertas') — tiap bidang jadi potongan kertas bertumpuk berbayang, serat kertas, garis tipis ---------- */
let KTG=null;function ktGrain(){if(KTG)return KTG;const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');for(let i=0;i<3200;i++){const v=hash(i*2.7);x.fillStyle=v>.5?`rgba(255,255,255,${.06+hash(i*5.1)*.12})`:`rgba(0,0,0,${hash(i*3.9)*.05})`;x.fillRect(hash(i)*160,hash(i*1.3)*160,1+(hash(i*7)>.85?2:0),1)}
 for(let i=0;i<50;i++){x.strokeStyle=`rgba(255,255,255,${.05+hash(i*9)*.08})`;x.lineWidth=1;x.beginPath();const sx=hash(i*13)*160,sy=hash(i*17)*160;x.moveTo(sx,sy);x.lineTo(sx+hash(i*19)*40-20,sy+hash(i*23)*40-20);x.stroke()}return KTG=c}
function ktOn(L){const PF=CanvasRenderingContext2D.prototype.fill,PS=CanvasRenderingContext2D.prototype.stroke;
 L.fill=function(...A){const fs=this.fillStyle;if(typeof fs!=='string'||/rgba\(.*,\s*0?\.[0-4]\d*\)$/.test(fs)){PF.apply(this,A);return}const m=this.getTransform(),sc=Math.hypot(m.a,m.b)/(S.k||1);
  this.save();this.shadowColor='rgba(40,30,20,.28)';this.shadowBlur=10*sc*(S.k||1);this.shadowOffsetX=4*sc*(S.k||1);this.shadowOffsetY=7*sc*(S.k||1);PF.apply(this,A);this.restore()};
 L.stroke=function(...A){const ss=this.strokeStyle;if(typeof ss!=='string'){PS.apply(this,A);return}this.save();if(/^#2b3550$/i.test(ss)||this.lineWidth>=5&&/^#(2|3|1)/.test(ss)){this.globalAlpha*=.35;this.lineWidth*=.45}PS.apply(this,A);this.restore()}}
function ktOff(L){delete L.fill;delete L.stroke}
function ktRoom(kind,t){/* dinding kertas berlapis; hiasan dinding dikaburkan */g.save();rr(g,60,190,960,1110,40);g.clip();
 const day=kind!=='malam';g.fillStyle=day?'#ffe8cc':'#3b5bdb';g.fillRect(60,190,960,1110);
 blurBg('kt'+kind,6,()=>{g.fillStyle=day?'#ffd8a8':'#364fc7';for(let i=0;i<12;i++)g.fillRect(60+i*80,190,40,760);if(kind!=='luar'){frect(150,300,220,180,14,'#fff','#e8590c',8);fcirc(260,390,50,day?'#ffd43b':'#fff3bf',null)}});
 if(kind==='luar'){g.fillStyle='#a5d8ff';g.fillRect(60,190,960,700);fcirc(860,330,70,'#ffd43b',null);[[200,420,90],[300,400,70],[700,460,80]].forEach(([x,y,r])=>{fcirc(x,y,r,'#fff',null);fcirc(x+r*.8,y+10,r*.7,'#fff',null)});g.fillStyle='#8ce99a';g.beginPath();g.moveTo(60,860);g.quadraticCurveTo(400,720,1020,840);g.lineTo(1020,1300);g.lineTo(60,1300);g.closePath();g.fill()}
 g.fillStyle=kind==='luar'?'#69db7c':day?'#e8b07a':'#5c3a1a';g.beginPath();g.moveTo(60,1080);g.lineTo(1020,1060);g.lineTo(1020,1300);g.lineTo(60,1300);g.closePath();g.fill();
 g.restore();frect(60,190,960,1110,40,null,'#e8590c',8)}
function ibu(x,y,s,p,o={}){popAt(p,x,y,()=>{g.scale(s,s);/* ibu berkerudung, tanpa wajah, pakaian menutup aurat */
 g.beginPath();g.moveTo(-90,-40);g.lineTo(90,-40);g.lineTo(130,300);g.lineTo(-130,300);g.closePath();g.fillStyle='#da77f2';g.fill();frect(-110,290,90,26,12,'#495057',null);frect(20,290,90,26,12,'#495057',null);
 const ar=o.arm||0;g.save();g.translate(80,-10);g.rotate(-.2-ar);frect(-22,0,44,160,22,'#cc5de8',null);fcirc(0,166,22,SKIN,null);g.restore();g.save();g.translate(-80,-10);g.rotate(.2);frect(-22,0,44,160,22,'#cc5de8',null);fcirc(0,166,22,SKIN,null);g.restore();
 g.beginPath();g.moveTo(-110,-10);g.quadraticCurveTo(-100,-200,0,-200);g.quadraticCurveTo(100,-200,110,-10);g.closePath();g.fillStyle='#7048e8';g.fill();g.beginPath();g.ellipse(0,-120,52,62,0,0,TAU);g.fillStyle=SKIN;g.fill()})}
function bedMake(x,y,m,p){popAt(p,x,y,()=>{frect(-300,-40,600,110,16,'#c08552',null);frect(-310,-170,50,250,12,'#a9713e',null);frect(260,-110,50,190,12,'#a9713e',null);frect(-250,-90,150,56,24,'#fff',null);
 const mm=easeIO(clamp(m));g.beginPath();g.moveTo(-240,-40);for(let i=0;i<=10;i++){const xx=lerp(-240,270,i/10),wob=(1-mm)*(Math.sin(i*1.9)*40+(i%3)*14);g.lineTo(xx,-60-wob-(i>1&&i<5?(1-mm)*30:0))}g.lineTo(270,-40);g.closePath();g.fillStyle=mm>.5?'#4dabf7':'#74c0fc';g.fill();
 if(mm>.9){for(let i=0;i<4;i++)line(-200+i*120,-52,-140+i*120,-52,1,'#1c7ed6',4)}})}
function alarm(x,y,s,p,t,ring){popAt(p,x,y,()=>{g.scale(s,s);const sh=ring?Math.sin(t*40)*.12:0;g.rotate(sh);fcirc(-60,-70,30,'#fcc419',null);fcirc(60,-70,30,'#fcc419',null);fcirc(0,0,90,'#ff6b6b',null);fcirc(0,0,70,'#fff',null);line(0,0,0,-48,1,'#2b3550',8);line(0,0,32,10,1,'#2b3550',8);line(-50,80,-70,105,1,'#c92a2a',10);line(50,80,70,105,1,'#c92a2a',10);
 if(ring){for(let i=0;i<3;i++){g.save();g.globalAlpha=.6;g.beginPath();g.arc(0,0,120+i*22,-2.4,-0.7);stroke('#fcc419',5);g.stroke();g.restore()}}})}
function bin(x,y,s,p,lid=0){popAt(p,x,y,()=>{g.scale(s,s);g.beginPath();g.moveTo(-80,-90);g.lineTo(80,-90);g.lineTo(64,110);g.lineTo(-64,110);g.closePath();g.fillStyle='#2f9e44';g.fill();for(let i=-1;i<=1;i++)line(i*40,-60,i*34,90,1,'#2b8a3e',6);
 g.save();g.translate(-90,-96);g.rotate(-lid*1.1);frect(0,-22,180,26,12,'#37b24d',null);frect(70,-40,40,20,8,'#37b24d',null);g.restore();txt('♻',0,40,60,'#d3f9d8',1,'center',700)})}
function paperBall(x,y,r,col='#fff'){g.beginPath();for(let j=0;j<=10;j++){const a=j*TAU/10,rr2=r*(j%2?.78:1);g.lineTo(x+Math.cos(a)*rr2,y+Math.sin(a)*rr2)}g.closePath();g.fillStyle=col;g.fill();line(x-r*.4,y-r*.2,x+r*.3,y+r*.3,1,'#ced4da',3)}
function wateringCan(x,y,s,rot,p){popAt(p,x,y,()=>{g.scale(s,s);g.rotate(rot);frect(-70,-50,140,110,20,'#4dabf7',null);g.beginPath();g.moveTo(60,-10);g.lineTo(170,-70);g.lineTo(180,-56);g.lineTo(70,20);g.closePath();g.fillStyle='#339af0';g.fill();fcirc(176,-64,16,'#1c7ed6',null);g.beginPath();g.arc(-20,-50,50,Math.PI,TAU);stroke('#1c7ed6',12);g.stroke()})}
function flower(x,y,h,p,t,col='#ff8787'){if(p<=0)return;const H=h*ease(clamp(p));line(x,y,x+Math.sin(t*2)*6,y-H,1,'#2f9e44',10);g.beginPath();g.ellipse(x-24,y-H*.45,26,12,-.5,0,TAU);g.fillStyle='#51cf66';g.fill();if(p>.6){const q=pop(clamp((p-.6)/.4));for(let i=0;i<6;i++){const a=i*TAU/6+t*.3;fcirc(x+Math.sin(t*2)*6+Math.cos(a)*30*q,y-H+Math.sin(a)*30*q,20*q,col,null)}fcirc(x+Math.sin(t*2)*6,y-H,18*q,'#ffd43b',null)}}
function heart(x,y,s,a,col='#ff6b6b'){if(a<=0)return;g.save();g.globalAlpha*=a;g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,30);g.bezierCurveTo(-60,-10,-30,-60,0,-30);g.bezierCurveTo(30,-60,60,-10,0,30);g.fillStyle=col;g.fill();g.restore()}
function paperNote(x,y,w,h,rot,p,fn){popAt(p,x,y,()=>{g.rotate(rot);frect(-w/2,-h/2,w,h,6,'#fff9db',null);fcirc(0,-h/2+18,12,'#fa5252',null);fn&&fn()})}
VIDS.aturan1={title:'Aku Patuh pada Aturan',sub:'Pendidikan Pancasila · Kelas 1',uli:'baca',music:'ceria',theme:'kertas',audio:'vid/aturan1/',unit:{c:'k1',s:'pancasila',t:'Aku patuh pada aturan'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Di rumah juga ada [aturan]. Apa saja, ya?',uli:'lambai',min:3.4,fx:[['pop','@4'],['hmm','@5']]},
  {say:'Aturan dibuat untuk [kebaikan bersama].',uli:'ide',min:3,fx:[['sparkle','@3']]}],
  draw(k,t){ktRoom('rumah',t);softShadow(400,1240,260,30,.2);ibu(360,900,.9,k(0,0,.5));kidFront(640,960,.8,k(0,0,.5,0.1));
   paperNote(800,470,300,240,.06,k(0,'@4',.5),()=>{txt('ATURAN',0,-40,40,'#e8590c',1,'center',700);txt('RUMAH',0,6,40,'#e8590c',1,'center',700);[0,1,2].forEach(i=>line(-100,50+i*30,100,50+i*30,1,'#adb5bd',4))});
   qmark(870,760,110,k(0,'@5',.4)*(1-k(1,0,.3)),t,'#e8590c');if(k(1,'@3',.1)>0)for(let i=0;i<5;i++){const a=(t*.4+i/5)%1;heart(300+i*110,560-a*200,.8,k(1,'@3',.5)*(1-a))}chip(540,330,'kebaikan bersama',C.o,k(1,'@3',.5),50)}},
 {label:'Bangun pagi',beats:[
  {say:'Bangun pagi, lalu [rapikan tempat tidur].',uli:'sorak',min:3.6,fx:[['tick',0,1],['whoosh','@3',1.2]]},
  {say:'Itu contoh [patuh pada aturan].',uli:'ide',min:2.8,fx:[['tada','@2']]}],
  draw(k,t){ktRoom('rumah',t);const up=k(0,'@1',.6),mk=k(0,'@3',1.4);alarm(260,420,.7,k(0,0,.4),t,up<1&&k(0,0,.1)>0);
   bedMake(560,1000,mk,1);const kx=lerp(560,850,easeIO(up)),ky=lerp(950,880,easeIO(up));if(up<.05){fcirc(390,920,44,SKIN,null);g.beginPath();g.arc(390,912,46,Math.PI*1.05,Math.PI*1.95);g.fillStyle='#212529';g.fill()}else{softShadow(kx,1230,120,22,.2);kidFront(kx,ky,.75,1,{hold:mk>0&&mk<1})}
   if(mk>=1)stars(560,940,200,k(0,'@3+1.4',.4),t);chip(560,330,'patuh pada aturan',C.g,k(1,'@2',.5),50)}},
 {label:'Buang sampah',beats:[
  {say:'Buang sampah ke [tempat sampah].',uli:'sorak',min:3.4,fx:[['whoosh','@1'],['pop','@3']]}],
  draw(k,t){ktRoom('luar',t);softShadow(300,1230,120,22,.2);kidFront(300,880,.8,1,{hold:0});bin(780,1100,1.1,1,k(0,'@0',.4)*(1-k(0,'@3+.3',.3)));
   const th=k(0,'@1',1),pos=tt=>{const u=easeIO(clamp(tt));return[lerp(380,780,u),lerp(840,980,u)-Math.sin(u*Math.PI)*320]};if(th<1)mblurAt(()=>pos(th),0,()=>paperBall(0,0,26));
   chip(780,780,'tempat sampah',C.g,k(0,'@3',.5),48);if(k(0,'@3+.4',.1)>0)check(780,600,60,k(0,'@3+.4',.4),'#2f9e44')}},
 {label:'Tidur tepat waktu',beats:[
  {say:'Tidur [tidak terlalu malam], supaya badan segar.',uli:'baca',min:3.8,fx:[['pop','@1'],['sparkle','@6']]}],
  draw(k,t){ktRoom('malam',t);g.save();rr(g,60,190,960,1110,40);g.clip();frect(640,250,300,240,14,'#1b2a6b',null);fcirc(830,330,50,'#fff3bf',null);fcirc(852,314,44,'#1b2a6b',null);for(let i=0;i<8;i++)fcirc(660+h2(i,2)*260,270+h2(i,4)*200,4,'#fff',null);g.restore();
   bed(540,1020,k(0,0,.5),t);popAt(k(0,'@1',.5),260,420,()=>{fcirc(0,0,100,'#fff',null);vclock(0,0,90,1,240,0)});chip(260,580,'jam 8 malam',C.b,k(0,'@1',.5),40);chip(540,330,'badan segar',C.g,k(0,'@6',.5),48)}},
 {label:'Peduli',beats:[
  {say:'Halaman kotor? Ayo [disapu bersama]!',uli:'sorak',min:3.6,fx:[['whoosh','@3',1.4]]},
  {say:'Membantu ibu menyiram tanaman, tanda kita [peduli].',uli:'baca',min:4,fx:[['drip','@2',1.2],['pop','@6']]}],
  draw(k,t){ktRoom('luar',t);const sw=k(0,'@3',1.6),b2=k(1,0,.6);
   if(b2<1){g.save();g.globalAlpha=1-b2;for(let i=0;i<10;i++){const u=clamp(sw*1.4-h2(i,3)*.4),pos=tt=>{const q=easeIO(clamp(tt*1.4-h2(i,3)*.4));return[lerp(260+h2(i,5)*500,1100,q),lerp(1150+h2(i,7)*80,1050-h2(i,9)*200,q)]};mblurAt(()=>pos(sw),0,()=>{g.rotate(t*2+i);g.beginPath();g.ellipse(0,0,24,12,0,0,TAU);g.fillStyle=['#e67700','#f08c00','#a9713e'][i%3];g.fill()});void u}
    softShadow(380,1240,110,20,.2);kidFront(380,900,.75,1,{hold:1});broom(470+Math.sin(t*8)*30*(sw>0&&sw<1?1:0),1000,.9,-.5+Math.sin(t*8)*.15*(sw>0&&sw<1?1:0),1);ibu(760,880,.8,1);broom(850,990,.9,.4,1);g.restore()}
   if(b2>0){g.save();g.globalAlpha=b2;const w=k(1,'@2',1.4);ibu(330,880,.8,1);softShadow(600,1240,110,20,.2);kidFront(600,920,.72,1,{hold:1});wateringCan(700,760,.8,w>0&&w<1?.45:0,1);
     if(w>0&&w<1)for(let i=0;i<8;i++){const a=(t*1.5+i/8)%1;fcirc(850+a*30+h2(i,1)*20,720+a*320,8,'#74c0fc',null)}flower(900,1120,240,k(1,'@2+.4',1.6),t);flower(780,1130,170,k(1,'@2+.8',1.4),t,'#ffd43b');g.restore();chip(540,330,'peduli',C.p,k(1,'@6',.5),52)}
   chip(540,330,'disapu bersama',C.o,k(0,'@3',.5)*(1-b2),50)}},
 {label:'Rukun dan tertib',beats:[
  {say:'Kalau semua patuh aturan, keluarga jadi [rukun dan tertib].',uli:'sorak',min:4.2,fx:[['tada','@6']]}],
  draw(k,t){ktRoom('rumah',t);softShadow(540,1240,360,30,.22);ibu(380,880,.9,k(0,0,.5),{arm:.6});kidFront(640,940,.8,k(0,0,.5,.1),{hold:0});
   for(let i=0;i<7;i++){const a=(t*.35+i/7)%1;heart(250+i*95,560-a*240,.7+h2(i,2)*.4,k(0,'@6',.6)*(1-a),['#ff6b6b','#f783ac','#ffa8a8'][i%3])}chip(540,330,'rukun dan tertib',C.g,k(0,'@6',.5),52)}},
 {label:'Ringkasan',beats:[
  {say:'Bangun pagi, rapikan tempat tidur, buang sampah pada tempatnya.',uli:'baca',min:4.4,fx:[['pop','@0'],['pop','@5']]},
  {say:'Tidur tidak terlalu malam, dan bantu orang tua.',uli:'sorak',min:3.6,fx:[['pop','@0'],['pop','@5']]}],
  draw(k,t){ktRoom('rumah',t);txt('Ingat!',540,330,92,'#e8590c',k(0,0,.5),'center',700);
   const N=[[330,560,-.05,k(0,'@0',.5),'Bangun pagi,','rapikan kasur'],[750,580,.04,k(0,'@5',.5),'Buang sampah','ke tempatnya'],[330,930,.04,k(1,'@0',.5),'Tidur tidak','terlalu malam'],[750,950,-.04,k(1,'@5',.5),'Bantu','orang tua']];
   N.forEach(([x,y,r,p,a,b])=>paperNote(x,y,360,250,r,p,()=>{txt(a,0,0,42,'#2b3550',1,'center',700);txt(b,0,56,42,'#2b3550',1,'center',700);check(-130,-60,26,1,'#2f9e44')}))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Aturan di rumah dibuat untuk [apa]?',uli:'ide',min:3.6,fx:[['pop',0],['pop','@1'],['hmm','@5']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){ktRoom('rumah',t);const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,100,'#e8590c',1,'center',700);g.restore()}
   paperNote(540,720,420,320,-.03,k(0,'@1',.5),()=>{txt('ATURAN',0,-50,56,'#e8590c',1,'center',700);txt('RUMAH',0,10,56,'#e8590c',1,'center',700);txt('untuk … ?',0,90,46,'#2b3550',1,'center',700)});
   qmark(850,600,120,k(0,'@5',.4),t,'#e8590c');txt('Jawab di soal berikutnya!',540,1180,56,'#2b3550',k(1,.6,1),'center',700);stars(540,330,250,k(1,.2,.5),t)}}]};
VIDS.aturan1.note=(si,k)=>null;

/* ---------- kamera di dalam adegan (dipelajari dari video referensi lab): dolly maju/mundur mengikuti benda, push-in ke detail, tarik mundur untuk menyingkap ---------- */
function camMix(steps){/* steps: [pose0, [p,pose1], [p,pose2] ...]; pose {x,y,z} = titik dunia di tengah layar & zoom */let P={...steps[0]};for(let i=1;i<steps.length;i++){const[p,Q2]=steps[i],e=easeIO(clamp(p));P={x:lerp(P.x,Q2.x,e),y:lerp(P.y,Q2.y,e),z:lerp(P.z,Q2.z,e)}}return P}
function camOn(P){g.save();g.translate(540,800);g.scale(P.z,P.z);g.translate(-P.x,-P.y)}
function camOff(){g.restore()}
function camPt(P,x,y){return[540+(x-P.x)*P.z,800+(y-P.y)*P.z]}
function dof(px,fn){/* ruang tajam dangkal: benda di luar fokus dikaburkan */if(px<.5){fn();return}g.save();try{g.filter=`blur(${(px*(S.k||1)).toFixed(1)}px)`}catch(e){}fn();g.restore()}
/* ---------- gaya ke-8: LAB NEON (theme:'lab') — lab gelap sinematik: bokeh, ruang tajam dangkal, garis neon bercahaya (bloom), label garis penunjuk tipis, teks satu kata ---------- */
const LABC={'#8fe3ff':'#1c7ed6','#ffb366':'#e8590c','#fff1d6':'#2b3550','#e9f2ff':'#2b3550','#ffd43b':'#e67700','#bfe3ff':'#1971c2','#ffc9a8':'#d9480f','#9fe8ff':'#1c7ed6','#ff9f43':'#e8590c','#4dc4ff':'#1c7ed6'};const LC=c=>LABC[c]||c;
function labBokeh(t,n,seed,a=1,big=1){return;g.save();for(let i=0;i<n;i++){const x=(hash(i*3+seed)*1300-110+Math.sin(t*.15+i)*30),y=180+hash(i*7+seed)*1200+Math.cos(t*.12+i)*20,r=(40+hash(i*11+seed)*110)*big,c=hash(i*5+seed)>.5?'255,180,80':'120,190,255',al=(.025+hash(i*13+seed)*.04)*a;
 const rg=g.createRadialGradient(x,y,r*.55,x,y,r);rg.addColorStop(0,`rgba(${c},${al})`);rg.addColorStop(.85,`rgba(${c},${al*1.25})`);rg.addColorStop(1,`rgba(${c},0)`);g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}g.restore()}
function labTable(y,a=1){g.save();g.globalAlpha*=a;const gr=g.createLinearGradient(0,y,0,y+400);gr.addColorStop(0,'#cfd8e3');gr.addColorStop(1,'#b9c4d2');g.fillStyle=gr;g.fillRect(0,y,1080,420);g.fillStyle='#e9eef5';g.fillRect(0,y,1080,8);g.restore()}
function neon(pts,p,col,w=8){if(p<=0)return;poly(pts,p,LC(col),w*1.1)}
function orb(x,y,r,col,glow=1,sign){g.save();g.globalAlpha*=clamp(glow);softShadow(x,y+r*1.1,r*.9,r*.22,.2);
 const b=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);b.addColorStop(0,shadeHex(rgbHex(col),1.35));b.addColorStop(.5,col);b.addColorStop(1,shadeHex(rgbHex(col),.75));g.fillStyle=b;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.strokeStyle=shadeHex(rgbHex(col),.6);g.lineWidth=Math.max(2,r*.06);g.stroke();
 if(sign){g.font=`800 ${r*1.1}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='rgba(255,255,255,.95)';g.fillText(sign,x,y+r*.05)}g.restore()}
const rgbHex=c=>{if(c[0]==='#')return c;const m=c.match(/\d+/g);return'#'+m.slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join('')};
function labLabel(x,y,tx,ty,s,p,col='#2b3550'){col=LC(col);if(p<=0)return;const q=ease(clamp(p));g.save();g.globalAlpha*=clamp(p*2);g.strokeStyle='rgba(43,53,80,.6)';g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);g.lineTo(lerp(x,tx,q),lerp(y,ty,q));g.stroke();fcirc(x,y,5,'#2b3550',null);
 g.font=`700 38px ${FONT}`;g.textAlign=tx<x?'right':'left';g.textBaseline='bottom';g.fillStyle=col;const n=Math.ceil(s.length*clamp(p*1.6));g.fillText(s.slice(0,n),tx+(tx<x?-8:8),ty-4);g.restore()}
function forceArrow(x,y,dx,dy,p,col='#ffd43b'){if(p<=0)return;const L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,e=ease(clamp(p)),ex=x+dx*e,ey=y+dy*e;neon([[x,y],[ex,ey]],1,col,6);neon([[ex,ey],[ex-ux*26-uy*16,ey-uy*26+ux*16]],1,col,6);neon([[ex,ey],[ex-ux*26+uy*16,ey-uy*26-ux*16]],1,col,6)}
function spark(x1,y1,x2,y2,t,a=1,col='#9fe8ff'){if(a<=0)return;const n=9,P=[];for(let i=0;i<=n;i++){const u=i/n,j=(i&&i<n)?(hash(i+Math.floor(t*24)*7)-.5)*60:0;P.push([lerp(x1,x2,u)+j,lerp(y1,y2,u)+j*.4])}g.save();g.globalAlpha*=a;neon(P,1,col,5);g.restore()}
function glowNum(s,x,y,size,p,col='#2b3550'){col=LC(col);if(p<=0)return;g.save();g.globalAlpha*=clamp(p*1.5);g.font=`700 ${size}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);g.restore()}
function labCyl(x,y,w,h,p,t){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);const glass=g.createLinearGradient(x-w/2,0,x+w/2,0);glass.addColorStop(0,'rgba(116,192,252,.28)');glass.addColorStop(.2,'rgba(116,192,252,.08)');glass.addColorStop(.8,'rgba(116,192,252,.08)');glass.addColorStop(1,'rgba(116,192,252,.3)');g.fillStyle=glass;g.fillRect(x-w/2,y-h,w,h);
 [y-h,y].forEach((yy,i)=>{g.beginPath();g.ellipse(x,yy,w/2,w*.12,0,0,TAU);g.strokeStyle=i?'#1c7ed6':'#4dabf7';g.lineWidth=6;g.stroke()});
 [x-w/2+10,x+w/2-10].forEach(xx=>line(xx,y-h+12,xx,y-12,1,'rgba(28,126,214,.45)',4));g.restore()}
function hand2(x,y,s,a=1){/* jari menunjuk (tanpa wajah, bagian tubuh) */g.save();g.globalAlpha*=a;g.translate(x,y);g.scale(s,s);frect(-260,-46,240,92,44,'#5b3b29',null);frect(-60,-24,150,46,23,'#6e4a33',null);frect(-230,-92,170,62,30,'#4e3223',null);g.save();g.globalAlpha*=.55;line(-40,-22,80,-22,1,'#ffcf9a',4);line(-250,-44,-60,-44,1,'#ffcf9a',3);g.restore();g.restore()}
VIDS.statis12={title:'Listrik Statis',sub:'Fisika · Kelas 12',uli:'eksperimen',music:'sains',theme:'lab',audio:'vid/statis12/',unit:{c:'k12',s:'fisika',t:'Listrik statis'},scenes:[
 {label:'Kesetrum kecil',nocam:1,tr:'zoom',tf:[540,800],beats:[
  {say:'Pernah kesetrum kecil saat menyentuh [gagang pintu]?',uli:'lambai',min:3.4,fx:[['whoosh','@2'],['click','@4']]},
  {say:'Itu ulah [listrik statis]: muatan yang diam dan menumpuk.',uli:'ide',min:4,fx:[['sparkle','@1']]}],
  draw(k,t){labBokeh(t,5,1,.7,1);const P=camMix([{x:560,y:800,z:.95},[k(0,'@1',3.2),{x:640,y:780,z:1.1}],[k(1,'@3',3),{x:680,y:770,z:1.18}]]);camOn(P);const ap=easeIO(k(0,'@2',1.2)),fx=lerp(180,560,ap);g.save();const gr=g.createLinearGradient(600,0,1080,0);gr.addColorStop(0,'#a9744f');gr.addColorStop(1,'#8a5a3a');g.fillStyle=gr;g.fillRect(640,180,440,1140);g.restore();
   g.save();const kb=g.createRadialGradient(700,720,10,740,760,130);kb.addColorStop(0,'#fff2cc');kb.addColorStop(.3,'#e0a84a');kb.addColorStop(1,'#6b4a1a');g.fillStyle=kb;g.beginPath();g.arc(760,760,120,0,TAU);g.fill();g.restore();frect(740,620,40,40,8,'#8a6326',null);
   hand2(fx,770,1.2);const sp=k(0,'@4',.5);if(sp>0&&sp<1)spark(fx+100,770,650,760,t,1-sp*.6);if(sp>0&&sp<1){g.save();g.globalAlpha=0;const fl=g.createRadialGradient(650,765,0,650,765,260);fl.addColorStop(0,'rgba(170,230,255,.9)');fl.addColorStop(1,'rgba(170,230,255,0)');g.fillStyle=fl;g.fillRect(380,500,540,540);g.restore()}
const ch=k(1,'@4',1);if(ch>0)for(let i=0;i<14;i++){const a=i*TAU/14+t*.6,r=150+Math.sin(t*2+i)*14;orb(760+Math.cos(a)*r*ch,760+Math.sin(a)*r*ch,12,'rgb(120,200,255)',.8,'−')}
   camOff();{const[kx,ky]=camPt(P,760,640);labLabel(kx,ky,Math.max(330,kx-200),Math.max(330,ky-230),'gagang logam',k(0,'@2',.6))}glowNum('listrik statis',540,1180,70,k(1,'@1',.5),'#8fe3ff')}},
 {label:'Dua jenis muatan',nocam:1,beats:[
  {say:'Ada dua jenis muatan: [positif] dan [negatif].',uli:'baca',min:3.4,fx:[['pop','@4'],['pop','@6']]},
  {say:'Muatan sejenis [tolak-menolak]. Yang berbeda [tarik-menarik].',uli:'ide',min:4.6,fx:[['whoosh','@2'],['whoosh','@4+.4']]}],
  draw(k,t){labBokeh(t,5,7,.7,1);const P=camMix([{x:540,y:780,z:1.08},[k(0,'@4',3),{x:540,y:780,z:1}]]);camOn(P);labTable(1080,.9);const b1=k(1,'@2',1),b2=k(1,'@4+.3',1.2),sw=k(1,'@4',.4);
   if(sw<1){g.save();g.globalAlpha=1-sw;const d=lerp(120,260,easeIO(b1));orb(540-d,600,70,'rgb(255,120,80)',1,'+');orb(540+d,600,70,'rgb(255,120,80)',1,'+');
    if(b1>0){forceArrow(540-d-80,600,-160,0,b1,'#ffb366');forceArrow(540+d+80,600,160,0,b1,'#ffb366')}labLabel(540-d,520,300,380,'positif',k(0,'@4',.6),'#ffc9a8');g.restore()}
   orb(330,960,60,'rgb(255,120,80)',k(0,'@4',.5),'+');orb(750,960,60,'rgb(90,170,255)',k(0,'@6',.5),'−');labLabel(750,890,900,800,'negatif',k(0,'@6',.6),'#bfe3ff');
   if(sw>0){g.save();g.globalAlpha=sw;const d=lerp(260,90,easeIO(b2));orb(540-d,720,70,'rgb(255,120,80)',1,'+');orb(540+d,720,70,'rgb(90,170,255)',1,'−');if(b2>0&&b2<1){forceArrow(540-d-150,720,110,0,1,'#8fe3ff');forceArrow(540+d+150,720,-110,0,1,'#8fe3ff')}g.restore()}
   camOff();glowNum(sw<1?'sejenis: tolak':'beda: tarik',540,1230,64,k(1,'@2',.5),sw<1?'#ffb366':'#8fe3ff');}},
 {label:'Hukum Coulomb',nocam:1,beats:[
  {say:'Besar gayanya dihitung dengan [hukum Coulomb].',uli:'tulis',min:3.4,fx:[['pop','@3']]},
  {say:'Gaya sebanding hasil kali muatan, dan berbanding terbalik dengan [kuadrat jarak].',uli:'ide',min:5,fx:[['pop','@2'],['ding','@9']]}],
  draw(k,t){labBokeh(t,5,13,.7,1);const P=camMix([{x:540,y:760,z:1.04},[k(0,'@3',3),{x:540,y:730,z:1}]]);camOn(P);labTable(1080,.9);orb(330,850,60,'rgb(255,120,80)',1,'q₁');orb(750,850,60,'rgb(255,120,80)',1,'q₂');
   const rl=k(1,'@9',.6);if(rl>0){neon([[330,960],[750,960]],rl,'#8fe3ff',4);glowNum('r',540,1010,56,rl,'#8fe3ff')}
   glowNum('F = k · q₁ · q₂ / r²',540,520,86,k(0,'@3',.6),'#fff1d6');const h1=k(1,'@2',.4),h2v=k(1,'@9',.4);
   if(h1>0){g.save();g.globalAlpha=h1*.85;g.strokeStyle='#ffb366';g.lineWidth=4;rr(g,505,450,300,140,20);g.stroke();g.restore()}if(h2v>0){g.save();g.globalAlpha=h2v*.85;g.strokeStyle='#8fe3ff';g.lineWidth=4;rr(g,800,450,140,140,20);g.stroke();g.restore()}
   labLabel(650,450,760,330,'hasil kali muatan',h1,'#ffc9a8');labLabel(870,590,930,700,'kuadrat jarak',h2v,'#bfe3ff');camOff();}},
 {label:'Jarak dua kali',nocam:1,beats:[
  {say:'Kalau jaraknya dijadikan [dua kali]...',uli:'hitung',min:3,fx:[['slide','@3',1.2]]},
  {say:'gayanya jadi [seperempat]. Karena dua kuadrat sama dengan empat.',uli:'hitung',min:4.4,fx:[['tada','@2'],['pop','@5']]}],
  draw(k,t){labBokeh(t,5,21,.7,1);const P=camMix([{x:540,y:780,z:1.06},[k(0,'@3',1.4),{x:540,y:780,z:.96}]]);camOn(P);labTable(1080,.9);const m=easeIO(k(0,'@3',1.4)),d=lerp(150,300,m),fA=lerp(220,55,m);
   orb(540-d,800,56,'rgb(255,120,80)',1,'+');orb(540+d,800,56,'rgb(255,120,80)',1,'+');forceArrow(540-d-70,800,-fA,0,1,'#ffb366');forceArrow(540+d+70,800,fA,0,1,'#ffb366');
   neon([[540-d,920],[540+d,920]],1,'#8fe3ff',4);glowNum(m<.5?'r':'2r',540,975,56,1,'#8fe3ff');labLabel(540+d+70+fA,800,980,640,'gaya',1);
   glowNum('F → ¼ F',540,470,110,k(1,'@2',.6),'#fff1d6');glowNum('2² = 4',540,600,70,k(1,'@5',.6),'#8fe3ff');camOff();}},
 {label:'Kapasitor',nocam:1,beats:[
  {say:'Muatan juga bisa disimpan di [kapasitor].',uli:'eksperimen',min:3.2,fx:[['pop','@5']]},
  {say:'Dua pelat logam dipisah penyekat, menyimpan [energi listrik].',uli:'baca',min:4.2,fx:[['sparkle','@6']]}],
  draw(k,t){labBokeh(t,5,33,.7,1);const P=camMix([{x:540,y:780,z:1.1},[k(0,0,3.2),{x:540,y:800,z:1}]]);camOn(P);labTable(1120,.9);labCyl(540,1100,560,640,k(0,0,.6),t);const ch=k(0,'@5',2.4);
   frect(310,600,440,22,6,'#adb5bd','#495057',3);frect(310,960,440,22,6,'#adb5bd','#495057',3);
   const n=Math.floor(clamp(ch)*12);for(let i=0;i<12;i++){if(i>=n)break;orb(340+i*35,575,14,'rgb(255,120,80)',.7,'+');orb(340+i*35,1005,14,'rgb(90,170,255)',.7,'−')}
   if(ch>.3)for(let i=0;i<7;i++){const x=350+i*60,ph=(t*.8+i*.13)%1;g.save();g.globalAlpha=.5*clamp((ch-.3)*2);neon([[x,630],[x,950]],1,'#8fe3ff',2);g.restore();orb(x,lerp(640,940,ph),6,'rgb(190,235,255)',.6)}
   labLabel(750,610,900,460,'pelat logam',k(1,'@1',.6));labLabel(540,790,880,820,'penyekat',k(1,'@3',.6));camOff();glowNum('energi listrik',540,1240,62,k(1,'@6',.6),'#8fe3ff');}},
 {label:'Ringkasan',beats:[
  {say:'Sejenis tolak-menolak, berbeda tarik-menarik.',uli:'baca',min:3.4,fx:[['pop','@0'],['pop','@2']]},
  {say:'Gaya Coulomb berbanding terbalik dengan kuadrat jarak. Kapasitor menyimpan muatan.',uli:'sorak',min:5,fx:[['pop','@0'],['pop','@8']]}],
  draw(k,t){labBokeh(t,5,71,.7,1);const L=[['sejenis → tolak-menolak','#ffb366',k(0,'@0',.6)],['beda → tarik-menarik','#8fe3ff',k(0,'@2',.6)],['F ∝ 1 / r²','#fff1d6',k(1,'@0',.6)],['kapasitor → simpan muatan','#ffd43b',k(1,'@8',.6)]];
   L.forEach(([s,c,p],i)=>{const y=470+i*200;neon([[150,y+50],[930,y+50]],p,c,3);glowNum(s,540,y,60,p,c)})}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Jika jarak dua muatan dijadikan dua kali, gayanya menjadi [berapa]?',uli:'ide',min:4.6,fx:[['pop',0],['hmm','@10']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){labBokeh(t,5,91,.7,1);glowNum('TANTANGAN',540,380,110,k(0,0,.5),'#ffd43b');orb(330,800,56,'rgb(255,120,80)',k(0,'@4',.5),'+');orb(750,800,56,'rgb(255,120,80)',k(0,'@4',.5),'+');neon([[330,910],[750,910]],k(0,'@6',.6),'#8fe3ff',4);glowNum('2r',540,970,56,k(0,'@6',.5),'#8fe3ff');
   glowNum('F = ?',540,620,100,k(0,'@10',.5),'#fff1d6');glowNum('Jawab di soal berikutnya!',540,1220,52,k(1,.6,1),'#e9f2ff')}}]};
VIDS.statis12.note=(si,k)=>si>=3&&si<5?{a:1,lines:['F = k·q₁·q₂ / r²']}:null;
/* ===== IPS Kelas 7: Lokasi dan konektivitas (isometrik terang + peta datar) ===== */
function isoTree(x,y,s=1){isoExtrude(circPts(x,y,.12*s,8),0,.5*s,'#8d5a2b',1,{sideEdge:0,lw:2});isoCone(circPts(x,y,.45*s,10),.45*s,[x,y,1.5*s],'#40c057',1,{sideEdge:0,lw:2})}
function isoHouse(x,y,col='#ffd8a8',roof='#e8590c',s=1){isoBox(x,y,0,1*s,1*s,.8*s,col,1,{lw:2});isoCone([[x,y],[x+s,y],[x+s,y+s],[x,y+s]],.8*s,[x+s/2,y+s/2,1.4*s],roof,1,{lw:2})}
function isoTower(x,y,w,d,h,col){isoBox(x,y,0,w,d,h,col,1,{lw:2});g.save();g.globalAlpha=.55;for(let z=.5;z<h-.2;z+=.6)for(let i=.2;i<w;i+=.45){const A=isoP(x+i,y+d,z),B=isoP(x+i+.25,y+d,z),C2=isoP(x+i+.25,y+d,z+.3),D=isoP(x+i,y+d,z+.3);g.beginPath();g.moveTo(...A);g.lineTo(...B);g.lineTo(...C2);g.lineTo(...D);g.closePath();g.fillStyle='#e7f5ff';g.fill()}
 for(let z=.5;z<h-.2;z+=.6)for(let j=.2;j<d;j+=.45){const A=isoP(x+w,y+j,z),B=isoP(x+w,y+j+.25,z),C2=isoP(x+w,y+j+.25,z+.3),D=isoP(x+w,y+j,z+.3);g.beginPath();g.moveTo(...A);g.lineTo(...B);g.lineTo(...C2);g.lineTo(...D);g.closePath();g.fillStyle='#d0ebff';g.fill()}g.restore()}
function isoFlat(x,y,w,d,col,a=1){isoFace([[x,y,0],[x+w,y,0],[x+w,y+d,0],[x,y+d,0]],col,a,{n:[0,0,1],edge:0})}
function isoTruck(x,y,col,cargo){isoBox(x,y,0,1.4,.7,.6,col,1,{lw:2});isoBox(x+1.4,y,0,.5,.7,.45,'#495057',1,{lw:2});if(cargo){isoBox(x+.1,y+.1,.6,1.2,.5,.3,cargo,1,{lw:2})}}
function isoPin(x,y,z,p,col='#e03131'){if(p<=0)return;const[X,Y]=isoP(x,y,0),dz=(1-ease(clamp(p)))*300;softShadow(X,Y,22,8,.3*clamp(p));mblur(0,p<1?(1-ease(clamp(p)))*40:0,()=>{g.save();g.translate(X,Y-dz-z);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-34,-50,-34,-96,0,-96);g.bezierCurveTo(34,-96,34,-50,0,0);g.fillStyle=col;g.fill();stroke('#2b3550',4);g.stroke();fcirc(0,-66,13,'#fff',null);g.restore()})}
function globeLines(cx,cy,R,p1,p2,t,hiLat,hiLon){/* bumi dengan garis lintang (mendatar) dan bujur (utara–selatan) */softShadow(cx,cy+R+30,R*.8,26,.18);const gr=g.createRadialGradient(cx-R*.3,cy-R*.35,R*.1,cx,cy,R);gr.addColorStop(0,'#a5d8ff');gr.addColorStop(1,'#4dabf7');fcirc(cx,cy,R,gr,'#2b3550',5);
 g.save();g.beginPath();g.arc(cx,cy,R,0,TAU);g.clip();[[-.25,-.35,.32,.22],[.2,.05,.25,.35],[-.3,.35,.2,.15]].forEach(([a,b,w,h])=>{g.beginPath();g.ellipse(cx+a*R,cy+b*R,w*R,h*R,.4,0,TAU);g.fillStyle='#69db7c';g.fill()});
 if(p1>0){for(let i=-3;i<=3;i++){const la=i*Math.PI/8,yy=cy-Math.sin(la)*R,rx=Math.cos(la)*R;g.save();g.globalAlpha=clamp(p1*2-Math.abs(i)*.15);g.beginPath();g.ellipse(cx,yy,rx,rx*.12,0,0,TAU);stroke(i===0?'#e8590c':(hiLat&&i===hiLat?'#e03131':'#ffffff'),i===0?7:4);g.stroke();g.restore()}}
 if(p2>0){for(let i=0;i<6;i++){const ph=(i/6*Math.PI+t*.15)%Math.PI,rx=Math.abs(Math.cos(ph))*R;g.save();g.globalAlpha=clamp(p2*2-i*.15);g.beginPath();g.ellipse(cx,cy,rx,R,0,0,TAU);stroke(hiLon&&i===0?'#e03131':'#ffffff',4);g.stroke();g.restore()}}
 g.restore();fcirc(cx,cy,R,null,'#2b3550',5)}
/* Peta Indonesia dan negara tetangga dari Natural Earth (domain publik), disederhanakan */
const IDNR=[[[117.57,4.16],[117.37,4.17],[117.4,4.1],[117.68,3.93],[117.52,3.93],[117.72,3.86],[117.78,3.78],[117.7,3.78],[117.83,3.7],[117.63,3.63],[117.47,3.79],[117.51,3.61],[117.09,3.65],[117.03,3.59],[117.2,3.62],[117.24,3.49],[117.45,3.44],[117.36,3.24],[117.27,3.23],[117.62,3.09],[117.56,2.98],[117.68,2.96],[117.54,2.92],[117.74,2.9],[117.62,2.83],[117.78,2.76],[117.82,2.62],[118.08,2.34],[118.06,2.22],[117.91,2.09],[117.83,2.11],[117.9,2.05],[117.74,2.05],[117.87,1.99],[117.92,1.82],[118.42,1.49],[118.46,1.4],[118.61,1.35],[119.01,0.98],[118.8,0.8],[118.39,0.8],[118.1,0.91],[117.89,1.11],[118.03,0.8],[117.9,0.84],[117.74,0.74],[117.47,0.11],[117.53,-0.04],[117.43,-0.24],[117.5,-0.33],[117.44,-0.52],[117.63,-0.42],[117.55,-0.69],[117.48,-0.7],[117.62,-0.78],[117.34,-0.9],[117.28,-0.81],[116.96,-1.24],[116.82,-1.26],[116.74,-1.02],[116.76,-1.37],[116.57,-1.45],[116.54,-1.62],[116.22,-1.79],[116.42,-1.77],[116.47,-1.91],[116.46,-2.04],[116.28,-2.17],[116.6,-2.22],[116.52,-2.55],[116.3,-2.53],[116.3,-2.61],[116.39,-2.57],[116.29,-2.99],[116.23,-3.0],[116.13,-2.83],[116.11,-3.01],[116.27,-3.12],[116.17,-3.16],[116.18,-3.26],[116.11,-3.25],[115.97,-3.61],[114.66,-4.18],[114.61,-4.13],[114.61,-3.68],[114.52,-3.52],[114.55,-3.35],[114.48,-3.5],[114.26,-3.4],[114.36,-3.21],[114.19,-3.38],[114.11,-3.35],[114.12,-3.19],[114.04,-3.36],[113.63,-3.46],[113.61,-3.17],[113.37,-3.25],[113.3,-3.16],[113.35,-3.27],[113.04,-2.92],[112.94,-3.11],[113.02,-3.16],[112.64,-3.42],[112.2,-3.33],[111.91,-3.57],[111.81,-3.53],[111.83,-3.06],[111.75,-2.74],[111.7,-2.94],[111.55,-3.02],[111.33,-2.93],[110.94,-3.09],[110.75,-3.03],[110.95,-2.88],[110.66,-3.08],[110.55,-2.87],[110.26,-3.0],[110.16,-2.62],[110.28,-2.52],[110.16,-2.44],[110.08,-1.92],[109.9,-1.83],[110.03,-1.65],[110.06,-1.35],[109.93,-1.22],[109.94,-1.11],[109.77,-1.02],[109.76,-0.87],[109.68,-0.98],[109.53,-0.86],[109.39,-0.91],[109.27,-0.85],[109.26,-0.67],[109.51,-0.73],[109.36,-0.65],[109.4,-0.6],[109.16,-0.55],[109.05,-0.25],[109.22,-0.24],[109.15,0.02],[109.3,0.01],[108.92,0.34],[108.86,0.83],[108.98,0.96],[108.92,1.16],[109.14,1.25],[109.27,1.4],[109.14,1.26],[108.99,1.25],[109.07,1.53],[109.35,1.81],[109.29,1.78],[109.34,1.94],[109.64,2.08],[109.53,1.89],[109.64,1.78],[109.68,1.57],[110.17,1.17],[110.26,1.0],[110.56,0.85],[111.2,1.07],[111.5,0.96],[111.62,1.03],[111.82,1.01],[111.91,1.11],[112.09,1.14],[112.16,1.43],[112.47,1.57],[112.97,1.57],[113.02,1.52],[112.96,1.42],[113.53,1.31],[113.63,1.23],[113.91,1.44],[114.17,1.42],[114.37,1.51],[114.54,1.43],[114.67,1.83],[114.83,1.9],[114.78,2.25],[115.21,2.51],[115.06,2.61],[115.07,2.83],[115.24,3.04],[115.31,2.99],[115.47,3.03],[115.52,3.36],[115.6,3.43],[115.54,3.92],[115.84,4.39],[116.02,4.27],[116.12,4.38],[116.31,4.38],[116.41,4.29],[116.52,4.4],[116.58,4.33],[117.22,4.35]],[[100.95,1.83],[100.8,2.21],[100.89,2.3],[101.05,2.29],[101.32,2.03],[101.43,1.71],[101.75,1.66],[102.12,1.39],[102.21,1.02],[102.43,0.8],[102.95,0.68],[103.07,0.44],[102.58,0.18],[102.43,0.25],[102.55,0.17],[102.89,0.26],[103.36,0.54],[103.74,0.28],[103.8,-0.01],[103.57,-0.02],[103.59,-0.1],[103.27,-0.26],[103.49,-0.21],[103.34,-0.37],[103.6,-0.44],[103.42,-0.52],[103.37,-0.45],[103.42,-0.58],[103.34,-0.7],[103.83,-1.07],[103.96,-0.98],[104.21,-1.07],[104.38,-1.03],[104.54,-1.76],[104.5,-1.94],[104.56,-1.86],[104.64,-1.92],[104.59,-2.02],[104.81,-2.01],[104.88,-2.13],[104.74,-2.34],[104.6,-2.4],[104.71,-2.37],[104.71,-2.56],[104.53,-2.77],[104.73,-2.59],[104.88,-2.28],[104.93,-2.38],[104.98,-2.33],[105.62,-2.4],[105.63,-2.62],[105.78,-2.69],[105.81,-2.9],[106.03,-2.98],[106.07,-3.26],[105.9,-3.41],[105.82,-3.67],[105.95,-3.87],[105.81,-4.24],[105.91,-4.47],[105.91,-4.94],[105.83,-5.65],[105.73,-5.9],[105.28,-5.45],[105.18,-5.58],[105.22,-5.7],[105.16,-5.73],[105.22,-5.76],[105.16,-5.79],[104.68,-5.51],[104.55,-5.51],[104.72,-5.92],[104.56,-5.93],[103.9,-5.22],[103.89,-5.1],[103.72,-4.96],[103.41,-4.87],[102.31,-3.99],[102.24,-3.66],[101.61,-3.22],[101.33,-2.74],[100.92,-2.33],[100.83,-2.14],[100.86,-1.89],[100.66,-1.62],[100.56,-1.32],[100.41,-1.26],[100.42,-1.05],[100.3,-0.82],[99.82,-0.31],[99.75,-0.03],[99.34,0.24],[99.14,0.26],[99.04,0.78],[98.71,1.56],[98.82,1.63],[98.76,1.76],[98.69,1.74],[98.53,1.94],[97.96,2.27],[97.74,2.28],[97.66,2.39],[97.6,2.87],[97.4,2.94],[96.88,3.68],[96.48,3.78],[95.42,4.83],[95.2,5.29],[95.26,5.41],[95.2,5.55],[95.43,5.65],[95.76,5.58],[96.05,5.31],[96.36,5.23],[96.97,5.27],[97.23,5.15],[97.53,5.24],[97.91,4.89],[97.99,4.55],[98.28,4.42],[98.26,4.2],[98.18,4.11],[98.26,4.18],[98.3,4.08],[98.68,3.91],[98.8,3.73],[99.75,3.18],[99.98,2.95],[100.01,2.6],[99.97,2.7],[100.05,2.73],[100.13,2.53],[100.13,2.68],[100.21,2.71],[100.44,2.27],[100.81,2.04]],[[140.98,-2.6],[140.98,-6.33],[140.85,-6.62],[140.98,-6.9],[140.98,-9.11],[139.99,-8.19],[140.06,-7.95],[140.15,-7.89],[139.97,-8.1],[139.4,-8.2],[139.25,-8.15],[139.22,-7.98],[139.29,-7.97],[139.22,-7.95],[139.23,-8.07],[138.91,-8.29],[138.84,-8.14],[138.92,-8.08],[138.91,-7.92],[139.0,-7.86],[139.09,-7.56],[138.67,-7.2],[139.16,-7.24],[139.24,-7.15],[139.06,-7.21],[138.84,-7.15],[138.56,-6.92],[138.92,-6.84],[139.19,-6.97],[138.68,-6.71],[138.68,-6.65],[138.83,-6.71],[138.47,-6.4],[138.26,-5.91],[138.41,-5.84],[138.16,-5.77],[138.36,-5.68],[138.07,-5.73],[138.07,-5.41],[138.0,-5.48],[137.93,-5.33],[137.81,-5.36],[137.81,-5.25],[137.4,-5.1],[137.27,-5.01],[137.28,-4.94],[137.22,-5.01],[137.09,-4.96],[137.1,-4.89],[136.82,-4.93],[135.91,-4.5],[135.19,-4.45],[134.65,-4.12],[134.69,-3.95],[134.97,-3.94],[134.68,-3.91],[134.52,-4.03],[134.33,-3.87],[134.32,-4.02],[134.14,-3.9],[134.19,-3.84],[134.13,-3.74],[134.11,-3.82],[133.97,-3.85],[133.84,-3.59],[133.83,-3.72],[133.7,-3.67],[133.64,-3.48],[133.69,-3.22],[133.85,-3.09],[133.93,-3.11],[133.86,-2.92],[133.67,-3.12],[133.63,-3.42],[133.51,-3.38],[133.59,-3.55],[133.41,-3.72],[133.46,-3.86],[133.25,-4.07],[132.9,-4.08],[132.73,-3.68],[132.93,-3.55],[132.82,-3.44],[132.81,-3.28],[132.67,-3.33],[132.55,-3.11],[132.32,-2.95],[131.98,-2.93],[132.04,-2.8],[131.96,-2.79],[132.31,-2.68],[132.73,-2.81],[133.03,-2.48],[133.26,-2.42],[133.39,-2.53],[133.38,-2.68],[133.44,-2.5],[133.45,-2.64],[133.48,-2.52],[133.52,-2.59],[133.67,-2.56],[133.68,-2.72],[133.71,-2.51],[133.82,-2.63],[133.82,-2.48],[133.75,-2.44],[133.91,-2.48],[133.87,-2.41],[134.01,-2.39],[133.87,-2.34],[133.95,-2.2],[133.93,-2.27],[133.79,-2.26],[133.94,-2.11],[133.65,-2.24],[133.59,-2.18],[133.55,-2.25],[133.3,-2.2],[132.69,-2.31],[132.56,-2.19],[132.31,-2.27],[132.05,-2.08],[132.13,-2.0],[131.97,-1.96],[131.93,-1.81],[132.02,-1.68],[131.89,-1.65],[131.98,-1.54],[131.81,-1.61],[131.79,-1.5],[131.75,-1.57],[131.57,-1.48],[131.44,-1.5],[131.37,-1.39],[131.28,-1.37],[131.34,-1.45],[131.21,-1.52],[130.95,-1.41],[131.24,-1.12],[131.24,-0.82],[131.87,-0.69],[132.15,-0.44],[132.4,-0.35],[132.98,-0.45],[133.39,-0.72],[133.98,-0.72],[134.17,-0.86],[134.03,-0.96],[134.28,-1.35],[134.21,-1.57],[134.09,-1.67],[134.19,-2.38],[134.46,-2.86],[134.53,-2.83],[134.5,-2.52],[134.55,-2.46],[134.64,-2.51],[134.7,-2.96],[134.85,-2.9],[134.82,-3.12],[134.9,-3.26],[135.34,-3.39],[135.51,-3.35],[135.76,-3.06],[135.91,-2.99],[135.97,-2.77],[136.27,-2.56],[136.38,-2.23],[136.53,-2.19],[136.75,-2.25],[137.18,-2.11],[137.24,-2.06],[137.1,-1.89],[137.12,-1.8],[137.84,-1.47],[138.66,-1.79],[138.84,-1.95],[139.78,-2.36],[140.16,-2.32],[140.33,-2.46],[140.38,-2.4],[140.75,-2.5],[140.72,-2.63]],[[119.85,-0.87],[119.76,-0.47],[119.8,-0.12],[119.67,-0.1],[119.63,0.01],[119.83,-0.08],[119.89,0.07],[119.79,0.24],[119.87,0.29],[119.9,0.46],[120.03,0.52],[120.05,0.74],[120.23,0.81],[120.28,0.99],[120.34,0.98],[120.35,0.85],[120.57,0.78],[120.66,0.97],[120.79,1.04],[120.83,1.33],[121.08,1.33],[121.27,1.23],[121.45,1.3],[121.45,1.17],[121.55,1.07],[122.45,1.02],[122.85,0.82],[122.97,0.96],[123.18,0.92],[123.19,0.97],[123.93,0.83],[124.29,1.02],[124.37,1.18],[124.6,1.2],[124.55,1.36],[124.84,1.47],[124.83,1.57],[124.98,1.73],[125.18,1.68],[125.25,1.48],[125.11,1.39],[124.91,0.98],[124.66,0.81],[124.47,0.45],[124.32,0.4],[123.63,0.27],[123.25,0.32],[123.07,0.52],[121.8,0.43],[121.6,0.55],[121.1,0.41],[120.5,0.53],[120.16,0.23],[119.99,-0.21],[120.07,-0.61],[120.24,-0.89],[120.51,-0.99],[120.68,-1.39],[120.83,-1.34],[121.11,-1.41],[121.2,-1.2],[121.63,-0.8],[121.72,-0.93],[122.1,-0.93],[122.21,-0.76],[122.93,-0.76],[122.73,-0.65],[123.08,-0.56],[123.4,-0.64],[123.45,-0.76],[123.31,-1.05],[123.1,-0.84],[122.84,-0.9],[122.37,-1.49],[122.18,-1.61],[121.86,-1.67],[121.69,-1.91],[121.55,-1.93],[121.44,-1.81],[121.3,-1.82],[121.34,-1.99],[121.4,-1.91],[121.58,-2.16],[121.82,-2.29],[122.01,-2.69],[122.29,-2.89],[122.28,-3.04],[122.47,-3.15],[122.3,-3.31],[122.38,-3.44],[122.25,-3.38],[122.29,-3.47],[122.2,-3.57],[122.55,-3.88],[122.66,-3.9],[122.55,-3.97],[122.66,-4.01],[122.69,-4.14],[122.84,-4.13],[122.77,-4.05],[122.85,-4.06],[122.91,-4.22],[122.84,-4.44],[122.67,-4.31],[122.77,-4.48],[122.6,-4.4],[122.23,-4.47],[122.05,-4.63],[122.09,-4.84],[121.7,-4.84],[121.48,-4.62],[121.53,-4.24],[121.63,-4.09],[121.25,-3.9],[121.25,-3.82],[120.87,-3.5],[121.07,-3.19],[121.09,-2.9],[120.98,-2.82],[121.08,-2.76],[121.05,-2.7],[120.78,-2.62],[120.2,-2.96],[120.26,-3.14],[120.43,-3.26],[120.45,-3.73],[120.35,-4.1],[120.45,-4.66],[120.31,-4.87],[120.26,-5.15],[120.46,-5.63],[120.32,-5.51],[120.1,-5.6],[119.92,-5.57],[119.77,-5.7],[119.61,-5.61],[119.57,-5.66],[119.52,-5.56],[119.43,-5.59],[119.35,-5.36],[119.53,-4.88],[119.49,-4.75],[119.59,-4.56],[119.65,-3.98],[119.59,-4.03],[119.46,-3.71],[119.49,-3.49],[119.3,-3.43],[118.94,-3.57],[118.76,-3.09],[118.85,-3.07],[118.89,-2.88],[118.77,-2.86],[118.79,-2.65],[118.91,-2.65],[119.13,-2.45],[119.13,-2.2],[119.23,-1.98],[119.35,-1.96],[119.33,-1.22],[119.72,-0.64]],[[109.91,-7.84],[109.37,-7.71],[109.01,-7.73],[108.87,-7.61],[108.67,-7.72],[108.54,-7.69],[108.45,-7.82],[107.87,-7.74],[107.41,-7.5],[106.4,-7.38],[106.38,-7.25],[106.54,-7.05],[106.51,-6.96],[106.32,-7.0],[105.98,-6.82],[105.27,-6.85],[105.22,-6.77],[105.36,-6.66],[105.49,-6.81],[105.64,-6.48],[105.78,-6.51],[105.87,-6.11],[106.05,-5.88],[106.16,-6.01],[106.3,-5.94],[106.47,-6.03],[106.69,-6.01],[106.79,-6.1],[107.01,-6.07],[107.05,-5.91],[107.35,-5.98],[107.47,-6.15],[107.68,-6.24],[107.88,-6.19],[108.09,-6.33],[108.2,-6.23],[108.36,-6.25],[108.54,-6.49],[108.6,-6.76],[108.95,-6.85],[109.02,-6.79],[109.35,-6.88],[109.49,-6.8],[109.94,-6.92],[110.18,-6.86],[110.38,-6.97],[110.57,-6.84],[110.67,-6.5],[111.01,-6.42],[111.15,-6.69],[111.43,-6.7],[111.49,-6.62],[111.74,-6.78],[111.98,-6.78],[112.11,-6.91],[112.58,-6.87],[112.68,-7.17],[112.6,-7.19],[112.82,-7.26],[112.76,-7.53],[113.13,-7.73],[113.3,-7.79],[113.53,-7.7],[113.78,-7.73],[114.05,-7.61],[114.45,-7.79],[114.36,-8.42],[114.45,-8.6],[114.63,-8.72],[114.6,-8.77],[114.37,-8.74],[114.39,-8.67],[114.3,-8.61],[114.09,-8.64],[113.72,-8.53],[113.24,-8.28],[112.67,-8.45],[111.79,-8.26],[111.7,-8.37],[111.43,-8.27],[111.16,-8.28],[111.1,-8.21],[111.02,-8.25],[110.71,-8.19]],[[127.67,-0.21],[127.72,0.31],[127.58,0.42],[127.53,0.56],[127.55,0.74],[127.62,0.83],[127.49,0.91],[127.49,1.05],[127.4,1.04],[127.4,1.21],[127.54,1.48],[127.55,1.69],[127.63,1.84],[127.92,2.17],[128.05,2.2],[128.05,2.15],[127.85,1.85],[128.02,1.72],[128.02,1.31],[127.89,1.15],[127.64,1.0],[127.63,0.92],[127.74,0.82],[127.85,0.81],[127.92,0.87],[127.94,1.01],[127.99,1.08],[128.18,1.15],[128.18,1.23],[128.09,1.26],[128.21,1.39],[128.44,1.54],[128.72,1.57],[128.69,1.45],[128.75,1.34],[128.7,1.07],[128.3,0.89],[128.3,0.82],[128.23,0.83],[128.21,0.77],[128.31,0.67],[128.68,0.55],[128.69,0.35],[128.83,0.31],[128.9,0.21],[128.54,0.33],[128.46,0.4],[128.26,0.39],[127.96,0.48],[127.91,0.44],[127.89,0.02],[127.98,-0.26],[128.23,-0.71],[128.44,-0.91],[128.25,-0.87],[128.25,-0.8],[128.05,-0.71],[127.89,-0.41]],[[130.87,-3.57],[130.82,-3.87],[130.61,-3.79],[130.42,-3.64],[130.0,-3.47],[129.89,-3.33],[129.51,-3.3],[129.56,-3.44],[129.48,-3.46],[129.08,-3.34],[128.96,-3.36],[128.94,-3.32],[128.98,-3.25],[128.88,-3.2],[128.69,-3.35],[128.68,-3.43],[128.48,-3.46],[128.27,-3.21],[128.18,-3.19],[128.17,-3.07],[128.09,-3.13],[128.06,-3.3],[127.93,-3.55],[127.93,-3.32],[127.84,-3.17],[128.11,-3.07],[128.12,-2.98],[128.07,-2.97],[128.17,-2.86],[128.87,-2.86],[129.05,-2.8],[129.06,-2.9],[129.18,-2.96],[129.4,-2.79],[129.54,-2.78],[129.96,-2.97],[130.39,-2.99],[130.59,-3.13],[130.67,-3.4],[130.82,-3.43]],[[119.2,-8.61],[119.15,-8.74],[118.97,-8.75],[118.9,-8.69],[118.7,-8.75],[118.93,-8.8],[118.95,-8.83],[118.91,-8.85],[118.71,-8.8],[118.41,-8.85],[118.41,-8.58],[118.39,-8.68],[118.16,-8.87],[118.03,-8.85],[117.89,-8.94],[117.73,-8.91],[117.39,-9.05],[117.19,-9.02],[117.13,-9.09],[117.01,-9.11],[116.76,-9.01],[116.73,-8.96],[116.74,-8.87],[116.82,-8.8],[116.75,-8.67],[116.84,-8.51],[116.98,-8.5],[117.19,-8.36],[117.43,-8.48],[117.44,-8.41],[117.56,-8.41],[117.59,-8.51],[117.61,-8.43],[117.65,-8.55],[117.77,-8.6],[117.81,-8.72],[117.88,-8.7],[117.97,-8.75],[118.08,-8.65],[118.28,-8.64],[118.27,-8.57],[118.21,-8.58],[118.08,-8.46],[117.95,-8.45],[117.71,-8.24],[117.74,-8.15],[117.92,-8.09],[118.15,-8.14],[118.18,-8.23],[118.31,-8.37],[118.46,-8.25],[118.65,-8.29],[118.69,-8.37],[118.67,-8.55],[118.75,-8.33],[118.97,-8.3],[119.05,-8.47],[119.05,-8.64],[119.13,-8.63],[119.17,-8.56]],[[123.03,-8.29],[123.02,-8.33],[122.9,-8.36],[122.9,-8.46],[122.8,-8.44],[122.85,-8.55],[122.81,-8.61],[122.45,-8.73],[122.12,-8.73],[121.78,-8.89],[121.69,-8.85],[121.65,-8.9],[121.58,-8.82],[121.4,-8.79],[121.34,-8.92],[121.21,-8.89],[121.0,-8.94],[120.91,-8.91],[120.83,-8.82],[120.75,-8.87],[120.58,-8.79],[120.28,-8.83],[120.16,-8.77],[119.91,-8.87],[119.81,-8.74],[119.81,-8.57],[119.87,-8.49],[119.87,-8.41],[119.92,-8.46],[119.99,-8.45],[120.02,-8.38],[120.1,-8.4],[120.21,-8.29],[120.38,-8.28],[120.42,-8.23],[120.46,-8.28],[120.59,-8.28],[120.59,-8.23],[120.74,-8.33],[120.98,-8.34],[121.05,-8.41],[121.28,-8.47],[121.38,-8.57],[121.51,-8.6],[121.61,-8.54],[121.63,-8.47],[121.68,-8.51],[121.89,-8.49],[122.02,-8.43],[122.04,-8.51],[122.29,-8.63],[122.48,-8.59],[122.51,-8.55],[122.49,-8.47],[122.88,-8.29],[122.94,-8.19],[122.74,-8.23],[122.78,-8.12],[122.86,-8.07],[122.98,-8.15]],[[124.45,-9.18],[124.6,-9.16],[124.92,-8.96],[124.95,-9.08],[125.09,-8.99],[125.14,-9.02],[125.15,-9.19],[124.96,-9.21],[125.06,-9.49],[124.97,-9.66],[124.42,-10.16],[124.12,-10.17],[124.03,-10.28],[123.8,-10.37],[123.54,-10.33],[123.47,-10.37],[123.52,-10.21],[123.76,-10.08],[123.68,-10.02],[123.58,-10.03],[123.59,-9.93],[123.66,-9.87],[123.69,-9.61],[123.99,-9.35],[124.12,-9.43],[124.2,-9.37],[124.26,-9.5],[124.31,-9.49]],[[106.77,-2.56],[106.83,-2.58],[106.72,-2.63],[106.6,-2.91],[106.74,-3.01],[106.75,-3.07],[106.53,-3.11],[106.44,-2.97],[105.99,-2.82],[105.9,-2.63],[105.94,-2.5],[105.83,-2.4],[105.78,-2.15],[105.57,-2.07],[105.31,-2.14],[105.23,-2.07],[105.15,-2.08],[105.14,-1.96],[105.4,-1.78],[105.34,-1.7],[105.35,-1.65],[105.57,-1.53],[105.7,-1.66],[105.66,-1.74],[105.81,-1.79],[105.7,-1.53],[105.91,-1.49],[106.04,-1.58],[106.04,-1.68],[106.17,-1.88],[106.2,-2.18],[106.32,-2.43]],[[138.94,-7.54],[139.07,-7.58],[138.98,-7.84],[138.89,-7.9],[138.91,-8.08],[138.68,-8.16],[138.38,-8.41],[137.85,-8.38],[137.64,-8.43],[137.75,-8.09],[138.09,-7.56],[138.39,-7.41],[138.72,-7.36],[138.8,-7.37]],[[120.79,-9.96],[120.84,-10.05],[120.82,-10.1],[120.71,-10.21],[120.55,-10.23],[120.45,-10.31],[120.16,-10.22],[119.98,-9.99],[119.7,-9.85],[119.63,-9.77],[119.46,-9.75],[119.41,-9.79],[119.1,-9.72],[118.94,-9.55],[119.03,-9.44],[119.17,-9.39],[119.63,-9.34],[119.8,-9.38],[119.96,-9.29],[120.1,-9.46],[120.23,-9.49],[120.27,-9.64],[120.48,-9.64],[120.67,-9.88]],[[127.24,-3.47],[127.21,-3.66],[127.12,-3.65],[126.7,-3.86],[126.2,-3.63],[126.01,-3.36],[125.99,-3.25],[126.09,-3.11],[126.2,-3.18],[126.42,-3.07],[126.84,-3.07],[127.09,-3.2],[127.11,-3.27],[127.05,-3.26],[127.05,-3.32],[127.12,-3.37],[127.15,-3.33],[127.26,-3.37]],[[115.62,-8.29],[115.71,-8.37],[115.7,-8.42],[115.32,-8.62],[115.2,-8.75],[115.23,-8.83],[115.13,-8.85],[115.09,-8.82],[115.18,-8.75],[115.16,-8.66],[114.93,-8.47],[114.57,-8.36],[114.45,-8.12],[114.5,-8.09],[114.86,-8.19],[115.02,-8.17],[115.19,-8.06],[115.5,-8.17]],[[116.63,-8.28],[116.74,-8.39],[116.68,-8.56],[116.5,-8.8],[116.51,-8.86],[116.59,-8.86],[116.56,-8.89],[116.44,-8.92],[116.47,-8.84],[116.42,-8.84],[116.4,-8.95],[116.38,-8.91],[116.2,-8.92],[116.17,-8.88],[116.08,-8.89],[116.07,-8.86],[116.02,-8.91],[115.84,-8.82],[115.85,-8.72],[116.09,-8.74],[116.03,-8.45],[116.27,-8.25],[116.39,-8.2]],[[114.05,-6.91],[114.13,-6.98],[113.91,-7.05],[113.87,-7.13],[113.61,-7.13],[113.51,-7.25],[113.17,-7.22],[113.12,-7.14],[113.13,-7.23],[112.73,-7.16],[112.69,-7.08],[112.87,-6.9],[113.92,-6.87]],[[108.29,-2.85],[108.2,-3.01],[108.21,-3.14],[108.09,-3.16],[108.07,-3.23],[107.98,-3.24],[107.97,-3.15],[107.87,-3.05],[107.83,-3.07],[107.82,-3.17],[107.6,-3.23],[107.64,-3.13],[107.58,-3.01],[107.61,-2.92],[107.55,-2.92],[107.6,-2.87],[107.67,-2.56],[107.83,-2.53],[108.01,-2.58],[108.03,-2.64],[108.07,-2.59],[108.2,-2.68]],[[123.15,-5.23],[123.21,-5.27],[123.2,-5.32],[123.14,-5.39],[123.05,-5.42],[122.98,-5.39],[122.87,-5.46],[122.86,-5.51],[122.92,-5.53],[122.81,-5.69],[122.77,-5.64],[122.75,-5.68],[122.73,-5.63],[122.66,-5.68],[122.57,-5.51],[122.73,-5.25],[122.81,-5.21],[122.76,-5.21],[122.81,-5.04],[122.75,-5.03],[122.84,-4.93],[122.86,-4.61],[122.91,-4.47],[123.04,-4.38],[123.09,-4.39],[123.07,-4.44],[123.2,-4.59],[123.22,-4.82],[123.15,-4.72],[123.11,-4.77],[123.05,-4.74],[122.95,-5.17],[122.97,-5.2],[123.05,-5.14]],[[97.93,1.0],[97.88,0.62],[97.82,0.56],[97.7,0.57],[97.61,0.82],[97.48,0.94],[97.39,0.94],[97.25,1.26],[97.06,1.42],[97.26,1.42],[97.35,1.55],[97.43,1.52],[97.69,1.19]],[[134.76,-6.16],[134.72,-6.3],[134.61,-6.37],[134.33,-6.22],[134.28,-6.12],[134.29,-6.05],[134.37,-6.02],[134.3,-6.02],[134.29,-5.92],[134.38,-5.79],[134.33,-5.8],[134.2,-5.71],[134.26,-5.68],[134.35,-5.72],[134.46,-5.53],[134.51,-5.55],[134.5,-5.43],[134.63,-5.45],[134.7,-5.53],[134.64,-5.59],[134.76,-5.67],[134.7,-5.84],[134.77,-5.89],[134.7,-5.92],[134.74,-5.97],[134.6,-5.95],[134.66,-5.95],[134.77,-6.09],[134.69,-6.19]],[[99.27,-1.64],[99.27,-1.74],[99.25,-1.65],[99.2,-1.63],[99.25,-1.77],[99.12,-1.8],[98.88,-1.68],[98.59,-1.2],[98.66,-0.96],[98.9,-0.92],[98.94,-1.06],[99.16,-1.41],[99.13,-1.45]],[[131.7,-7.23],[131.64,-7.25],[131.66,-7.38],[131.71,-7.42],[131.63,-7.62],[131.39,-7.85],[131.32,-8.02],[131.28,-7.94],[131.23,-8.0],[131.12,-8.0],[131.09,-7.85],[131.16,-7.81],[131.12,-7.71],[131.25,-7.71],[131.18,-7.65],[131.24,-7.49],[131.45,-7.33],[131.57,-7.13],[131.66,-7.11],[131.66,-7.17],[131.71,-7.13],[131.75,-7.2]],[[131.3,-0.24],[131.35,-0.29],[131.25,-0.38],[131.1,-0.32],[130.98,-0.36],[130.88,-0.25],[130.8,-0.24],[130.72,-0.09],[130.63,-0.09],[130.75,-0.29],[130.89,-0.3],[130.95,-0.37],[130.76,-0.45],[130.7,-0.41],[130.69,-0.29],[130.58,-0.33],[130.55,-0.44],[130.52,-0.26],[130.38,-0.28],[130.22,-0.2],[130.42,-0.2],[130.41,-0.13],[130.34,-0.14],[130.34,-0.19],[130.3,-0.17],[130.28,-0.11],[130.34,-0.08],[130.36,-0.13],[130.36,-0.08],[130.43,-0.11],[130.51,-0.05],[130.77,-0.05],[130.82,-0.0],[131.15,-0.09],[131.3,-0.16]],[[122.78,-4.92],[122.6,-5.16],[122.64,-5.19],[122.6,-5.23],[122.66,-5.3],[122.6,-5.41],[122.54,-5.43],[122.51,-5.29],[122.47,-5.4],[122.42,-5.38],[122.42,-5.31],[122.38,-5.38],[122.29,-5.38],[122.33,-5.12],[122.4,-5.06],[122.33,-4.84],[122.38,-4.75],[122.71,-4.62]],[[125.32,-1.78],[125.31,-1.89],[125.05,-1.89],[125.01,-1.94],[124.83,-1.9],[124.54,-2.01],[124.4,-2.0],[124.33,-1.87],[124.39,-1.67],[124.52,-1.63],[124.96,-1.7],[125.05,-1.77],[125.11,-1.76],[125.13,-1.68],[125.19,-1.7],[125.2,-1.79],[125.27,-1.73]],[[126.84,-7.73],[126.57,-7.81],[126.47,-7.97],[126.08,-7.88],[125.93,-7.91],[125.77,-8.01],[125.82,-7.85],[125.97,-7.66],[126.33,-7.7],[126.63,-7.56],[126.63,-7.61],[126.81,-7.67]],[[136.37,-1.09],[136.29,-1.18],[136.14,-1.22],[136.04,-1.18],[135.89,-1.18],[135.83,-1.13],[135.77,-0.84],[135.72,-0.83],[135.66,-0.89],[135.49,-0.76],[135.49,-0.8],[135.46,-0.79],[135.37,-0.64],[135.68,-0.69],[135.78,-0.75],[135.87,-0.7],[136.07,-0.87],[136.19,-1.07],[136.27,-1.05]],[[128.15,-1.59],[128.15,-1.67],[128.05,-1.72],[127.7,-1.69],[127.53,-1.73],[127.38,-1.63],[127.43,-1.41],[127.49,-1.45],[127.63,-1.33],[127.9,-1.43]],[[134.48,-6.58],[134.52,-6.59],[134.5,-6.64],[134.4,-6.66],[134.44,-6.68],[134.31,-6.86],[134.19,-6.92],[134.07,-6.83],[134.1,-6.48],[134.21,-6.51],[134.12,-6.42],[134.1,-6.18],[134.29,-6.29],[134.33,-6.39],[134.46,-6.44]],[[123.5,-1.26],[123.56,-1.3],[123.53,-1.43],[123.41,-1.52],[123.29,-1.42],[123.24,-1.63],[123.11,-1.57],[123.18,-1.49],[123.15,-1.3],[122.9,-1.59],[122.81,-1.44],[122.84,-1.27],[122.91,-1.18],[123.2,-1.15],[123.25,-1.22],[123.2,-1.27],[123.23,-1.39],[123.35,-1.23]],[[136.85,-1.77],[136.88,-1.82],[136.64,-1.88],[136.53,-1.87],[136.54,-1.9],[136.34,-1.86],[136.27,-1.91],[135.72,-1.7],[135.5,-1.68],[135.42,-1.61],[136.19,-1.65],[136.37,-1.72]],[[128.69,2.48],[128.57,2.11],[128.27,1.99],[128.24,2.22],[128.2,2.27],[128.32,2.46],[128.57,2.63]],[[125.14,-8.22],[125.12,-8.35],[124.43,-8.47],[124.33,-8.41],[124.41,-8.31],[124.55,-8.23],[124.39,-8.27],[124.48,-8.13],[124.57,-8.13],[124.6,-8.21],[124.95,-8.15],[125.09,-8.16]],[[116.3,-3.72],[116.31,-3.91],[116.09,-4.07],[116.05,-4.02],[116.09,-3.93],[116.01,-3.65],[116.12,-3.32],[116.27,-3.22],[116.26,-3.41],[116.32,-3.5],[116.28,-3.51]],[[130.39,-1.89],[130.34,-1.93],[130.44,-1.98],[130.37,-2.01],[130.34,-1.95],[130.25,-2.05],[130.13,-2.07],[129.71,-1.88],[130.03,-1.74],[130.23,-1.73],[130.34,-1.68],[130.44,-1.83]],[[127.89,-0.76],[127.83,-0.86],[127.76,-0.89],[127.65,-0.83],[127.63,-0.75],[127.46,-0.82],[127.47,-0.64],[127.4,-0.62],[127.3,-0.49],[127.32,-0.34],[127.37,-0.33],[127.45,-0.41],[127.52,-0.3],[127.58,-0.33],[127.68,-0.46],[127.61,-0.62],[127.65,-0.71],[127.8,-0.69]],[[108.4,3.87],[108.32,3.68],[108.18,3.65],[108.09,3.7],[108.19,3.79],[108.28,3.73],[108.26,3.79],[108.05,3.86],[107.98,4.01],[108.23,4.25],[108.27,4.11],[108.4,3.99],[108.36,3.89]],[[96.48,2.42],[96.48,2.36],[96.42,2.34],[96.32,2.36],[96.28,2.44],[96.04,2.59],[95.78,2.66],[95.7,2.83],[95.78,2.85],[95.79,2.94],[95.91,2.91],[95.88,2.85],[96.13,2.73],[96.1,2.66],[96.16,2.65],[96.16,2.68],[96.37,2.47],[96.43,2.51]],[[131.06,-1.0],[131.04,-1.23],[130.96,-1.35],[130.86,-1.34],[130.76,-1.24],[130.65,-0.97],[130.89,-0.89],[130.94,-0.93],[131.04,-0.91]],[[103.05,0.8],[103.01,0.69],[102.89,0.79],[102.52,0.79],[102.4,0.87],[102.5,0.95],[102.47,1.11],[102.56,1.13],[102.62,1.0],[102.76,1.01]],[[101.72,2.06],[101.77,1.95],[101.71,1.78],[101.6,1.71],[101.49,1.74],[101.4,1.91],[101.42,2.04],[101.55,2.06],[101.65,2.13]],[[123.93,-8.23],[123.93,-8.27],[123.79,-8.29],[123.69,-8.44],[123.66,-8.41],[123.57,-8.47],[123.58,-8.57],[123.5,-8.52],[123.42,-8.59],[123.23,-8.53],[123.49,-8.35],[123.37,-8.32],[123.41,-8.27],[123.57,-8.25],[123.52,-8.34],[123.57,-8.37],[123.65,-8.22],[123.7,-8.25],[123.8,-8.18]],[[126.33,-1.82],[126.27,-1.87],[125.93,-1.93],[125.87,-1.9],[125.43,-1.95],[125.43,-1.88],[125.34,-1.86],[125.4,-1.77],[125.7,-1.82],[125.95,-1.79]],[[123.39,-10.59],[123.41,-10.68],[123.24,-10.74],[123.21,-10.81],[122.99,-10.87],[122.97,-10.91],[122.82,-10.89],[122.81,-10.78],[123.05,-10.71],[123.39,-10.43],[123.36,-10.58]],[[104.65,1.1],[104.66,0.94],[104.57,0.83],[104.48,0.86],[104.45,0.92],[104.49,0.94],[104.42,0.96],[104.49,1.03],[104.27,1.0],[104.23,1.08],[104.34,1.18],[104.51,1.18],[104.58,1.22],[104.59,1.15]],[[102.47,1.24],[102.47,0.97],[102.37,0.94],[102.23,1.1],[102.21,1.4],[102.29,1.4]],[[109.76,-1.1],[109.78,-1.14],[109.5,-1.29],[109.42,-1.25],[109.48,-0.98],[109.72,-0.99]],[[100.4,-3.18],[100.48,-3.32],[100.38,-3.27],[100.33,-3.21],[100.35,-3.13],[100.25,-3.07],[100.19,-2.97],[100.18,-2.8],[100.23,-2.77],[100.47,-3.02],[100.46,-3.13],[100.39,-3.14]],[[104.93,-0.24],[105.01,-0.28],[104.92,-0.29],[104.94,-0.33],[104.73,-0.21],[104.54,-0.27],[104.44,-0.19],[104.56,0.03],[104.77,-0.19],[104.85,-0.14]],[[122.07,-5.22],[122.05,-5.45],[121.97,-5.47],[121.81,-5.26],[121.88,-5.14],[121.85,-5.1],[121.98,-5.07]],[[103.12,0.93],[103.17,0.86],[103.09,0.84],[102.79,1.03],[102.62,1.02],[102.71,1.15],[102.8,1.16],[103.04,1.04]],[[126.87,4.33],[126.92,4.28],[126.81,4.16],[126.8,4.02],[126.68,4.0],[126.8,4.22],[126.71,4.26],[126.73,4.54],[126.82,4.55],[126.87,4.49]],[[102.49,1.36],[102.48,1.27],[102.33,1.41],[102.1,1.47],[102.01,1.61],[102.46,1.52]],[[104.55,-0.4],[104.6,-0.46],[104.51,-0.61],[104.42,-0.58],[104.36,-0.66],[104.33,-0.53],[104.26,-0.48],[104.28,-0.4],[104.34,-0.35],[104.35,-0.43],[104.47,-0.33]],[[124.31,-8.22],[124.3,-8.32],[124.15,-8.54],[124.06,-8.55],[124.02,-8.43],[123.91,-8.45],[124.02,-8.31],[124.11,-8.38],[124.26,-8.18]],[[128.33,-3.51],[128.34,-3.63],[128.25,-3.62],[128.26,-3.71],[128.1,-3.77],[128.2,-3.64],[127.99,-3.77],[127.93,-3.76],[127.91,-3.7],[127.98,-3.62]],[[99.82,-2.29],[99.85,-2.38],[99.6,-2.27],[99.53,-2.15],[99.56,-2.03],[99.63,-2.02],[99.69,-2.07]],[[138.9,-8.34],[138.89,-8.41],[138.55,-8.35],[138.68,-8.19],[138.79,-8.16]],[[123.21,-3.99],[123.25,-4.09],[123.17,-4.22],[123.04,-4.21],[122.95,-4.05],[123.03,-3.97],[123.1,-4.01]],[[133.19,-5.31],[133.11,-5.6],[132.98,-5.73],[132.96,-5.86],[132.84,-6.0],[133.11,-5.31]],[[120.55,-5.94],[120.48,-6.48],[120.43,-6.19],[120.45,-5.84],[120.5,-5.77]],[[129.84,-7.88],[129.86,-7.93],[129.78,-8.06],[129.69,-8.04],[129.59,-7.9],[129.63,-7.8],[129.81,-7.82]],[[100.21,-2.69],[100.22,-2.75],[100.14,-2.82],[100.01,-2.83],[99.97,-2.49]],[[126.07,-2.38],[126.08,-2.46],[126.01,-2.46],[125.9,-2.22],[125.86,-2.05],[125.92,-1.97],[126.0,-2.02],[125.98,-2.18]],[[130.92,-0.78],[130.82,-0.87],[130.4,-0.93],[130.46,-0.8],[130.52,-0.84],[130.56,-0.8],[130.82,-0.82],[130.81,-0.76]],[[98.5,-0.46],[98.5,-0.57],[98.43,-0.53],[98.42,-0.59],[98.28,-0.52],[98.34,-0.52],[98.43,-0.24],[98.5,-0.33]],[[134.38,-6.25],[134.42,-6.28],[134.34,-6.33],[134.16,-6.2],[134.19,-6.13],[134.14,-6.16],[134.12,-6.03],[134.15,-6.01],[134.15,-6.05],[134.22,-6.02],[134.27,-6.06],[134.23,-6.13]],[[123.35,-8.27],[123.29,-8.41],[123.02,-8.39],[123.16,-8.24]],[[127.23,-0.49],[127.11,-0.5],[127.11,-0.29],[127.17,-0.26],[127.3,-0.28]],[[102.4,-5.4],[102.37,-5.44],[102.39,-5.48],[102.28,-5.5],[102.1,-5.34],[102.17,-5.28]],[[128.09,-8.13],[128.13,-8.16],[128.03,-8.26],[127.84,-8.21],[127.76,-8.12]],[[125.65,3.47],[125.62,3.39],[125.51,3.46],[125.52,3.58],[125.42,3.67],[125.44,3.74],[125.54,3.68]],[[132.8,-5.79],[132.76,-5.94],[132.67,-5.91],[132.69,-5.76],[132.62,-5.6],[132.7,-5.6],[132.69,-5.65],[132.74,-5.65]],[[121.94,-10.43],[122.0,-10.44],[121.99,-10.52],[121.88,-10.6],[121.69,-10.57],[121.88,-10.43]],[[115.57,-6.9],[115.56,-6.94],[115.38,-6.91],[115.35,-6.94],[115.4,-6.97],[115.32,-6.95],[115.3,-7.01],[115.27,-6.94],[115.21,-6.93],[115.27,-6.83],[115.46,-6.84]],[[103.71,-0.27],[103.75,-0.35],[103.61,-0.39],[103.46,-0.37],[103.56,-0.22]],[[104.15,1.16],[104.09,0.99],[103.96,1.01],[103.91,1.07],[104.03,1.19],[104.09,1.13],[104.09,1.19]]];
const IDNB=[[[108.0,21.5],[107.4,21.3],[107.4,21.1],[107.2,20.9],[106.7,21.0],[106.8,20.7],[106.6,20.5],[106.5,20.3],[106.0,19.9],[105.6,19.0],[105.9,18.5],[106.5,17.9],[106.5,17.7],[106.4,17.8],[107.8,16.3],[108.0,16.3],[108.8,15.4],[109.3,13.9],[109.3,13.3],[109.4,12.6],[109.3,12.8],[109.2,12.6],[109.3,12.0],[109.0,11.3],[107.3,10.4],[107.0,10.7],[106.9,10.4],[106.7,10.5],[106.6,10.5],[106.7,10.4],[106.8,10.3],[106.5,10.3],[106.8,10.1],[106.6,9.9],[106.1,10.2],[106.6,9.6],[106.4,9.6],[105.8,10.0],[106.2,9.6],[106.2,9.4],[105.5,9.1],[105.1,8.6],[104.8,8.6],[104.9,8.7],[104.8,9.6],[105.1,9.9],[104.4,10.4],[104.8,10.5],[105.0,10.7],[105.0,10.9],[105.3,10.8],[105.8,11.0],[106.2,10.8],[106.2,11.0],[105.9,11.3],[105.9,11.6],[106.0,11.8],[106.4,11.7],[106.4,11.9],[107.5,12.4],[107.5,13.0],[107.6,13.4],[107.3,14.1],[107.5,14.7],[107.5,15.0],[107.7,15.3],[107.2,15.8],[107.4,16.0],[106.9,16.5],[106.7,16.5],[106.5,17.0],[105.7,17.7],[105.5,18.2],[105.2,18.3],[105.1,18.7],[103.9,19.3],[104.1,19.5],[104.0,19.7],[104.6,19.6],[104.9,20.0],[104.8,20.2],[104.4,20.4],[104.6,20.6],[104.1,20.9],[103.6,20.7],[103.1,20.9],[102.9,21.3],[102.9,21.7],[102.8,21.8],[102.7,21.7],[102.1,22.4],[102.5,22.8],[103.0,22.4],[103.3,22.8],[103.5,22.6],[103.6,22.8],[103.9,22.5],[104.1,22.8],[104.4,22.7],[104.7,22.8],[104.9,23.1],[105.3,23.3],[105.8,22.9],[106.1,23.0],[106.8,22.8],[106.6,22.5],[106.7,22.0],[107.0,21.9],[107.4,21.6],[107.8,21.7]],[[125.1,-9.5],[125.0,-9.2],[125.1,-9.0],[124.9,-9.1],[124.9,-8.9],[125.2,-8.6],[127.0,-8.3],[127.3,-8.4],[126.9,-8.7],[125.4,-9.3]],[[124.0,-9.3],[124.4,-9.2],[124.3,-9.4]],[[100.1,20.3],[100.3,20.4],[100.5,20.2],[100.4,19.8],[100.5,19.6],[101.2,19.5],[101.3,19.0],[101.0,18.4],[101.1,18.1],[101.0,17.5],[101.2,17.5],[102.1,18.2],[102.7,17.8],[103.1,18.0],[103.3,18.4],[103.9,18.3],[104.7,17.5],[104.8,16.5],[105.6,15.7],[105.5,15.3],[105.5,14.5],[105.1,14.2],[104.8,14.4],[103.2,14.3],[102.9,14.1],[102.5,13.6],[102.3,13.5],[102.5,12.7],[102.8,12.4],[102.7,12.1],[102.9,11.7],[102.6,12.2],[102.5,12.1],[101.8,12.6],[100.9,12.7],[101.0,13.4],[100.6,13.6],[100.0,13.4],[100.0,12.2],[99.2,10.3],[99.2,9.7],[99.3,9.3],[99.8,9.3],[100.0,8.6],[100.3,8.3],[100.5,7.2],[100.3,7.6],[100.3,7.7],[100.2,7.7],[100.2,7.6],[100.4,7.2],[101.0,6.9],[101.5,6.9],[102.1,6.2],[101.9,5.8],[101.7,5.8],[101.6,5.9],[101.1,5.6],[101.0,5.8],[101.1,6.2],[100.9,6.2],[100.8,6.5],[100.3,6.6],[100.3,6.7],[100.1,6.4],[99.7,6.9],[99.6,7.4],[99.4,7.4],[98.7,8.3],[98.6,8.3],[98.4,8.2],[98.2,8.4],[98.8,10.7],[99.6,11.8],[99.4,12.5],[99.1,13.0],[99.1,13.7],[98.2,15.0],[98.2,15.2],[98.6,15.4],[98.6,16.0],[98.9,16.4],[98.7,16.3],[98.4,17.0],[97.7,17.8],[97.6,18.3],[97.4,18.5],[97.7,18.6],[97.8,19.5],[98.0,19.7],[98.9,19.8],[99.1,20.1],[99.5,20.2],[99.5,20.4],[99.9,20.4]],[[121.1,18.6],[121.8,18.3],[122.3,18.5],[122.2,17.7],[122.5,17.1],[122.1,16.2],[121.6,15.9],[121.6,15.7],[121.4,15.3],[121.7,14.8],[121.6,14.6],[121.8,14.2],[122.2,13.9],[122.2,14.1],[122.6,14.3],[122.9,14.2],[123.1,13.7],[123.3,13.8],[123.3,14.1],[123.8,13.8],[123.8,13.7],[123.5,13.6],[123.8,13.3],[123.8,13.1],[124.1,13.0],[124.1,12.6],[123.9,12.7],[123.9,12.9],[123.3,13.0],[123.2,13.4],[122.6,13.9],[122.5,13.9],[122.7,13.4],[122.6,13.2],[122.4,13.5],[121.8,13.9],[121.3,13.6],[120.8,13.9],[120.6,13.8],[120.6,14.2],[120.9,14.6],[120.6,14.9],[120.6,14.5],[120.4,14.5],[120.3,14.8],[120.1,14.9],[119.8,16.3],[119.8,16.3],[120.2,16.0],[120.4,16.1],[120.4,17.6],[120.6,18.5]],[[117.3,8.4],[117.2,8.4],[117.2,8.5],[117.3,8.7],[119.2,10.5],[119.3,11.0],[119.6,11.3],[119.5,11.0],[119.7,10.5],[119.4,10.3],[119.2,10.1],[118.8,9.9],[118.4,9.3]],[[122.5,11.6],[122.8,11.6],[122.9,11.4],[123.2,11.5],[123.1,11.3],[122.8,10.8],[122.0,10.4],[122.1,11.6],[121.9,11.9],[122.0,11.9]],[[123.1,9.1],[123.0,9.1],[122.9,9.3],[122.6,9.5],[122.4,9.8],[122.5,10.0],[122.9,10.1],[122.8,10.5],[123.0,10.9],[123.3,11.0],[123.5,10.9],[123.6,10.8],[123.2,9.9],[123.1,9.6],[123.3,9.3]],[[124.6,11.3],[124.9,11.4],[125.0,11.2],[125.0,10.8],[125.3,10.3],[125.1,10.2],[125.0,10.4],[125.0,10.0],[124.8,10.2],[124.7,10.9],[124.4,10.9],[124.3,11.5]],[[125.2,12.5],[125.5,12.2],[125.5,11.6],[125.7,11.1],[125.2,11.1],[124.9,11.5],[125.0,11.8],[124.4,12.2],[124.3,12.4],[124.3,12.6]],[[120.7,13.5],[121.2,13.4],[121.5,13.1],[121.5,12.6],[121.4,12.3],[121.2,12.2],[121.0,12.4],[120.6,13.2],[120.3,13.4],[120.4,13.5]],[[126.0,9.3],[126.2,9.3],[126.3,9.0],[126.1,8.6],[126.4,8.5],[126.5,8.2],[126.6,7.2],[126.2,6.9],[126.2,6.3],[125.8,7.3],[125.7,7.3],[125.4,6.7],[125.6,6.5],[125.7,6.0],[125.3,5.6],[125.2,6.1],[124.9,5.9],[124.1,6.4],[124.0,7.0],[124.2,7.4],[123.7,7.8],[123.5,7.8],[123.4,7.4],[123.1,7.7],[122.8,7.5],[122.8,7.7],[122.6,7.8],[122.1,6.9],[121.9,7.1],[122.2,7.9],[122.9,8.2],[123.1,8.5],[123.4,8.7],[123.9,8.4],[123.8,8.0],[124.2,8.2],[124.4,8.6],[124.7,8.6],[124.9,9.0],[125.1,8.9],[125.2,9.0],[125.5,9.0],[125.5,9.8]],[[123.4,9.4],[123.4,10.0],[124.0,11.3],[124.0,10.4],[123.7,10.1]],[[121.2,6.1],[121.4,6.0],[121.3,5.9],[120.9,6.0]],[[120.1,12.2],[120.2,12.2],[120.3,12.0],[120.0,12.0],[119.9,12.3]],[[124.6,9.8],[124.1,9.6],[123.9,9.6],[123.8,9.8],[124.3,10.2],[124.6,10.0]],[[122.1,6.4],[122.0,6.4],[121.8,6.7],[122.1,6.7],[122.3,6.6]],[[125.7,9.9],[125.5,10.1],[125.7,10.4]],[[121.9,13.5],[122.1,13.5],[122.0,13.2],[121.8,13.3]],[[122.1,12.4],[122.0,12.1],[121.9,12.3],[122.0,12.6],[122.1,12.7]],[[123.7,12.3],[124.0,12.0],[124.0,11.8],[123.5,12.2],[123.2,11.9],[123.2,12.6]],[[124.4,13.6],[124.2,13.5],[124.0,13.7],[124.2,14.1],[124.4,13.9]],[[141.0,-9.1],[141.0,-6.9],[140.9,-6.7],[141.0,-6.3],[141.0,-2.6],[141.1,-2.6],[142.5,-3.2],[143.5,-3.4],[144.1,-3.8],[144.5,-3.8],[145.1,-4.3],[145.3,-4.4],[145.8,-4.8],[145.7,-5.4],[147.6,-6.1],[147.8,-6.3],[147.8,-6.7],[147.0,-6.8],[147.2,-7.4],[148.1,-8.1],[148.2,-8.6],[148.5,-8.7],[148.6,-9.1],[149.2,-9.0],[149.3,-9.5],[150.0,-9.7],[149.8,-9.8],[149.9,-10.0],[150.9,-10.2],[150.4,-10.3],[150.6,-10.5],[150.3,-10.7],[149.8,-10.4],[147.8,-10.1],[147.0,-9.4],[147.0,-9.1],[146.6,-9.0],[146.0,-8.1],[144.5,-7.6],[144.1,-7.8],[143.7,-7.5],[143.9,-7.9],[143.5,-8.0],[143.6,-8.2],[142.5,-8.3],[142.2,-8.2],[142.5,-8.4],[143.1,-8.5],[143.4,-8.8],[143.4,-9.0],[142.6,-9.3],[142.2,-9.2],[141.1,-9.2]],[[100.1,6.4],[100.3,6.7],[100.3,6.6],[100.8,6.5],[100.9,6.2],[101.1,6.2],[101.0,5.8],[101.1,5.6],[101.6,5.9],[101.8,5.8],[102.1,6.2],[102.3,6.2],[103.1,5.4],[103.5,4.7],[103.4,3.8],[103.4,2.9],[103.8,2.6],[104.2,1.7],[104.3,1.4],[104.0,1.6],[104.0,1.5],[103.5,1.3],[103.4,1.5],[102.7,1.9],[101.3,2.9],[101.3,3.3],[100.7,4.0],[100.8,4.0],[100.6,4.4],[100.3,6.0]],[[117.6,4.2],[117.1,4.3],[115.8,4.3],[115.6,3.9],[115.5,3.0],[115.1,2.9],[115.2,2.5],[114.8,2.3],[114.8,2.0],[114.5,1.5],[113.9,1.4],[113.6,1.2],[113.0,1.4],[112.9,1.6],[112.5,1.6],[112.2,1.4],[112.1,1.1],[111.8,1.0],[111.1,1.1],[110.5,0.9],[109.7,1.5],[109.5,1.8],[109.6,2.0],[109.9,1.8],[110.4,1.7],[111.2,1.4],[111.0,1.6],[111.3,2.1],[111.2,2.4],[111.4,2.4],[111.4,2.6],[111.6,2.8],[113.0,3.2],[113.9,4.2],[114.0,4.6],[114.7,4.0],[114.8,4.4],[114.7,4.7],[115.0,4.9],[115.1,4.4],[115.3,4.4],[115.1,4.9],[115.6,5.1],[115.4,5.4],[115.6,5.6],[115.9,5.6],[116.8,7.0],[116.8,6.6],[117.1,7.0],[117.3,6.9],[117.3,6.7],[117.6,6.5],[117.6,6.0],[117.5,5.9],[118.0,6.1],[118.1,5.9],[117.9,5.8],[118.0,5.7],[118.4,5.8],[118.6,5.6],[119.3,5.4],[119.1,5.1],[118.3,5.0],[118.2,4.8],[118.6,4.5],[118.5,4.4],[118.0,4.3],[117.7,4.3]],[[107.5,14.7],[107.3,14.1],[107.6,13.4],[107.5,13.0],[107.5,12.4],[107.4,12.3],[107.2,12.3],[106.9,12.1],[106.4,11.9],[106.4,11.7],[106.0,11.8],[105.9,11.6],[105.9,11.3],[106.2,11.0],[106.2,10.8],[105.8,11.0],[105.3,10.8],[105.0,10.9],[105.0,10.7],[104.8,10.5],[104.4,10.4],[103.9,10.7],[103.6,10.6],[103.5,10.7],[103.7,10.9],[103.5,11.1],[103.4,10.9],[103.2,10.9],[103.1,11.5],[102.7,12.1],[102.8,12.4],[102.5,12.7],[102.3,13.5],[102.5,13.6],[103.0,14.3],[103.5,14.4],[104.8,14.4],[105.0,14.2],[105.2,14.3],[105.3,14.1],[105.5,14.2],[106.1,13.9],[106.1,14.0],[106.0,14.3],[106.2,14.5],[106.5,14.6],[106.9,14.3]],[[100.1,20.3],[99.9,20.4],[99.5,20.4],[99.5,20.2],[99.1,20.1],[98.9,19.8],[98.0,19.7],[97.8,19.5],[97.7,18.6],[97.4,18.5],[97.6,18.3],[97.7,17.8],[98.4,17.0],[98.7,16.3],[98.9,16.4],[98.6,16.0],[98.6,15.4],[98.2,15.2],[98.2,15.0],[99.1,13.7],[99.1,13.0],[99.4,12.5],[99.6,11.8],[98.8,10.7],[98.7,10.2],[98.6,10.0],[98.5,10.7],[98.7,11.0],[98.7,11.6],[98.9,11.7],[98.6,11.7],[98.7,12.2],[98.6,12.2],[98.7,12.3],[98.6,13.2],[98.2,13.9],[98.1,13.7],[98.1,14.2],[97.9,14.7],[98.0,14.7],[97.8,14.9],[97.7,15.9],[97.6,16.0],[97.7,16.6],[97.4,16.5],[97.2,17.1],[96.8,17.4],[96.9,17.0],[96.8,16.7],[96.4,16.5],[96.2,16.8],[96.3,16.4],[95.8,16.2],[95.4,15.7],[95.3,15.8],[95.3,16.1],[95.2,15.8],[94.9,15.8],[94.9,16.2],[94.7,15.9],[94.7,16.5],[94.4,16.1],[94.2,16.0],[94.6,17.6],[94.2,18.7],[94.1,18.9],[94.0,19.3],[93.9,18.9],[93.5,19.4],[93.8,19.2],[94.0,19.4],[93.6,19.8],[93.7,19.9],[93.2,20.1],[93.1,19.9],[93.0,20.1],[93.1,20.4],[92.9,20.2],[92.8,20.2],[92.9,20.4],[92.7,20.6],[92.7,20.3],[92.4,20.7],[92.2,21.3],[92.3,21.4],[92.6,21.3],[92.6,22.0],[92.7,22.1],[93.0,22.0],[93.2,22.2],[93.1,22.7],[93.2,23.0],[93.4,23.1],[93.4,23.5],[93.3,24.1],[94.1,23.9],[94.7,25.0],[94.6,25.3],[95.1,26.0],[95.0,26.3],[95.1,26.6],[96.2,27.3],[96.7,27.3],[97.1,27.1],[96.9,27.6],[97.3,27.9],[97.3,28.2],[97.6,28.5],[98.1,28.1],[98.3,27.5],[98.5,27.7],[98.6,27.6],[98.7,26.7],[98.7,26.2],[98.6,26.1],[98.7,25.9],[98.3,25.6],[98.1,25.6],[98.0,25.3],[97.8,25.3],[97.7,24.9],[97.6,24.8],[97.5,24.5],[97.7,24.2],[97.6,23.9],[98.2,24.1],[98.8,24.1],[98.7,23.9],[98.8,23.6],[98.9,23.2],[99.5,23.0],[99.2,22.1],[99.9,22.0],[99.9,21.8],[100.2,21.5],[100.6,21.5],[101.1,21.7],[101.1,21.5],[100.8,21.3],[100.5,21.0],[100.6,20.9],[100.2,20.7]],[[115.1,4.9],[115.3,4.4],[115.1,4.4],[115.1,4.6],[115.0,4.9]],[[115.0,4.9],[114.7,4.7],[114.8,4.4],[114.7,4.0],[114.1,4.6],[114.4,4.7],[115.0,5.0]],[[143.2,-12.0],[143.1,-12.3],[143.4,-12.6],[143.8,-14.3],[144.0,-14.5],[144.5,-14.2],[144.6,-14.5],[145.3,-14.9],[145.4,-16.4],[145.8,-16.9],[145.9,-16.9],[146.1,-17.6],[146.0,-18.3],[146.3,-18.6],[146.4,-19.0],[147.1,-19.4],[147.4,-19.4],[147.7,-19.8],[148.8,-20.3],[148.9,-20.5],[148.7,-20.6],[149.2,-21.1],[149.7,-22.4],[149.8,-22.4],[150.0,-22.6],[149.9,-22.3],[150.1,-22.2],[150.5,-22.6],[150.6,-22.4],[150.7,-22.4],[150.8,-23.5],[151.2,-23.8],[151.8,-24.1],[152.9,-25.4],[152.9,-25.7],[153.2,-26.0],[153.1,-27.2],[153.6,-28.2],[153.6,-28.7],[153.0,-30.6],[152.9,-31.4],[152.6,-32.0],[152.5,-32.4],[152.2,-32.8],[151.8,-32.9],[151.3,-33.6],[151.3,-33.9],[151.1,-34.0],[151.2,-34.0],[150.9,-34.5],[150.8,-35.0],[150.2,-35.8],[149.9,-37.5],[149.5,-37.8],[147.9,-37.9],[146.9,-38.7],[146.2,-38.7],[146.3,-38.9],[146.5,-38.8],[146.4,-39.1],[146.2,-38.9],[145.9,-38.9],[145.8,-38.7],[145.4,-38.5],[145.5,-38.4],[145.5,-38.2],[145.3,-38.2],[145.0,-38.5],[144.7,-38.3],[144.9,-38.3],[145.1,-38.1],[144.9,-37.9],[144.4,-38.1],[144.7,-38.2],[143.5,-38.8],[142.5,-38.4],[141.7,-38.3],[141.4,-38.4],[141.0,-38.1],[140.4,-37.9],[139.8,-37.2],[139.9,-36.7],[139.7,-36.4],[139.0,-35.6],[139.3,-35.6],[139.3,-35.4],[138.5,-35.6],[138.2,-35.6],[138.5,-35.0],[138.5,-34.8],[138.1,-34.2],[137.7,-35.1],[136.9,-35.2],[137.0,-34.9],[137.4,-34.9],[137.5,-34.2],[137.9,-33.6],[137.9,-33.2],[138.0,-33.1],[137.8,-32.6],[137.8,-32.8],[137.2,-33.6],[136.4,-34.0],[135.9,-34.7],[136.0,-35.0],[135.8,-34.9],[135.6,-34.9],[135.1,-34.6],[135.2,-34.5],[135.4,-34.6],[135.2,-34.0],[134.7,-33.3],[134.3,-33.2],[134.1,-32.7],[134.2,-32.7],[134.2,-32.5],[133.7,-32.2],[133.2,-32.2],[132.8,-32.0],[132.2,-32.0],[131.1,-31.5],[128.9,-31.7],[127.3,-32.3],[125.9,-32.3],[124.8,-32.9],[124.2,-33.0],[123.5,-33.9],[122.2,-34.0],[122.1,-33.9],[121.4,-33.8],[119.9,-34.0],[119.5,-34.4],[118.9,-34.5],[117.9,-35.1],[116.5,-35.0],[116.0,-34.8],[115.6,-34.4],[115.0,-34.3],[115.0,-33.5],[115.4,-33.6],[115.7,-33.2],[115.7,-31.7],[115.1,-30.6],[114.9,-29.1],[114.2,-28.1],[114.0,-27.3],[113.2,-26.2],[113.3,-26.2],[113.4,-26.1],[113.6,-26.6],[113.8,-26.5],[113.9,-26.3],[113.4,-25.7],[113.4,-25.6],[113.7,-25.8],[113.7,-26.1],[113.9,-26.0],[114.0,-26.3],[114.1,-26.4],[114.2,-26.3],[114.2,-25.9],[113.4,-24.4],[113.5,-23.9],[113.8,-23.4],[113.8,-22.9],[113.7,-22.6],[114.0,-21.9],[114.1,-21.9],[114.1,-22.5],[114.4,-22.3],[114.7,-21.8],[115.5,-21.5],[116.7,-20.7],[117.4,-20.7],[118.8,-20.3],[119.1,-20.0],[119.6,-20.0],[121.0,-19.6],[121.3,-19.3],[121.8,-18.5],[122.3,-18.1],[122.1,-17.4],[122.3,-17.1],[123.0,-16.4],[123.6,-17.5],[123.6,-17.0],[123.8,-17.1],[123.9,-16.9],[123.5,-16.5],[123.6,-16.4],[123.6,-16.2],[123.7,-16.2],[123.9,-16.4],[124.0,-16.3],[124.8,-16.4],[124.4,-16.3],[124.6,-15.9],[124.5,-16.0],[124.4,-15.8],[124.4,-15.5],[124.6,-15.5],[124.7,-15.3],[125.1,-15.4],[125.1,-15.3],[124.9,-15.3],[124.8,-15.2],[125.0,-15.0],[125.4,-15.1],[125.2,-14.7],[125.6,-14.5],[125.6,-14.3],[125.7,-14.5],[125.8,-14.5],[125.9,-14.6],[126.0,-14.5],[126.1,-14.0],[126.3,-14.2],[126.4,-14.0],[126.6,-14.2],[126.9,-13.7],[127.5,-14.0],[128.2,-14.7],[128.1,-15.3],[128.2,-15.2],[128.3,-15.3],[128.2,-15.0],[128.6,-14.8],[129.1,-14.9],[129.2,-15.2],[129.3,-14.9],[129.6,-15.1],[129.6,-14.9],[129.8,-14.8],[129.6,-14.6],[129.7,-14.6],[129.4,-14.4],[129.7,-14.0],[129.8,-13.6],[130.3,-13.3],[130.2,-13.0],[130.4,-12.7],[130.6,-12.6],[130.6,-12.4],[130.9,-12.6],[130.9,-12.4],[131.3,-12.1],[131.4,-12.3],[132.3,-12.2],[132.4,-12.3],[132.5,-12.1],[132.7,-12.1],[132.7,-11.6],[132.5,-11.5],[132.1,-11.5],[131.8,-11.3],[132.0,-11.2],[132.2,-11.3],[132.3,-11.2],[132.7,-11.5],[133.0,-11.4],[133.2,-11.7],[134.4,-12.1],[134.7,-12.0],[135.0,-12.2],[135.2,-12.2],[135.9,-11.8],[135.7,-12.2],[135.9,-12.2],[136.1,-12.4],[136.3,-12.4],[136.3,-12.1],[136.5,-12.0],[136.9,-12.3],[136.5,-12.8],[136.6,-13.0],[136.5,-13.2],[136.3,-13.1],[135.9,-13.3],[136.0,-13.9],[135.4,-14.8],[135.5,-14.9],[136.3,-15.6],[136.7,-15.7],[136.8,-15.9],[137.0,-15.9],[137.7,-16.2],[138.2,-16.7],[139.0,-16.9],[139.2,-17.3],[140.0,-17.7],[140.5,-17.6],[140.8,-17.4],[141.4,-16.1],[141.6,-15.1],[141.5,-13.8],[141.6,-13.3],[141.6,-12.9],[141.9,-12.8],[141.7,-12.4],[141.9,-12.0],[142.0,-12.1],[142.2,-10.9],[142.5,-10.7],[142.6,-10.7],[142.6,-10.9],[142.8,-11.3],[142.9,-11.8]],[[136.7,-13.8],[136.9,-13.8],[136.7,-14.1],[137.0,-14.2],[136.9,-14.3],[136.3,-14.2],[136.4,-13.9],[136.7,-13.7]],[[130.5,-11.7],[130.6,-11.8],[130.0,-11.8],[130.3,-11.3]],[[130.6,-11.4],[131.3,-11.2],[131.5,-11.4],[130.9,-11.9],[130.5,-11.6],[130.4,-11.2]]];
function idMap(x0,y0,w,p,zone,t){/* peta Indonesia disederhanakan; zone: 0..1 tampilkan 3 zona waktu */const X=lo=>x0+(lo-94)*w/48,Y=la=>y0-(la-6)*w/48;
 const poly=P=>{g.beginPath();P.forEach(([lo,la],i)=>i?g.lineTo(X(lo),Y(la)):g.moveTo(X(lo),Y(la)));g.closePath()};const draw=(col,clipFn)=>{g.save();if(clipFn)clipFn();g.fillStyle=col;g.strokeStyle='#2b3550';g.lineWidth=2.5;g.lineJoin='round';IDNR.forEach(P=>{poly(P);g.fill();g.stroke()});g.restore()};
 g.save();g.globalAlpha*=clamp(p*1.5);g.save();g.beginPath();g.rect(x0-40,Y(10.5),w+80,Y(-12.5)-Y(10.5));g.clip();g.fillStyle='#e9ecef';g.strokeStyle='#adb5bd';g.lineWidth=2;IDNB.forEach(P=>{poly(P);g.fill();g.stroke()});g.restore();draw('#8ce99a');
 if(zone>0){const Z=[[90,114.6,'#74c0fc'],[114.6,125.3,'#ffd43b'],[125.3,145,'#ff8787']];Z.forEach(([a,b,c],i)=>{const q=clamp(zone*3-i);if(q<=0)return;g.save();g.globalAlpha*=q;draw(c,()=>{g.beginPath();g.rect(X(a),y0-60,X(b)-X(a),w*.5);g.clip()});g.restore()});
  [[114.6,'#2b3550'],[125.3,'#2b3550']].forEach(([lo])=>{g.save();g.setLineDash([12,10]);line(X(lo),Y(6.5),X(lo),Y(-11),clamp(zone*1.5),'#495057',4);g.restore()})}
 g.restore();return{X,Y}}
function isoTown(t,lab){/* kota kecil isometrik: sekolah, pasar, masjid, sungai, jalan */isoFloor(-4,-4,6,6,1);isoFlat(-4,1.2,10,1,'#adb5bd');for(let i=-4;i<6;i+=1)isoFace([[i+.3,1.65,0],[i+.7,1.65,0],[i+.7,1.75,0],[i+.3,1.75,0]],'#ffffff',1,{n:[0,0,1],edge:0});
 isoFlat(2.6,-4,1.2,5.2,'#74c0fc');isoFlat(2.6,2.2,1.2,3.8,'#74c0fc');
 isoBox(-2.2,-2.2,0,2.2,1.6,1.4,'#ffe066',1,{lw:2});isoCone([[-2.2,-2.2],[0,-2.2],[0,-.6],[-2.2,-.6]],1.4,[-1.1,-1.4,2.1],'#e8590c',1,{lw:2});
 isoBox(-3.6,2.6,0,1.6,1.2,.9,'#ffc9c9',1,{lw:2});isoBox(-3.6,2.6,.9,1.6,1.2,.12,'#fa5252',1,{lw:2});
 isoBox(4.3,-2.6,0,1.4,1.4,1.1,'#e9fac8',1,{lw:2});isoCone(circPts(5,-1.9,.65,16),1.1,[5,-1.9,1.9],'#37b24d',1,{sideEdge:0,lw:2});
 [[-3.5,-3.5],[.6,-3.4],[1.5,3.5],[5,3],[-1,4.3]].forEach(([a,b])=>isoTree(a,b,.9))}
function lk7g(){return V3D.get('lk7',S=>{const T=V3D.THREE,P=Math.PI,G=new T.Group();G.add(V3D.planetMesh('bumi',1.4));const tube=(pts,col,r)=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),120,r,6,true),new T.MeshBasicMaterial({color:col}));m.userData.n=m.geometry.index.count;G.add(m);return m};
  const ring=(f)=>{const p=[];for(let i=0;i<96;i++)p.push(f(i/96*2*P));return p};const lat=[-60,-40,-20,0,20,40,60].map(d=>{const r=1.425*Math.cos(d*P/180),y=1.425*Math.sin(d*P/180);return tube(ring(a=>new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r)),d?0xff922b:0xe8590c,d?.012:.03)});
  const lon=[0,30,60,90,120,150].map(o=>{const c=Math.cos(o*P/180),s=Math.sin(o*P/180);return tube(ring(a=>new T.Vector3(1.425*Math.sin(a)*c,1.425*Math.cos(a),1.425*Math.sin(a)*s)),0x1c7ed6,.012)});
  const B=-6.2*P/180,cl=Math.cos(B),sl=Math.sin(B),Lc=Math.cos(107*P/180),Ls=-Math.sin(107*P/180);const hl1=tube(ring(a=>new T.Vector3(Math.cos(a)*1.43*cl,1.43*sl,Math.sin(a)*1.43*cl)),0xe03131,.03),hl2=tube(ring(a=>new T.Vector3(1.43*Math.sin(a)*Lc,1.43*Math.cos(a),1.43*Math.sin(a)*Ls)),0x1864ab,.03);
  const pin=new T.Mesh(new T.SphereGeometry(.09,16,12),new T.MeshBasicMaterial({color:0xe03131}));pin.position.copy(V3D.lonlat(107,-6.2,1.44));G.add(pin);S.scene.add(G);return{G,lat,lon,hl:[hl1,hl2],pin}})}
function revealT(arr,p){arr.forEach((m,i)=>{const q=clamp(p*arr.length-i);m.visible=q>0;m.geometry.setDrawRange(0,Math.floor(q*m.userData.n/3)*3)})}
VIDS.lokasi7={need3d:true,title:'Lokasi dan Konektivitas',sub:'IPS · Kelas 7',uli:'teropong',music:'sains',theme:'iso',audio:'vid/lokasi7/',unit:{c:'k7',s:'ips',t:'Lokasi dan konektivitas'},scenes:[
 {label:'Di mana sekolahmu?',beats:[
  {say:'Kalau ada yang bertanya, di mana [sekolahmu]?',uli:'lambai',min:3.2,fx:[['whoosh','@5'],['pop','@5+.5']]},
  {say:'Ada dua cara menjawab: lokasi [relatif] dan lokasi [absolut].',uli:'ide',min:4,fx:[['pop','@4'],['pop','@7']]}],
  draw(k,t){setIso(540,700,62);isoTown(t);isoPin(-1.1,-1.4,150,k(0,'@5',.8));chip(330,1160,'relatif',C.o,k(1,'@4',.5),50);chip(750,1160,'absolut',C.b,k(1,'@7',.5),50);qmark(860,380,100,k(0,'@5',.4)*(1-k(1,0,.3)),t,'#e8590c')}},
 {label:'Lokasi relatif',beats:[
  {say:'Lokasi relatif: dekat [pasar], di seberang [sungai].',uli:'teropong',min:3.8,fx:[['pop','@3'],['pop','@6']]},
  {say:'Lokasinya dilihat dari [tempat lain] di sekitarnya.',uli:'baca',min:3.4,fx:[['sparkle','@3']]}],
  draw(k,t){setIso(540,700,62);isoTown(t);isoPin(-1.1,-1.4,150,1);const pa=k(0,'@3',.6),su=k(0,'@6',.6);
   if(pa>0){const[a1,b1]=isoP(-1.1,-1.4,1.6),[a2,b2]=isoP(-2.8,3.2,1);line(a1,b1,a2,b2,pa,'#e8590c',6,[14,10]);chip(a2,b2+60,'pasar',C.o,pa,44)}
   if(su>0){const[a1,b1]=isoP(-.2,-1.4,1),[a2,b2]=isoP(3.2,-1.4,0);line(a1,b1,a2,b2,su,'#1c7ed6',6,[14,10]);chip(a2+40,b2-50,'sungai',C.b,su,44)}
   chip(540,1200,'dilihat dari tempat lain',C.g,k(1,'@3',.5),46)}},
 {label:'Lintang dan bujur',beats:[
  {say:'Bumi diberi garis khayal. Garis [lintang] mendatar, sejajar khatulistiwa.',uli:'tulis',min:4.6,fx:[['chalk','@5',1.2],['ding','@8']]},
  {say:'Garis [bujur] membentang dari utara ke selatan.',uli:'tulis',min:3.4,fx:[['chalk','@1',1.2]]}],
  draw(k,t){const S=lk7g();revealT(S.lat,k(0,'@5',1.6));revealT(S.lon,k(1,'@1',1.6));S.hl.forEach(m=>m.visible=false);S.pin.visible=false;S.G.rotation.y=t*.25;V3D.orbit(S,0,12,9.5);d3(S);chip(540,300,'lintang: mendatar',C.o,k(0,'@5',.5)*(1-k(1,0,.3)),48);chip(540,300,'bujur: utara–selatan',C.b,k(1,'@1',.5),48);
   chip(540,1150,'khatulistiwa (0°)',C.o,k(0,'@8',.5)*(1-k(1,0,.3)),46);txt('U',540,385,60,'#2b3550',k(1,'@4',.4),'center',900);txt('S',540,1085,60,'#2b3550',k(1,'@6',.4),'center',900)}},
 {label:'Lokasi absolut',beats:[
  {say:'Titik pertemuan lintang dan bujur adalah lokasi [absolut].',uli:'ide',min:4,fx:[['pop','@6']]},
  {say:'Indonesia terletak antara enam derajat lintang utara dan sebelas derajat lintang selatan.',uli:'baca',min:5,fx:[['pop','@1'],['slide','@3'],['slide','@8']]}],
  draw(k,t){const sw=easeIO(k(1,0,.8));if(sw<1){g.save();g.globalAlpha=1-sw;const S=lk7g();revealT(S.lat,1);revealT(S.lon,1);const q=k(0,'@6',.8);revealT(S.hl,q);S.pin.visible=q>=1;const r0=(t*.25)%(2*Math.PI);let tg=-Math.atan2(Math.cos(107*Math.PI/180),-Math.sin(107*Math.PI/180));tg-=2*Math.PI*Math.round((tg-r0)/(2*Math.PI));S.G.rotation.y=lerp(r0,tg,easeIO(k(0,0,1.6)));V3D.orbit(S,0,lerp(12,22,easeIO(k(0,0,1.6))),lerp(9.5,7.2,easeIO(k(0,'@6',1))));d3(S);
    if(q>=1){const v=new V3D.THREE.Vector3();S.scene.updateMatrixWorld(true);S.pin.getWorldPosition(v);const[x,y]=V3D.proj(S,[v.x,v.y,v.z],R3);bunyi('DI SINI!',x,y-90,k(0,'@6+.8',2),'#ff8787',60,0)}chip(540,1200,'lokasi absolut',C.p,k(0,'@6',.5),50);chip(540,240,'lintang × bujur',C.o,k(0,'@6',.5),48);g.restore()}
   if(sw>0){g.save();g.globalAlpha=sw;const m=idMap(80,500,920,1,0,t);const y6=m.Y(6),y11=m.Y(-11);line(60,y6,1020,y6,k(1,'@3',.7),'#e8590c',5,[16,10]);line(60,y11,1020,y11,k(1,'@8',.7),'#e8590c',5,[16,10]);
    chip(860,y6-40,'6° LU',C.o,k(1,'@3',.5),40);chip(860,y11+44,'11° LS',C.o,k(1,'@8',.5),40);g.restore()}}},
 {label:'Zona waktu',beats:[
  {say:'Indonesia sangat luas, sehingga terbagi menjadi [tiga zona waktu].',uli:'hitung',min:4,fx:[['pop','@5'],['pop','@6'],['pop','@7']]},
  {say:'WIB, WITA, dan WIT. Selisihnya masing-masing [satu jam].',uli:'hitung',min:4.6,fx:[['tick','@0',2.4],['ding','@6']]}],
  draw(k,t){const m=idMap(80,520,920,1,k(0,'@5',1.4),t);const cl=k(1,'@0',.6);[[104,'WIB','07.00','#1c7ed6',0],[120,'WITA','08.00','#e67700',2],[133,'WIT','09.00','#e03131',3]].forEach(([lo,n,h,c,w],i)=>{const q=k(1,'@'+(i?w:0),.5);if(q<=0)return;popAt(q,m.X(lo),1000,()=>{frect(-110,-80,220,170,30,'#fff',c,5);txt(n,0,-24,46,c,1,'center',700);txt(h,0,50,56,'#2b3550',1,'center',700)})});
   chip(540,1200,'selisih 1 jam',C.p,k(1,'@6',.5),50);chip(540,320,'3 zona waktu',C.b,k(0,'@5',.5),50);void cl}},
 {label:'Interaksi antarruang',beats:[
  {say:'Desa mengirim [hasil bumi] ke kota.',uli:'teropong',min:3.4,fx:[['slide','@0',2]]},
  {say:'Kota mengirim [barang] dan [jasa] ke desa.',uli:'teropong',min:3.4,fx:[['slide','@0',2]]},
  {say:'Hubungan timbal balik ini disebut [interaksi antarruang].',uli:'ide',min:4,fx:[['tada','@4']]}],
  draw(k,t){setIso(540,720,54);isoFloor(-6,-5,7,6,1);isoFlat(-6,-.3,13,1,'#adb5bd');
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)isoFlat(-5.6+i*1.2,-4.6+j*1.2,1,1,j%2?'#94d82d':'#a9e34b');isoHouse(-5.5,2,'#ffd8a8','#e8590c');isoHouse(-4,2.8,'#ffe066','#c92a2a');isoTree(-2.6,-4,1);isoTree(-2.2,3.6,1);
   isoTower(3.2,-4,1.4,1.4,3.2,'#a5d8ff');isoTower(5,-3.6,1.2,1.2,2.4,'#d0bfff');isoTower(3.6,2,1.6,1.2,2,'#ffc9c9');
   const p1=k(0,'@0',3),p2=k(1,'@0',3);const tr=(p,dir,col,cg)=>{if(p<=0||p>=1)return;const u=easeIO(p),x=dir>0?lerp(-5,3.6,u):lerp(3.6,-5,u),x0=dir>0?lerp(-5,3.6,easeIO(Math.max(0,p-.04))):lerp(3.6,-5,easeIO(Math.max(0,p-.04)));const[X1,Y1]=isoP(x,0,0),[X0,Y0]=isoP(x0,0,0);mblur(X1-X0,Y1-Y0,()=>isoTruck(x,dir>0?-.2:.35,col,cg))};
   tr(p1,1,'#2f9e44','#ffd43b');tr(p2,-1,'#1c7ed6','#ff8787');const lb=[[-4,-5.2,'desa',C.g,k(0,0,.5)],[4,-5,'kota',C.b,k(0,0,.5)]];lb.forEach(([a,b,s,c,p])=>isoLabel(s,[a,b,1.5],p,c,44));
   chip(330,1160,'hasil bumi →',C.g,k(0,'@1',.5),40);chip(750,1160,'← barang & jasa',C.b,k(1,'@2',.5),40);
   if(k(2,0,.1)>0){const[a1,b1]=isoP(-3,-1,2.5),[a2,b2]=isoP(3,-1,3.5);g.save();g.globalAlpha=k(2,0,.6);g.beginPath();g.moveTo(a1,b1);g.quadraticCurveTo((a1+a2)/2,Math.min(b1,b2)-160,a2,b2);stroke('#e8590c',7);g.stroke();g.beginPath();g.moveTo(a2,b2+60);g.quadraticCurveTo((a1+a2)/2,Math.min(b1,b2)-60,a1,b1+60);stroke('#1c7ed6',7);g.stroke();g.restore()}
   chip(540,300,'interaksi antarruang',C.o,k(2,'@4',.5),52)}},
 {label:'Ringkasan',beats:[
  {say:'Lokasi relatif dilihat dari sekitarnya. Lokasi absolut memakai lintang dan bujur.',uli:'baca',min:5,fx:[['pop','@0'],['pop','@6']]},
  {say:'Indonesia punya tiga zona waktu. Desa dan kota saling berinteraksi.',uli:'sorak',min:4.4,fx:[['pop','@0'],['pop','@6']]}],
  draw(k,t){txt('Ingat!',540,300,92,'#e8590c',k(0,0,.5),'center',700);const L=[[k(0,'@0',.5),'relatif → dilihat dari sekitar','#e8590c'],[k(0,'@6',.5),'absolut → lintang & bujur','#1c7ed6'],[k(1,'@0',.5),'3 zona: WIB, WITA, WIT','#7048e8'],[k(1,'@6',.5),'desa ⇄ kota: interaksi antarruang','#2f9e44']];
   L.forEach(([p,s,c],i)=>popAt(p,540,500+i*200,()=>{softShadow(0,90,440,20,.16);frect(-450,-70,900,140,36,'#fff',c,6);txt(s,0,18,46,'#2b3550',1,'center',700)}))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Perbedaan waktu WIB dan WITA adalah [berapa] jam?',uli:'ide',min:4,fx:[['pop',0],['pop','@3'],['hmm','@7']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,100,'#e8590c',1,'center',700);g.restore()}
   const q=k(0,'@3',.5);popAt(q,320,720,()=>{frect(-150,-110,300,220,30,'#fff','#1c7ed6',6);txt('WIB',0,-30,56,'#1c7ed6',1,'center',700);txt('07.00',0,60,70,'#2b3550',1,'center',700)});popAt(q,760,720,()=>{frect(-150,-110,300,220,30,'#fff','#e67700',6);txt('WITA',0,-30,56,'#e67700',1,'center',700);txt('?',0,60,80,'#2b3550',1,'center',700)});
   qmark(540,1000,110,k(0,'@7',.4),t,'#e8590c');txt('Jawab di soal berikutnya!',540,1200,56,'#2b3550',k(1,.6,1),'center',700);stars(540,330,250,k(1,.2,.5),t)}}]};
VIDS.lokasi7.note=(si,k)=>si===3?{a:1,lines:['lintang: mendatar','bujur: utara–selatan']}:null;
/* ===== Matematika Kelas 7: Bilangan bulat (kapur) ===== */
function nLine(x0,x1,y,mn,mx,p,lab=1,col=C.w){const X=v=>lerp(x0,x1,(v-mn)/(mx-mn));arrow(x0-30,y,x1+40,y,p,col,6);arrow(x1+30,y,x0-40,y,p,col,6);for(let v=mn;v<=mx;v++){const q=clamp(p*1.4-(v-mn)/(mx-mn)*.4);if(q<=0)continue;const big=v%lab===0;line(X(v),y-(big?18:10),X(v),y+(big?18:10),q,v===0?C.y:col,v===0?6:4);if(big)txt(v<0?'−'+(-v):String(v),X(v),y+66,v===0?46:38,v<0?C.p:v>0?C.b:C.y,q,'center')}return X}
function thermo(x,y,h,val,p,lab){popAt(p,x,y,()=>{frect(-26,-h,52,h+20,26,null,C.w,5);fcirc(0,40,44,C.p,C.w,5);const lv=clamp((val+10)/45);frect(-14,-lv*h,28,lv*h+30,14,C.p,null);for(let v=-10;v<=35;v+=5){const yy=-((v+10)/45)*h;line(30,yy,52,yy,1,C.w,3);if(v%10===0)txt(String(v),92,yy+12,32,C.w,1,'center')}txt(lab,0,130,40,C.y,1,'center')})}
VIDS.bulat7={title:'Bilangan Bulat',sub:'Matematika · Kelas 7',uli:'hitung',music:'ceria',theme:'chalk',audio:'vid/bulat7/',unit:{c:'k7',s:'mtk',t:'Bilangan bulat'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Siang di Jakarta, suhunya tiga puluh derajat.',uli:'lambai',min:3.2,fx:[['pop','@3']]},
  {say:'Di puncak Jayawijaya, suhunya bisa [negatif lima] derajat!',uli:'ide',min:3.6,fx:[['pop','@4'],['hmm','@6']]},
  {say:'Bilangan positif, nol, dan negatif disebut [bilangan bulat].',uli:'baca',min:3.6,fx:[['ding','@6']]}],
  draw(k,t){thermo(330,880,520,30,k(0,'@3',.6),'Jakarta');thermo(750,880,520,-5,k(1,'@4',.6),'Jayawijaya');txt('30°',330,300,70,C.y,k(0,'@4',.5),'center');txt('−5°',750,300,70,C.b,k(1,'@5',.5),'center');chip(540,1180,'bilangan bulat',C.y,k(2,'@6',.5),54)}},
 {label:'Garis bilangan',beats:[
  {say:'Nol di tengah. Ke kanan [positif], ke kiri [negatif].',uli:'tulis',min:4,fx:[['chalk',0,1.2],['pop','@5'],['pop','@8']]},
  {say:'Makin ke kiri, bilangannya makin [kecil].',uli:'ide',min:3,fx:[['slide','@0',1.2]]},
  {say:'Negatif sepuluh ada di kiri negatif delapan, jadi [lebih kecil].',uli:'hitung',min:4.4,fx:[['pop','@1'],['pop','@6'],['ding','@8']]}],
  draw(k,t){const X=nLine(110,970,700,-12,12,k(0,0,1.2),4);chip(860,560,'positif →',C.b,k(0,'@5',.5),44);chip(220,560,'← negatif',C.p,k(0,'@8',.5),44);
   const m=k(1,'@0',1.4);if(m>0&&m<1.2){const x=lerp(X(10),X(-11),easeIO(clamp(m)));arrow(lerp(X(10),x,.2),860,x,860,1,C.y,6);txt('makin kecil',540,940,44,C.y,k(1,'@3',.5),'center')}
   const a=k(2,'@1',.5),b=k(2,'@6',.5);if(a>0)popAt(a,X(-10),620,()=>{fcirc(0,0,30,C.p,null)});if(b>0)popAt(b,X(-8),620,()=>{fcirc(0,0,24,C.o,null)});
   txt('−10 < −8',540,1100,90,C.y,k(2,'@8',.5),'center')}},
 {label:'Mengurutkan',beats:[
  {say:'Urutkan: dua, negatif tiga belas, negatif enam, dan sepuluh.',uli:'hitung',min:4.4,fx:[['pop','@1'],['pop','@3'],['pop','@6'],['pop','@8']]},
  {say:'Letakkan di garis bilangan, lalu baca [dari kiri ke kanan].',uli:'tulis',min:4,fx:[['whoosh','@0',1.4],['ding','@6']]}],
  draw(k,t){const X=nLine(110,970,820,-15,15,k(0,0,1),5);const N=[[2,'@1'],[-13,'@3'],[-6,'@6'],[10,'@8']],dr=k(1,'@0',1.6);
   N.forEach(([v,w],i)=>{const p=k(0,w,.5);if(p<=0)return;const u=easeIO(clamp(dr*1.4-i*.12)),x0=180+i*240,y0=420,x1=X(v),y1=740,u0=easeIO(clamp((dr-.04)*1.4-i*.12)),pos=uu=>[lerp(x0,x1,uu),lerp(y0,y1,uu)-Math.sin(uu*Math.PI)*120];const[px,py]=pos(u),[qx,qy]=pos(u0);
    mblur(px-qx,py-qy,()=>popAt(p,px,py,()=>{frect(-62,-46,124,92,18,null,v<0?C.p:C.b,5);txt(v<0?'−'+(-v):String(v),0,18,54,C.w,1,'center')}))});
   txt('−13,  −6,  2,  10',540,1140,76,C.y,k(1,'@6',.6),'center')}},
 {label:'Tanda kali dan bagi',beats:[
  {say:'Saat mengali atau membagi, perhatikan [tandanya].',uli:'ide',min:3.4,fx:[['pop','@4']]},
  {say:'Tanda sama, hasilnya [positif]. Tanda berbeda, hasilnya [negatif].',uli:'tulis',min:4.6,fx:[['chalk','@0',1],['chalk','@5',1]]},
  {say:'Jadi, negatif dua belas dibagi tiga sama dengan [negatif empat].',uli:'hitung',min:4.4,fx:[['chalk','@0',1.4],['tada','@8']]}],
  draw(k,t){const R=[['+','+','+',k(1,'@0',.5)],['−','−','+',k(1,'@2',.5)],['+','−','−',k(1,'@5',.5)],['−','+','−',k(1,'@6',.5)]];
   txt('tanda',540,330,56,C.y,k(0,'@4',.5),'center');R.forEach(([a,b,c,p],i)=>{const y=440+i*110;txt(a,330,y,70,a==='+'?C.b:C.p,p,'center');txt('×',430,y,60,C.w,p,'center');txt(b,530,y,70,b==='+'?C.b:C.p,p,'center');txt('=',630,y,60,C.w,p,'center');txt(c,740,y,80,c==='+'?C.b:C.p,p,'center')});
   txt('−12 : 3 = ',470,1060,88,C.w,k(2,'@0',.6),'center');txt('−4',790,1060,96,C.y,k(2,'@8',.5),'center')}},
 {label:'FPB',beats:[
  {say:'FPB artinya [faktor persekutuan terbesar].',uli:'baca',min:3.4,fx:[['pop','@2']]},
  {say:'Faktor dua puluh empat dan delapan belas yang sama: satu, dua, tiga, dan [enam].',uli:'hitung',min:5.4,fx:[['chalk','@1',1.2],['pop','@9'],['pop','@10'],['pop','@11'],['tada','@13']]}],
  draw(k,t){txt('FPB',540,350,100,C.y,k(0,0,.5),'center');txt('Faktor Persekutuan Terbesar',540,450,48,C.w,k(0,'@2',.6),'center');
   const F1=[1,2,3,4,6,8,12,24],F2=[1,2,3,6,9,18],cm=[1,2,3,6],hw=[k(1,'@9',.4),k(1,'@10',.4),k(1,'@11',.4),k(1,'@13',.4)];txt('24:',130,640,56,C.b,k(1,'@1',.4),'left');txt('18:',130,820,56,C.o,k(1,'@3',.4),'left');
   F1.forEach((v,i)=>{const x=280+i*95,p=k(1,'@1',.2+i*.12);txt(String(v),x,640,50,C.w,p,'center');const ci=cm.indexOf(v);if(ci>=0&&hw[ci]>0)circ(x,622,38,hw[ci],ci===3?C.y:C.g,5)});
   F2.forEach((v,i)=>{const x=280+[0,1,2,4,5,7][i]*95,p=k(1,'@3',.2+i*.12);txt(String(v),x,820,50,C.w,p,'center');const ci=cm.indexOf(v);if(ci>=0&&hw[ci]>0)circ(x,802,38,hw[ci],ci===3?C.y:C.g,5)});
   txt('FPB = 6',540,1080,96,C.y,k(1,'@13',.5),'center')}},
 {label:'KPK',beats:[
  {say:'KPK artinya [kelipatan persekutuan terkecil].',uli:'baca',min:3.4,fx:[['pop','@2']]},
  {say:'Kelipatan empat dan tiga. Yang sama pertama kali adalah [dua belas].',uli:'hitung',min:5,fx:[['chalk','@0',1.6],['tada','@9']]}],
  draw(k,t){txt('KPK',540,350,100,C.y,k(0,0,.5),'center');txt('Kelipatan Persekutuan Terkecil',540,450,46,C.w,k(0,'@2',.6),'center');const s=k(1,'@0',2);
   txt('4:',110,640,56,C.b,k(1,'@0',.4),'left');txt('3:',110,820,56,C.o,k(1,'@3',.4),'left');const XV=v=>250+(v-3)*31;[4,8,12,16,20,24].forEach((v,i)=>{const x=XV(v);txt(String(v),x,640,52,C.w,clamp(s*2-i*.25),'center');if(v===12)circ(x,622,42,k(1,'@9',.5),C.y,6)});
   [3,6,9,12,15,18,21,24].forEach((v,i)=>{const x=XV(v);txt(String(v),x,820,48,C.w,clamp(s*2-i*.2),'center');if(v===12)circ(x,802,42,k(1,'@9',.5),C.y,6)});if(k(1,'@9',.1)>0)line(XV(12),670,XV(12),770,k(1,'@9',.5),C.y,5,[10,8]);
   txt('KPK = 12',540,1080,96,C.y,k(1,'@9',.5),'center')}},
 {label:'Ringkasan',beats:[
  {say:'Di garis bilangan, makin kiri makin kecil. Tanda sama positif, tanda beda negatif.',uli:'baca',min:5.6,fx:[['pop','@0'],['pop','@7']]},
  {say:'FPB faktor sama terbesar. KPK kelipatan sama terkecil.',uli:'sorak',min:4,fx:[['pop','@0'],['pop','@4']]}],
  draw(k,t){txt('Ingat!',540,320,96,C.y,k(0,0,.5),'center');const L=[[k(0,'@0',.5),'makin kiri, makin kecil',C.b],[k(0,'@7',.5),'tanda sama +, tanda beda −',C.p],[k(1,'@0',.5),'FPB: faktor sama terbesar',C.g],[k(1,'@4',.5),'KPK: kelipatan sama terkecil',C.o]];
   L.forEach(([p,s,c],i)=>{txt(s,540,520+i*170,54,C.w,p,'center');line(170,545+i*170,910,545+i*170,p,c,4)})}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! FPB dari dua puluh delapan dan dua puluh adalah [berapa]?',uli:'ide',min:4.2,fx:[['pop',0],['pop','@3'],['hmm','@9']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,360);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,100,C.y,1,'center');g.restore()}txt('FPB (28, 20) = ?',540,760,96,C.w,k(0,'@3',.6),'center');qmark(870,600,110,k(0,'@9',.4),t,C.y);txt('Jawab di soal berikutnya!',540,1120,56,C.w,k(1,.6,1),'center')}}]};
VIDS.bulat7.note=(si,k)=>null;
/* ===== IPA Kelas 7: Hakikat sains dan metode ilmiah (vektor terang) ===== */
function sciRoom(){g.save();rr(g,60,190,960,1110,40);g.clip();blurBg('sciroom',7,()=>{const gr=g.createLinearGradient(0,190,0,1300);gr.addColorStop(0,'#eef7ff');gr.addColorStop(1,'#dbeefe');g.fillStyle=gr;g.fillRect(60,190,960,1110);
  frect(100,330,880,24,8,'#c08552',null);frect(100,600,880,24,8,'#c08552',null);[[150,'#74c0fc'],[260,'#b2f2bb'],[380,'#ffd8a8'],[700,'#d0bfff'],[820,'#ffc9c9']].forEach(([x,c],i)=>{frect(x,230+(i%2)*20,60,100-(i%2)*20,14,c,null);frect(x+10,500,70,100,30,c,null)});frect(60,1060,960,240,0,'#ced4da',null)});
 g.restore();frect(60,190,960,1110,40,null,NV,6)}
function potPlant(x,y,bend,p,t,o={}){popAt(p,x,y,()=>{softShadow(0,100,110,18,.22);g.beginPath();g.moveTo(-70,0);g.lineTo(70,0);g.lineTo(52,100);g.lineTo(-52,100);g.closePath();g.fillStyle='#e8590c';g.fill();stroke(NV,6);g.stroke();frect(-80,-14,160,28,10,'#fd7e14',NV,6);
 const h=o.h||300,b=bend*h*.7,tx=b,ty=-h;g.beginPath();g.moveTo(0,-10);g.quadraticCurveTo(0,-h*.6,tx,ty);stroke('#2f9e44',12);g.stroke();
 [[.35,1],[.6,-1],[.85,1]].forEach(([u,s])=>{const px=b*u*u,py=-10-(h-10)*u;g.save();g.translate(px,py);g.rotate(s*.6+bend*.5);g.beginPath();g.ellipse(s*36,0,40,18,0,0,TAU);g.fillStyle='#51cf66';g.fill();stroke(NV,4);g.stroke();g.restore()});
 g.beginPath();g.ellipse(tx,ty,30,22,bend*.6,0,TAU);g.fillStyle='#69db7c';g.fill();stroke(NV,4);g.stroke()})}
function stepCard(x,y,n,s,p,col,ic){popAt(p,x,y,()=>{softShadow(0,72,380,18,.18);frect(-400,-56,800,112,30,'#fff',col,6);fcirc(-340,0,40,col,null);txt(String(n),-340,20,52,'#fff',1,'center',700);ic&&ic();txt(s,-270,18,48,NV,1,'left',700)})}
function rulerV(x,y,w,p,unit='mm'){popAt(p,x,y,()=>{softShadow(0,60,w/2,14,.2);frect(-w/2,-40,w,80,8,'#ffe066',NV,5);for(let i=0;i<=w/12;i++){const xx=-w/2+12+i*12;if(xx>w/2-10)break;line(xx,-40,xx,i%10===0?0:i%5===0?-14:-24,1,NV,i%10===0?4:2)}})}
function caliper(x,y,s,p,open,t){popAt(p,x,y,()=>{g.scale(s,s);softShadow(0,120,300,20,.2);frect(-300,-30,600,60,8,'#ced4da',NV,5);for(let i=0;i<46;i++)line(-280+i*12,-30,-280+i*12,i%10===0?0:i%5===0?-10:-18,1,NV,2);
 frect(-300,-30,40,200,6,'#adb5bd',NV,5);g.beginPath();g.moveTo(-300,-30);g.lineTo(-300,-150);g.lineTo(-270,-150);g.lineTo(-262,-30);g.closePath();g.fillStyle='#adb5bd';g.fill();stroke(NV,5);g.stroke();
 const vx=-250+open;frect(vx,-46,180,92,10,'#74c0fc',NV,5);for(let i=0;i<=10;i++)line(vx+20+i*13,46,vx+20+i*13,i%5===0?20:30,1,NV,2);frect(vx,-30,40,200,6,'#4dabf7',NV,5);g.beginPath();g.moveTo(vx,-30);g.lineTo(vx+8,-150);g.lineTo(vx+30,-150);g.lineTo(vx+40,-30);g.closePath();g.fillStyle='#4dabf7';g.fill();stroke(NV,5);g.stroke()})}
function micrometer(x,y,s,p,t){popAt(p,x,y,()=>{g.scale(s,s);softShadow(0,150,260,20,.2);g.beginPath();g.moveTo(-200,-60);g.quadraticCurveTo(-210,130,0,130);g.quadraticCurveTo(140,130,140,60);g.lineTo(100,60);g.quadraticCurveTo(100,90,0,90);g.quadraticCurveTo(-170,90,-160,-60);g.closePath();g.fillStyle='#868e96';g.fill();stroke(NV,5);g.stroke();
 frect(-196,-70,30,40,4,'#ced4da',NV,4);frect(-150,-66,140,32,6,'#dee2e6',NV,4);frect(80,-40,60,80,6,'#ced4da',NV,4);frect(10,-60,120,80,10,'#4dabf7',NV,5);for(let i=0;i<8;i++)line(20+i*14,-60,20+i*14,20,1,'#1c7ed6',2);frect(130,-50,90,60,14,'#339af0',NV,5)})}
function scaleKg(x,y,p){popAt(p,x,y,()=>{softShadow(0,80,130,18,.2);frect(-120,-20,240,90,20,'#e9ecef',NV,5);frect(-90,-50,180,30,10,'#adb5bd',NV,4);frect(-50,10,100,40,8,'#0b7285',null);txt('1,00',0,42,32,'#c3fae8',1,'center',700)})}
function stopwatch(x,y,p,t){popAt(p,x,y,()=>{softShadow(0,110,90,16,.2);frect(-16,-120,32,30,6,'#868e96',NV,4);fcirc(0,0,90,'#fff',NV,6);for(let i=0;i<12;i++){const a=i*TAU/12;line(Math.cos(a)*70,Math.sin(a)*70,Math.cos(a)*80,Math.sin(a)*80,1,NV,3)}const a=t*TAU/4-Math.PI/2;line(0,0,Math.cos(a)*64,Math.sin(a)*64,1,'#e03131',5);fcirc(0,0,8,NV,null);txt('s',0,130,40,NV,1,'center',700)})}
VIDS.ilmiah7={title:'Metode Ilmiah',sub:'IPA · Kelas 7',uli:'eksperimen',music:'sains',theme:'vector',audio:'vid/ilmiah7/',unit:{c:'k7',s:'ipa',t:'Hakikat sains dan metode ilmiah'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Tanaman di dekat jendela tumbuh [miring]. Kenapa, ya?',uli:'teropong',min:3.6,fx:[['pop','@0'],['hmm','@6']]},
  {say:'Ilmuwan menjawab pertanyaan seperti ini dengan [metode ilmiah].',uli:'ide',min:3.8,fx:[['ding','@6']]}],
  draw(k,t){sciRoom();g.save();rr(g,60,190,960,1110,40);g.clip();const gr=g.createLinearGradient(100,0,600,0);gr.addColorStop(0,'rgba(255,224,102,.55)');gr.addColorStop(1,'rgba(255,224,102,0)');g.fillStyle=gr;g.beginPath();g.moveTo(60,300);g.lineTo(60,800);g.lineTo(640,1060);g.lineTo(640,700);g.closePath();g.fill();g.restore();
   frect(70,300,60,520,10,'#a5d8ff',NV,6);sun(200,330,50,t);potPlant(600,960,-.55*ease(k(0,0,1.6)),k(0,0,.5),t);qmark(830,520,110,k(0,'@6',.4),t,'#e8590c');chip(540,1220,'metode ilmiah',C.b,k(1,'@6',.5),52)}},
 {label:'Langkah metode ilmiah',beats:[
  {say:'Pertama, [rumuskan masalah]: mengapa tanaman tumbuh miring?',uli:'tulis',min:4,fx:[['pop','@1']]},
  {say:'Lalu [buat hipotesis]: tanaman tumbuh ke arah cahaya.',uli:'ide',min:3.6,fx:[['pop','@1']]},
  {say:'Uji dengan [percobaan], lalu catat datanya.',uli:'eksperimen',min:3.6,fx:[['pop','@2']]},
  {say:'Analisis datanya, lalu tarik [kesimpulan].',uli:'hitung',min:3.4,fx:[['pop','@0'],['tada','@4']]}],
  draw(k,t){const S5=[['Rumuskan masalah',k(0,'@1',.5),'#e8590c'],['Buat hipotesis',k(1,'@1',.5),'#f59f00'],['Lakukan percobaan',k(2,'@2',.5),'#2f9e44'],['Analisis data',k(3,'@0',.5),'#1c7ed6'],['Tarik kesimpulan',k(3,'@4',.5),'#7048e8']];
   S5.forEach(([s,p,c],i)=>stepCard(540,330+i*150,i+1,s,p,c));const ex=k(2,'@2',.6)*(1-k(3,0,.5));if(ex>0){g.save();g.globalAlpha=ex;potPlant(330,1130,0,1,t,{h:150});potPlant(760,1130,-.6*ease(k(2,'@3',2)),1,t,{h:150});txt('gelap',330,1260,36,NV,1,'center',700);txt('cahaya dari kiri',760,1260,36,NV,1,'center',700);g.restore()}
   if(k(3,0,.1)>0)popAt(k(3,0,.5),540,1150,()=>{frect(-200,-90,400,180,20,'#fff',NV,5);[[0,40],[1,90],[2,150]].forEach(([i,h])=>frect(-140+i*100,70-h,60,h,6,'#4dabf7',null));line(-170,70,170,70,1,NV,4)})}},
 {label:'Besaran dan satuan',beats:[
  {say:'Dalam percobaan, kita [mengukur]. Hasil ukur punya satuan.',uli:'hitung',min:3.8,fx:[['pop','@3']]},
  {say:'Satuan SI: panjang [meter], massa [kilogram], waktu [sekon].',uli:'baca',min:4.6,fx:[['pop','@3'],['pop','@5'],['pop','@7']]}],
  draw(k,t){sciRoom();chip(540,300,'mengukur',C.o,k(0,'@3',.5),52);rulerV(540,560,700,k(1,'@2',.5));txt('meter (m)',540,680,52,NV,k(1,'@3',.5),'center',700);
   scaleKg(300,900,k(1,'@4',.5));txt('kilogram (kg)',300,1060,44,NV,k(1,'@5',.5),'center',700);stopwatch(780,900,k(1,'@6',.5),t);txt('sekon (s)',780,1060,44,NV,k(1,'@7',.5),'center',700)}},
 {label:'Mengubah satuan',beats:[
  {say:'Dua koma lima kilometer sama dengan berapa meter?',uli:'hitung',min:3.6,fx:[['pop','@0'],['hmm','@6']]},
  {say:'Satu kilometer sama dengan seribu meter. Jadi, [dua ribu lima ratus] meter.',uli:'hitung',min:5,fx:[['slide','@0',1.6],['tada','@9']]}],
  draw(k,t){const U=['km','hm','dam','m'],st=k(1,'@0',1.8);U.forEach((u,i)=>{const x=200+i*230,y=420+i*150;popAt(k(0,0,.4+i*.1),x,y,()=>{frect(-90,-50,180,100,20,i===0||i===3?'#ffe8cc':'#fff',NV,5);txt(u,0,18,52,NV,1,'center',700)});
    if(i<3){const q=clamp(st*3-i);if(q>0){arrow(x+60,y+60,x+170,y+100,q,'#e8590c',6);txt('×10',x+150,y+40,36,'#e8590c',q,'center',700)}}});
   txt('2,5 km = ',420,1060,80,NV,k(0,'@0',.5),'center',700);txt('2.500 m',800,1060,84,'#e8590c',k(1,'@9',.5),'center',700);chip(540,1200,'1 km = 1.000 m',C.b,k(1,'@4',.5),46)}},
 {label:'Alat ukur panjang',beats:[
  {say:'Penggaris teliti sampai [satu milimeter].',uli:'baca',min:3,fx:[['pop','@0']]},
  {say:'[Jangka sorong] lebih teliti: nol koma satu milimeter.',uli:'teropong',min:3.8,fx:[['slide','@0',1.2]]},
  {say:'[Mikrometer sekrup] paling teliti: nol koma nol satu milimeter.',uli:'teropong',min:4.2,fx:[['pop','@0']]}],
  draw(k,t){sciRoom();rulerV(540,360,760,k(0,0,.5));chip(540,460,'penggaris · 1 mm',C.o,k(0,'@4',.5),42);
   caliper(560,720,1.1,k(1,'@0',.5),lerp(40,160,easeIO(k(1,'@0',1.4))),t);chip(540,880,'jangka sorong · 0,1 mm',C.b,k(1,'@0',.5),42);
   micrometer(560,1110,.9,k(2,'@0',.5),t);chip(540,1250,'mikrometer sekrup · 0,01 mm',C.p,k(2,'@0',.5),42)}},
 {label:'Ringkasan',beats:[
  {say:'Metode ilmiah: masalah, hipotesis, percobaan, analisis, kesimpulan.',uli:'baca',min:4.6,fx:[['pop','@0']]},
  {say:'Satuan SI: meter, kilogram, sekon. Jangka sorong teliti nol koma satu milimeter.',uli:'sorak',min:5.4,fx:[['pop','@0'],['pop','@6']]}],
  draw(k,t){sciRoom();txt('Ingat!',540,300,92,'#e8590c',k(0,0,.5),'center',700);const L=[[k(0,'@0',.5),'masalah → hipotesis → percobaan','#e8590c'],[k(0,'@0+1',.5),'→ analisis → kesimpulan','#e8590c'],[k(1,'@0',.5),'SI: meter · kilogram · sekon','#1c7ed6'],[k(1,'@6',.5),'jangka sorong: 0,1 mm','#7048e8']];
   L.forEach(([p,s,c],i)=>popAt(p,540,480+i*190,()=>{softShadow(0,86,440,20,.16);frect(-450,-66,900,132,34,'#fff',c,6);txt(s,0,18,46,NV,1,'center',700)}))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Langkah metode ilmiah setelah merumuskan masalah adalah [apa]?',uli:'ide',min:4.2,fx:[['pop',0],['hmm','@8']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,100,'#e8590c',1,'center',700);g.restore()}
   stepCard(540,640,1,'Rumuskan masalah',k(0,'@4',.5),'#e8590c');stepCard(540,800,2,'?',k(0,'@6',.5),'#868e96');qmark(880,800,90,k(0,'@8',.4),t,'#e8590c');txt('Jawab di soal berikutnya!',540,1180,56,NV,k(1,.6,1),'center',700);stars(540,330,250,k(1,.2,.5),t)}}]};
VIDS.ilmiah7.note=(si,k)=>null;
/* ===== Bahasa Indonesia Kelas 7: Jelajah Nusantara — teks deskripsi (krayon/cat air) ===== */
function tobaScene(t,a=1,y0=190,h=1110){if(a<=0)return;g.save();g.globalAlpha*=a;rr(g,60,y0,960,h,40);g.clip();const gr=g.createLinearGradient(0,y0,0,y0+h);gr.addColorStop(0,'#bfe3ff');gr.addColorStop(.5,'#eaf6ff');gr.addColorStop(1,'#d3f0ff');g.fillStyle=gr;g.fillRect(60,y0,960,h);
 fcirc(820,y0+170,60,'#ffe066',null);[[260,y0+150,60],[600,y0+120,46]].forEach(([x,y,r])=>{fcirc(x,y,r,'#fff',null);fcirc(x+r,y+10,r*.8,'#fff',null);fcirc(x-r*.8,y+12,r*.7,'#fff',null)});
 const L=(yb,amp,col,ph)=>{g.beginPath();g.moveTo(60,y0+h);for(let x=60;x<=1020;x+=30)g.lineTo(x,y0+yb+Math.sin(x*.008+ph)*amp+Math.sin(x*.021+ph*2)*amp*.4);g.lineTo(1020,y0+h);g.closePath();g.fillStyle=col;g.fill()};
 L(330,50,'#a5c8e4',1);L(400,40,'#7fb08a',2.2);const ly=y0+520;g.fillStyle='#4dabf7';g.fillRect(60,ly,960,330);for(let i=0;i<14;i++){const x=100+h2(i,3)*880,y=ly+30+h2(i,5)*280,w=40+h2(i,7)*80;line(x+Math.sin(t+i)*10,y,x+w+Math.sin(t+i)*10,y,1,'rgba(255,255,255,.55)',4)}
 g.beginPath();g.ellipse(560,ly+150,230,70,0,Math.PI,TAU);g.fillStyle='#69db7c';g.fill();g.beginPath();g.ellipse(560,ly+150,230,18,0,0,Math.PI);g.fillStyle='#40c057';g.fill();
 const bx=880,by=ly-30;frect(bx-40,by,80,50,4,'#c08552',null);g.beginPath();g.moveTo(bx-70,by);g.quadraticCurveTo(bx,by-40,bx+70,by);g.lineTo(bx+80,by-80);g.quadraticCurveTo(bx,by-40,bx-80,by-80);g.closePath();g.fillStyle='#8d5a2b';g.fill();
 const sx=300+Math.sin(t*.4)*40;g.beginPath();g.moveTo(sx-60,ly+250);g.lineTo(sx+60,ly+250);g.lineTo(sx+40,ly+275);g.lineTo(sx-40,ly+275);g.closePath();g.fillStyle='#e8590c';g.fill();
 g.fillStyle='#8ce99a';g.fillRect(60,ly+330,960,400);g.restore()}
function strip(x,y,w,lab,s,p,col,hi=0){popAt(p,x,y,()=>{softShadow(0,80,w/2,18,.16);frect(-w/2,-70,w,140,22,mixHex('#ffffff','#fff3bf',hi),col,5);chip(-w/2+110,-70,lab,col,1,32);txt(s,-w/2+40,30,38,NV,1,'left',700)})}
function morphWord(a,b,x,y,size,p,col=NV,hcol='#e8590c'){/* huruf berubah: a → b */g.save();g.font=`700 ${size}px ${FONT}`;g.textAlign='center';g.textBaseline='alphabetic';const e=easeIO(clamp(p));g.globalAlpha=1-e;g.fillStyle=col;g.fillText(a,x,y+e*20);g.globalAlpha=e;g.fillStyle=hcol;g.fillText(b,x,y-(1-e)*20);g.restore()}
VIDS.toba7={title:'Jelajah Nusantara: Teks Deskripsi',sub:'Bahasa Indonesia · Kelas 7',uli:'baca',music:'ceria',theme:'krayon',audio:'vid/toba7/',unit:{c:'k7',s:'bindo',t:'Jelajah Nusantara'},scenes:[
 {label:'Bayangkan',beats:[
  {say:'Bayangkan kamu berdiri di tepi [Danau Toba].',uli:'lambai',min:3.4,fx:[['whoosh','@5']]},
  {say:'Bagaimana menceritakannya agar pembaca seolah [melihatnya sendiri]?',uli:'ide',min:4,fx:[['hmm','@6']]}],
  draw(k,t){tobaScene(t,k(0,0,.8));chip(540,1200,'Danau Toba',C.b,k(0,'@5',.5),52);qmark(840,1050,100,k(1,'@6',.4),t,'#e8590c')}},
 {label:'Teks deskripsi',beats:[
  {say:'Teks yang menggambarkan objek secara rinci disebut teks [deskripsi].',uli:'baca',min:4,fx:[['ding','@8']]},
  {say:'Pembaca seakan [melihat], [mendengar], dan [merasakan] sendiri.',uli:'ide',min:4,fx:[['pop','@2'],['pop','@3'],['pop','@5']]}],
  draw(k,t){tobaScene(t,1,190,520);txt('teks deskripsi',540,830,86,'#e8590c',k(0,'@8',.5),'center',700);
   [[250,'@2','melihat',()=>{fcirc(0,0,46,'#ffe066',null);for(let i=0;i<8;i++){const a=i*TAU/8;line(Math.cos(a)*56,Math.sin(a)*56,Math.cos(a)*74,Math.sin(a)*74,1,'#f59f00',6)}}],[540,'@3','mendengar',()=>{for(let i=0;i<3;i++){g.beginPath();g.arc(-30,0,30+i*22,-.8,.8);stroke('#1c7ed6',8);g.stroke()}fcirc(-40,0,18,'#1c7ed6',null)}],[830,'@5','merasakan',()=>{for(let i=0;i<3;i++){g.beginPath();g.moveTo(-60,-30+i*30);g.quadraticCurveTo(0,-50+i*30,60,-30+i*30);stroke('#63e6be',8);g.stroke()}}]].forEach(([x,w,s,ic])=>{popAt(k(1,w,.5),x,1030,()=>{softShadow(0,90,110,16,.18);frect(-120,-90,240,180,30,'#fff',NV,5);g.save();g.translate(0,-20);ic();g.restore();txt(s,0,70,34,NV,1,'center',700)})})}},
 {label:'Struktur',beats:[
  {say:'Strukturnya: [identifikasi], [deskripsi bagian], dan [simpulan atau kesan].',uli:'tulis',min:5,fx:[['pop','@1'],['pop','@2'],['pop','@4']]},
  {say:'Identifikasi: Danau Toba adalah danau vulkanik terbesar di Indonesia.',uli:'baca',min:4.6,fx:[['sparkle',0]]},
  {say:'Deskripsi bagian: di tengahnya ada Pulau Samosir, airnya biru jernih.',uli:'baca',min:4.6,fx:[['sparkle',0]]},
  {say:'Kesan: pemandangan Danau Toba sungguh [menakjubkan].',uli:'sorak',min:3.6,fx:[['tada','@4']]}],
  draw(k,t){const H=[k(1,0,.4)*(1-k(2,0,.3)),k(2,0,.4)*(1-k(3,0,.3)),k(3,0,.4)];
   strip(540,420,900,'identifikasi','Danau Toba: danau vulkanik terbesar.',k(0,'@1',.5),'#e8590c',H[0]);strip(540,680,900,'deskripsi bagian','Ada Pulau Samosir, air biru jernih.',k(0,'@2',.5),'#1c7ed6',H[1]);strip(540,940,900,'simpulan / kesan','Sungguh menakjubkan!',k(0,'@4',.5),'#2f9e44',H[2]);
   for(let i=0;i<2;i++)arrow(540,510+i*260,540,580+i*260,k(0,'@'+(2+i*2),.4),'#868e96',6)}},
 {label:'Kata konkret',beats:[
  {say:'Pakai kata [konkret]: kata yang dapat ditangkap pancaindra.',uli:'ide',min:4,fx:[['pop','@1']]},
  {say:'Contohnya: air biru jernih, angin sejuk, ombak berdebur.',uli:'baca',min:4,fx:[['pop','@1'],['pop','@4'],['pop','@6']]}],
  draw(k,t){tobaScene(t,1,190,560);chip(540,820,'kata konkret',C.o,k(0,'@1',.5),56);[[540,980,'air biru jernih','@1','#1c7ed6'],[300,1120,'angin sejuk','@4','#0ca678'],[780,1120,'ombak berdebur','@6','#7048e8']].forEach(([x,y,s,w,c])=>popAt(k(1,w,.5),x,y,()=>{softShadow(0,60,200,14,.16);frect(-210,-50,420,100,30,'#fff',c,5);txt(s,0,16,44,c,1,'center',700)}))}},
 {label:'Huruf kapital',beats:[
  {say:'Nama geografi ditulis dengan [huruf kapital] di awal setiap kata.',uli:'tulis',min:4.2,fx:[['chalk','@4',1]]},
  {say:'Danau Toba, Pulau Samosir, dan Sumatra Utara.',uli:'baca',min:3.8,fx:[['pop','@0'],['pop','@2'],['pop','@5']]}],
  draw(k,t){const m=k(0,'@4',1.2);morphWord('danau toba','Danau Toba',540,480,110,m);if(m>0){g.save();g.font=`700 110px ${FONT}`;const W=g.measureText('Danau Toba').width,x0=540-W/2,xT=x0+g.measureText('Danau ').width,wD=g.measureText('D').width,wT=g.measureText('T').width;g.globalAlpha=m;[[x0+wD/2],[xT+wT/2]].forEach(([cx])=>{g.beginPath();g.arc(cx,442,64,0,TAU);stroke('#e8590c',6);g.stroke()});g.restore()}
   chip(540,620,'huruf kapital',C.o,k(0,'@4',.5),52);[['Danau Toba','@0',820],['Pulau Samosir','@2',960],['Sumatra Utara','@5',1100]].forEach(([s,w,y])=>wordHi(s,1,540,y,76,k(1,w,.5)))}},
 {label:'Awalan meN-',beats:[
  {say:'Teks deskripsi sering memakai kata berawalan [meN-].',uli:'baca',min:3.6,fx:[['pop','@5']]},
  {say:'Pukul menjadi [memukul]. Tulis menjadi [menulis].',uli:'tulis',min:4,fx:[['slide','@0'],['slide','@3']]},
  {say:'Huruf p, t, k, dan s di awal kata dasar [luluh].',uli:'ide',min:3.8,fx:[['sparkle','@8']]}],
  draw(k,t){chip(540,320,'meN-',C.o,k(0,'@5',.5),64);const a=k(1,'@1',1.2),b=k(1,'@4',1.2);txt('pukul',290,560,84,NV,k(1,0,.5),'center',700);arrow(420,540,560,540,k(1,'@1',.5),'#868e96',6);morphWord('pukul','memukul',780,560,84,a);
   txt('tulis',290,760,84,NV,k(1,'@3',.5),'center',700);arrow(420,740,560,740,k(1,'@4',.5),'#868e96',6);morphWord('tulis','menulis',780,760,84,b);
   if(k(2,0,.1)>0){['p','t','k','s'].forEach((c,i)=>popAt(k(2,'@'+(1+i),.4),240+i*200,1020,()=>{fcirc(0,0,64,'#fff3bf','#e8590c',6);txt(c,0,24,72,'#e8590c',1,'center',700);if(k(2,'@8',.3)>0){g.save();g.globalAlpha=k(2,'@8',.5);line(-50,50,50,-50,1,'#e03131',8);g.restore()}}));chip(540,1180,'luluh',C.p,k(2,'@8',.5),52)}}},
 {label:'Ringkasan',beats:[
  {say:'Teks deskripsi: identifikasi, deskripsi bagian, dan kesan.',uli:'baca',min:4.2,fx:[['pop','@0']]},
  {say:'Pakai kata konkret, kapital untuk nama geografi, dan awalan meN- dengan tepat.',uli:'sorak',min:5,fx:[['pop','@1'],['pop','@4'],['pop','@9']]}],
  draw(k,t){txt('Ingat!',540,300,92,'#e8590c',k(0,0,.5),'center',700);const L=[[k(0,'@0',.5),'identifikasi → bagian → kesan','#e8590c'],[k(1,'@1',.5),'kata konkret: tertangkap pancaindra','#1c7ed6'],[k(1,'@4',.5),'Nama Geografi: Kapital','#2f9e44'],[k(1,'@9',.5),'meN- + p,t,k,s → luluh','#7048e8']];
   L.forEach(([p,s,c],i)=>popAt(p,540,480+i*190,()=>{softShadow(0,86,440,20,.16);frect(-450,-66,900,132,34,'#fff',c,6);txt(s,0,16,44,NV,1,'center',700)}))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Kata dasar sapu diberi awalan meN- menjadi [apa]?',uli:'ide',min:4,fx:[['pop',0],['pop','@3'],['hmm','@8']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,100,'#e8590c',1,'center',700);g.restore()}txt('meN- + sapu = ?',540,740,96,NV,k(0,'@3',.6),'center',700);qmark(880,580,110,k(0,'@8',.4),t,'#e8590c');txt('Jawab di soal berikutnya!',540,1180,56,NV,k(1,.6,1),'center',700);stars(540,330,250,k(1,.2,.5),t)}}]};
VIDS.toba7.note=(si,k)=>null;
/* ===== Bahasa Inggris Kelas 7: The Beginning — perkenalan (kertas guntingan) ===== */
function teen(x,y,s,p,o={}){/* remaja SMP tanpa wajah: putih-biru; putri berkerudung */popAt(p,x,y,()=>{g.scale(s,s);const girl=o.girl;
 if(girl){g.beginPath();g.moveTo(-80,60);g.lineTo(80,60);g.lineTo(110,300);g.lineTo(-110,300);g.closePath();g.fillStyle='#1c3f8c';g.fill()}else{frect(-60,120,50,170,20,'#1c3f8c',null);frect(10,120,50,170,20,'#1c3f8c',null)}
 frect(-72,290,70,26,12,'#343a40',null);frect(2,290,70,26,12,'#343a40',null);frect(-90,-40,180,girl?120:180,40,'#ffffff',null);
 const w=o.wave?Math.sin(S.clock*8)*.3:0;g.save();g.translate(90,-20);g.rotate(o.wave?-2.4+w:-.2);frect(-20,0,40,140,20,'#f1f3f5',null);fcirc(0,146,20,SKIN,null);g.restore();g.save();g.translate(-90,-20);g.rotate(.2);frect(-20,0,40,140,20,'#f1f3f5',null);fcirc(0,146,20,SKIN,null);g.restore();
 if(girl){g.beginPath();g.moveTo(-100,20);g.quadraticCurveTo(-96,-190,0,-190);g.quadraticCurveTo(96,-190,100,20);g.closePath();g.fillStyle='#f8f9fa';g.fill();g.beginPath();g.ellipse(0,-112,48,58,0,0,TAU);g.fillStyle=SKIN;g.fill()}
 else{frect(-16,-62,32,26,8,SKIN,null);fcirc(0,-120,62,SKIN,null);g.beginPath();g.arc(0,-130,64,Math.PI*1.02,Math.PI*1.98);g.lineTo(50,-112);g.quadraticCurveTo(0,-150,-50,-112);g.closePath();g.fillStyle='#212529';g.fill()}})}
function bubbleL(x,y,s,p,col='#1c7ed6',size=52,left){popAt(p,x,y,()=>{g.font=`700 ${size}px ${FONT}`;const w=g.measureText(s).width+70;frect(-w/2,-56,w,112,36,'#fff',col,6);g.beginPath();const d=left?-1:1;g.moveTo(d*20,54);g.lineTo(d*50,104);g.lineTo(d*60,54);g.fillStyle='#fff';g.fill();txt(s,0,18,size,col,1,'center',700)})}
function classRoom(t){ktRoom('rumah',t);g.save();rr(g,60,190,960,1110,40);g.clip();frect(200,240,680,260,16,'#2b8a3e',null);txt('Welcome!',540,400,80,'#fff',1,'center',700);frect(60,1060,960,240,0,'#c08552',null);g.restore()}
VIDS.intro7={title:'Introducing Myself',sub:'Bahasa Inggris · Kelas 7',uli:'lambai',music:'ceria',theme:'kertas',audio:'vid/intro7/',unit:{c:'k7',s:'eng',t:'The Beginning dan perkenalan'},scenes:[
 {label:'Hari pertama',beats:[
  {say:'Hari pertama di SMP. Ayo berkenalan dalam bahasa Inggris!',uli:'lambai',min:3.6,fx:[['pop','@0']]},
  {say:'Sapa dulu: [Hello, good morning]!',uli:'sorak',min:3,fx:[['pop','@2'],['pop','@2+1']]}],
  draw(k,t){classRoom(t);teen(330,850,.85,k(0,0,.5),{wave:k(1,'@2',.1)>0});teen(760,850,.85,k(0,0,.5,.1),{girl:1,wave:k(1,'@2+1',.1)>0});bubbleL(380,560,'Hello! Good morning!',k(1,'@2',.5),'#1c7ed6',44);bubbleL(720,690,'Hi! Good morning!',k(1,'@2+1',.5),'#d6336c',44,1)}},
 {label:'Memperkenalkan diri',beats:[
  {say:'Sebutkan nama: [My name is Rina].',uli:'baca',min:3,fx:[['pop','@2']]},
  {say:'Sebutkan umur: [I am thirteen years old].',uli:'hitung',min:3.4,fx:[['pop','@2']]},
  {say:'Sebutkan asal: [I am from Bima].',uli:'teropong',min:3,fx:[['pop','@2']]}],
  draw(k,t){classRoom(t);teen(760,880,.9,1,{girl:1});[['My name is Rina.','@2',0],['I am 13 years old.','@2',1],['I am from Bima.','@2',2]].forEach(([s,w,b],i)=>bubbleL(400,560+i*170,s,k(b,w,.5),['#d6336c','#e8590c','#2f9e44'][i],50))}},
 {label:'am, is, are',beats:[
  {say:'Perhatikan kata [am], [is], dan [are].',uli:'ide',min:3,fx:[['pop','@2'],['pop','@3'],['pop','@5']]},
  {say:'I memakai [am]. He, she, dan it memakai [is].',uli:'tulis',min:4,fx:[['slide','@0'],['slide','@4']]},
  {say:'You, we, dan they memakai [are].',uli:'tulis',min:3.4,fx:[['slide','@0']]}],
  draw(k,t){const B=[['am',300,'#e8590c',k(0,'@2',.4)],['is',540,'#1c7ed6',k(0,'@3',.4)],['are',780,'#2f9e44',k(0,'@5',.4)]];B.forEach(([s,x,c,p])=>popAt(p,x,420,()=>{frect(-100,-70,200,140,30,c,null);txt(s,0,26,80,'#fff',1,'center',700)}));
   const P=[['I',0,k(1,'@0',.5),300,620],['he',1,k(1,'@4',.5),390,720],['she',1,k(1,'@4+.3',.5),540,780],['it',1,k(1,'@4+.6',.5),690,720],['you',2,k(2,'@0',.5),620,950],['we',2,k(2,'@1',.5),780,1010],['they',2,k(2,'@3',.5),940,950]];
   P.forEach(([s,bi,p,x,y])=>{if(p<=0)return;line(x,y-50,B[bi][1],490,p,B[bi][2],5,[12,10]);popAt(p,x,y,()=>{fcirc(0,0,62,'#fff',B[bi][2],6);txt(s,0,20,48,NV,1,'center',700)})});
   txt('She is from Kalimantan.',540,1200,58,NV,k(1,'@6',.6),'center',700)}},
 {label:'Jawaban singkat',beats:[
  {say:'Ditanya: Are you a student? Jawab dengan [Yes, I am].',uli:'baca',min:4,fx:[['pop','@1'],['pop','@7']]}],
  draw(k,t){classRoom(t);teen(320,880,.85,1);teen(760,880,.85,1,{girl:1});bubbleL(380,600,'Are you a student?',k(0,'@1',.5),'#1c7ed6',46);bubbleL(720,720,'Yes, I am.',k(0,'@7',.5),'#2f9e44',56,1)}},
 {label:'Nama bulan',beats:[
  {say:'Kapan ulang tahunmu? Sebutkan bulannya dalam bahasa Inggris.',uli:'ide',min:3.6,fx:[['pop','@0']]},
  {say:'January, February, March, [April], May, June.',uli:'baca',min:4.6,fx:[['tick',0,3.6]]},
  {say:'July, August, September, October, November, December.',uli:'baca',min:4.6,fx:[['tick',0,3.6],['tada','@5']]}],
  draw(k,t){const M=['January','February','March','April','May','June','July','August','September','October','November','December'];
   M.forEach((m,i)=>{const p=i<6?k(1,'@'+i,.35):k(2,'@'+(i-6),.35);const x=290+(i%2)*500,y=380+Math.floor(i/2)*150;paperNote(x,y,440,110,(i%3-1)*.02,p,()=>{fcirc(-170,0,30,i===3?'#e8590c':'#4dabf7',null);txt(String(i+1),-170,14,36,'#fff',1,'center',700);txt(m,30,16,46,NV,1,'center',700)})});
   if(k(1,'@3',.1)>0){g.save();g.globalAlpha=k(1,'@3',.4);g.beginPath();g.arc(790,530,240,0,TAU);g.restore()}}},
 {label:'Ringkasan',beats:[
  {say:'My name is, I am years old, I am from.',uli:'baca',min:4,fx:[['pop','@0']]},
  {say:'I am, he she it is, you we they are.',uli:'sorak',min:4,fx:[['pop','@0'],['pop','@2'],['pop','@6']]}],
  draw(k,t){txt('Remember!',540,330,92,'#e8590c',k(0,0,.5),'center',700);const L=[[k(0,'@0',.5),'My name is … / I am … years old','#d6336c'],[k(0,'@4',.5),'I am from …','#2f9e44'],[k(1,'@0',.5),'I → am · he, she, it → is','#e8590c'],[k(1,'@6',.5),'you, we, they → are','#1c7ed6']];
   L.forEach(([p,s,c],i)=>paperNote(540,540+i*180,880,130,(i%2?-.01:.01),p,()=>txt(s,0,16,44,c,1,'center',700)))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! He blank from Bima. Isi dengan am, is, atau are?',uli:'ide',min:4.4,fx:[['pop',0],['pop','@1'],['hmm','@10']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);paperNote(540,760,820,220,-.02,k(0,'@1',.5),()=>txt('He ___ from Bima.',0,24,72,NV,1,'center',700));['am','is','are'].forEach((w,i)=>popAt(k(0,'@6',.4+i*.1),300+i*240,1000,()=>{frect(-90,-50,180,100,26,'#fff',['#e8590c','#1c7ed6','#2f9e44'][i],6);txt(w,0,18,56,NV,1,'center',700)}));
   if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('CHALLENGE!',0,0,100,'#e8590c',1,'center',700);g.restore()}qmark(900,620,90,k(0,'@10',.4),t,'#e8590c');txt('Jawab di soal berikutnya!',540,1200,52,NV,k(1,.6,1),'center',700)}}]};
VIDS.intro7.note=(si,k)=>null;
/* ===== Pendidikan Pancasila Kelas 7: Sejarah kelahiran Pancasila (isometrik terang, tanpa tokoh digambar) ===== */
function isoGedung(p){if(p<=0)return;g.save();g.globalAlpha*=clamp(p*1.5);isoShadow(-3,-1.5,6,3,.2);isoBox(-3,-1.5,0,6,3,.25,'#dee2e6',1,{lw:2});isoBox(-2.6,-1.2,.25,5.2,2.2,1.9,'#fff9db',1,{lw:2});
 for(let i=0;i<6;i++)isoExtrude(circPts(-2.3+i*.92,1.35,.12,10),.25,2.15,'#ffffff',1,{sideEdge:0,lw:1.5});isoBox(-2.8,-1.4,2.15,5.6,2.95,.25,'#e9ecef',1,{lw:2});isoCone([[-2.8,-1.4],[2.8,-1.4],[2.8,1.55],[-2.8,1.55]],2.4,[0,.07,3.1],'#c92a2a',1,{lw:2});
 for(let i=0;i<3;i++)isoFace([[-1.6+i*1.3,1.0,.6],[-1.0+i*1.3,1.0,.6],[-1.0+i*1.3,1.0,1.6],[-1.6+i*1.3,1.0,1.6]],'#74c0fc',1,{n:[0,1,0],lw:1.5});g.restore()}
function docCard(x,y,w,h,title,lines,p,col='#8d5a2b',rot=0){popAt(p,x,y,()=>{g.rotate(rot);softShadow(0,h/2+20,w*.45,18,.2);frect(-w/2,-h/2,w,h,10,'#fff8e1',col,5);txt(title,0,-h/2+70,46,col,1,'center',700);lines.forEach((s,i)=>txt(s,-w/2+40,-h/2+140+i*56,34,NV,1,'left',700))})}
function calPage(x,y,d,m,p){popAt(p,x,y,()=>{softShadow(0,170,150,20,.2);frect(-150,-150,300,300,24,'#fff',NV,5);frect(-150,-150,300,80,24,'#e03131',null);frect(-150,-90,300,20,0,'#e03131',null);txt(m,0,-95,44,'#fff',1,'center',700);txt(d,0,90,150,NV,1,'center',700)})}
function roundTable(n,p){if(p<=0)return;g.save();g.globalAlpha*=clamp(p*1.5);isoShadow(-1.8,-1.8,3.6,3.6,.18);for(let i=0;i<n;i++){const a=i*TAU/n,cx=Math.cos(a)*2.3,cy=Math.sin(a)*2.3;if(cx+cy<0)isoBox(cx-.3,cy-.3,0,.6,.6,.5,'#c08552',clamp(p*3-i*.15),{lw:1.5})}
 isoExtrude(circPts(0,0,1.7,32),0,.7,'#8d5a2b',1,{sideEdge:0,lw:2});for(let i=0;i<n;i++){const a=i*TAU/n,cx=Math.cos(a)*2.3,cy=Math.sin(a)*2.3;if(cx+cy>=0)isoBox(cx-.3,cy-.3,0,.6,.6,.5,'#c08552',clamp(p*3-i*.15),{lw:1.5})}g.restore()}
function chainLinks(x,y,n,p,t){for(let i=0;i<n;i++){const q=clamp(p*n*1.2-i);if(q<=0)continue;g.save();g.translate(x+(i-(n-1)/2)*110,y);g.globalAlpha=q;g.beginPath();g.ellipse(0,0,70,40,0,0,TAU);stroke(i%2?'#e03131':'#868e96',16);g.stroke();g.restore()}}
VIDS.lahir7={title:'Sejarah Kelahiran Pancasila',sub:'Pendidikan Pancasila · Kelas 7',uli:'baca',music:'ceria',theme:'iso',audio:'vid/lahir7/',unit:{c:'k7',s:'pancasila',t:'Sejarah kelahiran Pancasila'},scenes:[
 {label:'1 Juni',beats:[
  {say:'Setiap tanggal satu Juni, kita memperingati [Hari Lahir Pancasila].',uli:'lambai',min:3.8,fx:[['pop','@1'],['ding','@5']]},
  {say:'Bagaimana Pancasila lahir? Ayo telusuri [sejarahnya].',uli:'teropong',min:3.2,fx:[['whoosh','@4']]}],
  draw(k,t){calPage(540,620,'1','JUNI',k(0,'@1',.5));chip(540,900,'Hari Lahir Pancasila',C.o,k(0,'@5',.5),52);const tl=k(1,'@4',1.2);if(tl>0){line(140,1120,940,1120,tl,'#868e96',6);[[200,'Mei'],[420,'Juni'],[660,'Agustus'],[880,'1945']].forEach(([x,s],i)=>{const q=clamp(tl*4-i);fcirc(x,1120,12*q,'#e8590c',null);txt(s,x,1180,36,NV,q,'center',700)})}}},
 {label:'BPUPK',beats:[
  {say:'Tahun seribu sembilan ratus empat puluh lima, dibentuk [BPUPK].',uli:'baca',min:3.8,fx:[['pop','@7']]},
  {say:'Sidang pertamanya, dua puluh sembilan Mei sampai satu Juni, membahas [dasar negara].',uli:'tulis',min:5,fx:[['ding','@10']]},
  {say:'Pada satu Juni, Soekarno berpidato dan mengusulkan nama [Pancasila].',uli:'ide',min:4.2,fx:[['tada','@8']]}],
  draw(k,t){setIso(540,700,70);isoFloor(-5,-4,5,5,1);isoGedung(k(0,0,.8));chip(540,300,'BPUPK',C.b,k(0,'@7',.5),56);chip(540,1080,'29 Mei – 1 Juni 1945',C.o,k(1,'@1',.5),44);chip(540,1180,'membahas dasar negara',C.g,k(1,'@10',.5),48);
   if(k(2,0,.1)>0)popAt(k(2,'@8',.5),540,1180,()=>{frect(-300,-60,600,120,30,'#fff','#e8590c',6);txt('1 Juni: “Pancasila”',0,18,52,'#e8590c',1,'center',700)})}},
 {label:'Panitia Sembilan',beats:[
  {say:'Lalu dibentuk [Panitia Sembilan], beranggotakan sembilan tokoh.',uli:'hitung',min:4,fx:[['pop','@2'],['pop','@5']]},
  {say:'Pada dua puluh dua Juni seribu sembilan ratus empat puluh lima, mereka menghasilkan [Piagam Jakarta].',uli:'tulis',min:5.4,fx:[['pop','@12']]}],
  draw(k,t){const sw=easeIO(k(1,'@11',.7));setIso(540,lerp(720,560,sw),70);isoFloor(-4,-4,4,4,1);roundTable(9,k(0,'@2',1.2));chip(540,300,'Panitia Sembilan',C.p,k(0,'@2',.5),52);txt('9',540,1100,110,'#7048e8',k(0,'@5',.4)*(1-sw),'center',700);
   docCard(540,1010,640,360,'Piagam Jakarta',['22 Juni 1945','rumusan dasar negara'],k(1,'@12',.5),'#8d5a2b',-.02)}},
 {label:'Demi persatuan',beats:[
  {say:'Sila pertama Piagam Jakarta kemudian [diubah].',uli:'ide',min:3.4,fx:[['erase','@5',.8]]},
  {say:'Perubahan ini disepakati demi [persatuan bangsa].',uli:'sorak',min:3.6,fx:[['pop','@4'],['tada','@5']]}],
  draw(k,t){docCard(540,560,720,420,'Piagam Jakarta',['1. sila pertama','2. …','3. …'],1,'#8d5a2b');const ch=k(0,'@5',.8);if(ch>0){g.save();g.globalAlpha=ch;frect(206,452,330*ch,52,12,'rgba(255,212,59,.6)',null);g.restore();txt('diubah',700,492,40,'#e03131',ch,'center',700)}
   chainLinks(540,1000,5,k(1,'@4',1),t);chip(540,1170,'persatuan bangsa',C.p,k(1,'@4',.5),54)}},
 {label:'PPKI',beats:[
  {say:'Pada [delapan belas Agustus seribu sembilan ratus empat puluh lima], PPKI menetapkan UUD 1945.',uli:'tulis',min:5.4,fx:[['pop','@1'],['pop','@9']]},
  {say:'Di dalamnya, Pancasila resmi menjadi [dasar negara].',uli:'sorak',min:3.6,fx:[['tada','@5']]}],
  draw(k,t){calPage(320,560,'18','AGUSTUS',k(0,'@1',.5));docCard(760,620,420,480,'UUD 1945',['Pembukaan:','Pancasila','dasar negara'],k(0,'@9',.5),'#c92a2a',.02);chip(540,1000,'PPKI',C.b,k(0,'@8',.5),54);chip(540,1160,'Pancasila = dasar negara',C.o,k(1,'@5',.5),50)}},
 {label:'Ringkasan',beats:[
  {say:'BPUPK membahas dasar negara. Panitia Sembilan menghasilkan Piagam Jakarta.',uli:'baca',min:5,fx:[['pop','@0'],['pop','@4']]},
  {say:'Sila pertama diubah demi persatuan. PPKI menetapkan Pancasila pada delapan belas Agustus.',uli:'sorak',min:5.4,fx:[['pop','@0'],['pop','@6']]}],
  draw(k,t){txt('Ingat!',540,300,92,'#e8590c',k(0,0,.5),'center',700);const L=[[k(0,'@0',.5),'BPUPK → dasar negara (29 Mei–1 Juni)','#1c7ed6'],[k(0,'@4',.5),'Panitia Sembilan → Piagam Jakarta','#7048e8'],[k(1,'@0',.5),'sila pertama diubah → persatuan','#e03131'],[k(1,'@6',.5),'PPKI → 18 Agustus 1945','#e8590c']];
   L.forEach(([p,s,c],i)=>popAt(p,540,480+i*190,()=>{softShadow(0,86,440,20,.16);frect(-460,-66,920,132,34,'#fff',c,6);txt(s,0,16,40,NV,1,'center',700)}))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Sidang pertama BPUPK membahas [apa]?',uli:'ide',min:3.6,fx:[['pop',0],['hmm','@5']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['tick',.1,2],['sparkle',2.2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,100,'#e8590c',1,'center',700);g.restore()}setIso(540,820,46);isoGedung(k(0,'@3',.6));qmark(880,560,110,k(0,'@5',.4),t,'#e8590c');txt('Jawab di soal berikutnya!',540,1200,56,NV,k(1,.6,1),'center',700)}}]};
VIDS.lahir7.note=(si,k)=>null;
/* ===== PAI Kelas 7: Al-Qur'an dan sunah sebagai pedoman (vektor; tanpa gambar nabi/sahabat/malaikat) ===== */
let ARF=0;function arFont(){if(ARF)return;ARF=1;try{if(!document.fonts.check('40px JNaskh')){const f=new FontFace('JNaskh',`url(${(window.JVID_BASE||'')}fonts/naskh.woff)`);f.load().then(x=>document.fonts.add(x)).catch(()=>{})}}catch(e){}}
function arTxt(s,x,y,size,col,p=1){arFont();if(p<=0)return;g.save();g.globalAlpha*=clamp(p*1.5);g.font=`700 ${size}px "JNaskh","Noto Naskh Arabic","Amiri",serif`;g.textAlign='center';g.textBaseline='alphabetic';g.direction='rtl';g.fillStyle=col;g.fillText(s,x,y);g.restore()}
function arParts(parts,x,y,size,p){/* parts: [[teks,warna,alpha]] dari kanan ke kiri, disambung */arFont();if(p<=0)return;g.save();g.globalAlpha*=clamp(p*1.5);g.font=`700 ${size}px "JNaskh","Noto Naskh Arabic","Amiri",serif`;g.textBaseline='alphabetic';g.direction='ltr';g.textAlign='left';const full=parts.map(q=>q[0]).join(''),W=g.measureText(full).width;
 let acc='';parts.forEach(([s,c,a2])=>{const before=g.measureText(acc).width;acc+=s;const after=g.measureText(acc).width;g.save();g.beginPath();g.rect(x+W/2-after-4,y-size*1.3,after-before+8,size*1.8);g.clip();g.globalAlpha*=a2==null?1:a2;g.fillStyle=c;g.direction='rtl';g.textAlign='right';g.fillText(full,x+W/2,y);g.restore()});g.restore()}
function mosqueBg(){g.save();rr(g,60,190,960,1110,40);g.clip();blurBg('mosq',7,()=>{const gr=g.createLinearGradient(0,190,0,1300);gr.addColorStop(0,'#e6fcf5');gr.addColorStop(1,'#fff9db');g.fillStyle=gr;g.fillRect(60,190,960,1110);
  for(let i=0;i<5;i++){const x=150+i*190;g.beginPath();g.moveTo(x-60,620);g.lineTo(x-60,420);g.quadraticCurveTo(x,330,x+60,420);g.lineTo(x+60,620);g.closePath();g.fillStyle='#c3fae8';g.fill()}frect(60,1060,960,240,0,'#d8c9a8',null);for(let i=0;i<8;i++)frect(60+i*130,1060,10,240,0,'#c9b48c',null)});g.restore();frect(60,190,960,1110,40,null,NV,6)}
function mushaf(x,y,s,p,col='#1b6e4f'){popAt(p,x,y,()=>{g.scale(s,s);softShadow(0,150,200,20,.22);g.beginPath();g.moveTo(-200,120);g.lineTo(0,60);g.lineTo(200,120);g.lineTo(170,150);g.lineTo(0,96);g.lineTo(-170,150);g.closePath();g.fillStyle='#a9713e';g.fill();stroke(NV,5);g.stroke();
 frect(-150,-140,300,230,14,col,NV,6);frect(-120,-110,240,170,10,null,'#ffd43b',5);g.save();g.translate(0,-25);for(let i=0;i<2;i++){g.save();g.rotate(i*Math.PI/4);frect(-38,-38,76,76,4,'#ffd43b',null);g.restore()}fcirc(0,0,22,col,null);g.restore()})}
function bookH(x,y,s,p,col,lab){popAt(p,x,y,()=>{g.scale(s,s);softShadow(0,110,150,18,.2);frect(-130,-100,260,200,14,col,NV,6);frect(-130,-100,30,200,8,shadeHex(col,.75),null);frect(-80,-40,180,70,10,'#fff8e1',null);txt(lab,10,8,34,NV,1,'center',700)})}
VIDS.pedoman7={title:"Al-Qur'an dan Sunah",sub:'PAI · Kelas 7',uli:'baca',music:'none',theme:'vector',audio:'vid/pedoman7/',unit:{c:'k7',s:'pai',t:"Al-Qur'an dan sunah sebagai pedoman"},scenes:[
 {label:'Pedoman hidup',beats:[
  {say:'Saat tersesat di jalan, kita butuh [peta] dan [kompas].',uli:'teropong',min:3.6,fx:[['pop','@5'],['pop','@7']]},
  {say:"Dalam hidup, pedoman umat Islam adalah [Al-Qur'an] dan [sunah].",uli:'baca',min:4,fx:[['pop','@6'],['pop','@8']]}],
  draw(k,t){mosqueBg();const sw=easeIO(k(1,0,.7));if(sw<1){g.save();g.globalAlpha=1-sw;popAt(k(0,'@5',.5),360,720,()=>{softShadow(0,170,220,20,.2);frect(-220,-160,440,320,14,'#fff3bf',NV,6);g.beginPath();g.moveTo(-160,80);g.bezierCurveTo(-60,-120,40,140,160,-90);stroke('#e8590c',8);g.setLineDash([16,12]);g.stroke();g.setLineDash([]);fcirc(160,-90,16,'#e03131',null)});
    popAt(k(0,'@7',.5),780,760,()=>{softShadow(0,130,120,18,.2);fcirc(0,0,120,'#fff',NV,7);const a=Math.sin(t*1.3)*.3;g.save();g.rotate(a);g.beginPath();g.moveTo(0,-90);g.lineTo(22,0);g.lineTo(-22,0);g.closePath();g.fillStyle='#e03131';g.fill();g.beginPath();g.moveTo(0,90);g.lineTo(22,0);g.lineTo(-22,0);g.closePath();g.fillStyle='#adb5bd';g.fill();g.restore();txt('U',0,-98,30,NV,1,'center',700)});g.restore()}
   if(sw>0){g.save();g.globalAlpha=sw;mushaf(350,780,1.05,k(1,'@6',.5));bookH(780,820,1,k(1,'@8',.5),'#1c7ed6','Hadis');chip(350,1080,"Al-Qur'an",C.g,k(1,'@6',.5),48);chip(780,1080,'sunah',C.b,k(1,'@8',.5),48);g.restore()}}},
 {label:'Sumber hukum Islam',beats:[
  {say:"Sumber hukum Islam yang [pertama] adalah Al-Qur'an.",uli:'hitung',min:3.6,fx:[['pop','@4']]},
  {say:'Yang [kedua] adalah hadis atau sunah.',uli:'hitung',min:3,fx:[['pop','@1']]},
  {say:'Lalu [ijtihad], yaitu pendapat ulama yang sungguh-sungguh.',uli:'baca',min:4,fx:[['pop','@1']]}],
  draw(k,t){const P=[[540,'1',"Al-Qur'an",'#2f9e44',k(0,'@4',.5),420],[250,'2','Hadis / sunah','#1c7ed6',k(1,'@1',.5),300],[830,'3','Ijtihad','#e8590c',k(2,'@1',.5),220]];
   P.forEach(([x,n,s,c,p,h])=>{if(p<=0)return;const hh=h*ease(clamp(p));softShadow(x,1150,110,20,.2);frect(x-100,1140-hh,200,hh,16,c,NV,6);txt(n,x,1140-hh+90,80,'#fff',p,'center',700);txt(s,x,1140-hh-30,44,NV,p,'center',700)});
   if(k(0,'@4',.1)>0)mushaf(540,560,.55,k(0,'@4',.5))}},
 {label:'Apa itu sunah?',beats:[
  {say:'Sunah adalah [perkataan], [perbuatan], dan [ketetapan] Nabi Muhammad.',uli:'baca',min:4.6,fx:[['pop','@2'],['pop','@3'],['pop','@5']]},
  {say:'Sunah menjelaskan isi Al-Qur\'an, misalnya tata cara salat.',uli:'ide',min:4,fx:[['sparkle','@1']]}],
  draw(k,t){mosqueBg();chip(540,300,'sunah',C.b,k(0,0,.5),58);[[230,'@2','perkataan','#1c7ed6',()=>{frect(-70,-50,140,90,30,'#d0ebff',NV,5);g.beginPath();g.moveTo(-30,38);g.lineTo(-50,70);g.lineTo(0,38);g.fillStyle='#d0ebff';g.fill();[-30,0,30].forEach(a=>fcirc(a,-5,9,NV,null))}],
    [540,'@3','perbuatan','#2f9e44',()=>{[[-30,20],[30,-20]].forEach(([a,b])=>{g.beginPath();g.ellipse(a,b,24,40,.2,0,TAU);g.fillStyle='#b2f2bb';g.fill();stroke(NV,4);g.stroke()})}],
    [850,'@5','ketetapan','#e8590c',()=>{fcirc(0,0,60,'#ffe8cc',NV,5);check(0,0,40,1,'#2f9e44')}]].forEach(([x,w,s,c,ic])=>popAt(k(0,w,.5),x,620,()=>{softShadow(0,150,130,18,.18);frect(-140,-130,280,260,30,'#fff',c,6);g.save();g.translate(0,-30);ic();g.restore();txt(s,0,92,38,NV,1,'center',700)}));
   if(k(1,0,.1)>0){mushaf(330,1020,.5,k(1,0,.5));arrow(470,1020,620,1020,k(1,'@1',.6),'#868e96',8);chip(800,1020,'tata cara salat',C.g,k(1,'@6',.5),40)}}},
 {label:'Alif lam qamariyah',beats:[
  {say:"Saat membaca Al-Qur'an, perhatikan [alif lam].",uli:'baca',min:3.4,fx:[['pop','@4']]},
  {say:'Bertemu huruf [qamariyah], lam dibaca jelas. Contohnya: al-qamar.',uli:'tulis',min:4.6,fx:[['pop','@1'],['ding','@7']]}],
  draw(k,t){arTxt('ال',540,520,200,NV,k(0,'@4',.6));const q=k(1,'@1',.6);if(q>0){fcirc(870,360,60,'#fff3bf','#f59f00',5);fcirc(892,346,52,'#ffffff',null);chip(540,700,'qamariyah: jelas',C.g,q,48);
    {const p2=k(1,'@7',.6);arTxt('الْقَمَر',540,1000,170,NV,p2);if(p2>0){g.save();g.font=`700 170px "JNaskh","Noto Naskh Arabic",serif`;const W=g.measureText('الْقَمَر').width,wa=g.measureText('ا').width,wl=g.measureText('ل').width;g.restore();g.save();g.globalAlpha=clamp(p2*1.5);g.beginPath();g.ellipse(540+W/2-wa-wl*.12,925,wl*.5,108,0,0,TAU);stroke('#2f9e44',7);g.stroke();g.restore()}}txt('al-qamar',540,1130,56,'#2f9e44',k(1,'@7',.6),'center',700)}}},
 {label:'Alif lam syamsiyah',beats:[
  {say:'Bertemu huruf [syamsiyah], lam lebur dan tidak terdengar.',uli:'tulis',min:4,fx:[['pop','@1']]},
  {say:'Contohnya: asy-syams. Huruf syin dibaca [tasydid].',uli:'baca',min:4,fx:[['ding','@1'],['pop','@6']]}],
  draw(k,t){sun(870,360,56,t);chip(540,420,'syamsiyah: lebur',C.o,k(0,'@1',.5),48);const f=k(0,'@6',1);arParts([['ا',NV],['ل',NV,1-f*.75],['شَّمْس','#e8590c']],540,800,180,k(1,'@1',.6)||k(0,'@1',.6));txt('asy-syams',540,940,56,'#e8590c',k(1,'@1',.6),'center',700);chip(540,1100,'ّ = tasydid',C.p,k(1,'@6',.5),48)}},
 {label:'Ringkasan',beats:[
  {say:"Sumber hukum Islam: Al-Qur'an, sunah, lalu ijtihad.",uli:'baca',min:4,fx:[['pop','@0']]},
  {say:'Alif lam qamariyah dibaca jelas. Syamsiyah dibaca lebur.',uli:'sorak',min:4,fx:[['pop','@0'],['pop','@5']]}],
  draw(k,t){txt('Ingat!',540,300,92,'#e8590c',k(0,0,.5),'center',700);const L=[[k(0,'@0',.5),"Al-Qur'an → sunah → ijtihad",'#2f9e44'],[k(0,'@4',.5),'sunah: perkataan, perbuatan, ketetapan','#1c7ed6'],[k(1,'@0',.5),'qamariyah → lam jelas','#2f9e44'],[k(1,'@5',.5),'syamsiyah → lam lebur','#e8590c']];
   L.forEach(([p,s,c],i)=>popAt(p,540,480+i*190,()=>{softShadow(0,86,440,20,.16);frect(-460,-66,920,132,34,'#fff',c,6);txt(s,0,16,42,NV,1,'center',700)}))}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Lam pada an-nur dibaca jelas atau [lebur]?',uli:'ide',min:3.8,fx:[['pop',0],['pop','@3'],['hmm','@6']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya.',uli:'baca',min:2.6,fx:[['tick',.1,2]]}],
  draw(k,t){const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,100,'#e8590c',1,'center',700);g.restore()}arTxt('النُّور',540,820,200,NV,k(0,'@3',.6));txt('an-nur',540,960,56,NV,k(0,'@3',.6),'center',700);qmark(880,600,110,k(0,'@6',.4),t,'#e8590c');txt('Jawab di soal berikutnya!',540,1180,56,NV,k(1,.4,1),'center',700)}}]};
VIDS.pedoman7.note=(si,k)=>null;
/* ===== Informatika Kelas 7: Berpikir komputasional (pixel terang) ===== */
const PXD='#1a1c2c',PXS='rgba(0,0,0,0)';
function pxBg(top='#d0ebff',bot='#fff3bf',fy=1050){pr(60,190,960,fy-190,top);pr(60,fy,960,1300-fy,bot);for(let x=60;x<1020;x+=48)pr(x,fy,24,8,'rgba(0,0,0,.06)')}
function pT(s,x,y,u,col=PXD,al='center',p=1){pxText(s,x,y,u,col,al,p,PXS)}
function pBox(x,y,w,h,col,edge=PXD){pr(x,y,w,h,edge);pr(x+8,y+8,w-16,h-16,col)}
function pBook(x,y,col,rot=0){if(rot){pr(x,y,70,24,PXD);pr(x+4,y+4,62,16,col)}else{pr(x,y,24,70,PXD);pr(x+4,y+4,16,62,col);pr(x+4,y+12,16,4,'#fff')}}
function pShirt(x,y,col){pr(x,y,80,16,col);pr(x+16,y+16,48,48,col);pr(x-8,y,16,28,col);pr(x+72,y,16,28,col);pr(x+36,y,8,8,PXD)}
function pTrash(x,y){pdisk(x,y,20,'#f1f3f5');pr(x-8,y-4,16,4,'#adb5bd')}
function pRobot(x,y,t,p=1){if(p<=0)return;const b=Math.round(Math.sin(t*4))*8;pr(x-60,y-160+b,120,100,'#868e96');pr(x-52,y-152+b,104,84,'#ced4da');pr(x-40,y-136+b,80,40,PXD);const sc=Math.floor(t*6)%10;pr(x-36+sc*7,y-124+b,8,16,'#7bed9f');pr(x-4,y-190+b,8,30,'#868e96');pdisk(x,y-196+b,12,'#ff6b6b');
 pr(x-70,y-56,140,120,'#4dabf7');pr(x-62,y-48,124,104,'#74c0fc');pr(x-100,y-40,30,80,'#868e96');pr(x+70,y-40,30,80,'#868e96');pr(x-50,y+64,36,40,'#495057');pr(x+14,y+64,36,40,'#495057')}
function pPlate(x,y,col='#fff'){pr(x-80,y,160,12,PXD);pr(x-72,y-8,144,16,col);pr(x-60,y-12,120,4,'#dee2e6')}
VIDS.komputasi7={title:'Berpikir Komputasional',sub:'Informatika · Kelas 7',uli:'hitung',music:'chip',theme:'pixel',audio:'vid/komputasi7/',unit:{c:'k7',s:'informatika',t:'Berpikir komputasional'},scenes:[
 {label:'Kamar berantakan',beats:[
  {say:'Kamarmu berantakan! Bagaimana cara merapikannya dengan cepat?',uli:'ide',min:3.8,fx:[['blip','@0'],['blip','@6']]},
  {say:'Pakai cara berpikir [komputasional], seperti cara kerja komputer.',uli:'hitung',min:4,fx:[['blip','@3']]}],
  draw(k,t){pxBg();pBox(120,760,380,180,'#ffa8a8');pr(120,700,90,70,'#fff');[[600,980,'#4dabf7'],[700,1000,'#ff6b6b'],[300,1020,'#7bed9f']].forEach(([x,y,c],i)=>pBook(x,y,c,i%2));pShirt(820,980,'#ffd43b');pShirt(200,1040,'#cc5de8');pdisk(520,1010,30,'#ff922b');pTrash(940,1060);pTrash(420,1080);
   if(k(1,'@3',.1)>0)pRobot(820,760,t,1);hud(()=>{pT('BERANTAKAN!',540,300,9,'#e03131','center',k(0,'@0',.6));pT('BERPIKIR KOMPUTASIONAL',540,420,6,'#1c7ed6','center',k(1,'@3',.8))})}},
 {label:'Dekomposisi',beats:[
  {say:'Langkah satu, [dekomposisi]: pecah masalah besar menjadi bagian kecil.',uli:'hitung',min:4.6,fx:[['blip','@2'],['boom','@5']]},
  {say:'Baju, buku, mainan, dan sampah. Satu per satu jadi mudah.',uli:'tulis',min:4,fx:[['blip','@0'],['blip','@1'],['blip','@2'],['blip','@4']]}],
  draw(k,t){pxBg();const sp=easeIO(k(0,'@5',1));pBox(lerp(340,140,sp),lerp(560,520,sp),lerp(400,180,sp),lerp(260,140,sp),'#ffa8a8');
   const B=[['BAJU','#ffd43b',()=>0,'@0'],['BUKU','#4dabf7',0,'@1'],['MAINAN','#ff922b',0,'@2'],['SAMPAH','#adb5bd',0,'@4']];B.forEach(([s,c,_,w],i)=>{const p=k(1,w,.4);if(p<=0&&sp<1)return;const x=120+(i%2)*440,y=760+Math.floor(i/2)*220,q=Math.max(p,sp>0?clamp(sp*1.5-i*.2):0);if(q<=0)return;pBox(x,y,400,170,c);hud(()=>pT(s,x+200,y+68,6,PXD,'center',q))});
   hud(()=>pT('DEKOMPOSISI',540,320,8,'#e8590c','center',k(0,'@2',.6)))}},
 {label:'Pengenalan pola',beats:[
  {say:'Langkah dua, [pengenalan pola]: cari kesamaan.',uli:'teropong',min:3.6,fx:[['blip','@3']]},
  {say:'Semua buku sama-sama masuk [rak]. Tidak perlu dipikir satu per satu.',uli:'ide',min:4.2,fx:[['rumble','@0',1.2],['blip','@5']]}],
  draw(k,t){pxBg();pr(660,420,300,520,'#a9713e');for(let i=0;i<4;i++)pr(676,540+i*110,268,12,'#8d5a2b');const mv=k(1,'@0',2);const C5=['#4dabf7','#ff6b6b','#7bed9f','#ffd43b','#cc5de8','#ff922b'];
   C5.forEach((c,i)=>{const u=easeIO(clamp(mv*1.6-i*.12)),x0=140+(i%3)*150,y0=760+Math.floor(i/3)*170,x1=700+i*36,y1=560,pos=uu=>[lerp(x0,x1,uu),lerp(y0,y1,uu)-Math.sin(uu*Math.PI)*120],[px,py]=pos(u),[qx,qy]=pos(easeIO(clamp((mv-.05)*1.6-i*.12)));mblur(px-qx,py-qy,()=>pBook(px,py,c))});
   hud(()=>{pT('POLA',540,320,9,'#2f9e44','center',k(0,'@3',.6));pT('SEMUA BUKU KE RAK',540,1180,6,PXD,'center',k(1,'@5',.6))})}},
 {label:'Abstraksi',beats:[
  {say:'Langkah tiga, [abstraksi]: fokus pada hal penting, abaikan yang tidak perlu.',uli:'teropong',min:4.6,fx:[['blip','@3']]},
  {say:'Seperti peta jalur kereta. Hanya stasiun dan jalurnya yang [digambar].',uli:'baca',min:4.4,fx:[['rumble','@0',1]]}],
  draw(k,t){pxBg('#e7f5ff','#e7f5ff');const ab=easeIO(k(1,'@0',1.6));pBox(120,420,840,640,'#f8f9fa');
   if(ab<1){g.save();g.globalAlpha=1-ab;for(let i=0;i<40;i++)pr(140+h2(i,2)*760,440+h2(i,3)*580,30+h2(i,5)*50,30+h2(i,7)*40,['#ffc9c9','#d3f9d8','#d0ebff','#fff3bf'][i%4]);for(let i=0;i<10;i++){pr(140,460+i*60,800,8,'#ced4da');pr(160+i*80,440,8,600,'#ced4da')}g.restore()}
   if(ab>0){g.save();g.globalAlpha=ab;pr(200,740,680,16,'#e03131');pr(520,480,16,520,'#1c7ed6');[[200,748],[360,748],[528,748],[700,748],[880,748],[528,520],[528,980]].forEach(([x,y])=>{pdisk(x,y,26,PXD);pdisk(x,y,16,'#fff')});g.restore()}
   hud(()=>pT('ABSTRAKSI',540,320,8,'#7048e8','center',k(0,'@3',.6)))}},
 {label:'Algoritma',beats:[
  {say:'Langkah empat, [algoritma]: susun langkah yang urut dan logis.',uli:'tulis',min:4.2,fx:[['blip','@3']]},
  {say:'Satu, pungut sampah. Dua, lipat baju. Tiga, rapikan buku. Empat, sapu lantai.',uli:'hitung',min:5.6,fx:[['blip','@0'],['blip','@4'],['blip','@7'],['blip','@10'],['boom','@12']]}],
  draw(k,t){pxBg('#fff9db','#fff9db');const L=[['1 PUNGUT SAMPAH','@0'],['2 LIPAT BAJU','@4'],['3 RAPIKAN BUKU','@7'],['4 SAPU LANTAI','@10']];
   L.forEach(([s,w],i)=>{const p=k(1,w,.4);if(p<=0)return;pBox(160,480+i*170,760,130,['#ffc9c9','#fff3bf','#d0ebff','#d3f9d8'][i]);hud(()=>pT(s,200,525+i*170,6,PXD,'left',p));if(i<3)pr(530,610+i*170,16,40,PXD)});
   if(k(1,'@12',.1)>0)pRobot(860,1240,t,1);hud(()=>pT('ALGORITMA',540,320,8,'#1c7ed6','center',k(0,'@3',.6)))}},
 {label:'Tumpukan (stack)',beats:[
  {say:'Komputer juga menyimpan data. Ada [tumpukan], seperti tumpukan piring.',uli:'ide',min:4.4,fx:[['blip','@6']]},
  {say:'Piring terakhir ditaruh, diambil [pertama]. Terakhir masuk, pertama keluar.',uli:'hitung',min:5,fx:[['blip','@0'],['blip','@4'],['boom','@6']]}],
  draw(k,t){pxBg();const n=Math.floor(clamp(k(0,'@6',1.4))*5);const tk=k(1,'@4',1);for(let i=0;i<5;i++){if(i>=n&&k(1,0,.01)<=0)continue;const top=i===4;let x=540,y=1000-i*44;if(top&&tk>0){x=lerp(540,860,easeIO(tk));y=lerp(y,620,easeIO(tk))}pPlate(x,y,['#fff','#ffe3e3','#e7f5ff','#ebfbee','#fff9db'][i])}
   if(k(0,'@6',.1)>0){pr(520,500,40,140,'#2f9e44');pr(500,620,80,20,'#2f9e44');hud(()=>pT('MASUK',540,450,5,'#2f9e44','center',k(0,'@6',.5)))}
   hud(()=>{pT('STACK / TUMPUKAN',540,320,7,'#e8590c','center',k(0,'@6',.6));pT('TERAKHIR MASUK, PERTAMA KELUAR',540,1180,5,PXD,'center',k(1,'@6',.6))})}},
 {label:'Antrean (queue)',beats:[
  {say:'Ada juga [antrean], seperti antre di kantin.',uli:'teropong',min:3.6,fx:[['blip','@3']]},
  {say:'Yang pertama datang, dilayani [pertama]. Pertama masuk, pertama keluar.',uli:'hitung',min:5,fx:[['blip','@0'],['boom','@5']]}],
  draw(k,t){pxBg();pr(80,560,160,320,'#ffa94d');hud(()=>pT('KANTIN',160,600,4,PXD,'center',1));const mv=k(1,'@0',2.4);
   for(let i=0;i<5;i++){const q=k(0,'@3',.3+i*.15);if(q<=0)continue;const s=Math.max(0,i-Math.floor(mv*2)),done=i<Math.floor(mv*2),x=done?-200:300+s*150+(mv>0&&mv<1?-((mv*2)%1)*150:0);if(x<0)continue;pBox(x,760,120,120,['#4dabf7','#ff6b6b','#7bed9f','#ffd43b','#cc5de8'][i]);hud(()=>pT(String(i+1),x+60,800,7,PXD,'center',q))}
   hud(()=>{pT('QUEUE / ANTREAN',540,320,7,'#1c7ed6','center',k(0,'@3',.6));pT('PERTAMA MASUK, PERTAMA KELUAR',540,1180,5,PXD,'center',k(1,'@5',.6))})}},
 {label:'Ringkasan',beats:[
  {say:'Dekomposisi, pengenalan pola, abstraksi, dan algoritma.',uli:'baca',min:4,fx:[['blip','@0'],['blip','@1'],['blip','@3'],['blip','@5']]},
  {say:'Tumpukan: terakhir masuk pertama keluar. Antrean: pertama masuk pertama keluar.',uli:'sorak',min:5,fx:[['blip','@0'],['blip','@5']]}],
  draw(k,t){pxBg('#f8f9fa','#f8f9fa');const L=[['DEKOMPOSISI','#e8590c','@0',0],['POLA','#2f9e44','@1',0],['ABSTRAKSI','#7048e8','@3',0],['ALGORITMA','#1c7ed6','@5',0],['STACK (LIFO)','#e8590c','@0',1],['QUEUE (FIFO)','#1c7ed6','@5',1]];
   L.forEach(([s,c,w,b],i)=>{const p=k(b,w,.4);if(p<=0)return;pBox(140,300+i*150,800,110,'#fff',c);hud(()=>pT(s,540,338+i*150,5,c,'center',p))})}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Menulis langkah urut membuat nasi goreng adalah contoh [apa]?',uli:'ide',min:4.2,fx:[['blip',0],['blip','@9']]},
  {say:'Pikirkan dulu, lalu jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:2.8,fx:[['blip',.2],['blip',1.2]]}],
  draw(k,t){pxBg();pr(380,760,320,40,'#495057');pdisk(540,720,130,'#495057');pdisk(540,700,110,'#ffd43b');for(let i=0;i<10;i++)pr(470+h2(i,1)*140,640+h2(i,2)*100,16,16,['#e8590c','#7bed9f','#fff'][i%3]);
   hud(()=>{pT('TANTANGAN!',540,330,9,'#e8590c','center',k(0,0,.5));pT('?',860,560,14,'#e8590c','center',k(0,'@9',.4));pT('JAWAB DI SOAL BERIKUTNYA!',540,1180,5,PXD,'center',k(1,.6,1))})}}]};
VIDS.komputasi7.note=(si,k)=>null;
/* ===== Contoh cara baru (17 Des 2026): SATU konsep, pelan, tunjukkan alasannya. Matematika 7: aturan tanda perkalian ===== */
function hopLine(X,y,start,step,n,p,col,lab){/* loncatan di garis bilangan: n kali, tiap loncat 'step' */let pos=start;for(let i=0;i<n;i++){const q=clamp(p*n-i);if(q<=0)break;const a=X(pos),b=X(pos+step),m=(a+b)/2,hh=90;g.save();g.beginPath();const N=24,e=easeIO(q);for(let j=0;j<=N*e;j++){const u=j/N,xx=lerp(a,b,u),yy=y-Math.sin(u*Math.PI)*hh;j?g.lineTo(xx,yy):g.moveTo(xx,yy)}stroke(col,6);g.stroke();g.restore();if(q>=1)txt(lab,m,y-hh-24,42,col,1,'center');pos+=step}
 const u=clamp(p*n),i=Math.min(n-1,Math.floor(u)),f=u>=n?1:u-i,a=X(start+step*i),b=X(start+step*(i+1)),e=easeIO(f);const bx=p<=0?X(start):lerp(a,b,e),by=y-Math.sin(e*Math.PI)*90*(p>0&&u<n?1:0);fcirc(bx,by-26,22,col,null);return start+step*Math.min(n,Math.floor(u+1e-6))}
VIDS.tanda7={title:'Kenapa Negatif × Negatif = Positif?',sub:'Matematika · Kelas 7',uli:'hitung',music:'ceria',theme:'chalk',audio:'vid/tanda7/',unit:{c:'k7',s:'mtk',t:'Bilangan bulat'},scenes:[
 {label:'Pertanyaan',beats:[
  {say:'Kenapa negatif kali negatif hasilnya [positif]?',uli:'ide',min:4.5,fx:[['hmm','@5']]},
  {say:'Jangan dihafal dulu. Ayo kita buktikan, pelan-pelan.',uli:'lambai',min:4.5}],
  draw(k,t){txt('(−3) × (−2) = ?',540,760,110,C.w,k(0,0,.8),'center');qmark(540,1020,140,k(0,'@5',.5),t,C.y)}},
 {label:'Kali artinya loncat',beats:[
  {say:'Tiga kali dua, artinya loncat [tiga kali].',uli:'hitung',min:4.5,fx:[['pop','@5']]},
  {say:'Setiap loncat, dua langkah ke kanan.',uli:'tulis',min:6,fx:[['hop','@0',3]]},
  {say:'Kita sampai di [enam].',uli:'sorak',min:4,fx:[['ding','@3']]}],
  draw(k,t){const X=nLine(110,970,860,-8,8,k(0,0,1),2);txt('3 × 2',540,420,110,C.w,k(0,0,.6),'center');hopLine(X,860,0,2,3,k(1,'@0',4.2),C.b,'+2');txt('= 6',540,560,100,C.y,k(2,'@3',.6),'center')}},
 {label:'Kali negatif',beats:[
  {say:'Sekarang tiga kali [negatif dua].',uli:'hitung',min:4},
  {say:'Tetap loncat tiga kali, tapi dua langkah ke kiri.',uli:'tulis',min:6.5,fx:[['hop','@0',3]]},
  {say:'Kita sampai di [negatif enam].',uli:'ide',min:4,fx:[['ding','@3']]},
  {say:'Jadi, positif kali negatif hasilnya [negatif].',uli:'baca',min:4.5}],
  draw(k,t){const X=nLine(110,970,860,-8,8,1,2);txt('3 × (−2)',540,420,110,C.w,k(0,0,.6),'center');hopLine(X,860,0,-2,3,k(1,'@0',4.6),C.p,'−2');txt('= −6',540,560,100,C.y,k(2,'@3',.6),'center');txt('+ × − = −',540,1120,84,C.p,k(3,'@5',.6),'center')}},
 {label:'Lihat polanya',beats:[
  {say:'Sekarang perhatikan pola ini. Bilangan kiri berkurang satu.',uli:'teropong',min:6,fx:[['chalk',0,2]]},
  {say:'Lihat hasilnya: negatif enam, negatif empat, negatif dua, nol. Setiap baris [naik dua].',uli:'hitung',min:8,fx:[['pop','@5'],['pop','@7'],['pop','@9'],['pop','@10'],['ding','@14']]},
  {say:'Kalau polanya diteruskan, negatif satu kali negatif dua hasilnya berapa? [Coba tebak dulu].',uli:'ide',min:8,fx:[['hmm','@12'],['tick','@12+.5',2.5]]},
  {say:'Naik dua lagi: [dua]! Lalu empat, lalu enam.',uli:'sorak',min:6.5,fx:[['tada','@3'],['pop','@6'],['pop','@8']]}],
  draw(k,t){const R=[['3','−6'],['2','−4'],['1','−2'],['0','0'],['−1','2'],['−2','4'],['−3','6']];
   R.forEach(([a,r],i)=>{const y=300+i*125;const show=i<4?k(0,0,.5+i*.15):i===4?k(2,'@0',.5):k(3,i===5?'@6':'@8',.5);if(show<=0)return;const neg=a.startsWith('−');txt(a,260,y,78,neg?C.p:C.b,show,'right');txt('× (−2) =',540,y,64,C.w,show,'center');
    const rv=i<4?k(1,'@'+[5,7,9,10][i],.5):i===4?k(3,'@3',.5):show;if(i===4&&rv<=0)txt('?',820,y,86,C.y,show*(.6+.4*Math.sin(t*4)),'left');else txt(r,820,y,86,i>=4?C.g:C.y,rv,'left');
    if(i>0&&rv>0&&(i<4||i>=4)){const pa=i<4?k(1,'@14',.5):rv;txt('+2',990,y-62,40,C.g,pa,'center')}})}},
 {label:'Kesimpulan',beats:[
  {say:'Jadi, negatif kali negatif hasilnya [positif]. Bukan hafalan, tapi kelanjutan pola.',uli:'ide',min:7,fx:[['tada','@4']]},
  {say:'Ingat: tanda [sama], hasilnya positif. Tanda [beda], hasilnya negatif.',uli:'tulis',min:7,fx:[['chalk','@2',1],['chalk','@7',1]]}],
  draw(k,t){txt('(−3) × (−2) = 6',540,450,96,C.g,k(0,'@4',.6),'center');const p=k(1,'@2',.6),q=k(1,'@7',.6);txt('tanda sama',300,720,58,C.w,p,'center');txt('→  +',740,720,80,C.b,p,'center');txt('+ × +    − × −',540,820,52,C.w,p,'center');
   txt('tanda beda',300,1000,58,C.w,q,'center');txt('→  −',740,1000,80,C.p,q,'center');txt('+ × −    − × +',540,1100,52,C.w,q,'center')}},
 {label:'Coba sendiri',beats:[
  {say:'Sekarang coba sendiri: negatif empat kali negatif lima. [Berapa]?',uli:'ide',min:8,fx:[['pop','@0'],['tick','@8+.4',3]]},
  {say:'Tanda sama, jadi positif. Empat kali lima, [dua puluh]!',uli:'sorak',min:6,fx:[['tada','@7']]},
  {say:'Di soal berikutnya, kamu pasti bisa. Ayo, mulai!',uli:'sorak',min:3.5,fx:[['sparkle',.4]]}],
  draw(k,t){txt('(−4) × (−5) = ',470,700,96,C.w,k(0,'@0',.6),'center');const r=k(1,'@7',.5);if(r<=0)qmark(880,640,100,k(0,'@8',.4),t,C.y);else txt('20',880,700,110,C.g,r,'center');txt('tanda sama → +',540,900,64,C.b,k(1,'@0',.6),'center');txt('Jawab di soal berikutnya!',540,1150,56,C.w,k(2,0,.8),'center')}}]};
VIDS.tanda7.note=(si,k)=>null;
/* ===== PJOK Kelas 7: Lari jarak pendek — SATU konsep: start jongkok (cara baru: pelan, ada jeda) ===== */
const RP={stand:{hx:0,hy:-180,ta:0,L:[0,0],R:[0,0],A:[8,-4],B:[-8,4]},
 bersedia:{hx:-10,hy:-110,ta:70,L:[60,-35],R:[-15,-90],A:[0,0],B:[0,0]},
 siap:{hx:0,hy:-160,ta:100,L:[45,-40],R:[-20,-60],A:[0,0],B:[0,0]},
 dorong:{hx:40,hy:-150,ta:50,L:[80,-10],R:[-40,-40],A:[60,140],B:[-60,-20]},
 lariA:{hx:0,hy:-172,ta:20,L:[60,-10],R:[-30,-70],A:[-45,15],B:[45,130]},
 lariB:{hx:0,hy:-172,ta:20,L:[-30,-70],R:[60,-10],A:[45,130],B:[-45,15]}};
function poseMix(a,b,u){const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>lerp(v,b[k][i],u)):lerp(a[k],b[k],u);return o}
function runnerJ(P){/* titik sendi (satuan dunia), arah hadap kanan */const d=a=>[Math.sin(a*Math.PI/180),Math.cos(a*Math.PI/180)],hip=[P.hx,P.hy],[tx,ty]=d(180-P.ta),sh=[hip[0]+tx*-120*-1*0+Math.sin(P.ta*Math.PI/180)*120,hip[1]-Math.cos(P.ta*Math.PI/180)*120],
 leg=L=>{const k=[hip[0]+d(L[0])[0]*90,hip[1]+d(L[0])[1]*90];return[k,[k[0]+d(L[1])[0]*90,k[1]+d(L[1])[1]*90]]},arm=A=>{const e=[sh[0]+d(A[0])[0]*70,sh[1]+d(A[0])[1]*70];return[e,[e[0]+d(A[1])[0]*66,e[1]+d(A[1])[1]*66]]},
 hd=[hip[0]+Math.sin(P.ta*Math.PI/180)*162,hip[1]-Math.cos(P.ta*Math.PI/180)*162];void tx;void ty;return{hip,sh,hd,L:leg(P.L),R:leg(P.R),A:arm(P.A),B:arm(P.B)}}
function runner(x,y,s,P,a=1){/* pelari dilihat dari samping, tanpa wajah: kaus & celana olahraga, rambut, kepala polos */if(a<=0)return;const J=runnerJ(P),T=([px,py])=>[x+px*s,y+py*s];g.save();g.globalAlpha*=a;g.lineCap='round';g.lineJoin='round';
 const seg=(pts,col,w)=>{g.beginPath();pts.map(T).forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));g.strokeStyle=NV;g.lineWidth=(w+8)*s;g.stroke();g.strokeStyle=col;g.lineWidth=w*s;g.stroke()};
 seg([J.sh,...J.B],'#d9a066',22);seg([J.hip,...J.R],'#d9a066',28);seg([J.hip,J.R[0]],'#1c3f8c',34);seg([[J.R[1][0],J.R[1][1]],[J.R[1][0]+16,J.R[1][1]]],'#343a40',20);
 seg([J.hip,J.sh],'#e03131',56);seg([J.hip,...J.L],'#d9a066',28);seg([J.hip,J.L[0]],'#1c3f8c',34);seg([[J.L[1][0],J.L[1][1]],[J.L[1][0]+16,J.L[1][1]]],'#343a40',20);seg([J.sh,...J.A],'#d9a066',22);seg([J.sh,J.A[0]],'#e03131',26);
 const[hx,hy]=T(J.hd);fcirc(hx,hy,30*s,'#d9a066',NV,4*s);g.beginPath();g.arc(hx,hy,31*s,Math.PI*.95+P.ta*Math.PI/360,Math.PI*1.95+P.ta*Math.PI/360);g.fillStyle='#212529';g.fill();g.restore();return{T,J}}
function trackBg(t,startX=420){g.save();rr(g,60,190,960,1110,40);g.clip();blurBg('stadion',7,()=>{const gr=g.createLinearGradient(0,190,0,800);gr.addColorStop(0,'#a5d8ff');gr.addColorStop(1,'#e7f5ff');g.fillStyle=gr;g.fillRect(60,190,960,700);
  for(let r=0;r<4;r++){g.fillStyle=['#868e96','#adb5bd','#ced4da','#dee2e6'][r];g.fillRect(60,560+r*70,960,70);for(let i=0;i<40;i++)fcirc(80+i*26+(r%2)*13,590+r*70,9,['#ff8787','#74c0fc','#ffd43b','#69db7c'][(i+r)%4],null)}g.fillStyle='#51cf66';g.fillRect(60,840,960,60)});
 g.fillStyle='#e8673c';g.fillRect(60,900,960,400);g.fillStyle='#f08060';g.fillRect(60,900,960,16);for(let i=0;i<3;i++)g.fillRect(60,1000+i*110,960,6);g.fillStyle='#fff';g.fillRect(60,1086,960,8);
 if(startX){g.fillStyle='#fff';g.fillRect(startX,905,14,395)}g.restore();frect(60,190,960,1110,40,null,NV,6)}
function lbl(x,y,tx,ty,s,p,col='#2b3550'){if(p<=0)return;line(x,y,tx,ty,p,col,4);fcirc(x,y,8,col,null);chip(tx,ty,s,col===NV?C.b:C.o,p,40)}
VIDS.sprint7={title:'Start Jongkok Lari Jarak Pendek',sub:'PJOK · Kelas 7',uli:'sorak',music:'ceria',theme:'vector',audio:'vid/sprint7/',unit:{c:'k7',s:'pjok',t:'Lari jarak pendek'},scenes:[
 {label:'Kunci di start',beats:[
  {say:'Lari jarak pendek disebut juga [sprint]. Jaraknya pendek, jadi setiap detik sangat berarti.',uli:'lambai',min:6,fx:[['pop','@4']]},
  {say:'Kuncinya ada di awal lari: [start] yang tepat.',uli:'ide',min:4.5,fx:[['ding','@6']]}],
  draw(k,t){trackBg(t,900);const run=k(0,'@0',4.5),x=lerp(200,760,run),fr=(Math.sin(t*9)+1)/2;mblurAt(tt=>[lerp(200,760,clamp((tt-(t-run*4.5))/4.5)),0],t,()=>{});runner(x,1090,1.25,poseMix(RP.lariA,RP.lariB,fr));
   chip(540,330,'sprint',C.o,k(0,'@4',.5),58);stopwatch(880,420,k(0,'@9',.5),t);chip(540,450,'start yang tepat',C.b,k(1,'@6',.5),50)}},
 {label:'Kenapa jongkok?',beats:[
  {say:'Sprinter memakai [start jongkok].',uli:'teropong',min:4,fx:[['pop','@2']]},
  {say:'Badan rendah, kaki menekan tanah, lalu mendorong kuat [ke depan].',uli:'ide',min:6.5,fx:[['slide','@7',1.2]]}],
  draw(k,t){trackBg(t,610);runner(420,1090,1.35,RP.siap);chip(540,330,'start jongkok',C.o,k(0,'@2',.5),58);const pu=k(1,'@4',.8),fw=k(1,'@7',1);
   if(pu>0){arrow(300,980,300,1080,pu,'#e03131',10);txt('tekan',300,960,40,'#e03131',pu,'center',700)}if(fw>0)arrow(620,880,940,880,fw,'#2f9e44',14);txt('dorong',780,840,48,'#2f9e44',fw,'center',700)}},
 {label:'1. Bersedia',beats:[
  {say:'Aba-aba pertama: [bersedia].',uli:'baca',min:4,fx:[['pop','@2']]},
  {say:'Lutut kaki belakang menempel di tanah. Kedua tangan di tanah, tepat di belakang garis.',uli:'tulis',min:8,fx:[['pop','@4'],['pop','@11']]},
  {say:'Perhatikan: tangan [tidak menyentuh] garis start.',uli:'ide',min:5,fx:[['hmm','@3']]}],
  draw(k,t){trackBg(t,610);const u=easeIO(k(0,'@2',2)),P=poseMix(RP.stand,RP.bersedia,u),{T,J}=runner(360,1090,1.35,P);chip(540,330,'1 · BERSEDIA',C.o,k(0,'@2',.5),60);
   const[kx,ky]=T(J.R[0]);lbl(kx,ky,250,780,'lutut di tanah',k(1,'@4',.5));const[hx2,hy2]=T(J.A[1]);lbl(hx2,hy2+10,760,760,'tangan di belakang garis',k(1,'@11',.5),NV);
   const w=k(2,'@3',.5);if(w>0){g.save();g.globalAlpha=w*(.6+.4*Math.sin(t*4));frect(598,880,40,420,8,null,'#e03131',6);g.restore()}}},
 {label:'2. Siap',beats:[
  {say:'Aba-aba kedua: [siap].',uli:'baca',min:4,fx:[['pop','@2']]},
  {say:'Lutut belakang diangkat. Pinggul naik, sedikit lebih tinggi dari [bahu].',uli:'tulis',min:8,fx:[['slide','@0',1.6],['pop','@9']]},
  {say:'Pandangan ke bawah, badan tenang, siap mendorong.',uli:'ide',min:5}],
  draw(k,t){trackBg(t,610);const u=easeIO(k(1,'@0',2)),P=poseMix(RP.bersedia,RP.siap,u),{T,J}=runner(360,1090,1.35,P);chip(540,330,'2 · SIAP',C.o,k(0,'@2',.5),60);
   const q=k(1,'@9',.6);if(q>0){const[hx,hy]=T(J.hip),[sx,sy]=T(J.sh);g.save();g.setLineDash([16,12]);line(140,hy,960,hy,q,'#e03131',5);line(140,sy,960,sy,q,'#1c7ed6',5);g.restore();chip(220,hy-40,'pinggul',C.p,q,38);chip(880,sy+44,'bahu',C.b,q,38)}}},
 {label:'3. Ya!',beats:[
  {say:'Aba-aba ketiga: [ya], atau bunyi pistol.',uli:'sorak',min:4,fx:[['boom','@2']]},
  {say:'Dorong kuat ke depan. Langkah pertama [pendek dan cepat], badan masih condong.',uli:'tulis',min:8,fx:[['whoosh','@0'],['hop','@6',2]]},
  {say:'Lalu badan tegak perlahan, dan lari secepatnya sampai garis finis.',uli:'sorak',min:5.5,fx:[['whoosh',0,2]]}],
  draw(k,t){trackBg(t,610);const d=k(1,'@0',1),r=k(2,0,4.5);let P=d<1?poseMix(RP.siap,RP.dorong,easeIO(d)):poseMix(RP.lariA,RP.lariB,(Math.sin(t*9)+1)/2);if(d>=1&&r<=0)P=poseMix(RP.dorong,RP.lariA,clamp((t%1)));
   const x=360+easeIO(d)*60+(d>=1?k(1,'@6',2.5)*120:0)+r*700,vx=r>0&&r<1?140:d>0&&d<1?60:0;mblur(vx,0,()=>runner(x,1090,1.35,P));chip(540,330,'3 · YA!',C.o,k(0,'@2',.5),60);if(k(1,'@6',.1)>0&&r<=0)chip(540,460,'langkah pendek & cepat',C.g,k(1,'@6',.5),46)}},
 {label:'Coba ingat',beats:[
  {say:'Coba ingat: urutan aba-abanya apa saja? [Pikirkan dulu].',uli:'ide',min:8,fx:[['hmm','@5'],['tick','@5+.4',3]]},
  {say:'Bersedia, siap, ya!',uli:'sorak',min:5,fx:[['pop','@0'],['pop','@1'],['tada','@2']]}],
  draw(k,t){trackBg(t,610);[['bersedia',RP.bersedia,'@0'],['siap',RP.siap,'@1'],['ya!',RP.dorong,'@2']].forEach(([s,P,w],i)=>{const p=k(1,w,.5);if(p<=0){if(k(0,'@5',.1)>0)qmark(240+i*300,700,90,1,t,'#e8590c');return}g.save();g.globalAlpha=p;runner(200+i*300,1090,.75,P);g.restore();chip(240+i*300,560,(i+1)+'. '+s,C.o,p,42)})}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Start yang dipakai untuk lari jarak pendek adalah start [apa]?',uli:'ide',min:6,fx:[['pop',0],['tick','@10',2]]},
  {say:'Jawab di soal berikutnya. Ayo, mulai!',uli:'sorak',min:3,fx:[['sparkle',.4]]}],
  draw(k,t){trackBg(t,610);runner(360,1090,1.35,RP.siap,.35);const s=k(0,0,.4);if(s>0){g.save();g.translate(540,330);g.scale(pop(s),pop(s));txt('TANTANGAN!',0,0,100,'#e8590c',1,'center',700);g.restore()}txt('start … ?',540,560,90,NV,k(0,'@3',.5),'center',700);qmark(860,520,100,k(0,'@10',.4),t,'#e8590c');txt('Jawab di soal berikutnya!',540,720,52,NV,k(1,0,.8),'center',700)}}]};
VIDS.sprint7.note=(si,k)=>null;
/* ===== Seni Rupa Kelas 7: Menggambar — SATU konsep: gelap-terang dengan arsir (krayon, cara baru) ===== */
function hatchA(cx,cy,r,p,dens,ang=-.8,clipFn,side=1){/* arsir: garis sejajar, makin rapat makin gelap; hanya di sisi jauh dari cahaya */if(p<=0)return;g.save();g.beginPath();clipFn?clipFn():g.arc(cx,cy,r,0,TAU);g.clip();const gap=lerp(26,8,dens),n=Math.ceil(r*4/gap);
 for(let i=0;i<n;i++){const q=clamp(p*n/ (n*.7)-i/(n*.7)*.85);if(q<=0)continue;const o=-r*2+i*gap,x1=cx+o,y1=cy-r*1.5,L=r*3;const sx=x1+Math.cos(ang)*0,dx=Math.sin(-ang)*L,dy=Math.cos(ang)*L;
  const mx=sx+dx*.5;if(side&&mx<cx-r*.15)continue;line(sx,y1,sx+dx*q,y1+dy*q,1,'#495057',3)}g.restore()}
/* arsir pensil sungguhan: garis hanya digambar di tempat yang gelap menurut arah cahaya. Lapis 1-2 searah (renggang lalu rapat), lapis 3-4 menyilang untuk yang paling gelap. */
const ARSC={};
function arsirB(id,x0,y0,w,h,gelap,path,p,o={}){if(p<=0)return;let L=ARSC[id];if(!L){L=ARSC[id]=[];const gp=o.gap||11,D=Math.hypot(w,h)/2,cx=x0+w/2,cy=y0+h/2;(o.lapis||[[-.86,0,.30],[-.86,.5,.50],[.62,0,.66],[.62,.5,.80]]).forEach(([a,of,amb],li)=>{const ux=Math.cos(a),uy=Math.sin(a);for(let d=-D+of*gp,n=0;d<=D;d+=gp,n++){let S0=null;const jit=(hash(n*3.7+li*11)-.5)*.07;for(let e=-D;e<=D+5;e+=5){const x=cx-uy*d+ux*e,y=cy+ux*d+uy*e,on=e<=D&&x>=x0&&x<=x0+w&&y>=y0&&y<=y0+h&&gelap(x,y)>amb+jit;if(on){if(!S0)S0=[li,(d+D)/(2*D),[]];S0[2].push([x+Math.sin(e*.05+n)*.9,y+Math.cos(e*.043+n)*.9])}else if(S0){if(S0[2].length>2)L.push(S0);S0=null}}}})}
 const nl=Math.max(...L.map(q=>q[0]))+1;g.save();g.beginPath();path();g.clip();g.lineCap='round';g.lineJoin='round';g.strokeStyle=o.col||'#3b4148';for(const[li,q,T]of L){const z=clamp((p*nl-li-q*.86)/.14);if(z<=0)continue;g.globalAlpha=(o.al||.8)*(li>1?.82:1);g.lineWidth=o.w||3.1;g.beginPath();const n=Math.max(2,Math.round(T.length*z));for(let i=0;i<n;i++)i?g.lineTo(T[i][0],T[i][1]):g.moveTo(T[i][0],T[i][1]);g.stroke()}g.restore()}
/* gelapnya permukaan bola: cahaya dari kiri atas (s=1) atau kanan atas (s=-1), ada pantulan tipis di tepi */
function gelapBola(cx,cy,rx,ry,s=1){return(x,y)=>{const u=(x-cx)/rx,v=(y-cy)/ry,q=u*u+v*v,z=Math.sqrt(Math.max(0,1-q)),d=-.60*s*u-.62*v+.50*z;return clamp(.80-d*.86-(q>.80?(q-.80)*.9:0))}}
function apelP(x,y,r){g.moveTo(x,y-r*.75);g.bezierCurveTo(x+r*.9,y-r*1.2,x+r*1.25,y-r*.1,x+r*.8,y+r*.6);g.bezierCurveTo(x+r*.5,y+r*1.02,x+r*.16,y+r*.98,x,y+r*.88);g.bezierCurveTo(x-r*.16,y+r*.98,x-r*.5,y+r*1.02,x-r*.8,y+r*.6);g.bezierCurveTo(x-r*1.25,y-r*.1,x-r*.9,y-r*1.2,x,y-r*.75)}
function apelArsir(x,y,r,p,s=1){const G=gelapBola(x,y+r*.02,r*1.04,r*.98,s);arsirB('apel'+x+s,x-r*1.2,y-r*1.1,r*2.4,r*2.2,(a,b)=>Math.min(1,G(a,b)+.55*Math.max(0,1-Math.hypot((a-x)/(r*.34),(b-y+r*.70)/(r*.17)))),()=>apelP(x,y,r),p);if(p>0){g.save();g.globalAlpha=clamp(p*3);g.beginPath();g.moveTo(x-r*.30,y-r*.79);g.quadraticCurveTo(x,y-r*.56,x+r*.30,y-r*.79);stroke('#495057',4);g.stroke();g.restore()}}
/* bayangan jatuh di meja: paling pekat dekat benda */
function bayangArsir(x,y,rx,ry,p,s=1){arsirB('byg'+x+s,x-rx,y-ry,rx*2,ry*2,(a,b)=>{const q=((a-x)/rx)**2+((b-y)/ry)**2;return q>1?0:clamp(.86-.42*(s*(a-x)/rx+1)/2-.18*q)},()=>g.ellipse(x,y,rx,ry,0,0,TAU),p,{gap:9,lapis:[[0,0,.3],[0,.5,.52],[-.6,0,.66]]})}
function appleArt(x,y,r,p,o={}){popAt(p,x,y,()=>{g.beginPath();apelP(0,0,r);g.closePath();g.fillStyle=o.col||'#fff';g.fill();stroke('#495057',5);g.stroke();g.beginPath();g.moveTo(0,-r*.68);g.quadraticCurveTo(r*.01,-r*.95,r*.12,-r*1.16);stroke('#7a4a2a',9);g.stroke();
 g.beginPath();g.moveTo(r*.05,-r*.92);g.quadraticCurveTo(r*.28,-r*1.32,r*.72,-r*1.16);g.quadraticCurveTo(r*.46,-r*.80,r*.05,-r*.92);g.closePath();g.fillStyle=o.leaf||'#fff';g.fill();stroke('#495057',4);g.stroke();g.beginPath();g.moveTo(r*.05,-r*.92);g.quadraticCurveTo(r*.36,-r*1.06,r*.66,-r*1.14);stroke('#868e96',3);g.stroke()})}
function lampL(x,y,p,t){popAt(p,x,y,()=>{line(0,-260,0,-120,1,'#495057',8);g.beginPath();g.moveTo(-70,-40);g.lineTo(70,-40);g.lineTo(40,-120);g.lineTo(-40,-120);g.closePath();g.fillStyle='#ffd43b';g.fill();stroke('#495057',5);g.stroke();fcirc(0,-30,22,'#fff3bf',null)})}
function rays(x,y,tx,ty,p){if(p<=0)return;g.save();g.globalAlpha=.5*clamp(p);for(let i=-2;i<=2;i++){const a=Math.atan2(ty-y,tx-x)+i*.12;line(x,y,x+Math.cos(a)*420*ease(clamp(p)),y+Math.sin(a)*420*ease(clamp(p)),1,'#fcc419',6,[18,14])}g.restore()}
function paperSheet(){g.save();rr(g,90,240,900,1020,20);g.fillStyle='#fffdf6';g.fill();g.restore();frect(90,240,900,1020,20,null,'#ced4da',4)}
VIDS.arsir7={title:'Gelap-Terang dengan Arsir',sub:'Seni Rupa · Kelas 7',uli:'tulis',music:'ceria',theme:'krayon',audio:'vid/arsir7/',unit:{c:'k7',s:'seni',t:'Menggambar'},scenes:[
 {label:'Kenapa terlihat bulat?',beats:[
  {say:'Dua gambar ini sama-sama lingkaran.',uli:'teropong',min:4,fx:[['pop','@0'],['pop','@3']]},
  {say:'Tapi kenapa gambar kanan terlihat seperti bola yang [bulat]? Coba pikirkan dulu.',uli:'ide',min:8,fx:[['hmm','@7'],['tick','@9',2.5]]}],
  draw(k,t){paperSheet();popAt(k(0,'@0',.5),300,700,()=>{fcirc(0,0,150,'#fff',null);g.beginPath();g.arc(0,0,150,0,TAU);stroke('#495057',5);g.stroke()});popAt(k(0,'@3',.5),780,700,()=>{fcirc(0,0,150,'#fff',null);g.beginPath();g.arc(0,0,150,0,TAU);stroke('#495057',5);g.stroke()});
   {const q=k(0,'@3+0.3',2.2);if(q>0){arsirB('bola',630,550,300,300,gelapBola(780,700,150,150),()=>g.arc(780,700,150,0,TAU),q)}bayangArsir(808,864,150,24,q)}qmark(540,1020,110,k(1,'@7',.4),t,'#e8590c')}},
 {label:'Alam benda',beats:[
  {say:'Gambar benda mati, seperti buah dan vas, disebut gambar [alam benda].',uli:'baca',min:6,fx:[['chalk',0,1.6],['ding','@9']]},
  {say:'Kita akan menggambar apel, lalu membuatnya terlihat [bervolume].',uli:'tulis',min:5}],
  draw(k,t){paperSheet();line(140,890,940,890,k(0,0,.6),'#868e96',4);appleArt(420,830,140,k(0,0,.6));popAt(k(0,'@3',.6),740,790,()=>{g.beginPath();g.moveTo(-60,190);g.lineTo(60,190);g.quadraticCurveTo(130,60,60,-60);g.lineTo(40,-150);g.lineTo(-40,-150);g.lineTo(-60,-60);g.quadraticCurveTo(-130,60,-60,190);g.closePath();g.fillStyle='#fff';g.fill();stroke('#495057',5);g.stroke()});chip(540,420,'alam benda',C.o,k(0,'@9',.5),56)}},
 {label:'Lihat arah cahaya',beats:[
  {say:'Pertama, lihat arah cahaya. Lampunya ada di [kiri atas].',uli:'teropong',min:6,fx:[['pop','@6']]},
  {say:'Bagian apel mana yang paling gelap? [Coba tebak dulu].',uli:'ide',min:8,fx:[['hmm','@4'],['tick','@6',2.5]]},
  {say:'Benar: bagian yang [jauh dari cahaya], yaitu sisi kanan bawah. Bayangannya jatuh ke kanan.',uli:'sorak',min:8,fx:[['ding','@3'],['pop','@11']]}],
  draw(k,t){paperSheet();line(140,890,940,890,1,'#868e96',4);lampL(220,520,k(0,'@6',.6),t);rays(240,500,560,800,k(0,'@6',1.2));const r2=k(2,'@3',.6);
   if(r2>0){g.save();g.globalAlpha=r2*.5;g.beginPath();g.ellipse(690,960,190,32,0,0,TAU);g.fillStyle='#868e96';g.fill();g.restore()}appleArt(560,830,140,1);if(k(1,'@6',.1)>0&&r2<=0)qmark(820,700,100,1,t,'#e8590c');
   if(r2>0){g.save();g.globalAlpha=r2;g.beginPath();g.arc(560,830,150,-.6,2.2);stroke('#e8590c',10);g.stroke();g.restore();chip(690,590,'jauh dari cahaya → gelap',C.o,r2,38);chip(790,1060,'bayangan',C.b,k(2,'@11',.5),40)}}},
 {label:'Arsir',beats:[
  {say:'Untuk membuat bagian gelap, kita pakai [arsir]: garis-garis yang dibuat berjajar.',uli:'tulis',min:7,fx:[['chalk','@3',3]]},
  {say:'Lihat tiga kotak ini. Makin rapat garisnya, makin [gelap].',uli:'hitung',min:8,fx:[['chalk','@2',2.4],['ding','@8']]},
  {say:'Garis bisa juga disilang, namanya [arsir silang], untuk bagian paling gelap.',uli:'ide',min:7,fx:[['chalk','@2',1.6]]}],
  draw(k,t){paperSheet();chip(540,330,'arsir',C.o,k(0,'@3',.5),60);const box=(x,dens,p,cross)=>{frect(x-110,480,220,220,10,'#fff','#adb5bd',4);const R=()=>g.rect(x-108,482,216,216),gp=lerp(34,11,dens);arsirB('ktk'+x,x-110,480,220,220,()=>1,R,p,{gap:gp,lapis:[[-.8,0,0]]});if(cross)arsirB('ktkS'+x,x-110,480,220,220,()=>1,R,cross,{gap:gp,lapis:[[.8,0,0]]})};
   const b=k(1,'@2',2.4);if(k(0,'@3',.1)>0){box(270,.15,clamp(b*3),0);box(540,.5,clamp(b*3-1),0);box(810,.85,clamp(b*3-2),k(2,'@2',1.6))}
   txt('renggang',270,760,40,'#495057',clamp(b*3),'center',700);txt('rapat',540,760,40,'#495057',clamp(b*3-1),'center',700);txt('sangat rapat',810,760,40,'#495057',clamp(b*3-2),'center',700);
   if(k(1,'@8',.1)>0){const gr=g.createLinearGradient(160,0,920,0);gr.addColorStop(0,'#f1f3f5');gr.addColorStop(1,'#343a40');g.fillStyle=gr;g.fillRect(160,860,760,50);txt('terang',200,960,40,'#868e96',1,'left',700);txt('gelap',880,960,40,'#343a40',1,'right',700)}
   chip(810,1060,'arsir silang',C.p,k(2,'@2',.5),44)}},
 {label:'Mengarsir apel',beats:[
  {say:'Sekarang arsir apel di sisi kanan, mulai renggang di tengah, makin rapat ke pinggir.',uli:'tulis',min:9,fx:[['chalk','@0',6]]},
  {say:'Tambahkan bayangan di meja. Apel pun terlihat [bervolume]!',uli:'sorak',min:6,fx:[['chalk','@0',1.6],['tada','@7']]}],
  draw(k,t){paperSheet();line(140,890,940,890,1,'#868e96',4);lampL(220,520,1,t);bayangArsir(680,960,200,34,k(1,'@0',1.6));
   appleArt(560,830,140,1);apelArsir(560,830,140,k(0,'@0',6));chip(540,420,'bervolume',C.g,k(1,'@7',.5),56)}},
 {label:'Coba sendiri',beats:[
  {say:'Kalau lampu dipindah ke [kanan atas], bagian mana yang diarsir? Pikirkan dulu.',uli:'ide',min:8,fx:[['whoosh','@0'],['tick','@9',2.5]]},
  {say:'Sisi [kiri bawah], karena jauh dari cahaya.',uli:'sorak',min:5.5,fx:[['tada','@1']]},
  {say:'Tantangan! Teknik gelap-terang dengan garis disebut apa? Jawab di soal berikutnya.',uli:'sorak',min:6,fx:[['pop',0]]}],
  draw(k,t){paperSheet();line(140,890,940,890,1,'#868e96',4);lampL(860,520,k(0,0,.5),t);rays(840,500,520,800,k(0,'@2',1));const r=k(1,'@1',1.4);bayangArsir(400,960,200,34,r,-1);appleArt(520,830,140,1);
   if(r>0){apelArsir(520,830,140,r,-1)}else if(k(0,'@9',.1)>0)qmark(280,700,100,1,t,'#e8590c');
   if(k(2,0,.1)>0){txt('TANTANGAN!',540,1110,80,'#e8590c',k(2,0,.5),'center',700);txt('gelap-terang dengan garis = … ?',540,1200,44,'#495057',k(2,'@3',.5),'center',700)}}}]};
VIDS.arsir7.note=(si,k)=>null;
/* ===== pecahan7: kenapa penyebut disamakan (kertas, metode baru) ===== */
function papan(){frect(80,230,920,1060,34,'#fffaf0','#e9d8c0',4)}
function pita(x,y,w,h,n,fill,p,o={}){/* pita kertas dibagi n bagian; fill bagian pertama berwarna; o.cut: garis potong tambahan (membagi tiap bagian jadi 2); o.gone: indeks bagian yang diangkat (0..1 o.lift) */
 if(p<=0)return;g.save();g.globalAlpha*=clamp(p*1.5);const pw=w/n,col=o.col||'#f08c00',emp='#ffffff';
 for(let i=0;i<n;i++){let dx=0,dy=0;if(o.gone!==undefined&&i===o.gone){const L=ease(clamp(o.lift||0));dy=-(o.ly||110)*L;dx=40*L;if(o.fade)g.globalAlpha=clamp(1-o.fade)}
  frect(x+i*pw+dx,y+dy,pw,h,i===0?10:0,i<fill?col:emp,'#495057',4);g.globalAlpha=clamp(p*1.5)}
 if(o.cut>0)for(let i=0;i<n;i++){const cx=x+i*pw+pw/2;line(cx,y-14,cx,y-14+(h+28)*ease(clamp(o.cut*n-i)),1,'#c92a2a',5,[12,10])}
 g.restore()}
function pitaLbl(a,b,x,y,p,col){frac(a,b,x,y,64,col||C.w,p)}
VIDS.pecahan7={title:'Kenapa Penyebut Harus Disamakan?',sub:'Matematika · Kelas 7',uli:'hitung',music:'ceria',theme:'kertas',audio:'vid/pecahan7/',unit:{c:'k7',s:'mtk',t:'Bilangan rasional'},scenes:[
 {label:'Soal pita',beats:[
  {say:'Rani punya pita sepanjang [tiga per empat] meter.',uli:'lambai',min:6,fx:[['pop','@3']]},
  {say:'Ia memakai [satu per delapan] meter untuk menghias kado. Berapa sisa pitanya?',uli:'ide',min:7,fx:[['pop','@2']]},
  {say:'Coba tebak dulu. Apakah jawabannya [dua per empat]?',uli:'ide',min:8,fx:[['hmm','@4'],['tick','@6',2.5]]}],
  draw(k,t){papan();txt('Pita Rani',540,340,46,'#868e96',k(0,0,.5),'center',700);pita(120,470,840,130,4,3,k(0,'@3',.6));pitaLbl(3,4,540,700,k(0,'@3',.8),'#e8590c');
   txt('dipakai',400,920,44,'#495057',k(1,'@2',.5),'left',700);pita(120,840,105,130,1,1,k(1,'@2',.6),{col:'#1c7ed6'});pitaLbl(1,8,300,860,k(1,'@2',.8),'#1c7ed6');
   const q=k(2,'@4',.5);if(q>0){txt('3 − 1 = 2  →  2/4 ?',540,1150,54,'#495057',q,'center',700);qmark(880,1110,70,q,t,'#e8590c')}}},
 {label:'Ukurannya beda',beats:[
  {say:'Lihat baik-baik potongannya. Satu per empat adalah potongan [besar].',uli:'teropong',min:7,fx:[['pop','@5']]},
  {say:'Satu per delapan adalah potongan [kecil], hanya setengahnya.',uli:'teropong',min:7,fx:[['pop','@1']]},
  {say:'Potongan yang ukurannya [berbeda] tidak bisa langsung dikurangkan. Jadi dua per empat itu salah.',uli:'ide',min:9,fx:[['erase','@8']]}],
  draw(k,t){papan();const a=k(0,'@5',.6),b=k(1,'@1',.6);
   pita(330,480,420,190,1,1,a);pitaLbl(1,4,540,770,a,'#e8590c');txt('besar',870,595,46,'#e8590c',a,'center',700);
   pita(330,920,210,190,1,1,b,{col:'#1c7ed6'});pitaLbl(1,8,435,1200,b,'#1c7ed6');txt('kecil',720,1035,46,'#1c7ed6',b,'center',700);
   if(b>0){line(540,900,540,1140,b,'#868e96',3,[10,10])}
   const c=k(2,'@8',.5);if(c>0){txt('3 − 1 = 2  →  2/4',540,350,48,'#495057',1,'center',700);cross(680,335,60,c)}}},
 {label:'Samakan ukurannya',beats:[
  {say:'Caranya: potong setiap bagian seperempat menjadi [dua] bagian sama besar.',uli:'tulis',min:8,fx:[['slide','@2',2.4]]},
  {say:'Sekarang pitanya terbagi delapan. Yang berwarna ada [enam] potong kecil.',uli:'hitung',min:8,fx:[['ding','@7']]},
  {say:'Jadi tiga per empat [sama panjang] dengan enam per delapan. Pitanya tidak berubah!',uli:'ide',min:8,fx:[['ding','@9']]}],
  draw(k,t){papan();const c=k(0,'@2',2.4);txt(k(1,0,.1)>0?'sesudah dipotong':'sebelum dipotong',540,330,42,'#868e96',1,'center',700);
   if(k(1,0,.1)<=0){pita(120,400,840,150,4,3,1,{cut:c});pitaLbl(3,4,540,640,1,'#e8590c')}
   else{pita(120,400,840,150,8,6,1);const cn=k(1,'@7',1.2);for(let i=0;i<6;i++)if(cn*6>i)txt(String(i+1),120+105*i+52,500,44,'#fff',1,'center',700);pitaLbl(6,8,540,640,1,'#e8590c')}
   const e=k(2,'@9',.6);if(e>0){pita(120,860,840,110,4,3,e);pita(120,1010,840,110,8,6,e);txt('=',540,1220,70,'#2b8a3e',e,'center',700);pitaLbl(3,4,380,1190,e,'#e8590c');pitaLbl(6,8,700,1190,e,'#e8590c')}}},
 {label:'Baru dikurangkan',beats:[
  {say:'Sekarang ukurannya sudah sama. Ada enam potong kecil, dipakai [satu] potong.',uli:'hitung',min:8,fx:[['whoosh','@9']]},
  {say:'Sisanya [lima] potong kecil. Jadi sisa pita Rani lima per delapan meter.',uli:'sorak',min:8,fx:[['tada','@2']]}],
  draw(k,t){papan();const L=k(0,'@9',1.2);pita(120,440,840,150,8,6,1,{gone:5,lift:L});
   if(L>0)txt('dipakai',800,300,40,'#1c7ed6',L,'center',700);
   const r=k(1,'@2',.8);if(r>0){for(let i=0;i<5;i++)txt(String(i+1),172+105*i,540,44,'#fff',clamp(r*5-i),'center',700)}
   expr([['f',[6,8],250,k(0,'@3',.6),'#e8590c'],['t','−',380,k(0,'@9',.5)],['f',[1,8],510,k(0,'@9',.6),'#1c7ed6'],['t','=',640,r],['f',[5,8],780,r,'#2b8a3e']],820,80);
   if(r>0)check(540,1120,70,k(1,'@2+1',.5))}},
 {label:'Aturannya',beats:[
  {say:'Jadi ingat: sebelum menambah atau mengurangi pecahan, samakan dulu [penyebutnya].',uli:'ide',min:9,fx:[['ding','@9']]},
  {say:'Penyebut adalah angka di [bawah]. Ia menunjukkan ukuran potongan.',uli:'baca',min:7,fx:[['pop','@4']]},
  {say:'Kalikan atas dan bawah dengan angka yang [sama], supaya nilainya tidak berubah.',uli:'hitung',min:8,fx:[['chalk','@2',2]]}],
  draw(k,t){papan();chip(540,370,'samakan penyebut dulu',C.o,k(0,'@9',.5),50);
   const p=k(1,'@4',.6);frac(3,4,320,640,110,C.w,1);if(p>0){g.save();g.globalAlpha=p;g.beginPath();g.ellipse(320,725,78,68,0,0,TAU);stroke('#4dabf7',7);g.stroke();g.restore();txt('penyebut = ukuran potongan',540,940,42,'#1c7ed6',p,'center',700)}
   const m=k(2,'@2',2);if(m>0){txt('× 2',520,600,50,'#c92a2a',clamp(m*2),'center',700);txt('× 2',520,760,50,'#c92a2a',clamp(m*2),'center',700);txt('→',620,690,70,'#495057',clamp(m*2-.5),'center',700);frac(6,8,760,640,110,'#e8590c',clamp(m*2-1))}}},
 {label:'Coba sendiri',beats:[
  {say:'Sekarang kamu coba. Satu per dua dikurangi satu per empat. [Pikirkan dulu].',uli:'ide',min:9,fx:[['tick','@6',3]]},
  {say:'Satu per dua sama dengan [dua per empat]. Lalu dua per empat kurang satu per empat, sisa [satu per empat].',uli:'sorak',min:10,fx:[['ding','@3'],['tada','@14']]},
  {say:'Tantangan! Kerjakan soal pecahan berikutnya. Ingat, [samakan penyebutnya] dulu.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){papan();expr([['f',[1,2],330,k(0,0,.6),'#e8590c'],['t','−',460,k(0,0,.6)],['f',[1,4],590,k(0,0,.6),'#1c7ed6'],['t','= ?',740,k(0,0,.6)]],380,80);
   const a=k(1,'@3',1.6);if(k(0,'@6',.1)>0&&a<=0)qmark(540,760,100,1,t,'#e8590c');
   if(a>0){pita(120,560,840,120,2,1,1,{cut:a});const e2=k(1,'@6',.8);if(e2>0){frac(1,2,400,760,60,'#e8590c',e2);txt('=',540,800,60,'#2b8a3e',e2,'center',700);frac(2,4,680,760,60,'#e8590c',e2)}}
   const b=k(1,'@10',1.2);if(b>0){pita(120,960,840,120,4,2,1,{gone:1,lift:b,ly:50,fade:clamp(b*1.4-.4)});frac(1,4,228,1150,70,'#2b8a3e',clamp(b-.3))}
   if(k(2,0,.1)>0){g.save();g.fillStyle='#fffaf0';g.globalAlpha=k(2,0,.4);g.fillRect(84,560,912,720);g.restore();txt('TANTANGAN!',540,800,84,'#e8590c',k(2,0,.5),'center',700);txt('samakan penyebutnya dulu',540,920,50,'#495057',k(2,'@5',.5),'center',700)}}}]};
VIDS.pecahan7.note=(si,k)=>null;
/* ===== muai7: kok bisa rel kereta dikasih celah? (vector, gaya tanya-jawab + analogi) ===== */
function sleeper(x,y){frect(x-22,y,44,40,6,'#a0703c',NV,4)}
function railSide(x0,y,len,gap,bend,o={}){/* rel tampak samping: dua batang dengan celah di tengah; bend>0: rel melengkung ke atas */
 for(let i=0;i<=8;i++)sleeper(x0+i*len/8,y+28);const mid=x0+len/2,a=x0,b=mid-gap/2,c=mid+gap/2,d=x0+len,h=o.h||30;
 if(bend>0){const B=bend*170;g.beginPath();g.moveTo(a,y);g.quadraticCurveTo(mid,y-B*2,d,y);g.lineTo(d,y+h);g.quadraticCurveTo(mid,y-B*2+h,a,y+h);g.closePath();g.fillStyle='#868e96';g.fill();stroke(NV,5);g.stroke();return}
 frect(a,y,b-a,h,6,'#868e96',NV,5);frect(c,y,d-c,h,6,'#868e96',NV,5);frect(a,y,b-a,9,4,'#ced4da',null);frect(c,y,d-c,9,4,'#ced4da',null)}
function partGrid(cx,cy,R,amp,sp,t,o={}){/* partikel besi dalam lingkaran kaca pembesar */g.save();g.beginPath();g.arc(cx,cy,R,0,TAU);g.fillStyle='#f1f3f5';g.fill();g.clip();
 const n=o.n||7,rad=o.r||24;for(let i=-n;i<=n;i++)for(let j=-3;j<=3;j++){const id=i*31+j*7,jx=Math.sin(t*(9+hash(id)*5)+id)*amp,jy=Math.cos(t*(8+hash(id+3)*5)+id*1.7)*amp;
  ball(cx+i*sp+jx,cy+j*sp+jy,rad,o.col||'#748ffc')}g.restore();g.beginPath();g.arc(cx,cy,R,0,TAU);stroke(NV,8);g.stroke()}
function heatWaves(x,y,w,p,t){if(p<=0)return;g.save();g.globalAlpha=clamp(p)*.8;for(let i=0;i<4;i++){const xx=x+i*w/3-w/2;g.beginPath();for(let k=0;k<=20;k++){const yy=y-k*6;g.lineTo(xx+Math.sin(k*.6-t*5+i)*9,yy)}stroke('#ff922b',6);g.stroke()}g.restore()}
function kidRow(cx,y,n,spread,jump,t,p){/* barisan anak tanpa wajah; jump 0..1: melompat & barisan melebar */if(p<=0)return;const sp=lerp(120,120+spread,ease(clamp(jump)));
 for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*sp,dy=jump>0?-Math.abs(Math.sin(t*6+i*1.3))*40*clamp(jump):0;kidFront(x,y+dy,.42,p)}}
function pole(x,y){frect(x-12,y,24,330,6,'#868e96',NV,4);frect(x-50,y,100,16,4,'#495057',null)}
VIDS.muai7={title:'Kok Bisa Rel Kereta Dikasih Celah?',sub:'IPA · Kelas 7',uli:'teropong',music:'sains',theme:'vector',audio:'vid/muai7/',unit:{c:'k7',s:'ipa',t:'Suhu, kalor, dan pemuaian'},scenes:[
 {label:'Ada celah',beats:[
  {say:'Pernah lihat rel kereta dari dekat? Ternyata sambungannya [tidak rapat]. Ada celah kecil.',uli:'teropong',min:8,fx:[['pop','@7']]},
  {say:'Kok bisa? Apa tukang relnya lupa merapatkan? [Coba tebak dulu].',uli:'ide',min:8,fx:[['hmm','@3'],['tick','@6',2.5]]}],
  draw(k,t){railSide(120,760,840,34,0,{h:44});const z=k(0,'@7',.6);if(z>0){g.save();g.globalAlpha=z;g.beginPath();g.arc(540,782,74,0,TAU);stroke('#e8590c',7);g.stroke();arrow(540,560,540,690,z,'#e8590c',7);g.restore();txt('celah',540,520,48,'#e8590c',z,'center',700)}
   qmark(540,1060,110,k(1,'@3',.4),t,'#e8590c')}},
 {label:'Isi besi',beats:[
  {say:'Ayo kita perbesar besinya. Di dalamnya ada butiran super kecil, namanya [partikel].',uli:'teropong',min:8,fx:[['whoosh','@0'],['pop','@9']]},
  {say:'Partikel ini tidak pernah diam. Mereka selalu [bergetar] sedikit di tempatnya.',uli:'ide',min:7}],
  draw(k,t){const p=k(0,0,1);railSide(120,1140,840,26,0);g.save();g.globalAlpha=clamp(p*2);line(300,1140,330,900,1,NV,4,[10,10]);line(420,1140,750,900,1,NV,4,[10,10]);g.restore();
   if(p>0)partGrid(540,620,lerp(80,320,ease(p)),k(1,0,.1)>0?5:1.5,66,t);chip(540,1010,'partikel',C.b,k(0,'@9',.5),46)}},
 {label:'Kena panas',beats:[
  {say:'Siang hari, matahari memanaskan rel. Partikelnya bergetar makin [kencang].',uli:'eksperimen',min:8,fx:[['heat','@2',3]]},
  {say:'Bayangkan murid berbaris rapat. Kalau semuanya mulai [melompat-lompat], barisannya jadi lebih panjang, karena butuh ruang.',uli:'ide',min:11,fx:[['hop','@5',3]]},
  {say:'Begitu juga besi. Partikel yang bergetar kencang saling dorong, sehingga besinya [memanjang]. Ini disebut [pemuaian].',uli:'baca',min:10,fx:[['ding','@14']]}],
  draw(k,t){const h=k(0,'@2',2);sun(900,300,70,t,k(0,0,.6));
   if(k(1,0,.1)<=0){const sp=lerp(70,88,ease(h)),W0=8*70+60,W=8*sp+60;txt('batang besi (diperbesar)',540,470,42,'#868e96',1,'center',700);g.save();g.setLineDash([14,12]);g.strokeStyle='#868e96';g.lineWidth=4;g.strokeRect(540-W0/2,540,W0,270);g.restore();frect(540-W/2,540,W,270,24,null,NV,6);for(let i=0;i<9;i++)for(let j=0;j<3;j++){const id=i*7+j,a=lerp(2,12,h);ball(540+(i-4)*sp+Math.sin(t*(10+hash(id)*6)+id)*a,610+j*66+Math.cos(t*(9+hash(id+2)*6)+id)*a,24,h>.3?'#ff8787':'#748ffc')}heatWaves(540,960,520,h,t);if(h>.5){arrow(540-W0/2-10,880,540-W/2-30,880,1,'#e8590c',7);arrow(540+W0/2+10,880,540+W/2+30,880,1,'#e8590c',7)}}
   else if(k(2,0,.1)<=0){const j=k(1,'@5',1.5);kidRow(540,760,5,50,j,t,1);txt(j>0?'butuh ruang lebih':'berbaris rapat',540,1170,48,NV,1,'center',700);const Wk=4*lerp(120,170,ease(clamp(j)))+110;line(540-Wk/2,1060,540+Wk/2,1060,1,'#e8590c',6);line(540-Wk/2,1035,540-Wk/2,1085,1,'#e8590c',6);line(540+Wk/2,1035,540+Wk/2,1085,1,'#e8590c',6);txt('panjang barisan',540,1030,36,'#e8590c',1,'center',700)}
   else{const e=k(2,'@6',2);g.save();g.translate(540,760);railSide(-420-40*e,0,840+80*e,0,0);g.restore();arrow(110,700,60-40*e,700,e,'#e8590c',7);arrow(970,700,1020+40*e,700,e,'#e8590c',7);
    chip(540,520,'memanjang',C.o,k(2,'@6',.5),48);chip(540,1000,'pemuaian',C.p,k(2,'@14',.5),58)}}},
 {label:'Tanpa celah?',beats:[
  {say:'Nah, kalau rel dipasang rapat tanpa celah, apa yang terjadi saat siang? [Pikirkan dulu].',uli:'ide',min:9,fx:[['tick','@6',3]]},
  {say:'Rel saling dorong lalu [melengkung]! Kereta bisa keluar jalur. Bahaya!',uli:'teropong',min:8,fx:[['whoosh','@3'],['pop','@5']]},
  {say:'Celah kecil memberi rel [ruang] untuk memanjang. Siang memanjang, malam memendek lagi.',uli:'ide',min:9,fx:[['slide','@6',2]]}],
  draw(k,t){const c0=k(2,0,.1)>0?(Math.sin(k(2,'@6',4)*Math.PI*2-Math.PI/2)+1)/2:1;sun(900,300,70,t,c0);if(c0<1){g.save();g.globalAlpha=1-c0;fcirc(900,300,60,'#fff3bf',NV,4);fcirc(925,285,52,'#e7f5ff',null);g.restore()}if(k(2,0,.1)<=0){const b=k(1,'@3',1.2);railSide(120,820,840,0,b);qmark(540,1080,100,k(0,'@6',.4)*(b>0?0:1),t,'#e8590c');if(b>0)cross(820,560,60,k(1,'@5',.5))}
   else{const c=(Math.sin(k(2,'@6',4)*Math.PI*2-Math.PI/2)+1)/2;railSide(120,820,840,lerp(40,6,c),0);txt(c>.5?'siang: celah menyempit':'malam: celah melebar',540,620,48,NV,k(2,'@6',.4),'center',700);check(540,1060,60,k(2,0,.5))}}},
 {label:'Di sekitar kita',beats:[
  {say:'Contoh lain: kabel listrik sengaja dipasang [kendur]. Malam hari kabel menyusut, jadi tidak putus.',uli:'teropong',min:10,fx:[['pop','@6']]},
  {say:'Tutup botol logam yang macet? Siram dengan [air panas]. Tutupnya memuai, jadi mudah dibuka.',uli:'ide',min:10,fx:[['drip','@4',2]]}],
  draw(k,t){if(k(1,0,.1)<=0){const p=k(0,0,.6);pole(200,520);pole(880,520);g.save();g.globalAlpha=p;g.beginPath();g.moveTo(200,540);g.quadraticCurveTo(540,lerp(640,720,k(0,'@6',1)),880,540);stroke(NV,6);g.stroke();g.restore();chip(540,980,'kabel kendur',C.b,k(0,'@6',.5),46)}
   else{const w=k(1,'@4',2);popAt(1,540,800,()=>{frect(-110,-150,220,330,40,'#d0ebff',NV,6);frect(-80,-215,160,70,12,lerp(0,1,w)>.5?'#ff8787':'#adb5bd',NV,6)});
    if(w>0){for(let i=0;i<5;i++){const yy=520+((t*160+i*60)%180);fcirc(480+i*30,yy,10,'#4dabf7',null)}heatWaves(540,560,200,w,t)}chip(540,1120,'tutup memuai',C.o,k(1,'@8',.5),46)}}},
 {label:'Coba sendiri',beats:[
  {say:'Sekarang kamu jawab. Kenapa kaca jendela dipasang agak [longgar] di bingkainya? Pikirkan dulu.',uli:'ide',min:10,fx:[['tick','@8',3]]},
  {say:'Supaya saat kaca [memuai] karena panas, kaca tidak tertekan lalu pecah.',uli:'sorak',min:8,fx:[['tada','@4']]},
  {say:'Tantangan! Celah pada rel kereta dibuat untuk mengatasi apa? Jawab di soal berikutnya.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){if(k(2,0,.1)>0){txt('TANTANGAN!',540,640,90,'#e8590c',k(2,0,.5),'center',700);txt('celah rel kereta untuk mengatasi … ?',540,780,46,NV,k(2,'@3',.5),'center',700);return}
   frect(250,400,580,640,16,'#ffe8cc',NV,8);frect(300,450,480,540,4,'#495057',null);const a=k(1,'@4',1),gx=lerp(26,8,a);frect(300+gx,450+gx,480-2*gx,540-2*gx,6,'#d0ebff',NV,5);txt('kaca',540,560,44,'#1c7ed6',1,'center',700);
   if(a>0){arrow(440,720,330,720,a,'#e8590c',7);arrow(640,720,750,720,a,'#e8590c',7);txt('ada ruang untuk memuai',540,1140,46,NV,a,'center',700)}else{txt('celah kecil',540,1110,40,'#e8590c',1,'center',700);qmark(540,720,110,k(0,'@8',.4),t,'#e8590c')}}}]};
VIDS.muai7.note=(si,k)=>null;
/* ===== gempa7: kok bisa Indonesia sering gempa? (iso, analogi telur retak, bubur, lemari) ===== */
function plates(dx,tilt,o={}){/* dua lempeng di atas lapisan panas; dx: geser lempeng kanan; tilt: pinggir terangkat */
 isoBox(-7,-3,-1.2,14,6,1.2,'#ff922b',1,{lw:2});
 isoBox(-6.6,-2.5,0,6.5,5,1.1,'#b08968',1,{lw:2});isoBox(-6.6,-2.5,1.1,6.5,5,.25,'#8ce99a',1,{lw:2});
 const z=tilt*.6,bx=(o.gap===undefined?.5:o.gap)+dx;isoBox(bx,-2.5,z,6.5,5,1.1,'#9c6644',1,{lw:2});isoBox(bx,-2.5,1.1+z,6.5,5,.25,'#69db7c',1,{lw:2});
 if(o.houses){const sh=o.shake||0;g.save();g.translate(Math.sin(S.clock*40)*14*sh,-1.35*ISO.u);isoHouse(-4.5,-1,'#ffd8a8','#e8590c');isoTree(-2.6,.6);g.restore();
  g.save();g.translate(Math.sin(S.clock*43+1)*14*sh,-(1.35+z)*ISO.u);isoHouse(bx+2.5,-1,'#d0ebff','#1c7ed6');isoTree(bx+4.5,.8);g.restore()}}
function eggCrack(x,y,r,p,t){popAt(p,x,y,()=>{g.beginPath();g.ellipse(0,0,r*.82,r,0,0,TAU);g.fillStyle='#fff4e6';g.fill();stroke(NV,6);g.stroke();
 const c=[[[-r*.8,-r*.2],[-r*.3,-r*.05],[0,-r*.35],[r*.4,-r*.15],[r*.8,-r*.3]],[[-r*.3,-r*.05],[-r*.2,r*.5],[-r*.45,r*.85]],[[r*.4,-r*.15],[r*.3,r*.4],[r*.55,r*.75]],[[0,-r*.35],[-r*.1,-r*.95]]];
 g.save();g.beginPath();g.ellipse(0,0,r*.82,r,0,0,TAU);g.clip();c.forEach(L=>poly(L,1,'#495057',6));g.restore()})}
function cupboard(x,y,p,dx){popAt(p,x+dx,y,()=>{frect(-90,-260,180,260,10,'#c08552',NV,6);line(0,-250,0,-10,1,NV,4);fcirc(-16,-130,8,NV,null);fcirc(16,-130,8,NV,null)})}
function meter(x,y,v,p,lbl){if(p<=0)return;g.save();g.globalAlpha=clamp(p);frect(x-30,y-240,60,240,30,'#fff',NV,5);const h=230*clamp(v);frect(x-25,y-5-h,50,h,25,v>.85?'#fa5252':'#ffa94d',null);txt(lbl,x,y+50,36,NV,1,'center',700);g.restore()}
VIDS.gempa7={title:'Kok Bisa Indonesia Sering Gempa?',sub:'IPS · Kelas 7',uli:'teropong',music:'sains',theme:'iso',audio:'vid/gempa7/',unit:{c:'k7',s:'ips',t:'Iklim dan bencana alam'},scenes:[
 {label:'Tanah bergoyang',beats:[
  {say:'Indonesia termasuk negara yang paling sering mengalami [gempa bumi].',uli:'teropong',min:7,fx:[['whoosh','@5',1.5]]},
  {say:'Kok bisa tanah yang kita injak tiba-tiba bergoyang? [Coba tebak dulu].',uli:'ide',min:8,fx:[['hmm','@4'],['tick','@6',2.5]]}],
  draw(k,t){setIso(540,640,70);const sh=k(0,'@5',1.5);const shv=sh>0&&sh<1?1:0;g.save();g.translate(Math.sin(t*40)*12*shv,0);isoBox(-3,-3,-.4,6,6,.4,'#69db7c',1,{lw:2});isoHouse(-1.6,-1.2,'#ffd8a8','#e8590c',1.4);isoTree(1.2,.6,1.2);g.restore();
   if(shv){[[-1,1],[1,1]].forEach(([d])=>{for(let i=0;i<3;i++)line(540+d*(330+i*26),560,540+d*(330+i*26),660,1,'#e8590c',6)})}
   qmark(540,1080,110,k(1,'@4',.4),t,'#e8590c')}},
 {label:'Kulit bumi retak',beats:[
  {say:'Bayangkan telur rebus yang kulitnya [retak-retak].',uli:'ide',min:6,fx:[['pop','@2']]},
  {say:'Kulit bumi juga begitu. Ia terpecah menjadi kepingan raksasa yang disebut [lempeng tektonik].',uli:'baca',min:9,fx:[['ding','@10']]},
  {say:'Kepingan itu mengapung di atas lapisan batuan panas yang kental, seperti [bubur].',uli:'eksperimen',min:8,fx:[['drip','@9',2]]}],
  draw(k,t){if(k(1,0,.1)<=0){eggCrack(540,720,280,k(0,'@2',.6),t);return}
   setIso(540,700,46);plates(0,0);chip(540,330,'lempeng tektonik',C.b,k(1,'@10',.5),52);
   const b=k(2,'@9',.6);if(b>0){const[X,Y]=isoP(5.5,2.8,-.6);chip(X-40,Y+60,'lapisan panas (seperti bubur)',C.o,b,40)}}},
 {label:'Bergerak pelan',beats:[
  {say:'Lempeng ini [bergerak], sangat pelan. Kira-kira secepat [kuku] kita tumbuh, beberapa sentimeter setahun.',uli:'hitung',min:11,fx:[['slide','@2',3]]},
  {say:'Ada lempeng yang saling menjauh, ada juga yang saling [bertabrakan].',uli:'teropong',min:7,fx:[['pop','@7']]}],
  draw(k,t){setIso(540,700,46);const m=k(0,'@2',6);plates(-.4*m,0,{houses:1});const L1=isoP(-5,-2.5,3.2),L2=isoP(-1.5,-2.5,3.2),R1=isoP(5.5,-2.5,3.2),R2=isoP(2,-2.5,3.2),ap=k(0,'@2',.5);
   arrow(L1[0],L1[1],L2[0],L2[1],ap,'#e8590c',8);arrow(R1[0],R1[1],R2[0],R2[1],ap,'#e8590c',8);
   chip(540,330,'± 5 cm / tahun',C.o,k(0,'@13',.5),48);chip(540,1150,'bertabrakan',C.p,k(1,'@7',.5),48)}},
 {label:'Tersangkut lalu lepas',beats:[
  {say:'Saat dua lempeng saling dorong, pinggirnya [tersangkut]. Tenaga dorongnya terus menumpuk.',uli:'ide',min:9,fx:[['heat','@3',3]]},
  {say:'Seperti mendorong lemari yang berat. Kamu dorong terus, lemari belum bergerak...',uli:'hitung',min:8,fx:[['tick','@4',2]]},
  {say:'Lalu tiba-tiba lemari [bergeser] sekaligus! Begitu juga lempeng. Hentakan itulah yang terasa sebagai [gempa].',uli:'teropong',min:11,fx:[['whoosh','@3'],['pop','@15']]}],
  draw(k,t){if(k(1,0,.1)>0&&k(2,0,.1)<=0||k(2,0,.1)>0&&k(2,'@12',.1)<=0){const f=k(1,0,8),s2=k(2,'@3',.25);line(120,980,960,980,1,NV,6);
     g.save();g.translate(0,0);frect(170,620,80,180,30,'#495057',null);fcirc(210,580,46,'#495057',null);line(250,700,400,700,1,'#495057',26);g.restore();
     cupboard(520,980,1,s2*170);meter(900,720,s2>0?0:clamp(f*1.1),1,'tenaga');if(s2>0){for(let i=0;i<3;i++)line(560+i*30,960,600+i*30,900,s2,'#e8590c',6)}return}
   setIso(540,720,46);const p=k(0,'@3',4),snap=k(2,'@12',.3),sh=snap>0?clamp(1-(k(2,'@12',2)-.15)):0;
   plates(snap>0?-.45:-.4*ease(clamp(p)),snap>0?.5*ease(snap):.12*ease(clamp(p)),{houses:1,shake:sh});meter(950,620,snap>0?.1:clamp(p*1.1),1,'tenaga');
   if(sh>0){g.save();g.globalAlpha=sh;for(let i=0;i<3;i++){g.beginPath();g.arc(540,620,80+i*90+(t*200%90),Math.PI*1.1,Math.PI*1.9);stroke('#e8590c',6);g.stroke()}g.restore()}
   chip(540,1150,'gempa!',C.p,k(2,'@15',.5),58);if(k(2,'@12',.1)<=0)chip(540,1150,'tersangkut',C.o,k(0,'@7',.5),48)}},
 {label:'Di pertemuan lempeng',beats:[
  {say:'Indonesia berada tepat di pertemuan [tiga lempeng] besar.',uli:'teropong',min:7,fx:[['pop','@5']]},
  {say:'Yaitu lempeng [Eurasia], [Indo-Australia], dan [Pasifik]. Karena saling dorong terus, Indonesia sering gempa.',uli:'baca',min:11,fx:[['pop','@4'],['pop','@5'],['pop','@7']]}],
  draw(k,t){const a=k(0,'@5',.8);g.save();g.globalAlpha=clamp(a*1.5);
   g.beginPath();g.moveTo(100,260);g.lineTo(980,260);g.lineTo(980,560);g.quadraticCurveTo(700,660,540,640);g.quadraticCurveTo(300,620,100,700);g.closePath();g.fillStyle='#ffe066';g.fill();stroke(NV,5);g.stroke();
   g.beginPath();g.moveTo(100,700);g.quadraticCurveTo(300,620,540,640);g.lineTo(640,1250);g.lineTo(100,1250);g.closePath();g.fillStyle='#ffc9c9';g.fill();stroke(NV,5);g.stroke();
   g.beginPath();g.moveTo(540,640);g.quadraticCurveTo(700,660,980,560);g.lineTo(980,1250);g.lineTo(640,1250);g.closePath();g.fillStyle='#d0ebff';g.fill();stroke(NV,5);g.stroke();g.restore();
   txt('Eurasia',540,400,52,NV,k(1,'@4',.5),'center',700);txt('Indo-Australia',330,1000,48,NV,k(1,'@5',.5),'center',700);txt('Pasifik',800,1000,52,NV,k(1,'@7',.5),'center',700);
   if(a>0){const pul=1+.08*Math.sin(t*4);fcirc(540,650,34*pul,'#e03131',NV,5);chip(540,760,'Indonesia',C.p,a,46)}
   [[540,520,540,600],[300,800,470,690],[800,820,620,700]].forEach(([x1,y1,x2,y2])=>arrow(x1,y1,x2,y2,k(1,'@9',.6),'#e8590c',8))}},
 {label:'Coba sendiri',beats:[
  {say:'Sekarang kamu jawab. Kalau gempa terjadi saat kamu di dalam kelas, apa yang harus dilakukan? Pikirkan dulu.',uli:'ide',min:11,fx:[['tick','@13',3]]},
  {say:'Berlindung di [bawah meja yang kokoh] dan lindungi kepala. Jauhi kaca dan lemari.',uli:'sorak',min:9,fx:[['tada','@4']]},
  {say:'Tantangan! Indonesia rawan gempa karena terletak di pertemuan apa? Jawab di soal berikutnya.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){if(k(2,0,.1)>0){txt('TANTANGAN!',540,640,90,'#e8590c',k(2,0,.5),'center',700);txt('Indonesia di pertemuan … ?',540,780,50,NV,k(2,'@3',.5),'center',700);return}
   setIso(540,760,90);[[-1.9,-1.1],[1.75,-1.1],[-1.9,1.05]].forEach(([x,y])=>isoBox(x,y,0,.15,.15,1.4,'#9c6644',1,{lw:2}));isoBox(-2,-1.2,1.4,4,2.4,.25,'#c08552',1,{lw:2});isoBox(1.75,1.05,0,.15,.15,1.4,'#9c6644',1,{lw:2});
   const a=k(1,'@4',.6);if(a>0){g.save();g.globalAlpha=a;const[X,Y]=isoP(-.3,.4,0);frect(X-60,Y-50,120,70,30,'#495057',null);fcirc(X+20,Y-70,36,'#495057',null);frect(X-20,Y-112,90,24,12,'#4dabf7',null);g.restore();chip(540,1180,'di bawah meja, lindungi kepala',C.g,a,42)}
   else qmark(540,420,100,k(0,'@13',.4),t,'#e8590c')}}]};
VIDS.gempa7.note=(si,k)=>null;
/* ===== fantasi7: rahasia cerita fantasi (krayon, analogi perjalanan perahu) ===== */
function cloudK(x,y,s,col='#fff'){g.save();g.translate(x,y);g.scale(s,s);g.beginPath();[[-70,10,50],[-20,-20,62],[45,-5,55],[85,20,38],[0,25,55]].forEach(([a,b,r])=>{g.moveTo(a+r,b);g.arc(a,b,r,0,TAU)});g.fillStyle=col;g.fill();g.restore()}
function seaK(y,amp,t,col='#74c0fc'){g.beginPath();g.moveTo(80,1300);for(let x=80;x<=1000;x+=20)g.lineTo(x,y+Math.sin(x*.012+t*1.6)*amp+Math.sin(x*.031-t*2.2)*amp*.4);g.lineTo(1000,1300);g.closePath();g.fillStyle=col;g.fill();stroke('#1c7ed6',5);g.stroke()}
function boatK(x,y,rot){g.save();g.translate(x,y);g.rotate(rot);g.beginPath();g.moveTo(-110,-10);g.lineTo(110,-10);g.lineTo(80,40);g.lineTo(-80,40);g.closePath();g.fillStyle='#c08552';g.fill();stroke('#495057',5);g.stroke();line(0,-10,0,-170,1,'#495057',7);
 g.beginPath();g.moveTo(6,-165);g.lineTo(90,-40);g.lineTo(6,-40);g.closePath();g.fillStyle='#fff';g.fill();stroke('#495057',4);g.stroke();g.restore()}
function umbrellaK(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);line(0,0,0,170,1,'#495057',8);g.beginPath();g.arc(0,175,18,0,Math.PI);stroke('#495057',8);g.stroke();
 g.beginPath();g.moveTo(-150,0);g.quadraticCurveTo(0,-170,150,0);[100,50,0,-50,-100].forEach((xx,i)=>g.quadraticCurveTo(xx+25,-25,xx,0));g.closePath();g.fillStyle=o.col||'#cc5de8';g.fill();stroke('#495057',6);g.stroke();
 if(o.torn){g.beginPath();g.moveTo(20,-95);g.lineTo(60,-50);g.lineTo(35,-35);g.lineTo(85,-5);g.lineTo(120,-10);g.lineTo(95,-45);g.lineTo(110,-60);g.lineTo(70,-85);g.closePath();g.fillStyle='#d0ebff';g.fill();stroke('#495057',5);g.stroke()}
 if(o.mend>0){g.save();g.globalAlpha=clamp(o.mend);g.beginPath();g.moveTo(20,-95);g.lineTo(60,-50);g.lineTo(35,-35);g.lineTo(85,-5);g.lineTo(120,-10);g.lineTo(95,-45);g.lineTo(110,-60);g.lineTo(70,-85);g.closePath();g.fillStyle='#cc5de8';g.fill();['#fa5252','#fd7e14','#fab005','#40c057','#228be6'].forEach((c,i)=>line(30+i*16,-85+i*12,70+i*12,-40+i*8,1,c,7));g.restore()}g.restore()}
function rainbowK(x,y,r,p){if(p<=0)return;['#fa5252','#fd7e14','#fab005','#40c057','#228be6','#7950f2'].forEach((c,i)=>{g.beginPath();g.arc(x,y,r-i*18,Math.PI,Math.PI+Math.PI*ease(clamp(p)));stroke(c,18);g.stroke()})}
function storyBoard(k){/* diagram perahu tiga tahap */}
VIDS.fantasi7={title:'Rahasia Cerita Fantasi yang Bikin Penasaran',sub:'Bahasa Indonesia · Kelas 7',uli:'baca',music:'ceria',theme:'krayon',audio:'vid/fantasi7/',unit:{c:'k7',s:'bindo',t:'Berkelana di dunia imajinasi'},scenes:[
 {label:'Bikin penasaran',beats:[
  {say:'Pernah membaca cerita yang bikin kamu tidak mau berhenti sampai habis?',uli:'baca',min:7,fx:[['pop','@2']]},
  {say:'Apa rahasianya? [Coba tebak dulu].',uli:'ide',min:7,fx:[['hmm','@2'],['tick','@4',2.5]]}],
  draw(k,t){popAt(k(0,'@2',.6),540,700,()=>{g.rotate(-.05);frect(-230,-260,230,420,18,'#fff4e6','#495057',6);frect(0,-260,230,420,18,'#fff4e6','#495057',6);for(let i=0;i<6;i++){line(-200,-200+i*55,-30,-200+i*55,1,'#adb5bd',6);line(30,-200+i*55,200,-200+i*55,1,'#adb5bd',6)}});
   stars(540,700,330,k(0,'@4',1),t);qmark(540,1100,110,k(1,'@2',.4),t,'#e8590c')}},
 {label:'Seperti naik perahu',beats:[
  {say:'Cerita yang seru itu seperti [perjalanan naik perahu].',uli:'ide',min:6,fx:[['whoosh','@3']]},
  {say:'Awalnya laut [tenang]. Kita berkenalan dengan perahu dan penumpangnya.',uli:'baca',min:7},
  {say:'Lalu datang [badai]! Ombak tinggi, kita jadi deg-degan. Apakah perahunya selamat?',uli:'teropong',min:9,fx:[['whoosh','@3']]},
  {say:'Akhirnya perahu sampai di [pelabuhan]. Kita pun lega.',uli:'sorak',min:6,fx:[['tada','@5']]}],
  draw(k,t){const st=k(2,'@3',1)*(1-k(3,0,1));g.save();g.fillStyle=mixHex('#e7f5ff','#868e96',st*.6);g.fillRect(80,230,920,1060);g.restore();
   if(st>0){g.save();g.globalAlpha=st;cloudK(300,340,1.3,'#adb5bd');cloudK(760,320,1.5,'#adb5bd');if(Math.sin(t*3)>.85)poly([[620,420],[580,520],[620,520],[570,640]],1,'#fab005',10);g.restore()}
   else{sun(860,350,60,t,1-k(2,0,.5)+k(3,0,1))}
   const amp=lerp(10,70,st),bx=lerp(260,560,k(1,0,8))+k(3,0,4)*170;seaK(900,amp,t);boatK(bx,880+Math.sin(t*2)*amp*.6,Math.sin(t*1.8)*lerp(.04,.25,st));
   if(k(3,0,.1)>0){frect(860,840,140,120,6,'#c08552','#495057',5);line(880,840,880,760,1,'#495057',6);g.beginPath();g.moveTo(880,760);g.lineTo(940,780);g.lineTo(880,800);g.fillStyle='#fa5252';g.fill()}}},
 {label:'Awal: orientasi',beats:[
  {say:'Sekarang kita lihat sebuah cerita. Dika menemukan [payung tua] di gudang.',uli:'baca',min:8,fx:[['pop','@6']]},
  {say:'Saat dibuka, payung itu membawanya terbang ke [negeri awan]!',uli:'sorak',min:7,fx:[['whoosh','@3']]},
  {say:'Payung bisa terbang? Tidak masuk akal, kan? Itulah ciri cerita fantasi: ada [keajaiban].',uli:'ide',min:10,fx:[['sparkle','@13']]},
  {say:'Bagian awal ini mengenalkan tokoh dan tempat. Namanya [orientasi], seperti laut yang tenang.',uli:'baca',min:9,fx:[['ding','@10']]}],
  draw(k,t){const f=k(1,'@3',2);g.save();g.fillStyle=mixHex('#fff4e6','#d0ebff',f);g.fillRect(80,230,920,1060);g.restore();if(f>0){cloudK(260,500,1,'#fff');cloudK(800,420,1.2,'#fff');cloudK(560,1150,1.6,'#fff')}
   const y=lerp(1000,640,ease(f))+Math.sin(t*2)*10*f;const kp=k(0,'@6',.5);kidFront(540,y+120,.55,kp,{hold:1});if(kp>0)umbrellaK(540,y-120,.9,{});
   chip(540,330,'keajaiban',C.p,k(2,'@13',.5),52);chip(540,1200,'orientasi',C.b,k(3,'@10',.5),56)}},
 {label:'Masalah: komplikasi',beats:[
  {say:'Tiba-tiba angin kencang [merobek] payungnya! Dika terjebak di negeri awan.',uli:'teropong',min:9,fx:[['whoosh','@3']]},
  {say:'Inilah badai dalam cerita. Masalah mulai muncul, namanya [komplikasi].',uli:'ide',min:8,fx:[['ding','@9']]},
  {say:'Menurutmu, bagaimana cara Dika pulang? [Tebak dulu].',uli:'ide',min:8,fx:[['tick','@5',3]]}],
  draw(k,t){g.save();g.fillStyle='#d0ebff';g.fillRect(80,230,920,1060);g.restore();cloudK(560,1050,2.2,'#fff');const w=k(0,'@3',1);
   for(let i=0;i<4;i++){const yy=420+i*90,xx=((t*500+i*260)%1100)-60;g.save();g.globalAlpha=w*(1-k(1,0,.5)*.5);line(xx,yy,xx+220,yy,1,'#495057',8);g.restore()}
   kidFront(430,900,.55,1,{});umbrellaK(760,780,.85,{torn:w>.5});if(w>.5)chip(760,1000,'robek!',C.p,w,40);chip(540,330,'komplikasi',C.o,k(1,'@9',.5),56);qmark(540,620,90,k(2,'@5',.4),t,'#e8590c')}},
 {label:'Selesai: resolusi',beats:[
  {say:'Dika melihat [pelangi]. Ia menarik benang warna-warni dari pelangi itu.',uli:'ide',min:8,fx:[['sparkle','@3']]},
  {say:'Ia menjahit payungnya, lalu terbang [pulang]. Masalah selesai!',uli:'sorak',min:7,fx:[['whoosh','@5']]},
  {say:'Bagian akhir ini disebut [resolusi], seperti perahu yang sampai di pelabuhan.',uli:'baca',min:8,fx:[['tada','@5']]}],
  draw(k,t){g.save();g.fillStyle='#d0ebff';g.fillRect(80,230,920,1060);g.restore();rainbowK(540,820,420,k(0,'@3',1.2));cloudK(560,1050,2.2,'#fff');const fl=k(1,'@5',2.5);
   const y=900-ease(fl)*700;g.save();g.globalAlpha=1-clamp(fl*1.4-.4);kidFront(fl>0?540:430,y,.55,1,{hold:fl>0});umbrellaK(fl>0?540:760,fl>0?y-240:780,fl>0?.9:.85,{torn:1,mend:k(1,0,1)});g.restore();
   chip(540,330,'resolusi',C.g,k(2,'@5',.5),56)}},
 {label:'Coba sendiri',beats:[
  {say:'Jadi strukturnya: [orientasi], [komplikasi], lalu [resolusi]. Tanpa masalah, cerita terasa datar seperti laut tanpa ombak.',uli:'baca',min:12,fx:[['pop','@3'],['pop','@4'],['pop','@6']]},
  {say:'Sekarang kamu jawab. Bagian Dika terjebak di negeri awan termasuk bagian apa? Pikirkan dulu.',uli:'ide',min:10,fx:[['tick','@12',3]]},
  {say:'Benar, [komplikasi], karena di situ masalahnya muncul.',uli:'sorak',min:6,fx:[['tada','@1']]},
  {say:'Tantangan! Struktur cerita fantasi: orientasi, komplikasi, dan apa? Jawab di soal berikutnya.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){if(k(3,0,.1)>0){txt('TANTANGAN!',540,640,90,'#e8590c',k(3,0,.5),'center',700);txt('orientasi, komplikasi, … ?',540,780,50,'#495057',k(3,'@3',.5),'center',700);return}
   seaK(860,0,t,'#a5d8ff');g.save();g.beginPath();g.moveTo(400,860);[...Array(11)].forEach((_,i)=>{const x=400+i*28;g.lineTo(x,860-Math.abs(Math.sin(i*.9+t*2))*90)});g.lineTo(700,860);g.closePath();g.fillStyle='#4dabf7';g.fill();g.restore();
   boatK(230,830,0);boatK(550,700,.18);boatK(880,830,0);
   chip(230,1050,'orientasi',C.b,k(0,'@3',.5),44);chip(550,1050,'komplikasi',C.o,k(0,'@4',.5),44);chip(870,1050,'resolusi',C.g,k(0,'@6',.5),44);
   txt('tenang',230,1130,38,'#495057',k(0,'@3',.5),'center',700);txt('badai',550,1130,38,'#495057',k(0,'@4',.5),'center',700);txt('lega',870,1130,38,'#495057',k(0,'@6',.5),'center',700);
   const a=k(2,'@1',.5);if(a>0){g.save();g.globalAlpha=a;g.beginPath();g.ellipse(550,1050,150,50,0,0,TAU);stroke('#e8590c',7);g.stroke();g.restore()}else qmark(550,450,90,k(1,'@12',.4),t,'#e8590c')}}]};
VIDS.fantasi7.note=(si,k)=>null;
/* ===== tobe7: am, is, are (kapur, analogi kunci & gembok) ===== */
function lockC(x,y,lbl,col,p,o={}){popAt(p,x,y,()=>{const sc=o.s||1,sh=o.shake?Math.sin(S.clock*40)*10*o.shake:0;g.translate(sh,0);g.scale(sc,sc);const L=lbl.split(' '),W=L.length>1?250:190,H=L.length>1?230:170;
 g.beginPath();g.arc(0,-70,62,Math.PI,0);g.lineTo(62,-70+(o.open?-34:0));stroke(C.w,12);g.stroke();
 frect(-W/2,-75,W,H,22,null,col,7);L.forEach((w,i)=>txt(w,0,(L.length>1?-10:35)+i*62,L.length>1?48:60,col,1,'center',700));})}
function keyC(x,y,lbl,col,p,rot=0){popAt(p,x,y,()=>{g.save();g.rotate(rot);g.beginPath();g.arc(-80,0,56,0,TAU);stroke(col,8);g.stroke();line(-24,0,100,0,1,col,9);line(70,0,70,28,1,col,8);line(92,0,92,22,1,col,8);g.restore();
 txt(lbl,-80*Math.cos(rot),-80*Math.sin(rot)+16,lbl.length>2?40:46,col,1,'center',700)})}
function keyIn(lx,ly,lbl,col,a){/* kunci masuk dari kanan ke lubang gembok */const fx=lx+170,fy=ly-20;keyC(lerp(fx+260,fx,ease(a)),lerp(fy-240,fy,ease(a)),lbl,col,1,Math.PI)}
VIDS.tobe7={title:'Kapan Pakai Am, Is, atau Are?',sub:'Bahasa Inggris · Kelas 7',uli:'baca',music:'ceria',theme:'chalk',audio:'vid/tobe7/',unit:{c:'k7',s:'eng',t:'Hobi dan teman'},scenes:[
 {label:'Kok beda-beda?',beats:[
  {say:'Dalam bahasa Indonesia, kita cukup bilang: aku senang, dia senang, mereka senang.',uli:'baca',min:8,fx:[['chalk','@2',1],['chalk','@5',1],['chalk','@7',1]]},
  {say:'Dalam bahasa Inggris, ada kata penyambung: I [am] happy. She [is] happy. They [are] happy.',uli:'baca',min:10,fx:[['pop','@8'],['pop','@11'],['pop','@14']]},
  {say:'Kok bisa beda-beda? Kapan pakai am, is, atau are? [Coba tebak dulu].',uli:'ide',min:9,fx:[['hmm','@9'],['tick','@11',2.5]]}],
  draw(k,t){const ind=[['Aku senang.',380],['Dia senang.',500],['Mereka senang.',620]];ind.forEach(([s2,y],i)=>txt(s2,240,y,46,C.w,k(0,i===0?'@2':i===1?'@5':'@7',.5),'center',600));
   txt('Indonesia',240,300,40,C.dim,k(0,0,.5),'center',700);txt('Inggris',780,300,40,C.dim,k(1,0,.5),'center',700);
   [['I','am','happy.',380,C.p,'@8'],['She','is','happy.',500,C.o,'@11'],['They','are','happy.',620,C.b,'@14']].forEach(([a,b,c,y,col,d])=>{const p=k(1,d,.5);txt(a,700,y,46,C.w,p,'right',600);txt(b,760,y,46,col,p,'center',700);txt(c,815,y,46,C.w,p,'left',600)});
   qmark(540,1000,110,k(2,'@9',.4),t,C.y)}},
 {label:'Kunci dan gembok',beats:[
  {say:'Bayangkan am, is, dan are adalah tiga [kunci].',uli:'ide',min:6,fx:[['pop','@4']]},
  {say:'Setiap kata di depannya punya [gembok], dan setiap gembok hanya cocok dengan satu kunci.',uli:'ide',min:9,fx:[['pop','@4'],['pop','@6'],['pop','@8']]}],
  draw(k,t){const kp=k(0,'@4',.6);keyC(250,420,'am',C.p,kp,-.1);keyC(570,400,'is',C.o,kp,.08);keyC(890,430,'are',C.b,kp,-.05);
   lockC(200,860,'I',C.p,k(1,'@4',.5),{s:.85});lockC(540,860,'He She It',C.o,k(1,'@6',.5),{s:.85});lockC(880,860,'You We They',C.b,k(1,'@8',.5),{s:.85})}},
 {label:'I selalu am',beats:[
  {say:'Gembok [I], artinya saya, hanya cocok dengan kunci [am].',uli:'hitung',min:7,fx:[['slide','@5',1],['ding','@7']]},
  {say:'Coba kunci is? Tidak cocok! Jadi kita tidak pernah bilang I is. Yang benar: [I am Dika].',uli:'teropong',min:10,fx:[['erase','@3'],['pop','@14']]}],
  draw(k,t){const a=k(0,'@5',1.2),w=k(1,'@3',1);lockC(420,760,'I',C.p,1,{open:a>.95&&w<=0,shake:w>0&&w<.6?1:0,s:1.2});
   if(w<=0)keyIn(420,760,'am',C.p,a);else{keyIn(420,760,'is',C.o,1);cross(700,740,70,clamp(w*2))}
   txt('I am Dika.',540,1120,64,C.y,k(1,'@14',.5),'center',700)}},
 {label:'Satu orang: is',beats:[
  {say:'Gembok [he, she, it], atau nama satu orang, cocok dengan kunci [is].',uli:'hitung',min:8,fx:[['slide','@8',1]]},
  {say:'Rani is kind. The cat is cute. Ingat: [satu] orang atau satu benda, pakai is.',uli:'baca',min:10,fx:[['pop','@0'],['pop','@3'],['ding','@8']]}],
  draw(k,t){const a=k(0,'@8',1.2);lockC(400,680,'He She It',C.o,1,{open:a>.95});keyIn(420,700,'is',C.o,a);
   txt('Rani is kind.',540,1010,58,C.w,k(1,'@0',.5),'center',600);txt('The cat is cute.',540,1110,58,C.w,k(1,'@3',.5),'center',600);chip(540,1230,'satu → is',C.o,k(1,'@8',.5),48)}},
 {label:'Banyak: are',beats:[
  {say:'Gembok [you, we, they], atau lebih dari satu orang, cocok dengan kunci [are].',uli:'hitung',min:9,fx:[['slide','@9',1]]},
  {say:'They are my friends. We are students. Lebih dari satu, pakai [are].',uli:'baca',min:9,fx:[['pop','@0'],['pop','@4'],['ding','@8']]},
  {say:'Tips gampang: [hitung orangnya]. Satu pakai is, lebih dari satu pakai are. Khusus you, selalu are.',uli:'ide',min:11,fx:[['pop','@3']]}],
  draw(k,t){if(k(2,0,.1)>0){txt('Tips: hitung orangnya!',540,380,60,C.y,k(2,'@3',.5),'center',700);
     const fig=(x,n,col)=>{for(let i=0;i<n;i++){fcirc(x+(i-(n-1)/2)*70,600,26,null,col,6);frect(x+(i-(n-1)/2)*70-26,632,52,80,20,null,col,6)}};
     fig(300,1,C.o);fig(760,3,C.b);txt('1 orang → is',300,800,48,C.o,1,'center',700);txt('banyak → are',760,800,48,C.b,1,'center',700);txt('you → selalu are',540,1000,52,C.b,k(2,'@12',.5),'center',700);return}
   const a=k(0,'@9',1.2);lockC(400,680,'You We They',C.b,1,{open:a>.95});keyIn(420,700,'are',C.b,a);
   txt('They are my friends.',540,1010,56,C.w,k(1,'@0',.5),'center',600);txt('We are students.',540,1110,56,C.w,k(1,'@4',.5),'center',600)}},
 {label:'Coba sendiri',beats:[
  {say:'Sekarang kamu jawab. Dika and Rani, blank, my best friends. Am, is, atau are? Pikirkan dulu.',uli:'ide',min:11,fx:[['tick','@13',3]]},
  {say:'Jawabannya [are], karena Dika dan Rani itu dua orang.',uli:'sorak',min:7,fx:[['tada','@1']]},
  {say:'Tantangan! They, blank, my best friends. Isi dengan kunci yang tepat di soal berikutnya.',uli:'sorak',min:8,fx:[['pop',0]]}],
  draw(k,t){if(k(2,0,.1)>0){txt('TANTANGAN!',540,640,90,C.y,k(2,0,.5),'center',700);txt('They ___ my best friends.',540,790,54,C.w,k(2,'@2',.5),'center',600);return}
   const a=k(1,'@1',.5);txt('Dika and Rani',540,520,60,C.w,1,'center',600);txt(a>0?'are':'___',540,640,70,a>0?C.b:C.w,1,'center',700);txt('my best friends.',540,760,60,C.w,1,'center',600);
   if(a>0){fcirc(420,900,26,null,C.b,6);fcirc(500,900,26,null,C.b,6);txt('= 2 orang',680,915,48,C.b,a,'center',700)}else{[['am',C.p],['is',C.o],['are',C.b]].forEach(([s2,col],i)=>txt(s2,300+i*240,980,64,col,k(0,'@9',.5),'center',700));qmark(540,1150,90,k(0,'@13',.4),t,C.y)}}}]};
VIDS.tobe7.note=(si,k)=>null;
/* ===== norma7: kenapa kita butuh norma? (kertas, analogi aturan main bola, "siapa yang menegur") ===== */
function fieldK(){frect(90,300,900,820,20,'#8ce99a','#2b8a3e',6);line(540,300,540,1120,1,'#fff',6);g.beginPath();g.arc(540,710,110,0,TAU);stroke('#fff',6);g.stroke();frect(90,580,90,260,0,null,'#fff',6);frect(900,580,90,260,0,null,'#fff',6)}
function socBall(x,y,r){fcirc(x,y,r,'#fff',NV,4);fcirc(x,y,r*.35,'#343a40',null)}
function icKitab(x,y,s){frect(x-60*s,y-75*s,120*s,150*s,10*s,'#2b8a3e',NV,5);frect(x-40*s,y-30*s,80*s,14*s,4*s,'#ffd43b',null)}
function icHati(x,y,s){heart(x,y+10*s,2.4*s,1,'#ff6b6b')}
function icOrang(x,y,s){[-55,0,55].forEach((d,i)=>{fcirc(x+d*s,y-30*s+(i===1?-10*s:0),24*s,'#ffa94d',NV,4);frect(x+d*s-28*s,y-2*s+(i===1?-10*s:0),56*s,60*s,22*s,'#ffa94d',NV,4)})}
function icPalu(x,y,s){g.save();g.translate(x,y);g.rotate(-.6);frect(-14*s,-10*s,28*s,120*s,8*s,'#a0703c',NV,4);frect(-60*s,-60*s,120*s,54*s,10*s,'#8d5524',NV,5);g.restore();frect(x-60*s,y+70*s,120*s,22*s,6*s,'#8d5524',NV,4)}
const NORMA=[['agama','dosa',icKitab,'#2b8a3e'],['kesusilaan','rasa bersalah',icHati,'#e03131'],['kesopanan','ditegur, malu',icOrang,'#e8590c'],['hukum','denda, penjara',icPalu,'#1c7ed6']];
function normCard(i,x,y,p,hi){const [n,sk,ic,col]=NORMA[i];popAt(p,x,y,()=>{frect(-190,-170,380,340,24,hi?'#fff9db':'#fff',hi?col:'#ced4da',hi?8:4);ic(0,-60,.8);txt('norma',0,60,34,'#868e96',1,'center',700);txt(n,0,108,46,col,1,'center',700);txt(sk,0,150,30,'#495057',1,'center',600)})}
function motor(x,y,p){popAt(p,x,y,()=>{fcirc(-120,40,55,'#343a40',null);fcirc(120,40,55,'#343a40',null);fcirc(-120,40,22,'#adb5bd',null);fcirc(120,40,22,'#adb5bd',null);g.beginPath();g.moveTo(-150,0);g.lineTo(80,-10);g.lineTo(140,-80);g.lineTo(160,-70);g.lineTo(130,20);g.lineTo(-90,30);g.closePath();g.fillStyle='#e03131';g.fill();stroke(NV,5);g.stroke();frect(-90,-40,120,30,12,'#343a40',null)})}
VIDS.norma7={title:'Kenapa Kita Butuh Norma?',sub:'Pendidikan Pancasila · Kelas 7',uli:'baca',music:'ceria',theme:'kertas',audio:'vid/norma7/',unit:{c:'k7',s:'pancasila',t:'Patuh terhadap norma'},scenes:[
 {label:'Main tanpa aturan',beats:[
  {say:'Bayangkan main sepak bola [tanpa aturan]. Boleh pegang bola, boleh dorong teman, gawangnya boleh dipindah.',uli:'teropong',min:10,fx:[['pop','@3']]},
  {say:'Kira-kira apa yang terjadi? [Coba tebak dulu].',uli:'ide',min:7,fx:[['hmm','@3'],['tick','@5',2.5]]},
  {say:'Pasti [kacau]! Ada yang curang, ada yang terluka, dan semua bertengkar.',uli:'teropong',min:8,fx:[['whoosh','@2']]}],
  draw(k,t){fieldK();const ch=k(2,'@2',.5);const pts=[[300,560],[460,820],[640,560],[780,860],[380,980],[720,700]];
   pts.forEach(([x,y],i)=>{const jx=ch>0?Math.sin(t*9+i*2)*30:Math.sin(t*1.5+i)*8,jy=ch>0?Math.cos(t*8+i)*24:0;kidFront(x+jx,y+jy,.32,k(0,'@3',.5,i*.08))});socBall(540+Math.sin(t*(ch>0?7:1.2))*(ch>0?160:60),720,26);
   chip(540,1200,'tanpa aturan',C.p,k(0,'@3',.5),44);qmark(540,420,90,k(1,'@3',.4)*(1-ch),t,'#e8590c');if(ch>0)chip(540,420,'kacau!',C.p,ch,60)}},
 {label:'Norma',beats:[
  {say:'Aturan membuat permainan jadi [aman] dan [adil].',uli:'ide',min:6,fx:[['ding','@4']]},
  {say:'Dalam hidup sehari-hari, aturan seperti itu disebut [norma].',uli:'baca',min:7,fx:[['pop','@8']]},
  {say:'Kita butuh norma karena manusia adalah [makhluk sosial]: kita hidup bersama dan membutuhkan orang lain.',uli:'baca',min:10,fx:[['pop','@6']]}],
  draw(k,t){if(k(2,0,.1)<=0){fieldK();[[300,700],[420,880],[660,700],[780,880]].forEach(([x,y])=>kidFront(x,y,.32,1));socBall(540,720,26);chip(540,1200,'aman dan adil',C.g,k(0,'@4',.5),48);chip(540,400,'norma',C.b,k(1,'@8',.5),64);return}
   const p=k(2,'@6',.8);[[270,760],[540,700],[810,760]].forEach(([x,y],i)=>kidFront(x,y,.5,clamp(p*3-i)));for(let i=0;i<2;i++){line(340+i*270,660,470+i*270,660,clamp(p*2-.5),'#e8590c',6,[12,10])}chip(540,1150,'makhluk sosial',C.o,p,52)}},
 {label:'Siapa yang menegur?',beats:[
  {say:'Ada [empat] norma. Cara gampang membedakannya: lihat [siapa yang menegur] kalau aturannya dilanggar.',uli:'ide',min:11,fx:[['pop','@3'],['pop','@3+.4'],['pop','@3+.8'],['pop','@3+1.2']]}],
  draw(k,t){[[300,560],[780,560],[300,960],[780,960]].forEach(([x,y],i)=>normCard(i,x,y,k(0,'@3',.5,i*.3),0));chip(540,300,'siapa yang menegur?',C.p,k(0,'@11',.5),48)}},
 {label:'Dari dalam diri',beats:[
  {say:'Kalau kamu mencontek dan tidak ketahuan, hatimu tetap [tidak tenang], kan?',uli:'ide',min:8,fx:[['hmm','@9']]},
  {say:'Yang menegur adalah [hati nurani]. Itulah norma [kesusilaan], sanksinya rasa bersalah.',uli:'baca',min:9,fx:[['ding','@10']]},
  {say:'Norma [agama] berasal dari ajaran agama. Melanggarnya berarti berdosa.',uli:'baca',min:7,fx:[['pop','@1']]}],
  draw(k,t){if(k(2,0,.1)>0){normCard(0,540,700,k(2,'@1',.5),1);return}kidFront(380,800,.6,1);const a=k(0,'@9',.8);if(a>0){const pul=1+.12*Math.sin(t*5);heart(380,840,1.5*pul,a,'#ff6b6b');txt('!',380,850,46,'#fff',a,'center',800)}
   frect(560,560,330,240,18,'#fff','#ced4da',4);for(let i=0;i<4;i++)line(600,620+i*45,850,620+i*45,1,'#adb5bd',5);txt('ulangan',725,840,40,'#495057',1,'center',700);
   if(k(1,0,.1)>0)normCard(1,540,1060,k(1,'@10',.5),1)}},
 {label:'Dari orang lain',beats:[
  {say:'Pergi tanpa pamit? Orang lain menganggapmu [tidak sopan]. Kamu ditegur atau jadi malu. Itu norma [kesopanan].',uli:'teropong',min:11,fx:[['pop','@15']]},
  {say:'Naik motor tanpa [helm]? Polisi memberi tilang. Aturan ini dibuat negara dan [memaksa]. Itu norma [hukum].',uli:'teropong',min:11,fx:[['pop','@14']]}],
  draw(k,t){if(k(1,0,.1)<=0){icOrang(280,600,1.3);frect(780,380,170,330,10,'#c08552',NV,6);fcirc(920,550,10,'#ffd43b',null);kidFront(lerp(560,720,k(0,'@2',3)),620,.45,1);txt('pergi tanpa pamit',680,860,40,'#495057',k(0,'@2',.5),'center',700);txt('Tidak sopan!',280,420,50,'#e8590c',k(0,'@6',.5),'center',700);normCard(2,540,1000,k(0,'@15',.5),1);return}
   motor(540,600,1);fcirc(560,450,36,'#f5c49b',NV,4);frect(520,480,80,90,26,'#4dabf7',NV,4);cross(680,420,46,k(1,'@3',.5));txt('tanpa helm',680,350,40,'#e03131',k(1,'@3',.5),'center',700);normCard(3,540,1000,k(1,'@14',.5),1)}},
 {label:'Coba sendiri',beats:[
  {say:'Sekarang kamu jawab. Rani berbohong kepada ibunya, lalu terus merasa bersalah. Norma apa yang menegurnya? Pikirkan dulu.',uli:'ide',min:12,fx:[['tick','@14',3]]},
  {say:'Norma [kesusilaan], karena yang menegur adalah hati nuraninya sendiri.',uli:'sorak',min:7,fx:[['tada','@2']]},
  {say:'Tantangan! Norma yang dibuat lembaga negara dan bersifat memaksa adalah norma apa? Jawab di soal berikutnya.',uli:'sorak',min:8,fx:[['pop',0]]}],
  draw(k,t){if(k(2,0,.1)>0){txt('TANTANGAN!',540,600,90,'#e8590c',k(2,0,.5),'center',700);txt('dibuat negara, memaksa = norma … ?',540,750,44,NV,k(2,'@3',.5),'center',700);return}
   const a=k(1,'@2',.5);[[300,560],[780,560],[300,960],[780,960]].forEach(([x,y],i)=>normCard(i,x,y,1,a>0&&i===1));if(a<=0)qmark(540,760,90,k(0,'@14',.4),t,'#e8590c')}}]};
VIDS.norma7.note=(si,k)=>null;
/* ===== sujud7: tiga sujud, tiga alasan (vector, analogi terima kasih, penghapus, dipanggil) ===== */
function sujudSil(x,y,s,p,col='#364fc7'){popAt(p,x,y,()=>{g.scale(s,s);sajadahS(0,58,380,26,1,'#2b8a3e');g.save();g.lineCap='round';g.lineJoin='round';g.strokeStyle=col;
 g.lineWidth=44;g.beginPath();g.moveTo(-165,30);g.lineTo(-60,30);g.lineTo(-75,-60);g.quadraticCurveTo(0,-70,60,-5);g.stroke();g.lineWidth=30;g.beginPath();g.moveTo(55,-10);g.lineTo(80,36);g.stroke();g.restore();fcirc(108,14,32,col,null)})}
function giftBox(x,y,s,p){popAt(p,x,y,()=>{g.scale(s,s);frect(-80,-40,160,120,10,'#ff8787',NV,5);frect(-90,-70,180,40,10,'#fa5252',NV,5);frect(-14,-70,28,150,4,'#ffd43b',null);g.beginPath();g.ellipse(-30,-85,30,16,.4,0,TAU);g.ellipse(30,-85,30,16,-.4,0,TAU);stroke('#fab005',8);g.stroke()})}
function eraser(x,y,p,rot){popAt(p,x,y,()=>{g.rotate(rot||0);frect(-70,-30,140,60,10,'#ffc9c9',NV,5);frect(10,-30,60,60,10,'#4dabf7',NV,5)})}
function mushaf(x,y,p,mark){popAt(p,x,y,()=>{frect(-240,-160,240,320,14,'#fff9db',NV,5);frect(0,-160,240,320,14,'#fff9db',NV,5);for(let i=0;i<6;i++){line(-210,-110+i*45,-30,-110+i*45,1,'#adb5bd',6);line(30,-110+i*45,210,-110+i*45,1,'#adb5bd',6)}
 if(mark>0){g.save();g.globalAlpha=clamp(mark);fcirc(180,-20,26,'#2b8a3e',NV,4);g.beginPath();g.moveTo(180,-36);g.lineTo(190,-14);g.lineTo(170,-14);g.closePath();g.fillStyle='#fff';g.fill();line(30,-20,150,-20,1,'#ffd43b',14);g.restore()}})}
const SJD=[['syukur','dapat nikmat','#2b8a3e'],['sahwi','lupa dalam salat','#e8590c'],['tilawah','ayat sajdah','#1c7ed6']];
function sjdCard(i,x,y,p,hi,hide){const[n,c,col]=SJD[i];popAt(p,x,y,()=>{frect(-150,-140,300,280,22,hi?'#fff9db':'#fff',hi?col:'#ced4da',hi?8:4);txt('sujud',0,-60,36,'#868e96',1,'center',700);txt(n,0,0,54,col,1,'center',700);if(!hide)txt(c,0,70,32,NV,1,'center',600);else txt('?',0,80,60,'#e8590c',1,'center',700)})}
VIDS.sujud7={title:'Tiga Sujud, Tiga Alasan',sub:'PAI · Kelas 7',uli:'baca',music:'none',theme:'vector',audio:'vid/sujud7/',unit:{c:'k7',s:'pai',t:'Sujud syukur, sahwi, dan tilawah'},scenes:[
 {label:'Tiga sujud',beats:[
  {say:'Selain sujud dalam salat, ada tiga sujud khusus: sujud [syukur], sujud [sahwi], dan sujud [tilawah].',uli:'baca',min:10,fx:[['pop','@5'],['pop','@8'],['pop','@11']]},
  {say:'Bagaimana cara membedakannya supaya tidak tertukar? [Coba tebak dulu].',uli:'ide',min:8,fx:[['hmm','@5'],['tick','@7',2.5]]}],
  draw(k,t){[0,1,2].forEach(i=>sjdCard(i,200+i*340,640,k(0,['@5','@8','@11'][i],.5),0,1));sujudSil(540,1050,.9,k(0,0,.6));qmark(540,360,90,k(1,'@5',.4),t,'#e8590c')}},
 {label:'Lihat sebabnya',beats:[
  {say:'Rahasianya: lihat [sebabnya]. Setiap sujud punya alasan yang berbeda.',uli:'ide',min:7,fx:[['ding','@2']]},
  {say:'Kita pakai tiga contoh dari kehidupan sehari-hari.',uli:'baca',min:5}],
  draw(k,t){chip(540,420,'lihat sebabnya',C.p,k(0,'@2',.5),60);giftBox(220,800,1,k(1,0,.5));eraser(540,800,k(1,0,.5,.3),-.2);bubbleL(860,780,'Dika!',k(1,0,.5,.6),'#1c7ed6',52)}},
 {label:'Syukur',beats:[
  {say:'Kalau temanmu memberi hadiah, kamu bilang [terima kasih], kan?',uli:'lambai',min:7,fx:[['pop','@1']]},
  {say:'Saat kita mendapat nikmat atau selamat dari bahaya, kita berterima kasih kepada Allah dengan sujud [syukur].',uli:'baca',min:10,fx:[['ding','@14']]},
  {say:'Sujud syukur dilakukan [sekali], di luar salat.',uli:'hitung',min:6,fx:[['pop','@4']]}],
  draw(k,t){if(k(1,0,.1)<=0){giftBox(540,640,1.6,k(0,'@1',.5));chip(540,1000,'terima kasih!',C.g,k(0,'@4',.5),56);return}
   frect(200,380,280,330,14,'#fff',NV,5);txt('RAPOR',340,440,40,NV,1,'center',700);txt('A',340,600,120,'#2b8a3e',1,'center',800);txt('nikmat',340,760,40,'#2b8a3e',1,'center',700);sujudSil(720,620,.75,k(1,'@14',.6));
   sjdCard(0,540,1040,k(1,'@14',.5),1);chip(540,1250,'sekali, di luar salat',C.g,k(2,'@4',.5),40)}},
 {label:'Sahwi',beats:[
  {say:'Kalau kamu salah menulis, kamu pakai [penghapus] untuk memperbaikinya.',uli:'tulis',min:7,fx:[['erase','@5',1.5]]},
  {say:'Kalau kita [lupa] dalam salat, misalnya ragu jumlah rakaat, kita memperbaikinya dengan sujud [sahwi]. Sahwi artinya lupa.',uli:'ide',min:12,fx:[['ding','@14']]},
  {say:'Caranya: [dua kali] sujud di akhir salat, sebelum salam.',uli:'hitung',min:7,fx:[['pop','@1']]}],
  draw(k,t){if(k(1,0,.1)<=0){frect(220,420,640,360,16,'#fff',NV,5);const e=k(0,'@5',1.5);txt('Saya',420,620,64,NV,1,'center',600);g.save();g.globalAlpha=1-clamp(e*1.5);txt('belajr',640,620,64,'#e03131',1,'center',600);g.restore();txt('belajar',640,620,64,'#2b8a3e',clamp(e*2-1),'center',600);eraser(lerp(860,700,clamp(e*1.3)),lerp(900,600,clamp(e*1.3)),1,-.3);return}
   const r=k(1,'@6',.5);txt('rakaat ke-3 atau ke-4?',540,420,50,NV,r,'center',700);qmark(540,560,70,r,t,'#e8590c');sjdCard(1,540,860,k(1,'@14',.5),1);
   const d=k(2,'@1',.6);if(d>0){sujudSil(380,1120,.5,d);sujudSil(700,1120,.5,clamp(d*2-1));txt('× 2, sebelum salam',540,1250,44,NV,d,'center',700)}}},
 {label:'Tilawah',beats:[
  {say:'Kalau namamu [dipanggil], kamu menjawab, kan?',uli:'lambai',min:6,fx:[['pop','@2']]},
  {say:'Di dalam Al-Qur\'an ada ayat yang mengajak kita sujud, namanya [ayat sajdah]. Biasanya ada tandanya di pinggir halaman.',uli:'baca',min:11,fx:[['sparkle','@9']]},
  {say:'Saat membaca atau mendengarnya, kita sujud [tilawah] satu kali. Tilawah artinya membaca.',uli:'baca',min:9,fx:[['ding','@6']]}],
  draw(k,t){if(k(1,0,.1)<=0){bubbleL(540,520,'Dika!',k(0,'@2',.5),'#1c7ed6',70);kidFront(540,900,.6,1);return}
   mushaf(540,560,1,k(1,'@9',1));if(k(1,'@9',.1)>0)chip(820,800,'tanda ayat sajdah',C.g,k(1,'@9',.5),38);sjdCard(2,540,1020,k(2,'@6',.5),1)}},
 {label:'Coba sendiri',beats:[
  {say:'Sekarang kamu jawab. Dika lupa duduk tasyahud awal dalam salatnya. Sujud apa yang dilakukan? Pikirkan dulu.',uli:'ide',min:12,fx:[['tick','@13',3]]},
  {say:'Sujud [sahwi], karena sebabnya adalah lupa dalam salat.',uli:'sorak',min:7,fx:[['tada','@2']]},
  {say:'Tantangan! Sujud karena mendapat nikmat disebut sujud apa? Jawab di soal berikutnya.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){if(k(2,0,.1)>0){txt('TANTANGAN!',540,620,90,'#e8590c',k(2,0,.5),'center',700);txt('dapat nikmat = sujud … ?',540,770,50,NV,k(2,'@3',.5),'center',700);return}
   const a=k(1,'@2',.5);[0,1,2].forEach(i=>sjdCard(i,200+i*340,720,1,a>0&&i===1));if(a<=0)qmark(540,1050,90,k(0,'@13',.4),t,'#e8590c');else chip(540,1050,'lupa → sahwi',C.o,a,52)}}]};
VIDS.sujud7.note=(si,k)=>null;
/* ===== biner7: kok bisa komputer cuma pakai 0 dan 1? (pixel terang, analogi saklar lampu & nilai uang) ===== */
function pLamp(x,y,on,lbl,val,p=1){if(p<=0)return;const c=on?'#ffd43b':'#adb5bd';if(on){pdisk(x,y,92,'#fff3bf')}pdisk(x,y,70,PXD);pdisk(x,y,62,c);if(on)pr(x-28,y-36,16,16,'#fff');pr(x-30,y+66,60,40,'#868e96');pr(x-30,y+76,60,6,PXD);pr(x-30,y+92,60,6,PXD);
 pBox(x-50,y+140,100,120,'#f1f3f5');pr(x-14,y+(on?156:200),28,44,on?'#40c057':'#fa5252');
 hud(()=>{if(lbl!==undefined&&lbl!==null)pT(String(lbl),x,y+290,8,on?'#2b8a3e':'#868e96','center',1);if(val)pT(val,x,y-150,6,'#1c7ed6','center',1)})}
VIDS.biner7={title:'Kok Bisa Komputer Cuma Pakai 0 dan 1?',sub:'Informatika · Kelas 7',uli:'hitung',music:'chip',theme:'pixel',audio:'vid/biner7/',unit:{c:'k7',s:'informatika',t:'Sistem komputer'},scenes:[
 {label:'Cuma 0 dan 1',beats:[
  {say:'Komputer bisa menampilkan foto, lagu, dan game.',uli:'lambai',min:6,fx:[['blip','@2'],['blip','@3'],['blip','@5']]},
  {say:'Tapi di dalamnya, semua disimpan hanya dengan dua angka: [nol] dan [satu]. Kok bisa? [Coba tebak dulu].',uli:'ide',min:11,fx:[['blip','@9'],['tick','@14',2.5]]}],
  draw(k,t){pxBg('#e7f5ff','#f1f3f5',1100);pBox(240,340,600,420,'#343a40');pr(270,370,540,360,'#74c0fc');pr(500,760,80,60,'#868e96');pr(400,820,280,30,'#868e96');
   const a=k(0,'@2',.4),b=k(0,'@3',.4),c=k(0,'@5',.4);if(a>0){pr(300,420,160,120,'#ffd43b');pdisk(340,460,18,'#fff')}if(b>0){pr(500,420,40,120,'#cc5de8');pr(540,400,16,140,PXD);pdisk(500,540,20,PXD)}if(c>0){pr(620,560,140,40,'#40c057');pr(660,540,60,20,'#40c057')}
   const d=k(1,'@9',1);hud(()=>{if(d>0){let s2='';for(let i=0;i<14;i++)s2+=(hash(i+Math.floor(t*4))>.5?'1':'0');pT(s2,540,940,9,'#1c7ed6','center',d)}pT('?',540,1180,12,'#e8590c','center',k(1,'@14',.4))})}},
 {label:'Saklar',beats:[
  {say:'Di dalam komputer ada jutaan [saklar] super kecil.',uli:'eksperimen',min:6,fx:[['blip','@4']]},
  {say:'Saklar hanya punya dua keadaan, seperti lampu di rumahmu: [nyala] atau [mati].',uli:'ide',min:8,fx:[['click','@8'],['click','@10']]},
  {say:'Nyala ditulis [satu]. Mati ditulis [nol]. Itulah [bilangan biner].',uli:'hitung',min:8,fx:[['ding','@8']]}],
  draw(k,t){pxBg('#e7f5ff','#f1f3f5',1100);const on=k(1,'@8',.1)>0&&k(1,'@10',.1)<=0?1:(k(2,0,.1)>0?Math.floor(t*.8)%2===0:0);pLamp(540,560,!!on,k(2,0,.1)>0?(on?1:0):null);
   hud(()=>{pT('SAKLAR',540,300,8,PXD,'center',k(0,'@4',.5));if(k(1,'@8',.1)>0)pT(on?'NYALA':'MATI',540,1000,9,on?'#2b8a3e':'#e03131','center',1);pT('BILANGAN BINER',540,1150,7,'#1c7ed6','center',k(2,'@8',.6))})}},
 {label:'Banyak lampu',beats:[
  {say:'Satu lampu hanya bisa memberi dua pilihan. Tapi kalau lampunya [tiga], polanya jadi banyak!',uli:'ide',min:10,fx:[['blip','@11']]},
  {say:'Mati-mati-nyala, mati-nyala-mati, dan seterusnya. Ada [delapan] pola berbeda.',uli:'hitung',min:9,fx:[['ding','@10']]}],
  draw(k,t){pxBg('#e7f5ff','#f1f3f5',1100);const n=k(0,'@11',.1)>0?Math.floor(t*1.2)%8:1;const bits=[(n>>2)&1,(n>>1)&1,n&1];[260,540,820].forEach((x,i)=>pLamp(x,560,!!bits[i],bits[i]));
   hud(()=>pT('8 POLA',540,1150,9,'#1c7ed6','center',k(1,'@10',.5)))}},
 {label:'Nilai setiap lampu',beats:[
  {say:'Rahasianya: setiap lampu punya [nilai], seperti uang yang nilainya berbeda-beda.',uli:'ide',min:9,fx:[['blip','@6']]},
  {say:'Lampu kanan bernilai [satu], lampu tengah [dua], lampu kiri [empat].',uli:'hitung',min:8,fx:[['pop','@3'],['pop','@5'],['pop','@7']]},
  {say:'Untuk membaca biner, [jumlahkan] nilai lampu yang menyala. Nol satu satu: dua tambah satu, sama dengan [tiga].',uli:'hitung',min:12,fx:[['ding','@15']]}],
  draw(k,t){pxBg('#e7f5ff','#f1f3f5',1100);const ex=k(2,'@6',.1)>0;const bits=ex?[0,1,1]:[0,0,0];const vals=['4','2','1'],dl=['@7','@5','@3'];
   [260,540,820].forEach((x,i)=>pLamp(x,560,!!bits[i],ex?bits[i]:null,k(1,dl[i],.3)>0?vals[i]:null));hud(()=>{if(ex)pT('2 + 1 = 3',540,1150,10,'#2b8a3e','center',k(2,'@12',.6))})}},
 {label:'Tebak 101',beats:[
  {say:'Sekarang coba: satu nol satu. Berapa nilainya? [Tebak dulu].',uli:'ide',min:9,fx:[['tick','@6',3]]},
  {say:'Lampu empat dan lampu satu menyala. Empat tambah satu sama dengan [lima]. Jadi seratus satu dalam biner adalah lima.',uli:'sorak',min:12,fx:[['tada','@7']]}],
  draw(k,t){pxBg('#e7f5ff','#f1f3f5',1100);const bits=[1,0,1];[260,540,820].forEach((x,i)=>pLamp(x,560,!!bits[i],bits[i],['4','2','1'][i]));
   hud(()=>{const a=k(1,'@7',.6);if(a>0)pT('4 + 1 = 5',540,1150,11,'#2b8a3e','center',a);else pT('101 = ?',540,1150,11,'#e8590c','center',k(0,0,.5))})}},
 {label:'Coba sendiri',beats:[
  {say:'Kalau semua lampu menyala, satu satu satu, berapa nilainya? Pikirkan dulu.',uli:'ide',min:9,fx:[['tick','@7',3]]},
  {say:'Empat tambah dua tambah satu, sama dengan [tujuh]. Dengan pola nyala-mati seperti ini, komputer menyimpan angka, huruf, bahkan gambar!',uli:'sorak',min:12,fx:[['tada','@7']]},
  {say:'Tantangan! Bilangan biner hanya terdiri atas angka apa saja? Jawab di soal berikutnya.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){pxBg('#e7f5ff','#f1f3f5',1100);if(k(2,0,.1)>0){hud(()=>{pT('TANTANGAN!',540,560,12,'#e8590c','center',k(2,0,.5));pT('BINER = ANGKA ... ?',540,760,7,PXD,'center',k(2,'@3',.5))});return}
   [260,540,820].forEach((x,i)=>pLamp(x,560,true,1,['4','2','1'][i]));hud(()=>{const a=k(1,'@7',.6);if(a>0)pT('4 + 2 + 1 = 7',540,1150,10,'#2b8a3e','center',a);else pT('111 = ?',540,1150,11,'#e8590c','center',k(0,0,.5))})}}]};
VIDS.biner7.note=(si,k)=>null;
/* ===== pivot7: dribbling & pivot (kapur papan taktik, analogi bola bekel & jangka) ===== */
function bball(x,y,r,p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);fcirc(x,y,r,'#e8590c',C.w,4);g.beginPath();g.moveTo(x-r,y);g.lineTo(x+r,y);g.moveTo(x,y-r);g.lineTo(x,y+r);stroke('#2b2b2b',3);g.stroke();g.restore()}
function chalkPlayer(x,y,ph,o={}){/* pemain tampak samping dari garis kapur, tanpa wajah; ph: fase langkah */const a=Math.sin(ph)*.5;g.save();g.translate(x,y);g.scale(1.4,1.4);g.lineCap='round';
 fcirc(0,-230,34,null,C.w,6);line(0,-195,0,-80,1,C.w,8);line(0,-80,Math.sin(a)*70,0,1,C.w,8);line(0,-80,-Math.sin(a)*70,0,1,C.w,8);
 line(0,-170,-50*Math.cos(a),-110,1,C.w,7);if(o.hand)line(0,-170,o.hand[0],o.hand[1],1,C.w,7);else line(0,-170,50,-120,1,C.w,7);g.restore()}
function foot(x,y,rot,col,lbl,p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.rotate(rot);g.beginPath();g.ellipse(0,0,30,52,0,0,TAU);stroke(col,6);g.stroke();if(lbl)txt(lbl,0,14,36,col,1,'center',700);g.restore()}
function jangka(x,y,ang,p){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);const tx=x+Math.cos(ang)*170,ty=y+Math.sin(ang)*170;line(x,y,(x+tx)/2,y-200,1,C.w,7);line(tx,ty,(x+tx)/2,y-200,1,C.w,7);fcirc((x+tx)/2,y-210,14,null,C.w,5);fcirc(x,y,8,C.y,null);
 g.beginPath();g.arc(x,y,170,-Math.PI*.1,ang);stroke(C.b,5);g.stroke();g.restore()}
VIDS.pivot7={title:'Kok Bisa Pemain Basket Berputar Tanpa Melanggar?',sub:'PJOK · Kelas 7',uli:'sorak',music:'ceria',theme:'chalk',audio:'vid/pivot7/',unit:{c:'k7',s:'pjok',t:'Bola basket'},scenes:[
 {label:'Tidak boleh lari',beats:[
  {say:'Dalam bola basket, kamu [tidak boleh] berlari sambil memeluk bola.',uli:'teropong',min:7,fx:[['pop','@5']]},
  {say:'Lalu, bagaimana pemain membawa bola dan berputar menghindari lawan? [Coba tebak dulu].',uli:'ide',min:9,fx:[['hmm','@7'],['tick','@9',2.5]]}],
  draw(k,t){line(100,1000,980,1000,1,C.dim,5);chalkPlayer(540,1000,t*6,{hand:[40,-150]});bball(596,790,40);cross(540,430,70,k(0,'@5',.5));qmark(840,600,90,k(1,'@7',.4),t,C.y)}},
 {label:'Traveling',beats:[
  {say:'Berjalan lebih dari [dua langkah] sambil memegang bola itu pelanggaran.',uli:'hitung',min:8,fx:[['pop','@2'],['pop','@3'],['pop','@4']]},
  {say:'Namanya [traveling]. Wasit akan meniup peluit, dan bola diberikan ke lawan.',uli:'teropong',min:9,fx:[['whoosh','@6']]}],
  draw(k,t){[[300,1050,-.1],[460,850,.1],[620,650,-.1]].forEach(([x,y,r],i)=>foot(x,y,r,i<2?C.w:C.p,String(i+1),k(0,['@2','@3','@4'][i],.4)));cross(760,620,60,k(0,'@5',.5));
   chip(540,380,'traveling',C.p,k(1,'@0',.5),60);txt('PRIIT!',820,860,64,C.y,k(1,'@6',.4),'center',800)}},
 {label:'Dribbling',beats:[
  {say:'Cara pertama: [dribbling]. Bola dipantulkan ke lantai sambil berjalan atau berlari.',uli:'sorak',min:9,fx:[['hop','@3',4]]},
  {say:'Seperti memantulkan bola bekel. Dorong bola dengan [ujung jari], jangan ditepuk dengan telapak tangan.',uli:'tulis',min:10,fx:[['pop','@9']]}],
  draw(k,t){line(80,1000,1000,1000,1,C.dim,5);const ph=t*5,x=lerp(260,820,(t*.08)%1),b=Math.abs(Math.sin(ph));chalkPlayer(x,1000,ph,{hand:[60,-110]});bball(x+90,1000-36-b*160,36);chip(540,300,'dribbling',C.o,k(0,'@0',.5),60);
   if(k(1,'@9',.1)>0){g.save();g.translate(540,450);[-30,-10,10,30].forEach((d,i)=>line(d,-40,d*1.2,40,1,C.w,10));g.restore();txt('ujung jari',540,570,48,C.y,k(1,'@9',.5),'center',700)}}},
 {label:'Pivot seperti jangka',beats:[
  {say:'Cara kedua: [pivot]. Saat memegang bola, satu kaki tetap menempel di lantai sebagai [poros].',uli:'hitung',min:10,fx:[['pop','@9']]},
  {say:'Kaki yang lain boleh melangkah berputar ke mana saja.',uli:'teropong',min:7,fx:[['slide','@2',3]]},
  {say:'Seperti [jangka]! Satu kaki diam di tengah, kaki lainnya berputar membuat lingkaran.',uli:'ide',min:9,fx:[['chalk','@4',3]]}],
  draw(k,t){if(k(2,0,.1)>0){jangka(540,780,lerp(-.1,Math.PI*1.8,k(2,'@4',3)),1);chip(540,360,'seperti jangka',C.b,k(2,'@4',.5),52);return}
   txt('dilihat dari atas',540,330,40,C.dim,1,'center',700);foot(540,700,0,C.y,'P',k(0,'@9',.4));if(k(0,'@9',.1)>0)chip(250,700,'kaki poros',C.y,1,40);
   const ang=lerp(.3,Math.PI*1.6,k(1,'@2',3));g.save();g.setLineDash([12,10]);g.beginPath();g.arc(540,700,200,.3,ang);stroke(C.b,5);g.stroke();g.restore();foot(540+Math.cos(ang)*200,700+Math.sin(ang)*200,ang+Math.PI/2,C.w,'',1)}},
 {label:'Kalau poros pindah?',beats:[
  {say:'Kalau kaki poros ikut terangkat lalu pindah tempat, bagaimana? [Pikirkan dulu].',uli:'ide',min:9,fx:[['tick','@6',3]]},
  {say:'Itu [traveling]! Kaki poros harus tetap di tempatnya sampai bola dioper, ditembak, atau mulai didribel.',uli:'teropong',min:11,fx:[['erase','@1']]}],
  draw(k,t){txt('dilihat dari atas',540,330,40,C.dim,1,'center',700);const m=k(0,'@2',1.5);if(m>0){g.save();g.setLineDash([10,10]);g.beginPath();g.ellipse(540,700,30,52,0,0,TAU);stroke(C.dim,5);g.stroke();g.restore();txt('tempat semula',540,800,34,C.dim,1,'center',700)}foot(540+m*160,700-m*60,0,C.y,'P',1);foot(400,820,.4,C.w,'',1);if(m>0)arrow(560,700,520+m*160,660-m*60,m,C.p,6);
   const a=k(1,'@1',.5);if(a>0){cross(700,560,60,a);chip(540,1050,'traveling!',C.p,a,56)}else qmark(540,1050,90,k(0,'@6',.4),t,C.y)}},
 {label:'Coba sendiri',beats:[
  {say:'Jadi ingat: membawa bola sambil memantulkannya disebut [dribbling]. Berputar dengan satu kaki sebagai poros disebut [pivot].',uli:'baca',min:12,fx:[['pop','@8'],['pop','@16']]},
  {say:'Coba di lapangan: pegang bola, tempelkan satu kaki, lalu berputar setengah lingkaran tanpa mengangkat kaki poros.',uli:'sorak',min:10},
  {say:'Tantangan! Memutar badan dengan satu kaki sebagai poros disebut apa? Jawab di soal berikutnya.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){if(k(2,0,.1)>0){txt('TANTANGAN!',540,620,90,C.y,k(2,0,.5),'center',700);txt('berputar, satu kaki poros = … ?',540,770,48,C.w,k(2,'@3',.5),'center',600);return}
   chip(540,480,'dribbling = memantulkan bola',C.o,k(0,'@8',.5),44);chip(540,640,'pivot = satu kaki poros',C.b,k(0,'@16',.5),44);
   if(k(1,0,.1)>0){foot(540,960,0,C.y,'P',1);const ang=Math.PI*(.2+((t*.4)%1));foot(540+Math.cos(ang)*170,960+Math.sin(ang)*170*.6,ang,C.w,'',1)}}}]};
VIDS.pivot7.note=(si,k)=>null;
/* ===== motif7: ragam hias & kawung (kertas, analogi stempel) ===== */
function kawungU(x,y,r,col='#8d5524',bg='#fff4e6',p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);[0,1,2,3].forEach(i=>{g.save();g.rotate(Math.PI/4+i*Math.PI/2);g.beginPath();g.ellipse(r*.5,0,r*.5,r*.3,0,0,TAU);g.fillStyle=col;g.fill();g.beginPath();g.ellipse(r*.55,0,r*.3,r*.14,0,0,TAU);g.fillStyle=bg;g.fill();g.restore()});fcirc(0,0,r*.12,'#e8590c',null);g.restore()}
function floraU(x,y,r,p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.beginPath();g.moveTo(-r,0);g.bezierCurveTo(-r*.5,-r*.6,r*.5,r*.6,r,0);stroke('#2b8a3e',6);g.stroke();[[-.5,-.2,-.6],[.5,.2,.6]].forEach(([a,b,rot])=>{g.save();g.translate(a*r,b*r);g.rotate(rot);g.beginPath();g.ellipse(0,-r*.22,r*.12,r*.26,0,0,TAU);g.fillStyle='#69db7c';g.fill();g.restore()});fcirc(0,0,r*.16,'#f06595',null);g.restore()}
function triU(x,y,r,p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.beginPath();g.moveTo(x,y-r*.5);g.lineTo(x+r*.5,y+r*.4);g.lineTo(x-r*.5,y+r*.4);g.closePath();g.fillStyle='#1c7ed6';g.fill();g.restore()}
function stamp(x,y,s,down){g.save();g.translate(x,y-(1-down)*70);frect(-60*s,-170*s,120*s,110*s,16*s,'#c08552',NV,5);frect(-90*s,-60*s,180*s,60*s,10*s,'#e9ecef',NV,5);g.restore()}
VIDS.motif7={title:'Kok Bisa Motif Batik Rapi Berulang?',sub:'Seni Rupa · Kelas 7',uli:'tulis',music:'ceria',theme:'kertas',audio:'vid/motif7/',unit:{c:'k7',s:'seni',t:'Mendesain ragam hias'},scenes:[
 {label:'Rapi berulang',beats:[
  {say:'Lihat kain batik ini. Polanya [rapi] dan berulang dari ujung ke ujung.',uli:'teropong',min:8,fx:[['pop','@3']]},
  {say:'Kok bisa serapi itu? [Coba tebak dulu].',uli:'ide',min:7,fx:[['hmm','@2'],['tick','@4',2.5]]}],
  draw(k,t){const p=k(0,'@3',.8);frect(110,300,860,860,10,'#fff4e6','#c08552',6);g.save();rr(g,110,300,860,860,10);g.clip();for(let i=0;i<6;i++)for(let j=0;j<6;j++)kawungU(180+i*144,370+j*144,130,'#8d5524','#fff4e6',clamp(p*3-(i+j)*.12));g.restore();qmark(540,1240,80,k(1,'@2',.4),t,'#e8590c')}},
 {label:'Satu bentuk kecil',beats:[
  {say:'Rahasianya: semua dimulai dari [satu bentuk kecil]. Bentuk ini disebut [motif].',uli:'ide',min:9,fx:[['pop','@9']]}],
  draw(k,t){const z=k(0,'@3',1.2);frect(110,300,860,860,10,'#fff4e6','#c08552',6);g.save();rr(g,110,300,860,860,10);g.clip();g.globalAlpha=1-z*.75;for(let i=0;i<6;i++)for(let j=0;j<6;j++)kawungU(180+i*144,370+j*144,130);g.restore();
   if(z>0){frect(540-200*z,730-200*z,400*z,400*z,20,'#fff4e6','#e8590c',6);kawungU(540,730,360*z)}chip(540,1240,'motif',C.o,k(0,'@9',.5),56)}},
 {label:'Seperti stempel',beats:[
  {say:'Bayangkan sebuah [stempel]. Satu bentuk dicap ke kanan, lalu ke bawah, berulang-ulang.',uli:'tulis',min:10,fx:[['pop','@4'],['pop','@5'],['pop','@6'],['pop','@7']]},
  {say:'Dari satu motif, jadilah pola yang besar dan rapi.',uli:'sorak',min:6},
  {say:'Hiasan dengan pola yang diulang-ulang seperti ini disebut [ragam hias].',uli:'baca',min:8,fx:[['ding','@9']]}],
  draw(k,t){frect(110,300,860,860,10,'#fffaf0','#ced4da',4);const n=Math.floor(k(0,'@3',8)*16+k(1,0,1)*20);const tot=Math.min(36,n);
   g.save();rr(g,110,300,860,860,10);g.clip();for(let q=0;q<tot;q++){const i=q%6,j=Math.floor(q/6);kawungU(180+i*144,370+j*144,130)}g.restore();
   if(tot<36&&k(0,'@3',.1)>0){const i=tot%6,j=Math.floor(tot/6),ph=(t*3)%1;stamp(180+i*144,370+j*144+20,.7,ph<.5?ph*2:1-(ph-.5)*2)}chip(540,1240,'ragam hias',C.p,k(2,'@9',.5),56)}},
 {label:'Motif kawung',beats:[
  {say:'Contoh terkenal: motif [kawung].',uli:'teropong',min:5,fx:[['pop','@3']]},
  {say:'Bentuknya [empat bulatan lonjong] yang bertemu di tengah, seperti irisan buah kolang-kaling.',uli:'ide',min:10,fx:[['pop','@4'],['pop','@4+.4'],['pop','@4+.8'],['pop','@4+1.2']]},
  {say:'Karena tersusun dari bentuk bangun seperti lingkaran dan elips, kawung termasuk motif [geometris].',uli:'hitung',min:10,fx:[['ding','@12']]}],
  draw(k,t){const r=380;g.save();g.translate(540,700);[0,1,2,3].forEach(i=>{const p=k(1,'@4',.4,i*.4);if(p<=0)return;g.save();g.globalAlpha=clamp(p);g.rotate(Math.PI/4+i*Math.PI/2);g.beginPath();g.ellipse(r*.5,0,r*.5,r*.3,0,0,TAU);g.fillStyle='#8d5524';g.fill();g.beginPath();g.ellipse(r*.55,0,r*.3,r*.14,0,0,TAU);g.fillStyle='#fff4e6';g.fill();g.restore()});g.restore();
   txt('kawung',540,360,60,'#8d5524',k(0,'@3',.5),'center',700);const gm=k(2,'@12',.6);if(gm>0){g.save();g.globalAlpha=gm;g.setLineDash([12,10]);g.translate(540,700);g.rotate(Math.PI/4);g.beginPath();g.ellipse(r*.5,0,r*.5,r*.3,0,0,TAU);stroke('#1c7ed6',6);g.stroke();g.restore();chip(540,1150,'geometris',C.b,gm,58)}}},
 {label:'Jenis motif',beats:[
  {say:'Selain [geometris], ada motif [flora] dari tumbuhan, seperti daun dan bunga.',uli:'baca',min:9,fx:[['pop','@1'],['pop','@5']]},
  {say:'Ada juga motif [fauna] dari hewan, yang bentuknya digayakan atau disederhanakan.',uli:'baca',min:8,fx:[['pop','@4']]}],
  draw(k,t){const a=k(0,'@1',.5),b=k(0,'@5',.5);frect(110,320,400,400,14,'#fff4e6','#ced4da',4);frect(570,320,400,400,14,'#f4fce3','#ced4da',4);
   for(let i=0;i<3;i++)for(let j=0;j<3;j++){if(a>0)triU(180+i*130,400+j*130,100,a);if(b>0)floraU(640+i*130,390+j*130,58,b)}
   txt('geometris',310,800,46,'#1c7ed6',a,'center',700);txt('flora',770,800,46,'#2b8a3e',b,'center',700);chip(540,1000,'fauna: hewan yang digayakan',C.o,k(1,'@4',.5),42)}},
 {label:'Coba sendiri',beats:[
  {say:'Sekarang kamu jawab. Motif segitiga yang berjajar rapi termasuk jenis apa? Pikirkan dulu.',uli:'ide',min:10,fx:[['tick','@9',3]]},
  {say:'Motif [geometris], karena berasal dari bentuk bangun. Coba buat sendiri: gambar satu bentuk, lalu ulangi ke kanan dan ke bawah.',uli:'tulis',min:12,fx:[['tada','@3']]},
  {say:'Tantangan! Hiasan berupa pola yang diulang-ulang disebut apa? Jawab di soal berikutnya.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){if(k(2,0,.1)>0){txt('TANTANGAN!',540,600,90,'#e8590c',k(2,0,.5),'center',700);txt('pola diulang-ulang = … ?',540,750,50,NV,k(2,'@3',.5),'center',700);return}
   frect(190,360,700,520,14,'#fff4e6','#ced4da',4);for(let i=0;i<5;i++)for(let j=0;j<4;j++)triU(270+i*135,440+j*120,100,1);const a=k(1,'@3',.5);if(a>0)chip(540,1020,'geometris',C.b,a,58);else qmark(540,1020,90,k(0,'@9',.4),t,'#e8590c')}}]};
VIDS.motif7.note=(si,k)=>null;
/* ===== rasio7: membagi dengan perbandingan (vector, analogi bagi kartu per putaran) ===== */
function jarV(x,y,lbl,col,n,p=1,per=5){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);frect(x-130,y-200,260,260,30,'rgba(255,255,255,.7)',NV,6);frect(x-100,y-230,200,40,10,'#dee2e6',NV,5);
 const RC=col===C.b?['#74c0fc','#1971c2','#0b4f8a']:['#faa2c1','#c2255c','#7a1238'];for(let i=0;i<n;i++){const r=Math.floor(i/per),cx=x-(per-1)*24+(i%per)*48,cy=y+20-r*52;ball(cx,cy,21,per<5?RC[r%3]:col)}txt(lbl,x,y+130,52,col,1,'center',700);g.restore()}
function pileV(x,y,n,col){for(let i=0;i<n;i++)ball(x-110+(i%5)*55,y-Math.floor(i/5)*55,22,col)}
VIDS.rasio7={title:'Cara Gampang Membagi dengan Perbandingan',sub:'Matematika · Kelas 7',uli:'hitung',music:'ceria',theme:'vector',audio:'vid/rasio7/',unit:{c:'k7',s:'mtk',t:'Rasio'},scenes:[
 {label:'Soal kelereng',beats:[
  {say:'Ani dan Budi berbagi [sepuluh] kelereng dengan perbandingan [tiga banding dua].',uli:'lambai',min:8,fx:[['pop','@5']]},
  {say:'Berapa kelereng Ani? Apakah tiga? [Coba tebak dulu].',uli:'ide',min:8,fx:[['hmm','@5'],['tick','@7',2.5]]}],
  draw(k,t){pileV(540,1100,10,'#4dabf7');txt('10 kelereng',540,1210,44,NV,1,'center',700);txt('Ani : Budi = 3 : 2',540,520,64,NV,k(0,'@5',.5),'center',700);qmark(540,760,100,k(1,'@5',.4),t,'#e8590c')}},
 {label:'Arti 3 : 2',beats:[
  {say:'Perbandingan tiga banding dua artinya: setiap Ani dapat [tiga], Budi dapat [dua].',uli:'ide',min:9,fx:[['pop','@6'],['pop','@8']]},
  {say:'Jadi bukan berarti Ani pasti dapat tiga. Bisa lebih, asal [polanya] tetap tiga dan dua.',uli:'hitung',min:9}],
  draw(k,t){jarV(270,820,'Ani',C.b,k(0,'@6',.1)>0?3:0,1,3);jarV(810,820,'Budi',C.p,k(0,'@8',.1)>0?2:0,1,2);txt('3',270,420,110,C.b,k(0,'@6',.5),'center',800);txt('2',810,420,110,C.p,k(0,'@8',.5),'center',800);txt(':',540,420,110,NV,k(0,'@6',.5),'center',800);chip(540,1180,'pola 3 dan 2',C.o,k(1,'@9',.5),48)}},
 {label:'Bagi per putaran',beats:[
  {say:'Bayangkan membagi kelereng seperti [membagi kartu], putaran demi putaran.',uli:'tulis',min:7},
  {say:'Putaran pertama: Ani tiga, Budi dua.',uli:'hitung',min:7,fx:[['pop','@2'],['pop','@4']]},
  {say:'Putaran kedua: Ani tiga lagi, Budi dua lagi. Kelerengnya [habis]!',uli:'hitung',min:8,fx:[['pop','@2'],['tada','@8']]}],
  draw(k,t){const b1=k(1,'@2',2.5),b2=k(2,'@2',2.5);const tot=10;let given=Math.floor((b1*.5+b2*.5)*tot+1e-6);let A=0,B=0;for(let i=0;i<given;i++){if(i%5<3)A++;else B++}
   pileV(540,1180,tot-given,'#adb5bd');jarV(270,820,'Ani',C.b,A,1,3);jarV(810,820,'Budi',C.p,B,1,2);txt('putaran: '+Math.floor(given/5),540,420,56,NV,given>0?1:k(0,0,.5),'center',700)}},
 {label:'Hitung hasilnya',beats:[
  {say:'Ada [dua] putaran. Ani dapat tiga kali dua sama dengan [enam].',uli:'hitung',min:9,fx:[['ding','@10']]},
  {say:'Budi dapat dua kali dua sama dengan [empat]. Cek: enam tambah empat sama dengan sepuluh. [Pas]!',uli:'sorak',min:10,fx:[['tada','@12']]}],
  draw(k,t){jarV(270,820,'Ani',C.b,6,1,3);jarV(810,820,'Budi',C.p,4,1,2);txt('2 putaran',540,380,56,NV,1,'center',700);txt('3 × 2 = 6',270,520,52,C.b,k(0,'@6',.5),'center',700);txt('2 × 2 = 4',810,520,52,C.p,k(1,'@3',.5),'center',700);
   txt('6 + 4 = 10',540,1200,60,'#2b8a3e',k(1,'@8',.5),'center',700);if(k(1,'@12',.1)>0)check(820,1180,50,k(1,'@12',.5))}},
 {label:'Cara cepat',beats:[
  {say:'Cara cepatnya ada tiga langkah. Satu: [satu putaran] berisi tiga tambah dua, yaitu lima kelereng.',uli:'hitung',min:11,fx:[['pop','@6']]},
  {say:'Dua: banyak putaran sama dengan sepuluh dibagi lima, yaitu [dua].',uli:'hitung',min:8,fx:[['pop','@3']]},
  {say:'Tiga: bagian Ani sama dengan tiga kali dua, yaitu [enam].',uli:'hitung',min:7,fx:[['ding','@4']]}],
  draw(k,t){const L=[['1. satu putaran = 3 + 2 = 5',k(0,'@6',.5)],['2. putaran = 10 : 5 = 2',k(1,'@3',.5)],['3. Ani = 3 × 2 = 6',k(2,'@4',.5)]];L.forEach(([s2,p],i)=>{if(p>0){frect(130,400+i*230,820,170,24,'#fff',i===2?'#2b8a3e':'#ced4da',i===2?7:4);txt(s2,540,500+i*230,54,i===2?'#2b8a3e':NV,p,'center',700)}})}},
 {label:'Coba sendiri',beats:[
  {say:'Sekarang kamu coba. Perbandingan tujuh banding sembilan, jumlahnya empat puluh delapan. Kelereng Ani berapa? Pikirkan dulu.',uli:'ide',min:13,fx:[['tick','@14',3]]},
  {say:'Satu putaran: tujuh tambah sembilan, enam belas. Putaran: empat puluh delapan dibagi enam belas, tiga. Ani: tujuh kali tiga, [dua puluh satu].',uli:'sorak',min:15,fx:[['tada','@19']]},
  {say:'Tantangan! Kerjakan soal perbandingan berikutnya dengan cara [putaran].',uli:'sorak',min:6,fx:[['pop',0]]}],
  draw(k,t){if(k(2,0,.1)>0){txt('TANTANGAN!',540,620,90,'#e8590c',k(2,0,.5),'center',700);txt('pakai cara putaran',540,770,52,NV,k(2,'@3',.5),'center',700);return}
   txt('Ani : Budi = 7 : 9',540,420,62,NV,1,'center',700);txt('jumlah 48',540,530,52,NV,1,'center',700);const a=k(1,0,.1)>0;
   if(!a)qmark(540,850,100,k(0,'@14',.4),t,'#e8590c');else{[['satu putaran = 7 + 9 = 16',k(1,'@2',.5)],['putaran = 48 : 16 = 3',k(1,'@9',.5)],['Ani = 7 × 3 = 21',k(1,'@15',.5)]].forEach(([s2,p],i)=>txt(s2,540,720+i*150,52,i===2?'#2b8a3e':NV,p,'center',700))}}}]};
VIDS.rasio7.note=(si,k)=>null;
/* ===== alat gaya cepat (referensi kloset): kata bunyi, label panggil, jalur putus-putus ===== */
function bunyi(w,x,y,p,col='#ffd43b',sz=110,rot=-.06){if(p<=0)return;const s=p<.25?ease(p/.25)*1.15:p>.85?lerp(1,0,(p-.85)/.15):1;if(s<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.font=`900 ${sz}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 g.lineWidth=sz*.2;g.strokeStyle='#1b1b1b';g.strokeText(w,0,0);g.fillStyle=col;g.fillText(w,0,0);g.restore()}
function callout(x,y,lx,ly,lbl,p,col='#495057'){if(p<=0)return;g.save();g.globalAlpha*=clamp(p*2);line(lx,ly,x,y,clamp(p*1.5),'#343a40',4);fcirc(x,y,8,'#343a40',null);g.font=`800 36px ${FONT}`;const w=g.measureText(lbl).width+36;frect(lx-w/2,ly-30,w,60,12,col,'#fff',4);txt(lbl,lx,ly+12,36,'#fff',1,'center',800);g.restore()}
function dashFlow(pts,t,col='#ff922b',p=1,w=16){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.lineCap='round';g.setLineDash([34,30]);g.lineDashOffset=-t*120;g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.strokeStyle='#1b1b1b';g.lineWidth=w+8;g.stroke();g.strokeStyle=col;g.lineWidth=w;g.stroke();g.restore()}
/* ===== apung7: kok bisa kapal besi mengapung? (gambar 2D bervolume: gradasi, kilau, air bening, gelembung) ===== */
function LGa(x0,y0,x1,y1,st){const gr=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,c])=>gr.addColorStop(o,c));return gr}
function RGa(x,y,r0,r1,st){const gr=g.createRadialGradient(x,y,r0,x,y,r1);st.forEach(([o,c])=>gr.addColorStop(o,c));return gr}
function bgLab(){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#d3f0ec'],[.62,'#bfe7e1'],[.63,'#c9a27a'],[1,'#a77b52']]);g.fillRect(0,0,1080,1920);
 g.globalAlpha=.55;g.strokeStyle='#e9faf7';g.lineWidth=5;for(let y=0;y<1170;y+=90){g.beginPath();g.moveTo(0,y);g.lineTo(1080,y);g.stroke();for(let x=(y/90%2)*90;x<1080;x+=180){g.beginPath();g.moveTo(x,y);g.lineTo(x,Math.min(y+90,1190));g.stroke()}}
 g.globalAlpha=1;g.fillStyle=LGa(0,1190,0,1230,[[0,'#e0b98f'],[1,'#b78a5e']]);g.fillRect(0,1190,1080,40);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,1230,1080,14);
 g.fillStyle=RGa(540,300,50,900,[[0,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]);g.fillRect(0,0,1080,1300);g.restore()}
function bubbles(x0,x1,ytop,ybot,t,n=14,seed=1){g.save();for(let i=0;i<n;i++){const h=hash(i*13+seed),sp=50+h*70,y=ybot-((t*sp+h*900)%(ybot-ytop)),x=x0+hash(i*7+seed)*(x1-x0)+Math.sin(t*2+i)*8,r=4+hash(i*3+seed)*9;
 g.globalAlpha=.7*clamp((y-ytop)/60);g.beginPath();g.arc(x,y,r,0,TAU);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2.5;g.stroke();g.fillStyle='rgba(255,255,255,.18)';g.fill();g.beginPath();g.arc(x-r*.35,y-r*.35,r*.28,0,TAU);g.fillStyle='rgba(255,255,255,.9)';g.fill()}g.restore()}
function tankHQ(t,wl=720,o={}){const L=110,R=970,T=wl-70,B=1180;
 g.save();g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(540,B+16,470,24,0,0,TAU);g.fill();
 g.fillStyle='rgba(230,248,255,.35)';g.fillRect(L,T,R-L,B-T);
 g.beginPath();g.moveTo(L,wl);for(let x=L;x<=R;x+=12)g.lineTo(x,wl+Math.sin(x*.018+t*2.2)*7+Math.sin(x*.05-t*3)*2.5);g.lineTo(R,B);g.lineTo(L,B);g.closePath();
 g.fillStyle=LGa(0,wl,0,B,[[0,'rgba(116,200,252,.62)'],[1,'rgba(28,110,190,.78)']]);g.fill();g.save();g.clip();
 g.globalAlpha=.22;g.strokeStyle='#fff';g.lineWidth=5;for(let i=0;i<7;i++){g.beginPath();for(let x=L;x<=R;x+=20){const y=wl+70+i*62+Math.sin(x*.025+t*1.6+i)*12;x===L?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()}
 g.globalAlpha=1;if(o.bub!==false)bubbles(L+30,R-30,wl+20,B-10,t,12,o.seed||3);g.restore();
 g.beginPath();g.moveTo(L,wl);for(let x=L;x<=R;x+=12)g.lineTo(x,wl+Math.sin(x*.018+t*2.2)*7+Math.sin(x*.05-t*3)*2.5);g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=6;g.stroke();
 g.strokeStyle='rgba(120,150,170,.9)';g.lineWidth=10;g.strokeRect(L,T,R-L,B-T);g.fillStyle=LGa(L,0,L+40,0,[[0,'rgba(255,255,255,.55)'],[1,'rgba(255,255,255,0)']]);g.fillRect(L+8,T+8,40,B-T-16);
 g.fillStyle='rgba(255,255,255,.35)';g.fillRect(R-70,T+8,14,B-T-16);frect(L-14,B-6,R-L+28,26,8,'#7b8a97',null);g.restore()}
function waterFront(t,wl=720){const L=110,R=970,B=1180;g.save();g.beginPath();g.moveTo(L,wl);for(let x=L;x<=R;x+=12)g.lineTo(x,wl+Math.sin(x*.018+t*2.2)*7+Math.sin(x*.05-t*3)*2.5);g.lineTo(R,B);g.lineTo(L,B);g.closePath();g.fillStyle='rgba(60,150,230,.28)';g.fill();
 g.beginPath();g.moveTo(L,wl);for(let x=L;x<=R;x+=12)g.lineTo(x,wl+Math.sin(x*.018+t*2.2)*7+Math.sin(x*.05-t*3)*2.5);g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=5;g.stroke();g.restore()}
function nailHQ(x,y,rot=0,s=1){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(6,-60,14,140);
 g.fillStyle=LGa(-11,0,11,0,[[0,'#5c6670'],[.35,'#e9eef2'],[.6,'#9aa5ae'],[1,'#4b545c']]);g.beginPath();g.moveTo(-11,-70);g.lineTo(11,-70);g.lineTo(11,58);g.lineTo(0,86);g.lineTo(-11,58);g.closePath();g.fill();
 g.fillStyle=LGa(-30,0,30,0,[[0,'#5c6670'],[.4,'#f1f3f5'],[1,'#4b545c']]);g.beginPath();g.ellipse(0,-76,30,10,0,0,TAU);g.fill();g.strokeStyle='#343a40';g.lineWidth=2;g.stroke();g.restore()}
function shipHQ(x,y,s,o={}){g.save();g.translate(x,y);g.scale(s,s);const hull=()=>{g.beginPath();g.moveTo(-300,-50);g.lineTo(300,-50);g.quadraticCurveTo(290,40,230,90);g.lineTo(-240,90);g.quadraticCurveTo(-300,40,-300,-50);g.closePath()};
 if(!o.cut){g.save();hull();g.clip();g.fillStyle=LGa(0,-50,0,90,[[0,'#2f3a46'],[.45,'#3d4a57'],[.46,'#c0392b'],[1,'#8e2a20']]);g.fillRect(-310,-60,620,160);
  g.fillStyle='rgba(255,255,255,.12)';g.fillRect(-310,-50,620,14);for(let i=0;i<7;i++){g.beginPath();g.arc(-210+i*70,-12,10,0,TAU);g.fillStyle='#ffe8a3';g.fill();g.strokeStyle='#1e252c';g.lineWidth=3;g.stroke()}g.restore();
  hull();g.strokeStyle='#1e252c';g.lineWidth=5;g.stroke()}
 else{g.save();hull();g.clip();g.fillStyle=o.water?LGa(0,-50,0,90,[[0,'rgba(116,200,252,.9)'],[1,'rgba(28,110,190,.95)']]):LGa(0,-50,0,90,[[0,'#fdfdfd'],[1,'#e6f2fb']]);g.fillRect(-310,-60,620,160);
  if(!o.water){g.globalAlpha=.5;for(let i=0;i<8;i++){const a=hash(i+40),b=hash(i+60);g.beginPath();g.arc(-220+a*440,-20+b*80,6+a*6,0,TAU);g.fillStyle='#d0ebff';g.fill()}g.globalAlpha=1}
  frect(-120,20,60,40,4,'#c08552','#6b4a2b',3);frect(-50,20,60,40,4,'#d9a066','#6b4a2b',3);g.fillStyle='#9aa5ae';g.fillRect(-300,6,600,8);g.fillRect(-12,-50,8,140);g.fillRect(120,-50,8,140);g.restore();
  hull();g.lineWidth=20;g.strokeStyle=LGa(0,-50,0,90,[[0,'#5c6670'],[.5,'#adb5bd'],[1,'#495057']]);g.stroke();hull();g.lineWidth=3;g.strokeStyle='#1e252c';g.stroke()}
 g.fillStyle=LGa(-170,0,70,0,[[0,'#dee2e6'],[.5,'#ffffff'],[1,'#ced4da']]);rr(g,-170,-150,240,100,12);g.fill();g.strokeStyle='#1e252c';g.lineWidth=4;g.stroke();
 for(let i=0;i<4;i++){g.fillStyle=LGa(0,-130,0,-100,[[0,'#a5d8ff'],[1,'#4dabf7']]);rr(g,-150+i*55,-130,40,30,5);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.fillRect(-146+i*55,-127,8,24)}
 g.fillStyle=LGa(110,0,160,0,[[0,'#c92a2a'],[.5,'#ff6b6b'],[1,'#a61e1e']]);rr(g,110,-230,52,180,8);g.fill();g.strokeStyle='#1e252c';g.lineWidth=4;g.stroke();g.fillStyle='#f8f9fa';g.fillRect(110,-200,52,22);g.fillStyle='#1e252c';g.fillRect(110,-232,52,14);g.restore()}
function foilBallHQ(x,y,r){g.save();g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.ellipse(x+8,y+r*.9,r*.8,r*.2,0,0,TAU);g.fill();const pts=[];for(let i=0;i<11;i++){const a=i/11*TAU,rr2=r*(.86+hash(i+2)*.22);pts.push([x+Math.cos(a)*rr2,y+Math.sin(a)*rr2])}
 g.beginPath();pts.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fillStyle=RGa(x-r*.35,y-r*.4,2,r*1.2,[[0,'#ffffff'],[.4,'#ced4da'],[1,'#6c757d']]);g.fill();g.strokeStyle='#495057';g.lineWidth=2.5;g.stroke();
 for(let i=0;i<6;i++){const [a,b]=pts[i*2%11];g.beginPath();g.moveTo(x+(hash(i)-.5)*r*.4,y+(hash(i+5)-.5)*r*.4);g.lineTo(a,b);g.strokeStyle='rgba(73,80,87,.5)';g.lineWidth=2;g.stroke()}g.restore()}
function foilBoatHQ(x,y){g.save();g.beginPath();g.moveTo(x-130,y-36);g.lineTo(x+130,y-36);g.lineTo(x+92,y+28);g.lineTo(x-92,y+28);g.closePath();g.fillStyle=LGa(x-130,0,x+130,0,[[0,'#868e96'],[.3,'#f8f9fa'],[.55,'#ced4da'],[.8,'#ffffff'],[1,'#868e96']]);g.fill();g.strokeStyle='#495057';g.lineWidth=3;g.stroke();
 g.beginPath();g.ellipse(x,y-36,130,12,0,0,TAU);g.fillStyle='#e9ecef';g.fill();g.stroke();g.restore()}
function scaleHQ(tl,leftFn,rightFn){const a=lerp(0,.16,ease(tl));g.save();g.fillStyle=LGa(500,0,580,0,[[0,'#868e96'],[.5,'#dee2e6'],[1,'#6c757d']]);g.beginPath();g.moveTo(510,1190);g.lineTo(570,1190);g.lineTo(552,1000);g.lineTo(528,1000);g.closePath();g.fill();
 g.translate(540,995);g.rotate(a);g.fillStyle=LGa(0,-12,0,12,[[0,'#dee2e6'],[1,'#868e96']]);rr(g,-400,-12,800,24,12);g.fill();g.strokeStyle='#495057';g.lineWidth=3;g.stroke();g.restore();
 fcirc(540,995,16,'#495057',null);const yl=995-Math.sin(a)*380,yr=995+Math.sin(a)*380;leftFn(160,yl-12);rightFn(920,yr-12)}
function denseHQ(x,y,n,col,lbl,p,seed=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.fillStyle='rgba(0,0,0,.12)';rr(g,x-138,y-126,290,290,24);g.fill();g.fillStyle=LGa(0,y-140,0,y+140,[[0,'#ffffff'],[1,'#eef4f8']]);rr(g,x-145,y-145,290,290,24);g.fill();g.strokeStyle='#495057';g.lineWidth=5;g.stroke();
 for(let i=0;i<n;i++){const a=hash(i*3+seed),b=hash(i*7+seed+2),cx=x-112+a*224,cy=y-112+b*224;g.fillStyle=RGa(cx-5,cy-6,1,17,[[0,'#ffffff'],[.35,col],[1,col]]);g.beginPath();g.arc(cx,cy,16,0,TAU);g.fill();g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.stroke()}
 txt(lbl,x,y+200,46,NV,1,'center',800);g.restore()}
VIDS.apung7={title:'Kok Bisa Kapal Besi Mengapung?',sub:'IPA · Kelas 7',uli:'eksperimen',music:'sains',theme:'vector',cap:'chunk',audio:'vid/apung7/',unit:{c:'k7',s:'ipa',t:'Zat dan perubahannya'},scenes:[
 {label:'Paku vs kapal',beats:[
  {say:'Paku besi masuk air... [tenggelam]!',uli:'teropong',min:3.5,fx:[['drip','@3']]},
  {say:'Tapi kapal besi seberat ribuan ton... [mengapung]! Kok bisa?',uli:'ide',min:5,fx:[['pop','@6']]}],
  draw(k,t){bgLab();tankHQ(t);const d=k(0,'@2',1.6);nailHQ(330,lerp(560,1080,ease(d)),lerp(0,.35,d));if(d>0&&d<1)bubbles(300,360,lerp(560,1080,ease(d)),1160,t,5,8);
   if(k(1,0,.1)>0){const sp=k(1,0,.6);shipHQ(700,lerp(560,705,ease(sp))+Math.sin(t*1.8)*5,.7*ease(clamp(sp*1.3)),{})}waterFront(t);bunyi('BLUP!',330,560,k(0,'@3',1.6),'#74c0fc',100);if(k(1,0,.1)>0){bunyi('KOK BISA?!',540,400,k(1,'@8',2.5),'#ffd43b',100)}}},
 {label:'Karena ringan?',beats:[
  {say:'Karena kapalnya ringan? [Bukan]!',uli:'hitung',min:3.5,fx:[['erase','@3']]},
  {say:'Kapal jauh [lebih berat] dari paku.',uli:'hitung',min:3.5,fx:[['pop','@3']]}],
  draw(k,t){bgLab();scaleHQ(k(1,'@3',1),(x,y)=>nailHQ(x,y-75,0,.9),(x,y)=>shipHQ(x-60,y-40,.42,{}));txt('ringan?',540,380,64,NV,k(0,0,.5),'center',800);cross(540,520,80,k(0,'@3',.5));bunyi('BERAT!',800,640,k(1,'@3',2),'#fa5252',90,.08)}},
 {label:'Percobaan kertas timah',beats:[
  {say:'Coba pakai [kertas timah]. Dikepal jadi bola...',uli:'eksperimen',min:4},
  {say:'[Tenggelam]!',uli:'teropong',min:2.5,fx:[['drip','@0']]},
  {say:'Kertas timah yang [sama], dibentuk jadi perahu...',uli:'eksperimen',min:4},
  {say:'[Mengapung]!',uli:'sorak',min:2.5,fx:[['tada','@0']]}],
  draw(k,t){bgLab();tankHQ(t);const a=k(1,0,1.2),b=k(3,0,.8);const by=k(1,0,.1)>0?lerp(620,1130,ease(a)):560+Math.sin(t*2)*4;foilBallHQ(330,by,44);if(a>0&&a<1)bubbles(300,360,by,1160,t,5,4);if(k(1,0,.1)>0)bunyi('BLUP!',330,580,k(1,0,1.6),'#74c0fc',90);
   if(k(2,0,.1)>0)foilBoatHQ(730,k(3,0,.1)>0?lerp(560,712,ease(b))+Math.sin(t*2)*5:560);waterFront(t);if(k(3,0,.1)>0)bunyi('MENGAPUNG!',730,470,k(3,0,2),'#69db7c',84,.05);chip(540,300,'bahan sama, bentuk beda',C.o,k(2,'@3',.5),44)}},
 {label:'Kita belah kapalnya',beats:[
  {say:'Sekarang kita [belah] kapalnya.',uli:'teropong',min:3,fx:[['whoosh','@2']]},
  {say:'Isinya bukan besi semua. Sebagian besar [udara]!',uli:'ide',min:4.5,fx:[['pop','@7']]}],
  draw(k,t){bgLab();const c=k(0,'@2',.6),z=1+.12*ease(k(1,0,1.5));g.save();g.translate(540,800);g.scale(z,z);g.translate(-540,-800);tankHQ(t,780,{seed:9});shipHQ(540,790+Math.sin(t*1.8)*5,1.35,{cut:c>.5});g.restore();
   if(c>0&&c<1){g.save();g.globalAlpha=1-c;g.fillStyle='rgba(255,255,255,.8)';g.fillRect(0,0,1080,1300);g.restore()}bunyi('SRET!',840,380,k(0,'@2',1.5),'#fa5252',90,.1);
   callout(540,760,540,470,'UDARA',k(1,'@7',.6),'#1c7ed6');callout(170,760,200,1020,'BESI',k(1,'@4',.6),'#495057')}},
 {label:'Massa jenis',beats:[
  {say:'Yang penting bukan beratnya, tapi [massa jenis]: berat dibagi ukurannya.',uli:'hitung',min:5.5,fx:[['ding','@6']]},
  {say:'Paku itu padat. Massa jenisnya [lebih besar] dari air. Tenggelam.',uli:'hitung',min:5,fx:[['pop','@5']]},
  {say:'Kapal berisi udara. Massa jenis rata-ratanya [lebih kecil] dari air. Mengapung!',uli:'sorak',min:5.5,fx:[['tada','@7']]}],
  draw(k,t){bgLab();frect(150,290,780,90,45,'#fff','#495057',5);txt('massa jenis = massa : volume',540,350,46,NV,k(0,'@6',.5),'center',800);
   if(k(2,0,.1)<=0)denseHQ(270,740,k(1,0,.1)>0?44:0,'#868e96','paku',k(1,0,.5),2);else denseHQ(270,740,8,'#868e96','kapal',1,5);denseHQ(810,740,20,'#4dabf7','air',k(0,'@6',.5),7);
   const a=k(1,'@5',.5),b=k(2,'@7',.5);if(a>0&&b<=0)bunyi('>',540,740,a,'#fa5252',130,0);if(b>0)bunyi('<',540,740,b,'#40c057',130,0);
   bunyi(k(2,0,.1)>0?'MENGAPUNG!':'TENGGELAM!',540,1110,k(2,0,.1)>0?k(2,'@7',2):k(1,'@6',2),k(2,0,.1)>0?'#69db7c':'#74c0fc',84)}},
 {label:'Bonus & tantangan',beats:[
  {say:'Makanya kapal bocor bisa tenggelam: udaranya [diganti air]!',uli:'teropong',min:5,fx:[['drip','@6',2]]},
  {say:'Tantangan! Benda terapung jika massa jenisnya, apa dibanding massa jenis air? Jawab di soal berikutnya.',uli:'sorak',min:6,fx:[['pop',0]]}],
  draw(k,t){bgLab();if(k(1,0,.1)>0){frect(130,480,820,360,30,'#fff','#e8590c',8);txt('TANTANGAN!',540,610,90,'#e8590c',k(1,0,.5),'center',800);txt('terapung jika massa jenisnya … ?',540,750,44,NV,k(1,'@4',.5),'center',700);return}
   const f=k(0,'@6',2.5);tankHQ(t,780,{seed:5});shipHQ(540,lerp(790,1060,ease(f)),1.35,{cut:1,water:f>.3});if(f>0)bubbles(380,700,800,lerp(800,1100,f),t,10,12);bunyi('BYUUUR!',540,430,k(0,'@6',2.2),'#74c0fc',100)}}]};
VIDS.apung7.note=(si,k)=>null;
/* ===== spldv9: kok bisa tahu harga buku? eliminasi (gaya cepat, 2D bervolume) ===== */
function bgDesk(){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#fff3e0'],[.6,'#ffe8cc'],[.61,'#c98f5a'],[1,'#8f5b30']]);g.fillRect(0,0,1080,1920);g.globalAlpha=.08;for(let i=0;i<14;i++){g.fillStyle=i%2?'#fff':'#e8a65d';g.fillRect(i*80,0,40,1170)}g.globalAlpha=1;
 g.fillStyle=LGa(0,1170,0,1210,[[0,'#d9a066'],[1,'#a86f3d']]);g.fillRect(0,1170,1080,40);g.fillStyle=RGa(540,500,60,900,[[0,'rgba(255,255,255,.4)'],[1,'rgba(255,255,255,0)']]);g.fillRect(0,0,1080,1300);g.restore()}
function bookV(x,y,s=1,col='#4dabf7',p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(6,62,62,12,0,0,TAU);g.fill();
 g.fillStyle='#f8f9fa';rr(g,-50,-58,104,118,8);g.fill();g.fillStyle=LGa(-56,0,56,0,[[0,col],[.5,mixHex(col,'#ffffff',.25)],[1,mixHex(col,'#000000',.25)]]);rr(g,-56,-64,104,118,10);g.fill();g.strokeStyle='#1f2a44';g.lineWidth=4;g.stroke();
 g.fillStyle='rgba(255,255,255,.75)';rr(g,-36,-44,64,16,5);g.fill();g.fillStyle=mixHex(col,'#000000',.35);g.fillRect(-56,-64,14,118);g.restore()}
function pencilV(x,y,s=1,p=1,rot=-.5){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.rotate(rot);g.scale(s,s);g.fillStyle=LGa(0,-14,0,14,[[0,'#ffe066'],[.5,'#fab005'],[1,'#e67700']]);g.fillRect(-70,-14,120,28);
 g.fillStyle='#f4c48c';g.beginPath();g.moveTo(50,-14);g.lineTo(86,0);g.lineTo(50,14);g.closePath();g.fill();g.fillStyle='#343a40';g.beginPath();g.moveTo(74,-5);g.lineTo(86,0);g.lineTo(74,5);g.closePath();g.fill();
 g.fillStyle=LGa(0,-14,0,14,[[0,'#ffc9c9'],[1,'#fa5252']]);g.fillRect(-92,-14,22,28);g.fillStyle='#adb5bd';g.fillRect(-72,-14,8,28);g.strokeStyle='#1f2a44';g.lineWidth=3;g.strokeRect(-92,-14,142,28);g.restore()}
function receipt(x,y,w,h,title,p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.fillStyle='rgba(0,0,0,.15)';rr(g,-w/2+10,-h/2+12,w,h,10);g.fill();g.beginPath();g.moveTo(-w/2,-h/2);g.lineTo(w/2,-h/2);for(let i=0;i<=12;i++)g.lineTo(w/2-i*w/12,h/2+(i%2?14:0));g.lineTo(-w/2,-h/2);g.fillStyle=LGa(0,-h/2,0,h/2,[[0,'#ffffff'],[1,'#f1f3f5']]);g.fill();
 g.strokeStyle='#adb5bd';g.lineWidth=3;g.stroke();txt(title,0,-h/2+52,40,NV,1,'center',800);g.setLineDash([8,8]);line(-w/2+24,-h/2+80,w/2-24,-h/2+80,1,'#ced4da',3);g.restore()}
VIDS.spldv9={title:'Kok Bisa Tahu Harga Buku?',sub:'Matematika · Kelas 9',uli:'hitung',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/spldv9/',unit:{c:'k9',s:'mtk',t:'Sistem persamaan linear dua variabel'},scenes:[
 {label:'Dua struk',beats:[
  {say:'Rani beli [dua buku] dan satu pensil. Bayar tujuh ribu.',uli:'baca',min:4.5,fx:[['pop','@2'],['pop','@5']]},
  {say:'Dika beli [satu buku] dan satu pensil. Bayar empat ribu.',uli:'baca',min:4.5,fx:[['pop','@2']]},
  {say:'Harga satu buku berapa? [Kok bisa] ditebak?',uli:'ide',min:4,fx:[['hmm','@4']]}],
  draw(k,t){bgDesk();receipt(290,640,420,620,'Rani',k(0,0,.5));receipt(790,640,420,620,'Dika',k(1,0,.5));
   bookV(220,560,1,'#4dabf7',k(0,'@2',.5));bookV(360,560,1,'#4dabf7',k(0,'@2',.5,.2));pencilV(290,720,1,k(0,'@4',.5),0);if(k(0,'@5',.1)>0)txt('Rp7.000',290,850,56,'#2b8a3e',k(0,'@5',.5),'center',800);
   bookV(790,560,1,'#4dabf7',k(1,'@2',.5));pencilV(790,720,1,k(1,'@3',.5),0);if(k(1,'@6',.1)>0)txt('Rp4.000',790,850,56,'#2b8a3e',k(1,'@6',.5),'center',800);
   bunyi('KOK BISA?!',540,1080,k(2,'@4',2.2),'#ffd43b',96)}},
 {label:'Bandingkan',beats:[
  {say:'Taruh berdampingan, lalu [coret] barang yang sama.',uli:'teropong',min:4.5,fx:[['erase','@5'],['erase','@5+.8']]},
  {say:'Bedanya cuma [satu buku]!',uli:'ide',min:3.5,fx:[['ding','@3']]}],
  draw(k,t){bgDesk();receipt(290,640,420,620,'Rani',1);receipt(790,640,420,620,'Dika',1);bookV(220,560,1);bookV(360,560,1);pencilV(290,720,1,1,0);bookV(790,560,1);pencilV(790,720,1,1,0);
   txt('Rp7.000',290,850,56,'#2b8a3e',1,'center',800);txt('Rp4.000',790,850,56,'#2b8a3e',1,'center',800);const c1=k(0,'@5',.5),c2=k(0,'@5+.8',.5);
   if(c1>0){line(160,500,280,620,c1,'#fa5252',12);line(730,500,850,620,c1,'#fa5252',12);dashFlow([[280,560],[730,560]],t,'#fa5252',c1*.8,8)}if(c2>0){line(190,690,390,750,c2,'#fa5252',12);line(690,690,890,750,c2,'#fa5252',12)}
   bunyi('CORET!',540,330,k(0,'@5',1.6),'#fa5252',90,.06);if(k(1,0,.1)>0){g.save();g.globalAlpha=k(1,'@3',.5);g.beginPath();g.arc(360,560,90,0,TAU);g.strokeStyle='#40c057';g.lineWidth=10;g.stroke();g.restore();callout(360,470,360,330,'SISA 1 BUKU',k(1,'@3',.6),'#2b8a3e')}}},
 {label:'Selisih harga',beats:[
  {say:'Selisih harganya: tujuh ribu dikurangi empat ribu, sama dengan [tiga ribu].',uli:'hitung',min:5,fx:[['ding','@9']]},
  {say:'Itulah harga [satu buku]!',uli:'sorak',min:3,fx:[['tada','@3']]}],
  draw(k,t){bgDesk();txt('7.000 − 4.000',540,420,96,NV,k(0,'@2',.5),'center',800);txt('= 3.000',540,560,110,'#2b8a3e',k(0,'@9',.5),'center',900);bookV(540,850,1.8,'#4dabf7',k(1,0,.5));bunyi('TING!',820,760,k(1,'@3',1.8),'#ffd43b',90,.08);
   if(k(1,'@3',.1)>0)callout(620,820,820,1000,'Rp3.000',k(1,'@3',.6),'#2b8a3e')}},
 {label:'Harga pensil',beats:[
  {say:'Masukkan ke struk Dika: tiga ribu ditambah pensil, sama dengan empat ribu.',uli:'hitung',min:5.5},
  {say:'Jadi pensil [seribu] rupiah!',uli:'sorak',min:3,fx:[['tada','@2']]}],
  draw(k,t){bgDesk();receipt(540,640,560,620,'Dika',1);bookV(450,560,1);pencilV(650,560,1,1,0);txt('3.000',450,690,48,'#2b8a3e',k(0,'@3',.5),'center',800);txt('+',550,690,48,NV,k(0,'@3',.5),'center',800);
   txt(k(1,0,.1)>0?'1.000':'?',650,690,48,k(1,0,.1)>0?'#2b8a3e':'#e8590c',k(0,'@6',.5),'center',800);txt('= 4.000',540,820,60,NV,k(0,'@8',.5),'center',800);bunyi('SERIBU!',540,1080,k(1,'@2',2),'#69db7c',90)}},
 {label:'Namanya eliminasi',beats:[
  {say:'Dalam matematika, buku itu x, pensil itu y.',uli:'baca',min:4.5,fx:[['pop','@6']]},
  {say:'Kurangkan dua persamaan, y [hilang]. Cara ini disebut [eliminasi].',uli:'hitung',min:5.5,fx:[['erase','@4'],['ding','@8']]}],
  draw(k,t){bgDesk();frect(160,300,760,520,30,'#fff','#495057',6);const a=k(0,'@6',.5);txt('2x + y = 7.000',540,420,64,NV,a,'center',800);txt('x + y = 4.000',540,520,64,NV,a,'center',800);txt('−',220,520,70,'#fa5252',a,'center',900);
   line(240,580,840,580,a,NV,6);const h=k(1,'@4',.6);txt('x = 3.000',540,680,70,'#2b8a3e',h,'center',900);if(h>0){g.save();g.font=`800 64px ${FONT}`;const w1=g.measureText('2x + y = 7.000').width,o1=g.measureText('2x + ').width,w2=g.measureText('x + y = 4.000').width,o2=g.measureText('x + ').width,yw=g.measureText('y').width;g.restore();const x1=540-w1/2+o1,x2=540-w2/2+o2;line(x1-6,390,x1+yw+6,440,h,'#fa5252',8);line(x2-6,490,x2+yw+6,540,h,'#fa5252',8)}
   bunyi('y HILANG!',540,940,k(1,'@4',1.8),'#fa5252',86);chip(540,1120,'eliminasi',C.b,k(1,'@8',.5),60)}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! x tambah y sama dengan delapan, x kurang y sama dengan dua. Berapa x? Jawab di soal berikutnya.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){bgDesk();frect(130,420,820,420,30,'#fff','#e8590c',8);txt('TANTANGAN!',540,520,86,'#e8590c',k(0,0,.5),'center',900);txt('x + y = 8',540,640,62,NV,k(0,'@3',.5),'center',800);txt('x − y = 2',540,730,62,NV,k(0,'@7',.5),'center',800);txt('x = ?',540,1000,80,'#1c7ed6',k(0,'@10',.5),'center',900)}}]};
VIDS.spldv9.note=(si,k)=>null;
/* ===== tekanan9: kok bisa dongkrak kecil angkat mobil? (hukum Pascal, gaya cepat bervolume) ===== */
function bgGarage(){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#e9ecef'],[.62,'#dee2e6'],[.63,'#868e96'],[1,'#495057']]);g.fillRect(0,0,1080,1920);g.globalAlpha=.25;g.strokeStyle='#ced4da';g.lineWidth=4;for(let y=60;y<1190;y+=120){g.beginPath();g.moveTo(0,y);g.lineTo(1080,y);g.stroke()}
 g.globalAlpha=1;g.fillStyle='#fab005';for(let x=-40;x<1080;x+=120){g.beginPath();g.moveTo(x,1190);g.lineTo(x+60,1190);g.lineTo(x+30,1220);g.lineTo(x-30,1220);g.closePath();g.fill()}g.fillStyle=RGa(540,400,60,900,[[0,'rgba(255,255,255,.45)'],[1,'rgba(255,255,255,0)']]);g.fillRect(0,0,1080,1300);g.restore()}
function carV(x,y,s=1,p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(0,64,190,16,0,0,TAU);g.fill();
 g.beginPath();g.moveTo(-190,30);g.lineTo(-180,-20);g.quadraticCurveTo(-120,-40,-90,-45);g.lineTo(-50,-100);g.lineTo(80,-100);g.lineTo(130,-45);g.quadraticCurveTo(185,-35,195,-5);g.lineTo(195,30);g.closePath();g.fillStyle=LGa(0,-100,0,40,[[0,'#ff8787'],[.5,'#e03131'],[1,'#a61e1e']]);g.fill();g.strokeStyle='#1f2a44';g.lineWidth=5;g.stroke();
 g.fillStyle=LGa(0,-95,0,-50,[[0,'#d0ebff'],[1,'#74c0fc']]);g.beginPath();g.moveTo(-40,-90);g.lineTo(10,-90);g.lineTo(10,-50);g.lineTo(-75,-50);g.closePath();g.fill();g.beginPath();g.moveTo(25,-90);g.lineTo(75,-90);g.lineTo(110,-50);g.lineTo(25,-50);g.closePath();g.fill();
 [-115,120].forEach(w=>{g.fillStyle='#212529';g.beginPath();g.arc(w,32,38,0,TAU);g.fill();g.fillStyle=RGa(w-8,24,2,22,[[0,'#f1f3f5'],[1,'#868e96']]);g.beginPath();g.arc(w,32,18,0,TAU);g.fill()});g.restore()}
function jackX(t,press,o={}){/* dongkrak hidrolik potongan melintang: press 0..1 menekan piston kecil */const L=200,Lw=110,R=560,Rw=360,top=520,bot=1060,ch=980;const dl=press*180,dr=press*30;
 g.save();g.fillStyle=LGa(0,top,0,bot,[[0,'#ffd43b'],[1,'#e67700']]);g.fillRect(L,top+60+dl,Lw,bot-top-60-dl);g.fillRect(R,top+60-dr,Rw,bot-top-60+dr);g.fillRect(L,ch,R+Rw-L,bot-ch);g.restore();
 g.save();g.globalAlpha=.35;for(let i=0;i<9;i++){const xx=L+20+((i*97+t*40)%(R+Rw-L-40)),yy=ch+20+((i*53)%50);fcirc(xx,yy,6,'#fff',null)}g.restore();
 g.save();g.lineWidth=14;g.strokeStyle=LGa(0,0,1080,0,[[0,'#868e96'],[.5,'#dee2e6'],[1,'#868e96']]);g.beginPath();g.moveTo(L,top);g.lineTo(L,bot);g.lineTo(R+Rw,bot);g.lineTo(R+Rw,top);g.moveTo(L+Lw,top);g.lineTo(L+Lw,ch);g.lineTo(R,ch);g.lineTo(R,top);g.stroke();g.restore();
 const pk=(x,w,y)=>{g.fillStyle=LGa(x,0,x+w,0,[[0,'#868e96'],[.5,'#f1f3f5'],[1,'#868e96']]);rr(g,x+8,y,w-16,46,8);g.fill();g.strokeStyle='#343a40';g.lineWidth=4;g.stroke()};
 pk(L,Lw,top+14+dl);pk(R,Rw,top+14-dr);g.fillStyle=LGa(L+40,0,L+70,0,[[0,'#868e96'],[1,'#dee2e6']]);g.fillRect(L+42,top-160+dl,26,174);
 if(o.car)carV(R+Rw/2,top-60-dr,.85,1)}
function camZ(cx,cy,z){g.translate(540,700);g.scale(z,z);g.translate(-cx,-cy)}
function spot(x,y,r,p){if(p<=0)return;g.save();g.fillStyle=`rgba(20,25,40,${.45*clamp(p)})`;g.beginPath();g.rect(0,0,1080,1300);g.arc(x,y,r,0,TAU,true);g.fill('evenodd');g.beginPath();g.arc(x,y,r,0,TAU);g.strokeStyle=`rgba(255,212,59,${clamp(p)})`;g.lineWidth=8;g.stroke();g.restore()}
function bottleP(x,y,press,t){g.save();g.translate(x,y);g.fillStyle='rgba(208,235,255,.55)';rr(g,-110,-150,220,300,40);g.fill();g.strokeStyle='#495057';g.lineWidth=6;g.stroke();g.fillStyle=LGa(0,-120,0,140,[[0,'#74c0fc'],[1,'#1c7ed6']]);rr(g,-102,-120+press*40,204,262-press*40,34);g.fill();
 g.fillStyle=LGa(-60,0,60,0,[[0,'#868e96'],[.5,'#f1f3f5'],[1,'#868e96']]);g.fillRect(-100,-160+press*40,200,40);g.fillRect(-14,-330+press*40,28,180);frect(-80,-350+press*40,160,30,10,'#495057',null);
 const holes=[[-110,-20,Math.PI],[-110,80,Math.PI],[110,-20,0],[110,80,0],[-60,150,Math.PI*.62],[60,150,Math.PI*.38]];holes.forEach(([hx,hy,a])=>{fcirc(hx,hy,9,'#1f2a44',null);if(press>.05){const L=90+press*120;g.strokeStyle='rgba(77,171,247,.9)';g.lineWidth=12;g.lineCap='round';g.setLineDash([18,14]);g.lineDashOffset=-t*200;g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo(hx+Math.cos(a)*L*.6,hy+Math.sin(a)*L*.6,hx+Math.cos(a)*L,hy+Math.sin(a)*L+press*40);g.stroke();g.setLineDash([])}});g.restore()}
function faceGrid(x,y,w,n,p,lbl,t){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);const c=w/n;g.fillStyle='rgba(255,212,59,.35)';g.fillRect(x-w/2,y-w/2,w,w);g.strokeStyle='#e67700';g.lineWidth=3;for(let i=0;i<=n;i++){g.beginPath();g.moveTo(x-w/2+i*c,y-w/2);g.lineTo(x-w/2+i*c,y+w/2);g.moveTo(x-w/2,y-w/2+i*c);g.lineTo(x+w/2,y-w/2+i*c);g.stroke()}
 if(lbl)txt(lbl,x,y+w/2+56,44,NV,1,'center',900);g.restore()}
VIDS.tekanan9={title:'Kok Bisa Dongkrak Kecil Angkat Mobil?',sub:'IPA · Kelas 9',uli:'eksperimen',music:'sains',theme:'vector',cap:'chunk',audio:'vid/tekanan9/',unit:{c:'k9',s:'ipa',t:'Tekanan'},scenes:[
 {label:'Mobil terangkat',beats:[
  {say:'Mobil ini beratnya [satu ton].',uli:'teropong',min:4,fx:[['pop','@4']]},
  {say:'Tapi cukup dipompa dengan satu tangan, mobil [terangkat]! Kok bisa?',uli:'ide',min:6,fx:[['tada','@7']]}],
  draw(k,t){bgGarage();const u=k(1,'@4',2.5);carV(600,840-ease(u)*110,1.5,1);g.save();g.fillStyle=LGa(520,0,680,0,[[0,'#c92a2a'],[.5,'#ff8787'],[1,'#a61e1e']]);rr(g,540,960-ease(u)*110,120,220+ease(u)*110,10);g.fill();g.restore();
   const pump=Math.sin(t*5)*(u>0&&u<1?1:0);g.save();g.translate(380,1100);g.rotate(-.5+pump*.25);frect(-12,-220,24,220,10,'#495057',null);g.restore();if(u>0&&u<1)arrow(300,880,330,960,1,'#fa5252',10);
   txt('1 ton',600,430,80,NV,k(0,'@4',.5),'center',900);bunyi('KOK BISA?!',540,320,k(1,'@8',2),'#ffd43b',96)}},
 {label:'Botol berlubang',beats:[
  {say:'Kita mulai dari botol berisi air dengan banyak lubang.',uli:'eksperimen',min:5},
  {say:'Tekan dari atas... air menyemprot dari [semua lubang], sama kuat!',uli:'teropong',min:6,fx:[['drip','@2',3]]},
  {say:'Tekanan pada air diteruskan [sama besar ke segala arah]. Ini [hukum Pascal].',uli:'baca',min:7,fx:[['ding','@13']]}],
  draw(k,t){bgGarage();const pr=ease(k(1,'@1',1.2));bottleP(540,760,pr,t);if(k(1,0,.1)>0)arrow(540,330,540,400+pr*40,1,'#fa5252',14);if(k(1,'@1',.1)>0)bunyi('CROOT!',830,520,k(1,'@2',1.6),'#74c0fc',84,.08);chip(540,1180,'hukum Pascal',C.b,k(2,'@13',.5),60)}},
 {label:'Dalam dongkrak',beats:[
  {say:'Dongkrak bekerja dengan cara yang sama. Kita belah dongkraknya.',uli:'teropong',min:5,fx:[['whoosh','@6']]},
  {say:'Di kiri ada [piston kecil].',uli:'hitung',min:3.5},
  {say:'Di kanan ada [piston besar] yang menopang mobil.',uli:'hitung',min:4.5},
  {say:'Di antaranya ada [oli].',uli:'hitung',min:3}],
  draw(k,t){bgGarage();jackX(t,0,{car:1});const c=k(0,'@6',.5);if(c<1){g.save();g.globalAlpha=1-c;g.fillStyle='#e9ecef';g.fillRect(0,0,1080,1300);g.restore()}
   spot(255,560,110,k(1,0,.4)*(1-k(2,0,.3)));spot(740,560,220,k(2,0,.4)*(1-k(3,0,.3)));spot(560,1020,170,k(3,0,.4));
   callout(255,560,255,380,'PISTON KECIL',k(1,0,.5),'#495057');callout(740,560,800,380,'PISTON BESAR',k(2,0,.5),'#495057');callout(560,1020,560,1180,'OLI',k(3,0,.5),'#e67700')}},
 {label:'Tekan piston kecil',beats:[
  {say:'Sekarang piston kecil [ditekan] ke bawah.',uli:'hitung',min:4.5,fx:[['slide','@2',3]]},
  {say:'Oli terdorong dan [menekan] piston besar dari bawah.',uli:'ide',min:5,fx:[['whoosh','@3']]},
  {say:'Piston besar naik, mobil [terangkat]!',uli:'sorak',min:4,fx:[['tada','@4']]}],
  draw(k,t){bgGarage();const pr=ease(k(0,'@2',3));jackX(t,pr,{car:1});arrow(255,300,255,380+pr*150,clamp(k(0,0,.5)),'#fa5252',14);
   const f=k(1,0,.5);if(f>0)dashFlow([[255,760+pr*60],[255,1010],[745,1010],[745,700]],t,'#ffffff',f,14);const up=k(2,0,.5);if(up>0)[640,740,840].forEach(x=>arrow(x,760,x,640,up,'#40c057',12));
   bunyi('NAIK!',840,300,k(2,'@4',1.6),'#69db7c',90)}},
 {label:'Kenapa gayanya besar?',beats:[
  {say:'Kenapa tangan kecil bisa mengangkat mobil? Lihat permukaan pistonnya.',uli:'teropong',min:5.5},
  {say:'Piston kecil hanya [satu kotak]. Didorong sepuluh newton.',uli:'hitung',min:5,fx:[['pop','@3']]},
  {say:'Piston besar punya [seratus kotak]. Setiap kotak didorong oli dengan tekanan yang sama, sepuluh newton.',uli:'hitung',min:8,fx:[['pop','@4']]},
  {say:'Seratus kali sepuluh, jadi [seribu newton]! Itulah kenapa mobil terangkat.',uli:'sorak',min:6,fx:[['tada','@6']]}],
  draw(k,t){bgGarage();faceGrid(250,640,90,1,k(1,'@3',.5),'1 kotak');if(k(1,'@5',.1)>0){arrow(250,440,250,580,1,'#fa5252',12);txt('10 N',250,400,48,'#fa5252',1,'center',900)}
   faceGrid(720,640,400,10,k(2,'@4',.6),'100 kotak');const a=k(2,'@10',1.5);if(a>0)for(let i=0;i<10;i++)for(let j=0;j<10;j++){if((i*10+j)/100>a)continue;const x=720-180+i*40,y=640-180+j*40;arrow(x,y+14,x,y-14,1,'#2b8a3e',4)}
   const b=k(3,'@6',.5);if(b>0){txt('100 × 10 N = 1.000 N',540,1080,64,'#2b8a3e',b,'center',900)}bunyi('×100!',880,380,k(3,'@6',1.8),'#69db7c',90)}},
 {label:'Tantangan',beats:[{say:'Tantangan! Dongkrak hidrolik bekerja berdasarkan hukum siapa? Jawab di soal berikutnya.',uli:'sorak',min:6,fx:[['pop',0]]}],
  draw(k,t){bgGarage();frect(130,480,820,360,30,'#fff','#e8590c',8);txt('TANTANGAN!',540,610,90,'#e8590c',k(0,0,.5),'center',900);txt('dongkrak hidrolik = hukum … ?',540,750,46,NV,k(0,'@4',.5),'center',800)}}]};
VIDS.tekanan9.note=(si,k)=>null;
/* ===== digital9: kok bisa bayar tanpa uang? (uang elektronik = catatan angka; gaya cepat bervolume) ===== */
function bgWarung(){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#e3fafc'],[.6,'#c5f6fa'],[.61,'#e67700'],[.66,'#d9480f'],[1,'#a33a0c']]);g.fillRect(0,0,1080,1920);
 for(let i=0;i<9;i++){g.fillStyle=i%2?'#ff6b6b':'#fff';g.beginPath();g.moveTo(i*120,0);g.lineTo(i*120+120,0);g.lineTo(i*120+120,90);g.quadraticCurveTo(i*120+60,130,i*120,90);g.closePath();g.fill()}
 g.fillStyle=RGa(540,500,60,900,[[0,'rgba(255,255,255,.45)'],[1,'rgba(255,255,255,0)']]);g.fillRect(0,0,1080,1300);g.restore()}
function phoneV(x,y,s,fn,p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.18)';rr(g,-112,-200,240,420,40);g.fill();g.fillStyle=LGa(-120,0,120,0,[[0,'#343a40'],[.5,'#495057'],[1,'#212529']]);rr(g,-120,-210,240,420,40);g.fill();
 g.fillStyle=LGa(0,-190,0,190,[[0,'#ffffff'],[1,'#e7f5ff']]);rr(g,-104,-188,208,376,26);g.fill();g.fillStyle='#212529';rr(g,-30,-200,60,12,6);g.fill();g.save();rr(g,-104,-188,208,376,26);g.clip();fn&&fn();g.restore();g.restore()}
function qrV(x,y,s,p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.fillStyle='#fff';rr(g,-s/2-14,-s/2-14,s+28,s+28,14);g.fill();g.strokeStyle='#1f2a44';g.lineWidth=4;g.stroke();const n=13,c=s/n;g.fillStyle='#1f2a44';
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){const cor=(i<4&&j<4)||(i>n-5&&j<4)||(i<4&&j>n-5);if(cor){if((i%(n-4)===0||i%(n-4)===3||j%(n-4)===0||j%(n-4)===3)||((i%(n-4)>0&&i%(n-4)<3)&&(j%(n-4)>0&&j%(n-4)<3)))g.fillRect(-s/2+i*c,-s/2+j*c,c,c)}else if(hash(i*17+j*5)>.5)g.fillRect(-s/2+i*c,-s/2+j*c,c,c)}g.restore()}
function esTeh(x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.ellipse(0,110,70,14,0,0,TAU);g.fill();g.beginPath();g.moveTo(-70,-100);g.lineTo(70,-100);g.lineTo(55,105);g.lineTo(-55,105);g.closePath();g.fillStyle='rgba(230,248,255,.6)';g.fill();g.strokeStyle='#adb5bd';g.lineWidth=4;g.stroke();
 g.beginPath();g.moveTo(-66,-60);g.lineTo(66,-60);g.lineTo(55,105);g.lineTo(-55,105);g.closePath();g.fillStyle=LGa(0,-60,0,105,[[0,'rgba(217,119,6,.7)'],[1,'rgba(146,64,14,.85)']]);g.fill();[[-25,-40],[15,-30],[-5,0]].forEach(([a,b])=>{g.fillStyle='rgba(255,255,255,.7)';rr(g,a,b,30,26,6);g.fill()});line(20,-150,5,60,1,'#fa5252',8);g.restore()}
function serverV(x,y,p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);for(let i=0;i<3;i++){g.fillStyle=LGa(x-110,0,x+110,0,[[0,'#495057'],[.5,'#868e96'],[1,'#343a40']]);rr(g,x-110,y-120+i*80,220,68,10);g.fill();fcirc(x+80,y-86+i*80,8,i===1&&Math.sin(S.clock*8)>0?'#69db7c':'#40c057',null)}txt('BANK',x,y+150,40,NV,1,'center',900);g.restore()}
VIDS.digital9={title:'Kok Bisa Bayar Tanpa Uang?',sub:'IPS · Kelas 9',uli:'teropong',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/digital9/',unit:{c:'k9',s:'ips',t:'Perkembangan ekonomi digital'},scenes:[
 {label:'Scan, lunas',beats:[
  {say:'Beli es teh, cukup scan kode QR...',uli:'lambai',min:4,fx:[['pop','@5']]},
  {say:'[Tit!] Lunas. Tapi kok tidak ada uang yang pindah tangan?',uli:'ide',min:5,fx:[['ding','@0'],['hmm','@6']]}],
  draw(k,t){bgWarung();esTeh(300,800,1.3);qrV(760,620,220,k(0,'@5',.5));const s2=k(1,0,.6);phoneV(lerp(760,700,s2),lerp(1060,900,s2),.9,()=>{if(s2>0){txt('LUNAS',0,-20,46,'#2b8a3e',1,'center',900);txt('Rp5.000',0,40,38,NV,1,'center',800)}},k(0,'@2',.5));
   bunyi('TIT!',540,420,k(1,'@0',1.4),'#69db7c',100);bunyi('KOK BISA?!',540,1180,k(1,'@6',2),'#ffd43b',90)}},
 {label:'Seperti buku catatan',beats:[
  {say:'Bayangkan [buku catatan] di warung. Saldomu ditulis: dua puluh ribu.',uli:'baca',min:5.5,fx:[['chalk','@8',1]]},
  {say:'Bayar lima ribu: angkamu [dikurangi], angka penjual [ditambah].',uli:'hitung',min:5.5,fx:[['erase','@4'],['pop','@7']]}],
  draw(k,t){bgWarung();const pg=(x,ttl,v0,v1,p)=>{g.save();g.translate(x,700);g.rotate(x<540?-.04:.04);g.fillStyle='rgba(0,0,0,.15)';rr(g,-170,-250,350,500,16);g.fill();g.fillStyle=LGa(0,-260,0,260,[[0,'#fffdf5'],[1,'#fff3bf']]);rr(g,-180,-260,350,500,16);g.fill();g.strokeStyle='#c9a26a';g.lineWidth=5;g.stroke();
    for(let i=0;i<7;i++)line(-150,-150+i*60,140,-150+i*60,1,'#e9d8a6',3);txt(ttl,-5,-200,44,NV,1,'center',900);const a=k(1,p,.6);txt(v0,-5,-40,58,a>0?'#adb5bd':NV,1,'center',800);if(a>0){line(-120,-50,110,-30,a,'#fa5252',8);txt(v1,-5,80,62,x<540?'#e03131':'#2b8a3e',a,'center',900)}g.restore()};
   pg(290,'Saldomu','20.000','15.000','@4');pg(790,'Penjual','50.000','55.000','@7');dashFlow([[420,760],[660,760]],t,'#40c057',k(1,'@5',.5),12);bunyi('−5.000',290,1060,k(1,'@4',1.6),'#ff8787',72,0);bunyi('+5.000',790,1060,k(1,'@7',1.6),'#69db7c',72,0)}},
 {label:'Catatan di bank',beats:[
  {say:'Uang elektronik juga begitu. Saldomu cuma [catatan angka] di komputer bank.',uli:'ide',min:5.5,fx:[['pop','@4']]},
  {say:'Yang berpindah bukan uang kertas, tapi [data]. Ini disebut pembayaran [nontunai].',uli:'baca',min:6,fx:[['whoosh','@5'],['ding','@9']]}],
  draw(k,t){bgWarung();serverV(540,520,k(0,'@4',.5));phoneV(220,900,.75,()=>{txt('Rp15.000',0,0,34,NV,1,'center',900)});phoneV(860,900,.75,()=>{txt('Rp55.000',0,0,34,NV,1,'center',900)});
   const d=k(1,'@5',.5);dashFlow([[260,760],[460,560]],t,'#1c7ed6',d,10);dashFlow([[620,560],[820,760]],t,'#1c7ed6',d,10);callout(540,600,540,320,'DATA',d,'#1c7ed6');chip(540,1180,'nontunai',C.b,k(1,'@9',.5),60)}},
 {label:'Belanja online',beats:[
  {say:'Belanja online juga: [pesan], [bayar] nontunai, barang [dikirim]. Namanya [e-commerce].',uli:'teropong',min:7,fx:[['pop','@2'],['pop','@3'],['pop','@6'],['ding','@8']]}],
  draw(k,t){bgWarung();[['🛒','pesan','@2'],['💳','bayar','@3'],['📦','dikirim','@6']].forEach(([ic,l,d],i)=>{const p=k(0,d,.5),x=220+i*320;popAt(p,x,620,()=>{fcirc(0,0,120,'#fff','#1c7ed6',8);txt(ic,0,25,110,NV,1,'center',400)});txt(l,x,820,48,NV,p,'center',900);if(i<2)arrow(x+140,620,x+180,620,k(0,['@3','@6'][i],.5),'#1c7ed6',8)});
   chip(540,1040,'e-commerce',C.p,k(0,'@8',.5),64)}},
 {label:'Awas penipuan',beats:[
  {say:'Karena saldo itu catatan, siapa pun yang tahu [PIN] atau [kode OTP]-mu bisa memindahkannya!',uli:'teropong',min:6.5,fx:[['pop','@5']]},
  {say:'Jangan pernah [bagikan], walau ngakunya petugas bank.',uli:'ide',min:4.5,fx:[['erase','@3']]}],
  draw(k,t){bgWarung();phoneV(540,700,1.4,()=>{txt('Kode OTP',0,-90,34,NV,1,'center',900);txt('4 8 2 9',0,0,56,'#1c7ed6',1,'center',900);txt('JANGAN BERIKAN',0,80,22,'#e03131',1,'center',900)});
   bunyi('BAHAYA!',540,330,k(0,'@5',2.2),'#fa5252',100);cross(540,700,240,k(1,'@3',.5))}},
 {label:'Tantangan',beats:[{say:'Tantangan! Uang elektronik termasuk sistem pembayaran apa? Jawab di soal berikutnya.',uli:'sorak',min:6,fx:[['pop',0]]}],
  draw(k,t){bgWarung();frect(130,480,820,360,30,'#fff','#e8590c',8);txt('TANTANGAN!',540,610,90,'#e8590c',k(0,0,.5),'center',900);txt('uang elektronik = pembayaran … ?',540,750,44,NV,k(0,'@4',.5),'center',800)}}]};
VIDS.digital9.note=(si,k)=>null;
/* ===== faktaopini9: kok bisa satu pesan bikin heboh? (fakta, opini, asumsi; gaya jelas: satu gerak per langkah) ===== */
function bubV(x,y,w,lines,p,o={}){popAt(p,x,y,()=>{const fs=o.s||44,lh=fs*1.25,h=lines.length*lh+44,f=o.f||'#fff',c=o.c||'#1f2a44',tl=o.tail==null?-w/2+70:o.tail;
 g.fillStyle='rgba(0,0,0,.12)';rr(g,-w/2+6,-h/2+10,w,h,30);g.fill();const tri=()=>{g.beginPath();g.moveTo(tl-6,h/2-4);g.lineTo(tl-14,h/2+38);g.lineTo(tl+34,h/2-4);g.closePath()};
 tri();g.fillStyle=f;g.fill();g.strokeStyle=c;g.lineWidth=5;g.stroke();rr(g,-w/2,-h/2,w,h,30);g.fillStyle=f;g.fill();g.stroke();g.save();g.translate(0,-3);tri();g.fillStyle=f;g.fill();g.restore();
 lines.forEach((l,i)=>{const y0=-h/2+22+lh*(i+.5)+fs*.36;if(o.hl&&o.hl[0]===i){g.font=`800 ${fs}px ${FONT}`;const W=g.measureText(l).width,pre=g.measureText(l.slice(0,o.hl[1])).width,ww=g.measureText(l.slice(o.hl[1],o.hl[2])).width;g.fillStyle=`rgba(255,212,59,${clamp(o.hp||0)})`;rr(g,-W/2+pre-6,y0-fs*.9,ww+12,fs*1.15,10);g.fill()}txt(l,0,y0,fs,o.tc||NV,1,'center',800)})})}
function stampV(x,y,lbl,col,p,sz=72,rot=-.08){if(p<=0)return;const s=p<.3?lerp(2.2,1,ease(p/.3)):1;g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.globalAlpha*=clamp(p*3);g.font=`900 ${sz}px ${FONT}`;const w=g.measureText(lbl).width+56,h=sz*1.35;
 g.fillStyle='rgba(255,255,255,.85)';rr(g,-w/2,-h/2,w,h,18);g.fill();g.strokeStyle=col;g.lineWidth=10;g.stroke();g.lineWidth=3;rr(g,-w/2+12,-h/2+12,w-24,h-24,10);g.stroke();g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(lbl,0,4);g.restore()}
function bgKamar(){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#e7f5ff'],[.6,'#d0ebff'],[.61,'#c98f5a'],[1,'#8f5b30']]);g.fillRect(0,0,1080,1920);g.globalAlpha=.07;for(let i=0;i<14;i++){g.fillStyle=i%2?'#fff':'#74c0fc';g.fillRect(i*80,0,40,1170)}g.globalAlpha=1;
 g.fillStyle=LGa(0,1170,0,1210,[[0,'#d9a066'],[1,'#a86f3d']]);g.fillRect(0,1170,1080,40);g.fillStyle=RGa(540,600,60,900,[[0,'rgba(255,255,255,.45)'],[1,'rgba(255,255,255,0)']]);g.fillRect(0,0,1080,1300);g.restore()}
function thermoV(x,y,lvl,p=1,sc=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.scale(sc,sc);g.fillStyle='rgba(0,0,0,.12)';rr(g,-40,-300,92,420,46);g.fill();g.fillStyle='#fff';rr(g,-46,-310,92,420,46);g.fill();g.strokeStyle='#495057';g.lineWidth=5;g.stroke();
 g.fillStyle='#f1f3f5';rr(g,-16,-280,32,330,16);g.fill();const top=40-lvl*300;g.fillStyle=LGa(0,top,0,60,[[0,'#ff6b6b'],[1,'#c92a2a']]);rr(g,-16,top,32,90-(top-40)-50+50,16);g.fill();fcirc(0,70,40,'#e03131','#495057',5);fcirc(-12,58,10,'rgba(255,255,255,.6)',null);
 for(let i=0;i<=5;i++){const yy=40-i*60;line(20,yy,36,yy,1,'#495057',4);txt(String(i*10),70,yy+12,32,'#495057',1,'left',800)}g.restore()}
function baksoV(x,y,s=1,t=0,p=1){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.scale(s,s);g.globalAlpha*=.5;for(let i=0;i<3;i++){const ph=t*1.2+i;g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(-60+i*60,-80-((ph%2)*20));g.bezierCurveTo(-90+i*60,-130,-30+i*60,-160,-60+i*60,-210);g.stroke()}g.globalAlpha/=.5;
 g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(0,130,190,24,0,0,TAU);g.fill();g.fillStyle=LGa(0,-40,0,0,[[0,'#e8590c'],[1,'#c2410c']]);g.beginPath();g.ellipse(0,-30,200,46,0,0,TAU);g.fill();
 [[-90,-40],[0,-50],[90,-38],[-40,-30],[50,-28]].forEach(([a,b])=>{g.fillStyle=RGa(a-10,b-12,2,34,[[0,'#d6b38a'],[1,'#8a5a32']]);g.beginPath();g.arc(a,b,34,0,TAU);g.fill()});[[-140,-36],[140,-34]].forEach(([a,b])=>{g.fillStyle='#69db7c';g.beginPath();g.ellipse(a,b,26,10,.4,0,TAU);g.fill()});
 g.beginPath();g.moveTo(-205,-30);g.quadraticCurveTo(-190,120,0,124);g.quadraticCurveTo(190,120,205,-30);g.quadraticCurveTo(0,10,-205,-30);g.fillStyle=LGa(-200,0,200,0,[[0,'#dee2e6'],[.4,'#ffffff'],[1,'#adb5bd']]);g.fill();g.strokeStyle='#495057';g.lineWidth=5;g.stroke();
 g.strokeStyle='#1c7ed6';g.lineWidth=8;g.beginPath();g.moveTo(-170,30);g.quadraticCurveTo(0,80,170,30);g.stroke();g.restore()}
function roadV(wet){g.save();g.fillStyle=LGa(0,760,0,1170,[[0,'#868e96'],[1,'#495057']]);g.beginPath();g.moveTo(380,760);g.lineTo(700,760);g.lineTo(1080,1170);g.lineTo(0,1170);g.closePath();g.fill();
 g.setLineDash([60,50]);g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.moveTo(540,770);g.lineTo(540,1160);g.stroke();g.setLineDash([]);if(wet>0){g.globalAlpha=clamp(wet)*.75;[[380,1010,150,34],[700,930,120,26],[560,1100,190,40],[470,850,80,18]].forEach(([a,b,rx,ry])=>{g.fillStyle=RGa(a,b,4,rx,[[0,'#a5d8ff'],[1,'rgba(116,192,252,.25)']]);g.beginPath();g.ellipse(a,b,rx,ry,0,0,TAU);g.fill()})}g.restore()}
function cloudV(x,y,s,p,col='#ced4da'){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.scale(s,s);g.fillStyle=col;[[-70,10,60],[0,-20,80],[80,10,60],[0,30,70]].forEach(([a,b,r])=>{g.beginPath();g.arc(a,b,r,0,TAU);g.fill()});g.restore()}
function hoseV(x,y,t,p){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.strokeStyle='#2f9e44';g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(1100,y+260);g.bezierCurveTo(x+260,y+300,x+160,y+60,x,y);g.stroke();frect(x-46,y-24,70,48,12,'#fab005','#495057',5);
 g.setLineDash([22,18]);g.lineDashOffset=-t*220;g.strokeStyle='rgba(77,171,247,.95)';g.lineWidth=14;for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(x-46,y);g.quadraticCurveTo(x-200,y-80+i*30,x-300-i*40,y+150+i*40);g.stroke()}g.restore()}
function grupHP(x,y,s,lines,p,o={}){phoneV(x,y,s,()=>{g.fillStyle='#2b8a3e';g.fillRect(-104,-188,208,52);txt(o.ttl||'Grup Kelas 9A',0,-153,20,'#fff',1,'center',900);if(lines){g.fillStyle=o.f||'#fff';rr(g,-92,-120,184,26+lines.length*26,14);g.fill();g.strokeStyle='#ced4da';g.lineWidth=2;g.stroke();lines.forEach((l,i)=>txt(l,0,-90+i*26,19,i===0&&!o.plain?'#e03131':NV,1,'center',800))}},p)}
VIDS.faktaopini9={title:'Kok Bisa Satu Pesan Bikin Heboh?',sub:'Bahasa Indonesia · Kelas 9',uli:'baca',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/faktaopini9/',unit:{c:'k9',s:'bindo',t:'Komunikasi ujung jari'},scenes:[
 {label:'Pesan heboh',beats:[
  {say:'Ting! Ada pesan di grup kelas: besok [libur], katanya sekolah kebanjiran!',uli:'lambai',min:6,fx:[['ding',0],['pop','@6']]},
  {say:'Semua langsung heboh dan [menyebarkannya]. Padahal, benar nggak sih?',uli:'ide',min:5.5,fx:[['whoosh','@4'],['hmm','@7']]},
  {say:'Sebelum percaya, pilah dulu: ini [fakta], [opini], atau [asumsi]?',uli:'baca',min:6,fx:[['pop','@6'],['pop','@7'],['pop','@9']]}],
  draw(k,t){bgKamar();const sh=ease(k(1,0,.8));const s=lerp(2.25,1.45,sh),y=lerp(700,530,sh);grupHP(540,y,s,k(0,'@6',.4)>0?['BESOK LIBUR!!','Katanya sekolah','kebanjiran.']:null,1);bunyi('TING!',860,260,k(0,0,1.4),'#69db7c',90);
   const f=k(1,'@4',.6)*(1-k(2,0,.4));if(f>0){[[170,1040],[540,1080],[910,1040]].forEach(([a,b],i)=>{dashFlow([[540,840],[a,b-110]],t,'#ff922b',f,12);phoneV(a,b,.55,()=>{txt('!!',0,20,90,'#e03131',1,'center',900)},f)})}bunyi('HEBOH!',540,250,k(1,'@4',2),'#ffd43b',100);
   stampV(200,1010,'FAKTA','#1c7ed6',k(2,'@6',.5),62,-.06);stampV(540,1060,'OPINI','#e8590c',k(2,'@7',.5),62,.04);stampV(880,1010,'ASUMSI','#7048e8',k(2,'@9',.5),62,-.05)}},
 {label:'Fakta',beats:[
  {say:'[Fakta] adalah hal yang [bisa dibuktikan].',uli:'baca',min:4.5,fx:[['pop',0]]},
  {say:'Contoh: suhu hari ini [tiga puluh satu derajat].',uli:'baca',min:4.5,fx:[['pop','@1']]},
  {say:'Kita cek pakai termometer... [benar], tiga puluh satu! Bisa dibuktikan, jadi ini fakta.',uli:'eksperimen',min:7,fx:[['slide','@2',2],['ding','@5']]}],
  draw(k,t){bgKamar();stampV(540,300,'FAKTA','#1c7ed6',k(0,0,.5),80);txt('bisa dibuktikan',540,450,54,NV,k(0,'@5',.5),'center',900);
   bubV(320,700,520,['Suhu hari ini','31 °C.'],k(1,'@1',.5),{s:60,tail:-120});const lv=ease(k(2,'@2',2))*.62;thermoV(800,930,lv,k(2,0,.5),1.25);const ry=930+(40-.62*300)*1.25;spot(800,ry,110,k(2,'@5',.4)*(1-k(2,'@9',.4)));
   if(k(2,'@5',.1)>0){bunyi('31!',600,ry,k(2,'@5',3),'#ff8787',80,0)}check(320,960,80,k(2,'@9',.6))}},
 {label:'Opini',beats:[
  {say:'[Opini] adalah [pendapat]. Bisa berbeda tiap orang.',uli:'baca',min:5,fx:[['pop',0]]},
  {say:'Contoh: bakso Pak Udin [paling enak].',uli:'baca',min:4.5,fx:[['pop','@1']]},
  {say:'Kamu bilang enak, temanmu bilang [biasa saja]. Dua-duanya boleh!',uli:'ide',min:5.5,fx:[['pop','@1'],['pop','@5']]},
  {say:'Ciri opini: ada kata [menurut saya], [paling], atau [sebaiknya].',uli:'tulis',min:6,fx:[['pop','@4'],['pop','@6'],['pop','@8']]}],
  draw(k,t){bgKamar();const c3=k(3,0,.5);g.save();g.globalAlpha=1-c3;stampV(540,300,'OPINI','#e8590c',k(0,0,.5),80);txt('pendapat',540,450,54,NV,k(0,'@3',.5),'center',900);
   baksoV(540,960,1.35,t,k(1,0,.5));bubV(540,640,660,['Bakso Pak Udin','paling enak!'],k(1,'@1',.5)*(1-k(2,0,.3)),{s:56,tail:0,hl:[1,0,6],hp:k(1,'@5',.4)});
   bubV(250,640,400,['Enak!'],k(2,'@1',.5),{s:64,tail:60,c:'#2b8a3e'});bubV(820,640,420,['Biasa saja.'],k(2,'@5',.5),{s:56,tail:-60,c:'#e8590c'});g.restore();
   if(c3>0){stampV(540,300,'CIRI OPINI','#e8590c',c3,64);chip(540,560,'menurut saya','#e8590c',k(3,'@4',.5),76);chip(540,780,'paling','#e8590c',k(3,'@6',.5),76);chip(540,1000,'sebaiknya','#e8590c',k(3,'@8',.5),76)}}},
 {label:'Asumsi',beats:[
  {say:'[Asumsi] adalah [dugaan] yang dianggap benar, padahal [belum ada bukti].',uli:'baca',min:6,fx:[['pop',0]]},
  {say:'Jalan basah. Pasti habis [hujan]?',uli:'teropong',min:4,fx:[['drip','@0',2],['hmm','@3']]},
  {say:'Ternyata ada yang [menyiram] jalan! Jadi, asumsi [perlu dibuktikan].',uli:'ide',min:6,fx:[['whoosh','@2'],['ding','@8']]}],
  draw(k,t){bgKamar();stampV(540,300,'ASUMSI','#7048e8',k(0,0,.5),80);txt('dugaan tanpa bukti',540,450,54,NV,k(0,'@5',.5),'center',900);
   const w=k(1,0,.6);if(w>0){g.save();g.globalAlpha=clamp(w*2);roadV(w);g.restore()}const c=k(1,'@3',.5);cloudV(300,600,1.5,c);qmark(300,620,150,c,t,'#7048e8');
   hoseV(820,880,t,k(2,'@2',.5));cross(300,610,110,k(2,'@3',.5));spot(820,880,170,k(2,'@3',.4)*(1-k(2,'@7',.3)));chip(540,1100,'perlu dibuktikan','#7048e8',k(2,'@8',.5),56)}},
 {label:'Cek pesan tadi',beats:[
  {say:'Kembali ke pesan tadi. Kata [katanya] berarti belum ada bukti. Itu [asumsi].',uli:'teropong',min:6.5,fx:[['pop','@11']]},
  {say:'Cek [sumber resmi]: pengumuman sekolah bilang besok [masuk seperti biasa].',uli:'baca',min:6,fx:[['slide','@1'],['ding','@8']]},
  {say:'Jadi pesan tadi [hoaks]: berita bohong!',uli:'ide',min:4.5,fx:[['pop','@3']]}],
  draw(k,t){bgKamar();const m=k(1,0,.6);bubV(lerp(540,270,ease(m)),lerp(600,560,ease(m)),lerp(640,440,ease(m)),['BESOK LIBUR!!','Katanya sekolah','kebanjiran.'],1,{s:lerp(56,36,ease(m)),tail:-80,hl:[1,0,7],hp:k(0,'@5',.4)});
   stampV(lerp(540,270,ease(m)),lerp(880,780,ease(m)),'ASUMSI','#7048e8',k(0,'@11',.5),lerp(70,48,ease(m)));
   grupHP(780,720,1.9,['PENGUMUMAN RESMI','Besok masuk','seperti biasa.'],k(1,'@1',.5),{ttl:'Info Sekolah',plain:1,f:'#ebfbee'});check(780,860,80,k(1,'@8',.6));
   stampV(270,560,'HOAKS','#e03131',k(2,'@3',.5),84,-.14);bunyi('BOHONG!',540,300,k(2,'@3',2),'#ff8787',90)}},
 {label:'Warganet bijak',beats:[
  {say:'Jadi [warganet] yang bijak: [baca] sampai habis, [cek] sumbernya, baru [bagikan].',uli:'sorak',min:7,fx:[['pop','@4'],['pop','@7'],['pop','@10']]},
  {say:'Ingat: fakta [dibuktikan], opini [dihargai], asumsi [dicek dulu].',uli:'baca',min:6,fx:[['ding','@3'],['ding','@5'],['ding','@8']]}],
  draw(k,t){bgKamar();const r=k(1,0,.4);g.save();g.globalAlpha=1-r;[['1','BACA','@4','#1c7ed6'],['2','CEK','@7','#7048e8'],['3','BAGIKAN','@10','#2b8a3e']].forEach(([n,l,d,c],i)=>{const p=k(0,d,.5),y=420+i*280;popAt(p,540,y,()=>{frect(-330,-100,660,200,36,'#fff',c,8);fcirc(-230,0,64,c,null);txt(n,-230,24,72,'#fff',1,'center',900);txt(l,70,26,72,c,1,'center',900)});if(i<2)arrow(540,y+110,540,y+170,k(0,[ '@7','@10'][i],.4),'#495057',10)});g.restore();
   if(r>0)[['FAKTA','dibuktikan','#1c7ed6','@3'],['OPINI','dihargai','#e8590c','@5'],['ASUMSI','dicek dulu','#7048e8','@8']].forEach(([a,b,c,d],i)=>{const y=420+i*280;stampV(320,y,a,c,r,56,0);txt(b,760,y+20,58,NV,k(1,d,.5),'center',900)})}},
 {label:'Tantangan',beats:[{say:'Tantangan! Dugaan yang dianggap benar tanpa bukti disebut apa? Jawab di soal berikutnya.',uli:'sorak',min:6.5,fx:[['pop',0]]}],
  draw(k,t){bgKamar();frect(130,480,820,360,30,'#fff','#e8590c',8);txt('TANTANGAN!',540,610,90,'#e8590c',k(0,0,.5),'center',900);txt('dugaan tanpa bukti = … ?',540,750,50,NV,k(0,'@4',.5),'center',800)}}]};
VIDS.faktaopini9.note=(si,k)=>null;
/* ===== takdir9: kok bisa sudah usaha tapi hasilnya beda? (qada, qadar, ikhtiar, tawakal, qanaah) ===== */
function bgKebun(t){g.save();g.fillStyle=LGa(0,0,0,1300,[[0,'#a5d8ff'],[1,'#e7f5ff']]);g.fillRect(0,0,1080,1300);g.fillStyle=LGa(0,1080,0,1920,[[0,'#8ce99a'],[.15,'#51cf66'],[1,'#2b8a3e']]);g.beginPath();g.moveTo(0,1110);g.quadraticCurveTo(540,1050,1080,1110);g.lineTo(1080,1920);g.lineTo(0,1920);g.fill();
 g.fillStyle='rgba(255,255,255,.85)';[[180,260,1],[820,200,.8]].forEach(([a,b,s])=>{const x=a+Math.sin(t*.15+a)*20;[[-50,0,40],[0,-18,52],[55,0,40]].forEach(([u,v,r])=>{g.beginPath();g.arc(x+u*s,b+v*s,r*s,0,TAU);g.fill()})});g.restore()}
function cabaiPot(x,y,gr,wl,t,p=1,o={}){if(p<=0)return;g.save();g.globalAlpha*=clamp(p*2);g.translate(x,y);const s=o.s||1;g.scale(s,s);
 g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(0,112,120,18,0,0,TAU);g.fill();
 const h=40+gr*300,droop=wl*1.1,sw=Math.sin(t*1.6+x)*.04*(1-wl);
 const P=u=>{const a=sw+droop*u*u;return[Math.sin(a)*h*u*.9+droop*u*u*50,-h*u*Math.cos(a*.8)+droop*u*u*h*.55]};
 g.strokeStyle=wl>.5?'#94b84a':'#2f9e44';g.lineWidth=14;g.lineCap='round';g.beginPath();for(let i=0;i<=12;i++){const[a,b]=P(i/12);i?g.lineTo(a,b):g.moveTo(a,b)}g.stroke();
 const lc=wl>.5?'#c0c96a':'#51cf66';[[.3,1],[.45,-1],[.6,1],[.75,-1],[.9,1]].forEach(([u,sd],i)=>{if(gr<u*.9)return;const[a,b]=P(u);g.save();g.translate(a,b);g.rotate(sd*(.5+wl*1.2)+sw);g.fillStyle=LGa(0,-20,0,20,[[0,lc],[1,wl>.5?'#8f9a3a':'#2f9e44']]);g.beginPath();g.ellipse(sd*44,0,46*(1-wl*.3),18,0,0,TAU);g.fill();g.restore()});
 const nc=o.cabai==null?Math.min(5,Math.floor(Math.max(0,gr-.45)*9)):o.cabai;for(let i=0;i<nc;i++){const u=.42+i*.12,[a,b]=P(Math.min(u,.95));const sd=i%2?1:-1;g.save();g.translate(a+sd*26,b+18);g.rotate(sd*.25+wl);g.scale(1.5,1.5);g.fillStyle=LGa(-8,0,8,0,[[0,'#ff6b6b'],[1,'#c92a2a']]);g.beginPath();g.moveTo(-9,0);g.quadraticCurveTo(-10,40,2,62);g.quadraticCurveTo(10,40,9,0);g.closePath();g.fill();g.fillStyle='#2f9e44';g.fillRect(-6,-8,12,10);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-5,6,3,22);g.restore()}
 g.fillStyle=LGa(-90,0,90,0,[[0,'#c2410c'],[.35,'#fd7e14'],[1,'#a63e0a']]);g.beginPath();g.moveTo(-88,0);g.lineTo(88,0);g.lineTo(66,110);g.lineTo(-66,110);g.closePath();g.fill();g.fillStyle=LGa(0,-16,0,14,[[0,'#ffa94d'],[1,'#e8590c']]);rr(g,-100,-18,200,32,12);g.fill();g.fillStyle='#5c3d2e';g.beginPath();g.ellipse(0,-14,86,9,0,0,TAU);g.fill();
 if(o.lbl)txt(o.lbl,0,76,54,'#fff',1,'center',900);g.restore()}
function siram(x,y,t,p){if(p<=0)return;g.save();g.globalAlpha*=clamp(p*3);g.translate(x,y);g.rotate(-.35);g.fillStyle=LGa(-70,0,70,0,[[0,'#1971c2'],[.4,'#4dabf7'],[1,'#1864ab']]);rr(g,-70,-50,140,100,22);g.fill();g.strokeStyle='#1864ab';g.lineWidth=14;g.beginPath();g.arc(0,-50,46,Math.PI,0);g.stroke();
 g.beginPath();g.moveTo(-60,10);g.lineTo(-160,-50);g.lineWidth=18;g.stroke();g.restore();g.save();g.globalAlpha*=clamp(p*3);for(let i=0;i<9;i++){const u=((t*1.8+i/9)%1),dx=x-150-u*40+(i%3-1)*14,dy=y+10+u*150;drop(dx,dy,8,1,'#4dabf7')}g.restore()}
function kartuV(x,y,w,ttl,sub,col,p,o={}){popAt(p,x,y,()=>{g.fillStyle='rgba(0,0,0,.14)';rr(g,-w/2+6,-90+10,w,180,30);g.fill();g.fillStyle='#fff';rr(g,-w/2,-90,w,180,30);g.fill();g.strokeStyle=col;g.lineWidth=8;g.stroke();txt(ttl,0,-12,o.ts||70,col,1,'center',900);txt(sub,0,58,o.ss||46,NV,1,'center',800)})}
function lockV(x,y,s,p,open=0){popAt(p,x,y,()=>{g.scale(s,s);g.strokeStyle='#868e96';g.lineWidth=16;g.beginPath();g.arc(0,-30-open*24,36,Math.PI,0);g.lineTo(36,-30+(open?-24:0));g.stroke();g.fillStyle=LGa(0,-30,0,50,[[0,'#ffd43b'],[1,'#f59f00']]);rr(g,-54,-34,108,86,16);g.fill();fcirc(0,2,12,'#5c3d2e',null);g.fillStyle='#5c3d2e';g.fillRect(-5,4,10,26)})}
function tanganDoa(x,y,s,p,t){popAt(p,x,y,()=>{g.scale(s,s);const A=g.globalAlpha;g.globalAlpha=A*(.55+.45*Math.sin(t*2)**2);g.fillStyle=RGa(0,-150,10,190,[[0,'rgba(255,236,153,.95)'],[1,'rgba(255,236,153,0)']]);g.beginPath();g.arc(0,-150,190,0,TAU);g.fill();g.globalAlpha=A;
 [-1,1].forEach(sd=>{g.save();g.scale(sd,1);g.translate(70,0);g.rotate(.16);g.fillStyle='#4c6ef5';rr(g,-58,40,116,120,24);g.fill();g.fillStyle='#3b5bdb';g.fillRect(-58,40,116,18);
  g.fillStyle=LGa(-60,0,60,0,[[0,'#f5c49b'],[1,'#dca57a']]);rr(g,-56,-110,112,160,46);g.fill();[-36,-12,12,36].forEach((fx,i)=>{rr(g,fx-12,-200+Math.abs(i-1.5)*14,24,110,12);g.fill()});
  g.beginPath();g.ellipse(-66,-40,18,46,-.5,0,TAU);g.fill();g.strokeStyle='rgba(150,95,60,.45)';g.lineWidth=4;g.beginPath();g.moveTo(-30,-20);g.quadraticCurveTo(0,10,34,-10);g.stroke();g.restore()})})}
VIDS.takdir9={title:'Kok Bisa Sudah Usaha, Hasilnya Beda?',sub:'Pendidikan Agama Islam · Kelas 9',uli:'ide',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/takdir9/',unit:{c:'k9',s:'pai',t:'Qadā’ dan qadar'},scenes:[
 {label:'Dua pot cabai',beats:[
  {say:'Ini dua pot cabai, [A] dan [B]. Ditanam di hari yang sama.',uli:'teropong',min:5,fx:[['pop','@3'],['pop','@5']]},
  {say:'Sebulan kemudian, A [tumbuh lebat]. B malah [layu]. Kok bisa?',uli:'hmm',min:6,fx:[['sparkle','@4'],['drip','@7'],['hmm','@9']]},
  {say:'Jawabannya ada di pelajaran [qada] dan [qadar].',uli:'ide',min:4,fx:[['pop','@5'],['pop','@7']]}],
  draw(k,t){bgKebun(t);const gr=ease(k(1,0,2.5));cabaiPot(290,1000,.15+gr*.85,0,t,k(0,'@3',.5),{lbl:'A',s:1.55});cabaiPot(790,1000,.15+gr*.25,gr*.9,t,k(0,'@5',.5),{lbl:'B',s:1.55,cabai:0});
   bunyi('LEBAT!',300,380,k(1,'@4',2),'#69db7c',80);bunyi('LAYU…',780,560,k(1,'@7',2),'#ced4da',80,.06);qmark(540,300,160,k(1,'@9',.5)*(1-k(2,0,.3)),t,'#e8590c');
   stampV(320,300,'QADA','#1c7ed6',k(2,'@5',.5),76,-.05);stampV(760,300,'QADAR','#2b8a3e',k(2,'@7',.5),76,.05)}},
 {label:'Qada dan qadar',beats:[
  {say:'[Qada] adalah [ketetapan] Allah sejak zaman azali, sebelum semuanya ada.',uli:'baca',min:6,fx:[['pop',0]]},
  {say:'[Qadar] adalah [terwujudnya] ketetapan itu dalam kenyataan.',uli:'baca',min:5,fx:[['slide','@0'],['pop','@3']]},
  {say:'Qada dan qadar bersama disebut [takdir].',uli:'ide',min:4,fx:[['ding','@5']]}],
  draw(k,t){bgKebun(t);kartuV(540,420,760,'QADA','ketetapan Allah',  '#1c7ed6',k(0,0,.5));arrow(540,540,540,700,k(1,0,.6),'#495057',12);kartuV(540,820,760,'QADAR','terwujud dalam kenyataan','#2b8a3e',k(1,'@1',.5));
   const tk=k(2,'@5',.5);if(tk>0){g.save();g.globalAlpha=clamp(tk);g.strokeStyle='#e8590c';g.lineWidth=10;g.setLineDash([24,16]);rr(g,130,300,820,640,40);g.stroke();g.restore();stampV(540,1050,'= TAKDIR','#e8590c',tk,72,-.03)}}},
 {label:'Dua jenis takdir',beats:[
  {say:'Ada takdir [mubram]: pasti, tidak bisa diubah. Misalnya, matahari selalu terbit dari [timur].',uli:'teropong',min:7,fx:[['pop','@2'],['sparkle','@12']]},
  {say:'Ada juga takdir [muallaq]: bisa berubah karena [usaha] manusia.',uli:'ide',min:5.5,fx:[['pop','@4']]},
  {say:'Pot A [disiram] tiap hari, jadi lebat. Pot B [dibiarkan], jadi layu.',uli:'eksperimen',min:6.5,fx:[['drip','@3',2],['hmm','@8']]}],
  draw(k,t){bgKebun(t);const sw=ease(k(1,0,.6));g.save();g.globalAlpha=1-sw;stampV(540,260,'MUBRAM','#495057',k(0,'@2',.5),72);lockV(860,260,.9,k(0,'@2',.5));
   const su=ease(k(0,'@12',2));sun(240,lerp(1100,640,su),90,t,k(0,'@10',.4));txt('TIMUR',240,1180,56,NV,k(0,'@12',.5),'center',900);arrow(240,1060,240,780,k(0,'@12',1.5),'#f08c00',12);g.restore();
   if(sw>0){g.save();g.globalAlpha=sw;stampV(540,260,'MUALLAQ','#2b8a3e',sw,72);lockV(880,260,.9,sw,1);txt('bisa berubah dengan usaha',540,420,48,NV,k(1,'@4',.5),'center',900);
    const w=k(2,'@3',3);const ga=ease(w);cabaiPot(290,1010,.3+ga*.7,0,t,1,{lbl:'A',s:1.45});siram(500,640,t,k(2,'@3',.3)*(1-k(2,'@7',.3)));cabaiPot(790,1010,.3,ease(k(2,'@8',1.5))*.9,t,1,{lbl:'B',s:1.45,cabai:0});
    g.restore()}}},
 {label:'Ikhtiar',beats:[
  {say:'Usaha sungguh-sungguh itu namanya [ikhtiar].',uli:'tulis',min:4.5,fx:[['pop','@4']]},
  {say:'Untuk cabai: [siram], beri [pupuk], dan taruh di tempat yang kena [matahari].',uli:'eksperimen',min:6.5,fx:[['pop','@1'],['pop','@4'],['pop','@11']]},
  {say:'Untuk ujian? Ikhtiarnya [belajar] dengan rajin!',uli:'baca',min:4.5,fx:[['ding','@3']]}],
  draw(k,t){bgKebun(t);stampV(540,260,'IKHTIAR','#2b8a3e',k(0,'@4',.5),80);txt('usaha sungguh-sungguh',540,410,50,NV,k(0,'@4',.6),'center',900);
   const e=k(2,0,.5);g.save();g.globalAlpha=1-e;cabaiPot(540,1010,.4+.6*ease(k(1,'@11',2)),0,t,1,{s:1.5});
   chip(210,600,'siram','#1c7ed6',k(1,'@1',.5),60);chip(870,600,'pupuk','#8f5b30',k(1,'@4',.5),60);chip(210,800,'matahari','#f08c00',k(1,'@11',.5),60);sun(870,800,64,t,k(1,'@11',.5));g.restore();
   if(e>0){bookV(540,800,2.2,'#4dabf7',e);pencilV&&pencilV(720,880,1.4,e);chip(540,1080,'belajar','#1c7ed6',k(2,'@3',.5),64)}}},
 {label:'Tawakal',beats:[
  {say:'Setelah berusaha, kita [berdoa], lalu [berserah diri] kepada Allah.',uli:'baca',min:5.5,fx:[['sparkle','@4'],['pop','@6']]},
  {say:'Itulah [tawakal]. Ikhtiar dulu, [baru] tawakal.',uli:'ide',min:5,fx:[['pop','@2']]},
  {say:'Kalau cuma pasrah tanpa usaha? Pot C tidak disiram sama sekali. [Layu]! Itu bukan tawakal.',uli:'hmm',min:7,fx:[['drip','@10'],['erase','@11']]}],
  draw(k,t){bgKebun(t);const c=k(2,0,.5);g.save();g.globalAlpha=1-c;tanganDoa(540,820,1.5,k(0,'@4',.6),t);stampV(540,300,'TAWAKAL','#7048e8',k(1,'@2',.5),80);
   const f=k(1,'@5',.5);if(f>0){chip(330,460,'1. ikhtiar','#2b8a3e',f,52);arrow(500,460,580,460,f,'#495057',10);chip(760,460,'2. tawakal','#7048e8',f,52)}g.restore();
   if(c>0){cabaiPot(540,1010,.3,ease(k(2,'@10',1.5))*.95,t,c,{lbl:'C',s:1.5,cabai:0});chip(540,300,'pasrah tanpa usaha','#868e96',c,56);cross(540,620,120,k(2,'@11',.6),'#e03131')}}},
 {label:'Qanaah',beats:[
  {say:'Sudah ikhtiar dan tawakal, tapi panennya [sedikit]?',uli:'hmm',min:5,fx:[['pop','@6']]},
  {say:'Terima dengan rela dan [bersyukur]. Itu namanya [qanaah]. Hati jadi [tenang].',uli:'ide',min:6.5,fx:[['sparkle','@4'],['pop','@7'],['ding','@11']]},
  {say:'Lalu evaluasi: apa yang bisa diperbaiki untuk [tanam berikutnya]?',uli:'tulis',min:5,fx:[['pop','@7']]}],
  draw(k,t){bgKebun(t);cabaiPot(540,1010,.85,0,t,k(0,0,.5),{s:1.5,cabai:2});bunyi('CUMA 2…',540,380,k(0,'@6',2.5),'#ffd43b',80);
   stampV(540,300,'QANAAH','#e8590c',k(1,'@7',.5)*(1-k(2,0,.3)),80);heart(860,560,1.4,k(1,'@11',.5)*(.85+.15*Math.sin(t*4)));txt('rela + syukur',540,450,52,NV,k(1,'@4',.5)*(1-k(2,0,.3)),'center',900);
   const e=k(2,'@3',.5);if(e>0){bubV(540,330,780,['Besok: pupuk lebih rutin!'],e,{s:50,tail:0,c:'#1c7ed6'})}}},
 {label:'Ringkasan',beats:[
  {say:'Ingat urutannya: [ikhtiar], [berdoa], [tawakal], lalu [qanaah].',uli:'baca',min:6,fx:[['pop','@3'],['pop','@4'],['pop','@5'],['pop','@7']]}],
  draw(k,t){bgKebun(t);[['IKHTIAR','usaha','#2b8a3e','@3'],['BERDOA','memohon','#1c7ed6','@4'],['TAWAKAL','berserah diri','#7048e8','@5'],['QANAAH','rela & syukur','#e8590c','@7']].forEach(([a,b,c,d],i)=>{const y=330+i*230;kartuV(540,y,760,a,b,c,k(0,d,.5),{ts:62,ss:42});if(i<3)arrow(540,y+92,540,y+138,k(0,d,.5),'#495057',8)})}},
 {label:'Tantangan',beats:[{say:'Tantangan! Berserah diri kepada Allah setelah berusaha disebut apa? Jawab di soal berikutnya.',uli:'sorak',min:6.5,fx:[['pop',0]]}],
  draw(k,t){bgKebun(t);frect(130,480,820,360,30,'#fff','#e8590c',8);txt('TANTANGAN!',540,610,90,'#e8590c',k(0,0,.5),'center',900);txt('usaha dulu, lalu … ?',540,750,52,NV,k(0,'@4',.5),'center',800)}}]};
/* ===== apungtk: Terapung atau tenggelam? (TK, pelan, kalimat pendek) ===== */
function benda(id,x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
 if(id==='daun'){g.fillStyle=LGa(-90,0,90,0,[[0,'#69db7c'],[1,'#2b8a3e']]);g.beginPath();g.moveTo(-100,0);g.quadraticCurveTo(0,-70,100,0);g.quadraticCurveTo(0,70,-100,0);g.fill();g.strokeStyle='#237032';g.lineWidth=5;g.beginPath();g.moveTo(-110,0);g.lineTo(90,0);g.stroke();for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*30,0);g.lineTo(i*30+24,-26);g.moveTo(i*30,0);g.lineTo(i*30+24,26);g.stroke()}}
 else if(id==='batu'){g.fillStyle=RGa(-25,-25,5,95,[[0,'#ced4da'],[1,'#495057']]);g.beginPath();g.moveTo(-80,20);g.quadraticCurveTo(-85,-45,-20,-55);g.quadraticCurveTo(60,-65,82,-5);g.quadraticCurveTo(90,50,20,55);g.quadraticCurveTo(-70,62,-80,20);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-30,-30,22,10,-.4,0,TAU);g.fill()}
 else if(id==='bola'){g.save();g.beginPath();g.arc(0,0,80,0,TAU);g.clip();['#ff6b6b','#fff','#4dabf7','#fff','#ffd43b','#fff'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.arc(0,0,82,i*TAU/6,(i+1)*TAU/6);g.fill()});g.fillStyle=RGa(-30,-30,5,90,[[0,'rgba(255,255,255,.5)'],[.6,'rgba(255,255,255,0)'],[1,'rgba(0,0,0,.25)']]);g.fillRect(-80,-80,160,160);g.restore();fcirc(0,0,14,'#fff','#adb5bd',3)}
 else if(id==='kunci'){g.strokeStyle='#e6a700';g.fillStyle=LGa(0,-40,0,40,[[0,'#ffe066'],[1,'#f08c00']]);g.lineWidth=6;g.beginPath();g.arc(-55,0,36,0,TAU);g.fill();g.stroke();fcirc(-55,0,14,'#a5d8ff',null);rr(g,-22,-11,110,22,6);g.fill();g.stroke();g.fillRect(55,8,12,26);g.fillRect(75,8,12,18)}
 else if(id==='kayu'){g.fillStyle=LGa(0,-40,0,40,[[0,'#c08457'],[1,'#7c4a26']]);rr(g,-150,-38,300,76,30);g.fill();g.fillStyle=RGa(150,0,2,40,[[0,'#f0c48a'],[1,'#b07a45']]);g.beginPath();g.ellipse(146,0,22,38,0,0,TAU);g.fill();g.strokeStyle='#8a5a32';g.lineWidth=3;[14,26].forEach(r=>{g.beginPath();g.ellipse(146,0,r*.55,r,0,0,TAU);g.stroke()});g.strokeStyle='rgba(90,50,20,.4)';g.lineWidth=4;[-14,10].forEach(y=>{g.beginPath();g.moveTo(-130,y);g.lineTo(110,y);g.stroke()})}
 g.restore()}
function pilihTK(pu,pd,on){const P=(x,lbl,c,ar,p,act)=>{if(p<=0)return;popAt(p,x,1275,()=>{const s=act?1+.06*Math.sin(0):1;g.fillStyle=act?c:'#fff';rr(g,-215,-62,430,124,62);g.fill();g.strokeStyle=c;g.lineWidth=8;g.stroke();
  g.fillStyle=act?'#fff':c;g.beginPath();if(ar<0){g.moveTo(-160,22);g.lineTo(-128,-26);g.lineTo(-96,22)}else{g.moveTo(-160,-22);g.lineTo(-128,26);g.lineTo(-96,-22)}g.closePath();g.fill();txt(lbl,30,18,50,act?'#fff':c,1,'center',900)})};
 P(290,'terapung','#2b8a3e',-1,pu,on==='u');P(790,'tenggelam','#e03131',1,pd,on==='d')}
function cobaBenda(id,nama,up,t,k,bi){const d=k(bi+1,0,2.4),wl=720;let y,rot=0;const top=440,flo=wl-(id==='daun'?8:id==='bola'?70:20),bot={batu:1070,kunci:1110}[id]||1080;
 if(d<=0){y=top+Math.sin(t*2)*14}else if(d<.28){y=lerp(top,wl,ease(d/.28)*ease(d/.28))}else if(up){const q=(d-.28)/.72;y=lerp(wl+40,flo,ease(Math.min(1,q*2)))+Math.sin(t*2.4)*6;rot=Math.sin(t*1.7)*.05}else{const q=(d-.28)/.72;y=lerp(wl,bot,ease(q));rot=q*.2}
 tankHQ(t,wl);benda(id,540,y,2,rot);waterFront(t,wl);if(d>.25&&d<.6){const s=(d-.25)/.35;g.save();g.globalAlpha=1-s;g.strokeStyle='#fff';g.lineWidth=8;g.beginPath();g.ellipse(540,wl,80+s*260,14+s*30,0,0,TAU);g.stroke();g.restore()}
 bunyi('PLUNG!',540,240,k(bi+1,'@0',2),'#4dabf7',90);txt(nama,540,230,90,NV,(1-k(bi+1,'@0',.3)),'center',900);
 const ask=k(bi,'@1',.5);pilihTK(ask,ask,d>.55?(up?'u':'d'):null);if(d>.55)spot(up?290:790,1275,240,k(bi+1,'@2',.4)*(1-k(bi+1,'@4',.4)))}
const ATK_O=[['daun','Daun',1],['batu','Batu',0],['bola','Bola',1],['kunci','Kunci',0]];
VIDS.apungtk={title:'Terapung atau Tenggelam?',sub:'Alam Sekitar · TK',uli:'eksperimen',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/apungtk/',unit:{c:'tk',s:'sains',t:'Terapung atau tenggelam'},scenes:[
 {label:'Baskom air',beats:[
  {say:'Halo! Ini [air] di dalam baskom.',uli:'lambai',min:4,fx:[['bubble',0]]},
  {say:'Kita masukkan [benda] satu per satu.',uli:'eksperimen',min:4},
  {say:'Benda itu [terapung] di atas, atau [tenggelam] ke bawah? Ayo tebak!',uli:'hmm',min:6.5,fx:[['pop','@3'],['pop','@5']]}],
  draw(k,t){bgLab();tankHQ(t,720);waterFront(t,720);pilihTK(k(2,'@3',.5),k(2,'@5',.5),null);bunyi('AIR',540,330,k(0,'@3',2),'#4dabf7',90,0)}},
 ...ATK_O.map(([id,nama,up])=>({label:nama,beats:[
  {say:`Ini [${nama.toLowerCase()}]. Terapung atau tenggelam? Tebak dulu!`,uli:'hmm',min:6,fx:[['pop',0],['hmm','@3']]},
  {say:`Plung! ${nama} [${up?'terapung':'tenggelam'}]${up?' di atas air.':' ke dasar.'}`,uli:up?'ide':'eksperimen',min:5.5,fx:[['drip','@0'],[up?'ding':'tick','@2']]}],
  draw(k,t){bgLab();cobaBenda(id,nama,up,t,k,0)}})),
 {label:'Kayu dan kunci',beats:[
  {say:'Wah, lihat! [Kayu] ini besar, tapi [terapung].',uli:'teropong',min:5.5,fx:[['drip','@2'],['ding','@6']]},
  {say:'[Kunci] ini kecil, tapi [tenggelam]!',uli:'ide',min:4.5,fx:[['drip','@0'],['tick','@4']]},
  {say:'Jadi, besar atau kecil, [belum tentu] tenggelam.',uli:'baca',min:5,fx:[['pop','@4']]}],
  draw(k,t){bgLab();const wl=720;tankHQ(t,wl);const a=ease(k(0,'@2',1.5)),b=ease(k(1,'@0',2));
   benda('kayu',330,a<1?lerp(440,wl-14,a):wl-14+Math.sin(t*2.4)*6,1.35,Math.sin(t*1.7)*.04);benda('kunci',790,lerp(440,b<.3?lerp(440,wl,b/.3):lerp(wl,1120,(b-.3)/.7),b>0?1:0)+(b>0?0:Math.sin(t*2)*12),1.8,b*.2);waterFront(t,wl);
   chip(330,290,'besar','#8f5b30',k(0,'@4',.5),64);chip(790,290,'kecil','#f08c00',k(1,'@3',.5),64);
   if(k(0,'@6',.1)>0)arrow(330,620,330,500,k(0,'@6',.4),'#2b8a3e',14);if(k(1,'@4',.1)>0)arrow(780,1000,780,1100,k(1,'@4',.4),'#e03131',14);qmark(560,440,120,k(2,'@4',.5),t,'#7048e8')}},
 {label:'Ingat ya',beats:[
  {say:'Yang [terapung]: daun, bola, dan kayu.',uli:'baca',min:5,fx:[['pop','@2'],['pop','@3'],['pop','@5']]},
  {say:'Yang [tenggelam]: batu dan kunci.',uli:'baca',min:4.5,fx:[['pop','@2'],['pop','@4']]}],
  draw(k,t){bgLab();frect(60,240,460,1000,40,'rgba(235,251,238,.95)','#2b8a3e',8);frect(560,240,460,1000,40,'rgba(255,245,245,.95)','#e03131',8);txt('terapung',290,340,58,'#2b8a3e',k(0,0,.5),'center',900);txt('tenggelam',790,340,58,'#e03131',k(1,0,.5),'center',900);
   [['daun','@2'],['bola','@3'],['kayu','@5']].forEach(([id,d],i)=>popAt(k(0,d,.5),290,540+i*270,()=>benda(id,0,0,id==='kayu'?.68:id==='bola'?1.2:1.05)));[['batu','@2'],['kunci','@4']].forEach(([id,d],i)=>popAt(k(1,d,.5),790,600+i*320,()=>benda(id,0,0,id==='kunci'?1.25:1.4)))}},
 {label:'Coba di rumah',beats:[{say:'Coba di rumah bersama [ayah] atau [ibu], ya! Lalu jawab soal berikutnya.',uli:'sorak',min:6,fx:[['tada',0]]}],
  draw(k,t){bgLab();tankHQ(t,720);benda('bola',400,650+Math.sin(t*2.4)*6,1.4);benda('batu',700,1100,1.4);waterFront(t,720);frect(170,250,740,200,40,'#fff','#e8590c',8);txt('Coba di rumah!',540,375,70,'#e8590c',k(0,0,.5),'center',900)}}]};
/* ===== kubus9 (3D, three.js): kok bisa kardus dibuka jadi datar? luas permukaan, volume, limas ===== */
const R3=[90,170,900,1080];
function d3(S){g.drawImage(V3D.render(S),R3[0],R3[1],R3[2],R3[3])}
function wpos(S,obj){S.scene.updateMatrixWorld(true);const v=new V3D.THREE.Vector3();obj.getWorldPosition(v);return V3D.proj(S,[v.x,v.y,v.z],R3)}
function numTag(x,y,s,p,col='#1f2a44',sz=64){popAt(p,x,y,()=>{fcirc(0,0,sz*.75,'#fff',col,6);txt(s,0,sz*.36,sz,col,1,'center',900)})}
function bgMeja3(){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#f3f0ff'],[.62,'#e5dbff'],[.63,'#d0bfff'],[1,'#b197fc']]);g.fillRect(0,0,1080,1920);g.fillStyle=RGa(540,700,60,800,[[0,'rgba(255,255,255,.6)'],[1,'rgba(255,255,255,0)']]);g.fillRect(0,0,1080,1300);g.restore()}
function k9net(n){return V3D.get('k9net'+n,()=>({N:V3D.cubeNet(1.4,V3D.COLS,n)}))}
VIDS.kubus9={title:'Kok Bisa Kardus Dibuka Jadi Datar?',sub:'Matematika · Kelas 9 · 3D',uli:'hitung',music:'ceria',theme:'vector',cap:'chunk',need3d:true,audio:'vid/kubus9/',unit:{c:'k9',s:'mtk',t:'Bangun ruang sisi datar'},scenes:[
 {label:'Kardus kubus',beats:[
  {say:'Kardus ini bentuknya [kubus].',uli:'teropong',min:4,fx:[['pop','@3']]},
  {say:'Kalau dibuka... jadi [datar]! Kok bisa?',uli:'hmm',min:5.5,fx:[['whoosh','@0',2],['hmm','@5']]},
  {say:'Berapa banyak kardus untuk membuatnya? Ayo kita [hitung]!',uli:'hitung',min:5,fx:[['pop','@7']]}],
  draw(k,t){bgMeja3();const S=k9net(1);if(!S.scene.children.includes(S.N.root))S.scene.add(S.N.root);const u=ease(k(1,0,2.6));S.N.fold(1-u);V3D.orbit(S,lerp(25+t*9,0,u),lerp(24,70,u),lerp(6.2,11.5,u));d3(S);
   txt('KUBUS',540,300,90,'#7048e8',k(0,'@3',.5)*(1-k(1,0,.3)),'center',900);bunyi('DATAR!',540,300,k(1,'@3',2),'#ffd43b',100);qmark(880,330,120,k(1,'@5',.5)*(1-k(2,0,.3)),t,'#e8590c');chip(540,1150,'hitung luas kardusnya!','#e8590c',k(2,'@7',.5),56)}},
 {label:'Enam sisi',beats:[
  {say:'Lihat: ada [enam] persegi.',uli:'hitung',min:6,fx:[['pop','@2'],['pop','@2+0.5'],['pop','@2+1'],['pop','@2+1.5'],['pop','@2+2'],['pop','@2+2.5']]},
  {say:'Semua persegi itu [sama besar].',uli:'baca',min:4},
  {say:'Dilipat lagi, jadi kubus. Kubus punya [enam sisi].',uli:'ide',min:6,fx:[['slide','@0',2],['ding','@8']]}],
  draw(k,t){bgMeja3();const S=k9net(1);if(!S.scene.children.includes(S.N.root))S.scene.add(S.N.root);const u=ease(k(2,0,2.4));S.N.fold(u);V3D.orbit(S,lerp(0,35,u),lerp(70,26,u),lerp(11.5,6.2,u));d3(S);
   if(u<.05)S.N.faces.forEach((f,i)=>{const[x,y]=wpos(S,f);numTag(x,y,String(i+1),k(0,'@2+'+(i*.5),.4),'#1f2a44',58)});
   const sb=k(1,0,.5)*(1-k(2,0,.3));if(sb>0)chip(540,1150,'sisi = persegi','#7048e8',sb,58);if(k(2,'@8',.1)>0){stampV(540,300,'6 SISI','#7048e8',k(2,'@8',.5),80)}}},
 {label:'Luas permukaan',beats:[
  {say:'Misalnya rusuknya [tiga] sentimeter.',uli:'tulis',min:4.5,fx:[['pop','@3']]},
  {say:'Satu sisi: tiga kali tiga, ada [sembilan] kotak.',uli:'hitung',min:5.5,fx:[['pop','@7']]},
  {say:'Ada enam sisi. Enam kali sembilan, [lima puluh empat] sentimeter persegi!',uli:'hitung',min:7,fx:[['pop','@4'],['tada','@7']]}],
  draw(k,t){bgMeja3();const S=k9net(3);if(!S.scene.children.includes(S.N.root))S.scene.add(S.N.root);S.N.fold(0);V3D.orbit(S,0,70,11.5);d3(S);
   chip(540,260,'rusuk s = 3 cm','#1c7ed6',k(0,'@3',.5),58);const f0=S.N.faces[0],[x0,y0]=wpos(S,f0);spot(x0,y0,150,k(1,0,.4)*(1-k(2,0,.3)));if(k(1,'@7',.1)>0)numTag(x0,y0,'9',k(1,'@7',.4),'#e03131',56);
   if(k(2,'@4',.1)>0)S.N.faces.forEach((f,i)=>{if(!i)return;const[x,y]=wpos(S,f);numTag(x,y,'9',k(2,'@4+'+(i*.15),.4),'#e03131',50)});
   const r=k(2,'@7',.5);if(r>0){frect(150,1080,780,160,36,'#fff','#e03131',8);txt('L = 6 × s² = 54 cm²',540,1185,64,'#e03131',r,'center',900)}}},
 {label:'Volume',beats:[
  {say:'Sekarang [volume]: berapa kubus kecil muat di dalamnya?',uli:'eksperimen',min:5.5,fx:[['pop','@0']]},
  {say:'Satu lapis: tiga kali tiga, [sembilan] kubus.',uli:'hitung',min:6,fx:[['tick','@0',3]]},
  {say:'Ada tiga lapis. Jadi [dua puluh tujuh] kubus! Volume sama dengan s pangkat tiga.',uli:'ide',min:8,fx:[['tick','@0',3],['tada','@6']]}],
  draw(k,t){bgMeja3();const S=V3D.get('k9vol',r=>{const T=V3D.THREE,C=V3D.cubes(3,1.5,'#74c0fc');r.scene.add(C.root);const e=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.5,1.5,1.5)),new T.LineBasicMaterial({color:0x7048e8}));r.scene.add(e);return{C}});const c=Math.min(27,9*k(1,0,3.5)+18*k(2,0,3));S.C.show(c);V3D.orbit(S,35+t*6,28,6.6);d3(S);
   txt('VOLUME',540,280,86,'#1c7ed6',k(0,0,.5),'center',900);txt(String(Math.min(27,Math.floor(c))),900,400,110,'#e8590c',k(1,0,.3),'center',900);
   const r=k(2,'@6',.5);if(r>0){frect(150,1080,780,160,36,'#fff','#1c7ed6',8);txt('V = s³ = 3 × 3 × 3 = 27',540,1185,56,'#1c7ed6',r,'center',900)}}},
 {label:'Bonus: dua kali',beats:[
  {say:'Kalau rusuknya dibuat [dua kali] lebih panjang...',uli:'hmm',min:5,fx:[['pop','@4']]},
  {say:'Volumenya jadi [delapan kali]! Dua kali dua kali dua.',uli:'ide',min:6,fx:[['whoosh','@0'],['tada','@3']]}],
  draw(k,t){bgMeja3();const S=V3D.get('k9dua',r=>{const a=V3D.cubes(1,.8,'#ffd43b');a.root.position.set(-1.5,-.4,0);const b=V3D.cubes(2,1.6,'#ff8787');b.root.position.set(.9,0,0);r.scene.add(a.root,b.root);return{a,b}});
   S.a.show(1);S.b.show(8,ease(k(1,0,1.2))*.35);V3D.orbit(S,10+Math.sin(t*.4)*8,24,9.2);d3(S);chip(300,1100,'rusuk 1','#f08c00',k(0,0,.5),52);chip(780,1100,'rusuk 2','#e03131',k(0,'@4',.5),52);
   bunyi('8 KALI!',540,280,k(1,'@3',2.5),'#ff8787',100)}},
 {label:'Limas',beats:[
  {say:'Ini [limas] persegi. Alasnya persegi, puncaknya runcing.',uli:'teropong',min:6,fx:[['pop','@1']]},
  {say:'Tiga limas yang sama... ternyata pas menyusun [satu kubus]!',uli:'eksperimen',min:6.5,fx:[['slide','@0',2],['tada','@8']]},
  {say:'Jadi volume limas = [sepertiga] kali luas alas kali tinggi.',uli:'tulis',min:6,fx:[['pop','@4']]}],
  draw(k,t){bgMeja3();const S=V3D.get('k9lim',r=>{const P=V3D.pyramids(1.7);r.scene.add(P.root);return{P}});const j=ease(k(1,0,3));S.P.ps[1].visible=S.P.ps[2].visible=k(1,0,.1)>0;S.P.apart(lerp(1,0,j));
   V3D.orbit(S,30+t*8,24,lerp(8.6,6.8,j));d3(S);txt('LIMAS',540,280,86,'#e03131',k(0,'@1',.5)*(1-k(1,0,.3)),'center',900);stampV(540,290,'1 KUBUS = 3 LIMAS','#2b8a3e',k(1,'@8',.5)*(1-k(2,0,.3)),58);
   const r=k(2,'@4',.5);if(r>0){frect(110,1080,860,160,36,'#fff','#e03131',8);txt('V = ⅓ × luas alas × tinggi',540,1185,56,'#e03131',r,'center',900)}}},
 {label:'Ringkasan',beats:[{say:'Ingat: luas permukaan kubus [enam s kuadrat], volume kubus [s pangkat tiga], volume limas [sepertiga] alas kali tinggi.',uli:'baca',min:9,fx:[['pop','@4'],['pop','@9'],['pop','@14']]}],
  draw(k,t){bgMeja3();[['Luas kubus','L = 6 × s²','#e03131','@4'],['Volume kubus','V = s³','#1c7ed6','@9'],['Volume limas','V = ⅓ × alas × t','#2b8a3e','@14']].forEach(([a,b,c,d],i)=>kartuV(540,380+i*300,820,b,a,c,k(0,d,.5),{ts:64,ss:42}))}},
 {label:'Tantangan',beats:[{say:'Tantangan! Rusuk kubus lima sentimeter. Berapa luas permukaannya? Jawab di soal berikutnya.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){bgMeja3();frect(130,480,820,360,30,'#fff','#e8590c',8);txt('TANTANGAN!',540,610,90,'#e8590c',k(0,0,.5),'center',900);txt('s = 5 cm → L = … ?',540,750,56,NV,k(0,'@4',.5),'center',800)}}]};
/* ===== lengkung9 (3D): kaleng dibuka, luas & volume tabung, kerucut, bola ===== */
function lgNet(){return V3D.get('lgnet',S=>{const N=V3D.tabungNet(.9,2.2);S.scene.add(N.root);return{N}})}
VIDS.lengkung9={title:'Kok Bisa Kaleng Dibuka Jadi Persegi Panjang?',sub:'Matematika · Kelas 9 · 3D',uli:'hitung',music:'ceria',theme:'vector',cap:'chunk',need3d:true,audio:'vid/lengkung9/',unit:{c:'k9',s:'mtk',t:'Lingkaran dan bangun ruang sisi lengkung'},scenes:[
 {label:'Kaleng tabung',beats:[
  {say:'Kaleng ini bentuknya [tabung].',uli:'teropong',min:4,fx:[['pop','@3']]},
  {say:'Kalau dibuka... alas dan tutupnya [lingkaran], selimutnya jadi [persegi panjang]!',uli:'hmm',min:7,fx:[['whoosh','@0',2.5],['pop','@6'],['pop','@9']]}],
  draw(k,t){bgMeja3();const S=lgNet(),u=easeIO(k(1,0,3));S.N.set(u);V3D.orbit(S,lerp(25+t*10,0,u),lerp(22,6,u),lerp(7.5,15,u));d3(S);
   txt('TABUNG',540,290,90,'#7048e8',k(0,'@3',.5)*(1-k(1,0,.3)),'center',900);chip(540,280,'2 lingkaran',C.b,k(1,'@6',.5),52);chip(540,1170,'1 persegi panjang',C.o,k(1,'@9',.5),52)}},
 {label:'Lebarnya keliling',beats:[
  {say:'Panjang persegi panjang itu sama dengan [keliling lingkaran]: dua pi r.',uli:'ide',min:6.5,fx:[['pop','@4'],['ding','@8']]},
  {say:'Lebarnya sama dengan [tinggi] tabung.',uli:'baca',min:4,fx:[['pop','@4']]}],
  draw(k,t){bgMeja3();const S=lgNet(),f=easeIO(k(0,'@2',2.4));S.N.set(1-f*.0);V3D.orbit(S,0,6,15);d3(S);
   const L=S.N.L,[ax,ay]=V3D.proj(S,[-L/2,-1.1,0],R3),[bx,by]=V3D.proj(S,[L/2,-1.1,0],R3),[cx,cy]=V3D.proj(S,[L/2,1.1,0],R3);
   if(k(0,'@4',.1)>0){line(ax,ay+30,bx,by+30,k(0,'@4',.6),'#e8590c',8);chip(ax+150,ay+85,'2 × π × r',C.o,k(0,'@8',.5),50)}
   if(k(1,'@4',.1)>0){line(bx+30,by,cx+30,cy,k(1,'@4',.6),'#1c7ed6',8);chip(bx+40,(by+cy)/2,'t',C.b,k(1,'@4',.5),50)}}},
 {label:'Luas permukaan',beats:[
  {say:'Luas permukaan: [dua lingkaran] ditambah [selimut].',uli:'tulis',min:5,fx:[['pop','@2'],['pop','@5']]},
  {say:'Jari-jari tujuh, tinggi sepuluh. Dua lingkaran: [tiga ratus delapan]. Selimut: [empat ratus empat puluh].',uli:'hitung',min:9,fx:[['pop','@8'],['pop','@12']]},
  {say:'Jumlahnya [tujuh ratus empat puluh delapan] sentimeter persegi!',uli:'sorak',min:5,fx:[['tada','@1']]}],
  draw(k,t){bgMeja3();const S=lgNet();S.N.set(1);V3D.orbit(S,0,6,15);d3(S);const[tx,ty]=V3D.proj(S,[0,2.0,0],R3),[sx,sy]=V3D.proj(S,[0,0,0],R3),[bx,by]=V3D.proj(S,[0,-2.0,0],R3);
   spot(tx,ty,110,k(0,'@2',.4)*(1-k(0,'@5',.3)));spot(bx,by,110,k(0,'@2',.4)*(1-k(0,'@5',.3)));
   chip(sx,sy,'selimut',C.o,k(0,'@5',.5),54);const p1=k(1,'@8',.5),p2=k(1,'@12',.5);if(p1>0){numTag(tx+150,ty,'154',p1,'#1c7ed6',46);numTag(bx+150,by,'154',p1,'#1c7ed6',46)}if(p2>0)chip(sx,sy+90,'2πrt = 440',C.o,p2,50);
   const r=k(2,'@1',.5);if(r>0){frect(110,1090,860,150,36,'#fff','#e03131',8);txt('L = 2πr² + 2πrt = 748 cm²',540,1188,54,'#e03131',r,'center',900)}}},
 {label:'Volume tabung',beats:[
  {say:'Volume tabung: tumpuk [lingkaran] setinggi tabung.',uli:'eksperimen',min:5.5,fx:[['tick','@1',3]]},
  {say:'Jadi volume sama dengan [luas alas kali tinggi]: pi r kuadrat t.',uli:'tulis',min:6,fx:[['pop','@4']]}],
  draw(k,t){bgMeja3();const S=V3D.get('lgvol',r=>{const T=V3D.THREE,G=new T.Group(),geo=new T.CylinderGeometry(.9,.9,.1,48),m=V3D.mat('#74c0fc');const L=[];for(let i=0;i<20;i++){const c=new T.Mesh(geo,m);c.position.y=-1.05+i*.11;G.add(c);L.push(c)}r.scene.add(G);const w=V3D.wadah('tabung',.92,2.2);r.scene.add(w.root);return{L}});
   const n=k(0,'@1',3.5)*20;S.L.forEach((c,i)=>{c.visible=i<n;c.position.y=-1.05+i*.11+(i===Math.floor(n)?(1-n%1)*1.2:0)});V3D.orbit(S,25+t*6,24,7.2);d3(S);
   chip(540,280,'luas alas = πr²',C.b,k(0,'@4',.5),52);const r=k(1,'@4',.5);if(r>0){frect(150,1090,780,150,36,'#fff','#1c7ed6',8);txt('V = πr² × t',540,1188,64,'#1c7ed6',r,'center',900)}}},
 {label:'Kerucut',beats:[
  {say:'Ini [kerucut] dengan alas dan tinggi yang sama.',uli:'teropong',min:4.5,fx:[['pop','@1']]},
  {say:'Tuang airnya ke tabung. Satu... dua... [tiga] kali, baru penuh!',uli:'eksperimen',min:8,fx:[['drip','@3',4.5],['tada','@7']]},
  {say:'Jadi volume kerucut = [sepertiga] volume tabung.',uli:'ide',min:5,fx:[['pop','@5']]}],
  draw(k,t){bgMeja3();const S=V3D.get('lgcone',r=>{const a=V3D.wadah('kerucut',.85,2),b=V3D.wadah('tabung',.85,2);a.root.position.set(-1.25,0,0);b.root.position.set(1.25,0,0);r.scene.add(a.root,b.root);return{a,b}});
   const pr=k(1,'@3',5)*3,i=Math.min(2,Math.floor(pr)),ph=pr>=3?1:pr-i;const cf=pr<=0?1:pr>=3?0:(ph<.6?1-ph/.6:ph<.8?0:(ph-.8)/.2);S.a.fill(pr>=3?1:cf);S.b.fill(Math.min(3,i+Math.min(1,ph/.6))/3);
   V3D.orbit(S,8,18,7.6);d3(S);const[x1,y1]=V3D.proj(S,[-1.25,1.05,0],R3),[x2,y2]=V3D.proj(S,[1.25,1.05,0],R3);
   if(pr>0&&pr<3&&ph<.6){g.save();g.setLineDash([18,12]);g.lineDashOffset=-t*120;g.beginPath();g.moveTo(x1+40,y1);g.quadraticCurveTo(540,y1-160,x2-20,y2);g.strokeStyle='#4dabf7';g.lineWidth=12;g.stroke();g.restore()}
   txt('kerucut',x1,y1-40,50,'#2b3550',k(0,'@1',.5),'center',900);txt('tabung',x2,y2-40,50,'#2b3550',k(0,'@1',.5),'center',900);{const nn=Math.min(3,i+(ph>=.6?1:0));if(nn>0)txt(nn+'×',540,300,110,'#e8590c',1,'center',900)}
   const r=k(2,'@5',.5);if(r>0){frect(150,1090,780,150,36,'#fff','#e8590c',8);txt('V = ⅓ × πr² × t',540,1188,62,'#e8590c',r,'center',900)}}},
 {label:'Bonus: bola',beats:[
  {say:'Bonus! Bola ini pas masuk ke dalam tabung.',uli:'teropong',min:5,fx:[['pop','@1']]},
  {say:'Volume bola = [dua pertiga] volume tabung itu. Hasilnya: empat per tiga pi r pangkat tiga.',uli:'ide',min:9,fx:[['pop','@4'],['tada','@10']]}],
  draw(k,t){bgMeja3();const S=V3D.get('lgbola',r=>{const T=V3D.THREE,w=V3D.wadah('tabung',1,2);r.scene.add(w.root);const b=new T.Mesh(new T.SphereGeometry(.97,48,32),new T.MeshStandardMaterial({color:0xff8787,roughness:.4}));r.scene.add(b);return{b}});
   const d=easeIO(k(0,0,1.6));S.b.position.y=lerp(2.6,0,d);S.b.rotation.y=t;V3D.orbit(S,20+t*5,22,7.4);d3(S);chip(540,280,'tinggi tabung = 2r',C.b,k(0,'@1',.5),50);
   const r=k(1,'@4',.5);if(r>0){frect(120,1060,840,190,36,'#fff','#e03131',8);txt('V bola = ⅔ × V tabung',540,1140,52,'#e03131',r,'center',900);txt('= 4/3 × π × r³',540,1215,56,'#2b3550',k(1,'@10',.5),'center',900)}}},
 {label:'Ringkasan',beats:[{say:'Ingat: volume tabung [pi r kuadrat t], kerucut [sepertiganya], bola [empat per tiga pi r pangkat tiga].',uli:'baca',min:9,fx:[['pop','@3'],['pop','@8'],['pop','@10']]}],
  draw(k,t){bgMeja3();[['V tabung','V = πr²t','#1c7ed6','@3'],['V kerucut','V = ⅓πr²t','#e8590c','@8'],['V bola','V = 4/3 πr³','#e03131','@10']].forEach(([a,b,c,d],i)=>kartuV(540,380+i*300,820,b,a,c,k(0,d,.5),{ts:64,ss:42}))}},
 {label:'Tantangan',beats:[{say:'Tantangan! Tabung jari-jari tujuh, tinggi sepuluh. Berapa volumenya? Jawab di soal berikutnya.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){bgMeja3();frect(130,480,820,360,30,'#fff','#e8590c',8);txt('TANTANGAN!',540,610,90,'#e8590c',k(0,0,.5),'center',900);txt('r = 7, t = 10 → V = … ?',540,750,54,NV,k(0,'@4',.5),'center',800)}}]};
/* ===== hakwajib9: kok bisa hak dan kewajiban harus seimbang? (PKn 9) ===== */
function timbangV(x,y,tilt,L,Rr,o={}){const a=clamp(tilt,-1,1)*.32;g.save();g.translate(x,y);g.fillStyle=LGa(-70,0,70,0,[[0,'#868e96'],[.5,'#dee2e6'],[1,'#868e96']]);g.beginPath();g.moveTo(-90,330);g.lineTo(90,330);g.lineTo(24,0);g.lineTo(-24,0);g.closePath();g.fill();frect(-150,320,300,40,14,'#495057',null);
 g.save();g.rotate(a);frect(-380,-14,760,28,14,'#495057',null);g.restore();fcirc(0,0,30,'#f59f00','#495057',5);
 [[-1,L,o.lc||'#1c7ed6',o.ll||'HAK'],[1,Rr,o.rc||'#e8590c',o.rl||'KEWAJIBAN']].forEach(([sd,items,c,lb])=>{const px=Math.cos(a)*360*sd,py=Math.sin(a)*360*sd;line(px,py,px-110,py+190,1,'#495057',4);line(px,py,px+110,py+190,1,'#495057',4);
  g.fillStyle=c;g.beginPath();g.moveTo(px-150,py+190);g.quadraticCurveTo(px,py+260,px+150,py+190);g.closePath();g.fill();txt(lb,px,py+300,46,c,1,'center',900);
  (items||[]).forEach((it,i)=>{const p=it[1];if(p<=0)return;popAt(p,px,py+140-i*82,()=>{frect(-140,-36,280,72,18,'#fff',c,5);txt(it[0],0,14,36,NV,1,'center',900)})})});g.restore()}
function iconV(kind,x,y,s,p=1){popAt(p,x,y,()=>{g.scale(s,s);if(kind==='sekolah'){frect(-110,-40,220,130,10,'#ffe8cc','#495057',5);g.fillStyle='#e8590c';g.beginPath();g.moveTo(-130,-40);g.lineTo(0,-120);g.lineTo(130,-40);g.closePath();g.fill();frect(-24,30,48,60,6,'#8f5b30',null);[-75,45].forEach(xx=>frect(xx,-10,36,30,4,'#a5d8ff','#495057',3));frect(-4,-170,8,60,2,'#495057',null);frect(4,-170,50,28,3,'#e03131',null);frect(4,-156,50,14,0,'#fff',null)}
 else if(kind==='jalan'){g.fillStyle='#495057';g.beginPath();g.moveTo(-40,-110);g.lineTo(40,-110);g.lineTo(130,100);g.lineTo(-130,100);g.closePath();g.fill();g.setLineDash([26,22]);line(0,-100,0,95,1,'#fff',8);g.setLineDash([])}
 else if(kind==='taman'){g.fillStyle='#69db7c';g.beginPath();g.ellipse(0,80,140,30,0,0,TAU);g.fill();[[-60,0,60],[50,-20,75]].forEach(([a,b,r])=>{frect(a-8,b,16,80,4,'#8f5b30',null);fcirc(a,b-10,r*.7,'#40c057',null)})}
 else if(kind==='koin'){fcirc(0,0,60,'#ffd43b','#e67700',6);txt('Rp',0,18,48,'#e67700',1,'center',900)}
 else if(kind==='rambu'){frect(-6,0,12,120,3,'#868e96',null);fcirc(0,-30,60,'#fff','#e03131',12);txt('40',0,-12,52,NV,1,'center',900)}
 else if(kind==='buku'){bookV(0,0,1.6,'#4dabf7',1)}
 else if(kind==='sapu'){g.rotate(.35);frect(-6,-120,12,170,4,'#8f5b30',null);g.fillStyle='#ffd43b';g.beginPath();g.moveTo(-40,50);g.lineTo(40,50);g.lineTo(60,120);g.lineTo(-60,120);g.closePath();g.fill()}
 else if(kind==='ibadah'){frect(-90,-20,180,120,8,'#e7f5ff','#495057',5);g.fillStyle='#4c6ef5';g.beginPath();g.arc(0,-20,70,Math.PI,0);g.fill();frect(-20,40,40,60,20,'#495057',null)}})}
VIDS.hakwajib9={title:'Kok Bisa Hak dan Kewajiban Harus Seimbang?',sub:'Pendidikan Pancasila · Kelas 9',uli:'baca',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/hakwajib9/',unit:{c:'k9',s:'pancasila',t:'Hak dan kewajiban warga negara'},scenes:[
 {label:'Siapa yang membiayai?',beats:[
  {say:'Sekolah, jalan yang mulus, taman yang bersih. Semua itu kita [nikmati].',uli:'lambai',min:6,fx:[['pop','@0'],['pop','@2'],['pop','@5'],['sparkle','@9']]},
  {say:'Tapi siapa yang [membangun] dan [menjaganya]? Kok bisa ada?',uli:'hmm',min:5.5,fx:[['hmm','@7']]}],
  draw(k,t){bgDesk();iconV('sekolah',290,600,1.8,k(0,'@0',.5));iconV('jalan',800,620,1.7,k(0,'@2',.5));iconV('taman',540,1030,2,k(0,'@5',.5));qmark(860,300,130,k(1,'@7',.5),t,'#e8590c')}},
 {label:'Hak',beats:[
  {say:'[Hak] adalah sesuatu yang [boleh kita terima].',uli:'baca',min:5,fx:[['pop','@0']]},
  {say:'Contohnya, hak mendapat [pendidikan]: UUD Pasal tiga puluh satu.',uli:'baca',min:6,fx:[['pop','@4'],['ding','@6']]},
  {say:'Dan hak [beribadah] sesuai agama: Pasal dua puluh sembilan.',uli:'baca',min:5.5,fx:[['pop','@2'],['ding','@6']]}],
  draw(k,t){bgDesk();stampV(540,290,'HAK','#1c7ed6',k(0,0,.5),88);txt('boleh kita terima',540,440,54,NV,k(0,'@4',.5),'center',900);
   iconV('buku',300,740,1.6,k(1,'@4',.5));chip(300,980,'Pasal 31',C.b,k(1,'@6',.5),56);txt('pendidikan',300,1080,46,NV,k(1,'@4',.5),'center',900);
   iconV('ibadah',780,740,1.6,k(2,'@2',.5));chip(780,980,'Pasal 29',C.b,k(2,'@6',.5),56);txt('beribadah',780,1080,46,NV,k(2,'@2',.5),'center',900)}},
 {label:'Kewajiban',beats:[
  {say:'[Kewajiban] adalah sesuatu yang [harus kita lakukan].',uli:'tulis',min:5,fx:[['pop','@0']]},
  {say:'Contohnya membayar [pajak]. Uang pajak dipakai membangun sekolah dan jalan!',uli:'hitung',min:7,fx:[['click','@3'],['whoosh','@8']]},
  {say:'Juga [mematuhi aturan], dan [belajar] sungguh-sungguh untuk membela negara.',uli:'ide',min:6,fx:[['pop','@1'],['pop','@4']]}],
  draw(k,t){bgDesk();stampV(540,290,'KEWAJIBAN','#e8590c',k(0,0,.5),76);txt('harus kita lakukan',540,440,54,NV,k(0,'@4',.5),'center',900);const c=k(2,0,.4);g.save();g.globalAlpha=1-c;
   iconV('koin',220,760,1.6,k(1,'@3',.5));chip(220,900,'pajak',C.o,k(1,'@3',.5),52);const f=k(1,'@8',.6);if(f>0){dashFlow([[300,760],[560,760]],t,'#e8590c',f,12);dashFlow([[300,760],[560,1000]],t,'#e8590c',f,12)}iconV('sekolah',760,680,1.2,f);iconV('jalan',760,1020,1.1,f);g.restore();
   if(c>0){iconV('rambu',300,780,1.7,k(2,'@1',.5));txt('patuhi aturan',300,1040,46,NV,k(2,'@1',.5),'center',900);iconV('buku',780,760,1.6,k(2,'@4',.5));txt('belajar',780,1040,46,NV,k(2,'@4',.5),'center',900)}}},
 {label:'Timbangan',beats:[
  {say:'Bayangkan [timbangan]. Di kiri hak, di kanan kewajiban.',uli:'teropong',min:5.5,fx:[['pop','@1']]},
  {say:'Kalau kita cuma [menuntut hak]... timbangannya [miring]. Tidak adil!',uli:'hmm',min:6,fx:[['pop','@3'],['pop','@4'],['erase','@6']]},
  {say:'Tambahkan [kewajiban]. Sekarang timbangannya [seimbang]!',uli:'sorak',min:5.5,fx:[['pop','@1'],['pop','@2'],['ding','@5']]}],
  draw(k,t){bgDesk();const h=[['sekolah gratis',k(1,'@3',.5)],['jalan mulus',k(1,'@4',.5)]],w=[['bayar pajak',k(2,'@1',.5)],['jaga fasilitas',k(2,'@2',.5)]];
   const tl=-(ease(k(1,'@3',1))*1)+ease(k(2,'@2',1))*1;timbangV(540,560,tl,h,w);bunyi('MIRING!',540,300,k(1,'@6',2)*(1-k(2,0,.3)),'#ff8787',90);stampV(540,300,'SEIMBANG','#2b8a3e',k(2,'@5',.5),80)}},
 {label:'Di sekolah',beats:[
  {say:'Di sekolah juga begitu. [Hakmu]: belajar di kelas yang nyaman.',uli:'baca',min:5.5,fx:[['pop','@4']]},
  {say:'[Kewajibanmu]: ikut piket dan menjaga kebersihan kelas.',uli:'tulis',min:5,fx:[['pop','@0'],['sparkle','@6']]}],
  draw(k,t){bgDesk();frect(70,260,450,860,36,'#e7f5ff','#1c7ed6',8);frect(560,260,450,860,36,'#fff4e6','#e8590c',8);txt('HAKMU',295,350,60,'#1c7ed6',k(0,'@4',.5),'center',900);txt('KEWAJIBANMU',785,350,52,'#e8590c',k(1,0,.5),'center',900);
   iconV('sekolah',295,680,1.4,k(0,'@4',.5));txt('kelas nyaman',295,960,44,NV,k(0,'@4',.5),'center',900);iconV('sapu',785,680,1.6,k(1,'@2',.5));txt('piket & bersih',785,960,44,NV,k(1,'@2',.5),'center',900)}},
 {label:'Ringkasan',beats:[{say:'Ingat: [hak] boleh diterima, [kewajiban] harus dilakukan. Keduanya harus [seimbang].',uli:'baca',min:7,fx:[['pop','@1'],['pop','@4'],['ding','@10']]}],
  draw(k,t){bgDesk();kartuV(540,400,820,'HAK','boleh kita terima','#1c7ed6',k(0,'@1',.5));kartuV(540,680,820,'KEWAJIBAN','harus kita lakukan','#e8590c',k(0,'@4',.5),{ts:62});kartuV(540,960,820,'SEIMBANG','supaya adil','#2b8a3e',k(0,'@10',.5))}},
 {label:'Tantangan',beats:[{say:'Tantangan! Membayar pajak itu termasuk hak atau [kewajiban]? Jawab di soal berikutnya.',uli:'sorak',min:6.5,fx:[['pop',0]]}],
  draw(k,t){bgDesk();frect(130,480,820,360,30,'#fff','#e8590c',8);txt('TANTANGAN!',540,610,90,'#e8590c',k(0,0,.5),'center',900);txt('bayar pajak = … ?',540,750,56,NV,k(0,'@4',.5),'center',800)}}]};
/* ===== parity9: kok bisa komputer tahu datanya rusak? (parity bit genap) ===== */
function bitRow(x0,y,bits,o={}){const w=o.w||104,gap=o.gap||14,n=bits.length,X=x0-(n*(w+gap)-gap)/2;bits.forEach((b,i)=>{const p=o.p?o.p(i):1;if(p<=0)return;const x=X+i*(w+gap)+w/2,par=o.par!=null&&i===o.par,hl=o.hl?o.hl(i):0,fl=o.flip===i;
 popAt(p,x,y,()=>{const col=fl?'#e03131':par?'#7048e8':b?'#1c7ed6':'#adb5bd';frect(-w/2,-w*.62,w,w*1.24,18,par?'#f3f0ff':'#fff',col,7);if(hl>0){g.save();g.globalAlpha=hl;frect(-w/2,-w*.62,w,w*1.24,18,'rgba(255,212,59,.55)',null);g.restore()}txt(String(b),0,w*.3,w*.82,col,1,'center',900);if(o.num&&o.num(i))numTag(0,-w*.95,o.num(i),1,'#e8590c',40)})});return X}
function petir(x,y,s,p){if(p<=0)return;g.save();g.globalAlpha*=clamp(p*2);g.translate(x,y);g.scale(s,s);g.fillStyle='#ffd43b';g.strokeStyle='#e67700';g.lineWidth=5;g.beginPath();g.moveTo(10,-90);g.lineTo(-40,10);g.lineTo(0,10);g.lineTo(-20,90);g.lineTo(45,-15);g.lineTo(5,-15);g.lineTo(30,-90);g.closePath();g.fill();g.stroke();g.restore()}
const PB=[1,0,1,1,0,0,1];
VIDS.parity9={title:'Kok Bisa Komputer Tahu Datanya Rusak?',sub:'Informatika · Kelas 9',uli:'ide',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/parity9/',unit:{c:'k9',s:'informatika',t:'Jaringan, data, dan pemrograman'},scenes:[
 {label:'Data berjalan',beats:[
  {say:'Pesan dari HP dikirim sebagai deretan [nol] dan [satu], namanya [bit].',uli:'baca',min:6,fx:[['pop','@4'],['pop','@6'],['ding','@8']]},
  {say:'Di perjalanan, ada [gangguan]. Satu bit bisa [berubah]!',uli:'hmm',min:5,fx:[['whoosh','@4'],['pop','@7']]},
  {say:'Kok bisa komputer penerima [tahu] datanya rusak?',uli:'hmm',min:4.5,fx:[['hmm','@5']]}],
  draw(k,t){bgDesk();phoneV(170,420,.9,()=>{txt('kirim',0,10,40,'#1c7ed6',1,'center',900)},1);phoneV(910,420,.9,()=>{txt('terima',0,10,38,'#2b8a3e',1,'center',900)},1);dashFlow([[260,420],[820,420]],t,'#74c0fc',k(0,'@8',.5),10);
   const fl=k(1,'@7',.1)>0?3:-1;bitRow(540,820,PB.map((b,i)=>i===fl?1-b:b),{w:112,p:i=>k(0,'@4+'+(i*.12),.4),flip:fl});petir(540-0*126+0,640,1,k(1,'@4',.5));bunyi('ZZT!',380,640,k(1,'@4',2),'#ffd43b',80);qmark(860,1080,120,k(2,'@5',.5),t,'#e8590c')}},
 {label:'Hitung angka 1',beats:[
  {say:'Triknya: sebelum dikirim, hitung angka [satu]. Satu, dua, tiga, [empat].',uli:'hitung',min:7,fx:[['pop','@5'],['pop','@6'],['pop','@7'],['pop','@8']]},
  {say:'Empat itu [genap]. Jadi tambahkan satu bit lagi: [nol].',uli:'tulis',min:5.5,fx:[['ding','@2'],['pop','@7']]},
  {say:'Bit tambahan ini namanya [parity bit]. Tugasnya menjaga jumlah angka satu selalu [genap].',uli:'ide',min:7,fx:[['tada','@4'],['pop','@12']]}],
  draw(k,t){bgDesk();const ones=[0,2,3,6],cnt=i=>{const j=ones.indexOf(i);return j>=0&&k(0,'@'+(5+j),.1)>0?String(j+1):null};const pb=k(1,'@7',.5);const bits=pb>0?[...PB,0]:PB;
   bitRow(540,700,bits,{w:pb>0?98:112,num:cnt,par:pb>0?7:null,p:i=>i===7?pb:1});stampV(540,300,'4 = GENAP','#2b8a3e',k(1,'@2',.5)*(1-k(2,0,.3)),70);stampV(540,300,'PARITY BIT','#7048e8',k(2,'@4',.5),74);
   if(pb>0){const x=540+(3.5)*112;arrow(x,1000,x,860,k(2,'@4',.5),'#7048e8',10)}chip(540,1100,'jumlah angka 1 selalu genap',C.p,k(2,'@12',.5),50)}},
 {label:'Kalau ganjil',beats:[
  {say:'Kalau angka satunya [ganjil], misalnya tiga, parity bit-nya [satu]. Jadi empat, genap lagi!',uli:'hitung',min:8,fx:[['pop','@4'],['pop','@9'],['ding','@11']]}],
  draw(k,t){bgDesk();const B=[1,1,0,0,0,1,0],pb=k(0,'@9',.5);bitRow(540,700,pb>0?[...B,1]:B,{w:pb>0?98:112,par:pb>0?7:null,p:i=>i===7?pb:1,hl:i=>B[i]===1||i===7?.6*k(0,'@4',.4):0});
   stampV(540,300,'3 = GANJIL','#e8590c',k(0,'@4',.5)*(1-k(0,'@11',.3)),70);stampV(540,300,'4 = GENAP','#2b8a3e',k(0,'@11',.5),70)}},
 {label:'Gangguan',beats:[
  {say:'Sekarang kirim delapan bit tadi. [Zzt]! Gangguan mengubah satu bit.',uli:'hmm',min:6,fx:[['whoosh','@0'],['pop','@5']]},
  {say:'Penerima menghitung angka satu: [lima]. Ganjil! Berarti ada yang [rusak].',uli:'teropong',min:7,fx:[['tick','@4',1.5],['erase','@9']]},
  {say:'Penerima pun [minta dikirim ulang]. Datanya selamat!',uli:'sorak',min:5,fx:[['whoosh','@2'],['tada','@6']]}],
  draw(k,t){bgDesk();const f=k(0,'@5',.1)>0?4:-1,B=[...PB,0].map((b,i)=>i===f?1-b:b);bitRow(540,640,B,{w:98,par:7,flip:f});petir(540+(4-3.5)*112,450,.9,k(0,'@5',.5)*(1-k(1,0,.3)));
   const c=k(1,'@4',.1)>0;if(c){const n=Math.min(5,Math.floor(k(1,'@4',1.5)*5+.999));txt('angka 1 = '+n,540,950,72,n%2?'#e03131':NV,1,'center',900)}stampV(540,300,'RUSAK!','#e03131',k(1,'@9',.5)*(1-k(2,0,.3)),84);
   if(k(2,0,.1)>0){phoneV(200,1120,.6,()=>{},1);phoneV(880,1120,.6,()=>{},1);dashFlow([[800,1120],[280,1120]],t,'#e8590c',k(2,'@2',.5),10);chip(540,1040,'kirim ulang, ya!',C.o,k(2,'@2',.5),46);stampV(540,300,'SELAMAT','#2b8a3e',k(2,'@6',.5),80)}}},
 {label:'Ringkasan',beats:[{say:'Ingat: [parity bit] adalah bit tambahan untuk [mendeteksi] kesalahan data.',uli:'baca',min:6.5,fx:[['pop','@1'],['pop','@6']]}],
  draw(k,t){bgDesk();kartuV(540,480,860,'PARITY BIT','bit tambahan','#7048e8',k(0,'@1',.5));kartuV(540,800,860,'DETEKSI','jumlah 1 harus genap','#2b8a3e',k(0,'@6',.5))}},
 {label:'Tantangan',beats:[{say:'Tantangan! Data satu nol satu nol nol nol nol. Parity bit-nya nol atau [satu]? Jawab di soal berikutnya.',uli:'sorak',min:8,fx:[['pop',0]]}],
  draw(k,t){bgDesk();txt('TANTANGAN!',540,420,90,'#e8590c',k(0,0,.5),'center',900);bitRow(540,700,[1,0,1,0,0,0,0,'?'],{w:98,par:7,p:i=>k(0,'@2+'+(i*.15),.4)})}}]};
/* ===== listrik9: seri vs paralel, hukum Ohm (analogi air) ===== */
function plen(P){let L=0;for(let i=1;i<P.length;i++)L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return L}
function pat(P,d){for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(d<=l){const u=d/l;return[lerp(P[i-1][0],P[i][0],u),lerp(P[i-1][1],P[i][1],u)]}d-=l}return P[P.length-1]}
function wire(P,col='#343a40',w=12){g.save();g.strokeStyle=col;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.restore()}
function elek(P,t,on,p=1,sp=160){if(p<=0)return;const L=plen(P),n=Math.floor(L/70),off=on?(t*sp)%70:0;g.save();g.globalAlpha*=p;for(let i=0;i<n;i++){const[x,y]=pat(P,(i*70+off)%L);fcirc(x,y,10,'#ffd43b','#e67700',3)}g.restore()}
function lampuV(x,y,on,rusak=0,p=1){popAt(p,x,y,()=>{if(on){g.fillStyle=RGa(0,-10,10,190,[[0,'rgba(255,236,153,.95)'],[.4,'rgba(255,212,59,.35)'],[1,'rgba(255,212,59,0)']]);g.beginPath();g.arc(0,-10,190,0,TAU);g.fill()}
 frect(-30,38,60,44,8,'#868e96','#495057',4);fcirc(0,-10,58,on?'#fff3bf':'#e9ecef','#495057',5);g.strokeStyle=on?'#f08c00':'#868e96';g.lineWidth=5;g.beginPath();g.moveTo(-16,38);g.lineTo(-12,-10);g.lineTo(-4,-22);g.lineTo(4,-10);g.lineTo(12,-22);g.lineTo(16,38);g.stroke();
 if(rusak){g.strokeStyle='#e03131';g.lineWidth=8;g.beginPath();g.moveTo(-40,-50);g.lineTo(40,30);g.moveTo(40,-50);g.lineTo(-40,30);g.stroke()}})}
function bateraiV(x,y,p=1,lbl){popAt(p,x,y,()=>{frect(-46,-90,92,180,16,'#2b8a3e','#1f2a44',5);frect(-20,-108,40,20,6,'#868e96',null);frect(-46,-90,92,60,16,'#ffd43b',null);txt('+',0,-48,46,'#1f2a44',1,'center',900);txt('−',0,70,46,'#fff',1,'center',900);if(lbl)txt(lbl,0,20,34,'#fff',1,'center',900)})}
const LS={A:[[240,1000],[240,500],[840,500],[840,1000],[240,1000]]};
VIDS.listrik9={title:'Kok Bisa Satu Lampu Mati, yang Lain Tetap Nyala?',sub:'IPA · Kelas 9',uli:'eksperimen',music:'sains',theme:'vector',cap:'chunk',audio:'vid/listrik9/',unit:{c:'k9',s:'ipa',t:'Listrik, magnet, energi alternatif'},scenes:[
 {label:'Dua kejadian',beats:[
  {say:'Lampu hias ini: satu lampu [putus], semuanya ikut [mati]!',uli:'hmm',min:5.5,fx:[['pop','@4'],['erase','@6']]},
  {say:'Tapi di rumah: satu lampu putus, lampu lain tetap [nyala]. Kok bisa beda?',uli:'hmm',min:6,fx:[['pop','@8'],['hmm','@10']]}],
  draw(k,t){bgDesk();const off=k(0,'@4',.1)>0;wire([[120,440],[960,440]],'#2b8a3e',8);[0,1,2,3,4].forEach(i=>lampuV(200+i*170,500,!off,off&&i===2,1));bunyi('MATI SEMUA!',540,300,k(0,'@6',2),'#ff8787',72);
   const h=k(1,0,.5);if(h>0){g.save();g.globalAlpha=h;frect(150,780,780,420,30,'#fff4e6','#e8590c',6);const br=k(1,'@4',.1)>0;[0,1,2].forEach(i=>lampuV(300+i*240,960,!(br&&i===1),br&&i===1,1));txt('di rumah',540,1170,44,'#e8590c',1,'center',900);g.restore()}qmark(900,320,110,k(1,'@10',.5),t,'#e8590c')}},
 {label:'Jalan tertutup',beats:[
  {say:'Listrik mengalir kalau jalannya [tertutup]: dari baterai, lewat lampu, kembali ke baterai.',uli:'eksperimen',min:7.5,fx:[['ding','@4']]},
  {say:'Kalau kabelnya [putus], aliran berhenti. Lampu [padam].',uli:'ide',min:5,fx:[['erase','@3'],['pop','@7']]}],
  draw(k,t){bgDesk();const cut=k(1,'@3',.1)>0;const P=LS.A;if(cut){wire([[840,700],[840,1000],[240,1000],[240,500],[840,500],[840,620]])}else wire(P);elek(P,t,!cut,k(0,'@4',.5));bateraiV(240,750,1);lampuV(540,500,!cut,0,1);
   if(cut){bunyi('PUTUS!',940,660,k(1,'@3',2),'#ff8787',60,0)}chip(540,1150,'jalan tertutup = mengalir',C.g,k(0,'@4',.5)*(1-k(1,0,.3)),50);chip(540,1150,'putus = berhenti',C.p,k(1,'@7',.5),52)}},
 {label:'Rangkaian seri',beats:[
  {say:'Rangkaian [seri]: semua lampu berada di [satu jalan].',uli:'baca',min:5.5,fx:[['pop','@0'],['ding','@6']]},
  {say:'Satu lampu putus, jalannya [terputus]. Semua lampu [padam]!',uli:'hmm',min:5.5,fx:[['erase','@2'],['pop','@7']]}],
  draw(k,t){bgDesk();stampV(540,290,'SERI','#1c7ed6',k(0,0,.5),84);const br=k(1,'@2',.1)>0;wire(LS.A);elek(LS.A,t,!br,1);bateraiV(240,750,1);lampuV(420,500,!br,0,1);lampuV(660,500,!br,br,1);chip(540,1150,'1 jalan',C.b,k(0,'@6',.5)*(1-k(1,0,.3)),54);chip(540,1150,'semua padam',C.p,k(1,'@7',.5),54)}},
 {label:'Rangkaian paralel',beats:[
  {say:'Rangkaian [paralel]: jalannya [bercabang]. Tiap lampu punya jalan sendiri.',uli:'baca',min:6.5,fx:[['pop','@0'],['ding','@3']]},
  {say:'Satu lampu putus? Listrik tetap lewat cabang lain. Lampu lain [tetap nyala]!',uli:'sorak',min:7,fx:[['erase','@2'],['tada','@11']]},
  {say:'Itulah sebabnya lampu di rumah dipasang secara [paralel].',uli:'ide',min:4.5,fx:[['ding','@7']]}],
  draw(k,t){bgDesk();stampV(540,290,'PARALEL','#2b8a3e',k(0,0,.5),84);const br=k(1,'@2',.1)>0;const P1=[[240,1000],[240,500],[540,500],[540,1000],[240,1000]],P2=[[240,1000],[240,500],[840,500],[840,1000],[240,1000]];
   wire(P2);wire([[540,500],[540,1000]]);elek(P1,t,!br,1);elek([[240,1000],[240,500],[840,500],[840,1000],[540,1000]],t,true,k(0,'@3',.5),190);bateraiV(240,750,1);lampuV(540,750,!br,br,1);lampuV(840,750,true,0,1);
   chip(540,1150,'bercabang',C.g,k(0,'@3',.5)*(1-k(1,0,.3)),54);chip(540,1150,'yang lain tetap nyala',C.g,k(1,'@11',.5)*(1-k(2,0,.3)),50);chip(540,1150,'rumah = paralel',C.o,k(2,'@7',.5),54)}},
 {label:'Bonus: hukum Ohm',beats:[
  {say:'Bonus! Bayangkan listrik seperti [air] dalam pipa.',uli:'ide',min:4.5,fx:[['bubble','@5']]},
  {say:'Pompa adalah [tegangan], V. Aliran air adalah [arus], I. Pipa sempit adalah [hambatan], R.',uli:'baca',min:8,fx:[['pop','@3'],['pop','@8'],['pop','@13']]},
  {say:'Hubungannya: V sama dengan [I kali R]. Hukum Ohm!',uli:'tulis',min:5,fx:[['tada','@4']]}],
  draw(k,t){bgDesk();const P=[[200,980],[200,520],[880,520],[880,980],[200,980]];wire([[460,520],[200,520],[200,980],[880,980],[880,520],[620,520]],'#1864ab',58);wire([[460,520],[200,520],[200,980],[880,980],[880,520],[620,520]],'#74c0fc',44);frect(440,480,40,80,8,'#1864ab',null);frect(600,480,40,80,8,'#1864ab',null);wire([[470,520],[610,520]],'#1864ab',26);wire([[470,520],[610,520]],'#a5d8ff',14);elek(P,t,true,k(0,'@5',.5),120);
   popAt(k(1,'@3',.5),200,750,()=>{fcirc(0,0,80,'#ff922b','#1f2a44',6);g.save();g.rotate(t*3);[0,1,2].forEach(i=>{g.rotate(TAU/3);frect(-8,-70,16,60,6,'#fff',null)});g.restore()});chip(200,610,'V tegangan',C.o,k(1,'@3',.5),42);chip(540,860,'I arus',C.b,k(1,'@8',.5),46);chip(540,430,'R hambatan',C.p,k(1,'@13',.5),46);
   const r=k(2,'@4',.5);if(r>0){frect(240,1080,600,150,36,'#fff','#e8590c',8);txt('V = I × R',540,1180,80,'#e8590c',r,'center',900)}}},
 {label:'Ringkasan',beats:[{say:'Ingat: [seri] satu jalan, satu putus semua padam. [Paralel] bercabang, yang lain tetap nyala.',uli:'baca',min:8,fx:[['pop','@1'],['pop','@8']]}],
  draw(k,t){bgDesk();kartuV(540,440,860,'SERI','1 jalan → semua padam','#1c7ed6',k(0,'@1',.5));kartuV(540,760,860,'PARALEL','bercabang → tetap nyala','#2b8a3e',k(0,'@8',.5));kartuV(540,1060,860,'V = I × R','hukum Ohm','#e8590c',k(0,'@8+1',.5))}},
 {label:'Tantangan',beats:[{say:'Tantangan! Tegangan dua belas volt, hambatan empat ohm. Berapa arusnya? Jawab di soal berikutnya.',uli:'sorak',min:7,fx:[['pop',0]]}],
  draw(k,t){bgDesk();frect(130,480,820,360,30,'#fff','#e8590c',8);txt('TANTANGAN!',540,610,90,'#e8590c',k(0,0,.5),'center',900);txt('V = 12 V, R = 4 Ω → I = … ?',540,750,52,NV,k(0,'@4',.5),'center',800)}}]};
/* ===== angkatk: Mengenal angka 1–10 (TK, pelan) ===== */
function bgPagi(){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#fff9db'],[.6,'#ffe8cc'],[1,'#ffd8a8']]);g.fillRect(0,0,1080,1920);g.globalAlpha=.25;[[140,240,90],[900,320,120],[200,1250,110],[880,1180,80]].forEach(([x,y,r])=>fcirc(x,y,r,'#fff',null));g.restore()}
function apelV(x,y,s,p=1){popAt(p,x,y,()=>{g.scale(s,s);g.fillStyle=RGa(-18,-18,4,60,[[0,'#ff8787'],[1,'#c92a2a']]);g.beginPath();g.arc(-16,4,40,0,TAU);g.arc(16,4,40,0,TAU);g.fill();frect(-4,-52,8,24,4,'#8f5b30',null);g.fillStyle='#40c057';g.beginPath();g.ellipse(18,-44,18,9,-.5,0,TAU);g.fill();fcirc(-24,-12,9,'rgba(255,255,255,.55)',null)})}
function balonV(x,y,s,col,t,p=1){popAt(p,x,y+Math.sin(t*2+x)*6,()=>{g.scale(s,s);g.strokeStyle='#868e96';g.lineWidth=3;g.beginPath();g.moveTo(0,52);g.quadraticCurveTo(12,90,0,130);g.stroke();g.fillStyle=RGa(-14,-20,4,60,[[0,'#fff'],[.25,col],[1,col]]);g.beginPath();g.ellipse(0,0,40,52,0,0,TAU);g.fill();g.fillStyle=col;g.beginPath();g.moveTo(-8,56);g.lineTo(8,56);g.lineTo(0,46);g.fill()})}
function bintangV(x,y,s,p=1){popAt(p,x,y,()=>{g.scale(s,s);star5(50,'#fab005');g.save();g.scale(.6,.6);star5(50,'#ffe066');g.restore()})}
const ANG=['nol','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh'],BCOL=['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#4dabf7','#9775fa','#f783ac','#38d9a9','#ff922b','#748ffc'];
function angkaBig(n,p,x=540,y=380){popAt(p,x,y,()=>{txt(String(n),0,70,230,BCOL[(n-1)%10],1,'center',900);txt(ANG[n],0,150,62,NV,1,'center',900)})}
VIDS.angkatk={title:'Ayo Berhitung 1 sampai 10',sub:'Berhitung · TK',uli:'hitung',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/angkatk/',unit:{c:'tk',s:'hitung',t:'Mengenal angka 1–10'},scenes:[
 {label:'Halo',beats:[{say:'Halo! Ayo kita [berhitung] bersama!',uli:'lambai',min:4,fx:[['tada','@3']]}],
  draw(k,t){bgPagi();[1,2,3].forEach(i=>balonV(300+i*120-120,700,1.4,BCOL[i],t,k(0,'@'+(i-1),.5)));txt('1 2 3',540,1050,140,'#e8590c',k(0,'@3',.5),'center',900)}},
 {label:'Satu sampai lima',beats:[1,2,3,4,5].map(n=>({say:`${n>1?ANG.slice(1,n).join(', ')+', ':''}[${ANG[n]}]. Ada ${ANG[n]} apel.`,uli:'hitung',min:3+n*.75,fx:Array.from({length:n},(_,i)=>['pop','@'+i]).concat([['ding','@'+(n-1)]])})),
  draw(k,t){bgPagi();let b=0;for(let i=4;i>=0;i--)if(k(i,0,.01)>0){b=i;break}const n=b+1;angkaBig(n,k(b,'@'+(n-1),.4));for(let i=0;i<n;i++){const row=n>3&&i>=3?1:0,inRow=row?n-3:Math.min(n,3),c=row?i-3:i,x=540+(c-(inRow-1)/2)*270,y=row?1110:840;apelV(x,y,2,k(b,'@'+i,.35))}}},
 {label:'Enam sampai sepuluh',beats:[6,7,8,9,10].map(n=>({say:`Tambah satu: [${ANG[n]}]!`,uli:'hitung',min:3.4,fx:[['pop','@2'],['ding','@2']]})),
  draw(k,t){bgPagi();let b=0;for(let i=4;i>=0;i--)if(k(i,0,.01)>0){b=i;break}const n=b+6;angkaBig(n,k(b,'@2',.4));frect(110,760,860,420,36,'rgba(255,255,255,.7)','#e8590c',6);
   for(let i=0;i<n;i++){const r=Math.floor(i/5),c=i%5,x=210+c*165,y=870+r*200;const p=i<n-1?1:k(b,'@2',.4);balonV(x,y,1,BCOL[i],t,p)}}},
 {label:'Ayo tebak',beats:[
  {say:'Sekarang kamu! Ada [berapa] bintang? Hitung, ya.',uli:'hmm',min:6,fx:[['hmm','@5']]},
  {say:'Satu, dua, tiga, empat. Ada [empat] bintang! Hebat!',uli:'sorak',min:6,fx:[['pop','@0'],['pop','@1'],['pop','@2'],['pop','@3'],['tada','@5']]}],
  draw(k,t){bgPagi();[[300,720],[760,680],[420,980],[700,1000]].forEach(([x,y],i)=>{bintangV(x,y,1.6,1);const c=k(1,'@'+i,.3);if(c>0)numTag(x,y-110,String(i+1),c,'#e8590c',52)});qmark(540,380,130,k(0,'@3',.5)*(1-k(1,0,.3)),t,'#e8590c');angkaBig(4,k(1,'@5',.5))}},
 {label:'Coba di rumah',beats:[{say:'Coba hitung sendok di dapur bersama [ayah] atau [ibu], ya! Lalu jawab soal berikutnya.',uli:'sorak',min:6.5,fx:[['tada',0]]}],
  draw(k,t){bgPagi();frect(170,420,740,220,40,'#fff','#e8590c',8);txt('Ayo berhitung!',540,560,74,'#e8590c',k(0,0,.5),'center',900);[1,2,3].forEach(i=>apelV(300+i*120,900,1.3,k(0,'@'+i,.5)))}}]};
/* ===== pewarisan9: kok bisa warna putih hilang lalu muncul lagi? (monohibrid) ===== */
function bungaV(x,y,s,col,t=0,p=1){popAt(p,x,y,()=>{g.scale(s,s);g.strokeStyle='#2f9e44';g.lineWidth=10;g.beginPath();g.moveTo(0,20);g.quadraticCurveTo(8,90,0,160);g.stroke();g.fillStyle='#51cf66';g.beginPath();g.ellipse(26,100,30,12,-.5,0,TAU);g.fill();
 for(let i=0;i<6;i++){g.save();g.rotate(i*TAU/6+Math.sin(t*1.3)*.04);g.fillStyle=col==='w'?LGa(0,-70,0,0,[[0,'#ffffff'],[1,'#e9ecef']]):LGa(0,-70,0,0,[[0,'#ff6b6b'],[1,'#c92a2a']]);g.beginPath();g.ellipse(0,-38,24,40,0,0,TAU);g.fill();g.strokeStyle=col==='w'?'#ced4da':'#a61e1e';g.lineWidth=3;g.stroke();g.restore()}fcirc(0,0,22,'#fcc419','#e67700',4)})}
function genV(x,y,a,b,p=1,s=1){popAt(p,x,y,()=>{g.scale(s,s);[a,b].forEach((c,i)=>{const X=(i?1:-1)*44;frect(X-38,-48,76,96,14,c==='M'?'#ffe3e3':'#f8f9fa',c==='M'?'#e03131':'#868e96',6);txt(c,X,24,64,c==='M'?'#e03131':'#495057',1,'center',900)})})}
const fen=gt=>gt.includes('M')?'r':'w';
VIDS.pewarisan9={title:'Kok Bisa Warna Putih Hilang, Lalu Muncul Lagi?',sub:'IPA · Kelas 9',uli:'eksperimen',music:'sains',theme:'vector',cap:'chunk',audio:'vid/pewarisan9/',unit:{c:'k9',s:'ipa',t:'Pewarisan sifat dan bioteknologi'},scenes:[
 {label:'Teka-teki bunga',beats:[
  {say:'Bunga [merah] disilangkan dengan bunga [putih].',uli:'eksperimen',min:5,fx:[['pop','@1'],['pop','@5']]},
  {say:'Anak-anaknya... [merah semua]! Putihnya ke mana?',uli:'hmm',min:5.5,fx:[['pop','@1'],['hmm','@4']]},
  {say:'Anehnya, di generasi berikutnya, putih [muncul lagi]! Kok bisa?',uli:'hmm',min:6,fx:[['tada','@6'],['hmm','@9']]}],
  draw(k,t){bgKebun(t);const a=1-k(2,0,.4);g.save();g.globalAlpha=a;bungaV(300,420,1,'r',t,k(0,'@1',.5));txt('×',540,440,90,NV,k(0,'@4',.4),'center',900);bungaV(780,420,1,'w',t,k(0,'@5',.5));
   [0,1,2,3].forEach(i=>bungaV(180+i*240,900,.8,'r',t,k(1,'@1+'+(i*.2),.5)));qmark(540,1180,90,k(1,'@4',.5),t,'#e8590c');g.restore();
   if(a<1){['r','r','r','w'].forEach((c,i)=>bungaV(180+i*240,760,.9,c,t,k(2,'@3+'+(i*.25),.5)));spot(900,760,170,k(2,'@6',.4));chip(540,1150,'putih muncul lagi!',C.p,k(2,'@6',.5),52)}}},
 {label:'Gen',beats:[
  {say:'Sifat seperti warna dibawa oleh [gen].',uli:'baca',min:4.5,fx:[['pop','@5']]},
  {say:'Setiap tanaman punya [dua] gen warna: satu dari [ayah], satu dari [ibu].',uli:'baca',min:7,fx:[['pop','@3'],['pop','@9'],['pop','@12']]}],
  draw(k,t){bgKebun(t);stampV(540,290,'GEN','#7048e8',k(0,'@5',.5),86);bungaV(300,620,1,'r',t,1);genV(300,960,'M','M',k(1,'@3',.5));bungaV(780,620,1,'w',t,1);genV(780,960,'m','m',k(1,'@3',.5));
   chip(300,1120,'MM',C.o,k(1,'@9',.5),48);chip(780,1120,'mm',C.b,k(1,'@12',.5),48)}},
 {label:'Dominan',beats:[
  {say:'Gen M besar (merah) itu [dominan]: kuat, menutupi yang lain.',uli:'ide',min:6,fx:[['pop','@6']]},
  {say:'Gen m kecil (putih) itu [resesif]: tersembunyi kalau ada M.',uli:'baca',min:6,fx:[['pop','@6']]},
  {say:'Jadi M m tetap [merah]! Putihnya hanya [bersembunyi].',uli:'ide',min:5.5,fx:[['pop','@3'],['sparkle','@6']]}],
  draw(k,t){bgKebun(t);genV(300,420,'M','M',1,1.3);chip(300,580,'dominan',C.o,k(0,'@6',.5),54);genV(780,420,'m','m',1,1.3);chip(780,580,'resesif',C.b,k(1,'@6',.5),54);
   const c=k(2,0,.5);genV(540,800,'M','m',c,1.6);bungaV(540,1010,.9,'r',t,k(2,'@3',.5));if(k(2,'@6',.1)>0){g.save();g.globalAlpha=.5+.3*Math.sin(t*4);txt('m sembunyi',840,820,44,'#868e96',1,'center',900);g.restore()}}},
 {label:'Generasi pertama',beats:[
  {say:'Induk M M dan m m. Masing-masing memberi [satu] gen.',uli:'eksperimen',min:6,fx:[['pop','@7']]},
  {say:'Semua anak dapat M dan m. Jadi [semuanya merah]!',uli:'sorak',min:5.5,fx:[['ding','@7']]}],
  draw(k,t){bgKebun(t);genV(300,330,'M','M',1,.8);genV(780,330,'m','m',1,.8);txt('×',540,350,70,NV,1,'center',900);const f=easeIO(k(0,'@7',1.5));
   [0,1,2,3].forEach(i=>{const x=180+i*240;genV(x,760,'M','m',k(0,'@7+'+(.8+i*.15),.4),.7);bungaV(x,1000,.6,'r',t,k(1,'@7',.5))});arrow(540,420,540,620,f,'#495057',12);chip(540,520,'M + m',C.o,f,46);chip(540,1200,'F1: 100% merah',C.o,k(1,'@7',.5),50)}},
 {label:'Generasi kedua',beats:[
  {say:'Sekarang M m disilangkan dengan M m. Kita pakai [kotak].',uli:'tulis',min:6,fx:[['pop','@9']]},
  {say:'Isi kotaknya: M M, M m, M m, dan... [m m]!',uli:'hitung',min:6.5,fx:[['pop','@2'],['pop','@4'],['pop','@6'],['tada','@9']]},
  {say:'Tiga merah, satu putih. Perbandingan [tiga banding satu]!',uli:'sorak',min:5.5,fx:[['ding','@6']]}],
  draw(k,t){bgKebun(t);const X=260,Y=420,C2=280;genV(540,290,'M','m',1,.7);txt('×',840,290,60,NV,1,'center',900);
   ['M','m'].forEach((a,i)=>{txt(a,X+C2/2+i*C2,Y-20,72,a==='M'?'#e03131':'#495057',k(0,'@9',.5),'center',900);txt(a,X-60,Y+C2/2+i*C2+24,72,a==='M'?'#e03131':'#495057',k(0,'@9',.5),'center',900)});
   const cells=[['M','M'],['M','m'],['M','m'],['m','m']],dl=['@2','@4','@6','@9'];cells.forEach(([a,b],i)=>{const cx=X+(i%2)*C2,cy=Y+Math.floor(i/2)*C2;frect(cx,cy,C2,C2,0,'rgba(255,255,255,.85)','#495057',4);const p=k(1,dl[i],.4);genV(cx+C2/2,cy+75,a,b,p,.66);bungaV(cx+C2/2,cy+165,.45,fen(a+b),t,p)});
   frect(X,Y,C2*2,C2*2,0,null,'#1f2a44',6);const r=k(2,'@6',.5);if(r>0){frect(170,1030,740,160,36,'#fff','#e8590c',8);txt('merah : putih = 3 : 1',540,1130,60,'#e8590c',r,'center',900)}}},
 {label:'Ringkasan',beats:[{say:'Ingat: gen [dominan] menutupi gen [resesif]. Silang monohibrid generasi kedua: [tiga banding satu].',uli:'baca',min:8,fx:[['pop','@2'],['pop','@5'],['pop','@11']]}],
  draw(k,t){bgKebun(t);kartuV(540,400,860,'DOMINAN','M, menutupi','#e03131',k(0,'@2',.5));kartuV(540,680,860,'RESESIF','m, tersembunyi','#868e96',k(0,'@5',.5));kartuV(540,960,860,'F2 = 3 : 1','monohibrid','#e8590c',k(0,'@11',.5))}},
 {label:'Tantangan',beats:[{say:'Tantangan! Persilangan dengan satu sifat beda disebut [apa]? Jawab di soal berikutnya.',uli:'sorak',min:6.5,fx:[['pop',0]]}],
  draw(k,t){bgKebun(t);frect(130,480,820,360,30,'#fff','#e8590c',8);txt('TANTANGAN!',540,610,90,'#e8590c',k(0,0,.5),'center',900);txt('satu sifat beda = … ?',540,750,56,NV,k(0,'@4',.5),'center',800)}}]};
/* ===== huruftk: huruf awal A sampai E (TK) ===== */
function cabaiV(x,y,s,p=1){popAt(p,x,y,()=>{g.scale(s,s);g.rotate(.4);g.fillStyle=LGa(-14,0,14,0,[[0,'#ff6b6b'],[1,'#c92a2a']]);g.beginPath();g.moveTo(-16,-40);g.quadraticCurveTo(-20,40,6,90);g.quadraticCurveTo(20,40,16,-40);g.closePath();g.fill();frect(-12,-56,24,20,6,'#2f9e44',null);frect(-3,-76,6,24,3,'#2f9e44',null);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-9,-30,5,50)})}
function emberV(x,y,s,p=1){popAt(p,x,y,()=>{g.scale(s,s);g.strokeStyle='#495057';g.lineWidth=7;g.beginPath();g.arc(0,-40,70,Math.PI,0);g.stroke();g.fillStyle=LGa(-70,0,70,0,[[0,'#1c7ed6'],[.4,'#74c0fc'],[1,'#1864ab']]);g.beginPath();g.moveTo(-80,-40);g.lineTo(80,-40);g.lineTo(60,80);g.lineTo(-60,80);g.closePath();g.fill();g.fillStyle='#a5d8ff';g.beginPath();g.ellipse(0,-40,80,16,0,0,TAU);g.fill()})}
const HURUF=[['A','apel','#e03131',(x,y,p)=>apelV(x,y,2.6,p)],['B','bola','#1c7ed6',(x,y,p)=>popAt(p,x,y,()=>benda('bola',0,0,1.6))],['C','cabai','#e8590c',(x,y,p)=>cabaiV(x,y,2.2,p)],['D','daun','#2b8a3e',(x,y,p)=>popAt(p,x,y,()=>benda('daun',0,0,1.8,-.3))],['E','ember','#7048e8',(x,y,p)=>emberV(x,y,1.8,p)]];
function kataV(w,col,p,x=540,y=1150){if(p<=0)return;g.save();g.globalAlpha*=clamp(p*2);g.font=`900 110px ${FONT}`;const W=g.measureText(w).width,w1=g.measureText(w[0]).width;g.textAlign='left';g.fillStyle=col;g.fillText(w[0],x-W/2,y);g.fillStyle=NV;g.fillText(w.slice(1),x-W/2+w1,y);g.restore()}
VIDS.huruftk={title:'Huruf Awal A sampai E',sub:'Huruf · TK',uli:'baca',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/huruftk/',unit:{c:'tk',s:'huruf',t:'Huruf awal'},scenes:[
 {label:'Halo',beats:[{say:'Halo! Setiap benda punya [huruf awal]. Ayo kita cari!',uli:'lambai',min:5,fx:[['tada','@4']]}],
  draw(k,t){bgPagi();['A','B','C','D','E'].forEach((h,i)=>popAt(k(0,'@'+i,.5),160+i*190,700,()=>{frect(-80,-90,160,180,30,'#fff',HURUF[i][2],8);txt(h,0,45,120,HURUF[i][2],1,'center',900)}))}},
 ...HURUF.map(([h,w,c,dr])=>({label:'Huruf '+h,beats:[
  {say:`Ini apa? Ini [${w}]!`,uli:'hmm',min:4,fx:[['pop','@3']]},
  {say:`${w[0].toUpperCase()+w.slice(1)} dimulai dengan huruf [${h}]. ${h}... ${w}!`,uli:'baca',min:5.5,fx:[['ding','@4']]}],
  draw(k,t){bgPagi();dr(540,720,k(0,'@0',.5));kataV(w,c,k(0,'@3',.5));popAt(k(1,'@4',.5),540,330,()=>{frect(-110,-120,220,240,40,'#fff',c,10);txt(h,0,60,170,c,1,'center',900)})}})),
 {label:'Ayo tebak',beats:[
  {say:'Sekarang tebak! Ember dimulai dengan huruf apa?',uli:'hmm',min:5.5,fx:[['hmm','@6']]},
  {say:'Huruf [E]! E... ember. Hebat!',uli:'sorak',min:4.5,fx:[['tada','@1']]}],
  draw(k,t){bgPagi();emberV(540,640,1.6,1);[['A',290],['E',540],['C',790]].forEach(([h,x])=>{const ok=h==='E'&&k(1,'@1',.1)>0;popAt(k(0,'@6',.5),x,1080,()=>{frect(-100,-100,200,200,36,ok?'#7048e8':'#fff','#7048e8',8);txt(h,0,52,140,ok?'#fff':'#7048e8',1,'center',900)})})}},
 {label:'Coba di rumah',beats:[{say:'Coba cari benda di rumah, lalu sebutkan huruf awalnya bersama [ayah] atau [ibu]!',uli:'sorak',min:6,fx:[['tada',0]]}],
  draw(k,t){bgPagi();frect(170,420,740,220,40,'#fff','#e8590c',8);txt('Huruf apa ya?',540,560,74,'#e8590c',k(0,0,.5),'center',900);apelV(380,900,1.6,k(0,'@3',.5));emberV(700,920,1.2,k(0,'@5',.5))}}]};
/* ===== bentuktk: mengenal bentuk (TK) — bentuk berubah mulus (morph) ===== */
const BT_N=180,BT={},BT_POLY={segitiga:[[0,-1.12],[.97,.56],[-.97,.56]],persegi:[[-.82,-.82],[.82,-.82],[.82,.82],[-.82,.82]],ketupat:[[0,-1.12],[.86,0],[0,1.12],[-.86,0]],
 bintang:Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?.47:1.1;return[Math.cos(a)*r,Math.sin(a)*r]}),
 hati:Array.from({length:80},(_,i)=>{const u=i*TAU/80;return[Math.pow(Math.sin(u),3)*1.02,-(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u))/15.5]})};
function btR(n){if(BT[n])return BT[n];if(n==='lingkaran')return BT[n]=Array(BT_N).fill(1);const P=BT_POLY[n];
 return BT[n]=Array.from({length:BT_N},(_,i)=>{const a=-Math.PI/2+i*TAU/BT_N,dx=Math.cos(a),dy=Math.sin(a);let best=0;for(let j=0;j<P.length;j++){const A=P[j],B=P[(j+1)%P.length],ex=B[0]-A[0],ey=B[1]-A[1],d=dx*ey-dy*ex;if(Math.abs(d)<1e-9)continue;const s=(A[0]*ey-A[1]*ex)/d,u=(A[0]*dy-A[1]*dx)/d;if(s>best&&u>=-1e-6&&u<=1+1e-6)best=s}return best})}
const btMix=(c1,c2,p)=>{const h=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),a=h(c1),b=h(c2);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],p)).toString(16).padStart(2,'0')).join('')};
const BT_C={lingkaran:'#339af0',segitiga:'#f03e3e',persegi:'#f59f00',bintang:'#fab005',hati:'#e64980',ketupat:'#7048e8'};
function btPath(a,b,m,R,dy=0){const A=btR(a),B=btR(b);g.beginPath();for(let i=0;i<BT_N;i++){const an=-Math.PI/2+i*TAU/BT_N,r=lerp(A[i],B[i],m)*R;g.lineTo(Math.cos(an)*r,Math.sin(an)*r+dy)}g.closePath()}
/* bentuk tebal seperti mainan kayu: sisi gelap, muka bergradasi, kilap */
function bentukV(x,y,R,a,b=a,m=0,p=1,rot=0){popAt(p,x,y,()=>{m=easeIO(m);const w=Math.sin(Math.PI*m),c=btMix(BT_C[a],BT_C[b],m);g.scale(1+w*.08,1-w*.08);
 g.save();g.globalAlpha*=.16;g.fillStyle='#5f3b00';g.beginPath();g.ellipse(0,R*1.22,R*.85,R*.13,0,0,TAU);g.fill();g.restore();
 g.lineJoin='round';const T=R*.11;g.save();g.translate(0,T);g.rotate(rot);btPath(a,b,m,R);g.fillStyle=g.strokeStyle=btMix(c,'#000000',.32);g.lineWidth=R*.12;g.fill();g.stroke();g.restore();
 g.save();g.rotate(rot);btPath(a,b,m,R);g.fillStyle=c;g.strokeStyle=c;g.lineWidth=R*.12;g.fill();g.stroke();g.clip();g.rotate(-rot);g.fillStyle=LGa(0,-R,0,R,[[0,'rgba(255,255,255,.42)'],[.5,'rgba(255,255,255,.05)'],[1,'rgba(0,0,0,.1)']]);g.fillRect(-R*1.3,-R*1.3,R*2.6,R*2.6);g.restore()})}
/* titik cahaya yang menelusuri tepi bentuk */
function telusurV(x,y,R,n,p){if(p<=0)return;const A=btR(n),q=easeIO(p),L=q*BT_N;g.save();g.translate(x,y);g.lineCap=g.lineJoin='round';g.strokeStyle='#fff';g.lineWidth=14;g.beginPath();let X=0,Y=0;for(let i=0;i<=L;i++){const an=-Math.PI/2+i*TAU/BT_N,r=A[i%BT_N]*R;X=Math.cos(an)*r;Y=Math.sin(an)*r;g.lineTo(X,Y)}g.stroke();if(p<1){fcirc(X,Y,34,'rgba(255,255,255,.45)',null);fcirc(X,Y,18,'#fff','#ffd43b',7)}g.restore()}
function sudutV(x,y,R,n,ps){BT_POLY[n].forEach(([a,b],i)=>{const p=ps(i);if(p<=0)return;const X=x+a*R,Y=y+b*R,q=clamp(p);g.save();g.globalAlpha*=1-q;fcirc(X,Y,40+q*80,null,'#fff',12);g.restore();const d=Math.hypot(a,b);numTag(X+a/d*42,Y+b/d*42,String(i+1),p,NV,62)})}
function alasV(y=1010){g.save();g.fillStyle=LGa(0,y,0,y+330,[[0,'#e8a867'],[1,'#c98543']]);g.fillRect(0,y,1080,1920-y);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,y,1080,8);g.restore()}
function jamV(x,y,R,t,p){popAt(p,x,y,()=>{fcirc(0,R*.08,R,'rgba(60,40,0,.18)',null);fcirc(0,0,R,'#fff','#339af0',R*.14);for(let i=0;i<12;i++){const a=i*TAU/12;stroke(NV,i%3?5:10);g.beginPath();g.moveTo(Math.cos(a)*R*.72,Math.sin(a)*R*.72);g.lineTo(Math.cos(a)*R*.82,Math.sin(a)*R*.82);g.stroke()}stroke(NV,14);g.beginPath();g.moveTo(0,0);g.lineTo(-R*.35,-R*.22);g.stroke();stroke('#e03131',9);const a=-Math.PI/2+Math.floor(t)*TAU/60;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*.62,Math.sin(a)*R*.62);g.stroke();fcirc(0,0,13,NV,null)})}
function piringV(x,y,R,p){popAt(p,x,y,()=>{fcirc(0,R*.08,R,'rgba(60,40,0,.18)',null);fcirc(0,0,R,'#f8f9fa','#ced4da',6);fcirc(0,0,R*.86,null,'#74c0fc',10);g.fillStyle=LGa(0,-R*.6,0,R*.6,[[0,'#dee2e6'],[1,'#ffffff']]);g.beginPath();g.arc(0,0,R*.6,0,TAU);g.fill()})}
function semangkaV(x,y,s,p){popAt(p,x,y,()=>{g.scale(s,s);g.lineJoin='round';const tri=(h,w,c)=>{g.beginPath();g.moveTo(0,-h);g.lineTo(w,100);g.lineTo(-w,100);g.closePath();g.fillStyle=g.strokeStyle=c;g.lineWidth=14;g.fill();g.stroke()};tri(120,130,'#2b8a3e');g.save();g.beginPath();g.rect(-200,-200,400,282);g.clip();tri(120,130,'#d8f5a2');g.restore();g.save();g.beginPath();g.rect(-200,-200,400,262);g.clip();tri(120,130,'#ff6b6b');g.restore();[[0,-50],[-32,0],[34,2],[-66,42],[0,40],[68,42]].forEach(([a,b])=>{g.fillStyle='#212529';g.beginPath();g.ellipse(a,b,6,11,0,0,TAU);g.fill()})})}
function rumahV(x,y,s,p,hl=0){popAt(p,x,y,()=>{g.scale(s,s);frect(-95,0,190,130,8,'#fff3bf','#e67700',5);frect(-26,48,52,82,6,'#a0522d',null);g.lineJoin='round';g.beginPath();g.moveTo(0,-120);g.lineTo(140,6);g.lineTo(-140,6);g.closePath();g.fillStyle=LGa(0,-120,0,6,[[0,'#ff8787'],[1,'#e03131']]);g.fill();stroke(hl>0?'#ffd43b':'#c92a2a',6+hl*8);g.stroke()})}
function jendelaV(x,y,s,p){popAt(p,x,y,()=>{g.scale(s,s);frect(-130,-122,260,260,16,'rgba(60,40,0,.18)',null);frect(-130,-130,260,260,16,'#e8890c',null);frect(-108,-108,216,216,8,LGa(0,-108,0,108,[[0,'#74c0fc'],[1,'#e7f5ff']]),null);g.fillStyle='#fff';[[-50,-40,26],[-20,-50,32],[14,-38,24]].forEach(([a,b,r])=>fcirc(a,b,r,'#fff',null));g.fillStyle='#e8890c';g.fillRect(-9,-108,18,216);g.fillRect(-108,-9,216,18)})}
function ubinV(x,y,s,p){popAt(p,x,y,()=>{g.scale(s,s);frect(-130,-122,260,260,10,'rgba(60,40,0,.18)',null);frect(-130,-130,260,260,10,'#fff4e6','#d9a066',8);g.save();g.rotate(Math.PI/4);frect(-52,-52,104,104,8,'#ffa94d','#e8590c',6);g.restore();[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>fcirc(a*96,b*96,16,'#4dabf7',null))})}
const btName=(s,c,p)=>popAt(p,540,300,()=>{txt(s,0,34,112,c,1,'center',900)});
VIDS.bentuktk={title:'Mengenal Bentuk',sub:'Bentuk · TK',uli:'ide',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/bentuktk/',unit:{c:'tk',s:'bentuk',t:'Mengenal bentuk'},scenes:[
 {label:'Halo',beats:[{say:'Halo! Bentuk ini bisa [berubah-ubah]. Ayo kita kenalan!',uli:'lambai',min:6,fx:[['pop',0],['whoosh','@3'],['whoosh','@5']]}],
  draw(k,t){bgPagi();alasV();const a=k(0,'@3',.9),b=k(0,'@5',.9);b>0?bentukV(540,700,230,'segitiga','persegi',b):bentukV(540,700,230,'lingkaran','segitiga',a,k(0,0,.5))}},
 {label:'Lingkaran',beats:[
  {say:'Ini [lingkaran]. Tepinya melengkung, bulat sekali!',uli:'baca',min:5.5,fx:[['ding','@1'],['slide','@2',1.6]]},
  {say:'Lingkaran tidak punya sudut, jadi bisa [menggelinding]!',uli:'ide',min:5.5,fx:[['slide','@6',1]]},
  {say:'Jam dinding dan piring berbentuk [lingkaran].',uli:'teropong',min:5,fx:[['pop',0],['pop','@3']]}],
  draw(k,t){bgPagi();const c=k(2,0,.4);if(c<=0)alasV();btName('Lingkaran',BT_C.lingkaran,k(0,'@1',.5));
   if(c<=0){const r=easeIO(k(1,'@4',2.2)),x=540+Math.sin(r*TAU)*260;const a=(x-540)/210;bentukV(x,752,210,'lingkaran','lingkaran',0,k(0,0,.5),a);if(k(1,0,.4)>0){g.save();g.translate(x,752);g.rotate(a);g.globalAlpha=k(1,0,.4);[0,1,2].forEach(i=>{g.rotate(TAU/3);fcirc(0,-120,34,'#fff',null)});g.restore()}else telusurV(540,752,210,'lingkaran',k(0,'@2',1.8))}
   else{jamV(310,780,190,t,c);piringV(770,780,190,k(2,'@3',.5))}}},
 {label:'Segitiga',beats:[
  {say:'Lihat, lingkarannya berubah jadi [segitiga]!',uli:'ide',min:4.5,fx:[['whoosh','@2'],['ding','@4']]},
  {say:'Ayo hitung sudutnya! Satu, dua, [tiga].',uli:'hitung',min:5.5,fx:[['pop','@3'],['pop','@4'],['ding','@5']]},
  {say:'Potongan semangka dan atap rumah mirip [segitiga].',uli:'teropong',min:5.5,fx:[['pop',0],['pop','@3']]}],
  draw(k,t){bgPagi();const c=k(2,0,.4);if(c<=0)alasV();btName('Segitiga',BT_C.segitiga,k(0,'@4',.5));
   if(c<=0){bentukV(540,790,230,'lingkaran','segitiga',k(0,'@2',1));sudutV(540,790,230,'segitiga',i=>k(1,'@'+(3+i),.45))}
   else{semangkaV(300,800,1.45,c);rumahV(770,800,1.4,k(2,'@3',.5),k(2,'@6',.4))}}},
 {label:'Persegi',beats:[
  {say:'Sekarang segitiganya berubah jadi [persegi]!',uli:'ide',min:4.5,fx:[['whoosh','@2'],['ding','@4']]},
  {say:'Hitung sudutnya! Satu, dua, tiga, [empat].',uli:'hitung',min:6,fx:[['pop','@2'],['pop','@3'],['pop','@4'],['ding','@5']]},
  {say:'Keempat sisinya [sama panjang].',uli:'ide',min:4.5,fx:[['slide','@0',1.6]]},
  {say:'Jendela dan ubin ini berbentuk [persegi].',uli:'teropong',min:5,fx:[['pop',0],['pop','@2']]}],
  draw(k,t){bgPagi();const c=k(3,0,.4);if(c<=0)alasV();btName('Persegi',BT_C.persegi,k(0,'@4',.5));
   if(c<=0){bentukV(540,750,230,'segitiga','persegi',k(0,'@2',1));const h=k(2,0,.3);if(h<=0)sudutV(540,750,230,'persegi',i=>k(1,'@'+(2+i),.45));
    if(h>0){const s=.82*230,P=BT_POLY.persegi;for(let i=0;i<4;i++){const A=P[i],B=P[(i+1)%4];line(540+A[0]*230,750+A[1]*230,540+B[0]*230,750+B[1]*230,k(2,.1+i*.35,.4),'#fff',16)}}}
   else{jendelaV(300,780,1.4,c);ubinV(780,780,1.4,k(3,'@2',.5))}}},
 {label:'Teman lain',beats:[
  {say:'Masih ada teman lain. Ini [bintang]!',uli:'ide',min:4,fx:[['whoosh','@3'],['ding','@5']]},
  {say:'Ini [hati]!',uli:'ide',min:3,fx:[['whoosh',0],['ding','@1']]},
  {say:'Dan ini [belah ketupat]!',uli:'ide',min:3.6,fx:[['whoosh',0],['ding','@2']]}],
  draw(k,t){bgPagi();alasV();const a=k(0,'@3',.9),b=k(1,0,.9),c=k(2,0,.9);if(c>0)bentukV(540,730,230,'hati','ketupat',c);else if(b>0)bentukV(540,730,230,'bintang','hati',b);else bentukV(540,730,230,'persegi','bintang',a);
   const n=c>.5?['Belah ketupat','ketupat',k(2,'@2',.4)]:b>.5?['Hati','hati',k(1,'@1',.4)]:b<=0?['Bintang','bintang',k(0,'@5',.4)]:null;if(n)btName(n[0],n[1]==='bintang'?'#e67700':BT_C[n[1]],n[2])}},
 {label:'Ayo tebak',beats:[
  {say:'Ayo tebak! Aku punya tiga sudut. Bentuk [apa] aku?',uli:'hmm',min:7,fx:[['hmm','@7']]},
  {say:'Aku [segitiga]! Kamu hebat!',uli:'sorak',min:4.5,fx:[['tada','@1']]}],
  draw(k,t){bgPagi();const w=k(1,0,.6);[['lingkaran',210],['segitiga',540],['persegi',870]].forEach(([n,x],i)=>{const ok=n==='segitiga';g.save();if(!ok)g.globalAlpha=1-.65*w;const z=ok?1+.35*ease(w):1;bentukV(x,820+(ok?-40*w:0),125*z,n,n,0,k(0,.2+i*.2,.5),ok?0:0);g.restore()});
   qmark(540,420,170,k(0,'@7',.5)*(1-w),t,'#e8590c');btName('Segitiga!',BT_C.segitiga,k(1,'@1',.5));if(w>=1)[[250,520],[830,520],[330,1120],[760,1120]].forEach(([x,y],i)=>bintangV(x,y,.9,k(1,.6+i*.12,.4)))}},
 {label:'Coba di rumah',beats:[{say:'Coba cari benda berbentuk lingkaran di rumah bersama [ayah] atau [ibu], ya!',uli:'sorak',min:6.5,fx:[['tada',0]]}],
  draw(k,t){bgPagi();frect(130,330,820,200,40,'#fff','#e8590c',8);txt('Ayo cari bentuk!',540,458,82,'#e8590c',k(0,0,.5),'center',900);piringV(290,830,150,k(0,'@3',.5));jamV(790,830,150,t,k(0,'@5',.5));bentukV(540,1090,90,'segitiga','persegi',.5-.5*Math.cos(t*1.2),k(0,.3,.5))}}]};
/* ===== saraf9: kok bisa tangan menarik sendiri? (refleks, neuron, hormon, homeostasis) ===== */
function kurva(P,n=14){const o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;for(let j=0;j<n;j++){const u=j/n,v=u*u,w=v*u;o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*v+(3*b[q]-a[q]-3*c[q]+d[q])*w)))}}o.push(P[P.length-1]);return o}
function bgSaraf(){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#edf2ff'],[.55,'#dbe4ff'],[1,'#bac8ff']]);g.fillRect(0,0,1080,1920);g.globalAlpha=.35;[[120,330,150],[960,240,190],[80,1180,170],[1010,1130,140]].forEach(([x,y,r])=>{g.fillStyle=RGa(x,y,0,r,[[0,'#ffffff'],[1,'rgba(255,255,255,0)']]);g.beginPath();g.arc(x,y,r,0,TAU);g.fill()});g.restore()}
/* saraf: kabel + pesan bercahaya; p = posisi pesan 0..1 */
function sarafL(P,col,on,p,w=16){if(on<=0)return;const L=plen(P);g.save();g.globalAlpha*=clamp(on);wire(P,'rgba(43,53,80,.14)',w+12);wire(P,'#fff',w+6);wire(P,col,w);g.restore();if(p<=0||p>=1)return;for(let i=9;i>=0;i--){const d=L*p-i*13;if(d<0)continue;const[x,y]=pat(P,d);g.save();g.globalAlpha*=(1-i/10)*.85;fcirc(x,y,26-i*1.8,'#ffe066',null);g.restore()}const[x,y]=pat(P,L*p);g.save();g.fillStyle=RGa(x,y,4,58,[[0,'rgba(255,236,153,.95)'],[1,'rgba(255,212,59,0)']]);g.beginPath();g.arc(x,y,58,0,TAU);g.fill();g.restore();fcirc(x,y,17,'#fff','#f59f00',6)}
function lblS(s,x,y,col,p,sz=40){popAt(p,x,y,()=>{const L=s.split('|');g.font=`900 ${sz}px ${FONT}`;const w=Math.max(...L.map(q=>g.measureText(q).width))+44,h=L.length*sz*1.15+26;{const V=videoS();if(V&&V.sos)g.translate(0,Math.min(0,1270-h/2-y))/* Reels: jangan tertimpa teks narasi */}frect(-w/2,-h/2+5,w,h,22,'rgba(43,53,80,.16)',null);frect(-w/2,-h/2,w,h,22,'#fff',col,5);L.forEach((q,i)=>txt(q,0,-h/2+13+sz*(.88+i*1.15),sz,col,1,'center',900))})}
/* otak 3D (three.js) ditempel ke kanvas; az = arah pandang */
function otakV(x,y,s,p,hot=0,az){if(p<=0)return;const S=V3D.get('otak',S=>{const o=V3D.otak();S.scene.add(o.root);return{o}});['besar','kecil','batang'].forEach(n=>S.o.glow(n,n==='besar'?hot*.38:hot*.15));V3D.orbit(S,az==null?62+Math.sin(S0t()*.7)*26:az,14,5.4,[0,-.2,0]);
 if(hot>0){g.save();g.fillStyle=RGa(x,y,60*s,230*s,[[0,`rgba(255,212,59,${.8*hot})`],[1,'rgba(255,212,59,0)']]);g.beginPath();g.arc(x,y,230*s,0,TAU);g.fill();g.restore()}
 popAt(p,x,y,()=>{const w=400*s,h=480*s;g.drawImage(V3D.render(S),-w/2,-h/2,w,h)})}
const S0t=()=>S?S.clock:0;
/* pembuluh darah 3D: kamera mulai di dalam, lalu keluar melihat potongannya */
function nadi3(){return V3D.get('nadi',S=>{const T=V3D.THREE,R=.52;const half=(a,o)=>{const m=new T.Mesh(new T.CylinderGeometry(R,R,16,48,40,true,a,Math.PI),new T.MeshStandardMaterial({color:0xe8505b,side:T.DoubleSide,roughness:.55,transparent:o,opacity:1}));m.rotation.z=Math.PI/2;
   const P=m.geometry.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i),q=1+.035*Math.sin(y*5+P.getX(i)*6)+.02*Math.sin(y*11);P.setX(i,P.getX(i)*q);P.setZ(i,P.getZ(i)*q)}m.geometry.computeVertexNormals();S.scene.add(m);return m};
  const back=half(Math.PI/2,false),front=half(-Math.PI/2,true);
  const bg=V3D.darahGeo(.17),bm=new T.MeshStandardMaterial({color:0xd6202e,roughness:.35}),B=[];for(let i=0;i<34;i++){const m=new T.Mesh(bg,bm);const a=hash(i*3.1)*TAU,r=.12+hash(i*1.7)*.2;m.userData={x:hash(i*7.7)*14,y:Math.cos(a)*r,z:Math.sin(a)*r,v:.55+hash(i)*.5};S.scene.add(m);B.push(m)}
  const gm=new T.MeshStandardMaterial({color:0xffffff,roughness:.3,emissive:0x8899aa,emissiveIntensity:.35}),gg=new T.BoxGeometry(.12,.12,.12),GU=[];for(let i=0;i<18;i++){const m=new T.Mesh(gg,gm);S.scene.add(m);GU.push(m)}
  const im=new T.MeshStandardMaterial({color:0x7048e8,roughness:.25,emissive:0x5f3dc4,emissiveIntensity:.4}),ig=new T.OctahedronGeometry(.095,1),IN=[];for(let i=0;i<9;i++){const m=new T.Mesh(ig,im);S.scene.add(m);IN.push(m)}
  const CE=[-1.17,0,1.17].map(x=>{const G=new T.Group();const c=new T.Mesh(new T.SphereGeometry(.46,40,28),new T.MeshPhysicalMaterial({color:0x8ce99a,transparent:true,opacity:.42,roughness:.15,depthWrite:false}));c.scale.y=.86;const n=new T.Mesh(new T.SphereGeometry(.15,24,18),new T.MeshStandardMaterial({color:0x2f9e44}));n.position.set(.2,-.12,-.1);const d=new T.Mesh(new T.TorusGeometry(.13,.035,12,32),new T.MeshStandardMaterial({color:0x2b8a3e}));d.rotation.x=Math.PI/2;d.position.y=.4;G.add(n,c,d);G.position.set(x,-1.08,0);S.scene.add(G);return{G,d}});
  return{T,back,front,B,GU,IN,CE}})}
function nadiDraw(t,out,up,ins,dn){const S=nadi3(),e=easeIO(out);const L=(a,b)=>lerp(a,b,e);S.cam.fov=L(78,30);S.cam.updateProjectionMatrix();S.cam.position.set(L(-2.6,0),L(.04,.1),Math.max(L(.02,8),0)+Math.sin(Math.PI*e)*.4);const lx=L(2,0),lz=L(0,0);S.cam.up.set(0,1,0);S.cam.lookAt(lx,L(0,-.38),lz);
 S.front.material.opacity=1-clamp((e-.02)*7);S.front.visible=S.front.material.opacity>.02;
 S.B.forEach((m,i)=>{const u=m.userData;m.position.set((u.x+t*u.v)%14-7,u.y,u.z);m.rotation.set(t*.6+i,i*1.3,t*.45+i*2);const dd=m.position.distanceTo(S.cam.position);m.scale.setScalar(Math.max(.001,clamp((dd-.45)*1.6)))});
 const cx=[-1.17,0,1.17];S.GU.forEach((m,i)=>{const p=clamp(up*18-i);m.visible=p>0;if(!m.visible)return;m.scale.setScalar(ease(p));const a=hash(i*5.3)*TAU,r=hash(i*2.9)*.3,bx=((hash(i*2.7)*4+t*.16)%4)-2,by=Math.cos(a)*r,bz=.12+Math.abs(Math.sin(a)*r);let x=bx,y=by,z=bz;if(i<14){const q=clamp(dn*2.6-i*.11),c=cx[i%3];if(q>0){const u=easeIO(Math.min(1,q*2)),v=easeIO(clamp(q*2-1)),n=Math.floor(i/3);x=lerp(lerp(bx,c,u),c-.2+(n%3)*.17,v);y=lerp(lerp(by,-.58,u),-1.02-(n>2?.17:0),v);z=lerp(lerp(bz,0,u),.16,v)}}m.position.set(x,y,z);m.rotation.set(t*.5+i,i,t*.4)});
 S.IN.forEach((m,i)=>{const p=clamp(ins*2-i*.11);m.visible=p>0;const c=cx[i%3],q=easeIO(p);m.position.set(lerp(.72,c-.17+Math.floor(i/3)*.17,q),lerp(.6,-.6,q)+Math.sin(t*3+i)*.012,lerp(.1,.16,q));m.rotation.set(t,t*.7+i,0)});
 const op=ease(clamp(dn*4));S.CE.forEach((c,i)=>{c.G.visible=e>.05;c.d.scale.setScalar(1+op*.35);c.d.material.color.set(op>.3?0xffd43b:0x2b8a3e);c.G.scale.setScalar(Math.max(.001,ease(clamp(e*1.6-.6))))});const h=L(1920,RS[3]),w=h*900/1080;g.drawImage(V3D.render(S),540-w/2,L(0,RS[1]),w,h)}
/* penampang sumsum tulang belakang: "kupu-kupu" kelabu di tengah */
function sumsumV(x,y,R,p,hot=0){popAt(p,x,y,()=>{if(hot>0){g.fillStyle=RGa(0,0,R*.6,R*1.6,[[0,`rgba(255,212,59,${.8*hot})`],[1,'rgba(255,212,59,0)']]);g.beginPath();g.arc(0,0,R*1.6,0,TAU);g.fill()}
 g.beginPath();g.ellipse(0,8,R*1.06,R*.92,0,0,TAU);g.fillStyle='rgba(43,53,80,.18)';g.fill();g.beginPath();g.ellipse(0,0,R*1.06,R*.92,0,0,TAU);g.fillStyle=RGa(-R*.3,-R*.3,R*.1,R*1.2,[[0,'#fffdf5'],[1,'#ffe3b3']]);g.fill();stroke('#e8890c',7);g.stroke();
 g.save();g.scale(R/100,R/100);g.fillStyle='#d8a7c4';g.beginPath();g.moveTo(-58,-52);g.bezierCurveTo(-34,-58,-30,-16,0,-12);g.bezierCurveTo(30,-16,34,-58,58,-52);g.bezierCurveTo(74,-44,46,-10,50,8);g.bezierCurveTo(74,30,62,58,42,54);g.bezierCurveTo(22,50,18,14,0,12);g.bezierCurveTo(-18,14,-22,50,-42,54);g.bezierCurveTo(-62,58,-74,30,-50,8);g.bezierCurveTo(-46,-10,-74,-44,-58,-52);g.fill();g.restore()})}
function panciV(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<3;i++){const u=(t*.5+i/3)%1;g.save();g.globalAlpha*=.5*(1-u)*Math.min(1,u*5);stroke('#adb5bd',14);g.beginPath();for(let j=0;j<=8;j++)g.lineTo(-60+i*60+Math.sin(j*.8+t*3+i)*12,-120-u*110-j*9);g.stroke();g.restore()}
 g.fillStyle=RGa(0,112,10,190,[[0,'rgba(255,107,0,.75)'],[1,'rgba(255,107,0,0)']]);g.fillRect(-200,20,400,190);for(let i=-2;i<=2;i++){const h=34+Math.sin(t*11+i*2)*9;g.fillStyle='#ff922b';g.beginPath();g.moveTo(i*44-17,126);g.quadraticCurveTo(i*44-14,126-h*.6,i*44,126-h);g.quadraticCurveTo(i*44+14,126-h*.6,i*44+17,126);g.fill()}
 frect(-140,-90,280,180,26,LGa(-140,0,140,0,[[0,'#868e96'],[.3,'#ced4da'],[1,'#5c636a']]),'#343a40',6);g.fillStyle=LGa(0,20,0,90,[[0,'rgba(240,62,62,0)'],[1,'rgba(240,62,62,.7)']]);g.fillRect(-136,20,272,64);frect(-156,-112,312,32,14,'#495057','#343a40',5);frect(-26,-146,52,36,12,'#e8590c','#343a40',5);frect(-150,126,300,24,8,'#343a40',null);g.restore()}
/* lengan dari kanan, telunjuk menunjuk ke kiri; titik (x,y) = ujung jari */
function lenganV(x,y,s,o={}){g.save();g.translate(x,y);g.rotate(o.r||0);g.scale(s,s);const sk='#f0b88a',ln='#b9774a';
 g.save();g.translate(0,0);g.beginPath();g.moveTo(195,-34);g.bezierCurveTo(300,-52,400,-70,520,-72);g.lineTo(520,92);g.bezierCurveTo(400,92,290,70,195,56);g.closePath();g.fillStyle=LGa(0,-70,0,92,[[0,'#f8cda6'],[1,'#dd9f6e']]);g.fill();stroke(ln,6);g.stroke();
 if(o.otot!=null){const m=o.otot;g.save();g.globalAlpha*=.92;g.fillStyle=LGa(0,-60,0,40,[[0,'#ff8787'],[1,'#c92a2a']]);g.beginPath();g.ellipse(385-m*14,6,112-m*26,34+m*18,.05,0,TAU);g.fill();stroke('#fff',4);for(let i=-1;i<=1;i++){g.beginPath();g.ellipse(385-m*14,6,100-m*24,Math.abs(i)*(16+m*9)+1,.05,i<0?Math.PI:0,i<0?TAU:Math.PI);g.globalAlpha=.45;g.stroke()}g.restore()}
 frect(505,-92,300,204,26,LGa(0,-92,0,112,[[0,'#4dabf7'],[1,'#1971c2']]),'#1864ab',6);frect(495,-96,44,212,18,'#74c0fc','#1864ab',6);
 [[92,52,74,17],[100,34,70,17],[104,14,66,17]].forEach(([a,b,w,h])=>{frect(a,b-h+4,w,h*2,h,sk,ln,5)});
 frect(110,-42,110,106,38,sk,ln,6);frect(0,-34,150,38,19,sk,ln,6);g.fillStyle=sk;g.fillRect(118,-28,60,28);frect(6,-28,26,20,9,'#ffe3cf',null);
 g.save();g.translate(150,-34);g.rotate(-.42);frect(-66,-18,92,36,18,sk,ln,6);g.restore();g.restore();g.restore()}
function neuronV(x,y,s,p,sig=0,o={}){popAt(p,x,y,()=>{g.scale(s,s);const c=o.c||'#748ffc',d=o.d||'#3b5bdb';const ax=kurva([[70,0],[190,26],[330,-16],[480,18],[600,0]]);
 const den=[[[-50,-40],[-110,-80],[-170,-76]],[[-104,-78],[-130,-130]],[[-70,0],[-150,6],[-200,-18]],[[-146,6],[-190,44]],[[-46,46],[-96,96],[-150,104]],[[-94,94],[-96,148]],[[0,-66],[10,-120],[-22,-164]],[[8,-116],[50,-150]],[[6,64],[20,118],[-12,160]]];den.forEach((q,i)=>wire(kurva(q,8),d,i%2?12:18));wire(ax,d,18);
 [[600,0,680,-60],[600,0,700,2],[600,0,676,64]].forEach(([a,b,e,f])=>{wire([[a,b],[e,f]],d,12);fcirc(e,f,17,'#ffa94d','#e8590c',5)});
 const L=plen(ax);for(let i=0;i<5;i++){const u=.13+i*.175,[a,b]=pat(ax,L*u),[a2,b2]=pat(ax,L*(u+.02));g.save();g.translate(a,b);g.rotate(Math.atan2(b2-b,a2-a));frect(-38,-24,76,48,22,'#fff3bf','#f59f00',5);g.restore()}
 g.beginPath();for(let i=0;i<=40;i++){const a=i*TAU/40,r=72+Math.sin(a*5+1)*9;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fillStyle=RGa(-20,-24,6,96,[[0,'#dbe4ff'],[1,c]]);g.fill();stroke(d,7);g.stroke();fcirc(4,2,28,'#4263eb','#364fc7',5);fcirc(-3,-5,9,'#bac8ff',null);
 if(sig>0&&sig<1)sarafL([[-200,-18],[-150,6],[-70,0],...ax,[700,2]],d,0.001,sig)})}
const SR={jari:[250,1052],sum:[800,800],otak:[800,372]};
SR.sen=kurva([[290,1024],[400,900],[540,770],[690,760]]);SR.mot=kurva([[700,846],[640,930],[600,985],[588,1040]]);SR.nai=kurva([[800,700],[812,600],[806,520]]);
function lututV(x,y,s,p,kick){popAt(p,x,y,()=>{g.scale(s,s);const J='#364fc7';wire([[-150,-60],[40,-60]],'#2b3a80',84);wire([[-150,-60],[40,-60]],J,72);g.save();g.translate(40,-60);g.rotate(-kick*.8);wire([[0,0],[0,170]],'#2b3a80',74);wire([[0,0],[0,170]],J,62);frect(-32,190,110,46,20,'#343a40',null);frect(-32,226,110,14,6,'#fff',null);g.restore();frect(-240,-20,250,40,14,'#a0683c','#6b4226',5);
 g.save();g.translate(150+kick*150,-30-kick*110);g.rotate(.5*(1-Math.min(1,kick*6))*-1);wire([[0,0],[150,-50]],'#868e96',14);g.beginPath();g.moveTo(-26,-24);g.lineTo(28,-8);g.lineTo(-20,34);g.closePath();g.fillStyle='#e8590c';g.fill();g.restore()})}
VIDS.saraf9={need3d:true,title:'Kok Bisa Tangan Menarik Sendiri Sebelum Terasa Sakit?',sub:'IPA · Kelas 9',uli:'eksperimen',music:'sains',theme:'vector',cap:'chunk',audio:'vid/saraf9/',unit:{c:'k9',s:'ipa',t:'Koordinasi, reproduksi, homeostasis'},scenes:[
 {label:'Aduh, panas!',beats:[
  {say:'Jarimu tidak sengaja menyentuh panci [panas]. Tangan langsung tertarik!',uli:'hmm',min:6,fx:[['heat','@4',.8],['whoosh','@7']]},
  {say:'Anehnya, rasa [sakit] baru muncul sesudahnya. Kok bisa?',uli:'hmm',min:5.5,fx:[['pop','@2'],['hmm','@5']]}],
  draw(k,t){bgKamar();const a=ease(k(0,.1,1.3)),b=ease(k(0,'@7',.28));panciV(230,1010,1.15,t);lenganV(lerp(760,392,a)+b*230,lerp(860,980,a)-b*130,.95,{r:-b*.16});
   bunyi('PANAS!',540,420,k(0,'@4',1.8),'#ff922b',130);bunyi('ADUH!',560,470,k(1,'@2',2.6),'#ff8787',130);qmark(850,380,150,k(1,'@5',.5),t,'#e8590c')}},
 {label:'Sel saraf',beats:[
  {say:'Tubuhmu punya jaringan kabel pesan. Satuan terkecilnya sel saraf, atau [neuron].',uli:'baca',min:7,fx:[['ding','@10']]},
  {say:'[Dendrit] menerima pesan. Pesan berjalan di sepanjang [akson].',uli:'ide',min:6.5,fx:[['pop','@0'],['slide','@3',1.2]]},
  {say:'Di ujungnya, pesan pindah ke [neuron] berikutnya.',uli:'ide',min:5,fx:[['pop','@3']]}],
  draw(k,t){bgSaraf();const n=k(0,.4,.6);const z=k(2,0,.9);const s1=k(1,'@3',2.2);g.save();if(z>0){const e=easeIO(z);g.translate(540,760);g.scale(lerp(1,.62,e),lerp(1,.62,e));g.translate(-540-e*150,-760-e*0)}
   neuronV(270,760,1,n,s1>0&&s1<1?s1:0);if(z>0){g.save();g.globalAlpha=z;neuronV(1240,760,1,1,k(2,'@4',1.6),{c:'#69db7c',d:'#2b8a3e'});g.restore()}g.restore();
   const m=1-z;lblS('NEURON',540,350,'#364fc7',k(0,'@10',.5),76);lblS('dendrit|menerima',200,1050,'#3b5bdb',k(1,'@0',.5)*m,44);lblS('akson|menghantar',610,1050,'#e67700',k(1,'@7',.5)*m,44);const q=k(2,'@3',.4)>0&&k(2,'@4',1.6)<.15?1:0;lblS('pesan disambung!',540,1070,'#2b8a3e',k(2,'@3',.5),52)}},
 {label:'Jalan pintas',beats:[
  {say:'Sekarang pelan-pelan. [Neuron sensorik] membawa pesan panas ke sumsum tulang belakang.',uli:'teropong',min:7.5,fx:[['heat',.3,.6],['slide','@2',1.8]]},
  {say:'Di sini, [neuron penghubung] langsung memutuskan: tarik!',uli:'ide',min:5.5,fx:[['ding','@2']]},
  {say:'[Neuron motorik] membawa perintah ke otot. Tangan tertarik!',uli:'ide',min:5.5,fx:[['slide','@0',1.4],['whoosh','@7']]},
  {say:'Pesan ke [otak] baru sampai belakangan. Saat itulah terasa sakit.',uli:'hmm',min:6.5,fx:[['slide','@0',1.6],['pop','@6']]}],
  draw(k,t){bgSaraf();const pull=ease(k(2,'@7',.35)),hot=k(3,'@4',.5);const pS=easeIO(k(0,'@2',2.6)),pM=easeIO(k(2,'@0',1.7)),pO=easeIO(k(3,'@0',2));
   g.save();stroke('rgba(232,137,12,.35)',74);g.beginPath();g.moveTo(812,470);g.lineTo(800,1000);g.stroke();g.restore();otakV(800,372,.95,1,hot);sarafL(SR.nai,'#f06595',1,pO);
   panciV(150,1090,.8,t);const dx=pull*120,dy=-pull*70;lenganV(262+dx,1040+dy,.86,{otot:pull,r:-pull*.06});
   const S2=pull>0?SR.sen.map(([x,y],i)=>{const u=1-i/SR.sen.length;return[x+dx*u,y+dy*u]}):SR.sen,M2=pull>0?SR.mot.map(([x,y],i)=>{const u=i/SR.mot.length;return[x+dx*u,y+dy*u]}):SR.mot;
   const lk=k(1,'@0',.6);sarafL(S2,'#339af0',1,pS);sumsumV(800,800,104,1,lk*(1-.5*k(2,0,.5)));sarafL(kurva([[728,770],[790,800],[728,842]]),'#9775fa',lk,easeIO(k(1,'@2',1.5)),12);sarafL(M2,'#f03e3e',1,pM);
   lblS('neuron|sensorik',360,770,'#1c7ed6',k(0,'@2',.5),42);lblS('neuron|penghubung',560,610,'#7048e8',k(1,'@1',.5),40);lblS('sumsum tulang|belakang',948,622,'#e67700',k(0,'@6',.5),30);lblS('neuron|motorik',770,1130,'#e03131',k(2,'@0',.5),42);lblS('SAKIT!',500,380,'#c2255c',k(3,'@7',.5),70)}},
 {label:'Refleks lawan sadar',beats:[
  {say:'Gerak [sadar], misalnya menendang bola, lewat otak dulu.',uli:'teropong',min:5.5,fx:[['pop','@1']]},
  {say:'Gerak [refleks] cukup lewat sumsum tulang belakang. Jalannya lebih pendek!',uli:'ide',min:6.5,fx:[['pop','@1'],['ding','@9']]},
  {say:'Ayo balapan! Refleks sampai [lebih dulu].',uli:'sorak',min:5.5,fx:[['tick',0,1],['tada','@4']]}],
  draw(k,t){bgSaraf();const A=kurva([[190,1130],[380,1010],[540,980],[700,1010],[890,1130]]),B=[...kurva([[190,760],[330,740],[480,630],[512,410]]),...kurva([[568,410],[600,630],[750,740],[890,760]])];const go=k(2,.3,3.6),v=1.9*plen(A);const d=go*v;
   const row=(P,y,col,nm,on,mid)=>{if(on<=0)return;g.save();g.globalAlpha*=clamp(on*2);sarafL(P,col,1,k(2,0,.1)>0?Math.min(.9999,d/plen(P)):0);fcirc(190,y,62,'#fff',col,8);fcirc(890,y,62,'#fff',col,8);txt('indra',190,y+15,38,NV,1,'center',900);txt('otot',890,y+15,40,NV,1,'center',900);mid();lblS(nm,540,y+(y<900?70:-0)+(y<900?0:140),col,on,50);g.restore()};
   row(B,760,'#1c7ed6','gerak sadar',k(0,'@1',.5),()=>otakV(540,400,.8,1,0));row(A,1130,'#e8590c','gerak refleks',k(1,'@1',.5),()=>sumsumV(540,980,74,1,0));
   if(d>=plen(A))stampV(850,960,'SAMPAI!','#2b8a3e',clamp((d-plen(A))/400),56)}},
 {label:'Pesan lewat darah',beats:[
  {say:'Selain saraf, tubuh mengirim pesan lewat [hormon] di dalam darah.',uli:'baca',min:6,fx:[['bubble','@6']]},
  {say:'Sehabis minum manis, [gula darah] naik.',uli:'hmm',min:5,fx:[['slide','@4',.8]]},
  {say:'Kelenjar [pankreas] melepas hormon [insulin].',uli:'ide',min:5,fx:[['pop','@1'],['bubble','@4']]},
  {say:'Insulin membantu gula masuk ke sel. Gula darah [turun] lagi.',uli:'ide',min:6.5,fx:[['pop','@2'],['ding','@8']]}],
  draw(k,t){bgSaraf();const up=k(1,'@3',1.6),ins=k(2,'@4',1.4),dn=k(3,'@2',3.2);const lv=.32+.55*easeIO(up)-.5*easeIO(dn);
   const o=k(1,0,1.6);nadiDraw(t,o,up,ins,dn);const pk=k(2,'@1',.5);popAt(pk,760,560,()=>{g.beginPath();g.moveTo(-150,10);g.bezierCurveTo(-150,-60,-70,-62,-10,-40);g.bezierCurveTo(60,-20,120,-50,160,-20);g.bezierCurveTo(150,30,60,46,0,40);g.bezierCurveTo(-60,60,-150,70,-150,10);g.closePath();g.fillStyle=LGa(0,-60,0,60,[[0,'#ffe066'],[1,'#fab005']]);g.fill();stroke('#e67700',7);g.stroke();txt('pankreas',0,18,44,'#7a4100',1,'center',900)});
   [190,540,890].forEach((x,i)=>i===1&&lblS('sel tubuh',x,1272,'#2b8a3e',clamp(o*2-1),36));g.save();g.globalAlpha*=clamp(o*2-1);
   lblS('insulin',400,585,'#7048e8',k(2,'@4',.5),48);frect(110,250,420,250,26,'#fff','#adb5bd',5);g.fillStyle='rgba(64,192,87,.22)';g.fillRect(114,372,412,70);txt('normal',508,416,30,'#2b8a3e',1,'right',800);txt('gula darah',134,298,38,NV,1,'left',900);const cx=lv>.62?'#f03e3e':'#2b8a3e';const by=480-lv*140;fcirc(330,by,20,cx,'#fff',6);line(150,by,300,by,1,cx,10);g.restore();
   lblS('di dalam pembuluh darah',540,330,'#e03131',k(0,.4,.5)*(1-k(0,'@6',.3)),46);lblS('HORMON',lerp(540,780,easeIO(o)),350,'#e03131',k(0,'@6',.5),70)}},
 {label:'Tetap seimbang',beats:[
  {say:'Menjaga keadaan dalam tubuh tetap stabil disebut [homeostasis].',uli:'baca',min:6,fx:[['ding','@7']]},
  {say:'Kepanasan? Kamu [berkeringat] supaya suhu tubuh turun lagi.',uli:'ide',min:6,fx:[['heat',0,.8],['drip','@2'],['drip','@4']]},
  {say:'Zat [adiktif] mengacaukan kerja saraf dan membuat ketergantungan. Jauhi, ya!',uli:'hmm',min:7,fx:[['hmm','@1'],['cut','@8']]}],
  draw(k,t){bgSaraf();const h=k(1,0,.5),z=k(2,0,.5);if(h<=0){const a=Math.sin(t*2.4)*.75*Math.exp(-((t*1.0)%7)*.42);const R=360,cx=540,cy=560;g.save();stroke('#4263eb',26);g.beginPath();g.arc(cx,cy,R,.5,Math.PI-.5);g.stroke();g.restore();const X=cx+Math.sin(a)*(R-72),Y=cy+Math.cos(a)*(R-72);fcirc(X,Y+6,60,'rgba(43,53,80,.18)',null);g.fillStyle=RGa(X-18,Y-20,6,66,[[0,'#ffe066'],[1,'#f59f00']]);g.beginPath();g.arc(X,Y,58,0,TAU);g.fill();lblS('stabil',540,1050,'#2b8a3e',k(0,'@5',.5),50);lblS('HOMEOSTASIS',540,370,'#364fc7',k(0,'@7',.5),80)}
   else if(z<=0){const c=k(1,'@4',2.4);thermoV(800,900,lerp(.86,.55,easeIO(c)),h,1.35);txt(c>.6?'normal':'panas',800,1170,56,c>.6?'#2b8a3e':'#e03131',h,'center',900);popAt(h,360,820,()=>{const m=btMix('#ff8787','#f0b88a',c);frect(-150,-90,300,380,110,LGa(0,-90,0,290,[[0,'#4dabf7'],[1,'#1971c2']]),null);frect(-34,-140,68,80,20,m,null);fcirc(0,-220,112,m,null);g.fillStyle='#343a40';g.beginPath();g.arc(0,-232,116,Math.PI*1.02,TAU*.99);g.fill()});for(let i=0;i<9;i++){const u=(t*.55+i*.37)%1,on=k(1,'@2',.4);if(on<=0)break;const x=360+(i%2?1:-1)*(70+hash(i)*70),y=560+u*330;g.save();g.globalAlpha=on*(1-u);g.fillStyle='#339af0';g.beginPath();g.moveTo(x,y-26);g.quadraticCurveTo(x+18,y,x,y+14);g.quadraticCurveTo(x-18,y,x,y-26);g.fill();g.restore()}lblS('berkeringat = pendingin',540,340,'#1c7ed6',k(1,'@2',.5),52)}
   else{const jit=k(2,'@2',.5);g.save();g.translate(Math.sin(t*37)*6*jit,Math.cos(t*31)*5*jit);neuronV(290,740,.95,1,(t*.9)%1,{c:jit>.5?'#adb5bd':'#748ffc',d:jit>.5?'#5c636a':'#3b5bdb'});g.restore();for(let i=0;i<4;i++)if(jit>0&&hash(Math.floor(t*9)+i*7)>.45)petir(300+i*150,600+hash(i+Math.floor(t*9))*200,.6,1);lblS('zat ADIKTIF',540,370,'#e03131',k(2,'@1',.5),76);lblS('ketergantungan',540,1010,'#495057',k(2,'@7',.5),54);stampV(540,1170,'JAUHI!','#e03131',k(2,'@8',.5),92)}}},
 {label:'Ringkasan',beats:[
  {say:'Jadi, tangan tertarik dulu karena perintahnya datang dari [sumsum tulang belakang], bukan otak.',uli:'ide',min:7.5,fx:[['ding','@8']]},
  {say:'Tantangan! Lututmu diketuk, kakimu menendang. Itu [refleks] atau gerak sadar?',uli:'sorak',min:7,fx:[['tada',0],['pop','@2'],['whoosh','@4']]}],
  draw(k,t){bgSaraf();const b=k(1,0,.4);if(b<=0){[['1','indra → sensorik','#1c7ed6'],['2','sumsum tulang belakang','#e67700'],['3','motorik → otot: TARIK!','#e03131'],['4','otak: baru terasa sakit','#c2255c']].forEach(([n,s,c],i)=>{const p=k(0,.4+i*1.1,.5),y=400+i*200;popAt(p,540,y,()=>{frect(-420,-70,840,140,36,'#fff',c,7);txt(s,50,17,50,NV,1,'center',900)});numTag(150,y,n,p,c,60)})}
   else{frect(130,290,820,200,40,'#fff','#e8590c',8);txt('TANTANGAN!',540,425,96,'#e8590c',b,'center',900);const kk=k(1,'@3',1.1);lututV(520,800,1.35,b,Math.sin(Math.PI*clamp(kk)));lblS('refleks',320,1180,'#e8590c',k(1,'@6',.5),58);lblS('gerak sadar',740,1180,'#1c7ed6',k(1,'@8',.5),58)}}}]};
/* ===== reaksi9: kok bisa soda kue disiram cuka meluap? (reaksi kimia, asam-basa, kalor, laju) 3D ===== */
function bgKimia(){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#e6fcf5'],[.58,'#c3fae8'],[1,'#96f2d7']]);g.fillRect(0,0,1080,1920);g.globalAlpha=.4;[[160,300,170],[930,420,210],[120,1130,180],[980,1210,150]].forEach(([x,y,r])=>{g.fillStyle=RGa(x,y,0,r,[[0,'#ffffff'],[1,'rgba(255,255,255,0)']]);g.beginPath();g.arc(x,y,r,0,TAU);g.fill()});g.restore()}
/* gelas soda kue + cuka: busa meluap */
/* detik sejak suatu kejadian pertama kali terjadi (tetap berjalan walau kalimatnya sudah berganti) */
function sejak(key,on){const M=S._mk||(S._mk={});if(!on){delete M[key];return 0}if(M[key]==null)M[key]=S.clock;return S.clock-M[key]}
function gelas3(){return V3D.get('gelasRx',S=>{const T=V3D.THREE;const w=V3D.wadah('tabung',.72,1.9,0xffe8a3);S.scene.add(w.root);const soda=new T.Mesh(new T.CylinderGeometry(.66,.7,.26,40),new T.MeshStandardMaterial({color:0xffffff,roughness:.95}));soda.position.y=-.81;S.scene.add(soda);
  const meja=new T.Mesh(new T.CylinderGeometry(2.1,2.1,.12,64),new T.MeshStandardMaterial({color:0xc98f5a,roughness:.8}));meja.position.y=-1.03;S.scene.add(meja);
  const bt=new T.Group();const pr=[[0,-.62],[.3,-.62],[.32,-.5],[.32,.2],[.26,.38],[.11,.52],[.1,.78],[.12,.8]].map(([a,b])=>new T.Vector2(a,b));bt.add(new T.Mesh(new T.LatheGeometry(pr,36),new T.MeshPhysicalMaterial({color:0xffe8a3,transparent:true,opacity:.75,roughness:.1,side:T.DoubleSide})));const lb=new T.Mesh(new T.CylinderGeometry(.327,.327,.38,36,1,true),new T.MeshStandardMaterial({color:0xe8590c}));lb.position.y=-.12;bt.add(lb);S.scene.add(bt);
  const st=new T.Mesh(new T.CylinderGeometry(.045,.035,1,16),new T.MeshStandardMaterial({color:0xffe08a,transparent:true,opacity:.85}));S.scene.add(st);
  const fg=new T.SphereGeometry(1,16,12),fm=new T.MeshStandardMaterial({color:0xffffff,roughness:.35,emissive:0xdfeee8,emissiveIntensity:.35}),F=[];for(let i=0;i<230;i++){const m=new T.Mesh(fg,fm);S.scene.add(m);F.push(m)}return{T,w,soda,bt,st,F}})}
function gelasDraw(pour,rx,az){const S=gelas3(),q=clamp(pour);const tilt=easeIO(clamp(q*4))*(1-easeIO(clamp((q-.8)*5)));S.bt.position.set(lerp(2.6,1.02,tilt),lerp(1.9,1.72,tilt),0);S.bt.rotation.z=tilt*1.95;S.bt.visible=tilt>.01;const on=q>.27&&q<.82;S.st.visible=on;const lv=.62*easeIO(clamp((q-.27)*1.9));const top=1.45,bot=-.95+1.9*Math.max(.12,lv);if(on){S.st.position.set(.27,(top+bot)/2,0);S.st.scale.y=top-bot}
 S.w.fill(lv);S.soda.scale.y=Math.max(.05,1-rx*.16);S.F.forEach((m,i)=>{const b=hash(i*3.7)*2.4,L=2.7+hash(i)*.8,a0=rx-b;if(a0<=0||rx<=0){m.visible=false;return}const u=(a0%L)/L,a=hash(i*1.9)*TAU,r0=Math.sqrt(hash(i*5.1))*.6,R=.07+hash(i*8.3)*.1;m.visible=true;let x,y,z,s=1;const sur=-.95+1.9*lv;
  if(u<.42){const v=u/.42;y=lerp(sur-.5,1.02,ease(v));x=Math.cos(a)*r0;z=Math.sin(a)*r0;s=Math.min(1,v*3)}else if(u<.62){const v=(u-.42)/.2,r=lerp(r0,.86,easeIO(v));x=Math.cos(a)*r;z=Math.sin(a)*r;y=1.02+Math.sin(v*Math.PI)*.2}else{const v=(u-.62)/.38,r=lerp(.86,.86+hash(i*2.2)*.75,Math.max(0,v*2-1));x=Math.cos(a)*r;z=Math.sin(a)*r;y=Math.max(-.9,1.02-2.4*v*1.3);s=1-.75*Math.max(0,v-.6)*2.5}m.position.set(x,y,z);m.scale.setScalar(R*Math.max(.01,s))});
 V3D.orbit(S,az,16,11.2,[0,-.25,0]);g.drawImage(V3D.render(S),-260,0,1600,1920)}
/* molekul yang atomnya berpindah: list = [unsur, awal[x,y,z], akhir[x,y,z]] */
const MOLS={karbonat:[['C',[0,0,0],[.5,.62,0]],['O',[0,.78,0],[1.22,.62,0]],['O',[.7,-.42,0],[-.22,.62,0]],['O',[-.7,-.42,0],[-.62,-.85,0]],['H',[-1.15,-.05,.1],[-1.05,-1.2,0]],['H',[1.15,-.05,-.1],[-.2,-1.2,0]]],
 netral:[['H',[-1.42,.62,0],[.42,-1.02,0]],['Cl',[-.8,.62,0],[-.42,.75,0]],['Na',[.28,-.6,0],[-1.28,.75,0]],['O',[1.02,-.6,0],[.86,-.66,0]],['H',[1.42,-.26,0],[1.3,-1.02,0]]]};
function mol3(key){return V3D.get('mol_'+key,S=>{const G=new V3D.THREE.Group(),A=MOLS[key].map(([u,a,b])=>{const m=V3D.atom(u);G.add(m);return{m,a,b}});S.scene.add(G);return{G,A}})}
function molDraw(key,p,t,sc=1,lift=0){const S=mol3(key),e=easeIO(p),bump=Math.sin(Math.PI*e);S.A.forEach((o,i)=>{const s=(i%2?1:-1)*bump;o.m.position.set(lerp(o.a[0],o.b[0],e)*(1+.12*bump)+Math.sin(t*5+i)*.018,lerp(o.a[1],o.b[1],e)+Math.cos(t*4.4+i*2)*.018+(key==='karbonat'&&i<3?lift:0),s*.75)});S.G.rotation.y=Math.sin(t*.6)*.38;S.G.rotation.x=Math.sin(t*.45)*.12;S.G.scale.setScalar(Math.max(.001,sc));V3D.orbit(S,0,6,8.4);d3s(S);return S}
const ion=(S,i,dy=0)=>{const v=new V3D.THREE.Vector3();S.scene.updateMatrixWorld(true);S.A[i].m.getWorldPosition(v);return V3D.proj(S,[v.x,v.y+dy,v.z],RS)};
/* dua kotak partikel: dingin (atas) dan panas (bawah); kuning + biru bertabrakan → hijau */
function kotakRx(){return V3D.get('kotakRx',S=>{const T=V3D.THREE,W0=2.5,H0=1.5,D0=1,R=.115;const mk=(col,y,v)=>{const G=new T.Group();G.position.y=y;G.add(new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(W0,H0,D0)),new T.LineBasicMaterial({color:col})));G.add(new T.Mesh(new T.BoxGeometry(W0,H0,D0),new T.MeshStandardMaterial({color:col,transparent:true,opacity:.1,depthWrite:false,side:T.BackSide})));const geo=new T.SphereGeometry(R,24,18),M=['#fab005','#339af0','#40c057'].map(c=>new T.MeshPhysicalMaterial({color:c,roughness:.25,clearcoat:.6}));
   const P=[];for(let i=0;i<22;i++){const m=new T.Mesh(geo,M[i%2]);G.add(m);P.push({m,i})}S.scene.add(G);const b={G,M,P,v,n:0,c:0};b.reset=()=>{b.n=0;b.c=0;P.forEach(p=>{p.k=p.i%2;p.m.material=M[p.k];p.p=[(hash(p.i*3.3)-.5)*2.1,(hash(p.i*5.7)-.5)*1.15,(hash(p.i*7.9)-.5)*.7];const a=hash(p.i*1.3)*TAU,c=hash(p.i*2.1)*2-1,q=Math.sqrt(1-c*c);p.d=[Math.cos(a)*q,Math.sin(a)*q,c*.6];p.f=0})};
   b.step=dt=>{P.forEach(p=>{for(let a=0;a<3;a++){const lim=[W0,H0,D0][a]/2-R;p.p[a]+=p.d[a]*v*dt;if(Math.abs(p.p[a])>lim){p.p[a]=Math.sign(p.p[a])*lim;p.d[a]*=-1}}p.f=Math.max(0,p.f-dt*2)});for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const A=P[i],B=P[j],dx=A.p[0]-B.p[0],dy=A.p[1]-B.p[1],dz=A.p[2]-B.p[2],d=Math.hypot(dx,dy,dz);if(d<R*2.05&&d>1e-6){const n=[dx/d,dy/d,dz/d],r=(A.d[0]-B.d[0])*n[0]+(A.d[1]-B.d[1])*n[1]+(A.d[2]-B.d[2])*n[2];if(r<0){for(let a=0;a<3;a++){A.d[a]-=r*n[a];B.d[a]+=r*n[a]}if(A.k!==B.k&&A.k<2&&B.k<2&&v>1&&hash(i*7+j+b.c++)>.55){A.k=B.k=2;A.m.material=B.m.material=M[2];A.f=B.f=1;b.n++}else if(A.k!==B.k&&A.k<2&&B.k<2&&hash(i*7+j+b.c++)>.86){A.k=B.k=2;A.m.material=B.m.material=M[2];A.f=B.f=1;b.n++}}}}};
   b.draw=()=>P.forEach(p=>{p.m.position.set(...p.p);p.m.scale.setScalar(1+p.f*.5)});return b};
  return{B:[mk(0x339af0,.92,.42),mk(0xf03e3e,-.92,1.3)],last:-1}})}
function kotakDraw(tt,az=16){const S=kotakRx();if(S.last<0||tt<S.last-.001||tt-S.last>30){S.B.forEach(b=>b.reset());S.last=0}let n=Math.min(1800,Math.round((tt-S.last)*60));for(let i=0;i<n;i++)S.B.forEach(b=>b.step(1/60));S.last+=n/60;S.B.forEach(b=>b.draw());V3D.orbit(S,az,12,8.6);d3s(S);return S}
function lakmusV(x,y,p,c0,c1,dip){popAt(p,x,y,()=>{const q=easeIO(dip);frect(-46,-190,92,330,10,c0,'rgba(43,53,80,.35)',4);if(q>0){g.save();rr(g,-46,-190,92,330,10);g.clip();g.fillStyle=c1;g.fillRect(-46,140-230*q,92,240);g.restore()}})}
function gelasPiala(x,y,s,col,p){popAt(p,x,y,()=>{g.scale(s,s);g.fillStyle=col;rr(g,-112,-40,224,190,26);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-112,-40,224,14);g.strokeStyle='#495057';g.lineWidth=8;g.lineJoin='round';g.beginPath();g.moveTo(-130,-130);g.lineTo(-116,-120);g.lineTo(-116,126);g.quadraticCurveTo(-116,154,-88,154);g.lineTo(88,154);g.quadraticCurveTo(116,154,116,126);g.lineTo(116,-120);g.lineTo(130,-130);g.stroke();g.fillStyle='rgba(255,255,255,.6)';g.fillRect(-94,-90,14,200)})}
const PHC=['#e03131','#f03e3e','#fd7e14','#ff922b','#fcc419','#ffe066','#c0eb75','#51cf66','#38d9a9','#22b8cf','#339af0','#4263eb','#5f3dc4','#7048e8','#862e9c'];
function phBar(y,p,v,lab){if(p<=0)return;const w=60,x0=540-w*7.5;for(let i=0;i<15;i++)popAt(clamp(p*3-i*.12),x0+w*(i+.5),y,()=>{frect(-28,-34,56,68,10,PHC[i],null);txt(String(i),0,14,32,i>3&&i<8?NV:'#fff',1,'center',900)});if(v!=null){const X=x0+w*(v+.5);g.fillStyle=NV;g.beginPath();g.moveTo(X,y-44);g.lineTo(X-22,y-80);g.lineTo(X+22,y-80);g.fill();if(lab)txt(lab,clamp(X,200,880),y-96,42,NV,1,'center',900)}}
function apiV(x,y,s,t){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle=RGa(0,-40,10,230,[[0,'rgba(255,146,43,.55)'],[1,'rgba(255,146,43,0)']]);g.beginPath();g.arc(0,-40,230,0,TAU);g.fill();[[170,'#e8590c',1],[125,'#ff922b',1.3],[78,'#ffe066',1.7]].forEach(([h,c,f],i)=>{const H=h*(1+.09*Math.sin(t*9*f+i)),w=H*.42,sw=Math.sin(t*5+i)*12;g.fillStyle=c;g.beginPath();g.moveTo(-w,40);g.bezierCurveTo(-w*1.25,-H*.35,-w*.2+sw,-H*.5,sw,-H);g.bezierCurveTo(w*.3+sw,-H*.5,w*1.3,-H*.3,w,40);g.quadraticCurveTo(0,72,-w,40);g.fill()});[[-1,.28],[1,-.28]].forEach(([a,r])=>{g.save();g.translate(a*20,66);g.rotate(r);frect(-120,-18,240,36,16,'#8f5b30','#5c3a1c',5);g.restore()});g.restore()}
function panahKalor(x,y,n,out,t,col,p,R0=170,R1=300){if(p<=0)return;for(let i=0;i<n;i++){const a=i*TAU/n+.3,u=(t*.6+i*.13)%1,r=lerp(R0,R1,out?u:1-u);g.save();g.globalAlpha*=p*Math.sin(Math.PI*u);g.translate(x+Math.cos(a)*r,y+Math.sin(a)*r);g.rotate(a+(out?0:Math.PI));g.fillStyle=col;g.beginPath();g.moveTo(38,0);g.lineTo(2,-26);g.lineTo(2,-10);g.lineTo(-34,-10);g.lineTo(-34,10);g.lineTo(2,10);g.lineTo(2,26);g.closePath();g.fill();g.restore()}}
VIDS.reaksi9={need3d:true,title:'Kok Bisa Soda Kue Disiram Cuka Langsung Meluap?',sub:'IPA · Kelas 9 · 3D',uli:'eksperimen',music:'sains',theme:'vector',cap:'chunk',audio:'vid/reaksi9/',unit:{c:'k9',s:'ipa',t:'Reaksi kimia'},scenes:[
 {label:'Gelas ajaib',beats:[
  {say:'Soda kue disiram [cuka], langsung berbusa dan meluap!',uli:'hmm',min:7,fx:[['drip','@2'],['bubble','@5'],['bubble','@6'],['whoosh','@6']]},
  {say:'Padahal tidak dipanaskan dan tidak ditiup. Kok bisa?',uli:'hmm',min:4.5,fx:[['hmm','@6']]}],
  draw(k,t){bgKimia();gelasDraw(k(0,.2,3.6),sejak('busa',k(0,'@4',.05)>0),-14+Math.sin(t*.5)*22);bunyi('PSSSHH!',540,330,k(0,'@6',2.4),'#63e6be',120);qmark(880,330,140,k(1,'@6',.5),t,'#e8590c')}},
 {label:'Atom pindah pasangan',beats:[
  {say:'Ayo intip molekulnya. Terbentuk [asam karbonat], yang langsung pecah.',uli:'teropong',min:6,fx:[['ding','@4'],['cut','@8']]},
  {say:'Jadinya air dan gas [karbon dioksida]. Gas inilah busanya!',uli:'ide',min:6,fx:[['pop','@1'],['bubble','@4']]},
  {say:'Atomnya tidak hilang, hanya berganti susunan. Itulah [reaksi kimia].',uli:'baca',min:6.5,fx:[['ding','@7']]}],
  draw(k,t){bgKimia();const m=k(0,'@8',1.6),l=k(2,0,.5);const S=molDraw('karbonat',m,t,ease(k(0,.1,.6)),.22*Math.sin(t*1.3)*m);
   lblS('asam karbonat',540,390,'#495057',k(0,'@4',.5)*(1-clamp(m*3)),56);const a=ion(S,3,-.75),b=ion(S,0,.82);lblS('air|H₂O',a[0],a[1]+20,'#1c7ed6',k(1,'@1',.5)*(1-l),50);lblS('karbon dioksida|CO₂',b[0]-20,b[1]-40,'#e03131',k(1,'@4',.5)*(1-l),46);
   if(l>0){popAt(l,540,300,()=>{frect(-430,-86,860,172,34,'#fff','#0b7285',6);txt('sebelum = sesudah',0,-22,46,NV,1,'center',900);[['H','2','#adb5bd'],['C','1','#343a40'],['O','3','#f03e3e']].forEach(([u,n,c],i)=>{const X=-230+i*230;fcirc(X-34,38,28,c,NV,3);txt(u,X-34,52,38,u==='H'?NV:'#fff',1,'center',900);txt('= '+n,X+34,53,44,NV,1,'center',900)})});stampV(800,1140,'REAKSI KIMIA','#0b7285',k(2,'@7',.5),62)}}},
 {label:'Asam dan basa',beats:[
  {say:'Cuka bersifat [asam]. pH-nya kurang dari tujuh, dan lakmus biru jadi merah.',uli:'baca',min:7,fx:[['pop',0],['ding','@2'],['drip','@8']]},
  {say:'Air sabun bersifat [basa]. pH-nya lebih dari tujuh, dan lakmus merah jadi [biru].',uli:'baca',min:7.5,fx:[['pop',0],['ding','@3'],['drip','@9']]}],
  draw(k,t){bgKimia();const b=k(1,0,.4)>0;phBar(400,k(0,.2,1.2),b?lerp(3,10,easeIO(k(1,.2,.9))):lerp(7,3,easeIO(k(0,.8,.9))),b?'sabun':'cuka');lblS('ASAM',215,500,'#e03131',k(0,'@2',.5),46);lblS('netral',540,500,'#2b8a3e',k(0,'@4',.5),40);lblS('BASA',865,500,'#5f3dc4',k(1,'@3',.5),46);
   const dA=k(0,'@9',1.1),dB=k(1,'@10',1.1);lakmusV(300,770+dA*70,k(0,'@7',.5),'#4c6ef5','#f03e3e',dA);gelasPiala(300,980,1.15,'rgba(255,224,102,.62)',k(0,0,.5));txt('cuka',300,1215,52,NV,k(0,0,.5),'center',900);
   if(b){lakmusV(780,770+dB*70,k(1,'@8',.5),'#f03e3e','#4c6ef5',dB);gelasPiala(780,980,1.15,'rgba(177,151,252,.6)',k(1,0,.5));for(let i=0;i<7;i++)fcirc(690+i*30,930-(i%3)*12,20+(i%3)*6,'rgba(255,255,255,.75)','#b197fc',3);txt('air sabun',780,1215,52,NV,k(1,0,.5),'center',900)}}},
 {label:'Saling menetralkan',beats:[
  {say:'Kalau asam bertemu basa, atomnya [bertukar pasangan].',uli:'ide',min:6,fx:[['pop','@1'],['pop','@3'],['whoosh','@5']]},
  {say:'Hasilnya [garam] dan [air]. Namanya reaksi [netralisasi].',uli:'baca',min:6,fx:[['pop','@1'],['pop','@3'],['ding','@6']]},
  {say:'Obat maag juga begitu: basa lembut yang menetralkan [asam lambung].',uli:'ide',min:6,fx:[['drip','@5']]}],
  draw(k,t){bgKimia();const z=k(2,0,.5);if(z<=0){const m=k(0,'@5',1.8);const S=molDraw('netral',m,t,ease(k(0,.1,.6)));const o=1-clamp(m*4);const A=ion(S,1,.75),B=ion(S,3,-.72);lblS('asam (HCl)',A[0]-40,A[1]-10,'#e03131',k(0,'@1',.5)*o,46);lblS('basa (NaOH)',B[0]-60,B[1]+20,'#5f3dc4',k(0,'@3',.5)*o,46);const C=ion(S,1,.72),D=ion(S,3,-.95);lblS('garam (NaCl)',C[0]-90,C[1]-10,'#2b8a3e',k(1,'@1',.5),48);lblS('air (H₂O)',D[0],D[1]+10,'#1c7ed6',k(1,'@3',.5),48);stampV(325,1150,'NETRALISASI','#0b7285',k(1,'@6',.5),60)}
   else{const c=easeIO(k(2,'@5',2));popAt(z,540,800,()=>{g.beginPath();g.moveTo(-70,-330);g.bezierCurveTo(-60,-200,-90,-190,-60,-150);g.bezierCurveTo(20,-250,300,-190,290,60);g.bezierCurveTo(280,280,40,330,-120,250);g.bezierCurveTo(-190,215,-220,250,-300,250);g.lineTo(-300,170);g.bezierCurveTo(-190,170,-150,120,-150,20);g.bezierCurveTo(-150,-80,-160,-200,-150,-330);g.closePath();g.fillStyle='#ffc9c9';g.fill();stroke('#e8787c',12);g.stroke();g.save();g.clip();g.fillStyle=btMix('#ffa94d','#8ce99a',c);const wv=j=>40+Math.sin(j*.04+t*3)*9;g.beginPath();g.moveTo(-320,340);for(let j=-320;j<=320;j+=20)g.lineTo(j,wv(j));g.lineTo(320,340);g.fill();for(let i=0;i<9;i++){const u=(t*.4+i*.21)%1;fcirc(-90+hash(i)*330,250-u*200,9+hash(i*3)*10,'rgba(255,255,255,.6)',null)}g.restore()});const f=k(2,'@3',1);if(f>0&&f<1||c<.25&&f>0)popAt(1,lerp(420,560,f),lerp(330,830,easeIO(f)),()=>{frect(-62,-34,124,68,34,'#fff','#adb5bd',6);frect(-4,-34,8,68,2,'#ced4da',null)});phBar(330,k(2,.2,.8),lerp(2,5,c),'lambung');lblS(c>.7?'asam berkurang':'terlalu asam',540,1215,c>.7?'#2b8a3e':'#e8590c',1,52)}}},
 {label:'Panas atau dingin?',beats:[
  {say:'Api unggun [melepaskan] kalor ke sekitarnya. Itu reaksi [eksoterm].',uli:'baca',min:6.5,fx:[['heat',.1,1],['ding','@8']]},
  {say:'Soda kue dan cuka malah terasa dingin, karena [menyerap] kalor. Itu [endoterm].',uli:'ide',min:7.5,fx:[['cool','@5'],['ding','@10']]}],
  draw(k,t){bgKimia();const b=k(1,0,.5);g.save();g.translate(0,-b*0);g.globalAlpha=1;apiV(lerp(540,280,easeIO(b)),lerp(800,720,easeIO(b)),lerp(1.35,.85,easeIO(b)),t);g.restore();const X=lerp(540,280,easeIO(b)),Y=lerp(740,680,easeIO(b)),z=lerp(1,.68,easeIO(b));panahKalor(X,Y,9,true,t,'#f03e3e',k(0,'@2',.5),230*z,370*z);lblS('EKSOTERM|kalor keluar',X,lerp(1150,1060,easeIO(b)),'#e03131',k(0,'@8',.5),lerp(58,46,b));
   if(b>0){gelasPiala(790,690,1.05,'rgba(255,236,153,.75)',b);for(let i=0;i<16;i++){const u=(t*.7+i*.17)%1;fcirc(790+(hash(i)-.5)*220,650-u*110,16+hash(i*2)*16,'#fff','#ced4da',3)}panahKalor(790,680,9,false,t,'#339af0',k(1,'@8',.5),165,270);lblS('ENDOTERM|kalor masuk',790,1060,'#1c7ed6',k(1,'@10',.5),46)}}},
 {label:'Biar cepat',beats:[
  {say:'Zat baru terbentuk kalau partikelnya [bertabrakan].',uli:'teropong',min:5.5,fx:[['pop','@5']]},
  {say:'Suhu [dinaikkan], partikel melesat lebih cepat dan lebih sering bertabrakan.',uli:'ide',min:7,fx:[['heat','@1',1]]},
  {say:'Jadi [laju reaksi] makin cepat. Serbuk halus dan katalis juga mempercepatnya.',uli:'baca',min:7.5,fx:[['ding','@1'],['pop','@5'],['pop','@8']]}],
  draw(k,t){bgKimia();const tt=sejak('kotak',k(0,.3,.05)>0),S=kotakDraw(tt);const a=V3D.proj(S,[0,1.95,0],RS),b=V3D.proj(S,[0,0,0],RS),c=V3D.proj(S,[0,-1.58,0],RS);lblS('dingin · zat baru: '+S.B[0].n,540,a[1]-10,'#1c7ed6',k(0,.4,.5),44);lblS('panas · zat baru: '+S.B[1].n,540,c[1]+16,'#e03131',k(0,.4,.5),44);}},
 {label:'Ringkasan',beats:[
  {say:'Reaksi kimia menyusun ulang [atom] menjadi zat baru.',uli:'baca',min:5.5,fx:[['ding','@4']]},
  {say:'Tantangan! Lakmus merah berubah jadi biru. Larutannya asam atau [basa]?',uli:'sorak',min:7,fx:[['tada',0],['drip','@4']]}],
  draw(k,t){bgKimia();const b=k(1,0,.4);if(b<=0)[['pH < 7','asam · lakmus jadi merah','#e03131'],['pH > 7','basa · lakmus jadi biru','#5f3dc4'],['asam + basa','garam + air','#2b8a3e'],['kalor keluar / masuk','eksoterm / endoterm','#e8590c'],['suhu naik','reaksi makin cepat','#1c7ed6']].forEach(([a,c,col],i)=>popAt(k(0,.2+i*.6,.5),540,340+i*190,()=>{frect(-440,-76,880,152,34,'#fff',col,7);txt(a,0,-10,50,col,1,'center',900);txt(c,0,50,42,NV,1,'center',800)}));
   else{frect(130,290,820,200,40,'#fff','#e8590c',8);txt('TANTANGAN!',540,425,96,'#e8590c',b,'center',900);const d=k(1,'@4',1.2);lakmusV(540,740+d*80,b,'#f03e3e','#4c6ef5',d);gelasPiala(540,960,1.25,'rgba(206,212,218,.75)',b);txt('?',540,1010,120,NV,b,'center',900);lblS('asam',250,1200,'#e03131',k(1,'@7',.5),60);lblS('basa',830,1200,'#5f3dc4',k(1,'@9',.5),60)}}}]};
/* ===== dunia9: kok bisa satu ponsel dibuat banyak negara? (kerja sama dunia, ASEAN, PBB, isu global) 3D ===== */
const A5=['Indonesia','Malaysia','Singapura','Thailand','Filipina'],A6=['Brunei','Vietnam','Laos','Myanmar','Kamboja','Timor-Leste'];
function dunia3(){return V3D.get('dunia9',S=>{const T=V3D.THREE,G=new T.Group();S.scene.add(G);G.add(V3D.planetMesh('bumi',1.4));const at=new T.Mesh(new T.SphereGeometry(1.5,48,32),new T.MeshBasicMaterial({color:0x4dabf7,transparent:true,opacity:.16,side:T.BackSide,depthWrite:false}));G.add(at);
  const pn=V3D.aseanPatch(1.406);G.add(pn.m);const VN=[106,20.8],AR=[[[127.6,36.4],0x74c0fc],[[138,36],0xff8787],[[122,-3.6],0xffd43b]].map(([p,c])=>{const b=V3D.busur(p,VN,1.41,c,.014,.34);G.add(b.root);return b});
  const pt=V3D.NEGARA,geo=new T.BufferGeometry(),P=[];pt.forEach(([x,y])=>{const v=V3D.lonlat(x,y,1.418);P.push(v.x,v.y,v.z)});geo.setAttribute('position',new T.Float32BufferAttribute(P,3));const dots=new T.Points(geo,new T.PointsMaterial({color:0xffe066,size:.085,map:V3D.dotTex(),transparent:true,depthWrite:false}));G.add(dots);
  const LK=[];for(let i=0;i<26;i++){const a=pt[Math.floor(hash(i*3.1)*pt.length)],b=pt[Math.floor(hash(i*7.7+1)*pt.length)];if(Math.hypot(a[0]-b[0],a[1]-b[1])<18||Math.abs(a[0]-b[0])>110)continue;const c=V3D.busur(a,b,1.41,0xffe066,.006,.3);G.add(c.root);LK.push(c)}
  const hot=new T.Mesh(new T.SphereGeometry(1.425,48,32),new T.MeshBasicMaterial({color:0xff3b1f,transparent:true,opacity:0,depthWrite:false}));G.add(hot);return{T,G,pn,AR,dots,LK,hot}})}
/* menghadapkan bujur L & lintang B ke kamera */
function duniaView(S,L,B,d,o={}){S.G.rotation.y=-(90+L)*Math.PI/180;S.dots.visible=!!o.dots;S.dots.material.opacity=o.dots||0;S.LK.forEach((c,i)=>c.set(o.link?clamp(o.link*6-i*.2):0,o.link?((S0t()*.35+i*.17)%1):-1));S.AR.forEach((c,i)=>c.set(o.ar?clamp(o.ar*3-i*.7):0,o.ar?((S0t()*.45+i*.33)%1):-1));S.hot.material.opacity=o.hot||0;S.pn.set(o.as||{},o.col||{});V3D.orbit(S,0,B,d,o.tg||[0,0,0]);d3f(S)}
/* tempel gambar 3D dengan tepi atas-bawah memudar, supaya tidak ada garis potong */
let D3F=null;function d3f(S){const e=V3D.render(S),c=D3F||(D3F=document.createElement('canvas'));if(c.width!==e.width){c.width=e.width;c.height=e.height}const q=c.getContext('2d'),h=c.height;q.globalCompositeOperation='source-over';q.clearRect(0,0,c.width,h);q.drawImage(e,0,0);q.globalCompositeOperation='destination-in';const m=q.createLinearGradient(0,0,0,h);[[0,0],[.13,1],[.84,1],[1,0]].forEach(([o,a])=>m.addColorStop(o,`rgba(0,0,0,${a})`));q.fillStyle=m;q.fillRect(0,0,c.width,h);g.drawImage(c,RS[0],RS[1],RS[2],RS[3])}
function duniaP(S,lon,lat,r=1.42){const v=V3D.lonlat(lon,lat,r);S.scene.updateMatrixWorld(true);S.G.localToWorld(v);const f=v.clone().normalize().dot(S.cam.position.clone().normalize());const q=V3D.proj(S,[v.x,v.y,v.z],RS);return{x:q[0],y:q[1],on:f>.2}}
function ponsel3(){return V3D.get('ponsel',S=>{const T=V3D.THREE,G=new T.Group();S.scene.add(G);const rb=(w,h,d,r,c,o={})=>{const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:3}),new T.MeshPhysicalMaterial(Object.assign({color:c,roughness:.35,clearcoat:.5},o)));return m};
  const cv=document.createElement('canvas');cv.width=256;cv.height=512;const c=cv.getContext('2d');const gr=c.createLinearGradient(0,0,256,512);gr.addColorStop(0,'#4263eb');gr.addColorStop(1,'#22b8cf');c.fillStyle=gr;c.fillRect(0,0,256,512);['#ffd43b','#ff8787','#8ce99a','#fff','#b197fc','#ffa94d','#74c0fc','#63e6be'].forEach((q,i)=>{c.fillStyle=q;c.beginPath();c.roundRect(28+(i%3)*72,190+Math.floor(i/3)*76,54,54,14);c.fill()});c.fillStyle='#fff';c.font='900 64px sans-serif';c.textAlign='center';c.fillText('09.41',128,110);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
  const layar=new T.Group();layar.add(rb(1.22,2.42,.05,.16,0x1b1e2b));const f=new T.Mesh(new T.PlaneGeometry(1.1,2.28),new T.MeshBasicMaterial({map:tx}));f.position.z=.068;layar.add(f);
  const papan=rb(1.05,.8,.05,.05,0x2f9e44);papan.position.y=.7;const PG=new T.Group();PG.add(papan);[[-.25,.72,.3],[.22,.86,.2],[.24,.55,.22]].forEach(([x,y,w])=>{const m=new T.Mesh(new T.BoxGeometry(w,w,.05),new T.MeshStandardMaterial({color:0x212529}));m.position.set(x,y,.09);PG.add(m)});
  const bat=new T.Group();const bb=rb(.92,1.25,.1,.06,0xffd43b);bb.position.y=-.45;bat.add(bb);const kam=new T.Group();[[-.3,.95],[-.3,.62]].forEach(([x,y])=>{const o=new T.Mesh(new T.CylinderGeometry(.13,.13,.1,32),new T.MeshStandardMaterial({color:0x343a40,metalness:.6,roughness:.3}));o.rotation.x=Math.PI/2;o.position.set(-x,y,0);const l=new T.Mesh(new T.SphereGeometry(.08,24,16),new T.MeshPhysicalMaterial({color:0x5c7cfa,clearcoat:1,roughness:.1}));l.scale.z=.4;l.position.set(-x,y,-.05);kam.add(o,l)});const tut=rb(1.22,2.42,.05,.16,0x7048e8);G.add(layar,PG,bat,kam,tut);return{G,L:[layar,PG,bat,kam,tut]}})}
function ponselDraw(e,az,sc=1){const S=ponsel3();[.1,.02,-.06,-.14,-.12].forEach((z,i)=>S.L[i].position.z=z+[1.5,.62,-.1,-.75,-1.5][i]*e);S.G.scale.setScalar(Math.max(.001,sc));V3D.orbit(S,az,lerp(8,16,e),lerp(8,10.4,e));d3s(S);S.scene.updateMatrixWorld(true);return(i,x,y,z=0)=>{const v=new V3D.THREE.Vector3(x,y,z);S.L[i].localToWorld(v);return V3D.proj(S,[v.x,v.y,v.z],RS)}}
const garisL=(a,x,y,p,c)=>{if(p<=0)return;line(a[0],a[1],x,y,p,c,6);fcirc(a[0],a[1],11,'#fff',c,5)};
function kartuBadan(n,sub,col,p,fn,t){popAt(p,540,740,()=>{frect(-400,-420,800,840,60,'rgba(0,0,0,.3)',null);frect(-400,-432,800,840,60,LGa(0,-432,0,408,[[0,'#ffffff'],[1,'#f1f3f5']]),col,12);frect(-400,-432,800,170,60,col,null);g.fillStyle=col;g.fillRect(-400,-330,800,68);txt(n,0,-306,118,'#fff',1,'center',900);fn();txt(sub,0,352,58,NV,1,'center',900)})}
function candiV(x,y,s){g.save();g.translate(x,y);g.scale(s,s);[[150,0,300,40],[122,-38,244,40],[94,-76,188,40]].forEach(([a,b,w,h],i)=>frect(-a,b,w,h,6,['#868e96','#adb5bd','#868e96'][i],'#495057',5));g.beginPath();g.moveTo(-66,-76);g.bezierCurveTo(-70,-150,-34,-176,0,-178);g.bezierCurveTo(34,-176,70,-150,66,-76);g.closePath();g.fillStyle='#ced4da';g.fill();stroke('#495057',5);g.stroke();frect(-13,-232,26,58,8,'#adb5bd','#495057',5);g.restore()}
function bukuV(x,y,s){g.save();g.translate(x,y);g.scale(s,s);[-1,1].forEach(d=>{g.beginPath();g.moveTo(0,-60);g.bezierCurveTo(d*50,-96,d*110,-92,d*150,-70);g.lineTo(d*150,66);g.bezierCurveTo(d*110,44,d*50,40,0,76);g.closePath();g.fillStyle='#fff';g.fill();stroke('#1c7ed6',9);g.stroke();for(let i=0;i<4;i++)line(d*34,-34+i*26,d*122,-46+i*26,1,'#a5d8ff',7)});g.restore()}
VIDS.dunia9={need3d:true,title:'Kok Bisa Satu Ponsel Dibuat Banyak Negara?',sub:'IPS · Kelas 9 · 3D',uli:'teropong',music:'sains',theme:'cinema',cap:'chunk',audio:'vid/dunia9/',unit:{c:'k9',s:'ips',t:'Kerja sama dunia'},scenes:[
 {label:'Satu ponsel',beats:[
  {say:'Satu ponsel ternyata dibuat oleh [banyak negara]. Kok bisa?',uli:'hmm',min:5.5,fx:[['pop',0],['slide','@4',.8],['hmm','@7']]},
  {say:'Misalnya, layarnya dari [Korea Selatan], kameranya dari [Jepang], dan nikel baterainya dari [Indonesia].',uli:'teropong',min:8.5,fx:[['pop','@1'],['pop','@5'],['pop','@8']]}],
  draw(k,t){starfield(t);const e=easeIO(k(0,'@4',1.4));const P=ponselDraw(e,lerp(-18,-58,e)+Math.sin(t*.6)*3,ease(k(0,0,.6)));const a=k(1,'@1',.5),b=k(1,'@5',.5),c=k(1,'@8',.5);if(a>0){const q=P(0,.1,-.8);garisL(q,820,1130,a,'#339af0');lblS('layar|Korea Selatan',820,1180,'#1c7ed6',a,44)}if(b>0){const q=P(3,.3,.95);garisL(q,240,380,b,'#f03e3e');lblS('kamera|Jepang',240,345,'#e03131',b,44)}if(c>0){const q=P(2,-.2,-.9);garisL(q,330,1180,c,'#f59f00');lblS('nikel baterai|Indonesia',330,1225,'#e67700',c,44)}qmark(870,360,150,k(0,'@7',.5)*(1-k(1,0,.3)),t,'#ffd43b')}},
 {label:'Saling butuh',beats:[
  {say:'Semua bagian dikirim, lalu dirakit, misalnya di [Vietnam].',uli:'teropong',min:6,fx:[['whoosh','@2'],['ding','@7']]},
  {say:'Tidak ada negara yang punya segalanya. Karena itu mereka [bekerja sama].',uli:'ide',min:6.5,fx:[['ding','@9']]}],
  draw(k,t){starfield(t);const S=dunia3();duniaView(S,118+Math.sin(t*.4)*4,16,7.2,{ar:k(0,'@1',2.4)});[[127.6,36.4,'Korea Selatan','#1c7ed6',-170,-50,.1],[138,36,'Jepang','#e03131',130,-34,.4],[122,-3.6,'Indonesia','#e67700',120,66,.7]].forEach(([a,b,n,c,dx,dy,w])=>{const q=duniaP(S,a,b);if(q.on)lblS(n,q.x+dx,q.y+dy,c,k(0,w,.5),40)});const v=duniaP(S,106,20.8);lblS('Vietnam: dirakit',v.x-150,v.y+70,'#2b8a3e',k(0,'@7',.5),42);stampV(540,1210,'KERJA SAMA','#2b8a3e',k(1,'@9',.5),88)}},
 {label:'ASEAN',beats:[
  {say:'Negara-negara tetangga kita bergabung dalam [ASEAN], organisasi negara Asia Tenggara.',uli:'baca',min:7,fx:[['whoosh',.2],['ding','@5']]},
  {say:'Didirikan tahun 1967 oleh [lima] negara: Indonesia, Malaysia, Singapura, Thailand, dan Filipina.',uli:'baca',min:9,fx:[['ding','@4'],['pop','@6'],['pop','@7'],['pop','@8'],['pop','@9'],['pop','@11']]},
  {say:'Sekarang anggotanya [sebelas]. Yang terbaru, Timor Leste, bergabung tahun 2025.',uli:'ide',min:7.5,fx:[['sparkle','@2'],['ding','@5']]}],
  draw(k,t){starfield(t);const S=dunia3(),z=easeIO(k(0,.1,1.8));const as={},col={};const w5=['@6','@7','@8','@9','@11'];A5.forEach((n,i)=>as[n]=+k(1,w5[i],.4).toFixed(2));A6.forEach((n,i)=>{as[n]=+(n==='Timor-Leste'?k(2,'@5',.4):k(2,.4+i*.25,.4)).toFixed(2);col[n]=n==='Timor-Leste'?'#ff6b6b':'#8ce99a'});
   duniaView(S,lerp(118,113.5,z)+Math.sin(t*.35)*1.2,lerp(16,8,z),lerp(7.2,4.15,z),{as,col,tg:[0,lerp(0,.12,z),0]});const nm=(n,p,dx=0,dy=0,sz=34)=>{const c=V3D.ACEN[n],q=duniaP(S,c[0],c[1]);lblS(n,q.x+dx,q.y+dy,A5.includes(n)?'#c26a00':n==='Timor-Leste'?'#e03131':'#2b8a3e',p,sz)};
   A5.forEach((n,i)=>nm(n,k(1,w5[i],.4),...({Malaysia:[-120,-6],Singapura:[-110,64],Filipina:[60,0],Thailand:[-14,14]}[n]||[0,6])));A6.forEach((n,i)=>nm(n,n==='Timor-Leste'?k(2,'@5',.4):k(2,.4+i*.25,.4),...({Brunei:[60,-46],Vietnam:[80,-10],Laos:[30,-24],Kamboja:[20,24],Myanmar:[-30,0],'Timor-Leste':[30,64]}[n]),n==='Timor-Leste'?42:30));
   lblS('ASEAN',540,300,'#1c7ed6',k(0,'@5',.5),92);lblS('1967 · 5 negara',540,425,'#c26a00',k(1,'@4',.5)*(1-k(2,0,.3)),52);lblS('11 negara',540,425,'#2b8a3e',k(2,'@2',.5),60)}},
 {label:'PBB',beats:[
  {say:'Untuk seluruh dunia ada [PBB], Perserikatan Bangsa-Bangsa.',uli:'baca',min:5.5,fx:[['ding','@4']]},
  {say:'Anggotanya seratus sembilan puluh tiga negara. Tujuan utamanya menjaga [perdamaian] dunia.',uli:'baca',min:8,fx:[['sparkle','@1'],['ding','@9']]}],
  draw(k,t){starfield(t);const S=dunia3();duniaView(S,125-sejak('pbb',true)*13,14,7.4,{dots:Math.max(.001,k(0,.3,1)),link:k(1,'@1',2.5)});lblS('PBB',540,300,'#1c7ed6',k(0,'@4',.5),100);lblS('193 negara anggota',540,1190,'#c26a00',k(1,'@1',.5)*(1-k(1,'@9',.3)),54);lblS('menjaga perdamaian',540,1190,'#2b8a3e',k(1,'@9',.5),60)}},
 {label:'Badan khusus',beats:[
  {say:'PBB punya badan khusus. [UNICEF] membantu anak-anak.',uli:'baca',min:5.5,fx:[['pop','@4']]},
  {say:'[UNESCO] mengurus pendidikan dan kebudayaan, termasuk warisan dunia seperti Borobudur.',uli:'baca',min:7.5,fx:[['pop','@0'],['ding','@7']]},
  {say:'[WHO] menjaga kesehatan dunia, misalnya saat ada wabah.',uli:'baca',min:5.5,fx:[['pop','@0'],['ding','@2']]}],
  draw(k,t){starfield(t);const a=k(1,0,.5),b=k(2,0,.5);if(b>0)kartuBadan('WHO','kesehatan','#2b8a3e',b,()=>{const s=1+.05*Math.sin(t*4);g.save();g.translate(0,10);g.scale(s,s);frect(-150,-52,300,104,24,'#40c057',null);frect(-52,-150,104,300,24,'#40c057',null);g.restore();const P=[[-200,10],[-90,10],[-60,-50],[-20,80],[20,-70],[50,10],[200,10]];poly(P,k(2,.4,1.2),'#fff',14)},t);
   else if(a>0)kartuBadan('UNESCO','pendidikan & kebudayaan','#1c7ed6',a,()=>{bukuV(-190,20,1.05);candiV(180,70,k(1,'@7',.5)>0?1.05:.95)},t);
   else kartuBadan('UNICEF','anak-anak','#1098ad',k(0,'@4',.5),()=>{balonV(-170,0,1.5,'#ff8787',t,1);balonV(170,-10,1.5,'#ffd43b',t+1,1);benda('bola',0,120,1.1)},t);
   if(k(0,'@4',.01)<=0)lblS('badan-badan PBB',540,700,'#1c7ed6',k(0,.2,.5),70)}},
 {label:'Isu global',beats:[
  {say:'Ada masalah yang tidak mengenal batas negara, seperti [perubahan iklim].',uli:'hmm',min:7,fx:[['heat','@8',1.2]]},
  {say:'Terjadi di seluruh dunia, tapi dirasakan di [sekitar kita]: laut naik, cuaca tak menentu.',uli:'hmm',min:8,fx:[['whoosh','@4'],['bubble','@9']]},
  {say:'Itulah [isu global]. Tidak bisa diselesaikan sendirian!',uli:'ide',min:5,fx:[['ding','@2']]}],
  draw(k,t){starfield(t);const S=dunia3(),z=easeIO(k(1,'@4',1.3)),bk=easeIO(k(2,0,1));const sh=z*(1-bk);if(sh<1){const u=k(0,'@7',1.8);duniaView(S,lerp(20+t*14,110,easeIO(k(1,0,1.4))),8,lerp(7.4,3.4,sh),{hot:.42*u*(.8+.2*Math.sin(t*3)),link:bk});lblS('perubahan iklim',540,300,'#e03131',k(0,'@7',.5)*(1-z),64)}
   if(sh>0){g.save();g.globalAlpha=clamp(sh*1.6-.4);g.fillStyle=LGa(0,0,0,1920,[[0,'#ffd8a8'],[.45,'#ffe8cc'],[1,'#a5d8ff']]);g.fillRect(0,0,1080,1920);fcirc(880,500,90,'#ff922b',null);fcirc(880,500,130,'rgba(255,146,43,.25)',null);g.fillStyle='#e0b070';g.beginPath();g.moveTo(0,1010);g.quadraticCurveTo(540,900,1080,1010);g.lineTo(1080,1920);g.lineTo(0,1920);g.fill();rumahV(300,840,1.35,1);rumahV(740,850,1.2,1);const w=1130-190*easeIO(k(1,'@9',2.4));[['rgba(34,139,230,.75)',0],['rgba(28,126,214,.85)',46]].forEach(([c,o],q)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,1920);for(let x=0;x<=1080;x+=30)g.lineTo(x,w+o+Math.sin(x*.012+t*(2+q)+q)*14);g.lineTo(1080,1920);g.fill()});g.restore();lblS('dirasakan di sekitar kita',540,320,'#1c7ed6',k(1,'@7',.5)*(1-bk),54)}
   lblS('ISU GLOBAL',540,300,'#e03131',k(2,'@1',.5),84);lblS('diatasi bersama',540,1200,'#2b8a3e',k(2,'@5',.5),62)}},
 {label:'Ringkasan',beats:[
  {say:'Jadi, negara bekerja sama karena [saling membutuhkan], dari tetangga sampai seluruh dunia.',uli:'baca',min:7,fx:[['ding','@5']]},
  {say:'Tantangan! Badan PBB untuk pendidikan dan kebudayaan itu [UNICEF] atau UNESCO?',uli:'sorak',min:7,fx:[['tada',0],['hmm','@8']]}],
  draw(k,t){starfield(t);const b=k(1,0,.4);if(b<=0)[['ASEAN','11 negara Asia Tenggara','#c26a00'],['PBB','193 negara, menjaga perdamaian','#1c7ed6'],['UNICEF','anak-anak','#1098ad'],['UNESCO','pendidikan & kebudayaan','#1c7ed6'],['WHO','kesehatan','#2b8a3e']].forEach(([a,c,col],i)=>popAt(k(0,.2+i*.7,.5),540,340+i*190,()=>{frect(-440,-76,880,152,34,'#fff',col,7);txt(a,0,-8,56,col,1,'center',900);txt(c,0,50,42,NV,1,'center',800)}));
   else{frect(130,290,820,200,40,'#fff','#e8590c',8);txt('TANTANGAN!',540,425,96,'#e8590c',b,'center',900);bukuV(330,800,1.2*b);candiV(750,860,1.2*b);lblS('UNICEF',310,1140,'#1098ad',k(1,'@8',.5),64);lblS('UNESCO',770,1140,'#1c7ed6',k(1,'@10',.5),64)}}}]};
/* ===== pasif9: kok bisa kalimat dibalik, artinya tetap sama? (passive voice) balok kata 3D ===== */
function bgRimba(t){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#fff3bf'],[.32,'#d8f5a2'],[.7,'#69db7c'],[1,'#1b6e3a']]);g.fillRect(0,0,1080,1920);
 [[1010,'rgba(140,210,150,.55)',150,9,0],[1150,'rgba(70,165,95,.65)',210,7,.4],[1330,'rgba(35,115,62,.8)',290,6,.8]].forEach(([y,c,h,n,o],q)=>{const dx=Math.sin(t*.12+q)*(8+q*9);g.fillStyle=c;for(let i=-1;i<=n;i++){const x=(i+.5+o*.5)*1080/n+dx+hash(i*3+q)*50,H=h*(.75+hash(i*7+q)*.6),w=H*.42;for(let j=0;j<3;j++){const yy=y-H*.28*j;g.beginPath();g.moveTo(x,yy-H*.62);g.quadraticCurveTo(x+w*(1-j*.2)*.35,yy-H*.2,x+w*(1-j*.2),yy);g.lineTo(x-w*(1-j*.2),yy);g.quadraticCurveTo(x-w*(1-j*.2)*.35,yy-H*.2,x,yy-H*.62);g.fill()}}g.fillRect(0,y-2,1080,1920-y)});
 g.globalAlpha=.16;g.fillStyle='#fff';for(let i=0;i<4;i++){const x=170+i*250+Math.sin(t*.2+i)*24;g.beginPath();g.moveTo(x,0);g.lineTo(x+70,0);g.lineTo(x-130,1200);g.lineTo(x-300,1200);g.fill()}g.restore();
 for(let i=0;i<5;i++){const u=(t*.035+i*.21)%1;buluV(120+i*215+Math.sin(t*.9+i*2)*50,-80+u*1500,.42,Math.sin(t*.8+i)*.7+.6,['#74c0fc','#ffa8a8','#ffd43b','#b197fc','#ffc078'][i],.55)}}
function buluV(x,y,s,r,c,a=1){g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(r);g.scale(s,s);g.beginPath();g.moveTo(0,130);g.bezierCurveTo(-78,60,-66,-70,0,-140);g.bezierCurveTo(66,-70,78,60,0,130);g.fillStyle=c;g.fill();stroke('rgba(255,255,255,.55)',5);for(let i=-3;i<=3;i++){g.beginPath();g.moveTo(0,i*26+34);g.lineTo(-40,i*26-2);g.moveTo(0,i*26+34);g.lineTo(40,i*26-2);g.stroke()}stroke('#fff',9);g.beginPath();g.moveTo(0,-128);g.lineTo(0,184);g.stroke();g.restore()}
function sarangV(x,y,s,p,t=0){popAt(p,x,y,()=>{g.scale(s,s);[[-62,-52],[0,-66],[62,-52]].forEach(([a,b],i)=>{g.save();g.translate(a,b);g.rotate((i-1)*.16);g.beginPath();g.ellipse(0,0,44,58,0,0,TAU);g.fillStyle=RGa(-14,-18,4,66,[[0,'#ffffff'],[1,'#c5e3f6']]);g.fill();stroke('#74a9c9',5);g.stroke();g.restore()});g.beginPath();g.moveTo(-160,-46);g.quadraticCurveTo(-140,90,0,92);g.quadraticCurveTo(140,90,160,-46);g.quadraticCurveTo(0,24,-160,-46);g.fillStyle='#a0683c';g.fill();for(let i=0;i<26;i++){const a=hash(i*3)*260-130,b=hash(i*5)*96-26;if(b<-20+Math.abs(a)*.02)continue;stroke(['#7a4a24','#c48a55','#8f5b30'][i%3],6);g.beginPath();g.moveTo(a-46,b+(hash(i)-.5)*22);g.quadraticCurveTo(a,b+12,a+46,b-(hash(i*2)-.5)*22);g.stroke()}})}
/* balok kata: sisi depan & sisi atas; diputar 90° untuk menampilkan sisi kedua. *kata* = kuning, "|" = arti kecil */
function katTex(tx,col){const c=document.createElement('canvas');c.width=1024;c.height=232;const q=c.getContext('2d');q.fillStyle=col;q.fillRect(0,0,1024,232);const gr=q.createLinearGradient(0,0,0,232);gr.addColorStop(0,'rgba(255,255,255,.32)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,0,0,.14)');q.fillStyle=gr;q.fillRect(0,0,1024,232);q.strokeStyle='rgba(255,255,255,.85)';q.lineWidth=12;q.strokeRect(14,14,996,204);const[m,sub]=tx.split('|');const P=m.split('*').map((s,i)=>[s,i%2]).filter(a=>a[0]);let fs=sub?104:128;q.textBaseline='middle';do{q.font=`900 ${fs}px Nunito, sans-serif`;fs-=4}while(P.reduce((a,b)=>a+q.measureText(b[0]).width,0)>930);let x=512-P.reduce((a,b)=>a+q.measureText(b[0]).width,0)/2;const y=sub?92:122;P.forEach(([s,k])=>{q.lineWidth=10;q.lineJoin='round';q.strokeStyle='rgba(0,0,0,.28)';q.strokeText(s,x,y);q.fillStyle=k?'#ffe066':'#fff';q.fillText(s,x,y);x+=q.measureText(s).width});if(sub){q.font='800 52px Nunito, sans-serif';q.textAlign='center';q.fillStyle='rgba(255,255,255,.95)';q.fillText(sub,512,176)}const t=new V3D.THREE.CanvasTexture(c);t.colorSpace=V3D.THREE.SRGBColorSpace;t.anisotropy=8;return t}
const KC={biru:'#1c7ed6',merah:'#e03131',hijau:'#2b8a3e',ungu:'#7048e8',oranye:'#e8590c',abu:'#495057'};
function balok3(){return V3D.get('balokKata',S=>({M:{}}))}
/* L = [{f:[sisi1,sisi2], c:[warna1,warna2], y, x, z, r (0..1 putaran), s, o}] */
function balokDraw(L,az=0,el=9,d=8.2){const S=balok3(),T=V3D.THREE,W=2.75,H=.62;Object.values(S.M).forEach(m=>m.visible=false);L.forEach((b,i)=>{const f2=b.f[1]||b.f[0],c1=KC[b.c[0]],c2=KC[b.c[1]||b.c[0]],key=i+b.f[0]+f2+c1+c2;const fr=document.fonts.check('900 40px Nunito');if(!fr&&!S.fl){S.fl=1;document.fonts.load('900 40px Nunito').catch(()=>{})}let m=S.M[key];if(m&&m.userData.fr!==fr){S.scene.remove(m);m=null}if(!m){const tm=(x,c)=>{const q=katTex(x,c);return new T.MeshStandardMaterial({map:q,emissive:0xffffff,emissiveMap:q,emissiveIntensity:.34,roughness:.5})};const sd=new T.MeshStandardMaterial({color:c1,roughness:.5});m=new T.Mesh(new T.BoxGeometry(W,H,H),[sd,sd,tm(f2,c2),sd,tm(b.f[0],c1),sd]);m.userData.fr=fr;m.material.forEach(q=>q.transparent=true);S.scene.add(m);S.M[key]=m}m.visible=(b.s==null?1:b.s)>.01&&(b.o==null||b.o>.01);m.position.set(b.x||0,b.y,b.z||0);m.rotation.set((b.r||0)*Math.PI/2,0,b.t||0);m.scale.setScalar(Math.max(.001,b.s==null?1:b.s));m.material.forEach(q=>q.opacity=b.o==null?1:b.o)});
 V3D.orbit(S,az,el,d);d3s(S);return(x,y,z=.31)=>V3D.proj(S,[x,y,z],RS)}
const BY=[.98,.18,-.62];
/* kalimat aktif → pasif. a = objek naik, b = kata kerja berputar, c = pelaku turun */
function aktifPasif(o,a,b,c,ex={}){const A=easeIO(a),B=easeIO(b),C=easeIO(c),dp=v=>Math.sin(Math.PI*v);const yS=lerp(BY[0],BY[2],Math.max(A,C)),yO=lerp(BY[2],BY[0],A);return[{f:[o.s,o.s2],c:['biru','biru'],y:yS,z:-dp(c>0&&a>=1?0:A)*.9+(a>=1?dp(C)*.35:0),r:C,o:1-.68*A*(1-C),s:ex.s0==null?1:ex.s0},{f:[o.v,o.v2],c:['merah','merah'],y:BY[1]+dp(B)*.08,r:B,z:dp(B)*.35,s:ex.s1==null?1:ex.s1},{f:[o.o,o.o2],c:['hijau','hijau'],y:yO,z:dp(A)*1.1,r:A,s:ex.s2==null?1:ex.s2}]}
const KP={s:'People|orang',s2:'by people|oleh orang',v:'protect|melindungi',v2:'*are* protected|dilindungi',o:'the birds|burung-burung',o2:'The birds|burung-burung'};
VIDS.pasif9={need3d:true,title:'Kok Bisa Kalimat Dibalik, Artinya Tetap Sama?',sub:'Bahasa Inggris · Kelas 9 · 3D',uli:'baca',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/pasif9/',unit:{c:'k9',s:'eng',t:'Burung Indonesia'},scenes:[
 {label:'Dua kalimat',beats:[
  {say:'[People protect the birds]. Artinya, orang melindungi burung-burung itu.',uli:'baca',min:6,fx:[['pop','@0'],['pop','@1'],['pop','@2']]},
  {say:'Sekarang dibalik: [The birds are protected by people]. Artinya tetap sama. Kok bisa?',uli:'hmm',min:7.5,fx:[['whoosh','@1',1],['hmm','@11']]}],
  draw(k,t){bgRimba(t);const m=k(1,'@1',1.6);balokDraw(aktifPasif(KP,m,m,m,{s0:ease(k(0,'@0',.4)),s1:ease(k(0,'@1',.4)),s2:ease(k(0,'@2',.4))}),Math.sin(t*.7)*9);qmark(900,330,140,k(1,'@11',.5),t,'#e8590c');lblS(m>.5?'kalimat pasif':'kalimat aktif',540,330,m>.5?'#7048e8':'#e8590c',m>.5?clamp(m*2-1):k(0,'@4',.5),54)}},
 {label:'Siapa yang disorot?',beats:[
  {say:'Kalimat aktif menyorot [pelakunya], yaitu people.',uli:'ide',min:5,fx:[['ding','@3']]},
  {say:'Kalimat pasif menyorot yang [dikenai], yaitu the birds.',uli:'ide',min:5.5,fx:[['whoosh',0,.8],['ding','@4']]}],
  draw(k,t){bgRimba(t);const m=k(1,0,1);const L=aktifPasif(KP,m,m,m);const top=m<.5?0:2;L[top].s=1+.1*k(m<.5?0:1,m<.5?'@3':'@4',.5);const on=m<=0?k(0,'@3',.5):m>=1?k(1,'@4',.5):0;L.forEach((b,i)=>{if(i!==top)b.o=1-.62*on});const P=balokDraw(L,Math.sin(t*.7)*6);if(on>0){const q=P(0,BY[0]+.31);g.save();g.globalAlpha*=on*.4;g.fillStyle=LGa(0,150,0,q[1]+200,[[0,'rgba(255,243,191,.95)'],[1,'rgba(255,212,59,.15)']]);g.beginPath();g.moveTo(480,150);g.lineTo(600,150);g.lineTo(990,q[1]+190);g.lineTo(90,q[1]+190);g.fill();g.restore()}lblS(m<.5?'pelaku':'yang dikenai',540,310,m<.5?'#1c7ed6':'#2b8a3e',on,64)}},
 {label:'Tiga langkah',beats:[
  {say:'Langkah satu: objeknya pindah ke [depan].',uli:'hitung',min:4.8,fx:[['ding',0],['whoosh','@3',.8]]},
  {say:'Langkah dua: kata kerjanya jadi [to be] ditambah [bentuk ketiga].',uli:'hitung',min:6.5,fx:[['ding',0],['slide','@4',.8]]},
  {say:'Langkah tiga: pelakunya pindah ke belakang, setelah kata [by].',uli:'hitung',min:6,fx:[['ding',0],['whoosh','@3',.8],['pop','@8']]}],
  draw(k,t){bgRimba(t);const a=k(0,'@3',1.2),b=k(1,'@4',1.1),c=k(2,'@3',1.2);const L=aktifPasif(KP,a,b,c);balokDraw(L,Math.sin(t*.7)*7);const n=c>0||k(2,0,.3)>0?2:k(1,0,.3)>0?1:0;numTag(150,320,String(n+1),k(n,0,.4),['#2b8a3e','#e03131','#1c7ed6'][n],78);lblS(['objek ke depan','to be + V3','by + pelaku'][n],600,325,['#2b8a3e','#e03131','#1c7ed6'][n],k(n,.3,.4),60)}},
 {label:'Is atau are?',beats:[
  {say:'Kalau yang dikenai cuma satu, pakai [is]. The hornbill is protected.',uli:'baca',min:6.5,fx:[['ding','@7'],['pop','@8']]},
  {say:'Kalau banyak, pakai [are]. The birds are protected.',uli:'baca',min:5.5,fx:[['ding','@3'],['pop','@4']]},
  {say:'Kalau sudah lewat, is jadi [was] dan are jadi [were].',uli:'ide',min:5.5,fx:[['slide','@5',.6],['slide','@8',.6]]}],
  draw(k,t){bgRimba(t);const w1=k(2,'@5',.8),w2=k(2,'@8',.8),n2=k(1,0,.6);const Y=[1.28,.6,-.42,-1.1];balokDraw([{f:['The hornbill|satu burung rangkong'],c:['hijau'],y:Y[0],s:ease(k(0,.2,.4))},{f:['*is* protected','*was* protected'],c:['merah','ungu'],y:Y[1],r:easeIO(w1),s:ease(k(0,'@7',.4))},{f:['The birds|banyak burung'],c:['hijau'],y:Y[2],s:ease(n2)},{f:['*are* protected','*were* protected'],c:['merah','ungu'],y:Y[3],r:easeIO(w2),s:ease(k(1,'@3',.4))}],Math.sin(t*.7)*6,7,8.6);buluV(110,262,.6,-.5+Math.sin(t)*.1,'#ffa94d',k(0,.2,.4));lblS(w1>.5?'dulu':'sekarang',800,300,w1>.5?'#7048e8':'#e03131',1,48)}},
 {label:'Bentuk ketiga',beats:[
  {say:'Kata kerjanya selalu [bentuk ketiga], atau V3. Protect jadi protected.',uli:'baca',min:6.5,fx:[['slide','@7',.6]]},
  {say:'Ada yang tidak beraturan: see jadi [seen], find jadi [found], build jadi [built].',uli:'baca',min:7.5,fx:[['slide','@5',.6],['slide','@8',.6],['slide','@11',.6]]}],
  draw(k,t){bgRimba(t);const V=[['protect|melindungi','protect*ed*|dilindungi',k(0,'@7',.8)],['see|melihat','*seen*|dilihat',k(1,'@5',.8)],['find|menemukan','*found*|ditemukan',k(1,'@8',.8)],['build|membangun','*built*|dibangun',k(1,'@11',.8)]];balokDraw(V.map(([a,b,r],i)=>({f:[a,b],c:['oranye','ungu'],y:1.28-i*.79,r:easeIO(r),z:Math.sin(Math.PI*r)*.4,s:ease(i?k(1,.1+i*.15,.4):k(0,.2,.4))})),Math.sin(t*.7)*6,7,8.6);lblS('V1  →  V3',540,300,'#7048e8',k(0,'@4',.5),62)}},
 {label:'Tanpa by',beats:[
  {say:'The bird of paradise is found in Papua. Burung cenderawasih [ditemukan] di Papua.',uli:'baca',min:7,fx:[['pop',.2],['pop',.8],['pop',1.4]]},
  {say:'Oleh siapa? Tidak penting. Jadi [by] boleh dibuang.',uli:'ide',min:5.5,fx:[['hmm','@1'],['cut','@4'],['whoosh','@7']]}],
  draw(k,t){bgRimba(t);const f=k(1,'@4',1.3);balokDraw([{f:['The bird of paradise|burung cenderawasih'],c:['hijau'],y:1.28,s:ease(k(0,.2,.4))},{f:['*is* found|ditemukan'],c:['merah'],y:.49,s:ease(k(0,.8,.4))},{f:['in Papua|di Papua'],c:['oranye'],y:-.3,s:ease(k(0,1.4,.4))},{f:['by people|oleh orang'],c:['abu'],y:-1.09-f*f*2.6,x:f*.9,t:-f*1.1,s:ease(k(1,.1,.4)),o:1-clamp(f*1.6-.6)}],Math.sin(t*.7)*6,7,8.6);buluV(985,262,.72,.5+Math.sin(t*1.2)*.16,'#e8590c',k(0,.4,.5));buluV(925,250,.58,.1+Math.sin(t*1.2+1)*.16,'#fab005',k(0,.6,.5));lblS('pelaku tidak penting → tanpa by',540,1190,'#495057',k(1,'@7',.5),46)}},
 {label:'Ringkasan',beats:[
  {say:'Rumus pasif: [to be] ditambah [V3]. Pelakunya boleh disebut dengan by.',uli:'baca',min:6.5,fx:[['ding','@2'],['ding','@5']]},
  {say:'Tantangan! The hornbill titik-titik protected by the government. Isinya [is] atau are?',uli:'sorak',min:8,fx:[['tada',0],['hmm','@10']]}],
  draw(k,t){bgRimba(t);const b=k(1,0,.4);if(b<=0){popAt(k(0,.2,.5),540,420,()=>{frect(-430,-110,860,220,44,'#fff','#7048e8',9);txt('to be + V3',0,34,116,'#7048e8',1,'center',900)});[['is / are','sekarang','#e03131'],['was / were','dulu','#7048e8'],['by …','oleh …','#1c7ed6']].forEach(([a,c,col],i)=>popAt(k(0,1+i*.7,.5),540,660+i*180,()=>{frect(-400,-70,800,140,34,'#fff',col,7);txt(a,-360,22,60,col,1,'left',900);txt(c,360,20,48,NV,1,'right',800)}));}
   else{frect(130,270,820,180,40,'#fff','#e8590c',8);txt('TANTANGAN!',540,392,92,'#e8590c',b,'center',900);balokDraw([{f:['The hornbill|satu burung rangkong'],c:['hijau'],y:.75,s:ease(b)},{f:['*?* protected'],c:['merah'],y:-.02,s:ease(k(1,.4,.4))},{f:['by the government|oleh pemerintah'],c:['biru'],y:-.79,s:ease(k(1,.8,.4))}],Math.sin(t*.7)*6,7,8.6);lblS('is',340,1210,'#e03131',k(1,'@10',.5),70);lblS('are',740,1210,'#e03131',k(1,'@12',.5),70)}}}]};
/* ===== transform9: kok bisa satu motif jadi kain batik? (translasi, refleksi, rotasi, dilatasi) bidang koordinat 3D ===== */
const TU=.262;
function papan3(){return V3D.get('papanTr',S=>{const T=V3D.THREE,G=new T.Group();S.scene.add(G);const c=document.createElement('canvas');c.width=c.height=1300;const q=c.getContext('2d');q.fillStyle='#fffdf7';q.fillRect(0,0,1300,1300);const P=v=>650+v*96;for(let i=-6;i<=6;i++){q.strokeStyle=i%2?'#e3eaf1':'#c9d6e2';q.lineWidth=3;q.beginPath();q.moveTo(P(i),P(-6.5));q.lineTo(P(i),P(6.5));q.moveTo(P(-6.5),P(i));q.lineTo(P(6.5),P(i));q.stroke()}
  q.strokeStyle=q.fillStyle='#2b3550';q.lineWidth=9;q.lineCap='round';q.beginPath();q.moveTo(P(-6.4),650);q.lineTo(P(6.4),650);q.moveTo(650,P(-6.4));q.lineTo(650,P(6.4));q.stroke();[[P(6.6),650,0],[650,P(-6.6),-Math.PI/2]].forEach(([x,y,a])=>{q.save();q.translate(x,y);q.rotate(a);q.beginPath();q.moveTo(8,0);q.lineTo(-24,-17);q.lineTo(-24,17);q.fill();q.restore()});
  q.font='900 40px Nunito, sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillStyle='#5b6b80';for(let i=-6;i<=6;i+=2)if(i){q.fillText(String(i).replace('-','−'),P(i),692);q.fillText(String(-i).replace('-','−'),612,P(i))}q.fillText('O',618,690);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const w=1300/96*TU;
  const b=new T.Mesh(new T.BoxGeometry(w,w,.1),[0,0,0,0,1,0].map(k=>k?new T.MeshBasicMaterial({map:t}):new T.MeshStandardMaterial({color:0xe8a867})));b.position.z=-.06;G.add(b);const sh=new T.Mesh(new T.PlaneGeometry(w*1.12,w*1.12),new T.MeshBasicMaterial({color:0x1f2a44,transparent:true,opacity:.13}));sh.position.set(.07,-.12,-.2);G.add(sh);
  return{T,G,K:{}}})}
/* keping segitiga: depan oranye, belakang biru; koordinat mengikuti bidang */
function keping(S,key,pts,c1,c2,op=1){let k=S.K[key];if(!k){const T=S.T,s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x*TU,y*TU):s.moveTo(x*TU,y*TU));s.closePath();const G=new T.Group(),geo=new T.ShapeGeometry(s);const f=(c,z,sd)=>{const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,side:sd,roughness:.5,transparent:true,emissive:c,emissiveIntensity:.18}));m.position.z=z;G.add(m)};f(c1,.034,T.FrontSide);f(c2,.004,T.BackSide);
  const ex=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}),[new T.MeshBasicMaterial({visible:false}),new T.MeshStandardMaterial({color:0xffffff,roughness:.4,transparent:true})]);ex.position.z=.004;G.add(ex);const ed=new T.LineLoop(new T.BufferGeometry().setFromPoints(pts.map(([x,y])=>new T.Vector3(x*TU,y*TU,.036))),new T.LineBasicMaterial({color:0xffffff,transparent:true}));G.add(ed);const O=new T.Group();O.add(G);S.G.add(O);k=S.K[key]={O,G}}
 k.O.visible=op>.01;k.G.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>{if(m.transparent)m.opacity=op})});k.O.position.set(0,0,.012);k.O.quaternion.identity();k.O.scale.set(1,1,1);return k.O}
function papanDraw(t,fn,o={}){const S=papan3();Object.values(S.K).forEach(k=>k.O.visible=false);const r=fn(S)||{};S.G.position.y=o.y==null?.1:o.y;V3D.orbit(S,Math.sin(t*.45)*(o.sw==null?7:o.sw),o.el==null?-10:o.el,o.d||10,[0,0,0]);d3s(S);S.scene.updateMatrixWorld(true);const P=(x,y,z=.05)=>{const v=new S.T.Vector3(x*TU,y*TU,z);S.G.localToWorld(v);return V3D.proj(S,[v.x,v.y,v.z],RS)};return Object.assign(P,r)}
const mn=n=>String(n).replace('-','−'),tk=(n,x,y)=>`${n}(${mn(x)}, ${mn(y)})`;
function titikV(P,x,y,s,col,p,dx=0,dy=-62,sz=42){if(p<=0)return;const q=P(x,y);fcirc(q[0],q[1],17*clamp(p*2),col,'#fff',6);if(s)lblS(s,clamp(q[0]+dx,130,950),q[1]+dy,col,p,sz)}
function putus(P,a,b,p,col='#7048e8'){if(p<=0)return;const q=P(...a),r=P(...b);line(q[0],q[1],r[0],r[1],p,col,8,[20,14])}
function rumusV(a,b,p,col='#7048e8'){popAt(p,540,1228,()=>{g.font=`900 58px ${FONT}`;const w=g.measureText(a+'  →  '+b).width+80;frect(-w/2,-54,w,108,34,'#fff',col,7);txt(a+'  →  '+b,0,20,58,col,1,'center',900)})}
const judulTr=(s,sub,c,p)=>popAt(p,540,292,()=>{g.font=`900 70px ${FONT}`;const w=g.measureText(s).width,w2=(g.font=`800 50px ${FONT}`,g.measureText(sub).width),W=w+w2+110;frect(-W/2,-58,W,116,58,c,null);g.textAlign='left';g.textBaseline='alphabetic';g.font=`900 70px ${FONT}`;g.fillStyle='#fff';g.fillText(s,-W/2+42,24);g.font=`800 50px ${FONT}`;g.fillStyle='#fff3bf';g.fillText(sub,-W/2+68+w,22)});
function bgTr(){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#f3f0ff'],[.6,'#e5dbff'],[1,'#c5b3f5']]);g.fillRect(0,0,1080,1920);g.globalAlpha=.5;[[130,260,180],[960,380,210],[110,1240,190],[980,1330,170]].forEach(([x,y,r])=>{g.fillStyle=RGa(x,y,0,r,[[0,'#fff'],[1,'rgba(255,255,255,0)']]);g.beginPath();g.arc(x,y,r,0,TAU);g.fill()});g.restore()}
/* motif batik kawung dari satu kelopak */
function kelopak(s,a=1){g.save();g.globalAlpha*=a;g.scale(s,s);g.rotate(Math.PI/4);g.beginPath();g.moveTo(0,-8);g.bezierCurveTo(44,-34,44,-104,0,-128);g.bezierCurveTo(-44,-104,-44,-34,0,-8);g.fillStyle='#f3d9a4';g.fill();stroke('#5c3412',7);g.stroke();g.beginPath();g.moveTo(0,-34);g.bezierCurveTo(16,-54,16,-84,0,-102);g.bezierCurveTo(-16,-84,-16,-54,0,-34);g.fillStyle='#8f4b17';g.fill();g.restore()}
const kawung=(x,y,s,n=4,a=1)=>{g.save();g.translate(x,y);for(let i=0;i<n;i++){g.save();g.rotate(i*Math.PI/2);kelopak(s,a);g.restore()}if(n>=4)fcirc(0,0,9*s,'#5c3412',null);g.restore()};
const TRB={s1:[[2,1],[5,1],[2,3]],s2:[[2,3],[5,1],[2,1]],s3:[[5,2],[5,0.5],[2.5,.5]],s4:[[4,1],[4,3],[1.5,1]],s5:[[2,1],[3,1],[2,2.5]]};
VIDS.transform9={need3d:true,title:'Kok Bisa Satu Motif Jadi Kain Batik Penuh?',sub:'Matematika · Kelas 9 · 3D',uli:'hitung',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/transform9/',unit:{c:'k9',s:'mtk',t:'Transformasi geometri'},scenes:[
 {label:'Rahasia batik',beats:[
  {say:'Satu kelopak kecil bisa menjadi kain [batik] yang penuh. Kok bisa?',uli:'hmm',min:7,fx:[['pop',.2],['whoosh','@3',.8],['whoosh','@6',1],['hmm','@8']]},
  {say:'Rahasianya empat gerakan: [geser], [cermin], [putar], dan [perbesar].',uli:'ide',min:6.5,fx:[['pop','@3'],['pop','@4'],['pop','@5'],['pop','@7']]}],
  draw(k,t){g.fillStyle=LGa(0,0,0,1920,[[0,'#6b3a14'],[1,'#3d1f08']]);g.fillRect(0,0,1080,1920);const r=k(0,'@3',1.4),z=easeIO(k(0,'@5',1.2)),f=k(0,'@6',2);const s=lerp(3.4,.94,z),cx=540,cy=800,st=212;
   if(z>0)for(let i=-3;i<=3;i++)for(let j=-5;j<=6;j++){if(!i&&!j)continue;const d=Math.hypot(i,j),p=clamp(f*8-d);if(p<=0)continue;g.save();const q=ease(p);kawung(cx+i*st*q,cy+j*st*q,.94*q,4,q);g.restore()}
   g.save();g.translate(cx,cy);for(let i=0;i<4;i++){const p=i?easeIO(clamp(r*3-(i-1))):1;if(i&&p<=0)continue;g.save();g.rotate((i?i-1+p:0)*Math.PI/2);kelopak(s*(i?1:pop(k(0,.2,.5))));g.restore()}g.restore();if(r>=1)fcirc(cx,cy,9*s,'#5c3412',null);
   const b=k(1,0,.4);if(b>0){g.save();g.globalAlpha=.62*b;g.fillStyle='#2b1405';g.fillRect(0,0,1080,1920);g.restore();[['Geser','translasi','#e8590c','@3'],['Cermin','refleksi','#1c7ed6','@4'],['Putar','rotasi','#2b8a3e','@5'],['Perbesar','dilatasi','#ae3ec9','@7']].forEach(([a,c,col,w],i)=>{const x=i%2?775:305,y=i<2?560:980,p=k(1,w,.45);popAt(p,x,y,()=>{frect(-210,-185,420,370,44,'#fff',col,10);const u=(t*.55+i*.2)%1,e=easeIO(clamp(u*1.5));g.save();g.beginPath();g.rect(-200,-175,400,240);g.clip();const tri=(o)=>{g.beginPath();g.moveTo(-34,30);g.lineTo(38,30);g.lineTo(-34,-46);g.closePath();g.fillStyle=o?col:'rgba(120,130,150,.35)';g.fill()};const at=(X,Y,o,fn)=>{g.save();g.translate(X,Y);fn&&fn();tri(o);g.restore()};
     if(i===0){at(-85,-50,0);at(lerp(-85,85,e),-50,1)}if(i===1){line(0,-160,0,50,1,'#868e96',5,[14,10]);at(-85,-50,0);at(-85*Math.cos(e*Math.PI),-50,1,()=>g.scale(Math.cos(e*Math.PI)||.01,1))}if(i===2){g.save();g.translate(0,-40);g.rotate(-e*Math.PI/2);at(85,10,1);g.restore();at(85,-30,0);fcirc(0,-40,8,NV,null)}if(i===3){at(0,-50,1,()=>g.scale(1+e*.9,1+e*.9));at(0,-50,0)}g.restore();txt(a,0,112,56,col,1,'center',900);txt(c,0,162,40,NV,1,'center',800)})})}
   qmark(900,360,150,k(0,'@9',.5)*(1-b),t,'#ffd43b')}},
 {label:'Translasi',beats:[
  {say:'[Translasi] artinya geser. Bentuk dan ukurannya tetap sama.',uli:'baca',min:5.5,fx:[['ding','@0']]},
  {say:'Geser lima ke [kiri], lalu empat ke [bawah].',uli:'ide',min:5.5,fx:[['slide','@3',.9],['slide','@7',.9]]},
  {say:'Jadi tinggal [tambahkan] ke x dan ke y.',uli:'hitung',min:5,fx:[['ding','@2']]}],
  draw(k,t){bgTr();const a=easeIO(k(1,'@1',1.3)),b=easeIO(k(1,'@5',1.2)),X=-5*a,Y=-4*b;const P=papanDraw(t,S=>{keping(S,'g1',TRB.s1,0xff922b,0xff922b,k(1,'@1',.3)>0?.28:0);const O=keping(S,'t1',TRB.s1,0xf76707,0x1c7ed6,k(0,.2,.5));O.position.set(X*TU,Y*TU,.05+.18*Math.sin(Math.PI*(a<1?a:b)))});judulTr('Translasi','geser','#e8590c',k(0,'@0',.5));
   putus(P,[2,1],[-3,1],a);putus(P,[-3,1],[-3,-3],b);if(a>.6){const q=P(-.6,1);lblS('−5',q[0],q[1]-46,'#7048e8',k(1,'@3',.4),46)}if(b>.6){const q=P(-3,-1);lblS('−4',q[0]-66,q[1],'#7048e8',k(1,'@7',.4),46)}titikV(P,2,1,tk('A',2,1),'#e8590c',k(0,'@4',.5),40,64);titikV(P,2+X,1+Y,b>=1?tk('A′',-3,-3):'','#1c7ed6',a>0?1:0,-20,64);rumusV('(x, y)','(x + a, y + b)',k(2,'@2',.5),'#e8590c')}},
 {label:'Refleksi sumbu x',beats:[
  {say:'[Refleksi] artinya dicerminkan. Bayangkan kertasnya dilipat di sumbu x.',uli:'baca',min:7,fx:[['ding','@0'],['whoosh','@5',1.2]]},
  {say:'Jaraknya ke cermin sama. Nilai x tetap, nilai y [berlawanan] tanda.',uli:'hitung',min:6.5,fx:[['slide','@0',.8],['ding','@9']]}],
  draw(k,t){bgTr();const f=easeIO(k(0,'@5',1.9)),m=k(0,'@3',.6);const P=papanDraw(t,S=>{keping(S,'g2',TRB.s2,0xff922b,0xff922b,f>0?.28:0);const O=keping(S,'t2',TRB.s2,0xf76707,0x1c7ed6,k(0,.2,.5));O.rotation.x=f*Math.PI},{el:-14});judulTr('Refleksi','cermin sumbu x','#1c7ed6',k(0,'@0',.5));
   if(m>0){const a=P(-6.3,0),b=P(6.3,0);line(a[0],a[1],lerp(a[0],b[0],m),lerp(a[1],b[1],m),1,'rgba(28,126,214,.75)',16)}const d=k(1,0,.8);putus(P,[2,3],[2,0],d);putus(P,[2,0],[2,-3],clamp(d*2-1));if(d>=1){const a=P(2,1.5),b=P(2,-1.5);lblS('3',a[0]-52,a[1],'#7048e8',k(1,.7,.3),44);lblS('3',b[0]-52,b[1],'#7048e8',k(1,.9,.3),44)}titikV(P,2,3,tk('A',2,3),'#e8590c',k(0,.6,.5),-20,-62);titikV(P,2,-3,tk('A′',2,-3),'#1c7ed6',f>=1?k(0,'@6',.01)||1:0,-20,66);rumusV('(x, y)','(x, −y)',k(1,'@8',.5),'#1c7ed6')}},
 {label:'Refleksi y = x',beats:[
  {say:'Kalau cerminnya garis miring y sama dengan x?',uli:'hmm',min:5,fx:[['slide','@2',.8],['whoosh','@6',1]]},
  {say:'Nilai x dan y [bertukar] tempat. Lima koma dua jadi dua koma lima.',uli:'ide',min:6.5,fx:[['ding','@4']]}],
  draw(k,t){bgTr();const m=k(0,'@2',.8),f=easeIO(k(0,'@6',1.8));const P=papanDraw(t,S=>{keping(S,'g3',TRB.s3,0xff922b,0xff922b,f>0?.28:0);const O=keping(S,'t3',TRB.s3,0xf76707,0x1c7ed6,k(0,.1,.5));O.quaternion.setFromAxisAngle(new S.T.Vector3(1,1,0).normalize(),-f*Math.PI)},{el:-12});judulTr('Refleksi','cermin y = x','#1c7ed6',k(0,.2,.5));if(m>0){const a=P(-6,-6),b=P(6,6);line(a[0],a[1],lerp(a[0],b[0],m),lerp(a[1],b[1],m),1,'rgba(28,126,214,.75)',14)}
   if(f>=1)putus(P,[5,2],[2,5],k(1,0,.7));titikV(P,5,2,tk('A',5,2),'#e8590c',k(0,.5,.5),-20,66);titikV(P,2,5,tk('A′',2,5),'#1c7ed6',f>=1?1:0,-150,-10);rumusV('(x, y)','(y, x)',k(1,'@4',.5),'#1c7ed6')}},
 {label:'Rotasi',beats:[
  {say:'[Rotasi] artinya diputar. Pusatnya kita pasang di titik O.',uli:'baca',min:5.5,fx:[['ding','@0'],['pop','@7']]},
  {say:'Putar sembilan puluh derajat, [berlawanan] arah jarum jam.',uli:'ide',min:6,fx:[['slide','@0',1.6]]},
  {say:'Angkanya bertukar, lalu yang di depan [berganti tanda].',uli:'hitung',min:5.5,fx:[['ding','@6']]}],
  draw(k,t){bgTr();const f=easeIO(k(1,.2,2.2));const P=papanDraw(t,S=>{keping(S,'g4',TRB.s4,0xff922b,0xff922b,f>0?.28:0);const O=keping(S,'t4',TRB.s4,0xf76707,0xf76707,k(0,.2,.5));O.rotation.z=f*Math.PI/2;O.position.z=.012+.16*Math.sin(Math.PI*f)});judulTr('Rotasi','putar 90°','#2b8a3e',k(0,'@0',.5));const o=P(0,0);
   if(k(0,'@7',.4)>0){fcirc(o[0],o[1],20*pop(k(0,'@7',.4)),'#2b8a3e','#fff',6)}if(f>0){const R=Math.hypot(4,1),a0=Math.atan2(1,4),pt=[];for(let i=0;i<=30;i++){const a=a0+f*Math.PI/2*i/30;pt.push(P(Math.cos(a)*R,Math.sin(a)*R))}poly(pt,1,'#2b8a3e',9,[20,13]);const e=pt[30],e0=pt[27],an=Math.atan2(e[1]-e0[1],e[0]-e0[0]);if(f<1){g.save();g.translate(e[0],e[1]);g.rotate(an);g.fillStyle='#2b8a3e';g.beginPath();g.moveTo(26,0);g.lineTo(-14,-22);g.lineTo(-14,22);g.fill();g.restore()}}
   if(f>=1){putus(P,[0,0],[4,1],k(1,2.4,.5),'#868e96');putus(P,[0,0],[-1,4],k(1,2.6,.5),'#868e96')}titikV(P,4,1,tk('A',4,1),'#e8590c',k(0,.6,.5),30,66);titikV(P,-1,4,tk('A′',-1,4),'#2b8a3e',f>=1?1:0,-140,-24);rumusV('(x, y)','(−y, x)',k(2,'@6',.5),'#2b8a3e')}},
 {label:'Dilatasi',beats:[
  {say:'[Dilatasi] mengubah ukuran. Faktor dua: jarak dari O jadi [dua kali].',uli:'baca',min:7,fx:[['ding','@0'],['slide','@4',1.4]]},
  {say:'Kalau faktornya [minus] dua, bayangannya menyeberang ke sisi lain.',uli:'hmm',min:6.5,fx:[['whoosh','@2',1.2],['ding','@6']]},
  {say:'Rumusnya sama: x dan y [dikali] faktornya.',uli:'hitung',min:4.8,fx:[['ding','@4']]}],
  draw(k,t){bgTr();const a=easeIO(k(0,'@4',1.6)),b=easeIO(k(1,'@2',1.8)),s=b>0?lerp(2,-2,b):lerp(1,2,a);const P=papanDraw(t,S=>{keping(S,'g5',TRB.s5,0xff922b,0xff922b,a>0?.55:0);const O=keping(S,'t5',TRB.s5,0xcc5de8,0xcc5de8,k(0,.2,.5)*(a>0?.88:1));const q=Math.abs(s)<.02?.02:Math.abs(s);O.scale.set(q,q,1);O.rotation.z=s<0?Math.PI:0;O.position.z=.02});judulTr('Dilatasi','perbesar','#ae3ec9',k(0,'@0',.5));
   TRB.s5.forEach(([x,y])=>{putus(P,[0,0],[x*2,y*2],a*(1-k(1,0,.4)),'rgba(174,62,201,.55)');putus(P,[x,y],[-x*2,-y*2],b,'rgba(174,62,201,.55)')});const o=P(0,0);fcirc(o[0],o[1],14,'#ae3ec9','#fff',5);titikV(P,2,1,tk('A',2,1),'#e8590c',k(0,.6,.5),lerp(30,-70,a),64,38);titikV(P,4,2,tk('A′',4,2),'#ae3ec9',a>=1?1-k(1,0,.4):0,60,62);titikV(P,-4,-2,tk('A′',-4,-2),'#ae3ec9',b>=1?1:0,-10,-62);lblS(b>.5?'faktor −2':'faktor 2',800,1120,'#ae3ec9',k(0,'@4',.4),46);rumusV('(x, y)','(kx, ky)',k(2,'@4',.5),'#ae3ec9')}},
 {label:'Ringkasan',beats:[
  {say:'Geser, cermin, putar, perbesar. [Empat] gerakan, satu motif, ribuan pola!',uli:'baca',min:7,fx:[['pop','@0'],['pop','@1'],['pop','@2'],['pop','@3'],['ding','@4']]},
  {say:'Tantangan! Titik tiga koma lima digeser satu koma satu. Bayangannya di [mana]?',uli:'sorak',min:8,fx:[['tada',0],['pop','@3'],['hmm','@10']]}],
  draw(k,t){bgTr();const b=k(1,0,.4);if(b<=0)[['Translasi (a, b)','(x + a, y + b)','#e8590c','@0'],['Cermin sumbu x','(x, −y)','#1c7ed6','@1'],['Cermin y = x','(y, x)','#1c7ed6','@1+.35'],['Putar 90° ↺','(−y, x)','#2b8a3e','@2'],['Dilatasi k','(kx, ky)','#ae3ec9','@3']].forEach(([a,c,col,w],i)=>popAt(k(0,w,.5),540,340+i*190,()=>{frect(-450,-76,900,152,34,'#fff',col,7);txt(a,-410,18,48,NV,1,'left',900);txt(c,410,20,58,col,1,'right',900)}));
   else{const P=papanDraw(t,()=>{},{d:10.8,y:-.12});frect(130,225,820,130,40,'#fff','#e8590c',8);txt('TANTANGAN!',540,318,80,'#e8590c',b,'center',900);titikV(P,3,5,'A(3, 5)','#e8590c',k(1,'@2',.5),-150,26,46);const q=P(3,5),r=P(4,6);if(k(1,'@6',.8)>0)arrow(q[0],q[1],r[0],r[1],k(1,'@6',.8),'#7048e8',10);qmark(r[0]+44,r[1]-30,90,k(1,'@9',.5),t,'#1c7ed6');lblS('geser (1, 1)',540,1262,'#7048e8',k(1,'@6',.5),58)}}}]};
/* ===== peluang9: kok bisa angka enam rasanya susah keluar? (peluang empiris, frekuensi harapan, sampel) 3D ===== */
function bgMain(){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#e7f5ff'],[.55,'#d0ebff'],[1,'#a5d8ff']]);g.fillRect(0,0,1080,1920);g.globalAlpha=.55;[[150,300,190],[940,260,170],[90,1200,180],[1000,1260,210]].forEach(([x,y,r])=>{g.fillStyle=RGa(x,y,0,r,[[0,'#fff'],[1,'rgba(255,255,255,0)']]);g.beginPath();g.arc(x,y,r,0,TAU);g.fill()});g.restore()}
/* 40 lemparan contoh: angka 6 muncul tepat 7 kali */
const L40=(()=>{const a=[],six=new Set([4,9,15,18,26,31,37]);for(let i=0;i<40;i++)a.push(six.has(i)?6:1+Math.floor(hash(i*5.3+2)*5));return a})();
function meja3(key,n,s){return V3D.get(key,S=>{const T=V3D.THREE;const m=new T.Mesh(new T.CylinderGeometry(4.4,4.5,.24,72),new T.MeshStandardMaterial({color:0xf3c892,roughness:.75}));m.position.y=-.12;S.scene.add(m);const r=new T.Mesh(new T.TorusGeometry(4.4,.07,12,90),new T.MeshStandardMaterial({color:0xc98f5a}));r.rotation.x=Math.PI/2;S.scene.add(r);const D=[],B=[];for(let i=0;i<n;i++){const d=V3D.dadu(s);S.scene.add(d);D.push(d);const b=new T.Mesh(new T.CircleGeometry(s*.72,24),new T.MeshBasicMaterial({color:0x5c3a1a,transparent:true,opacity:.2,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.y=.006+i*.00005;S.scene.add(b);B.push(b)}return{T,D,B,m}})}
const bayDadu=(S,i)=>{const d=S.D[i],b=S.B[i];b.visible=d.visible&&d.scale.x>.08;b.position.x=d.position.x;b.position.z=d.position.z;const h=Math.max(0,d.position.y-.5);b.material.opacity=.24/(1+h*1.4);b.scale.setScalar(1+h*.35)};
const d3w=(S,cy=798)=>{const e=V3D.render(S);g.drawImage(e,-410,cy-1140,1900,2280)};/* gambar penuh layar tanpa tepi terpotong */
const pwP=(S,x,y,z,cy=798)=>V3D.proj(S,[x,y,z],[-410,cy-1140,1900,2280]);
function pecahV(a,b,x,y,s,col,p){popAt(p,x,y,()=>{frect(-s*.95,-s*1.35,s*1.9,s*2.7,s*.35,'#fff',col,8);frac(a,b,0,0,s,col,1)})}
function rumusK(l,p,col,y=1215,sz=50){popAt(p,540,y,()=>{g.font=`900 ${sz}px ${FONT}`;const w=g.measureText(l).width+76;frect(-w/2,-sz*.95,w,sz*1.9,34,'#fff',col,7);txt(l,0,sz*.35,sz,col,1,'center',900)})}
/* simulasi 3.000 lemparan dadu (pembangkit acak mulberry32, benih tetap supaya sama setiap diputar) */
const SIM=(()=>{let a=525,c=0;const out=[];for(let i=0;i<3000;i++){a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;const u=((t^(t>>>14))>>>0)/4294967296;if(u*6>=5)c++;out.push(c/(i+1))}return out})();
function popul3(){return V3D.get('populasi9',S=>{const T=V3D.THREE,geo=V3D.pionGeo(),N=[],col=['#ff922b','#339af0','#51cf66'];const M=col.map(c=>new T.MeshPhysicalMaterial({color:c,roughness:.35,clearcoat:.4}));const fl=new T.Mesh(new T.CylinderGeometry(5.6,5.7,.2,80),new T.MeshStandardMaterial({color:0xeef6ff,roughness:.9}));fl.position.y=-.1;S.scene.add(fl);
  for(let r=0;r<9;r++)for(let q=0;q<10;q++){const x=(q-4.5)*.6+(r%2?.15:-.15),z=(4-r)*.68,h=hash(r*31+q*7+1);const k=r<2?(h<.86?0:1):r<6?(h<.24?0:h<.72?1:2):(h<.12?0:h<.45?1:2);const m=new T.Mesh(geo,M[k]);m.position.set(x,0,z);S.scene.add(m);N.push({m,x,z,k,r,q})}
  const ring=new T.TorusGeometry(.42,.055,10,36),rm=new T.MeshBasicMaterial({color:0xf03e3e});N.forEach(o=>{o.g=new T.Mesh(ring,rm);o.g.rotation.x=Math.PI/2;o.g.position.set(o.x,.03,o.z);o.g.visible=false;S.scene.add(o.g)});return{N}})}
const ACAK=(()=>{const a=[...Array(90).keys()].map(i=>[hash(i*9.7+3.3),i]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);return a.slice(0,18)})(),DEPAN=[...Array(18).keys()];
function bagianV(ids,x,y,ttl,p,N){if(p<=0)return;const c=[0,0,0];ids.forEach(i=>c[N[i].k]++);popAt(p,x,y,()=>{frect(-230,-92,460,184,32,'#fff','#495057',6);txt(ttl,0,-38,40,NV,1,'center',900);let u=-200;c.forEach((n,i)=>{const w=400*n/ids.length;if(w>0){g.fillStyle=['#ff922b','#339af0','#51cf66'][i];g.fillRect(u,-14,w,56);if(w>52)txt(Math.round(n/ids.length*100)+'%',u+w/2,26,34,'#fff',1,'center',900);u+=w}});['bakso','soto','sate'].forEach((s,i)=>{fcirc(-150+i*140,67,9,['#ff922b','#339af0','#51cf66'][i],null);txt(s,-134+i*140,77,27,NV,1,'left',800)})})}
VIDS.peluang9={need3d:true,title:'Kok Bisa Angka Enam Rasanya Susah Keluar?',sub:'Matematika · Kelas 9 · 3D',uli:'hitung',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/peluang9/',unit:{c:'k9',s:'mtk',t:'Peluang dan pemilihan sampel'},scenes:[
 {label:'Menunggu enam',beats:[
  {say:'Main ular tangga, kamu menunggu angka [enam]. Dilempar terus, tidak keluar juga!',uli:'hmm',min:8,fx:[['tick',.2,.6],['pop',1.3],['tick',2.3,.6],['pop',3.4],['tick',4.4,.6],['pop',5.5]]},
  {say:'Apa dadunya curang? Kok rasanya [susah] sekali?',uli:'hmm',min:4.5,fx:[['hmm','@3']]}],
  draw(k,t){bgMain();const S=meja3('mejaA',1,1.5);const T0=[[.2,3],[2.3,1],[4.4,4]];let j=0;T0.forEach(([a],i)=>{if(k(0,a,.01)>0)j=i});const u=k(0,T0[j][0],1.25);S.D[0].visible=true;V3D.daduLempar(S.D[0],u,[0,.1],T0[j][1],j*7+3,[-3.4,3,1.6],.75);bayDadu(S,0);V3D.orbit(S,Math.sin(t*.4)*8,40,17,[0,.4,0]);d3w(S);T0.forEach(([a,n],i)=>{const p=k(0,a+1.2,.4);popAt(p,330+i*210,330,()=>{frect(-82,-82,164,164,34,'#fff','#adb5bd',7);txt(String(n),0,38,110,'#868e96',1,'center',900)});if(p>0)cross(395+i*210,390,24,p,'#e03131')});qmark(880,1130,170,k(1,'@3',.5),t,'#e8590c')}},
 {label:'Peluang teoretis',beats:[
  {say:'Dadu punya [enam sisi] yang sama besar. Masing-masing punya kesempatan sama.',uli:'baca',min:6.5,fx:[['slide','@1',2]]},
  {say:'Jadi peluang muncul angka enam adalah [satu per enam].',uli:'hitung',min:5.5,fx:[['ding','@7']]}],
  draw(k,t){bgMain();const S=meja3('mejaA',1,1.5),T=S.T;const u=k(0,.3,5.4)*5.999,i=Math.min(5,Math.floor(u)),f=easeIO(clamp((u%1)*1.7)),O=[1,2,3,4,5,6];const qa=V3D.daduQ(O[Math.max(0,i-1)]),qb=V3D.daduQ(O[i]);const d=S.D[0];d.visible=true;d.quaternion.copy(qa).slerp(qb,i?f:1);d.position.set(0,1.05+Math.sin(t*2)*.05,0);bayDadu(S,0);V3D.orbit(S,24+Math.sin(t*.5)*10,50,17,[0,.5,0]);d3w(S);for(let n=1;n<=6;n++){const p=n-1<=i&&k(0,.3,.1)>0?1:0,on=n===6&&k(1,'@4',.4);popAt(p,190+(n-1)*140,320,()=>{const s=1+.12*on;g.scale(s,s);frect(-58,-58,116,116,26,on?'#ff922b':'#fff',on?'#e8590c':'#74c0fc',7);txt(String(n),0,28,78,on?'#fff':'#1c7ed6',1,'center',900)})}pecahV('1','6',540,1165,86,'#e8590c',k(1,'@6',.5));lblS('1 dari 6 sisi',830,1165,'#e8590c',k(1,'@7',.5),44)}},
 {label:'Peluang empiris',beats:[
  {say:'Sekarang kita coba sungguhan. Lempar dadu [empat puluh] kali!',uli:'eksperimen',min:7,fx:[['tick','@4',3],['tick','@5',3]]},
  {say:'Angka enam muncul [tujuh] kali.',uli:'hitung',min:4,fx:[['sparkle','@2'],['ding','@3']]},
  {say:'Banyak muncul dibagi banyak lemparan. Itulah [peluang empiris].',uli:'baca',min:6,fx:[['pop','@0'],['pop','@3'],['ding','@7']]}],
  draw(k,t){bgMain();const S=meja3('mejaB',40,.44);const p=k(0,'@3',4),hi=k(1,'@1',.6);S.D.forEach((d,i)=>{const r=Math.floor(i/8),q=i%8,to=[(q-3.5)*.62+(hash(i)-.5)*.12,(r-2)*.72+(hash(i*3)-.5)*.12];const u=clamp((p*4-i*.055)/1.5);d.visible=u>0;V3D.daduLempar(d,u,to,L40[i],i,[-3.6,3,1.8],.22);const six=L40[i]===6;const y=six?hi*.55:0;d.position.y+=y+(six&&hi>=1?Math.sin(t*4+i)*.05:0);d.scale.setScalar(.44*(six?1+.3*hi:1-.22*hi));bayDadu(S,i)});V3D.orbit(S,Math.sin(t*.35)*7,54,21.5,[0,.2,.1]);d3w(S);lblS('40 lemparan',540,310,'#1c7ed6',k(0,'@5',.5)*(1-k(1,0,.3)),62);lblS('angka 6: 7 kali',540,310,'#e8590c',k(1,'@2',.5)*(1-k(2,0,.3)),62);const z=k(2,0,.4);pecahV('7','40',280,1110,84,'#e8590c',k(2,'@0',.5));lblS('banyak muncul|banyak lemparan',690,1110,'#1c7ed6',k(2,'@3',.5),46);lblS('PELUANG EMPIRIS',540,310,'#7048e8',k(2,'@6',.5),66)}},
 {label:'Makin banyak',beats:[
  {say:'Tujuh per empat puluh belum persis satu per enam. Tapi lihat kalau lemparannya [ditambah].',uli:'hmm',min:7.5,fx:[['hmm','@4'],['slide','@8',2]]},
  {say:'Makin banyak lemparan, hasilnya makin [dekat] ke satu per enam!',uli:'ide',min:7,fx:[['slide','@0',2.5],['ding','@5']]}],
  draw(k,t){bgMain();const q=k(0,'@7',3.2)*.42+k(1,0,4.2)*.58;const n=Math.max(10,Math.round(10*Math.pow(300,q)));const X0=170,X1=990,Y0=985,Y1=430,fy=v=>Y0-(v/.4)*(Y0-Y1),fx=m=>X0+(X1-X0)*Math.log(m/10)/Math.log(300);frect(60,250,960,960,44,'#fff','#74c0fc',7);txt('bagian angka 6 yang muncul',540,318,46,NV,1,'center',900);
   [0,.1,.2,.3,.4].forEach(v=>{line(X0,fy(v),X1,fy(v),1,'#e9ecef',4);txt(Math.round(v*100)+'%',X0-16,fy(v)+13,34,'#868e96',1,'right',800)});[10,100,1000,3000].forEach(m=>txt(m>=1000?m/1000+'.000':String(m),clamp(fx(m),0,950),Y0+52,34,'#868e96',1,'center',800));txt('contoh simulasi komputer',540,372,34,'#868e96',1,'center',800);txt('banyak lemparan',580,Y0+100,36,'#5b6b80',1,'center',800);
   line(X0,fy(1/6),X1,fy(1/6),1,'#e8590c',7,[22,14]);lblS('1/6 ≈ 16,7%',820,fy(1/6)+74,'#e8590c',1,40);const pts=[];for(let i=0;i<=220;i++){const m=Math.round(10*Math.pow(300,i/220));if(m>n)break;pts.push([fx(m),fy(SIM[m-1])])}pts.push([fx(n),fy(SIM[n-1])]);poly(pts,1,'#7048e8',10);const e=pts[pts.length-1];fcirc(e[0],e[1],17+Math.sin(t*6)*2,'#7048e8','#fff',6);lblS((n>=1000?Math.floor(n/1000)+'.'+String(n%1000).padStart(3,'0'):n)+' lemparan: '+(SIM[n-1]*100).toFixed(1).replace('.',',')+'%',540,1160,'#7048e8',1,44)}},
 {label:'Frekuensi harapan',beats:[
  {say:'Kita juga bisa menebak sebelum melempar. Namanya [frekuensi harapan].',uli:'baca',min:6,fx:[['ding','@6']]},
  {say:'Caranya: peluang [dikali] banyak lemparan.',uli:'hitung',min:4.5,fx:[['pop','@1'],['pop','@2']]},
  {say:'Angka genap ada tiga dari enam. Enam puluh lemparan, harapannya [tiga puluh] kali.',uli:'ide',min:8,fx:[['pop','@2'],['ding','@8']]}],
  draw(k,t){bgMain();const S=meja3('mejaC',6,1);S.D.forEach((d,i)=>{const n=i+1,ev=n%2===0,h=k(2,'@1',.6);d.visible=true;const p=ease(k(0,.1+i*.12,.5));d.position.set((i%3-1)*1.5,.5+(ev?h*.6+Math.sin(t*3+i)*.06*h:0)+(1-p)*3,(i<3?-.85:.85));d.quaternion.copy(V3D.daduQ(n,(hash(i*3)-.5)*.5));d.scale.setScalar(Math.max(.001,p)*(ev?1+.12*h:1-.2*h));bayDadu(S,i)});V3D.orbit(S,Math.sin(t*.4)*8,50,20,[0,.3,0]);d3w(S);lblS('FREKUENSI HARAPAN',540,310,'#7048e8',k(0,'@6',.5),64);rumusK('peluang × banyak lemparan',k(1,'@2',.5)*(1-k(2,0,.3)),'#7048e8',1160,54);const y=1160;if(k(2,0,.1)>0){pecahV('3','6',200,y,62,'#2b8a3e',k(2,'@3',.5));txt('×',330,y+26,84,NV,k(2,'@6',.3),'center',900);lblS('60 kali',505,y,'#1c7ed6',k(2,'@6',.5),54);txt('=',672,y+26,84,NV,k(2,'@8',.3),'center',900);lblS('30 kali',850,y,'#e8590c',k(2,'@9',.5),68)}}},
 {label:'Populasi dan sampel',beats:[
  {say:'Mau tahu makanan favorit satu kota? Semua warganya disebut [populasi].',uli:'baca',min:6.5,fx:[['pop','@4'],['ding','@8']]},
  {say:'Bertanya ke semua orang repot. Kita pilih sebagian saja, namanya [sampel].',uli:'ide',min:6.5,fx:[['hmm','@4'],['pop','@7'],['ding','@10']]},
  {say:'Kalau hanya bertanya di satu tempat, hasilnya bisa [keliru].',uli:'hmm',min:6,fx:[['cut','@4'],['hmm','@8']]},
  {say:'Pilihlah secara [acak], supaya sampelnya mewakili semua.',uli:'ide',min:6,fx:[['sparkle','@2'],['ding','@6']]}],
  draw(k,t){bgMain();const S=popul3(),pA=k(1,'@6',1),pB=k(2,'@3',1),pC=k(3,'@1',1.2);const on=new Map();if(pC>0)ACAK.forEach((i,j)=>on.set(i,clamp(pC*3-j*.11)));else if(pB>0)DEPAN.forEach((i,j)=>on.set(i,clamp(pB*3-j*.11)));else if(pA>0)ACAK.forEach((i,j)=>on.set(i,clamp(pA*3-j*.11)));S.N.forEach((o,i)=>{const e=ease(on.get(i)||0),b=ease(k(0,.1+(o.r+o.q)*.05,.5));o.m.position.y=e*.75+(e>=1?Math.sin(t*3.4+i)*.05:0);const d=on.size&&!e?.82:1;o.m.scale.setScalar(Math.max(.001,b*d*.74*(1+.2*e)));o.g.visible=e>.05;o.g.scale.setScalar(Math.max(.01,e*.7))});V3D.orbit(S,Math.sin(t*.3)*9,44,31,[0,.2,.1]);d3w(S,755);
   lblS('POPULASI: semua warga',540,310,'#1c7ed6',k(0,'@8',.5)*(1-k(1,0,.3)),58);lblS('SAMPEL: sebagian',540,310,'#e03131',k(1,'@10',.5)*(1-k(2,0,.3)),62);lblS('hanya satu tempat',540,310,'#e03131',k(2,'@3',.5)*(1-k(3,0,.3)),58);lblS('dipilih ACAK',540,310,'#2b8a3e',k(3,'@2',.5),62);const all=[...Array(90).keys()];bagianV(all,290,1185,'semua warga',k(2,'@5',.5),S.N);if(pC>.6)bagianV(ACAK,790,1185,'sampel acak',k(3,'@4',.5),S.N);else bagianV(DEPAN,790,1185,'satu tempat',k(2,'@7',.5)*(1-k(3,0,.3)),S.N)}},
 {label:'Ringkasan',beats:[
  {say:'Angka enam tidak curang. Kesempatannya memang cuma [satu] dari enam.',uli:'baca',min:6,fx:[['ding','@7']]},
  {say:'Tantangan! Dadu dilempar seratus dua puluh kali. Harapan muncul angka [genap] berapa kali?',uli:'sorak',min:8,fx:[['tada',0],['tick','@1',1],['hmm','@11']]}],
  draw(k,t){bgMain();const b=k(1,0,.4);if(b<=0)[['Peluang empiris','muncul : banyak lemparan','#e8590c'],['Makin banyak dicoba','makin dekat ke 1/6','#7048e8'],['Frekuensi harapan','peluang × banyak lemparan','#1c7ed6'],['Populasi','semua yang diteliti','#2b8a3e'],['Sampel','sebagian, dipilih acak','#e03131']].forEach(([a,c,col],i)=>popAt(k(0,.2+i*.6,.5),540,340+i*190,()=>{frect(-440,-76,880,152,34,'#fff',col,7);txt(a,0,-8,54,col,1,'center',900);txt(c,0,50,42,NV,1,'center',800)}));
   else{const S=meja3('mejaA',1,1.5);S.D[0].visible=true;V3D.daduLempar(S.D[0],k(1,'@1',1.4),[0,.1],4,21,[-3.4,3,1.6],.75);bayDadu(S,0);V3D.orbit(S,Math.sin(t*.4)*8,40,17,[0,.4,0]);d3w(S);frect(130,240,820,150,40,'#fff','#e8590c',8);txt('TANTANGAN!',540,345,86,'#e8590c',b,'center',900);lblS('120 lemparan',330,1160,'#1c7ed6',k(1,'@3',.5),52);lblS('genap: … kali?',770,1160,'#e8590c',k(1,'@10',.5),52)}}}]};
/* ===== tumbuh9: pertumbuhan & perkembangan (bentuk dan tekstur dari Blender, lib/tumbuh.bin) ===== */
/* versi Reels: isi diperkecil, jadi pinggirannya digambar dengan adegan 3D yang benar-benar lebih luas (SOSE) */
let SOSB=null,SOSE=null;/* adegan 2D: tepi Reels hanya memantulkan latar; panggil setelah latar, sebelum kartu */
function tepiReels(){const V=videoS();if(V&&V.sos&&V.V.cermin)luasReels(null,V)}
function luasReels(R,V){const a=g.canvas,w=a.width,h=a.height;if(V._sf!==V.clock){V._sf=V.clock;[SOSB,SOSE]=[SOSB,SOSE].map(c=>{c=c||document.createElement('canvas');if(c.width!==w||c.height!==h){c.width=w;c.height=h}return c});const b=SOSB.getContext('2d'),e=SOSE.getContext('2d');b.setTransform(1,0,0,1,0,0);b.clearRect(0,0,w,h);e.clearRect(0,0,w,h);b.drawImage(a,0,0);const X=Math.round(SOS.x*V.k),Y=Math.round(SOS.y*V.k),dw=Math.round(w*SOS.s),dh=Math.round(h*SOS.s);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){e.setTransform(i?-1:1,0,0,j?-1:1,i<0?X:i>0?X+2*dw:X,j<0?Y:j>0?Y+2*dh:Y);e.drawImage(SOSB,0,0,dw,dh)}e.setTransform(1,0,0,1,0,0);e.globalAlpha=1}
 if(!R)return;const e=SOSE.getContext('2d');L=[-SOS.x/SOS.s-45,-SOS.y/SOS.s-80,1080/SOS.s+90,1920/SOS.s+160];/* ikuti juga gerak pelan kanvas (getTransform) */e.save();e.setTransform(SOS.s,0,0,SOS.s,Math.round(SOS.x*V.k),Math.round(SOS.y*V.k));const M=g.getTransform();e.transform(M.a,M.b,M.c,M.d,M.e,M.f);e.globalAlpha=g.globalAlpha;e.drawImage(V3D.renderP(R,L),...L);e.restore()}
const videoS=()=>S;const d3p=(R,y=0)=>{const V=videoS();if(V&&V.sos)luasReels(R,V);g.drawImage(V3D.renderP(R),0,y,1080,1920)},pjp=(S,v,y=0)=>V3D.proj(S,v,[0,y,1080,1920]);
/* langit; m = jam 0..1 berulang (siang-malam) untuk selang waktu */
function langitT(h=0,t=0,yh=1000){const n=h>0?clamp((Math.cos(h*TAU)*-1-.25)*1.6):0;g.save();g.fillStyle=LGa(0,0,0,yh,[[0,'#7cc7f5'],[.7,'#cdebfb'],[1,'#eef8e6']]);g.fillRect(0,0,1080,1920);g.fillStyle=RGa(230,330,0,420,[[0,'rgba(255,246,190,.95)'],[.22,'rgba(255,240,170,.55)'],[1,'rgba(255,240,170,0)']]);g.fillRect(0,0,1080,1000);[[760,300,1],[330,520,.7]].forEach(([x,y,s],i)=>{g.fillStyle='rgba(255,255,255,.8)';const X=x+Math.sin(t*.12+i)*40;[[-70,8,42],[-20,-18,58],[45,-4,50],[95,14,34]].forEach(([a,b,r])=>{g.beginPath();g.arc(X+a*s,y+b*s,r*s,0,TAU);g.fill()})});
 [['#b9dfa4',90,70,.004],['#8fcb7c',30,54,.0062]].forEach(([c,o,a,f],i)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,yh+80);for(let x=0;x<=1080;x+=30)g.lineTo(x,yh-o-a*Math.sin(x*f+i*2+1)-14*Math.sin(x*.019+i));g.lineTo(1080,yh+80);g.fill()});if(n>0){g.fillStyle=`rgba(14,22,58,${.62*n})`;g.fillRect(0,0,1080,1920)}g.restore();return n}
function kebun(key='kebun9'){return V3D.get(key,S=>{const T=V3D.THREE;S.scene.add(V3D.tanah(12,9));const P=V3D.tanaman();S.scene.add(P.G);const b=new T.Mesh(new T.CircleGeometry(.5,30),new T.MeshBasicMaterial({color:0x1d0f05,transparent:true,opacity:.35,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.set(.1,.09,-.42);b.scale.set(1.5,.7,1);S.scene.add(b);
  const A=[];for(let i=0;i<14;i++){const m=new T.Mesh(new T.SphereGeometry(.055,14,10),new T.MeshPhysicalMaterial({color:0x3aa7ff,roughness:.1,clearcoat:1,transparent:true,opacity:.9}));S.scene.add(m);A.push(m)}return{T,P,A,b}})}
function kamKebun(S,az,y,d,el=7,x=0){V3D.orbit(S,az,el,d,[x,y,0]);}
function lblT(S,v,s,dx,dy,col,p,sz=46){if(p<=0)return;const [x,y]=pjp(S,v);line(x,y,x+dx,y+dy,clamp(p*1.6),col,7);fcirc(x,y,12*p,col,'#fff',4);lblS(s,x+dx,y+dy,col,p,sz)}
/* sosok polos tanpa wajah untuk membandingkan tinggi */
function sosokT(x,yb,h,col,p){popAt(p,x,yb,()=>{const r=Math.max(26,h*.105),w=h*.15;g.fillStyle='rgba(30,40,70,.16)';g.beginPath();g.ellipse(0,4,w*1.5,14,0,0,TAU);g.fill();const G=LGa(-w,0,w,0,[[0,col],[1,mixT(col)]]);g.fillStyle=G;rrT(-w,-h+r*2.15,w*2,h-r*2.15,w*.85);g.beginPath();g.arc(0,-h+r,r,0,TAU);g.fill()})}
const mixT=c=>{const n=parseInt(c.slice(1),16),f=v=>Math.round(v*.72);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`},rrT=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
function indukS(){return V3D.get('induk9',S=>{const T=V3D.THREE;const sr=V3D.geoA('tumbuh','sarang');sr.scale.setScalar(1.25);S.scene.add(sr);const eg=V3D.telurGeo(),em=new T.MeshPhysicalMaterial({map:V3D.telurTex(),roughness:.45,clearcoat:.25});const E=[[-.42,.12,.22,.5],[.42,.10,.24,-.6],[.02,.14,-.38,1.3]].map(([x,y,z,r])=>{const m=new T.Mesh(eg,em);m.scale.setScalar(.46);m.position.set(x,y,z);m.rotation.set(1.15,0,r);S.scene.add(m);return m});
  const R=new T.Group();const tb=new T.Mesh(new T.SphereGeometry(1,48,32),new T.MeshPhysicalMaterial({color:0xff9fb6,transparent:true,opacity:.36,roughness:.15,clearcoat:.8,side:T.DoubleSide,depthWrite:false}));tb.scale.set(1.75,1.2,1.2);const an=new T.Mesh(new T.SphereGeometry(1,40,28),new T.MeshStandardMaterial({color:0xff6b8f,roughness:.5}));const te=new T.Mesh(eg,new T.MeshPhysicalMaterial({map:V3D.telurTex(),roughness:.4,transparent:true}));const ku=new T.Mesh(eg,new T.MeshStandardMaterial({color:0xf7e6cf,side:T.DoubleSide,roughness:.6}));ku.geometry=new T.SphereGeometry(1,28,12,0,TAU,Math.PI*.5,Math.PI*.5);const kt=new T.Mesh(new T.SphereGeometry(1,28,12,0,TAU,0,Math.PI*.5),ku.material);R.add(an,te,ku,kt,tb);S.scene.add(R);return{T,sr,E,R,tb,an,te,ku,kt}})}
VIDS.tumbuh9={need3d:true,cermin:true,aset:['tumbuh'],title:'Kok Bisa Biji Kecil Jadi Pohon Besar?',sub:'IPA · Kelas 9 · 3D',uli:'ide',music:'sains',theme:'vector',cap:'chunk',audio:'vid/tumbuh9/',unit:{c:'k9',s:'ipa',t:'Pertumbuhan dan perkembangan'},scenes:[
 {label:'Dari biji',beats:[
  {say:'Pohon sebesar ini dulunya cuma [biji] kecil. Kok bisa?',uli:'hmm',min:6.5,fx:[['whoosh',.2],['whoosh','@3'],['pop','@5'],['hmm','@7']]}],
  draw(k,t){const z=easeIO(k(0,'@3',1.4));langitT(0,t,1010-120*z);const S=V3D.get('pohon9',S=>{const T=V3D.THREE;const G=V3D.tanah(16,7,9);S.scene.add(G);const p=V3D.geoA('tumbuh','pohon');p.position.set(0,-.05,-1.4);p.scale.setScalar(1.35);S.scene.add(p);const b=new T.Mesh(new T.CircleGeometry(2,40),new T.MeshBasicMaterial({color:0x1d0f05,transparent:true,opacity:.35,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.set(.3,.1,-1.6);b.scale.set(1,.5,1);S.scene.add(b);const Q=V3D.tanaman();S.scene.add(Q.G);return{p,b,Q}});S.p.rotation.y=t*.12;const s=1-z;S.p.scale.setScalar(Math.max(.001,1.35*s));S.b.scale.set(Math.max(.01,s),Math.max(.01,.5*s),1);S.Q.set(0,t);S.Q.G.visible=z>.05;S.Q.G.scale.setScalar(lerp(.6,1,z));V3D.orbit(S,Math.sin(t*.3)*4,8-2*z,lerp(18.5,6.4,z),[.22*z,lerp(2.1,-.35,z),lerp(-1,0,z)]);d3p(S);if(z>.9){const [x,y]=pjp(S,S.Q.tengah);g.save();g.strokeStyle='#ffd43b';g.lineWidth=10;g.globalAlpha=k(0,'@5',.4);g.beginPath();g.arc(x,y,230+Math.sin(t*4)*8,0,TAU);g.stroke();g.restore();lblS('biji',x,y-310,'#e8590c',k(0,'@5',.5),64)}qmark(890,420,170,k(0,'@7',.5),t,'#e8590c')}},
 {label:'Berkecambah',beats:[
  {say:'Di dalam tanah, biji menyerap [air] lalu mengembang.',uli:'baca',min:5.5,fx:[['drip','@4'],['drip','@4+0.5'],['bubble','@6']]},
  {say:'Yang keluar pertama adalah [akar], menuju ke bawah.',uli:'baca',min:5.5,fx:[['slide','@3',1.6],['ding','@4']]},
  {say:'Lalu batang mendorong ke atas. Keping biji memberi [cadangan makanan].',uli:'baca',min:7,fx:[['slide','@2',1.8],['pop','@7']]},
  {say:'Daunnya membuka. Sekarang ia bisa membuat makanan [sendiri]!',uli:'ide',min:6.5,fx:[['whoosh','@1',1],['ding','@7']]}],
  draw(k,t){const s=.95*k(0,'@6',1.8)+1.15*easeIO(k(1,'@2',2.4))+2.1*easeIO(k(2,'@1',3.8))+1.9*easeIO(k(3,0,3.6)),h=s/6.1,hr=h*9;const up=easeIO(clamp((s-2.2)/2.6));langitT(k(1,'@2',2.4)*(1-k(1,'@2+2.6',.3))||s>2.1&&s<6.05?hr:0,t,1000);const S=kebun();S.P.set(s,t);S.b.visible=s>3.4;S.b.material.opacity=.3*clamp((s-3.4)/1.5);const wa=k(0,'@3',2.4);S.A.forEach((m,i)=>{const u=clamp(wa*1.9-hash(i*3)*.9),an=hash(i*7)*TAU,r=lerp(1.25,.12,easeIO(u));m.visible=u>0&&u<1;m.position.set(Math.cos(an)*r-.05,-.62+Math.sin(an)*r*.72,.3);m.scale.setScalar(1.2-.5*u)});kamKebun(S,Math.sin(t*.35)*7,lerp(-.75,.18,up),lerp(7.4,12.2,up),7,lerp(.18,0,up));d3p(S);
   const hari=1+Math.round(s/6.1*12);popAt(k(0,.2,.4),205,330,()=>{frect(-130,-50,260,100,34,'#fff','#1c7ed6',7);txt('Hari '+hari,0,18,54,'#1c7ed6',1,'center',900)});const o1=1-k(1,0,.3),o2=1-k(2,0,.3),o3=1-k(3,0,.3);lblT(S,[-.08,-.6,.3],'air',-240,-150,'#1c7ed6',k(0,'@4',.5)*o1,62);lblT(S,[S.P.ujungAkar[0],S.P.ujungAkar[1]+.15,.2],'AKAR',250,30,'#e8590c',k(1,'@4',.5)*o2,66);lblT(S,[S.P.biji[0]+.05,S.P.biji[1],.3],'keping biji|(cadangan makanan)',-215,230,'#e8590c',k(2,'@6',.5)*o3,46);lblT(S,[.62,1.72,.25],'daun:|fotosintesis',150,250,'#2b8a3e',k(3,'@6',.5),48)}},
 {label:'Tumbuh dan berkembang',beats:[
  {say:'Tingginya bertambah dan bisa [diukur]. Ini disebut pertumbuhan.',uli:'hitung',min:6.5,fx:[['slide',.3,1.8],['ding','@6']]},
  {say:'Lalu muncul bunga, tanda makin [dewasa]. Ini disebut perkembangan.',uli:'ide',min:6.5,fx:[['sparkle','@1'],['ding','@7']]}],
  draw(k,t){langitT(0,t,1000);const S=kebun(),s=4.3+1.75*easeIO(k(0,.2,3.4))+.95*easeIO(k(1,0,2.2));S.P.set(s,t);S.A.forEach(m=>m.visible=false);S.b.visible=true;const up=easeIO(k(1,0,1.6));kamKebun(S,Math.sin(t*.35)*3,lerp(.7,.95,up),lerp(13,13.6,up));d3p(S);const Y=S.P.tinggi,X=-1.36,q=k(0,.1,.5);if(q>0){const [x,y0]=pjp(S,[X,0,.2]),y5=pjp(S,[X,3.3,.2])[1],px=(y0-y5)/33;frect(x-58,y5-10,116,y0-y5+14,14,'#ffe066','#e8590c',6);for(let i=0;i<=33;i++){const yy=y0-i*px;line(x+54,yy,x+54-(i%5?22:44),yy,1,'#5c3a00',i%5?4:6);if(i%5===0&&i&&i<33)txt(String(i),x-20,yy+12,34,'#5c3a00',1,'center',900)}const yt=pjp(S,[X,Y,.2])[1],xt=pjp(S,[0,Y,.2])[0];line(x+60,yt,xt+20,yt,1,'#e03131',7,[18,12]);lblS(Math.round(Y*10)+' cm',x+30,yt-62,'#e03131',q,50)}
   lblS('PERTUMBUHAN|bisa diukur',760,1140,'#1c7ed6',k(0,'@6',.5)*(1-k(1,0,.3)),58);const z=k(1,'@2',.5);if(z>0){const [x,y]=pjp(S,[S.P.ujungBatang[0],S.P.ujungBatang[1]+.15,.2]);g.save();g.globalAlpha=z;g.strokeStyle='#ffd43b';g.lineWidth=10;g.beginPath();g.arc(x,y,120+Math.sin(t*4)*7,0,TAU);g.stroke();g.restore()}lblS('PERKEMBANGAN|menuju dewasa',750,1140,'#e8590c',k(1,'@7',.5),58)}},
 {label:'Pertumbuhan primer',beats:[
  {say:'Tumbuhan bertambah tinggi dari [ujung] batang dan ujung akar. Itu pertumbuhan primer.',uli:'baca',min:7.5,fx:[['pop','@4'],['pop','@7'],['ding','@10']]}],
  draw(k,t){langitT(0,t,1000);const S=kebun(),s=4.1+1.3*easeIO(k(0,.2,5.2));S.P.set(s,t);S.b.visible=true;S.A.forEach(m=>m.visible=false);kamKebun(S,Math.sin(t*.35)*6,-1.06,20.2);d3p(S);[[S.P.ujungBatang,'@4','ujung batang',230,-60,-1],[S.P.ujungAkar,'@7','ujung akar',260,-20,1]].forEach(([v,a,l,dx,dy,d])=>{const p=k(0,a,.5);if(p<=0)return;const [x,y]=pjp(S,[v[0],v[1],.2]),r=62+Math.sin(t*5)*8;g.save();g.globalAlpha=p;g.fillStyle=RGa(x,y,0,r*1.7,[[0,'rgba(255,212,59,.75)'],[1,'rgba(255,212,59,0)']]);g.beginPath();g.arc(x,y,r*1.7,0,TAU);g.fill();g.strokeStyle='#e8590c';g.lineWidth=8;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();g.restore();const m=(t*1.4)%1;arrow(x-130,y+(d<0?50-m*40:-50+m*40),x-130,y+(d<0?-60-m*40:60+m*40),p,'#e8590c',14);lblS(l,x+dx,y+dy,'#e8590c',p,46)});lblS('PRIMER: makin tinggi',540,300,'#1c7ed6',k(0,'@9',.5),60)}},
 {label:'Pertumbuhan sekunder',beats:[
  {say:'Batangnya juga makin besar. Itu pertumbuhan [sekunder].',uli:'baca',min:6,fx:[['slide','@1',2.4],['ding','@5']]},
  {say:'Penyebabnya [kambium], lapisan tipis yang terus membuat sel kayu baru.',uli:'eksperimen',min:7,fx:[['sparkle','@1'],['ding','@1+0.4'],['slide','@6',1.6]]}],
  draw(k,t){langitT(0,t,900);const S=V3D.get('kayu9',S=>{const T=V3D.THREE;const G=V3D.tanah(14,6,9);G.position.set(0,-1.35,2.4);S.scene.add(G);const K=V3D.kayu(2.4);K.G.position.y=-.2;S.scene.add(K.G);const b=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0x1d0f05,transparent:true,opacity:.45,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.set(.1,-1.18,.1);S.scene.add(b);return{K,b}});const r=.5+.75*easeIO(k(0,'@1',3.4))+.25*easeIO(k(1,'@5',2.6));S.K.set(r);S.b.scale.setScalar(r*1.35);const gl=k(1,'@1',.5);S.K.K.material.emissiveIntensity=.35+gl*(.5+.4*Math.sin(t*5));V3D.orbit(S,16+Math.sin(t*.3)*10,34,13.4,[0,-.2,0]);d3p(S);const [x0,y0]=pjp(S,[-r*.95,1,0]),[x1]=pjp(S,[r*.95,1,0]);const q=k(0,'@2',.5)*(1-k(1,0,.3));if(q>0){arrow(x0-10,y0-190,x0-100,y0-190,q,'#e8590c',14);arrow(x1+10,y0-190,x1+100,y0-190,q,'#e8590c',14)}lblS('SEKUNDER: makin besar',540,310,'#1c7ed6',k(0,'@5',.5),60);if(gl>0){const [x,y]=pjp(S,[S.K.G.scale.x*.62,1.01,S.K.G.scale.x*.66]);line(x,y,820,1150,clamp(gl*1.5),'#2b8a3e',8);fcirc(x,y,15*gl,'#fff','#2b8a3e',7);lblS('KAMBIUM',820,1170,'#2b8a3e',gl,66)}lblS('satu lingkaran|± satu tahun',250,1170,'#e8590c',k(1,'@5',.5),44)}},
 {label:'Hewan',beats:[
  {say:'Hewan punya caranya sendiri. Ayam bertelur, disebut [ovipar].',uli:'baca',min:6,fx:[['pop','@4'],['ding','@7']]},
  {say:'Kucing mengandung lalu melahirkan anaknya, disebut [vivipar].',uli:'baca',min:6.5,fx:[['heat','@1',1],['pop','@3'],['ding','@6']]},
  {say:'Hiu tertentu bertelur, tetapi telurnya menetas [di dalam] tubuh induk. Itulah ovovivipar.',uli:'ide',min:9,fx:[['pop','@2'],['cut','@5'],['pop','@9'],['ding','@11']]}],
  draw(k,t){bgPagi();const S=indukS(),a=k(1,0,.01)<=0,b=!a&&k(2,0,.01)<=0;S.sr.visible=a;S.E.forEach((m,i)=>{const p=ease(k(0,'@3+'+(i*.25).toFixed(2),.6));m.visible=a&&p>0;m.position.y=[.12,.10,.14][i]+(1-p)*2.2});S.R.visible=!a;S.te.visible=S.ku.visible=S.kt.visible=false;
   if(a){V3D.orbit(S,t*9,38,14,[0,.1,0])}else{V3D.orbit(S,Math.sin(t*.5)*12,14,17,[0,-.5,0]);const keluar=b?easeIO(k(1,'@3',1.8)):easeIO(k(2,'@9',1.8)),be=1+Math.sin(t*2)*.012;S.tb.scale.set(1.75*be,1.2*be,1.2*be);if(b){const gr=lerp(.18,.55,easeIO(k(1,.2,2.2)));S.an.visible=true;S.an.scale.setScalar(gr);S.an.position.set(lerp(-.2,.1,keluar),lerp(-.12,-2.35,keluar),0)}else{const n=k(2,'@5',.8),e=k(2,'@2',.5);S.te.visible=n<=0&&e>0;S.te.scale.setScalar(.72*ease(e)+.001);S.te.rotation.z=1.2+Math.sin(t*9)*.05*k(2,'@4',.3);S.te.position.set(0,-.05,0);const op=n>0;S.ku.visible=S.kt.visible=op;S.ku.scale.setScalar(.56);S.kt.scale.setScalar(.56);S.ku.position.set(-.35*n,-.05-.12*n,0);S.kt.position.set(-.45*n,-.05+.45*n,0);S.kt.rotation.z=.9*n;S.ku.rotation.z=.35*n;S.an.visible=op;S.an.scale.setScalar(.44);S.an.position.set(lerp(.05,.55*n,1)+0,lerp(-.05,-2.35,keluar),0);}}
   d3p(S);
   if(!a){const[x,y]=pjp(S,[-1.1,.95,0]);lblS('tubuh induk',x-10,y-70,'#c2255c',b?k(1,'@1',.5):k(2,'@7',.5),44);const[x2,y2]=pjp(S,[S.an.position.x+.6,S.an.position.y,0]);lblS('anak',x2+110,y2,'#c2255c',b?k(1,'@4',.5):k(2,'@5+0.6',.5),44)}
   const T=[['OVIPAR','bertelur','ayam, bebek, katak','#e8590c',k(0,'@7',.5)*(1-k(1,0,.2))],['VIVIPAR','melahirkan','kucing, sapi, paus','#c2255c',k(1,'@6',.5)*(1-k(2,0,.2))],['OVOVIVIPAR','bertelur, menetas di dalam induk','hiu dan ular tertentu','#1c7ed6',k(2,'@11',.5)]];T.forEach(([n,m,c,col,p])=>popAt(p,540,345,()=>{frect(-440,-115,880,230,42,'#fff',col,8);txt(n,0,-28,84,col,1,'center',900);txt(m,0,32,46,NV,1,'center',900);txt(c,0,86,42,'#5b6b80',1,'center',800)}))}},
 {label:'Manusia',beats:[
  {say:'Manusia juga tumbuh, dari bayi sampai dewasa. Kuncinya [gizi seimbang].',uli:'baca',min:7,fx:[['pop',.3],['pop',1],['pop',1.7],['pop',2.4],['ding','@8']]},
  {say:'Kurang gizi terlalu lama membuat anak gagal tumbuh, disebut [stunting].',uli:'hmm',min:6.5,fx:[['hmm','@0'],['ding','@9']]}],
  draw(k,t){bgPagi();const o=1-k(1,0,.35),y=1040;if(o>0){g.save();g.globalAlpha=o;line(90,y,990,y,1,'#c98f5a',8);[[160,'bayi',150,'#ffa94d'],[375,'anak',330,'#51cf66'],[610,'remaja',500,'#339af0'],[860,'dewasa',590,'#7048e8']].forEach(([x,l,h,c],i)=>{const p=k(0,.2+i*.7,.55);sosokT(x,y,h,c,p);txt(l,x,y+62,46,NV,p,'center',900)});const q=k(0,1.2,3);poly([...Array(41)].map((_,i)=>{const u=i/40,xs=[160,375,610,860],hs=[150,330,500,590],j=Math.min(2,Math.floor(u*3)),f=u*3-j;return[lerp(xs[j],xs[j+1],f),y-lerp(hs[j],hs[j+1],f)-50]}).slice(0,Math.max(2,Math.round(41*q))),q>0?1:0,'#e8590c',9);[['nasi','#fcc419'],['lauk','#e8590c'],['sayur','#2b8a3e'],['buah','#c2255c'],['susu','#1c7ed6']].forEach(([l,c],i)=>popAt(k(0,'@7+'+(i*.15).toFixed(2),.45),160+i*190,1195,()=>{frect(-84,-44,168,88,40,c,'#fff',6);txt(l,0,16,46,'#fff',1,'center',900)}));g.restore()}
   const p=k(1,.1,.5);if(p>0){lblS('umur sama: 5 tahun',540,320,'#1c7ed6',p,52);line(120,y,960,y,p,'#c98f5a',8);sosokT(330,y,560,'#51cf66',p);sosokT(740,y,410,'#ffa94d',k(1,.4,.5));line(180,y-560,900,y-560,k(1,.8,.6),'#2b8a3e',7,[20,14]);line(600,y-410,900,y-410,k(1,1.1,.6),'#e03131',7,[20,14]);const a=k(1,'@5',.5);arrow(890,y-425,890,y-548,a,'#e03131',12);lblS('gizi cukup',330,y+75,'#2b8a3e',k(1,.6,.5),46);lblS('kurang gizi lama',740,y+75,'#e8590c',k(1,'@1',.5),46);lblS('STUNTING',540,y+185,'#e03131',k(1,'@9',.5),68)}}},
 {label:'Ringkasan',beats:[
  {say:'Pertumbuhan bisa diukur. Perkembangan menuju [dewasa].',uli:'baca',min:6.5,fx:[['ding','@5']]},
  {say:'Tantangan! Batang mangga makin besar tiap tahun. Itu pertumbuhan [primer] atau sekunder?',uli:'sorak',min:8,fx:[['tada',0],['hmm','@10']]}],
  draw(k,t){langitT(0,t,1000);const b=k(1,0,.4);if(b<=0)[['Pertumbuhan','ukuran bertambah, bisa diukur','#1c7ed6'],['Perkembangan','menuju dewasa, misalnya berbunga','#e8590c'],['Primer','ujung akar dan batang: makin tinggi','#2b8a3e'],['Sekunder','kambium: batang makin besar','#7048e8'],['Ovipar, vivipar, ovovivipar','bertelur, melahirkan, gabungannya','#c2255c']].forEach(([a,c,col],i)=>popAt(k(0,.2+i*.6,.5),540,340+i*190,()=>{frect(-440,-76,880,152,34,'#fff',col,7);txt(a,0,-8,54,col,1,'center',900);txt(c,0,50,42,NV,1,'center',800)}));
   else{const S=V3D.get('kayu9',()=>({}));if(S.K){const r=1+.35*((t*.35)%1);S.K.set(r);S.b.scale.setScalar(r*1.35);S.K.K.material.emissiveIntensity=.35;V3D.orbit(S,16+Math.sin(t*.3)*10,34,12.8,[0,-.1,0]);d3p(S)}frect(130,250,820,150,40,'#fff','#e8590c',8);txt('TANTANGAN!',540,355,86,'#e8590c',b,'center',900);lblS('primer?',310,1170,'#2b8a3e',k(1,'@9',.5),62);lblS('sekunder?',770,1170,'#7048e8',k(1,'@11',.5),62)}}}]};
/* ===== sel8: pengenalan sel (bentuk dari Blender, lib/sel.bin) ===== */
function bgMikro(t=0){g.save();g.fillStyle=LGa(0,0,0,1920,[[0,'#123a5e'],[.5,'#14506b'],[1,'#0c2740']]);g.fillRect(0,0,1080,1920);g.fillStyle=RGa(540,760,60,900,[[0,'rgba(120,225,220,.42)'],[1,'rgba(120,225,220,0)']]);g.fillRect(0,0,1080,1920);for(let i=0;i<16;i++){const x=hash(i*3+1)*1080+Math.sin(t*.25+i)*26,y=(hash(i*7+2)*1920-t*(7+9*hash(i)))%1920,r=16+58*hash(i*5+3);g.fillStyle=`rgba(190,245,240,${.05+.06*hash(i*9)})`;g.beginPath();g.arc(x,(y+1920)%1920,r,0,TAU);g.fill()}g.restore()}
function selS(key,j){return V3D.get(key,S=>{const T=V3D.THREE,C=V3D.sel(j);S.scene.add(C.G);const Z=[];for(let i=0;i<10;i++){const m=new T.Mesh(new T.SphereGeometry(.05,14,10),new T.MeshPhysicalMaterial({color:i%2?0xffd43b:0x4dabf7,roughness:.2,clearcoat:1,emissive:i%2?0xb37400:0x0b5cad,emissiveIntensity:.4}));m.visible=false;S.scene.add(m);Z.push(m)}return{T,C,Z}})}
function orgS(key,n,sc=1){return V3D.get(key,S=>{const m=V3D.geoA('sel',n,{roughness:.4});const G=new V3D.THREE.Group();G.add(m);m.scale.setScalar(sc);S.scene.add(G);return{m,G}})}
/* percikan energi bercahaya keluar dari titik (x,y) */
function percik(x,y,t,p,col='#ffe066',n=10,R=330){if(p<=0)return;for(let i=0;i<n;i++){const u=(t*.55+i/n)%1,a=i*2.4+Math.floor(t*.55+i/n)*1.7,r=90+R*u,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r*.8;g.save();g.globalAlpha=p*(1-u)*clamp(u*6);g.translate(X,Y);g.rotate(a);g.scale(1.7,1.7);g.fillStyle=RGa(0,0,0,52,[[0,'rgba(255,240,150,.8)'],[1,'rgba(255,240,150,0)']]);g.beginPath();g.arc(0,0,52,0,TAU);g.fill();g.fillStyle=col;g.beginPath();[[-8,-30],[16,-30],[4,-6],[20,-6],[-12,32],[-3,4],[-18,4]].forEach(([a,b],j)=>j?g.lineTo(a,b):g.moveTo(a,b));g.closePath();g.fill();g.restore()}}
function sinar(x0,y0,x1,y1,t,p,n=4){if(p<=0)return;const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;g.save();g.lineCap='round';for(let i=0;i<n;i++){const o=(i-(n-1)/2)*62;for(let j=0;j<3;j++){const u=((t*.6+j/3+i*.13)%1),v=Math.min(1,u+.16);g.globalAlpha=p*Math.sin(Math.PI*u)*.95;g.strokeStyle='#ffd43b';g.lineWidth=15;g.beginPath();g.moveTo(x0+dx*u+nx*o,y0+dy*u+ny*o);g.lineTo(x0+dx*v+nx*o,y0+dy*v+ny*o);g.stroke()}}g.restore()}
function matahari(x,y,r,t,p){popAt(p,x,y,()=>{g.fillStyle=RGa(0,0,r*.4,r*2.6,[[0,'rgba(255,230,120,.75)'],[1,'rgba(255,230,120,0)']]);g.beginPath();g.arc(0,0,r*2.6,0,TAU);g.fill();g.save();g.rotate(t*.2);for(let i=0;i<12;i++){g.rotate(TAU/12);g.fillStyle='#ffc53d';g.beginPath();g.moveTo(-r*.13,-r*1.15);g.lineTo(0,-r*1.55);g.lineTo(r*.13,-r*1.15);g.fill()}g.restore();fcirc(0,0,r,'#ffd43b','#ffb300',8)})}
const TINGKAT=['sel','jaringan','organ','sistem organ'];
VIDS.sel8={need3d:true,cermin:true,aset:['sel'],title:'Kok Bisa Daun Memasak Makanan, Kulitmu Tidak?',sub:'IPA · Kelas 8 · 3D',uli:'eksperimen',music:'sains',theme:'vector',cap:'chunk',audio:'vid/sel8/',unit:{c:'k8',s:'ipa',t:'Pengenalan sel'},scenes:[
 {label:'Daun dan kulit',beats:[
  {say:'Daun bisa membuat [makanan] sendiri dari cahaya matahari.',uli:'baca',min:6,fx:[['pop',.2],['heat','@6',1.4],['sparkle','@3']]},
  {say:'Kulitmu juga sering kena matahari. Kok [tidak] bisa?',uli:'hmm',min:5.5,fx:[['pop','@0'],['hmm','@6']]}],
  draw(k,t){bgPagi();const S=V3D.get('daunkulit',S=>{const T=V3D.THREE,G=new T.Group();const m=new T.Mesh(V3D.ASET.sel.g.daun,new T.MeshStandardMaterial({map:V3D.ASET.sel.t.daun,side:T.DoubleSide,roughness:.45,emissive:0x2f6b1a,emissiveIntensity:.2}));m.position.x=-.5;G.add(m);const tk=new T.Mesh(new T.CylinderGeometry(.018,.026,.34,10),new T.MeshStandardMaterial({color:0x6fae3a}));tk.rotation.z=Math.PI/2;tk.position.set(-.66,-.01,0);G.add(tk);S.scene.add(G);const q=V3D.kotakTumpul(1.5,.62,1,.14,18),P=q.attributes.position,C=new Float32Array(P.count*3);for(let i=0;i<P.count;i++){const y=P.getY(i),n=.02*Math.sin(P.getX(i)*13)+.02*Math.sin(P.getZ(i)*11);const c=y+n>.17?[.93,.62,.42]:y+n>-.04?[.90,.42,.38]:[.97,.78,.42];C.set(c,i*3)}q.setAttribute('color',new T.BufferAttribute(C,3));const kl=new T.Mesh(q,new T.MeshStandardMaterial({vertexColors:true,roughness:.6}));S.scene.add(kl);const h=new T.MeshStandardMaterial({color:0x4a2c17});for(let i=0;i<7;i++){const b=new T.Mesh(new T.ConeGeometry(.014,.26,6),h);b.position.set(-.55+hash(i*3)*1.1,.40,-.35+hash(i*5)*.7);b.rotation.z=-.35;kl.add(b)}return{G,kl}});const b=easeIO(k(1,0,.9));S.G.scale.setScalar(ease(k(0,.1,.7))*lerp(1.25,1.0,b)+.001);S.G.position.set(0,lerp(-.25,.62,b),0);S.G.rotation.set(.75+.05*Math.sin(t),-.45+.1*Math.sin(t*.6),.12);S.kl.visible=b>0;S.kl.scale.setScalar(Math.max(.001,ease(k(1,.1,.7))));S.kl.position.set(0,-.62,0);S.kl.rotation.set(.35,-.5+.12*Math.sin(t*.7),0);V3D.orbit(S,0,8,6.6,[0,-.25,0]);d3p(S);matahari(215,380,92,t,k(0,.1,.6));const y1=lerp(860,640,b);sinar(300,450,560,y1-80,t,k(0,'@4',.5));sinar(270,520,480,1010,t,k(1,'@2',.5));lblS('makanan!',780,lerp(700,470,b),'#2b8a3e',k(0,'@3',.5),58);lblS('daun ✓',860,lerp(1130,760,b),'#2b8a3e',k(0,.8,.5),50);lblS('kulit ?',880,1165,'#e8590c',k(1,'@0',.5),50);qmark(890,960,150,k(1,'@6',.5),t,'#e8590c')}},
 {label:'Diperbesar',beats:[
  {say:'Yuk, kita [perbesar] daunnya dengan mikroskop.',uli:'teropong',min:5,fx:[['whoosh','@2',1.4]]},
  {say:'Ada kotak-kotak kecil! Itulah [sel], satuan terkecil makhluk hidup.',uli:'ide',min:7,fx:[['sparkle','@0'],['ding','@4']]}],
  draw(k,t){bgMikro(t);const z=easeIO(k(0,'@1',2.8)),w=clamp((z-.45)/.3);if(w<1){const S=V3D.get('daunkulit',()=>({}));if(S.G){S.kl.visible=false;S.G.scale.setScalar(1.25);S.G.position.set(0,-.1,0);S.G.rotation.set(lerp(.75,1.45,z),lerp(-.45,0,z),0);V3D.orbit(S,0,4,lerp(6.4,1.1,Math.min(1,z*1.5)),[0,lerp(-.25,-.1,z),0]);d3p(S)}}
   if(w>0){const S=V3D.get('lapis9',S=>{const G=V3D.selLapis();S.scene.add(G);return{G}});g.save();g.globalAlpha=w;const q=k(0,'@1+1.6',1.6),c=k(1,'@3',1.6);V3D.orbit(S,Math.sin(t*.4)*9,Math.sin(t*.3)*5,lerp(19,lerp(16,11.5,easeIO(c)),easeIO(q)),[0,lerp(-.2,-.35,c),0]);d3p(S);g.restore();const s=k(1,'@4',.5);if(s>0){const a=pjp(S,[-1.06,1.4,0]),b=pjp(S,[1.06,-1.4,0]);g.save();g.globalAlpha=s;g.strokeStyle='#ffe066';g.lineWidth=12+3*Math.sin(t*5);g.beginPath();g.roundRect(a[0]-6,a[1]-6,b[0]-a[0]+12,b[1]-a[1]+12,70);g.stroke();g.restore()}}
   const x=Math.round(Math.pow(10,z*2.602));lblS('× '+(x<10?x:Math.round(x/5)*5),205,330,'#1c7ed6',k(0,'@1',.4),58);lblS('SEL|satuan terkecil makhluk hidup',540,1165,'#e8590c',k(1,'@4',.5),52)}},
 {label:'Sel hewan',beats:[
  {say:'Tubuhmu juga tersusun dari sel. Ini sel [hewan], mirip sel tubuhmu.',uli:'baca',min:6.5,fx:[['pop',.1],['ding','@7']]},
  {say:'Yang ungu ini [nukleus]. Ia mengatur semua kegiatan sel.',uli:'baca',min:5.5,fx:[['pop','@3']]},
  {say:'Di pinggir ada [membran sel], penjaga keluar masuknya zat.',uli:'baca',min:6,fx:[['pop','@3'],['bubble','@6'],['bubble','@7']]},
  {say:'Yang oranye [mitokondria]. Di sini respirasi sel menghasilkan energi!',uli:'ide',min:7.5,fx:[['pop','@2'],['whoosh','@3+0.4'],['sparkle','@7']]}],
  draw(k,t){bgMikro(t);const S=selS('selH','h'),n=k(1,'@1',.4),m=k(2,'@1',.4),e=k(3,'@1',.4),z=easeIO(k(3,'@3',1.2));S.C.sorot(e>0?'mito':m>0?'tepi':n>0?'inti':null,e>0?e:m>0?m:n,t);S.C.G.scale.setScalar(Math.max(.001,ease(k(0,.1,.8))));S.C.G.rotation.set(-.12+.05*Math.sin(t*.7),.22*Math.sin(t*.5),0);S.Z.forEach((o,i)=>{const u=(t*.3+i*.1)%1,a=i*.63+.3,inn=i%2;const r=inn?lerp(1.55,.62,u):lerp(.62,1.55,u);o.visible=m>0&&e<=0;o.position.set(Math.cos(a)*r,Math.sin(a)*r,.16);o.scale.setScalar(m*Math.sin(Math.PI*u)*1.5+.001)});const c=[lerp(0,.10,z),lerp(-.42,.76,z)];V3D.orbit(S,0,0,lerp(8.6,1.6,z),[c[0],c[1],0]);if(z<1){d3p(S)}
   if(z>.55){const M=orgS('mitoB','mito1');g.save();g.globalAlpha=clamp((z-.55)/.35);M.G.rotation.set(-.35+.1*Math.sin(t*.8),.35*Math.sin(t*.5),.10);V3D.orbit(M,0,0,6.6,[0,-.42,0]);d3p(M);g.restore();percik(540,740,t,k(3,'@7',.6));lblS('MITOKONDRIA|penghasil energi',540,1160,'#e8590c',k(3,'@4',.5),56)}
   const h=1-k(1,0,.3);lblS('SEL HEWAN',540,310,'#c2255c',k(0,'@7',.5)*(1-z),62);if(z<=0){lblT(S,[.2,.18,.1],'NUKLEUS|pengatur sel',190,-300,'#7048e8',k(1,'@3',.5)*(1-k(2,0,.3)),48);lblT(S,[-.72,-.80,.05],'MEMBRAN SEL|penjaga zat',90,215,'#c2255c',k(2,'@3',.5)*(1-k(3,0,.3)),48)}}},
 {label:'Sel tumbuhan',beats:[
  {say:'Ini sel [tumbuhan]. Bagian tadi ada semua, tetapi ada tambahannya.',uli:'baca',min:6.5,fx:[['pop',.1],['ding','@2']]},
  {say:'Ada [dinding sel] yang kaku. Bentuknya jadi kotak dan kuat.',uli:'baca',min:6,fx:[['pop','@1'],['click','@8']]},
  {say:'Ada [vakuola] besar di tengah, tempat menyimpan air.',uli:'baca',min:5.5,fx:[['drip','@1'],['drip','@7']]},
  {say:'Dan ini rahasianya: [kloroplas], tempat fotosintesis!',uli:'ide',min:7,fx:[['tada','@3'],['whoosh','@3+0.4'],['heat','@4',1.2]]}],
  draw(k,t){bgMikro(t);const S=selS('selT','t'),d=k(1,'@0',.4),v=k(2,'@0',.4),e=k(3,'@2',.4),z=easeIO(k(3,'@3+0.3',1.2));S.C.sorot(e>0?'kloro':v>0&&k(3,0,.1)<=0?'vak':d>0&&v<=0?'tepi':null,e>0?e:v>0?v:d,t);S.C.G.scale.setScalar(Math.max(.001,ease(k(0,.1,.8))*.94));S.C.G.rotation.set(-.12+.05*Math.sin(t*.7),.22*Math.sin(t*.5),0);S.C.gr.material.color.set(0xffe066);V3D.orbit(S,0,0,lerp(9.2,1.6,z),[lerp(0,-.68,z),lerp(-.46,.09,z),0]);if(z<1)d3p(S);
   if(z>.55){const M=orgS('kloB','kloro1');g.save();g.globalAlpha=clamp((z-.55)/.35);M.G.rotation.set(-.42+.1*Math.sin(t*.8),.35*Math.sin(t*.5),.10);V3D.orbit(M,0,0,6.8,[0,-.30,0]);d3p(M);g.restore();const f=k(3,'@4',.5);matahari(190,330,66,t,f);sinar(265,390,480,640,t,f);[['cahaya',420,300,'#e67700'],['makanan',830,560,'#2b8a3e'],['oksigen',855,420,'#1c7ed6']].forEach(([l,x,y,c],i)=>lblS(l,x,y,c,k(3,'@4+'+(i*.5).toFixed(1),.5),44));lblS('KLOROPLAS|dapur fotosintesis',540,1160,'#2b8a3e',k(3,'@3+1',.5),56)}
   lblS('SEL TUMBUHAN',540,300,'#2b8a3e',k(0,'@2',.5)*(1-z),60);if(z<=0){const o=1-k(3,0,.3);lblT(S,[.96,-.85,.02],'DINDING SEL|kaku dan kuat',-110,215,'#2b8a3e',k(1,'@1',.5)*(1-k(2,0,.3)),48);lblT(S,[0,.05,.15],'VAKUOLA|menyimpan air',0,410,'#1c7ed6',k(2,'@1',.5)*o,48)}}},
 {label:'Bandingkan',beats:[
  {say:'Sel kulitmu tidak punya [kloroplas]. Jadi energimu datang dari makanan.',uli:'ide',min:7,fx:[['cut','@2'],['ding','@4']]},
  {say:'Ingat, dinding sel dan kloroplas [hanya] ada di sel tumbuhan.',uli:'baca',min:6.5,fx:[['tick','@1'],['tick','@4'],['ding','@6']]}],
  draw(k,t){bgMikro(t);const S=V3D.get('selDua',S=>{const a=V3D.sel('h'),b=V3D.sel('t');S.scene.add(a.G,b.G);return{a,b}});S.a.sorot(null);S.b.sorot(k(0,'@3',.4)>0?'kloro':null,k(0,'@3',.4),t);S.a.G.position.set(-1.16,0,0);S.b.G.position.set(1.16,0,0);const p=ease(k(0,.1,.7));S.a.G.scale.setScalar(p*.86+.001);S.b.G.scale.setScalar(p*.70+.001);[S.a.G,S.b.G].forEach((o,i)=>o.rotation.set(-.12,.22*Math.sin(t*.5+i),0));V3D.orbit(S,0,0,16.2,[0,-1.86,0]);d3p(S);lblS('hewan',290,290,'#c2255c',p,48);lblS('tumbuhan',790,290,'#2b8a3e',p,48);
   const R=[['nukleus',1,1],['mitokondria',1,1],['dinding sel',0,1],['kloroplas',0,1]];popAt(k(0,.5,.5),540,1035,()=>{frect(-450,-235,900,470,40,'#fff','#74c0fc',7);R.forEach(([n,a,b],i)=>{const y=-174+i*116,h=k(1,i===2?'@1':'@4',.4)*(i>1?1:0);if(h>0){g.save();g.globalAlpha=h;frect(-432,y-52,864,104,24,'#d3f9d8',null);g.restore()}if(i)line(-410,y-58,410,y-58,1,'#e9ecef',4);txt(n,0,y+19,56,NV,1,'center',900);[[a,-330],[b,330]].forEach(([v,x])=>v?check(x,y,30,1,'#2b8a3e'):cross(x,y,26,1,'#e03131'))})})}},
 {label:'Dari sel ke sistem',beats:[
  {say:'Sel sejenis yang bekerja sama membentuk [jaringan].',uli:'baca',min:6,fx:[['pop',.2],['pop','@3'],['slide','@4',1],['ding','@6']]},
  {say:'Beberapa jaringan menyusun [organ], contohnya jantung.',uli:'baca',min:6,fx:[['whoosh','@2'],['ding','@3'],['hop','@5'],['hop','@5+0.8']]},
  {say:'Organ-organ yang bekerja sama menjadi [sistem organ].',uli:'baca',min:6,fx:[['whoosh','@1'],['ding','@5']]}],
  draw(k,t){bgMikro(t);const S=V3D.get('tingkat9',S=>{const T=V3D.THREE,ge=V3D.selOtot(),mt=new T.MeshStandardMaterial({vertexColors:true,roughness:.5}),nm=new T.MeshStandardMaterial({color:0x5f3dc4,roughness:.4}),J=new T.Group(),C=[];const po=[[0,0,0]];for(let r=-1;r<=1;r++)for(let c=-3;c<=3;c++)for(let z=0;z<2;z++)if(r||c||z)po.push([c*.56+(z?.28:0),r*1.22+(c%2?.6:0),-z*.45]);po.forEach(([x,y,z],i)=>{const m=new T.Mesh(ge,mt),q=new T.Mesh(new T.SphereGeometry(.11,14,10),nm);q.scale.set(1,1.7,.7);q.position.z=.245;m.add(q);m.position.set(x,y,z);J.add(m);C.push({m,x,y,z,i})});S.scene.add(J);const H=new T.Group(),h=V3D.geoA('sel','jantung',{roughness:.38});H.add(h);S.scene.add(H);const V=new T.Group(),mer=new T.MeshPhysicalMaterial({color:0xe03131,roughness:.35,clearcoat:.5}),bir=new T.MeshPhysicalMaterial({color:0x3b6fe0,roughness:.35,clearcoat:.5}),K=[];[[[[.08,.62,.05],[.35,1.3,0],[1.15,1.15,0],[1.35,.2,0],[1.2,-.95,0],[.6,-1.5,0],[0,-1.58,0]],mer],[[[0,-1.58,0],[-.6,-1.5,0],[-1.2,-.95,0],[-1.35,.2,0],[-1.15,1.15,0],[-.45,1.3,0],[-.42,.6,0]],bir]].forEach(([p,mm],j)=>{const cv=new T.CatmullRomCurve3(p.map(a=>new T.Vector3(...a)));V.add(new T.Mesh(new T.TubeGeometry(cv,80,.085,12),mm));for(let i=0;i<8;i++){const b=new T.Mesh(new T.SphereGeometry(.125,16,12),new T.MeshPhysicalMaterial({color:j?0x9dbbff:0xff9c9c,roughness:.3,clearcoat:.8}));V.add(b);K.push({b,cv,o:i/8})}});for(let i=0;i<9;i++){const x=(i-4)*.17,c=new T.CatmullRomCurve3([[.8,-1.36,0],[.35,-1.56-.055*(i-4),.05],[-.35,-1.56-.055*(i-4),.05],[-.8,-1.36,0]].map(a=>new T.Vector3(...a)));V.add(new T.Mesh(new T.TubeGeometry(c,30,.022,8),i%2?mer:bir))}S.scene.add(V);return{J,C,H,V,K}});
   const a=k(0,'@2',1.6),o=easeIO(k(1,'@1',1.3)),s=easeIO(k(2,'@0',1.4));S.J.visible=o<.98;S.C.forEach(c=>{const p=c.i?ease(clamp(a*2.4-hash(c.i*3)*1.2)):ease(k(0,.1,.6));c.m.visible=p>.01;c.m.scale.setScalar(p+.001);c.m.position.set(c.x,c.y,c.z)});S.J.scale.setScalar(lerp(lerp(1.15,.62,easeIO(a)),.12,o));S.J.rotation.set(0,.25*Math.sin(t*.6),.18);const bt=Math.pow(Math.max(0,Math.sin(t*5)),6)*.05+Math.pow(Math.max(0,Math.sin(t*5-.9)),8)*.03;S.H.visible=o>.02;S.H.scale.setScalar((lerp(.15,.80,o)*lerp(1,.68,s))*(1+bt));S.H.rotation.y=.35*Math.sin(t*.6)*(1-s*.7);S.H.position.y=lerp(-.2,.12,s);S.V.visible=s>.02;S.V.scale.setScalar(Math.max(.01,s*.85));S.V.position.y=-.2;S.K.forEach(q=>{const u=(q.o+t*.09)%1;q.b.position.copy(q.cv.getPoint(u))});V3D.orbit(S,0,3,lerp(8.6,9.6,s),[0,lerp(-.42,-.62,s),0]);d3p(S);
   const n=s>.5?3:o>.5?2:k(0,'@5',.1)>0?1:0;TINGKAT.forEach((l,i)=>{const p=i===0?k(0,.2,.4):i===1?k(0,'@6',.4):i===2?k(1,'@3',.4):k(2,'@5',.4);const on=i===n,x=[130,352,582,866][i],w=[150,234,176,312][i];popAt(p,x,320,()=>{frect(-w/2,-46,w,92,28,on?'#e8590c':'#fff','#e8590c',6);txt(l,0,16,46,on?'#fff':'#e8590c',1,'center',900)})});
   const L=[['sel otot jantung',k(0,.5,.4)*(1-k(0,'@4',.3))],['jaringan otot jantung',k(0,'@6',.5)*(1-k(1,0,.3))],['jantung',k(1,'@5',.5)*(1-k(2,0,.3))],['sistem peredaran darah',k(2,'@5',.5)]];L.forEach(([l,p],i)=>lblS(l,540,i===3?1075:1250,'#1c7ed6',p,54))}},
 {label:'Ringkasan',beats:[
  {say:'Jadi, semua makhluk hidup tersusun dari [sel].',uli:'baca',min:6.5,fx:[['ding','@6']]},
  {say:'Tantangan! Selain kloroplas, bagian apa yang hanya ada di sel [tumbuhan]?',uli:'sorak',min:8,fx:[['tada',0],['hmm','@9']]}],
  draw(k,t){bgMikro(t);const b=k(1,0,.4);if(b<=0)[['Nukleus','mengatur kegiatan sel','#7048e8'],['Mitokondria','respirasi, menghasilkan energi','#e8590c'],['Kloroplas','fotosintesis, hanya di tumbuhan','#2b8a3e'],['Dinding sel','kaku, hanya di tumbuhan','#1c7ed6'],['Sel → jaringan → organ','→ sistem organ','#c2255c']].forEach(([a,c,col],i)=>popAt(k(0,.2+i*.6,.5),540,340+i*190,()=>{frect(-440,-76,880,152,34,'#fff',col,7);txt(a,0,-8,54,col,1,'center',900);txt(c,0,50,42,NV,1,'center',800)}));
   else{const S=selS('selT','t');S.C.sorot(null);S.Z.forEach(o=>o.visible=false);S.C.G.scale.setScalar(.86);S.C.G.rotation.set(-.12,.3*Math.sin(t*.6),0);V3D.orbit(S,0,0,9.2,[0,-.30,0]);d3p(S);frect(130,235,820,150,40,'#fff','#e8590c',8);txt('TANTANGAN!',540,340,86,'#e8590c',b,'center',900);qmark(880,1100,170,k(1,'@9',.5),t,'#ffd43b')}}}]};
/* ===== virus10: virus dan peranannya (bentuk dari Blender, lib/virus.bin) ===== */
let VIRBL=null;
/* virus kabur di kejauhan (latar tidak fokus), memakai satu gambar kecil yang diperbesar */
function virusJauh(t,a=1,n=7){if(!VIRBL){const R=V3D.get('virKecil',S=>{const m=V3D.virM('amplop',{},0xffffff,.5);S.scene.add(m);return{m}});V3D.orbit(R,20,10,4.6);const s=V3D.render(R);VIRBL=document.createElement('canvas');VIRBL.width=VIRBL.height=30;VIRBL.getContext('2d').drawImage(s,0,90,900,900,2,2,26,26)}
 g.save();g.imageSmoothingQuality='high';for(let i=0;i<n;i++){const r=110+150*hash(i*5+2),x=hash(i*3+4)*1080+Math.sin(t*.22+i*2)*40,y=((hash(i*7+1)*1500-t*(9+8*hash(i)))%1500+1500)%1500;g.globalAlpha=a*(.13+.13*hash(i*9));g.save();g.translate(x,y);g.rotate(t*.05*(i%2?1:-1)+i);g.drawImage(VIRBL,-r/2,-r/2,r,r);g.restore()}g.restore()}
function bgVir(t,a=1){bgMikro(t);virusJauh(t,a)}
/* satu virus tajam sebagai gambar, dipakai untuk kerumunan (ringan untuk HP) */
let VIRTJ=null;function virusTajam(){if(!VIRTJ){const R=V3D.get('virKecil',()=>({}));VIRTJ=[0,70,140,220].map(z=>{R.m.rotation.set(.3,z,0);V3D.orbit(R,z,12,4.6);const s=V3D.render(R),c=document.createElement('canvas');c.width=c.height=230;c.getContext('2d').drawImage(s,0,90,900,900,0,0,230,230);return c})}return VIRTJ}
function kerumun(t,p,n=46){if(p<=0)return;virusJauh(t,0);const T=virusTajam(),A=[];for(let i=0;i<n;i++)A.push(i);A.map(i=>[hash(i*13+3),i]).sort((a,b)=>a[0]-b[0]).forEach(([z,i])=>{const a=i*2.39996,R=Math.sqrt((i+.5)/n),u=ease(clamp(p*1.9-R*.9)),x=540+Math.cos(a)*R*600*u+Math.sin(t*1.1+i)*10,y=720+Math.sin(a)*R*640*u+Math.cos(t*.9+i*2)*10,s=lerp(70,190,z)*u*(1+.04*Math.sin(t*2+i));if(u<=0)return;g.save();g.globalAlpha=lerp(.6,1,z);g.translate(x,y);g.rotate(Math.sin(t*.5+i)*.25+i);g.drawImage(T[i%4],-s/2,-s/2,s,s);g.restore()})}
function litikS(){return V3D.get('litik10',S=>{const L=V3D.litik();S.scene.add(L.G);return{L}})}
VIDS.virus10={need3d:true,cermin:true,aset:['virus'],title:'Kok Bisa Satu Virus Jadi Ratusan?',sub:'IPA · Kelas 10 · 3D',uli:'eksperimen',music:'sains',theme:'vector',cap:'chunk',audio:'vid/virus10/',unit:{c:'k10',s:'ipa',t:'Virus dan peranannya'},scenes:[
 {label:'Diam, lalu ratusan',beats:[
  {say:'Di luar sel, virus [diam] saja. Tidak makan, tidak bernapas.',uli:'teropong',min:4.6,fx:[['whoosh',.1],['pop','@4'],['cut','@6'],['cut','@8']]},
  {say:'Begitu masuk selmu, satu virus jadi [ratusan]! Kok bisa?',uli:'hmm',min:4.6,fx:[['slide','@1',.8],['bubble','@5'],['tada','@6'],['hmm','@7']]}],
  draw(k,t){bgVir(t);const S=V3D.get('hinggap',S=>{const m=V3D.virM('amplop'),d=V3D.virM('dome',{roughness:.5},0xffd0c0,.5);S.scene.add(m,d);return{m,d}});const h=easeIO(k(1,'@0',1.3)),r=k(1,'@5',1.6),a=ease(k(0,.1,1));S.d.position.set(0,-2.6,-.4);S.m.scale.setScalar(lerp(.4,.84,a)*lerp(1,.36,h)*(1-clamp((h-.92)/.08))+.001);S.m.position.set(Math.sin(t*.7)*.10,lerp(.55+.10*Math.sin(t*1.2),-2.2,h*h),lerp(0,-.2,h));S.m.rotation.set(.25+.1*Math.sin(t*.5),t*.22,0);V3D.orbit(S,0,lerp(10,20,h),lerp(9.6,8.2,h),[0,lerp(-.75,-1.4,h),0]);if(r<.5){g.save();g.globalAlpha=1-clamp((r-.15)/.3);d3p(S);g.restore()}
   lblS('sel tubuhmu',540,1370,'#c2255c',k(0,.9,.5)*(1-k(1,'@2',.3)),50);lblS('makan ✕',250,1040,'#e03131',k(0,'@6',.4)*(1-k(1,0,.3)),50);lblS('bernapas ✕',800,1040,'#e03131',k(0,'@8',.4)*(1-k(1,0,.3)),50);const c=k(1,'@1+0.6',.5)*(1-clamp((r-.2)/.3));if(c>0){g.save();g.strokeStyle='#ffe066';g.lineWidth=10;for(let i=0;i<3;i++){const u=((t*.9+i/3)%1);g.globalAlpha=c*(1-u);g.beginPath();g.ellipse(540,905,60+u*300,24+u*110,0,0,TAU);g.stroke()}g.restore()}kerumun(t,r);lblS('1 → ratusan',540,330,'#e8590c',k(1,'@6',.5),84)}},
 {label:'Isi virus',beats:[
  {say:'Virus [bukan] sel. Bentuknya jauh lebih sederhana.',uli:'baca',min:3.4,fx:[['pop',.1],['ding','@1']]},
  {say:'Luarnya selubung protein, namanya [kapsid].',uli:'baca',min:3.9,fx:[['pop','@4']]},
  {say:'Di dalamnya ada materi genetik, [DNA] atau [RNA] saja.',uli:'baca',min:4.4,fx:[['whoosh','@0',1],['pop','@5'],['pop','@7'],['ding','@8']]},
  {say:'Tidak punya [ribosom], jadi ia harus menumpang di sel lain.',uli:'ide',min:4.6,fx:[['cut','@2'],['ding','@6'],['slide','@7',.8]]}],
  draw(k,t){bgVir(t);const S=V3D.get('isi10',S=>{const T=V3D.THREE,G=new T.Group(),a=V3D.virM('kapsid',{side:T.DoubleSide}),b=V3D.virM('genom',{roughness:.35},0xffe0a0,.5);G.add(a,b);S.scene.add(G);const L=new T.PointLight(0xffc078,0,6);L.position.set(0,.2,.8);G.add(L);return{G,a,b,L}});const p=k(0,.1,.9),z=easeIO(k(2,'@0',1.3)),o=easeIO(k(3,0,.8)),sr=k(1,'@4',.5)*(1-k(2,0,.4));S.G.scale.setScalar(Math.max(.001,pop(p)));S.G.rotation.set(.08+.05*Math.sin(t*.8),lerp(lerp(-1.15,-.55,easeIO(p)),lerp(-.30,-.05,z),easeIO(k(1,0,1)))+.12*Math.sin(t*.55),.03*Math.sin(t*.6));S.a.material.userData.rim.value=.55+sr*(.5+.3*Math.sin(t*5));S.a.material.color.setScalar(1+.25*sr-.28*z*(1-o));S.b.material.color.setScalar(lerp(.8,1.35,z*(1-o))+.12*Math.sin(t*4)*z*(1-o));S.b.rotation.y=t*.35;S.b.scale.setScalar(1+.02*Math.sin(t*2.4));S.L.intensity=6*z;V3D.orbit(S,0,4,lerp(lerp(9.2,7.0,z),9.2,o),[0,lerp(-.52,-.40,z*(1-o)),0]);d3p(S);
   lblS('VIRUS|bukan sel',540,1180,'#e03131',k(0,'@1',.5)*(1-k(1,0,.3)),56);lblT(S,[-.70,-.60,.45],'KAPSID|selubung protein',120,330,'#7048e8',k(1,'@4',.5)*(1-k(2,0,.3)),54);
   const d=1-k(3,0,.3);lblS('DNA',330,1160,'#e8590c',k(2,'@5',.4)*d,80);lblS('atau',540,1160,'#495057',k(2,'@6',.4)*d,46);lblS('RNA',750,1160,'#1c7ed6',k(2,'@7',.4)*d,76);lblS('salah satu saja',540,1275,'#2b8a3e',k(2,'@8',.5)*d,46);
   lblS('ribosom ✕',540,310,'#e03131',k(3,'@2',.5),60);lblS('Butuh SEL INANG|untuk memperbanyak diri',540,1190,'#2b8a3e',k(3,'@7',.5),54)}},
 {label:'Siklus litik',beats:[
  {say:'Ini [bakteriofag], virus penyerang bakteri. Ia menempel dulu.',uli:'baca',min:4.8,fx:[['pop',.2],['slide','@5',.7],['tick','@6',.4]]},
  {say:'Lalu ia [menyuntikkan] DNA-nya ke dalam bakteri.',uli:'baca',min:3.8,fx:[['cut','@2'],['whoosh','@3',1.4]]},
  {say:'Bakteri dipaksa membuat bagian virus, lalu [dirakit].',uli:'baca',min:3.9,fx:[['bubble','@3'],['bubble','@4'],['bubble','@5'],['click','@6'],['click','@6+0.3'],['ding','@6+0.8']]},
  {say:'Penuh, lalu [pecah]! Inilah siklus [litik].',uli:'ide',min:4.7,fx:[['rumble',.1,1.2],['boom','@2'],['whoosh','@2'],['tada','@5']]}],
  draw(k,t){bgVir(t,.6);const S=litikS(),L=S.L,m=k(0,.3,99)*0+easeIO(k(0,.2,2.4)),su=k(1,'@1',3),bg=k(2,'@2',2.6),rk=k(2,'@6',1.6),bk=k(3,0,1.2),pc=k(3,'@2',2.6);L.atur({t,datang:m,suntik:su,bagian:bg,rakit:rk,bengkak:pc>0?0:bk,pecah:pc});const z=easeIO(k(1,0,1))*(1-easeIO(k(1,'@3+0.6',1.4))),gc=pc>0?Math.exp(-pc*7)*.10:0;V3D.orbit(S,lerp(6,0,m)+Math.sin(t*.4)*3,lerp(4,7,m),lerp(lerp(17.2,12.2,z),18.4,easeIO(clamp(pc*1.6))),[Math.sin(t*61)*gc,lerp(.12,.62,z)+Math.cos(t*53)*gc,0]);S.L.G.position.set(0,0,0);d3p(S);
   if(pc>0&&pc<.35){g.save();g.globalAlpha=(1-pc/.35)*.75;g.fillStyle=RGa(540,960,40,620,[[0,'#fffbe0'],[1,'rgba(255,251,224,0)']]);g.fillRect(-60,200,1200,1500);g.restore()}
   lblS('BAKTERIOFAG|virus penyerang bakteri',540,310,'#7048e8',k(0,'@1',.5)*(1-k(0,'@5',.3)),50);const J=[['1  Menempel',k(0,'@6',.4),k(1,0,.3)],['2  Menyuntikkan DNA',k(1,'@2',.4),k(2,0,.3)],['3  Membuat bagian virus',k(2,'@2',.4),k(2,'@5+0.4',.3)],['4  Merakit',k(2,'@6',.4),k(3,0,.3)],['5  Sel inang pecah',k(3,'@2',.4),k(3,'@4',.3)]];J.forEach(([s,a,b])=>lblS(s,540,300,'#e8590c',a*(1-b),62));lblS('SIKLUS LITIK|sel inang langsung hancur',540,310,'#e03131',k(3,'@5',.5),60)}},
 {label:'Siklus lisogenik',beats:[
  {say:'Ada cara lain. DNA virus [menyisip] ke DNA bakteri.',uli:'baca',min:4.6,fx:[['pop',.1],['slide','@4',.8],['click','@5'],['ding','@7']]},
  {say:'Saat bakteri membelah, DNA virus [ikut tersalin]. Inilah siklus [lisogenik].',uli:'baca',min:5.6,fx:[['whoosh','@2',1],['pop','@5'],['whoosh','@6',1],['tada','@9']]},
  {say:'Suatu saat DNA itu bisa [aktif], lalu masuk siklus litik.',uli:'ide',min:4.4,fx:[['sparkle','@5'],['hmm','@8']]}],
  draw(k,t){bgVir(t,.6);const S=V3D.get('liso10',S=>{const C=[0,1,2,3].map(()=>{const c=V3D.selLiso();S.scene.add(c.G);return c});return{C}});const s=k(0,'@4',2.2),b1=easeIO(k(1,'@1',1.7)),b2=easeIO(k(1,'@5',1.7)),ak=k(2,'@4',.6);S.C.forEach((c,i)=>{const x=i%2?1:-1,y=i<2?1:-1;c.G.visible=i===0||(i===1?b1>0:b2>0);const p=i===0?pop(k(0,.1,.8)):1;c.atur(s,ak*(i===0?1:.0),t);const gt=i===0?ak*.02*Math.sin(t*43):0;c.G.scale.setScalar(Math.max(.001,p)*(1-.09*Math.sin(Math.PI*b1)*(i<2?1:0)));c.G.position.set(x*2.42*b1+gt,y*1.28*b2+.06*Math.sin(t*1.1+i),0);c.G.rotation.set(.04,x*.05*b1+.10*Math.sin(t*.5+i),.02*Math.sin(t*.8+i*2))});V3D.orbit(S,0,5,lerp(16.4,34.5,b1),[0,lerp(-1.0,-2.0,b1),0]);d3p(S);
   const c=(1-k(1,0,.3));lblT(S,[1.35,-.45,.2],'DNA bakteri',-40,250,'#1c7ed6',k(0,.9,.5)*c,50);if(s>.05)lblT(S,[S.C[0].M.position.x,S.C[0].M.position.y+.50,S.C[0].M.position.z+.15],'DNA virus',-250,-150,'#e8590c',k(0,'@4+1.1',.5)*c,54);
   lblS('membelah',540,330,'#2b8a3e',k(1,'@2',.4)*(1-k(1,'@5',.3)),60);lblS('ikut tersalin',540,330,'#e8590c',k(1,'@5',.4)*(1-k(1,'@8',.3)),62);lblS('SIKLUS LISOGENIK|menumpang diam-diam',540,320,'#7048e8',k(1,'@9',.5)*(1-k(2,0,.3)),58);if(ak>0){const q=pjp(S,[-2.42,1.75,.2]);percik(q[0],q[1],t,ak,'#ffd43b',7,150)}lblS('aktif lagi!',540,330,'#e8590c',k(2,'@5',.4)*(1-k(2,'@7',.3)),62);lblS('lisogenik → litik',540,330,'#e03131',k(2,'@8',.5),64)}},
 {label:'Peranan virus',beats:[
  {say:'Virus bisa [merugikan], misalnya menyebabkan flu dan demam berdarah.',uli:'baca',min:4.7,fx:[['pop',.1],['hmm','@2'],['pop','@5'],['pop','@7']]},
  {say:'Tetapi virus yang [dilemahkan] bisa dibuat menjadi [vaksin].',uli:'ide',min:4.0,fx:[['cool','@3'],['whoosh','@5',1],['tada','@7']]},
  {say:'Tubuhmu jadi [mengenalinya], lalu kebal sebelum virus asli datang.',uli:'baca',min:4.8,fx:[['slide','@2',.8],['click','@3'],['click','@4'],['ding','@4+0.4']]}],
  draw(k,t){bgMikro(t);const S=V3D.get('vaksin10',S=>{const T=V3D.THREE,m=V3D.virM('amplop'),J=V3D.suntikan(),A=[];S.scene.add(m,J.G);const n=16;for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.39996,d=new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r),q=V3D.antibodi();q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);S.scene.add(q);A.push({q,d})}return{m,J,A}});const p=k(0,.1,.8),w=easeIO(k(1,'@3',1)),j=easeIO(k(1,'@4',1.3)),v=easeIO(k(2,0,.9));S.m.visible=j<.98||v>0;const pd=w*(1-v);S.m.material.color.setRGB(1+.5*pd,1+1.6*pd,1+1.5*pd);S.m.material.userData.rim.value=.55;S.m.scale.setScalar(Math.max(.001,pop(p)*lerp(1.0,.2,j)*(v>0?0:1)+v*1.0));S.m.position.set(0,v>0?lerp(3.2,.1,v):lerp(.1+.08*Math.sin(t*1.3),.2,j),0);S.m.rotation.set(.2,t*.3,0);
   S.J.G.visible=j>0&&v<1;S.J.G.scale.setScalar(Math.max(.001,j)*.60);S.J.G.position.set(lerp(3,.10,j)-v*5,.12,0);S.J.G.rotation.set(.12,t*.3,.30);S.J.isi(easeIO(k(1,'@7',1.6))*.8,t);S.J.V.forEach(m=>m.material.color.setRGB(1.5,2.6,2.5));S.A.forEach(({q,d},i)=>{const u=clamp((k(2,'@2',2.4)*2.4-i*.09)/.9),e=u<1?1-Math.pow(1-u,3):1,R=lerp(4.6,.93,e)-(u>=1?0:.0)+.0;q.visible=u>0;const c=Math.cos(t*.3),s=Math.sin(t*.3);const x=d.x*c+d.z*s,z=-d.x*s+d.z*c;q.position.set(x*R,d.y*R+.1,z*R);q.quaternion.setFromUnitVectors(new V3D.THREE.Vector3(0,1,0),new V3D.THREE.Vector3(x,d.y,z))});V3D.orbit(S,0,6,lerp(9.6,10.6,Math.max(j,v)),[0,-.62,0]);d3p(S);
   const c=1-k(1,0,.3);lblS('flu',240,1170,'#e03131',k(0,'@5',.4)*c,60);lblS('demam berdarah',690,1170,'#e03131',k(0,'@7',.4)*c,60);lblS('MERUGIKAN',540,310,'#e03131',k(0,'@2',.5)*c,62);lblS('virus dilemahkan',540,1190,'#1c7ed6',k(1,'@3',.5)*(1-k(1,'@6',.3)),58);lblS('VAKSIN|bermanfaat bagi kesehatan',540,1230,'#2b8a3e',k(1,'@7',.5)*(1-k(2,0,.3)),58);lblS('antibodi mengenali virus',540,310,'#1c7ed6',k(2,'@2+0.4',.5),54);lblS('KEBAL ✓',540,1230,'#2b8a3e',k(2,'@4',.5),76)}},
 {label:'Ringkasan',beats:[
  {say:'Jadi, virus hanya bisa memperbanyak diri di dalam [sel hidup].',uli:'baca',min:4.1,fx:[['ding','@8']]},
  {say:'Tantangan! Siklus mana yang [langsung] menghancurkan sel inang?',uli:'sorak',min:5.5,fx:[['tada',0],['hmm','@7']]}],
  draw(k,t){bgVir(t);const b=k(1,0,.4);if(b<=0)tepiReels();if(b<=0)[['Kapsid','selubung protein virus','#7048e8'],['DNA atau RNA','salah satu saja','#e8590c'],['Litik','sel inang langsung pecah','#e03131'],['Lisogenik','DNA virus menyisip dulu','#1c7ed6'],['Vaksin','dari virus yang dilemahkan','#2b8a3e']].forEach(([a,c,col],i)=>popAt(k(0,.2+i*.6,.5),540,340+i*190,()=>{frect(-440,-76,880,152,34,'#fff',col,7);txt(a,0,-8,54,col,1,'center',900);txt(c,0,50,42,NV,1,'center',800)}));
   else{const S=litikS();S.L.atur({t,datang:1,bagian:1,rakit:1,suntik:1,bengkak:.35});V3D.orbit(S,Math.sin(t*.5)*10,7,18.2,[0,.05,0]);d3p(S);frect(130,235,820,150,40,'#fff','#e8590c',8);txt('TANTANGAN!',540,340,86,'#e8590c',b,'center',900);qmark(880,1120,170,k(1,'@7',.5),t,'#ffd43b')}}}]};
/* ===== tambah1: penjumlahan sampai 10 (kelas 1) — benda & tokoh hasil Blender, digambar sebagai foto ===== */
const GBV={};
function gbMuat(n){const[f,v]=n.split('/');if(GBV[n])return GBV[n].p;const im=new Image(),o=GBV[n]={im,ok:false};o.p=new Promise((y,t)=>{im.onload=()=>{o.ok=true;y()};im.onerror=()=>{delete GBV[n];t()}});im.src=`lib/${n}.webp?v=1`;return o.p}
function gb(n,x,y,w,p=1,o={}){const G=GBV['tambah/'+n];if(!G||!G.ok||p<=0)return;const h=w*G.im.height/G.im.width,s=o.rata?1:pop(p);g.save();if(o.rata)g.globalAlpha*=clamp(p);g.translate(x,y);if(o.rot)g.rotate(o.rot);g.scale(s,s);g.drawImage(G.im,-w/2,-h*(o.bawah?1:.5),w,h);g.restore()}
const TM_R='#e03131',TM_H='#2f9e44',TM_U='#7048e8',TM_J='#e8590c';
function bgMeja(){const G=GBV['tambah/meja'];g.fillStyle='#c79a68';g.fillRect(-540,-960,2160,3840);if(G&&G.ok)g.drawImage(G.im,-30,-54,1140,2027);tepiReels()}
/* benda di meja: bayangan menempel di meja, benda terangkat sejauh naik */
/* Reels: benda yang masuk dari luar layar ikut digambar di pinggiran */
function ikutTepi(fn){const V=videoS();fn();if(!V||!V.sos||!SOSE)return;const g0=g,M=g.getTransform(),e=SOSE.getContext('2d');e.save();e.setTransform(SOS.s,0,0,SOS.s,Math.round(SOS.x*V.k),Math.round(SOS.y*V.k));e.transform(M.a,M.b,M.c,M.d,M.e,M.f);g=e;fn();g=g0;e.restore()}
function diMeja(n,x,y,w,p,naik){x>1080-w*.6?ikutTepi(()=>diMeja0(n,x,y,w,p,naik)):diMeja0(n,x,y,w,p,naik)}
function diMeja0(n,x,y,w,p=1,naik=0){if(p<=0)return;const q=clamp(p);softShadow(x+8,y+w*.02,w*.5*(1-naik/900),w*.13*(1-naik/900),.42*q*(1-clamp(naik/700)*.6));gb(n,x,y-naik,w,p,{bawah:1})}
function lengkungKe(a,b,p,h){const e=easeIO(clamp(p));return[lerp(a[0],b[0],e),lerp(a[1],b[1],e),Math.sin(e*Math.PI)*h]}
function ubin(s,x,y,col,p,sz=150){popAt(p,x,y,()=>{const w=Math.max(sz*1.02,sz*.62*s.length+40);frect(-w/2,-sz*.62+10,w,sz*1.24,34,'rgba(20,30,60,.16)',null);frect(-w/2,-sz*.62,w,sz*1.24,34,'#fff',col,8);txt(s,0,sz*.33,sz*.92,col,1,'center',900)})}
/* papan kalimat matematika: a + b = c; tiap bagian punya progres sendiri; nyala = bagian yang sedang dibahas */
function kalimatM(a,b,c,P,y=560,nyala=-1,t=0){const L=[[a,150,TM_R],['+',345,TM_J],[b,540,TM_H],['=',735,TM_J],[c,930,TM_U]];L.forEach(([s,x,col],i)=>{const n=i===nyala;if(n&&P[i]>0){g.save();g.globalAlpha=.55+.2*Math.sin(t*4);fcirc(x,y,128,'#ffe066',null);g.restore()}ubin(String(s),x,y,col,P[i]*(n?1:1),n?166:148)})}
function langitP(t){g.fillStyle=LGa(0,-300,0,2100,[[0,'#5bb8ff'],[.62,'#d5f0ff'],[1,'#f4fbff']]);g.fillRect(-540,-960,2160,3840);[[200,300,300,.6],[860,210,250,.9],[600,1480,360,.4],[80,1600,260,.7]].forEach(([x,y,w,k])=>gb('awan',((x+t*9*k+300)%1700)-300,y,w,1));tepiReels()}
/* pulau bernomor + tokoh. Satuan u = piksel per meter; waktu lompat memakai detik asli supaya geraknya wajar */
const LJT=[0,.08,.16,.25,.33,.39,.44,.49,.54,.585,.63,.69,.75,.81,.87,.93,.985,1.04,1.09,1.15,1.23,1.32,1.42,1.52],LJD={w:360,k:6,m:2.36,kx:.52443,ky:.93067};
function pulauN(n,x,y,w,o={}){const d=o.goyang||0,yy=y+d;gb(n%2?'pulau1':'pulau2',x,yy+w*.17,w,1);numTag(x,yy+w*.30,String(n),1,o.nyala?TM_J:'#1f2a44',w*.23);if(o.nyala){g.save();g.globalAlpha=.8;g.strokeStyle='#ffd43b';g.lineWidth=10;g.beginPath();g.arc(x,yy+w*.30,w*.215+5*Math.sin(S.clock*5),0,TAU);g.stroke();g.restore()}}
function anakF(f,x,y,u){const G=GBV['tambah/anak'];if(!G||!G.ok)return;const D=LJD,s=D.m*u;g.drawImage(G.im,f%D.k*D.w,Math.floor(f/D.k)*D.w,D.w,D.w,x-D.kx*s,y-D.ky*s,s,s)}
const goyangP=t=>t<0||t>1.15?0:9*Math.exp(-3.6*t)*Math.sin(t*13);
/* xs: letak pulau; i: pulau asal; T: detik sejak mulai lompat (<0 = berdiri) */
function tokohP(xs,y,u,i,T){let f=0,x=xs[i],yy=y,b=1;if(T>=0&&T<1.62&&i<xs.length-1){while(f<LJT.length-1&&(LJT[f]+LJT[f+1])/2<T)f++;if(T>1.57)f=0;const q=clamp((T-.54)/.5);x=lerp(xs[i],xs[i+1],q);yy=y-4*.32*u*q*(1-q)+(T>1.04?goyangP(T-1.04):0);b=1-.6*Math.sin(q*Math.PI)}else if(T>=1.62&&i<xs.length-1)x=xs[i+1];
 g.save();g.globalAlpha*=.5*b;g.fillStyle='#123d12';g.beginPath();g.ellipse(x,y+2,u*.24*b,u*.07*b,0,0,TAU);g.fill();g.restore();anakF(f,x,yy,u)}
function debuP(x,y,T,s=1){if(T<0||T>.7)return;const e=1-Math.pow(1-T/.7,3);for(let k=0;k<9;k++){const sd=k%2?1:-1,r=(16+k%3*8)*s*(1+e);g.save();g.globalAlpha=.75*(1-e);g.fillStyle='#fffdf4';g.beginPath();g.arc(x+sd*(24+k*13)*e*s*1.3,y-(4+k%4*9)*e*s,r,0,TAU);g.fill();g.restore()}}
function busurL(xs,i,y,p,lbl,h=250){if(p<=0)return;const a=xs[i]+20,b=xs[i+1]-20,q=clamp(p);g.save();g.strokeStyle='#fff';g.lineWidth=18;g.lineCap='round';for(const [c,w] of [['#fff',20],[TM_J,10]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let j=0;j<=24*q;j++){const u=j/24,X=lerp(a,b,u),Y=y-4*h*u*(1-u);j?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}g.restore();if(lbl)numTag((a+b)/2,y-h-6,lbl,clamp((p-.5)*2),TM_J,52)}
const mulaiL=(k,b,d=0)=>{const q=k(b,d,1.62);return q<=0?-1:q>=1?9:q*1.62};
VIDS.tambah1={cermin:true,gbr:['meja','apelm','apelh','klb','klo','pmm','pmu','pulau1','pulau2','awan','anak'].map(x=>'tambah/'+x),title:'Kok Bisa 3 Tambah 2 Jadi 5?',sub:'Matematika · Kelas 1',uli:'hitung',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/tambah1/',unit:{c:'k1',s:'mtk',t:'Penjumlahan sampai dengan 10'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Ada [tiga] apel merah di meja.',uli:'hitung',min:3.4,fx:[['pop','@1'],['pop','@1+0.2'],['pop','@1+0.4']]},
  {say:'Lalu, Ibu memberi [dua] apel hijau.',uli:'hitung',min:3.6,fx:[['slide','@3'],['pop','@4'],['pop','@4+0.3']]},
  {say:'Sekarang, apelnya ada [berapa]? Coba tebak!',uli:'hmm',min:5,fx:[['hmm','@4']]}],
  draw(k,t){bgMeja();[120,275,430].forEach((x,i)=>diMeja('apelm',x,1210,162,k(0,'@1+'+(i*.2),.5)));[800,955].forEach((x,i)=>{const q=easeIO(k(1,'@2+'+(i*.3),1.1));if(q>0)diMeja('apelh',lerp(1240,x,q),1210,162,1,Math.sin(q*Math.PI)*190)});
   numTag(275,940,'3',k(0,'@1+0.6',.4),TM_R,84);numTag(877,940,'2',k(1,'@4+0.5',.4),TM_H,84);const q=k(2,'@4',.5);if(q>0){ubin('?',540,560,TM_U,q,250)}}},
 {label:'Digabung',beats:[
  {say:'Supaya tahu, apelnya kita [gabungkan].',uli:'ide',min:3.5,fx:[['slide','@2',1],['ding','@4']]},
  {say:'Ayo, hitung bersamaku!',uli:'lambai',min:2.3,fx:[['pop',0]]},
  {say:'Satu... dua... tiga... empat... [lima].',uli:'hitung',min:7.2,fx:[['pop','@0'],['pop','@1'],['pop','@2'],['pop','@3'],['ding','@4']]},
  {say:'Semuanya ada [lima] apel!',uli:'sorak',min:2.3,fx:[['tada','@2']]}],
  draw(k,t){bgMeja();const q=easeIO(k(0,'@2',1.5)),A=[120,275,430,800,955],B=[156,348,540,732,924];const r=k(0,'@4',.7);if(r>0){g.save();g.globalAlpha=.9*r;frect(40,990,1000,270,80,'rgba(255,255,255,.34)','#ffd43b',10);g.restore()}
   A.forEach((x,i)=>{const c=k(2,'@'+i,.45),loncat=Math.sin(clamp(c)*Math.PI)*44;diMeja(i<3?'apelm':'apelh',lerp(x,B[i],q),lerp(1210,1220,q),lerp(162,172,q),1,loncat);if(c>0)numTag(B[i],920,String(i+1),c,i<3?TM_R:TM_H,66)});
   const s=k(3,'@2',.5);if(s>0)ubin('5',540,560,TM_U,s,280)}},
 {label:'Cara menulisnya',beats:[
  {say:'Menggabungkan seperti ini disebut [menambah].',uli:'baca',min:3.8,fx:[['ding','@4']]},
  {say:'Tanda ini dibaca [tambah]. Artinya, digabung.',uli:'tulis',min:4.5,fx:[['pop','@1'],['ding','@5']]},
  {say:'Tanda ini dibaca [sama dengan]. Artinya, sama banyak.',uli:'tulis',min:4.9,fx:[['pop','@1'],['ding','@6']]},
  {say:'Ayo baca! Tiga [tambah] dua [sama dengan] lima.',uli:'sorak',min:6.1,fx:[['pop','@2'],['pop','@3'],['pop','@4'],['pop','@5'],['tada','@7']]}],
  draw(k,t){bgMeja();[156,348,540,732,924].forEach((x,i)=>diMeja(i<3?'apelm':'apelh',x,1220,172));stampV(540,330,'MENAMBAH',TM_J,k(0,'@4',.5)*(1-k(1,0,.3)),104,0);
   const m=k(1,'@0',.4),s=k(2,'@0',.4),z=[k(3,'@2',.3),k(3,'@3',.3),k(3,'@4',.3),k(3,'@5',.3),k(3,'@7',.3)];let n=-1;if(z[0]>0)z.forEach((v,i)=>{if(v>0)n=i});else if(s>0)n=3;else if(m>0)n=1;kalimatM(3,2,5,[k(0,.2,.4),m,k(0,.5,.4),s,Math.max(k(2,'@6',.5),z[4])],600,n,t);
   chip(540,345,'+ digabung',TM_J,k(1,'@5',.4)*(1-k(2,0,.3)),70);chip(540,345,'= sama banyak',TM_J,k(2,'@6',.4)*(1-k(3,0,.3)),70);
   if(z[0]>0){numTag(348,920,'3',z[0],TM_R,72);numTag(828,920,'2',z[2],TM_H,72)}}},
 {label:'Cara cepat',beats:[
  {say:'Ada cara yang lebih [cepat]!',uli:'ide',min:2.0,fx:[['ding','@4']]},
  {say:'Kamu sudah tahu ada [tiga]. Jadi, tidak usah mulai dari satu.',uli:'ide',min:4.9,fx:[['pop','@4']]},
  {say:'Mulai dari [tiga]. Tambah dua artinya lompat [dua] kali.',uli:'hitung',min:5.0,fx:[['pop','@2'],['pop','@6'],['pop','@6+0.4']]},
  {say:'Lompat satu... [empat].',uli:'hitung',min:2.3,fx:[['whoosh','@2-.5'],['pop','@2']]},
  {say:'Lompat dua... [lima]!',uli:'hitung',min:2.3,fx:[['whoosh','@2-.5'],['ding','@2']]},
  {say:'Hasilnya tetap [lima]. Lebih cepat, kan?',uli:'sorak',min:2.8,fx:[['tada','@2']]}],
  draw(k,t){langitP(t);const xs=[190,540,890],y=985,T1=mulaiL(k,3,'@2-1.04'),T2=mulaiL(k,4,'@2-1.04'),a=T1>=1.04,b=T2>=1.04;kalimatM(3,2,b?5:'?',[1,1,1,1,1],330,k(5,'@2',.1)>0?4:-1,t);
   xs.forEach((x,i)=>{const T=i===1?T1:i===2?T2:-1;pulauN(3+i,x,y,310,{goyang:goyangP(T-1.04),nyala:i===0?k(1,'@4',.1)>0&&T1<0:i===1?a&&T2<0:b});debuP(x,y,T-1.04,1.1)});
   busurL(xs,0,y-30,k(2,'@6',.6)*(1-k(3,0,.3)),'1',300);busurL(xs,1,y-30,k(2,'@6+0.4',.6)*(1-k(4,0,.3)),'2',300);
   tokohP(xs,y,225,T2>=0?1:0,T2>=0?T2:T1)}},
 {label:'Giliranmu',beats:[
  {say:'Sekarang giliranmu! [Empat] tambah [tiga].',uli:'lambai',min:4.0,fx:[['pop','@2'],['pop','@4']]},
  {say:'Mulai dari empat, lompat [tiga] kali. Sampai di mana?',uli:'hmm',min:6,fx:[['pop','@4'],['hmm','@8']]},
  {say:'Lompat satu... [lima].',uli:'hitung',min:2.3,fx:[['whoosh','@2-.5'],['pop','@2']]},
  {say:'Lompat dua... [enam].',uli:'hitung',min:2.3,fx:[['whoosh','@2-.5'],['pop','@2']]},
  {say:'Lompat tiga... [tujuh]!',uli:'hitung',min:2.3,fx:[['whoosh','@2-.5'],['ding','@2']]},
  {say:'Jadi, empat tambah tiga sama dengan [tujuh]. Hebat!',uli:'sorak',min:5.7,fx:[['tada','@6']]}],
  draw(k,t){langitP(t);const xs=[140,407,673,940],y=1010,T=[mulaiL(k,2,'@2-1.04'),mulaiL(k,3,'@2-1.04'),mulaiL(k,4,'@2-1.04')],b=T[2]>=1.04;kalimatM(4,3,b?7:'?',[k(0,'@2',.4),k(0,'@3',.4),k(0,'@4',.4),k(0,'@4+0.4',.4),k(0,'@4+0.7',.4)],330,k(5,'@6',.1)>0?4:-1,t);
   xs.forEach((x,i)=>{const q=i?T[i-1]:-1,dulu=i?T[i-1]>=1.04:1,lalu=i<3&&T[i]>=0;pulauN(4+i,x,y,240,{goyang:goyangP(q-1.04),nyala:dulu&&!lalu&&(i>0||k(1,'@2',.1)>0)});debuP(x,y,q-1.04,.9)});
   [0,1,2].forEach(i=>busurL(xs,i,y-24,k(1,'@4+'+(i*.35),.5)*(1-k(2+i,0,.3)),String(i+1),240));let j=0;T.forEach((q,i)=>{if(q>=0)j=i});tokohP(xs,y,172,j,T[j])}},
 {label:'Ingat ya',beats:[
  {say:'Ingat, ya! Menambah artinya [digabung].',uli:'baca',min:3.2,fx:[['pop','@2'],['ding','@4']]},
  {say:'Mulai dari bilangan pertama, lalu hitung [maju].',uli:'baca',min:3.5,fx:[['pop','@2'],['pop','@6'],['pop','@6+0.4']]}],
  draw(k,t){bgMeja();const p=k(0,'@2',.5),q=k(1,'@0',.5);popAt(p,540,440,()=>{frect(-450,-170,900,340,50,'rgba(20,30,60,.14)',null);frect(-450,-182,900,340,50,'#fff',TM_J,9);[-330,-210,-90].forEach(x=>gb('apelm',x,-54,112));[90,210].forEach(x=>gb('apelh',x,-54,112));txt('+',0,-22,96,TM_J,1,'center',900);txt('digabung',0,106,84,TM_J,1,'center',900)});
   popAt(q,540,870,()=>{frect(-450,-190,900,370,50,'rgba(20,30,60,.14)',null);frect(-450,-202,900,370,50,'#fff',TM_U,9);txt('hitung maju',0,112,84,TM_U,1,'center',900)});
   if(q>.9){const X=[260,540,820],y=850;['3','4','5'].forEach((s,i)=>numTag(X[i],y,s,i?k(1,'@6+'+((i-1)*.4),.4):1,i?TM_U:TM_R,84));[0,1].forEach(i=>busurL(X,i,y-70,k(1,'@6+'+(i*.4),.4),'',52))}}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Kamu punya [lima] permen. Lalu, dapat [dua] lagi.',uli:'sorak',min:5.0,fx:[['tada',0],['pop','@3'],['slide','@6']]},
  {say:'Permenmu jadi [berapa]? Jawab di soal berikutnya!',uli:'hmm',min:3.6,fx:[['hmm','@2']]}],
  draw(k,t){bgMeja();[[190,1090],[420,1090],[650,1090],[300,1240],[530,1240]].forEach(([x,y],i)=>diMeja('pmm',x,y,200,k(0,'@3+'+(i*.12),.4)));[[890,1090],[800,1240]].forEach(([x,y],i)=>{const q=easeIO(k(0,'@6+'+(i*.3),1));if(q>0)diMeja('pmu',lerp(1260,x,q),y,200,1,Math.sin(q*Math.PI)*170)});
   kalimatM(5,2,'?',[k(0,'@3',.4),k(0,'@6',.4),k(0,'@7',.4),k(1,0,.4),k(1,'@2',.4)],540,k(1,'@2',.1)>0?4:-1,t)}}]};
/* ===== induksi12: induksi elektromagnetik (kelas 12) — alat hasil Blender (kamera miring 32°), garis medan & jarum dihitung dari fluks sungguhan. Mengikuti waktu narasi. ===== */
const NB='#1864ab',NM='#e03131',NK='#ffd43b',NH='#2b8a3e',NU='#7048e8',NJ='#d9480f',KM=[350,620];
function mejaN(){const G=GBV['induksi/meja'];g.fillStyle='#101d36';g.fillRect(-540,-960,2160,3840);if(G&&G.ok)g.drawImage(G.im,0,0,1080,1920);tepiReels();const V=videoS();if(!V||!V.sos||!SOSE)return;const L=GBV['induksi/mejaL'];if(!L){gbMuat('induksi/mejaL').catch(()=>{});return}if(!L.ok)return;const e=SOSE.getContext('2d'),z=SOS.s*V.k;e.drawImage(L.im,SOS.x*V.k-270*z,SOS.y*V.k-480*z,1620*z,2880*z)}
/* lapisan seukuran kanvas (sudah dengan bayangannya) dan benda lepas berpusat di (x,y) */
function lapN(n,p=1,dy=0){const G=GBV['induksi/'+n];if(!G||!G.ok||p<=0)return;const f=()=>{g.save();g.globalAlpha*=clamp(p);g.drawImage(G.im,(1080-G.im.width)/2,dy);g.restore()};G.im.width>1080?ikutTepi(f):f()}
function bdN(n,x,y,p=1){const G=GBV['induksi/'+n];if(!G||!G.ok||p<=0)return;g.save();g.globalAlpha*=clamp(p);g.drawImage(G.im,x-G.im.width/2,y-G.im.height/2);g.restore()}
/* garis medan dipol (dua kutub di ±a): ditelusuri sekali, lalu disimpan */
const GMD={};function garisDipol(a){if(GMD[a])return GMD[a];const L=[];[12,30,50,74,102,134].forEach(d=>[1,-1].forEach(s=>{let x=-a-Math.cos(d*Math.PI/180)*14,y=s*Math.sin(d*Math.PI/180)*14;const T=[[x,y]];for(let i=0;i<460;i++){const r1=Math.hypot(x+a,y)**3+1,r2=Math.hypot(x-a,y)**3+1,ex=(x+a)/r1-(x-a)/r2,ey=y/r1-y/r2,m=Math.hypot(ex,ey)||1;x+=ex/m*7;y+=ey/m*7;T.push([x,y]);if(Math.hypot(x-a,y)<13||Math.hypot(x,y)>1500)break}L.push(T)}));return GMD[a]=L}
/* gambar garis medan; o: rot, arah(1/-1), kotak=[x0,y0,x1,y1] daerah yang disorot kuning; hasil: banyak garis yang menembus kotak */
/* di Reels garisnya diteruskan ke pinggiran (ikutTepi) supaya tidak terpotong */
function medanN(...A){ikutTepi(()=>medanN0(...A))}
function medanN0(cx,cy,a,p,t,o={}){if(p<=0)return 0;const L=garisDipol(a),c=Math.cos(o.rot||0),s=Math.sin(o.rot||0),K=o.kotak;let n=0;g.save();g.lineCap='round';g.lineJoin='round';L.forEach((T,j)=>{const P=T.map(([x,y])=>[cx+x*c-y*s,cy+x*s+y*c]),m=Math.max(2,Math.round(P.length*clamp(p*1.3-j*.02)));const jalur=()=>{g.beginPath();for(let i=0;i<m;i++)i?g.lineTo(P[i][0],P[i][1]):g.moveTo(P[i][0],P[i][1])};
  g.globalAlpha=(o.al===undefined?1:o.al)*.24;g.strokeStyle='#4dabf7';g.lineWidth=13;jalur();g.stroke();g.globalAlpha=(o.al===undefined?1:o.al)*.9;g.strokeStyle='#a5e5ff';g.lineWidth=4;jalur();g.stroke();
  if(K){let di=false,kena=false;g.globalAlpha=(o.al===undefined?1:o.al)*(o.sorot===undefined?1:o.sorot);g.strokeStyle=NK;g.lineWidth=7;g.beginPath();for(let i=0;i<m;i++){const[x,y]=P[i],q=x>K[0]&&x<K[2]&&y>K[1]&&y<K[3];if(q){di?g.lineTo(x,y):g.moveTo(x,y);kena=true}di=q}g.stroke();if(kena)n++}
  g.globalAlpha=(o.al===undefined?1:o.al);g.fillStyle='#e3faff';const ar=o.arah||1;for(let q=0;q<Math.max(1,Math.round(P.length/90));q++){const jj=P.length/Math.max(1,Math.round(P.length/90)),i=Math.floor(((q*jj+ar*t*26+j*13)%P.length+P.length)%P.length);if(i<3||i>=m-4)continue;const A=P[i-3],B=P[i+3]||P[i],w=Math.atan2(B[1]-A[1],B[0]-A[0])+(ar<0?Math.PI:0);g.save();g.translate(P[i][0],P[i][1]);g.rotate(w);g.beginPath();g.moveTo(13,0);g.lineTo(-9,-9);g.lineTo(-4,0);g.lineTo(-9,9);g.closePath();g.fill();g.restore()}});g.restore();return n}
/* fluks lewat kumparan & turunannya terhadap letak magnet */
const FLX=x=>Math.pow(1+((x-KM[0])/190)**2,-1.5),DFLX=x=>(FLX(x+1)-FLX(x-1))/2;
function gerakN(k,S0,x0){let x=x0,v=0;S0.forEach(([b,d,dur,to])=>{const q=k(b,d,dur);if(q<=0)return;const a=x;x=lerp(a,to,easeIO(q));if(q<1)v=(easeIO(Math.min(1,q+.01))-easeIO(Math.max(0,q-.01)))/.02/dur*(to-a)});return{x,v,e:DFLX(x)*v,f:FLX(x)}}
const KBM=[[[155,752],[130,855],[145,952],[250,1124],[330,1140],[385,1106]],[[735,1106],[790,1140],[880,1124],[890,976],[595,860],[545,752]]];
function lekukN(A){const Q=[A[0],...A,A[A.length-1]],T=[];for(let i=1;i<Q.length-2;i++)for(let j=0;j<14;j++){const t=j/14,[a,b,c,d]=[Q[i-1],Q[i],Q[i+1],Q[i+2]];T.push([0,1].map(z=>.5*(2*b[z]+(c[z]-a[z])*t+(2*a[z]-5*b[z]+4*c[z]-d[z])*t*t+(3*b[z]-a[z]-3*c[z]+d[z])*t*t*t)))}return T}
/* butir arus mengalir di sepanjang jalur; e = besar & arah */
function arusN(T,e,t,col='#ffe066'){const a=clamp(Math.abs(e));if(a<.04)return;g.save();for(let i=0;i<T.length/7;i++){const u=((i*7+(e>0?1:-1)*t*42)%T.length+T.length)%T.length,[x,y]=T[Math.floor(u)];g.globalAlpha=a;fcirc(x,y,15,'rgba(255,224,102,.35)',null);fcirc(x,y,7,col,null)}g.restore()}
/* muka galvanometer */
function galvN(e){const x=560,y=1056,R=148,th=clamp(e,-1,1)*50*Math.PI/180;g.save();for(let i=-5;i<=5;i++){const a=i*10*Math.PI/180,r0=R+(i%5?8:0);line(x+Math.sin(a)*(r0-4),y-Math.cos(a)*(r0-4),x+Math.sin(a)*(R+24),y-Math.cos(a)*(R+24),1,i?'#495057':NM,i%5?4:7)}txt('−',x-168,y-70,58,'#495057',1,'center',900);txt('+',x+168,y-70,58,'#495057',1,'center',900);line(x+4,y+4,x+4+Math.sin(th)*(R+10),y+4-Math.cos(th)*(R+10),1,'rgba(20,30,60,.25)',9);line(x,y,x+Math.sin(th)*(R+10),y-Math.cos(th)*(R+10),1,NM,9);fcirc(x,y,17,'#343a40',null);txt('G',x+118,y-6,44,'#868e96',1,'center',900);g.restore()}
/* susunan percobaan: kumparan, magnet, galvanometer */
function cobaN(k,t,M,o={}){lapN('kumparan',o.p===undefined?1:o.p);const e=M.e*.62;galvN(e);if(M.p>0){softShadow(M.x,KM[1]+172,190,34,.4);bdN('magnet',M.x,KM[1]+8,M.p);g.save();g.globalAlpha*=clamp(M.p);txt('U',M.x-108,KM[1]+54,62,'#fff',1,'center',900);txt('S',M.x+104,KM[1]+54,62,'#fff',1,'center',900);g.restore();if(M.x<760)bdN('kumparanD',KM[0],KM[1],M.p)}if(o.arus){arusN(KB1(),e*1.6,t);arusN(KB2(),e*1.6,t)}}
let KBa,KBb;const KB1=()=>KBa||(KBa=lekukN(KBM[0])),KB2=()=>KBb||(KBb=lekukN(KBM[1]));
/* layar HP dilihat miring: ikon baterai terisi */
function layarN(x,y,isi,p,t){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y-33);g.scale(1,.53);frect(-118,-66,220,132,26,null,'#e9ecef',11);frect(108,-28,22,56,8,'#e9ecef',null);const w=Math.max(0,196*clamp(isi));if(w>4)frect(-106,-54,w,108,16,LGa(-106,0,90,0,[[0,'#2f9e44'],[1,'#69db7c']]),null);g.beginPath();g.moveTo(8,-50);g.lineTo(-34,10);g.lineTo(-4,10);g.lineTo(-18,52);g.lineTo(28,-12);g.lineTo(-4,-12);g.closePath();g.fillStyle='#fff';g.globalAlpha*=.75+.25*Math.sin(t*4);g.fill();g.restore()}
/* grafik arus kecil: bolak-balik atau searah */
function grafikN(x,y,t,p,dc=false,lbl='arus bolak-balik'){popAt(p,x,y,()=>{frect(-190,-92,380,212,30,'rgba(5,12,28,.35)',null);frect(-190,-100,380,212,30,'#fff',dc?NJ:NB,7);line(-150,-8,150,-8,1,'#ced4da',4);g.beginPath();for(let i=0;i<=60;i++){const X=-150+i*5,Y=-8-(dc?44:Math.sin((i/60-1)*4*Math.PI+t*2.6)*52);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.strokeStyle=dc?NJ:NB;g.lineWidth=9;g.lineJoin='round';g.stroke();fcirc(150,-8-(dc?44:Math.sin(t*2.6)*52),13,NM,'#fff',4);txt(lbl,0,92,38,dc?NJ:NB,1,'center',900)})}
/* besaran berindeks: V dengan huruf kecil s/p */
function indN(s,i,x,y,col,sz=92){g.font=`900 ${sz}px ${FONT}`;const w=g.measureText(s).width;txt(s,x-sz*.17,y,sz,col,1,'center',900);txt(i,x-sz*.17+w/2+sz*.17,y+sz*.16,sz*.55,col,1,'center',900)}
function pecN(x,y,a,b,p,L){popAt(p,x,y,()=>{frect(-112,-132,224,272,32,'rgba(5,12,28,.35)',null);frect(-112,-140,224,272,32,'#fff',NU,7);const f=(q,Y)=>L?txt(q[0],0,Y,q[0].length>4?52:62,q[1],1,'center',900):indN(q[0],q[2],0,Y,q[1]);f(a,-34);line(-82,-4,82,-4,1,'#1f2a44',8);f(b,86)})}
/* rumus Faraday; s = besaran yang disorot: 0 tidak ada, 1 waktu, 2 lilitan, 3 fluks */
function faradayN(p,s=0){popAt(p,540,276,()=>{frect(-400,-108,800,232,40,'rgba(5,12,28,.35)',null);frect(-400,-118,800,232,40,'#fff',NU,8);const so=(x,y,w,h)=>{g.save();g.globalAlpha=.55+.3*Math.sin(S.clock*4);frect(x-w/2,y-h/2,w,h,24,'#ffe066',null);g.restore()};if(s===1)so(232,56,170,92);if(s===2)so(-28,0,110,130);if(s===3)so(232,-52,170,92);
 txt('tegangan',-252,20,58,NJ,1,'center',900);txt('=',-104,24,80,'#1f2a44',1,'center',900);txt('N',-32,30,92,NB,1,'center',900);txt('×',62,26,76,'#1f2a44',1,'center',900);txt('ΔΦ',232,-22,78,NH,1,'center',900);line(132,2,332,2,1,'#1f2a44',8);txt('Δt',232,82,78,'#c2255c',1,'center',900)})}
VIDS.induksi12={cermin:true,gbr:['meja','kumparan','kumparanD','magnet','alas','alasK','hp','hpK','trafo'].map(x=>'induksi/'+x),title:'Kok Bisa HP Dicas Tanpa Colokan?',sub:'Fisika · Kelas 12',uli:'eksperimen',music:'sains',theme:'vector',cap:'chunk',audio:'vid/induksi12/',unit:{c:'k12',s:'fisika',t:'Kemagnetan'},scenes:[
 {label:'Tanpa colokan',beats:[
  {say:'HP ini cuma [diletakkan] di atas alas.',uli:'eksperimen',min:3.2,fx:[['whoosh','@2',.6],['pop','@4+0.2']]},
  {say:'[Tidak ada kabel] yang dicolok ke HP. Tetapi, baterainya [terisi]!',uli:'ide',min:4.9,fx:[['pop','@0'],['cut','@2'],['cool','@8',1],['ding','@9']]},
  {say:'Di antara keduanya cuma ada [kaca] dan [udara].',uli:'teropong',min:3.8,fx:[['whoosh','@0',.8],['pop','@5'],['pop','@7']]},
  {say:'Lalu, energi listriknya lewat [mana]?',uli:'hmm',min:4.4,tebak:false,fx:[['hmm','@3']]}],
  draw(k,t){mejaN();lapN('alas');const j=easeIO(k(0,'@2',.75)),up=easeIO(k(2,'@0',.9)),y=lerp(lerp(380,905,j),730,up);if(j>0||k(0,0,.1)>0){softShadow(540,968,330,70,.5*j*(1-up*.5));bdN('hp',540,y,k(0,0,.35));layarN(540,y,k(1,'@8',1.1)*.7+.06+.10*up*Math.min(1,k(3,0,2)),k(1,'@7',.4),t)}
   const c=k(1,'@0',.4)*(1-k(2,0,.3));if(c>0){lblS('tidak ada kabel ke HP',540,560,NM,c,62)}lblS('mengisi…',540,690,NH,k(1,'@9',.4)*(1-k(2,0,.3)),60);
   lblS('kaca',250,905,NB,k(2,'@5',.4)*(1-k(3,0,.3)),62);lblS('udara',830,905,NB,k(2,'@7',.4)*(1-k(3,0,.3)),62);
   const q=k(3,'@3',.4);if(q>0)popAt(q,540,900,()=>{fcirc(0,8,96,'rgba(5,12,28,.4)',null);fcirc(0,0,96,'#fff',NU,10);txt('?',0,52,150,NU,1,'center',900)});lblS('energi listrik',540,480,NJ,k(3,'@1',.4),68)}},
 {label:'Percobaan magnet',beats:[
  {say:'Kita mulai dari [percobaan] sederhana.',uli:'eksperimen',min:2.5,fx:[['whoosh',0]]},
  {say:'Ini [kumparan] kawat. Tidak ada [baterai] di sini.',uli:'teropong',min:3.9,fx:[['pop','@1'],['pop','@3'],['cut','@5']]},
  {say:'Kita [dorong] magnet masuk. Jarumnya [bergerak]! Ada arus listrik.',uli:'eksperimen',min:5.4,fx:[['slide','@2',2.4],['ding','@5'],['pop','@7']]},
  {say:'Sekarang, magnetnya [diam] di dalam. Apakah arusnya [tetap ada]? Coba tebak!',uli:'hmm',min:8.4,fx:[['pop','@2'],['hmm','@7']]},
  {say:'Ternyata [tidak]! Jarumnya kembali ke [nol].',uli:'ide',min:3.3,fx:[['cut','@1'],['ding','@5']]},
  {say:'Magnet kita tarik [keluar]. Jarumnya bergerak ke arah [sebaliknya].',uli:'eksperimen',min:4.7,fx:[['slide','@3',1.6],['ding','@5'],['pop','@8']]}],
  draw(k,t){mejaN();const M=gerakN(k,[[2,'@2',3.5,372],[5,'@2',3.3,850]],850);M.p=k(1,'@4',.5);cobaN(k,t,M,{arus:k(2,'@4',.1)>0});
   lblS('kumparan kawat',KM[0]+20,410,NJ,k(1,'@1',.4)*(1-k(2,0,.3)),62);lblS('galvanometer',560,1212,'#495057',k(1,'@1+0.4',.4)*(1-k(2,0,.3)),52);
   const b=k(1,'@3',.4)*(1-k(2,0,.3));if(b>0){bateraiV(890,390,b);cross(890,390,96,k(1,'@5',.4),NM)}
   lblS('ada arus!',560,300,NH,k(2,'@6',.4)*(1-k(3,0,.3)),84);lblS('magnet diam',560,300,NB,k(3,'@2',.4)*(1-k(4,0,.3)),76);lblS('arus?',870,1000,NU,k(3,'@6',.4)*(1-k(4,0,.3)),70);
   lblS('tidak ada arus',560,300,NM,k(4,'@1',.4)*(1-k(5,0,.3)),80);lblS('arahnya terbalik',560,300,NJ,k(5,'@7',.4),78)}},
 {label:'Fluks magnet',beats:[
  {say:'Rahasianya ada pada garis [medan magnet].',uli:'ide',min:3.5,fx:[['cool','@3',1.2],['ding','@5']]},
  {say:'Banyaknya garis yang [menembus] kumparan disebut [fluks magnet].',uli:'baca',min:4.0,fx:[['pop','@3'],['ding','@6']]},
  {say:'Magnet mendekat, fluksnya [bertambah]. Magnet menjauh, fluksnya [berkurang].',uli:'teropong',min:5.6,fx:[['slide','@0',1.4],['ding','@3'],['slide','@4',1.4],['cut','@7']]},
  {say:'Fluks yang [berubah] menimbulkan [tegangan]. Inilah hukum [Faraday].',uli:'ide',min:5.0,fx:[['slide','@0',1.2],['ding','@4'],['tada','@6']]},
  {say:'Arus yang muncul karena itu disebut arus [induksi].',uli:'baca',min:3.8,fx:[['slide','@0',1.2],['ding','@7']]},
  {say:'Makin [cepat] fluksnya berubah, makin [besar] tegangannya.',uli:'hitung',min:4.4,fx:[['whoosh','@1',.6],['ding','@5']]},
  {say:'Makin banyak [lilitannya], makin [besar] juga tegangannya.',uli:'hitung',min:4.2,fx:[['pop','@2'],['ding','@4']]}],
  draw(k,t){mejaN();const M=gerakN(k,[[2,'@0',1.6,480],[2,'@4',1.7,800],[3,'@0',1.7,430],[3,'@4',1.7,760],[4,'@0',1.5,430],[4,'@4',1.5,760],[5,0,.45,800],[5,'@1',.62,400],[5,'@4',.62,800],[5,'@4+0.8',.55,420],[6,0,1.2,800],[6,'@2',1.3,420],[6,'@4',1.2,800]],700);M.p=1;M.e*=1+.55*k(6,'@2',.1);
   const gm=k(0,'@3',1.2),al=1-.45*k(3,0,.4);cobaN(k,t,M,{arus:k(3,'@4',.1)>0});
   medanN(M.x,KM[1]+8,186,gm,t,{al,kotak:k(1,'@3',.1)>0?[KM[0]-215,KM[1]-118,KM[0]+215,KM[1]+126]:null,sorot:k(1,'@3',.4)});
   lblS('garis medan magnet',540,300,'#1c7ed6',k(0,'@3',.4)*(1-k(1,'@5',.3)),66);
   /* penunjuk fluks */const f=k(1,'@6',.4)*(1-k(3,'@5',.3));if(f>0){popAt(f,540,290,()=>{frect(-420,-88,840,196,36,'rgba(5,12,28,.35)',null);frect(-420,-98,840,196,36,'#fff',NH,8);txt('fluks magnet (Φ)',-380,-32,52,NH,1,'left',900);frect(-380,0,760,60,30,'#e9ecef',null);const w=Math.max(60,760*clamp(M.f*1.02));frect(-380,0,w,60,30,LGa(-380,0,380,0,[[0,'#69db7c'],[1,NH]]),null)});const v=k(2,'@3',.3)*(1-k(2,'@4',.3)),w=k(2,'@7',.3)*(1-k(3,0,.3));if(v>0)txt('bertambah',900,262,52,NH,v,'right',900);if(w>0)txt('berkurang',900,262,52,NM,w,'right',900);if(k(3,'@2',.1)>0)txt('berubah!',900,262,52,NJ,1,'right',900)}
   faradayN(k(3,'@6',.4),k(6,'@2',.1)>0?2:k(5,'@1',.1)>0?1:k(4,0,.1)>0?0:3);lblS('hukum Faraday',540,456,NU,k(3,'@7',.4)*(1-k(4,0,.3)),54);
   lblS('arus induksi',820,820,NJ,k(4,'@6',.4)*(1-k(5,0,.3)),64);lblS('makin cepat',830,800,'#c2255c',k(5,'@1',.3)*(1-k(6,0,.3)),62);lblS('lebih banyak lilitan',790,800,NB,k(6,'@2',.3),54);lblS('tegangan besar',560,1212,NJ,Math.max(k(5,'@5',.3)*(1-k(6,0,.3)),k(6,'@4',.3)),58)}},
 {label:'Di dalam alas',beats:[
  {say:'Tetapi, di alas pengisi daya [tidak ada magnet] yang digerakkan.',uli:'teropong',min:4.5,fx:[['whoosh',0],['pop','@7'],['cut','@8']]},
  {say:'Isinya [kumparan] yang dialiri arus [bolak-balik].',uli:'eksperimen',min:3.8,fx:[['cool','@0',.8],['pop','@1'],['ding','@5']]},
  {say:'Arusnya terus [berubah], jadi medan magnetnya juga terus [berubah].',uli:'ide',min:4.4,fx:[['pop','@2'],['cool','@4',1.2]]},
  {say:'Medan itu [menembus] kumparan di dalam HP.',uli:'baca',min:3.4,fx:[['pop','@2'],['ding','@3']]},
  {say:'Fluksnya berubah terus. Muncullah arus [induksi]!',uli:'sorak',min:3.8,fx:[['pop','@1'],['tada','@5']]},
  {say:'Arus itu [disearahkan], lalu mengisi [baterai].',uli:'ide',min:3.8,fx:[['pop','@2'],['cool','@4',.8],['ding','@5']]}],
  draw(k,t){mejaN();const b=easeIO(k(1,'@0',.9)),y=lerp(905,585,b),s=Math.sin(t*2.6);if(b<1)lapN('alas',1-b);lapN('alasK',b);softShadow(540,968,330,70,.45*(1-b*.7));
   if(b<1){bdN('hp',540,y,1-b);layarN(540,y,.7,1-b,t)}bdN('hpK',540,y,b);
   const m=k(2,'@4',1.2);if(m>0)medanN(540,985,120,m,t,{rot:Math.PI/2,al:.22+.78*Math.abs(s),arah:s>0?-1:1,kotak:k(3,'@2',.1)>0?[395,y-62,685,y+62]:null,sorot:k(3,'@2',.4)});
   const mg=k(0,'@7',.4)*(1-k(1,0,.3));if(mg>0){bdN('magnet',540,470,mg);cross(540,470,150,k(0,'@8',.5),NM)}
   if(b>=1){const sp=k(1,'@3',.4)*Math.max(.25,Math.abs(s));g.save();for(let i=0;i<14;i++){const a=i/14*TAU+(1-Math.cos(t*2.6))*1.1,r=160;g.globalAlpha=sp;fcirc(540+Math.cos(a)*r,968+Math.sin(a)*r*.53,8,NK,null)}const s2=Math.cos(t*2.6),q=k(4,'@3',.4)*Math.max(.25,Math.abs(s2));for(let i=0;i<11;i++){const a=i/11*TAU-Math.sin(t*2.6)*1.1,r=98;g.globalAlpha=q;fcirc(540+Math.cos(a)*r,y-16+Math.sin(a)*r*.53,7,'#69db7c',null)}g.restore()}
   lblS('kumparan alas',540,1196,NJ,k(1,'@1',.4)*(1-k(3,'@5',.3)),56);grafikN(300,330,t,k(1,'@4',.4)*(1-k(5,0,.3)));lblS('medan magnet|berubah',770,330,'#1c7ed6',k(2,'@4',.4)*(1-k(3,'@2',.2)),54);
   lblS('kumparan HP',770,400,NH,k(3,'@3',.4)*(1-k(4,'@4',.3)),56);lblS('arus induksi!',770,400,NH,k(4,'@4',.4)*(1-k(5,0,.3)),64);
   const pd=k(5,'@2',.4),bt=k(5,'@5',.4);if(pd>0){lblS('penyearah',800,400,NB,pd,56);line(800,446,796,y-58,pd,'#fff',6)}if(bt>0){lblS('baterai',280,400,NH,bt,56);line(280,446,284,y-62,bt,'#fff',6);g.save();g.globalAlpha=.55+.3*Math.sin(t*5);g.translate(285,y-18);g.scale(1,.53);frect(-62,-124+248*(1-clamp(k(5,'@4',1.2))),124,248*clamp(k(5,'@4',1.2)),12,'#69db7c',null);g.restore()}}},
 {label:'Transformator',beats:[
  {say:'Prinsip yang sama dipakai di [transformator], atau [trafo].',uli:'baca',min:4.3,fx:[['whoosh',0],['ding','@5']]},
  {say:'Kumparan [primer] dan [sekunder] dililitkan pada satu [inti besi].',uli:'teropong',min:4.2,fx:[['pop','@1'],['pop','@3'],['cool','@7',.8]]},
  {say:'Perbandingan [tegangannya] sama dengan perbandingan [lilitannya].',uli:'hitung',min:4.0,fx:[['pop','@1'],['pop','@2'],['ding','@5']]},
  {say:'Primernya [seratus] lilitan, tegangannya [seratus sepuluh] volt.',uli:'hitung',min:4.5,fx:[['pop','@1'],['pop','@4']]},
  {say:'Sekundernya [dua ratus] lilitan. [Berapa] tegangannya? Coba tebak!',uli:'hmm',min:7.4,fx:[['pop','@1'],['hmm','@4']]},
  {say:'Lilitannya [dua kali], tegangannya juga [dua kali]. [Dua ratus dua puluh] volt!',uli:'sorak',min:5.6,fx:[['pop','@1'],['pop','@5'],['tada','@7']]}],
  draw(k,t){mejaN();lapN('trafo',k(0,0,.5),60);const s=Math.sin(t*2.6),fl=k(1,'@6',.5);
   if(fl>0){g.save();g.globalAlpha=fl*(.35+.65*Math.abs(s));g.setLineDash([34,22]);g.lineDashOffset=(1-Math.cos(t*2.6))*70;rr(g,307,593,466,335,46);g.strokeStyle='rgba(77,171,247,.5)';g.lineWidth=26;g.stroke();g.strokeStyle='#d0f4ff';g.lineWidth=9;g.stroke();g.restore()}
   lblS('trafo',540,360,NU,k(0,'@5',.4)*(1-k(2,0,.3)),92);lblS('primer',200,1034,NJ,k(1,'@1',.4),52);lblS('sekunder',866,1034,'#946200',k(1,'@3',.4),52);lblS('inti besi',540,760,'#495057',k(1,'@7',.4)*(1-k(2,0,.3)),60);
   const u=k(3,0,.3),a=k(5,'@7',.4);const p1=k(2,'@1',.4),p2=k(2,'@4',.4);
   const h=k(3,'@1',.1)>0;pecN(330,310,['V',NJ,'s'],['V',NJ,'p'],p1);popAt(k(2,'@2',.3),540,310,()=>txt('=',0,34,110,'#fff',1,'center',900));pecN(750,310,['N',NB,'s'],['N',NB,'p'],p2);lblS('tegangan',330,496,NJ,p1*(1-k(5,0,.3)),44);lblS('lilitan',750,496,NB,p2*(1-k(5,0,.3)),44);
   lblS('100 lilitan',200,1130,NB,k(3,'@1',.4),50);lblS('110 V',200,1226,NJ,k(3,'@4',.4),54);lblS('200 lilitan',866,1130,NB,k(4,'@1',.4),50);const q=k(4,'@4',.4);if(q>0)lblS(a>0?'220 V':'? V',866,1226,a>0?NH:NU,a>0?a:q,a>0?64:54);
   const x2=k(5,'@1',.4);if(x2>0){arrow(345,1130,705,1130,x2,NK,12);lblS('2 ×',525,1130,NB,x2,54)}const x3=k(5,'@5',.4);if(x3>0){arrow(300,1226,745,1226,x3,NK,12);lblS('2 ×',525,1226,NJ,x3,54)}}},
 {label:'Jadi, lewat mana?',beats:[
  {say:'Jadi, yang [menyeberang] ke HP adalah [medan magnet], bukan arus listrik.',uli:'baca',min:4.6,fx:[['whoosh',0],['ding','@6'],['cut','@9']]},
  {say:'Fluks [berubah], muncul [tegangan]. Itulah induksi [elektromagnetik].',uli:'sorak',min:5.3,fx:[['pop','@1'],['pop','@3'],['tada','@5']]}],
  draw(k,t){mejaN();const s=Math.sin(t*2.6),h=1-k(1,0,.4);lapN('alasK');bdN('hpK',540,585);medanN(540,985,120,k(0,'@2',1.1),t,{rot:Math.PI/2,al:(.25+.75*Math.abs(s))*(.45+.55*h),arah:s>0?-1:1,kotak:[395,523,685,647]});
   lblS('medan magnet',540,300,'#1c7ed6',k(0,'@6',.4)*h,80);const c=k(0,'@9',.4)*h;if(c>0){lblS('arus listrik',540,790,NM,c,62);cross(540,790,90,k(0,'@10',.4),NM)}
   const a=k(1,'@0',.4),b=k(1,'@2',.4);lblS('fluks berubah',290,300,NH,a,58);if(b>0){arrow(500,300,585,300,b,NK,13);lblS('tegangan',780,300,NJ,b,62)}stampV(540,800,'INDUKSI ELEKTROMAGNETIK',NU,k(1,'@5',.4),62,-.02)}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Bagaimana kalau alasnya diberi arus [searah] yang [tetap]?',uli:'ide',min:4.5,fx:[['tada',0],['whoosh','@3'],['pop','@5']]},
  {say:'Apakah HP-nya [masih terisi]? Jawab di soal berikutnya!',uli:'hmm',min:3.8,fx:[['hmm','@3']]}],
  draw(k,t){mejaN();lapN('alas');softShadow(540,968,330,70,.5);bdN('hp',540,905);layarN(540,905,.45,1-k(1,'@2',.3),t);const q=k(1,'@2',.4);grafikN(540,360,t,k(0,'@5',.4),true,'arus searah tetap');if(q>0){g.save();g.translate(540,872);g.scale(1,.6);txt('?',0,62,190,'#ffe066',1,'center',900);g.restore();lblS('masih terisi?',540,640,NU,q,76)}}}]};
/* ===== embun4: mengembun (kelas 4) — gelas, daun, panci, cermin hasil Blender (blender/embun.py, satu kamera). Versi Reels = adegan 1-3. Mengikuti waktu narasi. ===== */
const EB='#1864ab',EM='#e03131',EH='#2b8a3e',EU='#7048e8',EJ='#d9480f';
/* latar seukuran 1620x2880 (tengahnya layar aplikasi), otomatis diteruskan ke tepi Reels */
function emG(n,p=1){const G=GBV['embun/'+n];if(!G||!G.ok||p<=0)return;g.save();g.globalAlpha*=clamp(p);g.drawImage(G.im,-270,-480,1620,2880);g.restore()}
function emDunia(z,cx,cy,fn){tepiReels();ikutTepi(()=>{g.save();g.translate(540,740);g.scale(z,z);g.translate(-cx,-cy);fn();g.restore()})}
const dindE=(y,s)=>{const q=(y-448)/712;return s>0?lerp(764,722,q):lerp(316,358,q)};
/* tetes bening: tepi gelap tipis, kilau di kiri atas */
function tetesE(x,y,r,p=1,mol=1.15,col){if(p<=0||r<=0)return;g.save();g.globalAlpha*=clamp(p);g.translate(x,y);g.scale(1,mol);const G=g.createRadialGradient(-r*.2,-r*.25,r*.1,0,0,r);if(col){G.addColorStop(0,'#ff8787');G.addColorStop(.7,col);G.addColorStop(1,'#a51111')}else{G.addColorStop(0,'rgba(255,255,255,.42)');G.addColorStop(.72,'rgba(214,236,250,.34)');G.addColorStop(.92,'rgba(60,100,135,.50)');G.addColorStop(1,'rgba(40,75,110,.12)')}
  g.fillStyle=G;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(-r*.36,-r*.40,r*.24,r*.16,-.6,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(r*.28,r*.50,r*.34,r*.13,-.5,0,TAU);g.fill();g.restore()}
/* tetes yang meluncur di dinding luar gelas, lalu jatuh ke piring */
function luncurE(t,p=1){if(p<=0)return;[[398,.0,2.9,15],[478,.42,3.5,19],[566,.18,3.1,17],[640,.66,3.8,20],[700,.33,3.3,14]].forEach(([x,f,T,r],i)=>{const u=((t+.9)/T+f)%1,q=u<.35?u/.35*.22:u<.5?.22:.22+(u-.5)/.5*.78,y0=560+i*23,y=lerp(y0,1150,q),X=x+(540-x)*.06*q;g.save();g.globalAlpha*=p*Math.min(1,u*8,(1-u)*9);const L=Math.min(230,y-y0);if(L>10){g.fillStyle=LGa(0,y-L,0,y,[[0,'rgba(255,255,255,0)'],[1,'rgba(255,255,255,.34)']]);g.fillRect(X-r*.42,y-L,r*.84,L)}tetesE(X,y,r,1,1.35);g.restore()})}
/* uap air: butir biru yang aslinya tak terlihat. tarik 0..1 = mendekat ke dinding gelas */
const UE=[...Array(64)].map((_,i)=>{const s=i%2?1:-1,y=470+hash(i+3)*640;return{s,y,tx:i%5<2?null:lerp(395,690,hash(i*11+6)),hx:s>0?lerp(800,1290,hash(i*7+1)):lerp(280,-210,hash(i*7+1)),hy:y+(hash(i*5+2)-.5)*420,f:hash(i+40)*6,r:9+hash(i+70)*5}});
function uapE(t,p,tarik=0,cair=0,al=1){if(p<=0)return;UE.forEach((u,i)=>{const q=easeIO(clamp(tarik*1.7-hash(i+9)*.7)),d=1-q*.94,x=lerp(u.hx,u.tx||dindE(u.y,u.s)+u.s*7,q)+Math.sin(t*1.5+u.f)*26*d,y=lerp(u.hy,u.y,q)+Math.cos(t*1.2+u.f*1.7)*22*d,c=clamp(cair*1.6-hash(i+21)*.6);if(c<1)butE(x,y,u.r,p*al*(1-c)*clamp(p*2-hash(i+5)));if(c>0)tetesE(x-u.s*4,y,u.r*lerp(.6,1.75,ease(c)),c)})}
function butE(x,y,r,a){if(a<=0)return;g.save();g.globalAlpha*=a;g.fillStyle='rgba(51,154,240,.28)';g.beginPath();g.arc(x,y,r*1.9,0,TAU);g.fill();g.fillStyle='#339af0';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(x-r*.3,y-r*.35,r*.3,0,TAU);g.fill();g.restore()}
/* kepulan hangat */
function kepulE(cx,y0,lb,t,p,n=9,th=430){if(p<=0)return;for(let i=0;i<n;i++){const u=(t*.24+i/n)%1,x=cx+(hash(i+2)-.5)*lb+Math.sin(t*1.1+i*2+u*4)*36*u,y=y0-u*th,r=44+u*92,G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(255,255,255,${.30*p*Math.sin(u*Math.PI)})`);G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}}
/* kaca pembesar: bagian (sx,sy) diperbesar z kali di lingkaran (x,y) */
function lupE(sx,sy,z,x,y,R,p,col,fn){if(p<=0)return;const s=pop(p);line(sx,sy,x,y,clamp(p*1.5),'rgba(255,255,255,.9)',7);fcirc(sx,sy,R/z,null,'#fff',6);g.save();g.translate(x,y);g.scale(s,s);fcirc(0,8,R+9,'rgba(20,30,60,.28)',null);g.beginPath();g.arc(0,0,R,0,TAU);g.save();g.clip();g.scale(z,z);g.translate(-sx,-sy);fn();g.restore();fcirc(0,0,R,null,col,13);g.restore()}
/* dua kartu dengan panah: gas -> cair */
function ubahE(a,b,ca,cb,pa,pp,pb,y=330){popAt(pa,270,y,()=>{frect(-165,-78,330,168,36,'rgba(20,30,60,.2)',null);frect(-165,-86,330,168,36,'#fff',ca,8);txt(a,0,26,86,ca,1,'center',900)});if(pp>0){line(455,y,455+150*clamp(pp),y,1,'#fff',30);arrow(455,y,618,y,pp,EJ,16)}popAt(pb,810,y,()=>{frect(-165,-78,330,168,36,'rgba(20,30,60,.2)',null);frect(-165,-86,330,168,36,'#fff',cb,8);txt(b,0,26,86,cb,1,'center',900)})}
/* empat panah tebal dari udara ke gelas */
function panahE(t,a){[[70,640,270,720],[60,960,280,960],[1010,640,810,720],[1020,960,800,960]].forEach(([x,y,X,Y],i)=>{const q=clamp(a*1.6-i*.12);if(q<=0)return;const m=Math.sin(t*4)*10,L=Math.hypot(X-x,Y-y)*ease(q);g.save();g.translate(x,y);g.rotate(Math.atan2(Y-y,X-x));g.translate(m,0);g.beginPath();g.moveTo(0,-15);g.lineTo(L-52,-15);g.lineTo(L-52,-42);g.lineTo(L,0);g.lineTo(L-52,42);g.lineTo(L-52,15);g.lineTo(0,15);g.closePath();g.lineJoin='round';g.strokeStyle='#fff';g.lineWidth=16;g.stroke();g.fillStyle='#339af0';g.fill();g.restore()})}
const sosE=()=>{const V=videoS();return!!(V&&V.sos)};
VIDS.embun4={cermin:true,gbr:['gelasA','gelasB','gelasM','gelasT','daunM','daunP','panci','cermin'].map(x=>'embun/'+x),title:'Kok Bisa Gelas Es Basah di Luar?',sub:'IPAS · Kelas 4',uli:'eksperimen',music:'sains',theme:'vector',cap:'chunk',audio:'vid/embun4/',unit:{c:'k4',s:'ipas',t:'Wujud zat dan perubahannya'},scenes:[
 {label:'Basah dari mana?',beats:[
  {say:'Gelas ini [tidak bocor]. Tapi, luarnya [basah]!',uli:'eksperimen',min:3.8,fx:[['drip',.35],['drip',1.5],['cut','@3'],['drip','@4'],['ding','@6']]},
  {say:'Airnya [dari mana]? Coba tebak!',uli:'hmm',min:5.0,fx:[['pop','@1'],['pop','@2'],['hmm','@3']]}],
  draw(k,t){const z=1+.05*easeIO(k(0,0,4));emDunia(z,540,740,()=>{emG('gelasB');luncurE(t)});
   lupE(690,760,3.1,815,385,178,k(0,'@4',.4)*(1-k(1,0,.3)),EB,()=>{emG('gelasB');luncurE(t)});lblS('tidak bocor',300,330,EH,k(0,'@2',.4)*(1-k(1,0,.3)),62);lblS('basah!',815,632,EB,k(0,'@6',.4)*(1-k(1,0,.3)),66);
   lblS('dari dalam?',270,330,EM,k(1,'@1',.4),66);lblS('dari luar?',815,330,EB,k(1,'@1+0.4',.4),66)}},
 {label:'Kita uji',beats:[
  {say:'Kita uji. Air di dalamnya kita beri [sirop merah].',uli:'eksperimen',min:3.9,fx:[['whoosh',0,.5],['bubble','@6',1.2],['pop','@8']]},
  {say:'Kalau gelasnya bocor, tetesnya pasti [merah].',uli:'ide',min:2.9,fx:[['pop','@1'],['drip','@4']]},
  {say:'Ternyata, tetesnya [bening]! Jadi, [bukan dari dalam] gelas.',uli:'teropong',min:4.7,fx:[['whoosh','@0'],['ding','@2'],['cut','@4']]},
  {say:'Airnya datang dari [udara]!',uli:'sorak',min:2.6,fx:[['cool','@1',.9],['tada','@3']]}],
  draw(k,t){const s=k(0,'@5',2.0),ar=k(0,'@5',.25)*(1-k(0,'@8',.4)),W=()=>{emG('gelasB');if(s>0){const y=lerp(500,1210,easeIO(s));g.save();if(s<1){g.beginPath();g.moveTo(326,500);g.lineTo(754,500);g.lineTo(lerp(754,712,(y-500)/650),y);for(let i=0;i<=24;i++){const x=lerp(lerp(754,712,(y-500)/650),lerp(326,368,(y-500)/650),i/24);g.lineTo(x,Math.min(1150,y+Math.sin(x*.021+t*5)*22+Math.sin(x*.05-t*4)*10))}g.closePath();g.clip()}emG('gelasM');g.restore();if(s<1)emG('gelasM',(s-.8)*5)}luncurE(t+20)};
   emDunia(1.05,540,740,()=>{W();if(ar>0){g.save();g.globalAlpha*=ar;g.strokeStyle=LGa(526,0,554,0,[[0,'#a30d1c'],[.4,'#ff5c6c'],[1,'#c2182b']]);g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(540,-480);for(let y=-460;y<=545;y+=20)g.lineTo(540+Math.sin(y*.02+t*9)*3,y);g.stroke();g.restore()}});
   lblS('sirop merah',830,360,EM,k(0,'@7',.4)*(1-k(1,0,.3)),62);
   const b=k(1,'@1',.4)*(1-k(2,'@7',.4));if(b>0)popAt(b,275,345,()=>{frect(-215,-150,430,312,40,'rgba(20,30,60,.2)',null);frect(-215,-160,430,312,40,'#fff',EM,8);txt('kalau bocor',0,-86,58,'#495057',1,'center',900);const q=k(1,'@3',.4);if(q>0)tetesE(0,10,50*pop(q),1,1.15,EM);txt('merah',0,132,58,EM,k(1,'@5',.3),'center',900)});cross(275,345,120,k(2,'@4',.5)*(1-k(2,'@7',.4)),EM);
   lupE(612,1216,2.7,800,400,205,k(2,'@0',.4)*(1-k(3,0,.3)),EB,()=>{W();const u=(t*.8)%1;tetesE(612,1224,34+5*Math.sin(clamp(u*6)*Math.PI),1,.62);tetesE(612,lerp(1130,1212,u*u),14,1-clamp(u*9-8),1.3)});lblS('bening!',800,664,EB,k(2,'@2',.4)*(1-k(3,0,.3)),70);
   const a=k(3,'@1',.6);if(a>0){panahE(t,a);lblS('dari udara!',540,300,EB,k(3,'@3',.4),96)}}},
 {label:'Uap air',beats:[
  {say:'Di udara ada [uap air]. Uap air [tidak terlihat].',uli:'teropong',min:4.0,fx:[['cool','@2',1],['pop','@3'],['whoosh','@7']]},
  {say:'Uap air itu menyentuh gelas yang [dingin].',uli:'ide',min:2.7,fx:[['slide','@2',1.2],['cool','@6',.7]]},
  {say:'Uapnya ikut [mendingin], lalu berubah jadi [titik air].',uli:'eksperimen',min:3.5,fx:[['cool','@1',1],['drip','@5'],['drip','@6'],['ding','@7']]},
  {say:'Gas berubah menjadi cair. Ini namanya [mengembun].',uli:'baca',min:4.0,fx:[['pop','@0'],['slide','@1',.5],['pop','@3'],['tada','@6']]},
  {say:'Kalau gelasnya berisi [teh hangat], apakah luarnya basah juga? Coba tebak!',uli:'hmm',min:7.4,fx:[['whoosh',0],['pop','@3'],['hmm','@8']]}],
  draw(k,t){const z=lerp(lerp(1.05,1.62,easeIO(k(1,0,1.5))),1.05,easeIO(k(3,'@4',.9))),m=(z-1.05)/.57,T=k(4,0,.6),cr=k(2,'@3',1.6);
   emDunia(z,lerp(540,712,m),lerp(740,770,m),()=>{emG('gelasA');emG('gelasB',easeIO(k(2,'@4',1.7)));emG('gelasT',T);kepulE(540,560,240,t,T);
    if(T<1)uapE(t,k(0,'@2',.9)*(1-k(3,'@4',.6)),k(1,'@0',1.9),cr,1-.72*k(0,'@6',.6)*(1-k(1,0,.4)))});
   lblS('uap air',540,300,EB,k(0,'@3',.4)*(1-k(0,'@5',.2)),84);lblS('aslinya tidak terlihat',540,300,'#495057',k(0,'@6',.4)*(1-k(1,0,.3)),66);
   lblS('gelas dingin',330,470,EB,k(1,'@4',.4)*(1-k(2,'@4',.3)),66);lblS('uap air',830,300,'#1c7ed6',k(1,'@0',.4)*(1-k(2,'@4',.3)),58);lblS('jadi titik air!',560,300,EB,k(2,'@6',.4)*(1-k(3,0,.3)),82);
   const c=1-k(4,0,.3);ubahE('gas','cair','#1c7ed6',EB,k(3,'@0',.4)*c,k(3,'@1',.6)*c,k(3,'@3',.4)*c);if(c>0)stampV(540,820,'MENGEMBUN',EU,k(3,'@6',.4)*c,100,-.04);
   if(sosE())lblS('Belajar gratis di aplikasi JELAS',540,1185,EH,k(3,'@2',.4)*(1-k(4,'@2',.3)),46);
   lblS('teh hangat',540,250,EJ,k(4,'@3',.4),80);const j=sosE()&&S.bi===4&&S.lt>4.7;lblS(j?'Tulis di komentar!':'luarnya basah juga?',540,410,j?EH:EU,k(4,'@6',.4),j?70:62)}},
 {label:'Gelas hangat',beats:[
  {say:'Ternyata [tidak]! Gelas yang [hangat] tidak mendinginkan uap air di luarnya.',uli:'ide',min:5.0,fx:[['cut','@1'],['heat','@4',1],['slide','@6',1]]},
  {say:'[Embun pagi] di daun juga begitu.',uli:'baca',min:2.3,fx:[['whoosh',0],['drip','@1'],['pop','@1']]},
  {say:'Malam hari, daun menjadi [dingin].',uli:'teropong',min:2.7,fx:[['cool','@0',1],['ding','@4']]},
  {say:'Uap air [menyentuh] daun, lalu berubah jadi [titik air].',uli:'eksperimen',min:3.8,fx:[['slide','@2',1],['drip','@6'],['ding','@7']]},
  {say:'Kebalikannya, air yang [dipanaskan] berubah menjadi gas. Itu namanya [menguap].',uli:'ide',min:5.6,fx:[['whoosh',0],['bubble','@1',2.4],['heat','@3',1],['pop','@6'],['tada','@9']]}],
  draw(k,t){const d=k(1,0,.5),n=k(2,0,.8),pg=k(3,'@4',1.4),pc=k(4,0,.5);
   emDunia(1.05,540,740,()=>{if(d<1){emG('gelasT');kepulE(540,560,240,t,1-d);const q=k(0,'@6',1.1);uapE(t,k(0,'@4',.7)*(1-d),q*.80*(1-easeIO(k(0,'@8',1.2))))}
    if(d>0&&pc<1){emG('daunP',d);emG('daunM',n);emG('daunP',pg);const v=k(3,'@0',.6)*(1-pg),q=easeIO(k(3,'@2',1.3));if(v>0)for(let i=0;i<46;i++){const x=70+hash(i)*860,yt=665+Math.sin(x*.004)*40+(hash(i+50)-.4)*130;butE(lerp(x+(hash(i+9)-.5)*300,x,q)+Math.sin(t*1.4+i)*18*(1-q),lerp(yt-260-hash(i+7)*420,yt,clamp(q*1.4-hash(i+30)*.4)),10+hash(i+3)*4,v)}}
    if(pc>0){emG('panci',pc);const m=k(4,'@1',.8);kepulE(540,720,430,t,m,12,620);const v=k(4,'@4',.8);if(v>0)for(let i=0;i<34;i++){const u=(t*.22+hash(i+4))%1;butE(540+(hash(i)-.5)*440*(1+u)+Math.sin(t*1.5+i)*22,730-u*560,11,v*Math.min(1,u*6,(1-u)*4))}}});
   const a=1-k(1,0,.3);lblS('tetap kering',540,290,EJ,k(0,'@1',.4)*a,88);lblS('hangat',540,830,EJ,k(0,'@4',.4)*a,64);
   lblS('embun pagi',540,330,EH,k(1,'@1',.4)*(1-k(2,0,.3)),88);lblS('malam hari',540,300,EB,k(2,'@1',.4)*(1-k(3,0,.3)),74);lblS('daun dingin',540,1060,EB,k(2,'@4',.4)*(1-k(3,'@4',.3)),66);lblS('titik air',540,1060,EB,k(3,'@7',.4)*(1-pc),74);
   ubahE('cair','gas',EB,'#1c7ed6',k(4,'@1',.4),k(4,'@4',.6),k(4,'@6',.4),300);stampV(540,560,'MENGUAP',EJ,k(4,'@9',.4),96,-.04)}},
 {label:'Ingat ya',beats:[
  {say:'Jadi, air di luar gelas berasal dari [udara].',uli:'baca',min:3.6,fx:[['whoosh',0],['slide','@5',.8],['ding','@7']]},
  {say:'[Mengembun] artinya gas berubah menjadi cair.',uli:'sorak',min:3.6,fx:[['tada','@0'],['pop','@2'],['slide','@3',.5],['pop','@5']]}],
  draw(k,t){emDunia(1.05,540,740,()=>{emG('gelasB');luncurE(t)});const c=1-k(1,0,.3),a=k(0,'@5',.6);panahE(t,a);lblS('dari udara',540,310,EB,k(0,'@7',.4)*c,92);
   ubahE('gas','cair','#1c7ed6',EB,k(1,'@2',.4),k(1,'@3',.6),k(1,'@5',.4));stampV(540,820,'MENGEMBUN',EU,k(1,'@0',.4),100,-.04)}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Kamu mengembuskan [napas] ke cermin. Cerminnya jadi [buram].',uli:'eksperimen',min:5.2,fx:[['tada',0],['whoosh','@2',1.4],['cool','@6',1],['pop','@8']]},
  {say:'Kenapa bisa begitu? [Jawab] di soal berikutnya!',uli:'hmm',min:3.6,fx:[['hmm','@0'],['pop','@1']]}],
  draw(k,t){emDunia(1.05,540,740,()=>{emG('cermin');const n=k(0,'@2',.4)*(1-k(0,'@7',.8));for(let i=0;i<10&&n>0;i++){const u=(t*.75+i/10)%1,x=lerp(980,560,u)+Math.sin(i*3)*40,y=lerp(1130,690,u),r=40+u*80,G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(255,255,255,${.30*n*Math.sin(u*Math.PI)})`);G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
    const b=easeIO(k(0,'@4',2.2));if(b>0){g.save();g.beginPath();g.ellipse(539,684,270,268,0,0,TAU);g.clip();const G=g.createRadialGradient(539,700,20,539,700,120+190*b);G.addColorStop(0,`rgba(240,246,250,${.93*b})`);G.addColorStop(.7,`rgba(236,243,248,${.80*b})`);G.addColorStop(1,'rgba(236,243,248,0)');g.fillStyle=G;g.fillRect(240,380,600,620);for(let i=0;i<70;i++){const a=hash(i)*TAU,d=Math.sqrt(hash(i+80))*215;tetesE(539+Math.cos(a)*d,695+Math.sin(a)*d,3+hash(i+33)*6,k(0,'@7',1)*.8)}g.restore()}});
   lblS('napas',880,1180,EJ,k(0,'@3',.4)*(1-k(0,'@6',.3)),60);lblS('buram!',540,300,EB,k(0,'@8',.4)*(1-k(1,0,.3)),88);lblS('kenapa?',540,300,EU,k(1,'@0',.4),92)}}]};
/* ===== simpan2: penjumlahan dengan menyimpan (kelas 2) — meja, papan nilai tempat, dan lidi hasil Blender (dilihat dari atas). Mengikuti waktu narasi. ===== */
const L2B='#1864ab',L2S='#c2255c',L2J='#e8590c',L2U='#7048e8',L2BY={};
function mejaL2(p=0){const a=GBV['lidi/mejap'],b=GBV['lidi/meja'];g.fillStyle='#8a6242';g.fillRect(-540,-960,2160,3840);if(a&&a.ok&&p<1)g.drawImage(a.im,0,0,1080,1920);if(b&&b.ok&&p>0){g.save();g.globalAlpha*=clamp(p);g.drawImage(b.im,0,0,1080,1920);g.restore()}tepiReels();
 const V=videoS();if(!V||!V.sos||!SOSE)return;const n='lidi/'+(p>=.5?'mejaL':'mejapL'),G=GBV[n];if(!G){gbMuat(n).catch(()=>{});return}if(!G.ok)return;const e=SOSE.getContext('2d'),z=SOS.s*V.k;e.drawImage(G.im,SOS.x*V.k-270*z,SOS.y*V.k-480*z,1620*z,2880*z)}
/* bayangan = siluet gambar yang dikaburkan, sekali buat lalu dipakai terus */
function bayangL2(n){if(L2BY[n])return L2BY[n];const G=GBV['lidi/'+n];if(!G||!G.ok)return null;const w=G.im.width,h=G.im.height,c=document.createElement('canvas');c.width=w+60;c.height=h+60;const e=c.getContext('2d');e.shadowColor='rgba(30,12,0,1)';e.shadowBlur=13;e.shadowOffsetX=3000;e.drawImage(G.im,30-3000,30);return L2BY[n]=c}
/* gambar benda di pusat (x,y); naik = terangkat dari meja (bayangan menjauh) */
function bd(n,x,y,s=1,o={}){const G=GBV['lidi/'+n];if(!G||!G.ok)return;const p=o.p===undefined?1:o.p;if(p<=0)return;const z=s*(o.rata?1:pop(p)),w=G.im.width,h=G.im.height,u=o.naik||0,B=bayangL2(n),tb=n==='lidi'||n==='lidi2'?1.4:1;
 if(B){g.save();g.globalAlpha*=clamp(p)*(.55-.25*clamp(u/160));g.translate(x+9+u*.5,y+10+u*.6);g.rotate(o.rot||0);g.scale(z*tb,z);g.drawImage(B,-w/2-30,-h/2-30);g.restore()}
 g.save();if(o.rata)g.globalAlpha*=clamp(p);g.translate(x,y);g.rotate(o.rot||0);g.scale(z*tb*(1+u/900),z*(1+u/900));g.drawImage(G.im,-w/2,-h/2);g.restore()}
const LSC=.9,YA=680,YB=1040,XI=[190,400],xA=i=>606+i*52,xG=i=>583+i*34,IKX=[-22,-7,7,22,-15,0,15,-7,7,0];
/* sepuluh lidi merapat jadi satu ikat: p 0..1, F(i)=[x,y] letak asal, jenis(i)=gambar lidi, hasil = gambar ikatan */
function ikatL2(p,F,jenis,x,y,hasil,naik=0){if(p<=0||p>=1){if(p>=1)bd(hasil,x,y,LSC,{naik});return}const q=easeIO(clamp(p/.62)),k=clamp((p-.62)/.16),c=clamp((p-.62)/.38);
 for(let i=0;i<10;i++){const j=[0,3,1,2,4,6,5,7,8,9][i],[a,b]=F(j);if(k<1)bd(jenis(j),lerp(a,x+IKX[j]*LSC,q),lerp(b,y,q),LSC,{naik:Math.sin(q*Math.PI)*26})}
 if(k>0){bd(hasil,x,y,LSC*(1+.10*Math.sin(c*Math.PI)),{p:k,rata:1});if(c<1){g.save();g.globalAlpha=1-c;g.strokeStyle='#ffd43b';g.lineWidth=12;g.beginPath();g.arc(x,y,60+130*ease(c),0,TAU);g.stroke();g.restore()}}}
function judulP2(a=1,b=1){txt('PULUHAN',295,463,50,L2B,a,'center',900);txt('SATUAN',785,463,50,L2S,b,'center',900)}
/* kalimat penjumlahan di atas papan */
function baris2(P,y=282,c='?',a='28',b='15',nyala=-1,cw=L2U){const L=[[a,185,'#b35c00'],['+',360,L2J],[b,535,'#2b8a3e'],['=',710,L2J],[c,895,cw]];L.forEach(([s,x,col],i)=>{if(i===nyala&&P[i]>0){g.save();g.globalAlpha=.75;frect(x-112,y-84,224,168,52,'#ffe066',null);g.restore()}ubin(s,x,y,col,P[i],112)})}
function sorotK(x,y,w,h,p,col='#ffd43b'){if(p<=0)return;g.save();g.globalAlpha*=clamp(p);frect(x,y,w,h,34,'rgba(255,224,102,.07)',col,9);g.restore()}
/* kertas hitung bersusun. o: a,b; P: h=judul, a, b, garis, s (angka satuan), p (angka puluhan), k (simpanan); hs/hp = sorot kolom */
function kertasJ(o){const X=[452,752],Y0=286,b=(s,x,y,col,p,sz=196)=>popAt(p,x,y,()=>txt(String(s),0,sz*.35,sz,col,1,'center',900));if(o.m<=0)return;
 g.save();g.globalAlpha*=clamp(o.m*1.5);g.translate(0,(1-ease(clamp(o.m)))*60);frect(122,Y0+16,852,966,40,'rgba(25,10,0,.34)',null);frect(110,Y0,852,966,40,'#fffdf6',null);
 for(const[x,c,h]of[[X[0],'#d6e9ff',o.hp],[X[1],'#ffe0ea',o.hs]]){frect(x-138,Y0+24,276,918,28,c,null);if(h>0){g.save();g.globalAlpha*=clamp(h)*(.75+.25*Math.sin(S.clock*4));frect(x-138,Y0+24,276,918,28,null,'#ffb300',12);g.restore()}}
 txt('puluhan',X[0],Y0+84,50,L2B,o.h,'center',900);txt('satuan',X[1],Y0+84,50,L2S,o.h,'center',900);
 if(o.kot>0){g.save();g.globalAlpha*=clamp(o.kot);g.setLineDash([14,12]);frect(X[0]-58,Y0+112,116,112,24,'rgba(255,255,255,.75)',L2J,6);g.setLineDash([]);g.restore()}
 const A=String(o.a),B=String(o.b);b(A[0],X[0],Y0+338,NV,o.pa);b(A[1],X[1],Y0+338,NV,o.pa);b(B[0],X[0],Y0+542,NV,o.pb);b(B[1],X[1],Y0+542,NV,o.pb);b('+',212,Y0+542,L2J,o.pb,130);line(160,Y0+660,912,Y0+660,o.pb,NV,12);
 if(o.k>0)b('1',X[0],Y0+168,L2J,o.k,92);b(o.hs2,X[1],Y0+806,o.cw||L2S,o.s);b(o.hp2,X[0],Y0+806,o.cw||L2B,o.p);g.restore()}
/* angka terbang dari a ke b */
function terbangA(s,a,b,p,col,sz){if(p<=0||p>=1)return;const[x,y,n]=lengkungKe(a,b,p,120);txt(s,x,y-n+sz*.35,sz,col,1,'center',900)}
const acakL=i=>[hash(i*3.17+1)-.5,hash(i*5.71+2)-.5,hash(i*7.93+3)-.5];
VIDS.simpan2={cermin:true,gbr:['meja','mejap','lidi','lidi2','ikat','ikat2','ikatx','telur'].map(x=>'lidi/'+x),title:'Kok Bisa 28 + 15 Bukan 313?',sub:'Matematika · Kelas 2',uli:'hitung',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/simpan2/',unit:{c:'k2',s:'mtk',t:'Penjumlahan dan pengurangan'},scenes:[
 {label:'Tebak dulu',beats:[
  {say:'Ada [dua puluh delapan] lidi. Tambah [lima belas] lidi.',uli:'hitung',min:4.5,fx:[['slide','@1',.8],['pop','@3'],['slide','@5',.8],['pop','@7']]},
  {say:'Delapan tambah lima, [tiga belas]. Dua tambah satu, [tiga].',uli:'tulis',min:5.4,fx:[['whoosh',0],['pop','@3'],['pop','@8']]},
  {say:'Jadi, hasilnya [tiga ratus tiga belas]?',uli:'hmm',min:3.8,tebak:false,fx:[['hmm','@2']]},
  {say:'Wah, banyak sekali! Di mana [salahnya], ya?',uli:'hmm',min:4.5,tebak:false,fx:[['boom','@1'],['hmm','@5']]}],
  draw(k,t){mejaL2();const m=k(1,0,.6);if(m<1){g.save();g.globalAlpha=1-m;for(let i=0;i<28;i++){const[a,b,c]=acakL(i),q=k(0,'@1+'+(i*.03),.5);if(q>0)bd('lidi',300+a*330,770+b*210+(1-easeIO(q))*-900,LSC,{rot:c*1.5,naik:(1-easeIO(q))*150})}
    for(let i=0;i<15;i++){const[a,b,c]=acakL(i+50),q=k(0,'@5+'+(i*.04),.5);if(q>0)bd('lidi2',800+a*250,770+b*200+(1-easeIO(q))*-900,LSC,{rot:c*1.5,naik:(1-easeIO(q))*150})}
    numTag(300,410,'28',k(0,'@3',.4),'#b35c00',104);numTag(800,410,'15',k(0,'@7',.4),'#2b8a3e',104);chip(552,410,'+',L2J,k(0,'@5',.4),90);g.restore()}
   if(m>0){const w=k(2,'@2',.4),sl=k(3,'@1',.3),gy=sl>0?Math.sin(t*34)*9*(1-k(3,'@1',.8)):0;g.save();g.translate(gy,0);kertasJ({m,a:28,b:15,h:0,pa:k(1,.1,.4),pb:k(1,.25,.4),s:k(1,'@3',.4),p:k(1,'@8',.4),hs2:'13',hp2:'3',hs:k(1,'@0',.3)*(1-k(1,'@5',.2)),hp:k(1,'@5',.3)*(1-k(2,0,.3)),cw:w>0?'#e03131':null});
    sorotK(300,986,606,212,w,'#e03131');g.restore();stampV(735,212,'313 ?','#e03131',w,104,-.04);if(k(3,'@3',.1)>0)qmark(180,1100,150,k(3,'@3',.4),t,'#ffd43b')}}},
 {label:'Satu ikat',beats:[
  {say:'Ayo, kita hitung pakai [lidi].',uli:'lambai',min:2.7,fx:[['slide','@1',.6],['pop','@4']]},
  {say:'[Sepuluh] lidi kita [ikat] jadi satu.',uli:'hitung',min:3.4,fx:[['pop','@0'],['whoosh','@3'],['ding','@3+0.9']]},
  {say:'Satu ikat ini namanya satu [puluhan].',uli:'baca',min:3.6,fx:[['slide','@1',.6],['ding','@5']]},
  {say:'Lidi yang lepas ini namanya [satuan].',uli:'baca',min:3.3,fx:[['pop','@1'],['ding','@5']]}],
  draw(k,t){const m=k(2,0,.6);mejaL2(m);const F=i=>[162+i*84,760],ik=k(1,'@3',1.45),gs=easeIO(k(2,'@1',.9)),x=lerp(540,295,gs),y=lerp(760,YA+60,gs);if(ik<=0)for(let i=0;i<10;i++){const q=k(0,'@1+'+(i*.11),.45);if(q>0)bd('lidi',F(i)[0],760-(1-easeIO(q))*800,LSC,{naik:(1-easeIO(q))*150})}
   else ikatL2(ik,F,()=>'lidi',x,y,'ikat',Math.sin(gs*Math.PI)*110);
   const h=k(1,'@0',.4)*(1-k(1,'@3',.3));for(let i=0;i<10;i++)numTag(162+i*84,530,String(i+1),clamp(k(1,'@0+'+(i*.09),.25))*(h>0?1:0)*(ik>0?0:1),'#b35c00',40);
   stampV(540,330,'1 IKAT = 10 LIDI',L2J,k(1,'@3+1.1',.4)*(1-m),84,0);
   judulP2(k(2,'@5',.4),k(3,'@5',.4));sorotK(68,404,454,800,k(2,'@5',.3)*(1-k(3,0,.3)));sorotK(558,404,454,800,k(3,'@5',.3));
   const s=k(3,'@0',.5);if(s>0)bd('lidi',785,YA+60,LSC,{p:s});chip(295,1060,'1 puluhan',L2B,k(2,'@5',.4),66);chip(785,1060,'1 satuan',L2S,k(3,'@5',.4),66)}},
 {label:'Gabungkan yang lepas',beats:[
  {say:'Dua puluh delapan itu [dua] ikat, [delapan] lepas.',uli:'hitung',min:4.2,fx:[['pop',.1],['pop','@4'],['pop','@4+0.3'],['pop','@6']]},
  {say:'Lima belas itu [satu] ikat, [lima] lepas.',uli:'hitung',min:4.0,fx:[['pop',.1],['pop','@3'],['pop','@5']]},
  {say:'Sekarang, [gabungkan] lidi yang lepas dulu.',uli:'ide',min:3.4,fx:[['slide','@1',.9],['ding','@4']]},
  {say:'Delapan tambah lima jadi [berapa]? Coba tebak!',uli:'hmm',min:7,fx:[['hmm','@4']]},
  {say:'Ada [tiga belas] lidi lepas!',uli:'sorak',min:2.7,fx:[['tada','@1']]}],
  draw(k,t){mejaL2(1);judulP2();const q=easeIO(k(2,'@1',1.1));papanL2(k,q);baris2([k(0,.05,.4),k(1,0,.4),k(1,.05,.4),k(1,.3,.3),k(1,.4,.3)]);
   sorotK(558,500,454,Math.round(lerp(712,360,q)),k(2,'@1',.4)*(1-k(4,'@1',.3)));
   chip(785,1040,'8 + 5 = ?',L2S,k(3,'@0',.4)*(1-k(4,'@1',.2)),76);const z=k(4,'@1',.4);if(z>0)numTag(785,1040,'13',z,L2S,140)}},
 {label:'Ikat sepuluh',beats:[
  {say:'Tiga belas itu lebih dari [sepuluh].',uli:'ide',min:3.1,fx:[['pop','@3'],['ding','@5']]},
  {say:'Jadi, [sepuluh] lidi bisa kita [ikat]!',uli:'sorak',min:4.0,fx:[['pop','@1'],['whoosh','@5'],['ding','@5+0.9']]},
  {say:'Ikatan baru ini [pindah] ke tempat puluhan.',uli:'hitung',min:3.4,fx:[['pop','@1'],['whoosh','@3'],['ding','@6']]},
  {say:'Lidi yang lepas tinggal [tiga].',uli:'hitung',min:2.6,fx:[['slide','@1',.5],['pop','@4']]},
  {say:'Sekarang, semuanya ada [berapa] ikat? Coba tebak!',uli:'hmm',min:6.6,fx:[['hmm','@3']]},
  {say:'Satu... dua... tiga... [empat] ikat!',uli:'hitung',min:5.4,fx:[['pop','@0'],['pop','@1'],['pop','@2'],['ding','@3']]},
  {say:'Empat ikat, tiga lepas. Jadi, [empat puluh tiga]!',uli:'sorak',min:5.6,fx:[['pop','@0'],['pop','@2'],['tada','@5']]}],
  draw(k,t){mejaL2(1);judulP2();const ik=k(1,'@5',1.45),pd=easeIO(k(2,'@3',1.1)),rp=easeIO(k(3,'@1',.6)),XY=[[XI[0],YA],[XI[1],YA],[XI[0],YB],[XI[1],YB]];
   XY.slice(0,3).forEach(([x,y],i)=>bd(i<2?'ikat':'ikat2',x,y,LSC,{naik:34*Math.sin(Math.PI*k(5,'@'+i,.45))}));
   for(let i=10;i<13;i++)bd('lidi2',lerp(xG(i),785+(i-11)*90,rp),YA,LSC);
   if(ik<=0){for(let i=0;i<10;i++)bd(i<8?'lidi':'lidi2',xG(i),YA,LSC,{naik:18*Math.sin(Math.PI*k(1,'@1+'+(i*.05),.35))})}
   else{const x=lerp(736,XI[1],pd),y=lerp(YA,YB,pd);ikatL2(ik,i=>[xG(i),YA],i=>i<8?'lidi':'lidi2',x,y,'ikatx',Math.sin(pd*Math.PI)*150+34*Math.sin(Math.PI*k(5,'@3',.45)))}
   sorotK(564,500,346,360,k(0,'@5',.4)*(1-k(1,'@5',.3)));chip(736,922,'10',L2J,k(0,'@5',.4)*(1-k(1,'@5',.3)),66);
   numTag(785,1060,'13',(1-k(1,'@5',.3)),L2S,120);
   const b3=k(3,'@4',.4);if(b3>0)numTag(785,1040,'3',b3,L2S,140);
   sorotK(68,404,454,800,k(4,'@3',.3)*(1-k(5,0,.3)));XY.forEach(([x,y],i)=>numTag(x+58,y-132,String(i+1),k(5,'@'+i,.35),L2B,50));
   const e=k(6,'@5',.4);baris2([1,1,1,1,1],282,e>0?'43':'?','28','15',e>0?4:-1);
   sorotK(68,404,454,800,k(6,'@0',.3)*(1-k(6,'@2',.2)));sorotK(558,404,454,800,k(6,'@2',.3)*(1-k(6,'@5',.2)));if(e>0)percik(895,282,t,e,'#ffd43b',9,170)}},
 {label:'Menulis angkanya',beats:[
  {say:'Sekarang, kita tulis dengan [angka].',uli:'tulis',min:2.8,fx:[['whoosh',0],['pop','@2'],['pop','@4']]},
  {say:'Mulai dari [satuan]. Delapan tambah lima, [tiga belas].',uli:'tulis',min:5.0,fx:[['ding','@2'],['pop','@6']]},
  {say:'Tulis [tiga] di bawah satuan.',uli:'tulis',min:2.6,fx:[['slide','@1',.5],['pop','@1+0.6']]},
  {say:'Satu puluhan kita [simpan] di atas puluhan.',uli:'ide',min:3.5,fx:[['pop','@1'],['whoosh','@3'],['ding','@3+0.8']]},
  {say:'Lalu [puluhan]. Satu tambah dua tambah satu, [empat].',uli:'tulis',min:5.3,fx:[['ding','@1'],['pop','@2'],['pop','@4'],['pop','@6'],['ding','@7']]},
  {say:'Hasilnya [empat puluh tiga]. Bukan tiga ratus tiga belas!',uli:'sorak',min:4.8,fx:[['tada','@1'],['cut','@4+0.5']]}],
  draw(k,t){mejaL2();const s3=k(2,'@1',.65),s1=k(3,'@3',.8),c=k(1,'@6',.4)*(1-k(4,0,.3));
   kertasJ({m:k(0,0,.6),a:28,b:15,h:1,pa:k(0,'@2',.4),pb:k(0,'@4',.4),hs2:'3',hp2:'4',s:s3>=1?1:0,k:s1>=1?1:0,kot:k(3,'@1',.4),p:k(4,'@7',.4),hs:k(1,'@2',.3)*(1-k(3,'@1',.3)),hp:Math.max(k(3,'@5',.3),k(4,'@1',.3))*(1-k(5,0,.3))});
   if(c>0){g.save();const al=c;g.globalAlpha=al;frect(300,172,540,102,40,'#fff',L2S,8);txt('8 + 5 =',476,252,78,NV,1,'center',900);g.globalAlpha=al*(s1>0?.22:1);txt('1',692,252,84,L2J,1,'center',900);g.globalAlpha=al*(s3>0?.22:1);txt('3',746,252,84,L2S,1,'center',900);g.restore()}
   terbangA('3',[746,223],[752,1092],s3,L2S,150);terbangA('1',[692,223],[452,454],s1,L2J,100);
   if(s1>=1&&k(4,'@1',.1)<=0){bd('ikatx',212,470,.52,{p:k(3,'@3+0.8',.3)});}
   const d=k(4,'@1',.3)*(1-k(5,0,.3));if(d>0){g.save();g.globalAlpha=d;frect(330,172,640,102,40,'#fff',L2B,8);txt('1',410,252,84,L2J,k(4,'@2',.2),'center',900);txt('+ 2',535,252,84,NV,k(4,'@3',.4),'center',900);txt('+ 1',680,252,84,NV,k(4,'@5',.4),'center',900);txt('= 4',850,252,84,L2B,k(4,'@7',.3),'center',900);g.restore()}
   const e=k(5,'@1',.4);sorotK(300,986,606,212,e,'#2f9e44');const x=k(5,'@4',.4);if(x>0){stampV(735,215,'313','#e03131',x,100,-.04);cross(735,215,80,k(5,'@6',.4),'#e03131',16)}}},
 {label:'Giliranmu',beats:[
  {say:'Sekarang giliranmu! [Tiga puluh tujuh] tambah [dua puluh lima].',uli:'lambai',min:4.8,fx:[['whoosh',0],['pop','@2'],['pop','@6']]},
  {say:'Mulai dari [satuan]. Tujuh tambah lima [berapa]?',uli:'hmm',min:7.4,tebak:true,fx:[['ding','@2'],['hmm','@6']]},
  {say:'[Dua belas]! Tulis dua, [simpan] satu.',uli:'tulis',min:4.0,fx:[['tada','@0'],['pop','@3'],['ding','@5']]},
  {say:'Lalu [puluhan]. Satu tambah tiga tambah dua [berapa]?',uli:'hmm',min:7.6,tebak:true,fx:[['ding','@1'],['hmm','@7']]},
  {say:'[Enam]! Jadi, hasilnya [enam puluh dua]. Hebat!',uli:'sorak',min:5.6,fx:[['ding','@0'],['tada','@3']]}],
  draw(k,t){mejaL2();const a=k(2,'@0',.4),s2=k(2,'@3',.5),s1=k(2,'@5',.55),q=k(1,'@3',.4)*(1-k(3,0,.3)),r=k(3,'@2',.4)*(1-k(4,'@3',.3));
   kertasJ({m:k(0,0,.6),a:37,b:25,h:1,pa:k(0,'@2',.4),pb:k(0,'@6',.4),hs2:'2',hp2:'6',s:s2>=1?1:0,k:s1>=1?1:0,kot:k(2,'@4',.3),p:k(4,'@0',.4),hs:k(1,'@2',.3)*(1-k(3,0,.3)),hp:k(3,'@1',.3)*(1-k(4,'@1',.3))});
   if(q>0){g.save();const al=q;g.globalAlpha=al;frect(300,172,540,102,40,'#fff',L2S,8);txt('7 + 5 =',476,252,78,NV,1,'center',900);if(a<=0)txt('?',720,252,84,L2U,1,'center',900);else{g.globalAlpha=al*(s1>0?.22:1);txt('1',692,252,84,L2J,1,'center',900);g.globalAlpha=al*(s2>0?.22:1);txt('2',746,252,84,L2S,1,'center',900)}g.restore()}
   terbangA('2',[746,223],[752,1092],s2,L2S,150);terbangA('1',[692,223],[452,454],s1,L2J,100);
   if(r>0){g.save();g.globalAlpha=r;frect(330,172,640,102,40,'#fff',L2B,8);txt('1',410,252,84,L2J,1,'center',900);txt('+ 3',535,252,84,NV,k(3,'@3',.4),'center',900);txt('+ 2',680,252,84,NV,k(3,'@5',.4),'center',900);const z=k(4,'@0',.2);txt(z>0?'= 6':'= ?',850,252,84,z>0?L2B:L2U,k(3,'@7',.3),'center',900);g.restore()}
   const e=k(4,'@3',.4);sorotK(300,986,606,212,e,'#2f9e44')}},
 {label:'Ingat ya',beats:[
  {say:'Ingat, ya! [Sepuluh satuan] jadi [satu puluhan].',uli:'baca',min:4.2,fx:[['pop','@2'],['whoosh','@4'],['ding','@5']]},
  {say:'Hitung [satuan] dulu, baru [puluhan].',uli:'baca',min:3.2,fx:[['pop','@1'],['pop','@4']]}],
  draw(k,t){mejaL2();const p=k(0,.05,.5),q=k(1,0,.45);popAt(p,540,500,()=>{frect(-450,-262,900,540,50,'rgba(25,10,0,.30)',null);frect(-450,-276,900,540,50,'#fffdf6',L2J,9)});
   if(p>.6){for(let i=0;i<10;i++)bd('lidi',150+i*36,460,.82,{p:k(0,'@2+'+(i*.03),.3)});const z=k(0,'@4',.4);if(z>0)panahP(530,460,lerp(540,690,ease(z)),L2J,26);bd('ikat',810,460,.92,{p:k(0,'@5',.4)});txt('10 satuan',315,706,66,L2S,k(0,'@2',.4),'center',900);txt('1 puluhan',786,706,66,L2B,k(0,'@5',.4),'center',900)}
   popAt(q,540,1020,()=>{frect(-450,-184,900,390,50,'rgba(25,10,0,.30)',null);frect(-450,-198,900,390,50,'#fffdf6',L2U,9);frect(-400,-150,370,292,34,'#d6e9ff',null);frect(30,-150,370,292,34,'#ffe0ea',null);txt('puluhan',-215,104,66,L2B,1,'center',900);txt('satuan',215,104,66,L2S,1,'center',900)});
   numTag(755,966,'1',k(1,'@1',.35),L2S,96);numTag(325,966,'2',k(1,'@4',.35),L2B,96);const a=k(1,'@3',.4);if(a>0){g.save();g.translate(540,966);g.scale(-1,1);panahP(-78,0,lerp(-68,78,ease(a)),L2J,22);g.restore()}}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Ibu punya [dua puluh enam] telur.',uli:'sorak',min:4.4,fx:[['tada',0],['slide','@3',.8],['pop','@5']]},
  {say:'Ibu membeli [delapan belas] telur lagi.',uli:'hitung',min:3.0,fx:[['slide','@1',.8],['pop','@3']]},
  {say:'Telur Ibu jadi [berapa]? Jawab di soal berikutnya!',uli:'hmm',min:4.2,fx:[['hmm','@3']]}],
  draw(k,t){mejaL2();const T=(n,y,b,d)=>{for(let i=0;i<n;i++){const q=k(b,d+'+'+(i*.03),.35);if(q>0)bd('telur',212+(i%10)*82,y+Math.floor(i/10)*98,.88,{p:q,rot:(hash(i*3.1+y)-.5)*.5})}};T(26,520,0,'@3');T(18,960,1,'@1');
   numTag(96,618,'26',k(0,'@5',.4),'#b35c00',72);numTag(96,1008,'18',k(1,'@3',.4),'#2b8a3e',72);chip(96,820,'+',L2J,k(1,0,.4),74);baris2([k(0,'@5',.4),k(1,0,.4),k(1,'@3',.4),k(2,0,.3),k(2,'@3',.4)],282,'?','26','18',k(2,'@3',.1)>0?4:-1)}}]};
/* isi papan pada adegan 3: baris atas 28, baris bawah 15; q = lidi lepas digabung */
function papanL2(k,q){[0,1].forEach(i=>bd('ikat',XI[i],YA,LSC,{p:k(0,'@4+'+(i*.3),.4)}));bd('ikat2',XI[0],YB,LSC,{p:k(1,'@3',.4)});for(let i=0;i<8;i++)bd('lidi',lerp(xA(i),xG(i),q),YA,LSC,{p:k(0,'@6+'+(i*.06),.35)});for(let i=0;i<5;i++)bd('lidi2',lerp(xA(i),xG(8+i),q),lerp(YB,YA,q),LSC,{p:k(1,'@5+'+(i*.07),.35),naik:Math.sin(q*Math.PI)*90})}
/* ===== fluida11: asas kontinuitas (kelas 11) — kebun & sungai hasil Blender, selang dibelah dengan three.js. Dibuat mengikuti waktu narasi. ===== */
const PHF=1.65;const latarF=n=>{const G=GBV['fluida/'+n];g.fillStyle='#8cc152';g.fillRect(-540,-960,2160,3840);if(G&&G.ok)g.drawImage(G.im,-30,-54,1140,2027);if(n!=='sungai')tepiReels();if(n==='kebun')tepiLebar('fluida/kebunL')};
/* Reels: pinggiran memakai latar yang dirender lebih lebar, bukan pantulan */
function tepiLebar(n,al=1){const V=videoS();if(!V||!V.sos||!SOSE)return;const G=GBV[n];if(!G){gbMuat(n).catch(()=>{});return}if(!G.ok)return;const e=SOSE.getContext('2d'),z=SOS.s*V.k;e.save();e.globalAlpha=al;e.drawImage(G.im,SOS.x*V.k+(540-1140*.65)*z,SOS.y*V.k+(959.5-2027*.65)*z,1140*1.3*z,2027*1.3*z);e.restore()}
const FA='#1c7ed6',FV='#e8590c',FQ='#7048e8';
/* semburan: kecepatan dicari supaya jatuh tepat di titik tuju (px); air tetap parabola */
const SEM={x:383,y:960,a:30*Math.PI/180,G:2646};
function semburV(R,dy=1236-SEM.y){const c=Math.cos(SEM.a),s=Math.sin(SEM.a);return Math.sqrt(SEM.G*R*R/(2*c*c*(R*s/c+dy)))}
function semburF(t,xj,yj,tebal,p=1){if(p<=0)return;const R=xj-SEM.x,v=semburV(R,yj-SEM.y),c=Math.cos(SEM.a)*v,s=Math.sin(SEM.a)*v,T=R/c,P=u=>[SEM.x+c*u,SEM.y-s*u+SEM.G*u*u/2],n=46,tp=T*clamp(p);
 g.save();g.lineCap='round';for(const[w,col,o]of[[1.6,'rgba(24,100,171,.55)',0],[1.05,'rgba(77,171,247,.96)',0],[.55,'rgba(208,235,255,.95)',-.12],[.2,'#fff',-.22]]){for(let i=0;i<n;i++){const a=tp*i/n,b=tp*(i+1)/n,A=P(a),B=P(b);g.strokeStyle=col;g.lineWidth=tebal*w*(1-.25*i/n);g.beginPath();g.moveTo(A[0],A[1]+o*tebal);g.lineTo(B[0],B[1]+o*tebal);g.stroke()}}
 for(let i=0;i<34;i++){const u=((i*.618+t*1.9*(.5/T+.5))%1)*tp,A=P(u),q=Math.sin(i*12.9)*tebal*(.5+1.5*u/T);g.fillStyle=i%2?'#fff':'rgba(165,216,255,.95)';g.beginPath();g.arc(A[0]+q*.4,A[1]+q,2.5+tebal*.16*(i%3)/2,0,TAU);g.fill()}
 if(p>=1)for(let i=0;i<20;i++){const f=(t*2.3+i*.137)%1,a=-Math.PI*(.12+.76*((i*.618)%1)),r=(26+tebal*2.2)*f;g.globalAlpha=(1-f)*.9;g.fillStyle=i%3?'#d0ebff':'#fff';g.beginPath();g.arc(xj+Math.cos(a)*r*1.5,yj+Math.sin(a)*r*1.5+60*f*f,7*(1-f)+2,0,TAU);g.fill()}g.restore()}
function selangTanah(){const jl=(w,c,o)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(123,1036+o);g.bezierCurveTo(123,1150+o,96,1262+o,190,1276+o);g.bezierCurveTo(300,1290+o,330,1262+o,322,1190+o);g.bezierCurveTo(312,1090+o,262,1034+o,302,1006+o);g.stroke()};g.save();g.lineCap='round';jl(20,'rgba(10,40,10,.30)',8);jl(14,'#1a6b34',0);jl(11,'#2f9e44',-1);jl(4,'#8ce99a',-3);g.restore()}
function kebunF(t){latarF('kebun');softShadow(262,1250,120,22,.45)}
function orangF(){const G=GBV['fluida/siram'];if(!G||!G.ok)return;const s=.595;/* 400x762 */g.drawImage(G.im,243-97*s,1246-747*s,400*s,762*s)}
function pipaF(){return V3D.get('pipa11',S=>{const Q=V3D.selangBelah();S.scene.add(Q.G);const T=V3D.THREE,d=new T.DirectionalLight(0xffffff,1.1);d.position.set(-6,3,9);S.scene.add(d);return{Q}})}
/* kamera: lebar bidang ±hx satuan; pusat pipa jatuh di tinggi layar y */
function kamF(S,o={}){const hx=o.hx||3.4,d=hx/(Math.tan(15*Math.PI/180)*.5625),el=o.el===undefined?13:o.el,sc=540/hx,ty=((o.y||760)-960)/sc;V3D.orbit(S,o.az||0,el,d,[o.x||0,ty/Math.cos(el*Math.PI/180),0])}
function latarBlur(){latarF('kabur')}
/* kartu besaran di bawah/atas pipa dengan garis penunjuk */
function besarF(S,x,s,col,p,atas=true,sz=62){if(p<=0)return;const r=S.Q.jari(x)+.13,[X,Y]=pjp(S,[x,atas?r:-r,0]),Y2=Y+(atas?-64:64);line(X,Y,X,Y2,clamp(p*1.6),col,8);fcirc(X,Y,12*clamp(p),col,'#fff',4);lblS(s,X,Y2+(atas?-34:34),col,p,sz)}
/* cakram luas penampang & panah kecepatan */
function cakramF(S,x,col,p){if(p<=0)return;const r=S.Q.jari(x)*.97,n=40;g.save();g.globalAlpha=.85*clamp(p);g.beginPath();for(let i=0;i<=n;i++){const a=i/n*TAU,[X,Y]=pjp(S,[x+.0,r*Math.sin(a),r*Math.cos(a)]);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.fillStyle='rgba(255,224,102,.75)';g.fill();stroke(col,9);g.stroke();g.restore()}
function panahV(S,x,L,col,p,y=0){if(p<=0)return;const[a,b]=pjp(S,[x,y,1]),[c]=pjp(S,[x+L,y,1]);panahP(a,b,lerp(a,c,ease(clamp(p))),col)}
/* panah tebal bertepi putih, ke kanan */
function panahP(a,y,c,col,h=15){if(c-a<8)return;const q=Math.min(46,(c-a)*.7);g.save();g.beginPath();g.moveTo(a,y-h/2);g.lineTo(c-q,y-h/2);g.lineTo(c-q,y-h*1.75);g.lineTo(c,y);g.lineTo(c-q,y+h*1.75);g.lineTo(c-q,y+h/2);g.lineTo(a,y+h/2);g.closePath();stroke('#fff',10);g.stroke();g.fillStyle=col;g.fill();g.restore()}
/* rumus dalam ubin: [teks, warna, progres, keterangan] */
function rumusF(L,y,sz=104,jar=20){g.font=`900 ${sz}px ${FONT}`;const W=L.map(q=>q[0].length===1&&'=×'.includes(q[0])?sz*.72:Math.max(sz*1.25,g.measureText(q[0]).width+sz*.5)),tot=W.reduce((a,b)=>a+b,0)+jar*(L.length-1);let x=540-tot/2;const sk=Math.min(1,960/tot);g.save();g.translate(540,y);g.scale(sk,sk);g.translate(-540,-y);L.forEach(([s,c,p,k,ny],i)=>{const X=x+W[i]/2;x+=W[i]+jar;if('=×'.includes(s)){popAt(p,X,y,()=>txt(s,0,sz*.34,sz,'#1f2a44',1,'center',900));return}if(ny>0){g.save();g.globalAlpha=.55+.2*Math.sin(S.clock*4);fcirc(X,y,sz*1.05,'#ffe066',null);g.restore()}popAt(p,X,y,()=>{frect(-W[i]/2,-sz*.72+8,W[i],sz*1.44,28,'rgba(20,30,60,.18)',null);frect(-W[i]/2,-sz*.72,W[i],sz*1.44,28,'#fff',c,8);txt(s,0,sz*.35,sz,c,1,'center',900)});if(k)lblS(k,X,y+sz*1.22,c,p,38)});g.restore()}
/* jam henti: jarum berputar sekali tiap detik */
function jamF(x,y,t,p,r=74){popAt(p,x,y,()=>{fcirc(0,7,r+4,'rgba(20,30,60,.18)',null);frect(-13,-r-30,26,30,8,'#495057',null);fcirc(0,0,r,'#fff','#495057',10);g.fillStyle='rgba(28,126,214,.22)';const f=(t%1+1)%1;g.beginPath();g.moveTo(0,0);g.arc(0,0,r-12,-Math.PI/2,-Math.PI/2+f*TAU);g.closePath();g.fill();g.strokeStyle=FV;g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(f*TAU)*(r-20),-Math.cos(f*TAU)*(r-20));g.stroke();fcirc(0,0,9,FV,null)});lblS('1 detik',x,y+r+44,'#495057',p,42)}
/* sungai: tepi hasil Blender (px kanvas), aliran: laju berbanding terbalik dengan lebar */
const SGY=[[143,176,928],[325,195,947],[507,206,945],[690,376,751],[872,400,680],[1054,329,704],[1236,135,874],[1418,133,885],[1601,152,904],[1783,177,929]];
const sgT=y=>{let i=0;while(i<SGY.length-2&&SGY[i+1][0]<y)i++;const a=SGY[i],b=SGY[i+1],f=(y-a[0])/(b[0]-a[0]);const e=clamp(f)*clamp(f)*(3-2*clamp(f));return f<0||f>1?[a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]:[lerp(a[1],b[1],e),lerp(a[2],b[2],e)]};
let SGV=null;function sgTab(){if(SGV)return SGV;const T=[0],Y=[];for(let y=-120;y<=2040;y+=6){const[a,b]=sgT(y);Y.push(y);T.push(T[T.length-1]+6*(b-a))}return SGV={T,Y,U:T[T.length-1]}}
function sgY(u){const{T,Y}=sgTab();let a=0,b=T.length-1;while(b-a>1){const m=(a+b)>>1;T[m]<=u?a=m:b=m}return Y[a]+6*(u-T[a])/(T[b]-T[a]||1)}
function sungaiF(t){latarF('sungai');const{U}=sgTab();g.save();g.lineCap='round';for(let i=0;i<120;i++){const f=((i*.6180339)%1+t*.085)%1,y=sgY(f*U),[a,b]=sgT(y),w=b-a,h=.07+.86*((i*.7548777)%1),x=a+w*h,L=lerp(20,150,clamp((560/w-.68)/1.35)),y2=Math.min(2030,y+L),[c,d]=sgT(y2),x2=c+(d-c)*h;g.globalAlpha=.30+.45*((i*.37)%1);g.strokeStyle=i%4?'#e7f5ff':'#fff';g.lineWidth=4+4*((i*.29)%1);g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke()}
 /* daun hanyut */g.globalAlpha=1;for(let i=0;i<5;i++){const f=(i*.2+t*.085)%1,y=sgY(f*U),[a,b]=sgT(y),x=a+(b-a)*(.36+.07*i);g.save();g.translate(x,y);g.rotate(Math.sin(t*1.3+i*2)*.7);{const z=Math.max(.001,1.1*clamp(Math.min(y-10,1910-y)/90));g.scale(z,z)}g.fillStyle='rgba(6,50,90,.28)';g.beginPath();g.ellipse(4,9,32,14,0,0,TAU);g.fill();g.fillStyle=i%2?'#ffa94d':'#ffd43b';g.beginPath();g.moveTo(-34,0);g.quadraticCurveTo(0,-26,34,0);g.quadraticCurveTo(0,26,-34,0);g.fill();g.strokeStyle='#d9480f';g.lineWidth=3;g.beginPath();g.moveTo(-34,0);g.lineTo(28,0);g.stroke();g.restore()}g.restore();tepiReels()}
VIDS.fluida11={need3d:true,cermin:true,gbr:['kebun','kabur','sungai','siram'].map(x=>'fluida/'+x),title:'Kok Bisa Selang Dipencet, Airnya Menyembur Jauh?',sub:'Fisika · Kelas 11',uli:'eksperimen',music:'sains',theme:'vector',cap:'chunk',audio:'vid/fluida11/',unit:{c:'k11',s:'fisika',t:'Fluida'},scenes:[
 {label:'Menyiram tanaman',beats:[
  {say:'Kamu sedang menyiram tanaman. Airnya [tidak sampai] ke pot di ujung.',uli:'eksperimen',min:4.6,fx:[['drip','@2'],['pop','@8'],['hmm','@10']]},
  {say:'Ujung selang kamu [pencet]. Airnya langsung menyembur [jauh]!',uli:'eksperimen',min:4.6,fx:[['pop',.1],['whoosh','@4'],['tada','@7']]},
  {say:'Padahal, kerannya [tidak diputar]. Kok bisa? Coba tebak!',uli:'hmm',min:6,fx:[['pop','@1'],['hmm','@4']]}],
  draw(k,t){kebunF(t);const nyala=k(0,.1,.7),pc=easeIO(k(1,'@3',.5)),jauh=easeIO(k(1,'@3+0.15',.75));selangTanah();semburF(t,lerp(720,985,jauh),lerp(1236,1128,jauh),lerp(18,12,pc),nyala);orangF();
   const u=k(0,'@8',.4)*(1-k(1,'@4',.3));if(u>0){lblS('tidak sampai',860,700,'#e03131',u,56);arrow(930,760,985,985,u,'#e03131',10,-.15)}lblS('SAMPAI!',830,700,'#2b8a3e',k(1,'@7',.4)*(1-k(2,0,.3)),76);
   /* kaca pembesar: ujung selang */const z=k(1,.05,.5)*(1-k(2,'@0+0.2',.3));if(z>0){const Z=pipaF(),X=330,Y=470,R=225;Z.Q.atur({s:pc,q:t*1.0,pisah:0,buka:0,ujung:1.35,sorot:0});kamF(Z,{hx:3.1,y:960,x:.55,el:9,az:0});const im=V3D.renderP(Z);const e=pop(z);line(SEM.x,SEM.y-14,X+40,Y+R*e-6,z,'#fff',10);g.save();g.beginPath();g.arc(X,Y,R*e,0,TAU);g.clip();g.fillStyle=LGa(0,Y-R,0,Y+R,[[0,'#c5e8ff'],[1,'#e6fcf0']]);g.fillRect(X-R,Y-R,2*R,2*R);const s=.70*e;g.drawImage(im,X-540*s,Y-960*s,1080*s,1920*s);g.restore();g.beginPath();g.arc(X,Y,R*e,0,TAU);stroke('#fff',14);g.stroke();const q=k(1,'@2',.4);if(q>0){const w=pc*26;arrow(X+62,Y-196,X+62,Y-88+w,q,FV,16);arrow(X+62,Y+196,X+62,Y+88-w,q,FV,16)}lblS('dipencet',X-72,Y+R+4,FV,k(1,'@3',.4),50)}
   const r=k(2,'@1',.4);if(r>0){lblS('keran tidak diputar',330,790,'#1c7ed6',r,50);arrow(150,830,125,985,r,'#1c7ed6',10,.15)}const h=k(2,'@4',.5);if(h>0)popAt(h,560,470,()=>{fcirc(0,8,150,'rgba(20,30,60,.16)',null);fcirc(0,0,150,'#fff',FQ,12);txt('?',0,78,230,FQ,1,'center',900)})}},
 {label:'Di dalam selang',beats:[
  {say:'Ayo, kita lihat ke [dalam] selangnya.',uli:'teropong',min:3.2,fx:[['whoosh','@2',.8],['cool','@4']]},
  {say:'Airnya kita bagi menjadi potongan yang [sama banyak].',uli:'ide',min:3.6,fx:[['pop','@2'],['pop','@4'],['ding','@6']]},
  {say:'Setiap detik, [satu potong] masuk dari kiri.',uli:'hitung',min:3.6,fx:[['tick','@1'],['slide','@4'],['tick','@1+1'],['tick','@1+2']]},
  {say:'Air sulit dimampatkan. Jadi, satu potong juga harus [keluar] di kanan.',uli:'ide',min:5,fx:[['pop','@1'],['slide','@8'],['ding','@8']]}],
  draw(k,t){latarBlur();const S=pipaF();S.Q.atur({s:0,q:t,pisah:k(1,'@1',.9),buka:easeIO(k(0,'@3',.9))});kamF(S,{hx:lerp(4.6,3.4,easeIO(k(0,'@1',1.3))),y:740,az:lerp(-16,0,easeIO(k(0,'@1',1.4)))});d3p(S);
   lblS('volumenya sama',540,330,FA,k(1,'@6',.4)*(1-k(2,0,.3)),66);const v=k(1,'@6',.4)*(1-k(2,0,.3));if(v>0)[-1,0,1].forEach(i=>{const n=Math.floor(-S.Q.st.q+9.6)+i*2,[a,b]=S.Q.letak(n),[x,y]=pjp(S,[(a+b)/2,1.13,0]);arrow(540+i*70,400,x,y-8,v,FA,9)});
   jamF(540,390,t,k(2,'@0',.4));const m=k(2,'@2',.4),o=k(3,'@4',.4),d=20*Math.sin(t*TAU);if(m>0){panahP(96+d,985,lerp(96,296,ease(m))+d,FV,22);lblS('1 potong|masuk',196,1100,FV,m,52)}if(o>0){panahP(784+d,985,lerp(784,984,ease(o))+d,'#2b8a3e',22);lblS('1 potong|keluar',884,1100,'#2b8a3e',o,52)}
   lblS('air sulit dimampatkan',540,1000,FA,k(3,'@1',.4)*(1-k(3,'@3',.3)),60)}},
 {label:'Ujungnya sempit',beats:[
  {say:'Sekarang, ujungnya kita [sempitkan].',uli:'eksperimen',min:3.2,fx:[['pop','@1'],['slide','@3-.2']]},
  {say:'Potongan air yang [sama] harus lewat jalan yang [sempit].',uli:'baca',min:3.4,fx:[['pop','@3'],['pop','@8']]},
  {say:'Supaya muat, bentuknya jadi lebih [panjang].',uli:'ide',min:3.2,fx:[['slide','@2',.8],['ding','@5']]},
  {say:'Dalam satu detik, ia harus menempuh [jarak] yang lebih [jauh].',uli:'hitung',min:4.1,fx:[['tick','@2'],['slide','@5'],['ding','@9']]},
  {say:'Itu artinya, airnya mengalir [lebih cepat]!',uli:'sorak',min:3.6,fx:[['whoosh','@3'],['tada','@5']]}],
  draw(k,t){latarBlur();const S=pipaF(),s=easeIO(k(0,'@3-0.2',1));const be=k(2,.2,4.1)*4.1;/* beku sejenak saat membandingkan bentuk */S.Q.atur({s,q:videoS().sct-be+PHF});kamF(S,{y:740});d3p(S);const w=k(0,'@1',.4)*(1-k(1,0,.3));if(w>0){[1.5,2.5].forEach(x=>{const r=S.Q.jari(x)+.16,[X,Y]=pjp(S,[x,r,0]),[,Y2]=pjp(S,[x,-r,0]);arrow(X,Y-150,X,Y-8,w,FV,16);arrow(X,Y2+150,X,Y2+8,w,FV,16)})}
   /* potongan jingga: isi sama */const cr=(x0,x1)=>{for(let n=-60;n<20;n++){if(((n%4)+4)%4!==0)continue;const[a,b]=S.Q.letak(n);if((a+b)/2>x0&&(a+b)/2<x1)return[a,b]}return null};
   const p1=k(1,'@3',.4)*(1-k(2,0,.3));if(p1>0){lblS('isi potongan jingga|selalu sama',540,370,FV,p1,58)}
   const p2=k(2,'@2',.5)*(1-k(3,0,.3));if(p2>0){const br=(z,y,lab,q)=>{if(!z||q<=0)return;const x0=Math.max(-3.3,z[0]),x1=Math.min(3.3,z[1]),[a]=pjp(S,[x0,0,0]),[b]=pjp(S,[x1,0,0]);line(a,y,b,y,1,FV,12);line(a,y-22,a,y+22,1,FV,12);line(b,y-22,b,y+22,1,FV,12);lblS(lab,clamp((a+b)/2/1080,.17,.83)*1080,y+74,FV,q,52)};br(cr(-3.3,-.1),985,'pendek',p2);br(cr(.9,3.6),985,'panjang',k(2,'@5',.4)*(1-k(3,0,.3)))}
   const p3=k(3,'@1',.4);if(p3>0){jamF(300,380,t,p3);const f=(t%1+1)%1,e=clamp(f*1.0);[[-2.6,.55,FA,'dekat'],[1.05,2.2,FV,'jauh']].forEach(([x,L,c,l],i)=>{const[a]=pjp(S,[x,0,0]),[b]=pjp(S,[x+L,0,0]),y=985;g.save();g.globalAlpha=.30;line(a,y,b,y,1,c,16);g.restore();fcirc(a,y,15,c,'#fff',5);arrow(a,y,lerp(a,b,e)+2,y,1,c,18);lblS(l,(a+b)/2,y+84,c,k(3,i?'@9':'@5',.4),58)})}
   if(k(4,0,.1)>0)lblS('LEBIH CEPAT!',780,520,FV,k(4,'@4',.4),66)}},
 {label:'Asas kontinuitas',beats:[
  {say:'Banyaknya air yang lewat setiap detik disebut [debit].',uli:'baca',min:3.3,fx:[['tick','@4'],['ding','@7']]},
  {say:'Debit sama dengan [luas penampang] dikali [kecepatan].',uli:'tulis',min:3.5,fx:[['pop','@0'],['pop','@1'],['pop','@3'],['pop','@5'],['pop','@6']]},
  {say:'Di bagian lebar dan sempit, [debitnya sama].',uli:'ide',min:3.2,fx:[['pop','@2'],['pop','@4'],['ding','@6']]},
  {say:'Jadi, luas kali kecepatan di sini, [sama dengan] luas kali kecepatan di sana.',uli:'tulis',min:5.1,fx:[['pop','@1'],['pop','@3'],['ding','@6'],['pop','@8'],['pop','@10']]},
  {say:'Inilah yang disebut asas [kontinuitas].',uli:'sorak',min:3.5,fx:[['tada','@4']]}],
  draw(k,t){latarBlur();const S=pipaF();S.Q.atur({s:1,q:t});kamF(S,{y:745});d3p(S);const a=k(0,'@3',.4),b1=k(1,0,.3),b2=k(2,0,.3),b3=k(3,0,.3);
   if(a>0&&b1<1){cakramF(S,-1.5,FQ,a*(1-b1));jamF(200,330,t,a*(1-b1),62)}lblS('DEBIT|banyak air tiap detik',640,340,FQ,k(0,'@7',.4)*(1-b1),62);
   const A=k(1,'@3',.4),v=k(1,'@6',.4);if(b1>0&&b2<1){cakramF(S,-1.5,FA,A);panahV(S,-1.35,1.05,FV,v);rumusF([['Q',FQ,k(1,'@0',.4),'debit'],['=','',k(1,'@1',.4)],['A',FA,A,'luas'],['×','',k(1,'@5',.4)],['v',FV,v,'kecepatan']].map(q=>[q[0],q[1],q[2]*(1-b2),q[3]]),1075,116,34)}
   const D1=k(2,'@2',.4),D2=k(2,'@4',.4);if(b2>0&&b3<1){besarF(S,-1.6,'Q',FQ,D1*(1-b3),true,84);besarF(S,2.2,'Q',FQ,D2*(1-b3),true,84);lblS('debitnya sama',540,1050,FQ,k(2,'@5',.4)*(1-b3),72)}
   if(b3>0){const p=[k(3,'@1',.35),k(3,'@2',.3),k(3,'@3',.35),k(3,'@6',.35),k(3,'@8',.35),k(3,'@9',.3),k(3,'@10',.35)],l=k(4,0,.1)>0?0:1;cakramF(S,-1.7,FA,p[0]);panahV(S,-1.55,.62,FV,p[2]);cakramF(S,1.35,FA,p[4]);panahV(S,1.45,1.6,FV,p[6]);besarF(S,-1.7,'A₁',FA,p[0],true,58);besarF(S,-1.2,'v₁',FV,p[2],false,58);besarF(S,1.35,'A₂',FA,p[4],true,58);besarF(S,2.35,'v₂',FV,p[6],false,58);
    rumusF([['A₁',FA,p[0]],['×','',p[1]],['v₁',FV,p[2]],['=','',p[3]],['A₂',FA,p[4]],['×','',p[5]],['v₂',FV,p[6]]],1180,92,14);stampV(540,285,'ASAS KONTINUITAS',FQ,k(4,'@3',.4),84,0)}}},
 {label:'Hitung bersama',beats:[
  {say:'Ayo, hitung bersama! Luas selangnya [empat] sentimeter persegi.',uli:'hitung',min:4.8,fx:[['pop','@3'],['ding','@5']]},
  {say:'Kecepatan airnya [satu] meter per detik.',uli:'hitung',min:3,fx:[['pop','@2']]},
  {say:'Setelah dipencet, luasnya tinggal [satu] sentimeter persegi.',uli:'eksperimen',min:3.8,fx:[['slide','@1'],['pop','@4']]},
  {say:'Luasnya jadi [seperempat]. Berapa [kecepatannya] sekarang?',uli:'hmm',min:6.2,fx:[['pop','@2'],['hmm','@3']]},
  {say:'Kecepatannya jadi [empat kali] lipat. [Empat] meter per detik!',uli:'sorak',min:4.2,fx:[['whoosh','@2'],['tada','@5']]}],
  draw(k,t){latarBlur();const S=pipaF(),s=easeIO(k(2,'@1',.8));S.Q.atur({s,q:t});kamF(S,{y:745});d3p(S);const a=k(0,'@3',.4),v=k(1,'@0',.4),a2=k(2,'@3',.4),q=k(3,'@3',.4),h=k(4,'@5',.4);cakramF(S,-1.8,FA,a);besarF(S,-1.8,'4 cm²',FA,k(0,'@5',.4),true,66);panahV(S,-1.6,.55,FV,v);besarF(S,-1.6,'1 m/s',FV,k(1,'@2',.4),false,66);
   if(a2>0){cakramF(S,1.35,FA,a2);besarF(S,1.7,'1 cm²',FA,k(2,'@4',.4),true,66)}if(q>0){if(h>0)panahV(S,1.4,1.75,FV,h);besarF(S,1.9,h>0?'4 m/s':'? m/s',FV,h>0?h:q,false,h>0?78:66)}
   const r=k(3,'@2',.4);lblS('luas jadi ¼ kali',540,300,FA,r*(1-k(4,0,.3)),66);lblS('kecepatan jadi 4 kali',540,300,FV,k(4,'@2',.4),66);if(k(3,'@0',.1)>0)rumusF([['4',FA,k(3,'@0',.4)],['×','',k(3,'@0+0.1',.4)],['1',FV,k(3,'@0+0.2',.4)],['=','',k(3,'@2',.4)],['1',FA,k(3,'@2+0.1',.4)],['×','',k(3,'@2+0.2',.4)],[h>0?'4':'?',FV,h>0?1:q,null,h]],1185,94,16)}},
 {label:'Di sungai',beats:[
  {say:'Sungai juga begitu. Di bagian yang [menyempit], arusnya lebih [deras].',uli:'teropong',min:4.7,fx:[['bubble','@0'],['pop','@6'],['whoosh','@8']]},
  {say:'Jadi, ingat! Makin [sempit], makin [cepat].',uli:'baca',min:3.5,fx:[['pop','@3'],['ding','@5']]}],
  draw(k,t){sungaiF(t);const m=1-k(1,0,.3),a=k(0,'@2',.4)*m,b=k(0,'@6',.4)*m;lblS('lebar: arusnya pelan',540,1190,FA,a,54);if(b>0){arrow(250,872,392,872,b,FA,14);arrow(840,872,690,872,b,FA,14);lblS('sempit',870,790,FA,b,56)}lblS('DERAS!',540,640,FV,k(0,'@8',.4)*m,80);
   const c=k(1,'@2',.45),d=k(1,'@4',.45);popAt(c,540,520,()=>{frect(-400,-112,800,240,44,'rgba(20,30,60,.2)',null);frect(-400,-122,800,240,44,'#fff',FA,9);txt('makin sempit',0,32,100,FA,1,'center',900)});if(d>0)arrow(540,665,540,765,d,'#fff',22);popAt(d,540,900,()=>{frect(-400,-112,800,240,44,'rgba(20,30,60,.2)',null);frect(-400,-122,800,240,44,'#fff',FV,9);txt('makin cepat',0,32,100,FV,1,'center',900)})}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Luas pipa menjadi [setengahnya].',uli:'sorak',min:2.9,fx:[['tada',0],['pop','@4']]},
  {say:'Kecepatan airnya jadi [berapa kali] lipat? Jawab di soal berikutnya!',uli:'hmm',min:4.1,fx:[['hmm','@3']]}],
  draw(k,t){latarBlur();const S=pipaF();S.Q.atur({s:easeIO(k(0,'@2',.9)),an:.5,q:t});kamF(S,{y:790});d3p(S);stampV(540,310,'TANTANGAN',FQ,k(0,0,.4),104,0);cakramF(S,-1.8,FA,k(0,'@1',.4));besarF(S,-1.8,'A',FA,k(0,'@1',.4),true,72);cakramF(S,1.7,FA,k(0,'@4',.4));besarF(S,1.7,'½ A',FA,k(0,'@4',.4),true,72);const v=k(1,'@1',.4),q=k(1,'@3',.4);panahV(S,-1.6,.55,FV,v);besarF(S,-1.6,'v',FV,v,false,72);panahV(S,1.85,1.1,FV,q);besarF(S,2.1,'? × v',FV,q,false,84)}}]};
/* ===== skala6: skala peta (kelas 6) — Kota Bima asli dari OpenStreetMap (ODbL), kota 3D three.js, meja & kertas Blender. 1 cm di kertas = 150 px. ===== */
const SKT={masjid:[1989,2012],kantor:[4900,2455],pasar:[1993,3241],museum:[3986,3141],pelabuhan:[1002,3942]},SKR=[[1989,2012],[2073,1989],[2090,2060],[2096,2056],[2111,2049],[2133,2066],[2171,2109],[2205,2162],[2248,2270],[2260,2310],[2268,2378],[2269,2406],[2270,2438],[2274,2468],[2290,2531],[2298,2556],[2312,2571],[2332,2584],[2345,2599],[2358,2622],[2360,2636],[2360,2650],[2346,2683],[2340,2694],[2404,2727],[2382,2774],[2398,2784],[2366,2930],[2426,2931],[2430,2954],[2445,2981],[2452,2991],[2461,3012],[2462,3014],[2454,3018],[2454,3023],[2464,3019],[2473,3042],[2498,3120],[2532,3112],[2566,3104],[2570,3109],[2578,3136],[2638,3130],[2648,3178],[2854,3115],[2933,3095],[3058,3056],[3152,3024],[3207,3000],[3302,2964],[3332,2950],[3384,2921],[3467,2870],[3534,2821],[3700,2681],[3714,2672],[3726,2668],[3752,2666],[3784,2673],[3878,2701],[3976,2711],[4016,2691],[4062,2646],[4104,2614],[4126,2604],[4148,2602],[4165,2603],[4182,2602],[4301,2562],[4447,2518],[4454,2516],[4754,2407],[4763,2407],[4834,2384],[4869,2486],[4900,2455]];
const pmS=(x,y)=>[94+x*.15,1060-y*.15],SKB='#1c7ed6',SKO='#e8590c',SKH='#2b8a3e',SKU='#7048e8';
const kotaF=()=>V3D.get('bima6',S=>{S.cam.near=1;S.cam.far=700;const K=V3D.kotaBima();S.scene.add(K.G);const d=new V3D.THREE.DirectionalLight(0xfff0d0,1.0);d.position.set(-40,30,30);S.scene.add(d);return{K}});
function langitS(te=1){g.fillStyle=LGa(0,0,0,1920,[[0,'#63b3f5'],[.45,'#c9e9ff'],[1,'#eef9ff']]);g.fillRect(-540,-960,2160,3840);if(te)tepiReels()}
function mejaS(p=1){const G=GBV['peta/meja'];if(!G||!G.ok)return;g.save();g.globalAlpha*=p;g.drawImage(G.im,-30,-54,1140,2027);g.restore();if(p>=1){tepiReels();tepiLebar('peta/mejaL')}}
/* kertas berisi peta. p: kemunculan cetakan */
function cetakS(p=1){if(p<=0)return;const G=GBV['peta/cetak'];g.save();g.globalAlpha*=clamp(p);txt('PETA KOTA BIMA',94,292,66,'#1f2a44',1,'left',900);if(G&&G.ok){g.save();g.globalCompositeOperation='multiply';g.drawImage(G.im,94,330,892,730);g.restore()}g.strokeStyle='#1f2a44';g.lineWidth=6;g.strokeRect(94,330,892,730);
 /* mata angin */g.save();g.translate(938,262);g.fillStyle='#e03131';g.beginPath();g.moveTo(0,-46);g.lineTo(15,8);g.lineTo(0,0);g.lineTo(-15,8);g.closePath();g.fill();txt('U',0,48,40,'#1f2a44',1,'center',900);g.restore();
 /* skala garis */[0,1].forEach(i=>{g.fillStyle=i?'#fff':'#1f2a44';g.fillRect(110+i*150,1096,150,18);g.strokeStyle='#1f2a44';g.lineWidth=4;g.strokeRect(110+i*150,1096,150,18)});['0','1','2 km'].forEach((s,i)=>txt(s,110+i*150+(i===2?14:0),1156,36,'#1f2a44',1,'center',800));txt('Skala 1 : 100.000',986,1130,56,'#1f2a44',1,'right',900);txt('© OpenStreetMap contributors',986,1174,26,'#5b6575',1,'right',700);g.restore()}
/* pin peta dengan nama */
function pinS(T,s,col,p,dx=0,dy=-120){if(p<=0)return;const[x,y]=pmS(...T);if(s)lblS(s,x+dx,y+dy,col,p,44);const q=pop(p);g.save();g.translate(x,y);g.scale(q,q);g.fillStyle='rgba(20,30,60,.28)';g.beginPath();g.ellipse(4,3,20,8,0,0,TAU);g.fill();g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-8,-22,-28,-34,-28,-56);g.arc(0,-56,28,Math.PI,0);g.bezierCurveTo(28,-34,8,-22,0,0);g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.stroke();fcirc(0,-56,11,'#fff',null);g.restore()}
/* penggaris bening: angka nol tepat di A, tepi atasnya berimpit dengan garis A-B */
function garisanS(A,B,n,p){if(p<=0)return;const[a,b]=pmS(...A),[c,d]=pmS(...B),an=Math.atan2(d-b,c-a),e=easeIO(clamp(p)),L=(n+.6)*150;g.save();g.globalAlpha*=clamp(p*3);g.translate(a+(1-e)*120,b+(1-e)*430);g.rotate(an*e);g.fillStyle='rgba(20,30,60,.22)';rr(g,-44,10,L+60,124,14);g.fill();rr(g,-50,0,L+60,122,14);const gr=g.createLinearGradient(0,0,0,122);gr.addColorStop(0,'rgba(255,241,170,.94)');gr.addColorStop(.5,'rgba(255,224,102,.90)');gr.addColorStop(1,'rgba(250,200,60,.94)');g.fillStyle=gr;g.fill();g.strokeStyle='rgba(120,80,0,.55)';g.lineWidth=3;g.stroke();g.strokeStyle='#3b2f00';for(let i=0;i<=n*10+3;i++){const x=i*15,h=i%10===0?44:i%5===0?32:20;g.lineWidth=i%10===0?5:2.5;g.beginPath();g.moveTo(x,1);g.lineTo(x,h);g.stroke();if(i%10===0)txt(String(i/10),x,86,44,'#3b2f00',1,'center',900)}txt('cm',L-30,112,28,'#3b2f00',1,'right',800);g.restore()}
/* garis lurus A-B + tanda tiap sentimeter */
function ruasS(A,B,p,tag,n=3){if(p<=0)return;const[a,b]=pmS(...A),[c,d]=pmS(...B);line(a,b,c,d,clamp(p),'#fff',16);line(a,b,c,d,clamp(p),SKO,9);const L=Math.hypot(c-a,d-b),ux=(c-a)/L,uy=(d-b)/L;for(let i=0;i<n;i++){const q=tag(i);if(q<=0)continue;const s=i*150,e=Math.min(L,s+150),m=(s+e)/2,X=a+ux*m,Y=b+uy*m;arcS(a+ux*s,b+uy*s,a+ux*e,b+uy*e,q);lblS('1 km',X+uy*70,Y-86,SKO,q,42)}}
function arcS(x,y,X,Y,p){g.save();for(const[c,w]of[['#fff',15],[SKO,8]]){stroke(c,w);g.beginPath();for(let i=0;i<=20*clamp(p);i++){const u=i/20,h=Math.sin(u*Math.PI)*44;i?g.lineTo(lerp(x,X,u),lerp(y,Y,u)-h):g.moveTo(x,y)}g.stroke()}g.restore()}
function panelS(y,h,p,col=SKU){popAt(p,540,y,()=>{frect(-452,-h/2+12,904,h,46,'rgba(20,30,60,.26)',null);frect(-452,-h/2,904,h,46,'rgba(255,255,255,.97)',col,9)})}
/* kamera kota: [az, el, d, x, z] */
function kamS(S,a,b,u){const e=easeIO(clamp(u)),L=i=>lerp(a[i],b[i],e),d=Math.exp(lerp(Math.log(a[2]),Math.log(b[2]),e));V3D.orbit(S,L(0),L(1),d,[L(3),0,L(4)])}
const KSA=[-82,20,30,-17,-13],KSB=[-74,22,34,-9.5,2.5],KSC=[-52,28,84,-4,0],KSD=[-8,42,238,0,15],KSE=[0,89.8,170,0,12.6],KSF=[0,89.9,238.8,0,17.67];
function lblK(S,T,s,dx,dy,col,p,sz=50){lblT(S,[T[0]/100-29.73,1.2,24.33-T[1]/100],s,dx,dy,col,p,sz)}
VIDS.skala6={need3d:true,cermin:true,aset:['bima'],gbr:['peta/meja','peta/cetak'],title:'Kok Bisa Satu Kota Muat di Selembar Kertas?',sub:'Matematika · Kelas 6',uli:'teropong',music:'ceria',theme:'vector',cap:'chunk',audio:'vid/skala6/',unit:{c:'k6',s:'mtk',t:'Perbesaran dan perkecilan gambar'},scenes:[
 {label:'Kota Bima',beats:[
  {say:'Ini [Kota Bima]. Ada pelabuhan, masjid, dan ribuan rumah.',uli:'teropong',min:5.4,fx:[['whoosh',.1,1],['pop','@4'],['pop','@5'],['pop','@7']]},
  {say:'Lebarnya sekitar [enam kilometer].',uli:'hitung',min:3.6,fx:[['whoosh',.1,1],['ding','@3']]},
  {say:'Tapi, kota ini bisa muat di [selembar kertas]. Kok bisa?',uli:'hmm',min:6,fx:[['pop','@6'],['hmm','@8']]}],
  draw(k,t){langitS();const S=kotaF();S.K.set({tinggi:1});const a=k(0,'@4+0.45',1.2),b=k(0,'@6-0.1',1.7),c=k(1,0,2.2);if(c>0)kamS(S,KSC,KSD,c);else if(b>0)kamS(S,KSB,KSC,b);else kamS(S,KSA,KSB,a);d3p(S);
   const h=1-k(1,0,.3);lblS('KOTA BIMA|Nusa Tenggara Barat',540,330,'#1f2a44',k(0,'@1',.4)*h,62);lblK(S,SKT.pelabuhan,'pelabuhan',60,-190,SKB,k(0,'@4-0.5',.35)*(1-k(0,'@5+0.1',.3)));lblK(S,SKT.masjid,'Masjid Terapung',30,-250,SKH,k(0,'@5',.35)*h);lblS('28 ribu bangunan',540,1215,SKO,k(0,'@7',.4)*h,62);
   const w=k(1,'@1',.9);if(w>0){const[x0,y0]=pjp(S,[-29.7,-.6,25]),[x1,y1]=pjp(S,[29.7,-.6,25]),y=Math.max(y0,y1)+44,m=(x0+x1)/2,q=ease(clamp(w));line(lerp(m,x0,q),y,lerp(m,x1,q),y,1,SKO,12);[x0,x1].forEach(x=>line(x,y-30,x,y+30,clamp(w*2-1),SKO,12));lblS('± 6 km',m,y+78,SKO,k(1,'@2',.4),72)}
   const r=k(2,'@6',.45);if(r>0){popAt(r,320,400,()=>{g.rotate(-.10);frect(-150,-185,300,370,16,'rgba(20,30,60,.22)',null);frect(-156,-195,300,370,16,'#fffdf5','#ced4da',5);txt('?',-6,62,210,SKU,1,'center',900)});}const q=k(2,'@8',.4);if(q>0)lblS('Kok bisa?',740,420,SKU,q,84)}},
 {label:'Diperkecil',beats:[
  {say:'Ayo, kita lihat dari [atas].',uli:'teropong',min:3,fx:[['whoosh','@2',1.2]]},
  {say:'Semua jarak di kota kita perkecil [sama banyak].',uli:'ide',min:4.2,fx:[['slide','@5',1.2],['ding','@7']]},
  {say:'[Satu kilometer] di kota, jadi [satu sentimeter] di kertas.',uli:'hitung',min:5,fx:[['pop','@1'],['pop','@6']]},
  {say:'Nah, sekarang kotanya [muat] di kertas!',uli:'sorak',min:4,fx:[['slide','@1',1],['tada','@3']]}],
  draw(k,t){const S=kotaF(),a=k(0,'@1',1.5),b=k(1,'@4',1.5),m=k(1,'@3',.9),f=easeIO(k(3,'@1',1.0));if(m<1)langitS(0);tepiReels();mejaS(m);if(m<1)tepiLebar('peta/mejaL',m);S.K.set({tinggi:1-f});if(b>0)kamS(S,KSE,KSF,b);else kamS(S,KSD,KSE,a);cetakS(k(3,'@1',.8));if(f<1){g.save();g.globalAlpha=1-clamp(f*1.6-.6);if(m>0)softShadow(560,1075,430,40,.35*m*(1-f));d3p(S);g.restore()}
   const pp=k(1,'@4',.4)*(1-k(2,0,.3));if(pp>0){const u=(t*.8)%1,o=46*(1-u);[[110-o,345-o,1,1],[970+o,345-o,-1,1],[110-o,1045+o,1,-1],[970+o,1045+o,-1,-1]].forEach(([x,y,sx,sy])=>arrow(x-sx*46,y-sy*46,x+sx*24,y+sy*24,pp,SKO,13));lblS('semua jarak diperkecil sama banyak',540,1185,SKO,k(1,'@6',.4)*(1-k(2,0,.3)),48)}
   const r=k(2,'@1',.5)*(1-k(3,0,.3));if(r>0){const y=1118;line(390,y,540,y,r,SKB,14);[390,540].forEach(x=>line(x,y-26,x,y+26,r,SKB,10));lblS('1 km di kota',250,1204,SKB,r,54);const z=k(2,'@6',.4)*(1-k(3,0,.3));arrow(476,1204,576,1204,z,'#1f2a44',12);lblS('1 cm di kertas',800,1204,SKO,z,54)}
   lblS('MUAT!',540,690,SKH,k(3,'@3',.4),120)}},
 {label:'Skala',beats:[
  {say:'Di sudut peta ada tulisan: [satu banding seratus ribu].',uli:'baca',min:5,fx:[['pop','@1'],['ding','@5']]},
  {say:'Ini disebut [skala].',uli:'baca',min:2.4,fx:[['tada','@2']]},
  {say:'Artinya, [satu sentimeter] di peta sama dengan [seratus ribu sentimeter] di kota.',uli:'ide',min:6.6,fx:[['pop','@1'],['pop','@5'],['ding','@7']]},
  {say:'Seratus ribu sentimeter itu [berapa kilometer]? Coba tebak!',uli:'hmm',min:7,fx:[['hmm','@4']]},
  {say:'Seratus sentimeter sama dengan [satu meter].',uli:'hitung',min:3.8,fx:[['pop','@0'],['ding','@4']]},
  {say:'Jadi, seratus ribu sentimeter sama dengan [seribu meter]. Itu [satu kilometer]!',uli:'sorak',min:7,fx:[['pop','@1'],['ding','@6'],['tada','@9']]}],
  draw(k,t){mejaS();cetakS();const c=k(0,'@1',.5)*(1-k(2,0,.4));if(c>0){g.save();g.globalAlpha=c;stroke(SKO,10);rr(g,540,1078,462,74,22);g.stroke();g.restore();arrow(760,930,770,1064,c,SKO,14)}lblS('1 : 100.000',540,760,SKO,k(0,'@5',.45)*(1-k(2,0,.3)),124);stampV(540,560,'SKALA',SKU,k(1,'@2',.4)*(1-k(2,0,.3)),140,-.05);
   const p=k(2,.1,.4),z=k(3,0,.3);if(p>0&&z<1){panelS(690,560,p*(1-z));if(z<=0){lblS('1 cm di peta',540,520,SKB,k(2,'@1',.4),86);txt('=',540,700,130,'#1f2a44',k(2,'@5',.3)>0?1:0,'center',900);lblS('100.000 cm di kota',540,850,SKO,k(2,'@7',.4),86)}}
   if(z>0){panelS(690,640,z);const h=k(5,0,.3),e=k(5,'@6',.4),l=k(5,'@9',.4);lblS('100.000 cm',540,480,SKO,k(3,.2,.4),92);const s=k(4,'@0',.4)*(1-h);if(h<=0&&s<=0){txt('=',540,650,120,'#1f2a44',1,'center',900);lblS('? km',540,810,SKU,k(3,'@4',.4),130)}
    if(s>0){lblS('100 cm',330,740,SKB,s,86);txt('=',540,770,96,'#1f2a44',k(4,'@2',.3)>0?1:0,'center',900);lblS('1 m',730,740,SKH,k(4,'@4',.4)*(1-h),86)}
    if(h>0){if(k(5,'@1',.4)>0&&e<=0){const q=k(5,'@1',.5);g.save();g.globalAlpha=q;line(596,520,748,430,q,'#e03131',12);g.restore();lblS('100 cm = 1 m',540,650,SKB,q,52)}txt('=',540,590,90,'#1f2a44',e>0?1:0,'center',900);lblS('1.000 m',540,655,SKH,e*(l>0?1:1),92);txt('=',540,770,90,'#1f2a44',l>0?1:0,'center',900);lblS('1 km',540,870,SKU,l,120)}}}},
 {label:'Ayo ukur',beats:[
  {say:'Ayo, kita ukur! Dari [Masjid Terapung] ke [Kantor Wali Kota].',uli:'hitung',min:4.8,fx:[['pop','@4'],['pop','@7']]},
  {say:'Letakkan penggaris di peta. Jaraknya [tiga sentimeter].',uli:'eksperimen',min:4.6,fx:[['slide','@0',1],['ding','@5']]},
  {say:'Satu sentimeter mewakili [satu kilometer].',uli:'ide',min:3.9,fx:[['pop','@3'],['pop','@3+0.35'],['pop','@3+0.7']]},
  {say:'Jadi, jarak sebenarnya [tiga kilometer]!',uli:'sorak',min:3.6,fx:[['tada','@3']]},
  {say:'Ingat, ini jarak [lurus]. Kalau lewat jalan, bisa [lebih jauh].',uli:'teropong',min:5.6,fx:[['slide','@3'],['whoosh','@5',1.6],['ding','@8']]}],
  draw(k,t){mejaS();cetakS();const A=SKT.masjid,B=SKT.kantor,g4=1-k(4,0,.4);garisanS(A,B,3,k(1,0,1.1)*g4);ruasS(A,B,k(1,'@4',.6),i=>k(2,'@3+'+(i*.35),.35)*g4);
   const r=k(4,'@5',1.7);if(r>0){const P=SKR.map(q=>pmS(...q));poly(P,r,'#fff',20);poly(P,r,SKU,11)}pinS(A,'Masjid Terapung',SKH,k(0,'@4',.4),20,150*g4+(1-g4)*110);pinS(B,'Kantor Wali Kota',SKB,k(0,'@7',.4),10,-215);
   lblS('3 cm',290,440,'#1f2a44',k(1,'@5',.4)*(1-k(3,0,.3)),92);lblS('± 3 km',k(4,0,.1)>0?480:300,440,SKO,k(3,'@3',.4),(k(4,0,.1)>0?56:100));lblS('garis lurus',240,440,SKO,k(4,'@2',.4),50);lblS('lewat jalan: ± 4,2 km',560,990,SKU,k(4,'@8',.4),60)}},
 {label:'Giliranmu',beats:[
  {say:'Sekarang giliranmu! Dari Pasar Kota Bima ke Museum Samparaja, [dua sentimeter].',uli:'lambai',min:6.8,fx:[['pop','@3'],['pop','@7'],['slide','@8',.8],['ding','@9']]},
  {say:'Berapa jarak [sebenarnya]?',uli:'hmm',min:5.6,fx:[['hmm','@0']]},
  {say:'Dua dikali satu kilometer. Jadi, [dua kilometer]. Hebat!',uli:'sorak',min:6,fx:[['pop','@0'],['pop','@2'],['tada','@5']]}],
  draw(k,t){mejaS();cetakS();const A=SKT.pasar,B=SKT.museum;garisanS(A,B,2,k(0,'@7+0.4',.9));ruasS(A,B,k(0,'@9',.4),i=>k(2,'@2+'+(i*.35),.35),2);pinS(A,'Pasar Kota Bima',SKH,k(0,'@3',.4),-95,-205);pinS(B,'Museum Samparaja',SKB,k(0,'@7',.4),62,-205);lblS('2 cm',540,830,'#1f2a44',k(0,'@9',.4)*(1-k(1,0,.3)),92);lblS('2 cm  →  ? km',540,860,SKU,k(1,0,.4)*(1-k(2,0,.3)),92);
   if(k(2,0,.1)>0)rumusF([['2','#1f2a44',k(2,'@0',.35)],['×','',k(2,'@1',.3)],['1 km',SKO,k(2,'@2',.35)],['=','',k(2,'@4',.3)],['2 km',SKH,k(2,'@5',.4),null,k(2,'@5',.4)]],880,104,16)}},
 {label:'Ingat ya',beats:[
  {say:'Ingat, ya! [Jarak sebenarnya] sama dengan [jarak di peta] dikali [skala].',uli:'baca',min:8,fx:[['pop','@2'],['pop','@6'],['pop','@10'],['ding','@10+1.2']]}],
  draw(k,t){mejaS();cetakS();panelS(690,740,k(0,.1,.4));lblS('jarak sebenarnya',540,420,SKO,k(0,'@2',.4),80);txt('=',540,545,96,'#1f2a44',k(0,'@4',.2)>0?1:0,'center',900);lblS('jarak di peta',330,640,SKB,k(0,'@6',.4),62);txt('×',578,662,90,'#1f2a44',k(0,'@9',.2)>0?1:0,'center',900);lblS('skala',765,640,SKU,k(0,'@10',.4),66);const c=k(0,'@10+1.2',.4);if(c>0){line(150,752,930,752,c,'#ced4da',6);lblS('3 cm × 100.000',540,830,'#1f2a44',c,66);lblS('= 300.000 cm = 3 km',540,960,SKH,k(0,'@10+2',.4),66)}}},
 {label:'Tantangan',beats:[
  {say:'Tantangan! Skala petanya satu banding [dua ratus ribu].',uli:'sorak',min:5,fx:[['tada',0],['pop','@5']]},
  {say:'Jarak di peta [tiga sentimeter]. Berapa [kilometer] jarak sebenarnya? Jawab di soal berikutnya!',uli:'hmm',min:7.0,fx:[['pop','@3'],['hmm','@5']]}],
  draw(k,t){mejaS();cetakS();panelS(700,760,k(0,.1,.4));stampV(540,420,'TANTANGAN',SKU,k(0,.1,.4),104,0);lblS('skala 1 : 200.000',540,590,SKO,k(0,'@3',.4),80);const p=k(1,'@3',.5);if(p>0){line(315,780,765,780,p,SKB,14);[0,1,2,3].forEach(i=>line(315+i*150,750,315+i*150,810,p,SKB,9));lblS('3 cm di peta',540,860,SKB,p,64)}lblS('= ? km',540,990,SKU,k(1,'@6',.4),104)}}]};
function noteState(V,si,k){return V.note?V.note(si,k):null}

/* ---------- pemutar ---------- */
let S=null;
function voiceID(){try{const vs=speechSynthesis.getVoices();return vs.find(v=>/^id[-_]ID/i.test(v.lang)&&/google/i.test(v.name))||vs.find(v=>/^id/i.test(v.lang))||null}catch(e){return null}}
const clean=s=>s.replace(/[\[\]]/g,'');
function words(s){const out=[];let kw=false,pos=0;s.split(/(\s+)/).forEach(tok=>{if(!tok)return;if(/^\s+$/.test(tok)){pos+=tok.length;return}const st=tok.startsWith('['),en=tok.includes(']'),c=clean(tok);
  out.push({w:c,kw:kw||st,at:pos});pos+=c.length;if(st)kw=true;if(en)kw=false});return out}
/* model waktu ucapan: tiap kata diberi bobot suku kata + jeda tanda baca, dibagi per kalimat */
const MODEL={};function modelUcap(say){if(MODEL[say])return MODEL[say];const ws=words(say),at=[],ch=[];let u=0,a=0;ws.forEach((o,i)=>{at.push(u);const w=o.w.toLowerCase();u+=Math.max(1,(w.match(/[aiueoé]/g)||[]).length+2*(w.match(/\d/g)||[]).length)+.45;const akhir=i===ws.length-1,ks=/[.!?:]["”)]*$/.test(w);if(ks||akhir){ch.push({i0:a,i1:i,u0:at[a],u1:u,t:ws.slice(a,i+1).map(x=>x.w).join(' ')});a=i+1}if(ks)u+=2.2;else if(/[,;]$/.test(w))u+=1.3});return MODEL[say]={ws,at,ch,U:ch[ch.length-1].u1}}
let LAJU=null;function lajuSuara(k,v){if(!LAJU){try{LAJU=JSON.parse(localStorage.getItem('jv_laju')||'{}')}catch(e){LAJU={}}}if(v){LAJU[k]=+v.toFixed(2);try{localStorage.setItem('jv_laju',JSON.stringify(LAJU))}catch(e){}}return LAJU[k]||5.9}
function beatCount(V){return V.scenes.reduce((a,s)=>a+s.beats.length,0)}
function open(id,opt={}){const V=VIDS[id];if(!V)return false;close();const th=['vector','cinema','pixel','krayon','iso','kertas','lab'].includes(V.theme)?V.theme:'chalk';Object.assign(C,th==='vector'||th==='krayon'||th==='iso'||th==='kertas'||th==='lab'?VEC:th==='cinema'?CINE:th==='pixel'?PIX:CHALK);
  const el=document.createElement('div');el.id='jvid';el.innerHTML=`<style>
#jvid{position:fixed;inset:0;z-index:99999;background:${TH[th].bg};display:flex;align-items:center;justify-content:center;touch-action:manipulation;user-select:none;-webkit-user-select:none}
#jvid canvas{display:block;border-radius:14px;box-shadow:0 10px 40px #0008}
#jvid .vx{position:absolute;top:max(10px,env(safe-area-inset-top));right:10px;left:auto;margin:0;padding:0;z-index:2;width:46px;height:46px;border:0;border-radius:50%;background:#0007;color:#fff;font:700 24px system-ui;cursor:pointer}
#jvid .vbar{position:absolute;left:50%;transform:translateX(-50%);bottom:max(14px,env(safe-area-inset-bottom));display:flex;gap:12px}
#jvid .vbar button{margin:0;padding:0;width:54px;height:54px;border:0;border-radius:50%;background:#ffffffe6;color:#1d3b31;font:700 22px system-ui;cursor:pointer;box-shadow:0 3px 10px #0005}
#jvid .vbar button.big{width:64px;height:64px;font-size:26px;background:#ffd84d}
#jvid .vcov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#0f211bd9;color:#fff;font-family:${FONT};text-align:center;padding:24px}
#jvid .vcov .vic{font-size:84px;line-height:1;animation:jvb 1.6s ease-in-out infinite}
#jvid .vcov h2{margin:0;font-size:38px;color:#ffe27a}#jvid .vcov.cine h2{letter-spacing:.12em;text-transform:uppercase;font-weight:600}#jvid .vcov p{margin:0;font-size:18px;opacity:.85}
#jvid .vcov button{border:0;border-radius:999px;padding:14px 30px;font:700 20px ${FONT};background:#ffd84d;color:#1d3b31;cursor:pointer;box-shadow:0 4px 0 #c9a520}
#jvid .vcov button.sec{background:#ffffff26;color:#fff;box-shadow:none}
@keyframes jvb{50%{transform:translateY(-10px)}}
</style><canvas></canvas><button class="vx" aria-label="Tutup">✕</button>
<div class="vbar"><button data-a="prev" aria-label="Bagian sebelumnya">⏮</button><button class="big" data-a="play" aria-label="Jeda">⏸</button><button data-a="next" aria-label="Bagian berikutnya">⏭</button><button data-a="mute" aria-label="Suara">🔊</button></div>`;
  document.body.appendChild(el);const cv=el.querySelector('canvas');
  const lay=document.createElement('canvas'),bg=document.createElement('canvas'),gr=document.createElement('canvas');
  S={V,id,el,cv,ctx:cv.getContext('2d'),lay,lg:lay.getContext('2d'),bg,gr,si:0,bi:0,lt:-.7,play:false,ended:false,muted:false,spk:null,tts:null,bu:5.9,ups:5.9,tg:0,wl:0,rec:!!opt.rec,sos:!!opt.sos,onDone:opt.onDone,onEnd:opt.onEnd,startSi:opt.si||0,th,fxd:new Set(),fxk:'',clock:0,uliPose:V.scenes[0].beats[0].uli,uliT:9,wipe:null};
  mkGrain(gr);
  if(V.audio&&!V.wt){fetch(V.audio+'waktu.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{V.wt=j;vidKeep(V)}).catch(()=>{})}else if(V.wt)vidKeep(V);
  el.querySelector('.vx').onclick=close;
  el.querySelector('.vbar').onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;e.stopPropagation();
    if(a==='play')toggle();if(a==='prev')jump(S.si-(S.bi===0&&S.lt<1.2?1:0));if(a==='next')jump(S.si+1);if(a==='mute'){S.muted=!S.muted;auVol();e.target.textContent=S.muted?'🔇':'🔊';if(S.aud)S.aud.muted=S.muted;else if(S.muted){stopSpeech();S.fake=true}else if(S.play&&S.lt>=0){S.lt=0;S.fxd.clear();speakBeat()}}};
  cv.onclick=()=>toggle();
  addEventListener('resize',fit);fit();
  if(S.rec){S.play=true;window.V3D&&V3D.mutu&&V3D.mutu(1);return true}
  cover(`<div class="vic" aria-hidden="true">🎬</div><h2>${V.title}</h2><p>${V.sub}</p><button data-go>▶ Putar video</button>`,c=>c.querySelector('[data-go]').onclick=()=>{c.remove();start()});
  try{document.fonts.load(`600 40px Fredoka`);document.fonts.load(`800 40px Nunito`).then(()=>S&&!S.play&&frame())}catch(e){}
  frame();panaskan();return true}
function cover(html,bind){const c=document.createElement('div');c.className='vcov';c.innerHTML=html;S.el.appendChild(c);bind(c);c.onclick=e=>e.stopPropagation()}
/* gambar tiap adegan sekali di balik layar, supaya bentuk & bahan 3D sudah siap dan tidak tersendat saat muncul */
function panaskan(){if(S.rec||!S.V.need3d)return;const me=S,J=[];S.V.scenes.forEach((s,si)=>s.beats.forEach((_,bi)=>J.push([si,bi])));S.hN=J.length;S.hI=0;S.panas=new Promise(ok=>{const go=()=>{if(S!==me){ok();return}const j=J[S.hI++];if(!j){S.panas=null;frame();ok();return}drawScene(j[0],b=>b<=j[1]?1:0);if(S.hEl)S.hEl.textContent=`Menyiapkan animasi… ${Math.round(100*S.hI/S.hN)}%`;setTimeout(go,S.hEl?0:30)};setTimeout(go,350)})}
/* daftar suara di HP kadang terlambat dimuat; tunggu sebentar supaya suaranya sama dari awal sampai akhir */
function tungguSuara(){try{if(!window.speechSynthesis||speechSynthesis.getVoices().length)return Promise.resolve();return new Promise(ok=>{setTimeout(ok,800);speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',()=>ok(),{once:true})})}catch(e){return Promise.resolve()}}
function start(){auInit();auVol();const me=S;if(S.panas)cover('<h2 data-h>Menyiapkan animasi…</h2>',c=>{S.hEl=c.querySelector('[data-h]')});Promise.all([S.panas,tungguSuara()]).then(()=>{if(S!==me)return;S.hEl=null;S.el.querySelectorAll('.vcov').forEach(c=>c.remove());mulai()})}
function mulai(){if(S.startSi){const si=S.startSi;S.startSi=0;S.play=false;auInit();auVol();jump(si);return}S.play=true;S.last=performance.now();try{speechSynthesis.getVoices()}catch(e){}auInit();auVol();musOn(true);loop()}
function fit(){if(!S)return;const vw=innerWidth,vh=innerHeight,sc=Math.min(vw/W,vh/H),cw=Math.round(W*sc),ch=Math.round(H*sc),dpr=Math.min(devicePixelRatio||1,2);
  S.cv.style.width=cw+'px';S.cv.style.height=ch+'px';const pw=Math.round(cw*dpr),ph=Math.round(ch*dpr);
  [S.cv,S.lay,S.bg].forEach(c=>{c.width=pw;c.height=ph});S.k=pw/W;drawBoard();if(!S.play||S.rec)frame()}
function mkGrain(c){c.width=c.height=192;const x=c.getContext('2d'),d=x.createImageData(192,192);for(let i=0;i<d.data.length;i+=4){const r=Math.random();d.data[i+3]=r<.3?90+Math.random()*165:r<.45?40:0}x.putImageData(d,0,0)}
/* ---------- gaya KRAYON / CAT AIR: isi seperti cat air (bercak, tepi menggelap), garis seperti krayon (berpori, bergerigi), tekstur kertas ---------- */
let KRP=null,KRG=null;const KRC={};
function krPaper(){if(KRP)return KRP;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');for(let i=0;i<2600;i++){const v=hash(i*3.1),a=hash(i*7.7)*.06;x.fillStyle=v>.5?`rgba(120,90,50,${a})`:`rgba(255,255,255,${a*1.5})`;x.fillRect(hash(i)*256,hash(i*1.7)*256,1+hash(i*2.3)*2,1)}
 for(let i=0;i<60;i++){x.strokeStyle=`rgba(140,110,70,${.04+hash(i*5)*.05})`;x.lineWidth=1;x.beginPath();const sx=hash(i*11)*256,sy=hash(i*13)*256;x.moveTo(sx,sy);x.quadraticCurveTo(sx+hash(i*17)*30-15,sy+hash(i*19)*30-15,sx+hash(i*23)*50-25,sy+hash(i*29)*50-25);x.stroke()}return KRP=c}
function krGrain(){if(KRG)return KRG;const c=document.createElement('canvas');c.width=c.height=192;const x=c.getContext('2d');for(let i=0;i<5200;i++){const v=hash(i*1.3);x.fillStyle=v>.55?`rgba(255,250,235,${.10+hash(i*4.1)*.22})`:`rgba(60,40,20,${hash(i*2.9)*.08})`;x.fillRect(hash(i)*192,hash(i*1.9)*192,1+(hash(i*3.3)>.8?1:0),1)}return KRG=c}
function krPat(L,col,kind){const key=kind+col;if(KRC[key])return KRC[key];const N=kind==='s'?96:240,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,N,N);
 if(kind==='s'){x.globalCompositeOperation='destination-out';for(let i=0;i<420;i++){const px=hash(i*3.7)*N,py=hash(i*5.3)*N;x.strokeStyle=`rgba(0,0,0,${.25+hash(i*2.2)*.55})`;x.lineWidth=1+hash(i*6.1)*1.6;x.beginPath();x.moveTo(px,py);x.lineTo(px+5+hash(i)*9,py-3-hash(i*1.1)*6);x.stroke()}}
 else if(!/^#f[c-f][ef]?[c-f]?|^#fff/i.test(col)){/* kertas putih tetap bersih, tanpa bercak */x.globalCompositeOperation='source-atop';for(let i=0;i<14;i++){const cx=hash(i*7.3)*N,cy=hash(i*9.1)*N,r=30+hash(i*3.3)*70,lt=i%3!==0,rg=x.createRadialGradient(cx,cy,0,cx,cy,r);rg.addColorStop(0,lt?'rgba(255,255,255,.20)':'rgba(0,0,0,.045)');rg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rg;x.fillRect(0,0,N,N)}
  for(let i=0;i<40;i++){x.strokeStyle=`rgba(255,255,255,${.05+hash(i*4.4)*.08})`;x.lineWidth=3+hash(i)*6;x.beginPath();const sx=hash(i*12.1)*N,sy=hash(i*8.8)*N;x.moveTo(sx,sy);x.lineTo(sx+30,sy+12);x.stroke()}}
 return KRC[key]=L.createPattern(c,'repeat')}
function krOn(L){const PF=CanvasRenderingContext2D.prototype.fill,PS=CanvasRenderingContext2D.prototype.stroke;
 L.fill=function(...A){const fs=this.fillStyle;if(typeof fs!=='string'||/^rgba\(.*,\s*0?\.[0-3]\d*\)$/.test(fs)||fs==='transparent'){PF.apply(this,A);return}
  this.save();this.fillStyle=krPat(this,fs,'f');PF.apply(this,A);this.globalAlpha*=.35;this.strokeStyle=fs;this.lineWidth=5;this.setLineDash([]);if(!(A[0] instanceof Path2D))PS.call(this);this.restore()};
 L.stroke=function(...A){const ss=this.strokeStyle;if(typeof ss!=='string'||this.lineWidth<2.5){PS.apply(this,A);return}this.save();this.strokeStyle=krPat(this,ss,'s');this.lineWidth*=1.12;PS.apply(this,A);this.globalAlpha*=.5;this.lineWidth*=.55;this.translate(1.6,-1.2);PS.apply(this,A);this.restore()}}
function krOff(L){delete L.fill;delete L.stroke}
function drawBoard(){const x=S.bg.getContext('2d'),k=S.k;x.setTransform(k,0,0,k,0,0);
  if(S.th==='pixel'){x.fillStyle='#0b0f1e';x.fillRect(0,0,W,H);x.fillStyle='#141a33';for(let yy=0;yy<H;yy+=16)x.fillRect(0,yy,W,4);return}
  if(S.th==='cinema'){const gr=x.createRadialGradient(540,800,60,540,900,1300);gr.addColorStop(0,'#0d1b3d');gr.addColorStop(.55,'#060b1c');gr.addColorStop(1,'#020308');x.fillStyle=gr;x.fillRect(0,0,W,H);
   [[220,420,'120,80,200'],[880,1300,'40,110,200'],[700,300,'200,60,120']].forEach(([cx,cy,c])=>{const rg=x.createRadialGradient(cx,cy,0,cx,cy,520);rg.addColorStop(0,`rgba(${c},.16)`);rg.addColorStop(1,`rgba(${c},0)`);x.fillStyle=rg;x.fillRect(0,0,W,H)});return}
  if(S.th==='lab'){/* lab gelap: jendela & lampu kota kabur di belakang */const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#f1f5fa');gr.addColorStop(.6,'#e6edf5');gr.addColorStop(1,'#dce4ee');x.fillStyle=gr;x.fillRect(0,0,W,H);x.save();x.filter='blur(28px)';
   [[560,170,320,420,'rgba(165,216,255,.35)'],[100,400,160,620,'rgba(200,210,225,.35)']].forEach(([a,b,w,h,c])=>{x.fillStyle=c;x.fillRect(a,b,w,h)});x.restore();
   for(let i=0;i<9;i++){const cx=hash(i+71)*W,cy=200+hash(i+93)*1100,r=50+hash(i+17)*120,c=hash(i+3)>.5?'255,170,80':'110,170,255',rg=x.createRadialGradient(cx,cy,r*.5,cx,cy,r);rg.addColorStop(0,`rgba(${c},0)`);x.fillStyle=rg;void cx}return}
  if(S.th==='kertas'){/* kertas warna bertumpuk */x.fillStyle='#ffe3c2';x.fillRect(0,0,W,H);[['#ffd0a1',0],['#ffc38a',1]].forEach(([c,i])=>{x.fillStyle=c;x.shadowColor='rgba(80,40,10,.25)';x.shadowBlur=18;x.shadowOffsetY=8;x.beginPath();x.moveTo(0,H*(.62+i*.14));for(let xx=0;xx<=W;xx+=40)x.lineTo(xx,H*(.62+i*.14)+Math.sin(xx*.012+i*2)*30);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill()});x.shadowColor='transparent';
   x.fillStyle=x.createPattern(ktGrain(),'repeat');x.fillRect(0,0,W,H);return}
  if(S.th==='iso'){/* isometrik: gradasi lembut + kisi isometrik samar */const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#eef2ff');gr.addColorStop(1,'#fff8ef');x.fillStyle=gr;x.fillRect(0,0,W,H);x.strokeStyle='rgba(76,110,245,.07)';x.lineWidth=2;
   for(let i=-40;i<40;i++){x.beginPath();x.moveTo(i*70,0);x.lineTo(i*70+H*1.732,H);x.stroke();x.beginPath();x.moveTo(i*70,0);x.lineTo(i*70-H*1.732,H);x.stroke()}
   [[200,300,'177,151,252'],[900,1100,'116,192,252'],[300,1500,'255,169,77']].forEach(([cx,cy,c])=>{const rg=x.createRadialGradient(cx,cy,0,cx,cy,420);rg.addColorStop(0,`rgba(${c},.14)`);rg.addColorStop(1,`rgba(${c},0)`);x.fillStyle=rg;x.fillRect(0,0,W,H)});return}
  if(S.th==='krayon'){/* kertas gambar: krem, serat, noda cat air tipis */x.fillStyle='#f8f1e1';x.fillRect(0,0,W,H);
   for(let i=0;i<7;i++){const cx=hash(i+9)*W,cy=hash(i+40)*H*.85,r=160+hash(i+70)*260,rg=x.createRadialGradient(cx,cy,r*.2,cx,cy,r);const c=['255,192,120','140,200,255','255,170,190','170,225,160'][i%4];rg.addColorStop(0,`rgba(${c},.13)`);rg.addColorStop(.8,`rgba(${c},.08)`);rg.addColorStop(1,`rgba(${c},0)`);x.fillStyle=rg;x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill()}
   x.fillStyle=x.createPattern(krPaper(),'repeat');x.fillRect(0,0,W,H);x.lineWidth=7;x.strokeStyle='rgba(90,59,34,.22)';x.setLineDash([18,10]);rr(x,18,18,W-36,H-36,36);x.stroke();x.setLineDash([]);return}
  if(S.th==='vector'){const gr=x.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#e7f3fd');gr.addColorStop(1,'#fbf8ef');x.fillStyle=gr;x.fillRect(0,0,W,H);
   x.fillStyle='rgba(43,53,80,.07)';for(let yy=60;yy<H;yy+=60)for(let xx=60;xx<W;xx+=60){x.beginPath();x.arc(xx,yy,3,0,TAU);x.fill()}
   for(let i=0;i<6;i++){const cx=hash(i+5)*W,cy=hash(i+30)*H*.8,r=120+hash(i+50)*200;x.fillStyle=`rgba(${i%2?'255,214,102':'116,192,252'},.10)`;x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill()}
   x.lineWidth=6;x.strokeStyle='rgba(43,53,80,.12)';rr(x,16,16,W-32,H-32,40);x.stroke();return}const gr=x.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#2c5547');gr.addColorStop(1,'#1d3d33');x.fillStyle=gr;x.fillRect(0,0,W,H);
  for(let i=0;i<9;i++){const cx=hash(i+1)*W,cy=hash(i+20)*H,r=200+hash(i+40)*320,rg=x.createRadialGradient(cx,cy,0,cx,cy,r);rg.addColorStop(0,'rgba(255,255,255,.055)');rg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rg;x.fillRect(0,0,W,H)}
  x.strokeStyle='rgba(255,255,255,.035)';x.lineWidth=40;x.lineCap='round';for(let i=0;i<5;i++){x.beginPath();const y=300+i*330;x.moveTo(80,y+hash(i)*60);x.bezierCurveTo(400,y-90,700,y+120,1000,y-hash(i+3)*60);x.stroke()}
  x.lineWidth=26;x.strokeStyle='#8a5a32';x.strokeRect(13,13,W-26,H-26);x.lineWidth=4;x.strokeStyle='#b07a48';x.strokeRect(24,24,W-48,H-48)}
/* simpan semua klip narasi video ini di HP (lewat service worker) supaya bisa ditonton lagi tanpa internet */
function vidKeep(V){try{if(!V.wt||V._kept||navigator.onLine===false||(navigator.connection&&navigator.connection.saveData))return;V._kept=1;Object.keys(V.wt).filter(k=>k!=='_v').forEach((id,i)=>setTimeout(()=>fetch(V.audio+id+'.mp3'+(V.wt._v?'?v='+V.wt._v:'')).catch(()=>{}),400+i*120))}catch(e){}}
function stopSpeech(){S.spk=null;S.tts=null;try{speechSynthesis.cancel()}catch(e){}if(S.aud){try{S.aud.pause()}catch(e){}S.aud=null}}
function curBeat(){return S.V.scenes[S.si].beats[S.bi]}
function beatId(si,bi){return S.id+'_'+(si+1)+'_'+(bi+1)}
function audFor(si,bi){const V=S.V,id=beatId(si,bi);if(!V.audio||!V.wt||!V.wt[id])return null;S.ac=S.ac||{};if(!S.ac[id]){const a=new Audio(V.audio+id+'.mp3'+(V.wt._v?'?v='+V.wt._v:''));a.preload='auto';S.ac[id]=a}return S.ac[id]}
function speakBeat(){stopSpeech();const b=curBeat(),M=modelUcap(b.say);S.spoken=false;S.aud=null;S.wt=null;S.tg=0;S.wl=0;S.te=null;S.cd=null;
  if(!S.rec&&S.vo===undefined&&window.speechSynthesis){const v=voiceID();if(v||S.vtry){S.vo=v}S.vtry=1}const vk=S.vo?S.vo.name:'id';S.ups=S.rec?5.9:lajuSuara(vk);S.bu=S.ups;S.est=M.U/S.bu+.2;
  const wt=S.V.wt&&S.V.wt[beatId(S.si,S.bi)];
  if(wt){S.wt=wt;S.est=wt.d}
  if(S.rec){S.fake=true;return}
  const a=audFor(S.si,S.bi);
  if(a){S.fake=false;S.aud=a;a.muted=S.muted;try{a.currentTime=0}catch(e){}const me=a;a.onended=()=>{if(S&&S.aud===me)S.spoken=true};a.onerror=()=>{if(S&&S.aud===me){S.aud=null;S.wt=null;S.fake=true}};
   const pr=a.play();pr&&pr.catch&&pr.catch(()=>{if(S&&S.aud===me){S.aud=null;S.fake=true}});
   const nx=S.bi+1<S.V.scenes[S.si].beats.length?[S.si,S.bi+1]:[S.si+1,0];if(nx[0]<S.V.scenes.length)audFor(nx[0],nx[1]);return}
  if(S.muted||!window.speechSynthesis){S.fake=true;return}S.fake=false;
  /* tiap kalimat diucapkan terpisah: awal setiap kalimat jadi patokan waktu yang pasti */
  const T=S.tts={ch:M.ch,i:-1,t0:0,an:null,hb:false},me={};S.spk=me;const kini=()=>performance.now()/1000;
  try{T.us=M.ch.map((c,n)=>{const u=new SpeechSynthesisUtterance(c.t);u.lang='id-ID';if(S.vo)u.voice=S.vo;u.rate=.95;const mulai=()=>{if(!S||S.spk!==me||T.i>=n)return;T.i=n;T.t0=kini();T.an=null;T.hb=false;T.ok=true};
    u.onstart=mulai;u.onboundary=e=>{if(!S||S.spk!==me||e.charIndex==null||(e.name&&e.name!=='word'))return;mulai();const p0=M.ws[c.i0].at;let q=c.i0;for(let i=c.i0;i<=c.i1;i++)if(M.ws[i].at-p0<=e.charIndex)q=i;T.an={m:M.at[q]/S.bu,t:kini()}};
    u.onend=()=>{if(!S||S.spk!==me)return;const sec=kini()-T.t0;if(T.i===n&&T.ok&&sec>.7&&c.u1-c.u0>5){const v=clamp((c.u1-c.u0)/Math.max(.4,sec-.15),3.2,10);S.ups=lerp(S.ups,v,.6);lajuSuara(vk,S.ups)}T.i=Math.max(T.i,n);T.hb=true;if(n===M.ch.length-1)S.spoken=true};
    u.onerror=()=>{if(S&&S.spk===me){S.fake=true;S.tts=null}};speechSynthesis.speak(u);return u})}catch(e){S.fake=true;S.tts=null}}
/* waktu narasi yang sebenarnya; -1 = suara belum berbunyi */
function jamSuara(){if(S.aud)return S.aud.currentTime>0?S.aud.currentTime:-1;const T=S.tts;if(!T)return S.lt;if(T.i<0)return -1;const c=T.ch[T.i],n=T.ch[T.i+1];if(T.hb)return n?n.u0/S.bu:S.est;const f=S.ups/S.bu,kini=performance.now()/1000,t=T.an?T.an.m+(kini-T.an.t)*f:c.u0/S.bu+(kini-T.t0)*f;return Math.min(t,c.u1/S.bu)}
/* langkah waktu animasi: gambar, teks, dan efek suara menunggu/mengejar suara narator */
function langkah(dt){if(S.lt<0||S.fake||S.rec)return dt;S.wl+=dt;if(S.spoken)return S.lt<S.est?Math.min(dt*2.6,Math.max(dt,S.est-S.lt)):dt;
  const j=jamSuara();if(j<0){S.tg+=dt;if(S.tts&&S.tg>1.1&&speechSynthesis.speaking&&!speechSynthesis.pending&&S.tts.ch.length===1){S.tts.i=0;S.tts.t0=performance.now()/1000-.3}/* HP yang tidak melaporkan awal suara */if(S.tg>4){stopSpeech();S.fake=true}return S.lt<.02?Math.min(dt,.02-S.lt):0}
  const e=j-S.lt;return e>.4?e:e>0?Math.min(e,dt+Math.max(0,e-dt)*.25):dt*.12}
function jump(si){if(!S)return;si=clamp(si,0,S.V.scenes.length-1);S.si=si;S.bi=0;S.lt=-.7;S.ended=false;S.uliPose=curBeat().uli;S.uliT=0;S.wipe=null;S.sct=0;stopSpeech();
  S.el.querySelectorAll('.vcov').forEach(c=>c.remove());S.fxd.clear();if(!S.play){S.play=true;S.last=performance.now();setPlayIcon();auInit();musOn(true);loop()}frame()}
function setPlayIcon(){const b=S.el.querySelector('[data-a=play]');if(b)b.textContent=S.play?'⏸':'▶'}
function toggle(){if(!S||S.ended)return;S.play=!S.play;setPlayIcon();if(S.play){S.last=performance.now();if(S.aud&&!S.spoken){S.aud.play().catch(()=>{})}else if(!S.aud&&!S.spoken&&!S.fake){S.lt=Math.min(S.lt,-.01);S.fxd.clear()}auInit();musOn(true);loop()}else{if(S.aud)S.aud.pause();else stopSpeech();musOn(false);frame()}}
/* jeda berpikir: 3-2-1 di tempat teks narasi, supaya jeda tidak dikira video macet. Muncul bila kalimatnya pertanyaan dan memang diberi waktu menebak (atau berisi "coba tebak"). */
function hitungMundur(b,te){const s=clean(b.say);if(b.tebak===false||/soal berikutnya/i.test(s)||S.si===S.V.scenes.length-1)return null;if(!(b.tebak||/coba tebak/i.test(s)||/\?\s*$/.test(s)&&(b.min||1.2)+.55-te>1.7))return null;return{t0:te+.25,n:3,i:-1}}
function gambarMundur(x){const c=S.cd,u=S.lt-c.t0;if(u<0||u>=c.n)return false;const n=c.n-Math.floor(u),f=u%1,mas=ease(clamp(u/.25)),k=1+.28*Math.pow(1-Math.min(1,f/.35),2);x.save();x.translate(540,1652);x.scale(mas,mas);const w=590,h=142;x.fillStyle='rgba(20,30,60,.28)';rr(x,-w/2,-h/2+8,w,h,h/2);x.fill();x.fillStyle='#fff';rr(x,-w/2,-h/2,w,h,h/2);x.fill();x.lineWidth=7;x.strokeStyle='#7048e8';x.stroke();const X=-w/2+h/2+4;x.beginPath();x.arc(X,0,51,0,TAU);x.fillStyle='#f3f0ff';x.fill();x.lineWidth=13;x.strokeStyle='#e5dbff';x.stroke();x.beginPath();x.arc(X,0,51,-Math.PI/2,-Math.PI/2+TAU*(1-u/c.n));x.strokeStyle=['#e8590c','#f59f00','#7048e8'][n-1]||'#7048e8';x.lineCap='round';x.stroke();x.textAlign='center';x.textBaseline='middle';x.save();x.translate(X,4);x.scale(k,k);x.font=`900 74px ${FONT}`;x.fillStyle='#1f2a44';x.fillText(String(n),0,0);x.restore();x.textAlign='left';x.font=`900 58px ${FONT}`;x.fillStyle='#1f2a44';x.fillText('Coba tebak…',X+82,4);x.restore();return true}
function tick(dt){if(!S||!S.play||S.ended)return;S.clock+=dt;S.sct=(S.sct||0)+dt;S.uliT+=dt;const prev=S.lt;S.lt+=langkah(dt);if(S.wipe){S.wipe.t+=dt;if(S.wipe.t>.75)S.wipe=null}
  if(prev<0&&S.lt>=0)speakBeat();
  {const key=S.si+'_'+S.bi;if(key!==S.fxk){S.fxk=key;S.fxd.clear()}const fb=curBeat();if(fb.fx&&S.lt>=0)fb.fx.forEach((f,i)=>{if(S.fxd.has(i))return;let at=f[1];if(typeof at==='string'){const m=at.match(/^@(\d+)([+-][\d.]+)?$/);at=wordT(+m[1])+(m[2]?+m[2]:0)}if(S.lt>=at){S.fxd.add(i);sfx(f[0],f[2])}})}
  if(AU.ac&&AU.mus){const spk=S.lt>=0&&!S.spoken;AU.mus.gain.setTargetAtTime(spk?.3:.75,AU.ac.currentTime,.25)}
  if(S.lt<0)return;
  const b=curBeat();if(S.fake&&S.lt>=S.est)S.spoken=true;
  const lastB=S.bi===S.V.scenes[S.si].beats.length-1,done=S.spoken&&(S.cd||S.lt>=(b.min||1.2)+(lastB?1.1:.55));if(!S.fake&&!S.spoken&&S.wl>S.est*2+6)S.spoken=true;
  if(S.spoken&&S.te===null&&S.lt>=S.est-.05){S.te=S.lt;S.cd=hitungMundur(b,S.te)}
  if(S.cd){const c=S.cd,n=Math.floor(S.lt-c.t0);if(n>=0&&n<c.n&&n!==c.i){c.i=n;sfx('tick',.5)}if(S.lt<c.t0+c.n)return;S.cd=null;sfx('ding')}else 
  if(done){const sc=S.V.scenes[S.si];if(S.bi<sc.beats.length-1){S.bi++;S.lt=0;speakBeat()}else if(S.si<S.V.scenes.length-1){{const nx=S.V.scenes[S.si+1];if(!nx.cont){if(S.rec)frame();fotoAdegan()}S.wipe=nx.cont?null:{si:S.si,t:0,st:S.sct||0};if(!nx.cont)sfx(S.th==='chalk'?'erase':'whoosh')}S.sct=0;S.si++;S.bi=0;S.lt=-.75}else{finish();return}
   const nb=curBeat();if(nb.uli!==S.uliPose){S.uliPose=nb.uli;S.uliT=0}}}
function finish(){S.ended=true;S.play=false;stopSpeech();frame();if(S.rec)return;sfx('tada');musOn(false);try{S.onEnd&&S.onEnd()}catch(e){}
  cover(`<div class="vic" aria-hidden="true">🏆</div><h2>Hebat, videonya selesai!</h2><p>Sekarang coba jawab soalnya.</p><button data-go>Mulai belajar</button><button class="sec" data-re>↺ Putar lagi</button>`,c=>{
   c.querySelector('[data-go]').onclick=()=>{const f=S.onDone;close();f&&f()};c.querySelector('[data-re]').onclick=()=>{c.remove();S.ended=false;jump(0)}})}
/* HP lambat: ketajaman 3D diturunkan sedikit supaya gerakannya tetap mulus */
function mutuOtomatis(dt){if(!S||!S.V.need3d||!window.V3D||!V3D.mutu)return;S.mq=(S.mq||[]);if(S.sct<1)return;S.mq.push(dt);if(S.mq.length<45)return;const a=[...S.mq].sort((p,q)=>p-q)[22];S.mq=[];const m=V3D.mutu();if(a>.034&&m>.5)V3D.mutu(m-.17)}
function loop(){if(!S||!S.play||S.rec)return;const n=performance.now(),dt=Math.min(.1,(n-S.last)/1000);S.last=n;tick(dt);frame();mutuOtomatis(dt);if(S&&S.play)requestAnimationFrame(loop)}
function wordT(n){const b=curBeat(),ws=words(b.say);n=Math.min(n,ws.length-1);if(S.wt&&S.wt.w.length===ws.length)return S.wt.w[n];return modelUcap(b.say).at[n]/S.bu}
function kFor(si,bi,lt){return (b,d=0,dur=.8)=>{if(b<bi)return 1;if(b>bi)return 0;if(typeof d==='string'){const m=d.match(/^@(\d+)([+-][\d.]+)?$/);d=wordT(+m[1])+(m[2]?+m[2]:0)}return clamp((lt-d)/dur)}}
function drawScene(si,k){const L=S.lg,kk=S.k;L.setTransform(1,0,0,1,0,0);L.clearRect(0,0,S.lay.width,S.lay.height);if(S.th==='pixel'){pixScene(si,k,L,kk);return}L.setTransform(kk,0,0,kk,0,0);g=L;
  if(S.th==='cinema')starfield(S.clock);
  if(S.th==='krayon')krOn(L);if(S.th==='kertas')ktOn(L);try{S.V.scenes[si].draw(k,S.clock,S)}catch(e){console.warn(e)}
  if(S.th==='lab'){/* bloom: salinan kecil yang dikaburkan ditambahkan (lighter) */const lw=S.lay.width,lh=S.lay.height;if(!S.blm){S.blm=document.createElement('canvas');S.blm2=document.createElement('canvas')}const b1=S.blm,b2=S.blm2;b1.width=Math.ceil(lw/8);b1.height=Math.ceil(lh/8);b2.width=Math.ceil(lw/20);b2.height=Math.ceil(lh/20);
   const x1=b1.getContext('2d'),x2=b2.getContext('2d');x1.drawImage(S.lay,0,0,b1.width,b1.height);x2.drawImage(S.lay,0,0,b2.width,b2.height);L.setTransform(1,0,0,1,0,0);L.globalCompositeOperation='lighter';L.imageSmoothingEnabled=true;L.globalAlpha=0;L.globalAlpha=1;L.globalCompositeOperation='source-over';return}
  if(S.th==='kertas'){ktOff(L);L.setTransform(1,0,0,1,0,0);L.globalCompositeOperation='source-atop';L.fillStyle=L.createPattern(ktGrain(),'repeat');L.fillRect(0,0,S.lay.width,S.lay.height);L.globalCompositeOperation='source-over';return}
  if(S.th==='krayon'){krOff(L);L.setTransform(1,0,0,1,0,0);L.globalCompositeOperation='source-atop';L.globalAlpha=1;L.fillStyle=L.createPattern(krGrain(),'repeat');L.fillRect(0,0,S.lay.width,S.lay.height);L.globalCompositeOperation='source-over';return}
  if(S.th!=='chalk')return;L.setTransform(1,0,0,1,0,0);L.globalCompositeOperation='destination-out';L.globalAlpha=.7;L.fillStyle=L.createPattern(S.gr,'repeat');L.fillRect(0,0,S.lay.width,S.lay.height);L.globalAlpha=1;L.globalCompositeOperation='source-over'}
/* foto adegan terakhir untuk transisi, supaya HP tidak menggambar dua adegan sekaligus */
function fotoAdegan(){const c=S.sn||(S.sn=document.createElement('canvas')),w=S.cv.width,h=S.cv.height;if(c.width!==w||c.height!==h){c.width=w;c.height=h}const q=c.getContext('2d'),m=S.kam;q.setTransform(1,0,0,1,0,0);q.drawImage(S.bg,0,0);if(m){q.translate(m[0],m[1]);q.scale(m[2],m[2]);q.translate(-m[3],-m[4])}q.drawImage(S.lay,0,0);S.sne=null;if(S.sos&&S._sf!==undefined&&SOSE&&S._sf===S.clockF){const e=S.snE||(S.snE=document.createElement('canvas'));if(e.width!==w||e.height!==h){e.width=w;e.height=h}const z=e.getContext('2d');z.clearRect(0,0,w,h);z.drawImage(SOSE,0,0);S.sne=e}}
function frame(){if(!S)return;S.clockF=S.clock;const x=S.ctx,k=S.k,V=S.V;x.setTransform(1,0,0,1,0,0);x.drawImage(S.bg,0,0);
  const kc=kFor(S.si,S.bi,S.lt);drawScene(S.si,kc);
  {/* kamera hidup: masuk adegan sedikit membesar, lalu bergeser & mendekat sangat pelan */const nc=V.scenes[S.si].nocam,st=nc?99:S.sct||0,e=1-Math.pow(1-clamp(st/.9),3),dr=nc?0:1-Math.exp(-st/14),W0=S.wipe&&S.th!=='chalk'?S.wipe:null,TT=W0?(V.scenes[W0.si].tr||''):'',qq=W0?easeIO(clamp(W0.t/.6)):1;let sc=(1.03-.03*e)*(1+.032*dr),px=(S.si%2?1:-1)*16*dr*k,py=0;const cx=540*k,cy=800*k;
   if(TT==='whip')px+=(1-qq)*1250*k*(W0.si%2?-1:1);if(TT==='zoom')sc*=lerp(.94,1,qq);if(S.sos&&V.cermin){sc=1;px=0}/* supaya pas dengan pinggiran SOSE */S.kam=[cx+px,cy+py,sc,cx,cy];
   x.save();x.translate(cx+px,cy+py);x.scale(sc,sc);x.translate(-cx,-cy);x.drawImage(S.lay,0,0);x.restore()}
  if(S.wipe&&S.th!=='chalk'&&(V.scenes[S.wipe.si].tr==='whip'||V.scenes[S.wipe.si].tr==='zoom')){/* transisi gerak kamera: whip pan (geser cepat berbayang) atau zoom-tembus ke titik fokus */const w=S.wipe,q=easeIO(clamp(w.t/.6)),sv=V.scenes[w.si],cx=540*k,cy=800*k;x.save();
   if(sv.tr==='whip'){const d=(w.si%2?1:-1)*1250*k*q;for(let i=4;i>=0;i--){x.globalAlpha=(i?.16:.9)*(1-q);x.drawImage(S.sn,-d+(w.si%2?1:-1)*i*70*k*q,0)}}
   else{const f=sv.tf||[540,800],fx=f[0]*k,fy=f[1]*k;for(let i=0;i>=0;i--){const s=1+.6*q*q;x.globalAlpha=1-q;x.setTransform(s,0,0,s,fx-fx*s,fy-fy*s);x.drawImage(S.sn,0,0)}}
   x.restore()}
  else if(S.wipe&&S.th!=='chalk'){/* adegan lama cukup satu foto (S.sn) yang memudar sambil mendekat pelan */const w=S.wipe,q=easeIO(clamp(w.t/.7)),cx=540*k,cy=800*k,sc=1+(S.sos&&V.cermin?0:.07)*q;x.save();x.globalAlpha=1-q;x.translate(cx,cy);x.scale(sc,sc);x.translate(-cx,-cy);x.drawImage(S.sn,0,0);x.restore()}
  else if(S.wipe){const w=S.wipe,p=easeIO(w.t/.75),wx=p*(W+200)-100;x.save();x.beginPath();x.rect(wx*k,0,(W-wx)*k+2,S.cv.height);x.clip();x.drawImage(S.sn,0,0);x.restore();
   x.setTransform(k,0,0,k,0,0);x.fillStyle='#e8e2d4';x.save();x.translate(wx,960);x.rotate(.12);rr(x,-45,-130,90,260,18);x.fill();x.fillStyle='#5a3b22';rr(x,-45,-130,90,80,18);x.fill();x.restore()}
  x.setTransform(k,0,0,k,0,0);
  if(S.sos)return sosial(x,kc);
  /* progres per adegan */
  const n=V.scenes.length,gw=(W-120-(n-1)*10)/n;V.scenes.forEach((s,i)=>{const f=i<S.si?1:i>S.si?0:(S.bi+clamp(S.lt/Math.max(1,S.est||2)))/s.beats.length;x.fillStyle=TH[S.th].track;rr(x,60+i*(gw+10),44,gw,10,5);x.fill();if(f>0){x.fillStyle=TH[S.th].fill;rr(x,60+i*(gw+10),44,gw*clamp(f),10,5);x.fill()}});
  /* label bagian */
  if(S.th==='pixel'){const g0=g;g=x;pxText('> '+(S.si+1)+'/'+V.scenes.length+'  '+V.scenes[S.si].label,60,96,6,'#f1f2f6');const vc=(V.scenes[S.si].beats[S.bi]||{}).vcr;if(vc&&S.lt>=0&&Math.sin(S.clock*6)>-.7)pxText(vc,60,166,6,'#ffd43b');g=g0}
  else if(S.th==='cinema'){const lb=V.scenes[S.si].label.toUpperCase();x.font=`600 34px ${FONT}`;try{x.letterSpacing='7px'}catch(e){}x.textAlign='center';x.textBaseline='middle';const tw=x.measureText(lb).width;x.fillStyle='rgba(233,236,245,.85)';x.fillText(lb,540,120);x.fillStyle='rgba(255,212,59,.8)';x.fillRect(540-tw/2-90,119,60,3);x.fillRect(540+tw/2+30,119,60,3);x.font=`600 24px ${FONT}`;x.fillStyle='rgba(233,236,245,.45)';x.fillText('BAB '+(S.si+1)+' / '+V.scenes.length,540,165);try{x.letterSpacing='0px'}catch(e){}}
  else{const lb=(S.si+1)+' · '+V.scenes[S.si].label;x.font=`700 40px ${FONT}`;const lw=x.measureText(lb).width+56;x.fillStyle=TH[S.th].chipBg;rr(x,60,84,lw,68,34);x.fill();x.strokeStyle=TH[S.th].fill;x.lineWidth=4;rr(x,60,84,lw,68,34);x.stroke();x.fillStyle=TH[S.th].chip;x.textAlign='left';x.textBaseline='middle';x.fillText(lb,88,120)}
  /* catatan pojok */
  const ns=noteState(V,S.si,kc);if(ns)drawNote(x,ns);
  /* Uli: ikon pendamping pojok kanan bawah dimatikan (keputusan pemilik 21 Des 2026) */
  if(false){const pu=pop(clamp(S.uliT/.45)),bob=Math.sin(S.clock*2.4)*7;x.save();x.translate(950,1505+bob);x.scale(pu*.9,pu*.9);x.fillStyle='rgba(0,0,0,.22)';x.beginPath();x.ellipse(0,18,80,13,0,0,TAU);x.fill();x.fillStyle=S.th!=='chalk'&&S.th!=='cinema'&&S.th!=='pixel'?'rgba(255,255,255,.85)':'rgba(255,255,255,.12)';x.beginPath();x.arc(0,-70,112,0,TAU);x.fill();try{helperIcon(x,S.uliPose)}catch(e){}x.restore()}
  /* teks karaoke */
  caption(x);}
/* Versi media sosial (Reels/Shorts/TikTok). Zona aman 1080×1920: atas 270, bawah 672, sisi 65, dan kolom tombol kanan bawah.
   Gambar dikecilkan 80% ke zona aman, tepinya disambung dari warna pinggir gambar, teks narasi dinaikkan ke y≈1215. */
const SOS={s:.8,x:86,y:118,cap:1212};let SOSC=null,SOSM=null;
function sosial(x,kc){const k=S.k,w=S.cv.width,h=S.cv.height,ns=noteState(S.V,S.si,kc);if(ns)drawNote(x,ns);
  const c=SOSC||(SOSC=document.createElement('canvas'));if(c.width!==w||c.height!==h){c.width=w;c.height=h}const q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.drawImage(S.cv,0,0);
  const X=Math.round(SOS.x*k),Y=Math.round(SOS.y*k),dw=Math.round(w*SOS.s),dh=Math.round(h*SOS.s),r=w-X-dw,b=h-Y-dh;x.setTransform(1,0,0,1,0,0);
  let m=c,e=2;if(S.th!=='chalk'){m=SOSM||(SOSM=document.createElement('canvas'));m.width=54;m.height=96;const v=m.getContext('2d');v.imageSmoothingQuality='high';v.drawImage(c,0,0,54,96);e=1}const A=m.width,B=m.height;
  if(S.V.cermin){/* gambar penuh layar: tepi disambung dengan pantulan, bukan garis */for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){if(!i&&!j)continue;x.setTransform(i?-1:1,0,0,j?-1:1,i<0?X:i>0?X+2*dw:X,j<0?Y:j>0?Y+2*dh:Y);x.drawImage(c,0,0,dw,dh)}x.setTransform(1,0,0,1,0,0);if(S._sf===S.clock)x.drawImage(SOSE,0,0);if(S.wipe&&S.sne){x.globalAlpha=1-easeIO(clamp(S.wipe.t/.7));x.drawImage(S.sne,0,0);x.globalAlpha=1}}else{x.drawImage(m,0,0,A,e,X,0,dw,Y+1);x.drawImage(m,0,B-e,A,e,X,Y+dh-1,dw,b+1);x.drawImage(m,0,0,e,B,0,Y,X+1,dh);x.drawImage(m,A-e,0,e,B,X+dw-1,Y,r+1,dh);
  x.drawImage(m,0,0,e,e,0,0,X+1,Y+1);x.drawImage(m,A-e,0,e,e,X+dw-1,0,r+1,Y+1);x.drawImage(m,0,B-e,e,e,0,Y+dh-1,X+1,b+1);x.drawImage(m,A-e,B-e,e,e,X+dw-1,Y+dh-1,r+1,b+1)}
  x.drawImage(c,0,0,w,h,X,Y,dw,dh);x.setTransform(k*.86,0,0,k*.86,(518-540*.86)*k,(SOS.cap-1665*.86)*k);const cp=S.V.cap;S.V.cap='chunk';try{caption(x)}finally{S.V.cap=cp}}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function drawNote(x,ns){const a=ease(ns.a),L=ns.lines||[],X=ns.extra||[],gw=X.length?ease(ns.grow||0):0,h0=90+L.length*50,h=h0+(X.length?gw*(26+X.length*50):0),fx=lerp(540-200,660,a),fy=lerp(780-140,170,a),sc=lerp(1.5,1,a);
  x.save();x.translate(fx+200,fy);x.scale(sc,sc);x.rotate(lerp(0,.03,a));x.translate(-200,0);x.globalAlpha=clamp(ns.a*4);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=18;x.shadowOffsetY=6;x.fillStyle='#fff3a8';rr(x,0,0,400,h,12);x.fill();x.shadowColor='transparent';
  x.fillStyle='#e85d75';x.beginPath();x.arc(200,8,14,0,TAU);x.fill();x.fillStyle='#a0651a';x.textAlign='left';x.textBaseline='alphabetic';x.font=`700 30px ${FONT}`;x.fillText(ns.title||'CATATAN',28,56);
  x.fillStyle='#262626';x.font=`600 38px ${FONT}`;L.forEach((s,i)=>x.fillText(s,28,110+i*50));
  if(gw>.3){x.globalAlpha=clamp((gw-.3)*2);x.strokeStyle='#d9c96a';x.lineWidth=3;x.beginPath();x.moveTo(28,h0-4);x.lineTo(372,h0-4);x.stroke();X.forEach((s,i)=>{x.font=`600 ${i?32:38}px ${FONT}`;x.fillText(s,28,h0+48+i*50)})}
  x.restore()}
function caption(x){if(S.lt<0&&S.bi===0)return;if(S.cd&&gambarMundur(x))return;const b=curBeat(),ws=words(b.say),txt=clean(b.say);
let ci=0;{const at=(S.aud&&S.aud.currentTime>0?S.aud.currentTime:S.lt)+.05;let q=-1;for(let i=0;i<ws.length;i++)if(wordT(i)<=at)q=i;ci=q<0?0:ws[q].at+.5}if(S.spoken)ci=txt.length;
  if(S.V.cap==='chunk'){/* potongan 2–3 kata besar bergaris tepi, seperti video referensi */const ch=[];let cur=[];ws.forEach((o,i)=>{cur.push(o);if(cur.length>=3||/[.,!?:;]$/.test(o.w)||i===ws.length-1){ch.push(cur);cur=[]}});
   let c=null;ch.forEach(cc=>{if(ci>cc[0].at)c=cc});if(!c)return;x.save();x.font=`900 74px ${CAPF}`;x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';const sp=x.measureText(' ').width;const wd=c.map(o=>x.measureText(o.w.toUpperCase()).width);
   let tw=wd.reduce((a2,b2)=>a2+b2,0)+sp*(c.length-1);const sc=Math.min(1,940/tw);x.translate(540,1665);x.scale(sc,sc);let cx=-tw/2;
   c.forEach((o,i)=>{const w=o.w.toUpperCase();x.lineWidth=16;x.strokeStyle='#1b1b1b';x.strokeText(w,cx,0);x.fillStyle=o.kw?'#ffd43b':'#fff';x.fillText(w,cx,0);cx+=wd[i]+sp});x.restore();return}
  if(S.V.cap==='word'){/* satu kata besar seperti video referensi lab */let cur=null;ws.forEach(o=>{if(ci>o.at)cur=o});if(!cur)return;x.save();x.font=`800 92px ${CAPF}`;x.textAlign='center';x.textBaseline='middle';x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=18;x.fillStyle=cur.kw?'#ffd84d':'#5ee0ff';x.fillText(cur.w.replace(/[.,!?:;]+$/,''),540,1660);x.restore();return}
  x.font=`800 50px ${CAPF}`;x.textBaseline='alphabetic';x.textAlign='left';const maxW=860,lines=[[]];let lw=0;const sp=x.measureText(' ').width;
  ws.forEach(o=>{const w=x.measureText(o.w).width;if(lw+w>maxW&&lines[lines.length-1].length){lines.push([]);lw=0}o.wd=w;lines[lines.length-1].push(o);lw+=w+sp});
  const lh=66,bh=lines.length*lh+44,by=1772-bh;x.fillStyle='rgba(8,20,16,.72)';rr(x,60,by,W-120,bh,28);x.fill();
  lines.forEach((ln,i)=>{const tw=ln.reduce((a,o)=>a+o.wd,0)+sp*(ln.length-1);let cx=540-tw/2;const y=by+22+lh*(i+1)-16;
   ln.forEach(o=>{const said=ci>o.at,now=said&&ci<o.at+o.w.length+1;x.fillStyle=o.kw?(said?'#ffd84d':'rgba(255,216,77,.45)'):(said?'#fff':'rgba(255,255,255,.42)');
    if(now){x.fillStyle=o.kw?'#ffd84d':'#fff';x.save();x.fillStyle='rgba(255,216,77,.22)';rr(x,cx-6,y-48,o.wd+12,62,10);x.fill();x.restore();x.fillStyle=o.kw?'#ffd84d':'#fff'}
    x.fillText(o.w,cx,y);cx+=o.wd+sp})})}
function close(){if(!S)return;stopSpeech();try{clearInterval(AU.iv);if(AU.ac){AU.ac.close();AU.ac=null}}catch(e){}if(S.ac)Object.values(S.ac).forEach(a=>{try{a.pause();a.src=''}catch(e){}});removeEventListener('resize',fit);S.el.remove();S=null}
/* rekam/pratinjau deterministik */
function seek(sec){if(!S)return;S.play=true;const dt=1/30;for(let t=0;t<sec&&!S.ended;t+=dt)tick(dt);frame()}
const V3D_V=13;let V3P=null;function load3d(){if(window.V3D)return Promise.resolve();return V3P||(V3P=import(new URL('vid3d.js?v='+V3D_V,document.baseURI).href).catch(e=>{V3P=null;throw e}))}
function open3(id,opt={}){const X=VIDS[id];if(opt.sos&&X&&X.gbr)[['fluida/kebun','fluida/kebunL'],['peta/meja','peta/mejaL'],['lidi/meja','lidi/mejaL'],['lidi/mejap','lidi/mejapL'],['induksi/meja','induksi/mejaL']].forEach(([a,b])=>{if(X.gbr.includes(a))gbMuat(b).catch(()=>{})});if(X&&X.gbr&&!X.gbr.every(n=>GBV[n]&&GBV[n].ok)){Promise.all(X.gbr.map(gbMuat)).then(()=>open3(id,opt),()=>{const q=X.gbr;X.gbr=null;open3(id,opt);X.gbr=q});return true}if(!X||!X.need3d||window.V3D&&(X.aset||[]).every(V3D.siap))return open(id,opt);const w=document.createElement('div');w.style.cssText='position:fixed;inset:0;z-index:99999;background:#0f211bd9;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font:800 20px system-ui';w.textContent='Menyiapkan animasi 3D…';document.body.appendChild(w);
 load3d().then(()=>Promise.all((X.aset||[]).map(n=>V3D.muat(n)))).then(()=>{w.remove();open(id,opt)},()=>{w.textContent='Animasi 3D perlu internet sekali untuk diunduh. Coba lagi saat online, ya.';setTimeout(()=>{w.remove();opt.onClose&&opt.onClose()},2600)});return true}
window.JVID={_au:()=>({AU,sfx,musTick,S}),open:open3,load3d,close,list:()=>Object.keys(VIDS),meta:()=>Object.entries(VIDS).map(([id,V])=>({id,title:V.title,sub:V.sub,unit:V.unit,audio:V.audio,promo:!!V.promo,n:beatCount(V)})),script:id=>{const V=VIDS[id];return V&&{title:V.title,sub:V.sub,preview:V.preview||null,times:V.times||null,scenes:V.scenes.map(s=>({label:s.label,beats:s.beats.map(b=>clean(b.say))}))}},_tick:dt=>{tick(dt);frame()},_kata:()=>{if(!S)return 0;const b=curBeat(),ws=words(b.say);let q=-1;ws.forEach((o,i)=>{if(wordT(i)<=S.lt+.05)q=i});return q<0?0:ws[q].at+ws[q].w.length/2},_seek:seek,_st:()=>S&&{si:S.si,bi:S.bi,lt:S.lt,ended:S.ended,total:beatCount(S.V)}};
})();
