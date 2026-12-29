import re
s=open('app.js').read()
def r(a,b,n=1):
    global s
    c=s.count(a);assert c==n or n is None and c,(c,a[:110]);s=s.replace(a,b)
def blok(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# ---- ikan -> botol pesan
i=s.index("let body=f.color,edge='#2C3E50'",s.index(" drawFish(c,f){"));j=s.index("  drawFit(c,f.f,x-d*4,y,txt)},",i)
s=s[:i]+"""let body=f.color,edge='#2C3E50',txt='#14213D';if(done&&f.i===arc.ci){body='#1C8A57';edge='#0F5C39';txt='#fff'}else if(f.caught){body='#C9362A';edge='#7E1E16';txt='#fff'}
  /* botol pesan hanyut: badan kaca, leher, gabus */
  const bx=x-w/2+(d>0?0:20),bw=w-20,nx=d>0?x+w/2-22:x-w/2+22;
  c.lineWidth=2;c.strokeStyle=edge;c.fillStyle=body;rr(c,d>0?nx-6:nx-10,y-h*.2,16,h*.4,4);c.fill();c.stroke();c.fillStyle='#B9793F';rr(c,d>0?nx+9:nx-19,y-h*.16,10,h*.32,3);c.fill();c.stroke();
  c.fillStyle=body;rr(c,bx,y-h/2,bw,h,Math.min(16,h*.42));c.fill();c.stroke();c.fillStyle='rgba(255,255,255,.45)';rr(c,bx+10,y-h/2+4,bw-20,4,2);c.fill();
"""+s[j:]
# ---- katak -> anak bertopi, tampak atas
blok("function drawFrogTop(","\n\n","""function drawFrogTop(c,x,y,s,vest,alpha,h,rot,sq,tm){h=h||0;sq=sq||0;c.save();c.translate(x,y);c.globalAlpha=alpha==null?1:alpha;
  c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(0,24*s+h*22*s,24*s*(1-h*.3),8*s*(1-h*.3),0,0,7);c.fill();
  c.rotate(rot||0);c.scale(s*(1+sq),s*(1-sq));const br=tm!=null&&!h?Math.sin(tm*3)*.02:0,K='#1B1E3D';c.lineWidth=2;c.strokeStyle=K;c.lineJoin='round';
  /* kaki & sepatu: rapat saat diam, terbuka saat melompat */
  [-1,1].forEach(d=>{c.save();c.translate(d*(7+h*3),16);c.rotate(-d*h*.35);c.fillStyle='#34406B';rr(c,-5,-4,10,12+h*12,5);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.ellipse(0,10+h*13,6,8,0,0,7);c.fill();c.stroke();c.restore()});
  /* lengan: terangkat ke depan saat melompat */
  [-1,1].forEach(d=>{c.save();c.translate(d*19,0);c.rotate(d*(.25+h*.55));c.fillStyle=vest;rr(c,-5,-2-h*18,10,18+h*4,5);c.fill();c.stroke();c.fillStyle='#D9A074';c.beginPath();c.arc(0,h>.05?-4-h*18:17,5,0,7);c.fill();c.stroke();c.restore()});
  c.save();c.scale(1+br,1-br);c.fillStyle=vest;c.beginPath();c.ellipse(0,4,22,14,0,0,7);c.fill();c.stroke();
  c.fillStyle='#8A5A2B';rr(c,-9,4,18,14,5);c.fill();c.stroke();c.fillStyle='#F4D03F';rr(c,-5,8,10,5,2);c.fill();
  /* topi dari atas */
  c.fillStyle=vest;c.beginPath();c.ellipse(0,-17,10,9,0,Math.PI,0);c.fill();c.stroke();c.beginPath();c.arc(0,-5,14,0,7);c.fill();c.stroke();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.6;[-1,0,1].forEach(k=>{c.beginPath();c.moveTo(0,-5);c.quadraticCurveTo(k*9,-9,k*11,3+Math.abs(k)*-1);c.stroke()});c.fillStyle='#fff';c.beginPath();c.arc(0,-5,2.6,0,7);c.fill();c.restore();c.restore()}""")
# ---- cacing -> kereta
i=s.index("  /* cacing */\n  const w=this.w");j=s.index("  /* kendali layar sentuh */",i)
s=s[:i]+"""  /* kereta: lokomotif di depan, gerbong mengikuti jalurnya */
  const w=this.w,pts=this.body(),base=lvHex(),alt=shade(base,.38),r=this.r,CG=[alt,'#FFC23D','#3DA5D9','#FF7A8A'];
  const gerbong=(x,y,a,L,B,col)=>{c.save();c.translate(x+2,y+3);c.rotate(a);c.fillStyle='rgba(0,0,0,.28)';rr(c,-L/2,-B/2,L,B,5);c.fill();c.restore();c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#14182F';[-1,1].forEach(q=>[-.28,.28].forEach(p=>{rr(c,p*L-r*.2,q*B*.5-r*.14,r*.4,r*.28,2);c.fill()}));c.fillStyle=col;rr(c,-L/2,-B/2,L,B,5);c.fill();c.lineWidth=1.6;c.strokeStyle='rgba(20,24,47,.55)';c.stroke();return ()=>c.restore()};
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.beginPath();pts.forEach((p,k)=>k?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.stroke();
  for(let k=Math.floor((pts.length-1)/3)*3;k>=3;k-=3){const p=pts[k],q=pts[Math.max(0,k-1)],o=pts[Math.min(pts.length-1,k+1)];const sel=gerbong(p.x,p.y,Math.atan2(q.y-o.y,q.x-o.x),r*1.55,r*1.5,CG[(k/3)%4]);c.fillStyle='rgba(255,255,255,.4)';rr(c,-r*.5,-r*.42,r,r*.84,3);c.fill();sel()}
  if(this.boosting){c.strokeStyle='#FFE27A';c.lineWidth=3;c.beginPath();c.arc(w.x,w.y,r*1.6,0,7);c.stroke()}
  {const sel=gerbong(w.x,w.y,w.a,r*2.3,r*1.7,base);c.fillStyle='#FFC23D';rr(c,r*.95,-r*.7,r*.28,r*1.4,3);c.fill();c.fillStyle='#14182F';c.beginPath();c.arc(r*.45,0,r*.36,0,7);c.fill();c.fillStyle='#FFE58A';c.beginPath();c.arc(r*.45,0,r*.18,0,7);c.fill();c.fillStyle='#fff';rr(c,-r*.95,-r*.6,r*.8,r*1.2,4);c.fill();c.fillStyle='#BFE3FF';rr(c,-r*.8,-r*.45,r*.5,r*.9,3);c.fill();sel();
   for(let k=0;k<3;k++){const u=((t*1.6+k/3)%1);c.globalAlpha=.5*(1-u);c.fillStyle='#fff';c.beginPath();c.arc(w.x+Math.cos(w.a)*r*(.45-u*2.2),w.y+Math.sin(w.a)*r*(.45-u*2.2)-u*r*.8,r*(.2+u*.4),0,7);c.fill()}c.globalAlpha=1}
"""+s[j:]
# ---- kumbang -> robot roda
i=s.index("   c.fillStyle='#fff';c.beginPath();c.arc(g.v>0?8:-8,-18,4,0,7)");j=s.index("c.restore()}",i)
s=s[:i]+"""   /* robot kecil beroda: lampu depan, antena */
   c.fillStyle='#FFE27A';rr(c,g.v>0?6:-14,-21,8,5,2);c.fill();c.strokeStyle='#1B1E3D';c.lineWidth=2.4;c.beginPath();c.moveTo(0,-28);c.lineTo(0,-34);c.stroke();c.fillStyle='#FF5A5F';c.beginPath();c.arc(0,-36,3,0,7);c.fill();[-10,10].forEach(q=>{c.save();c.translate(q,-5);c.rotate(tm*6*(g.v>0?1:-1));c.fillStyle='#1B1E3D';c.beginPath();c.arc(0,0,5.5,0,7);c.fill();c.fillStyle='#AEB6D9';c.fillRect(-1,-4,2,8);c.restore()});"""+s[j:]
s=s.replace("injak kumbang","injak robot kecil").replace("  // kumbang\n","  // robot roda\n").replace("kumbang yang bisa diinjak","robot kecil yang bisa diinjak").replace("pegas, duri, kumbang","pegas, duri, robot kecil")
# ---- nama & petunjuk
r("name:'Lompat Katak'","name:'Lompat Teratai'");r("supaya katak melompat ke sana. Daun yang salah tenggelam dan katak tercebur. Saat main bersama, katak temanmu ikut terlihat","supaya kamu melompat ke sana. Daun yang salah tenggelam dan kamu tercebur. Saat main bersama, temanmu ikut terlihat")
r("name:'Cacing Lapar',desc:'Kendalikan cacing memakan bola jawaban'","name:'Kereta Jawaban',desc:'Kemudikan kereta mengambil bola jawaban'")
r("untuk mengarahkan cacing. Tangan kanan","untuk mengarahkan kereta. Tangan kanan");r("Di laptop: cacing mengikuti mouse, klik atau Spasi untuk ngebut. Makan bola","Di laptop: kereta mengikuti mouse, klik atau Spasi untuk ngebut. Ambil bola")
r("name:'Pancing Ikan',desc:'Lempar kail, tangkap ikan yang benar',help:'Ketuk di atas ikan","name:'Pancing Botol',desc:'Turunkan kail, angkat botol yang benar',help:'Ketuk di atas botol");r("Jangan sampai ikan yang salah tersangkut!","Jangan sampai botol yang salah tersangkut!")
r("Kartu ikan lebar","Botol lebar")
i=s.index("{id:'katak',name:");i=s.index("icon:'",i);j=s.index("</svg>'",i)
s=s[:i]+"""icon:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 34L42 28A19 9 0 1 1 30 25Z"/><path d="M12 16q12-14 24 0"/><path d="M36 8v8h-8"/>"""+s[j:]
i=s.index("{id:'ular',name:");i=s.index("icon:'",i);j=s.index("</svg>'",i)
s=s[:i]+"""icon:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 32V20h16v12M26 32V12h10v8h6v12z"/><path d="M4 32h40"/><circle cx="14" cy="38" r="3"/><circle cx="32" cy="38" r="3"/><circle cx="41" cy="38" r="2"/>"""+s[j:]
i=s.index("{id:'pancing',name:");i=s.index("icon:'",i);j=s.index("</svg>'",i)
s=s[:i]+"""icon:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4v14a5 5 0 0 0 10 0"/><rect x="12" y="28" width="22" height="13" rx="5"/><path d="M34 31h6v7h-6M43 32v5"/>"""+s[j:]
# ---- garis bilangan video
r('<span class="xfrog">🐸</span>','<span class="xfrog">⚽</span>')
i=s.index("Ayo bantu katak melompat!");a=s.rfind("\n",0,i);b=s.index("Ketuk tempat katak berhenti!",i)+40;f=s[a:b];s=s[:a]+f.replace("Katak di","Bola di").replace("bantu katak melompat","bantu bola melompat").replace("katak","bola")+s[b:]
r("g:'🦉'","g:'🎓'")
# ---- Antar Pulang
a=s.index(" payung:{c:'Toko payung'");b=s.index("/* ===== Antar Pulang: geser");f=s[a:b]
for x,y in [("🦴","🔋"),("🍯","🧲"),("Tulang lezat","Toko baterai"),("Pondok madu","Toko magnet"),("Rumah anjing","Pos robot"),("Beruang penjaga'","Gerbang besi'"),("Kolam bebek","Air mancur"),("Taman bunga","Bengkel di taman"),("Anjing penjaga kunci","Robot penjaga kunci"),("Jurang dan madu","Jurang dan magnet"),("Kolam dan balon","Air mancur dan balon"),("Sungai dan tulang","Sungai dan baterai"),
 ("['Dikejar anjing!','🐕','chase']","['Dikejar robot yang kehabisan baterai!','⚙️','chase']"),("['Dikejar bebek lapar!','🦆','chase']","['Rotinya lembek kena air mancur!','⛲','rain']"),("['Beruang mencium bau madu!','🐻','chase']","['Drum besi menggelinding mengejar magnet!','🛢️','chase']"),("['Dikejar lebah!','🐝','chase']","['Baut dan mur beterbangan ke magnet!','🔩','chase']"),("['Beruang penjaga marah!','🐻','chase']","['Gerbang besinya tertutup rapat!','🚧','bump']"),("'🥶'","'❄️'"),
 ("'Anjing penjaga'","'Robot penjaga'"),("'Bebek lapar'","'Awas air mancur'"),("'Tebing manis'","'Tebing magnet'"),("'Tulang di seberang'","'Baterai di seberang'")]:
    assert x in f,x;f=f.replace(x,y)
s=s[:a]+f+s[b:]
r("uhE(x,'👀',xx+pw*.12,gy*.5,pw*.09)","uhE(x,'❔',xx+pw*.12,gy*.5,pw*.09)")
r("uhEb(x,okd?'🐶':'🐕',xx,gy-pw*.11+(okd?Math.sin(now/120)*2:0),pw*.22,now,1);","uhRobot(x,xx,gy,pw*.2,okd?'#4CC38A':'#7C8AA8',okd,now);")
i=s.index("case 'marah':{");j=s.index("break}",i)
s=s[:i]+"""case 'marah':{uhShadow(x,xx,gy,pw*.2);x.fillStyle='#596273';x.fillRect(xx-pw*.2,gy-pw*.5,pw*.05,pw*.5);x.fillRect(xx+pw*.15,gy-pw*.5,pw*.05,pw*.5);const nk=okd?pw*.34:0;x.strokeStyle='#8B95A8';x.lineWidth=pw*.022;for(let k=0;k<6;k++){const gx=xx-pw*.13+k*pw*.052;x.beginPath();x.moveTo(gx,gy-pw*.42-nk);x.lineTo(gx,gy-nk);x.stroke()}[.12,.34].forEach(q=>{x.beginPath();x.moveTo(xx-pw*.15,gy-pw*q-nk);x.lineTo(xx+pw*.15,gy-pw*q-nk);x.stroke()});if(okd)uhE(x,'🧲',xx,gy-pw*.6,pw*.12);else uhE(x,'🚧',xx,gy-pw*.2,pw*.12);"""+s[j:]
r("uhEb(x,failNow?'😠':'🦆',xx-pw*.09,gy-8+Math.sin(now/300)*2,pw*.17,now,3);uhEb(x,'🦆',xx+pw*.1,gy-6+Math.sin(now/300+1)*2,pw*.15,now,4);","x.fillStyle='#B9C2D3';uhRR(x,xx-pw*.03,gy-pw*.2,pw*.06,pw*.22,4);x.fill();x.beginPath();x.ellipse(xx,gy-pw*.2,pw*.1,pw*.025,0,0,7);x.fill();x.fillStyle='#7FD3FF';for(let k=0;k<12;k++){const u=(now/900+k/12)%1,sd=k%2?1:-1,q=.4+(k%3)*.3;x.globalAlpha=.9*(1-u*.5);x.beginPath();x.arc(xx+sd*u*pw*.2*q*(failNow?1.8:1),gy-pw*.22-Math.sin(u*Math.PI)*pw*.2+u*pw*.18,pw*.014,0,7);x.fill()}x.globalAlpha=1;")
r("uhEb(x,'🐻',xx,gy-pw*.2-pw*.22*pk,pw*.24*(.6+.4*pk),now,5);","x.save();x.translate(xx,gy-pw*.14-pw*.2*pk);x.rotate(-now/160);uhDrum(x,pw*.13*(.6+.4*pk));x.restore();")
r("x.fillStyle='#C9A227';uhRR(x,xx+pw*.22,gy-pw*.36,pw*.08,pw*.1,6);x.fill();if(failNow)[0,1,2].forEach(k=>uhE(x,'🐝',","x.fillStyle='#D9434E';uhRR(x,xx+pw*.16,gy-pw*.12,pw*.2,pw*.12,4);x.fill();x.fillStyle='#FFC23D';uhRR(x,xx+pw*.24,gy-pw*.08,pw*.04,pw*.04,2);x.fill();x.strokeStyle='#8B2630';x.lineWidth=3;x.beginPath();x.arc(xx+pw*.26,gy-pw*.12,pw*.045,Math.PI,0);x.stroke();if(failNow)[0,1,2].forEach(k=>uhE(x,'🔩',")
r("/* emoji hidup: bernapas","""/* robot penjaga tanpa wajah: badan, kaca helm gelap, lampu, roda */
function uhRobot(x,cx,gy,s,col,ok,now){const b=Math.sin(now/260)*s*.03;x.save();x.translate(cx,gy);x.lineWidth=Math.max(1.5,s*.05);x.strokeStyle='#1B1E3D';x.lineJoin='round';const f=(X,Y,W,H,R,c)=>{x.fillStyle=c;uhRR(x,X*s,Y*s,W*s,H*s,R*s);x.fill();x.stroke()};
  [-.24,.24].forEach(q=>{x.fillStyle='#2B304F';x.beginPath();x.arc(q*s,-.12*s,.13*s,0,7);x.fill();x.stroke()});x.translate(0,-b);f(-.4,-.72,.8,.52,.12,col);f(-.12,-.58,.24,.2,.04,ok?'#FFE27A':'#3A4160');f(-.33,-1.18,.66,.42,.16,'#E8ECF6');f(-.24,-1.08,.48,.2,.09,'#232842');x.fillStyle=ok?'#7CF2B0':'#FF6B6B';uhRR(x,(-.16+.08*Math.sin(now/400))*s,-1.02*s,.16*s,.07*s,2);x.fill();x.beginPath();x.moveTo(0,-1.18*s);x.lineTo(0,-1.34*s);x.stroke();x.fillStyle=ok?'#7CF2B0':'#FF6B6B';x.beginPath();x.arc(0,-1.38*s,.06*s,0,7);x.fill();x.stroke();x.restore()}
function uhDrum(x,r){x.lineWidth=2;x.strokeStyle='#1B1E3D';x.fillStyle='#D9434E';x.beginPath();x.arc(0,0,r,0,7);x.fill();x.stroke();x.fillStyle='#F07C84';x.beginPath();x.arc(0,0,r*.72,0,7);x.fill();x.stroke();x.fillStyle='#1B1E3D';x.beginPath();x.arc(r*.35,0,r*.13,0,7);x.fill()}
/* emoji hidup: bernapas""")
r("'🦴':'#A06A3A','🍯':'#E6A100'","'🔋':'#3FA34D','🧲':'#D9434E'")
r("`Katak merah melompat tiap","`Bola merah melompat tiap")
i=s.index(' katak:`<rect');i=s.index('\n',i);j=s.index('`,',i);s=s[:i]+'<path d="M32 58 Q60 14 90 50" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round"/><circle cx="96" cy="58" r="6" fill="#FF8FC0" ${GS}/>'+s[j:]
i=s.index(' ular:`<rect');i=s.index('\n',i);k=s.index('\n',i+1);s=s[:i]+'\n  <rect x="80" y="26" width="30" height="24" rx="5" fill="#3D8BFF" ${GS}/><rect x="86" y="31" width="10" height="9" rx="2" fill="#BFE3FF" ${GS}/>'+s[k:]
r('<path d="M60 70 q14 -12 28 0 q-14 12 -28 0z" fill="#FFC23D" ${GS}/><path d="M60 70 l-10 -7 v14z" fill="#FF9600" ${GS}/><circle cx="80" cy="68" r="2" fill="${GK}"/>','<rect x="54" y="60" width="30" height="18" rx="7" fill="#7CDDB0" ${GS}/><rect x="84" y="65" width="9" height="8" rx="2" fill="#B9793F" ${GS}/>')
import re
print(re.findall(r'.{60}[Cc]acing.{40}',s)[:6]);print([m for m in re.findall(r'.{50}[Kk]atak.{40}',s) if "say(" in m or 'toast' in m])
open('app.js','w').write(s)
