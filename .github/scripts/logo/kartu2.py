import base64,io,re
from playwright.sync_api import sync_playwright as P
from PIL import Image,ImageEnhance,ImageDraw,ImageFilter
import numpy as np,cv2
R='/home/claude/jelajahkelas.github.io/games/'
import subprocess
def lama(g):return Image.open(io.BytesIO(subprocess.check_output(['git','-C','/home/claude/jelajahkelas.github.io','show',f'HEAD:games/{g}.webp']))).convert('RGB')
def simpan(im,g,wh=(480,362)):im.convert('RGB').resize(wh,Image.LANCZOS).save(R+g+'.webp',quality=86,method=6)
cerah=lambda im,s=1.18,b=1.1,c=1.04:ImageEnhance.Contrast(ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(s)).enhance(b)).enhance(c)
def langit(im,hz):# langit biru cerah di atas cakrawala
    return im
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();pg.goto('http://localhost:8770/vidtest.html');pg.evaluate("import('./avatar3d.js?v=5').then(()=>1)")
    foto=lambda o,pt='penuh':Image.open(io.BytesIO(base64.b64decode(pg.evaluate("async o=>AVATAR3D.foto(o,{w:560,h:560,potong:'%s'})"%pt,o).split(',')[1]))).convert('RGBA')
    L=foto(dict(jk='L',body='sedang',hair='topi',shirt='kaos',bw='celana',acc='',mt='polos',pose='lompat',cRambut='#E2483D',cBaju='#FF9A3D',cBawah='#2F4A8C',cKulit='#C98A5E',gfx='roket',cSepatu='#FFFFFF'));L.save('/tmp/w/kartu/anak.png');print(L.size,L.getbbox())
    # kartu Petualangan Berdua: digambar dari tokoh game sendiri
    def rt(r):
        d=r.fetch();t=d.text().replace("/* ====== kemajuan & kostum ====== */","window.PP={drawChar,PETIDS};/* ====== kemajuan & kostum ====== */",1);r.fulfill(response=d,body=t)
    q=b.new_page(viewport={'width':720,'height':360});q.route(re.compile('petualangan/'),rt);er=[];q.on('pageerror',lambda e:er.append(str(e)[:200]));q.goto('http://localhost:8770/petualangan/?sx=L&local=1&g=5');q.wait_for_timeout(1500)
    d=q.evaluate("""()=>{const c=document.createElement('canvas');c.width=1440;c.height=720;const g=c.getContext('2d');const s=g.createLinearGradient(0,0,0,560);s.addColorStop(0,'#5CC0FF');s.addColorStop(1,'#DDF5FF');g.fillStyle=s;g.fillRect(0,0,1440,720);
     const E=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};E(1220,110,58,58,'#FFE27A');[[200,120,1],[760,90,.8],[1010,170,.7]].forEach(([x,y,k])=>{g.globalAlpha=.95;E(x,y,70*k,40*k,'#fff');E(x+60*k,y+12*k,56*k,32*k,'#fff');E(x-60*k,y+14*k,52*k,28*k,'#fff')});g.globalAlpha=1;
     E(260,640,520,230,'#A7E08A');E(1160,660,620,260,'#8FD372');E(700,700,520,200,'#7CC862');
     const T=(x,y,k)=>{g.fillStyle='#8A5A34';g.fillRect(x-9*k,y-90*k,18*k,90*k);E(x,y-130*k,62*k,58*k,'#4FAE4B');E(x-34*k,y-104*k,40*k,36*k,'#5DBB50');E(x+36*k,y-106*k,40*k,36*k,'#459F45')};T(90,560,1.3);T(560,520,.9);T(1370,540,1.2);
     const B=(x,y,w,h)=>{g.fillStyle='#8A5A3B';g.fillRect(x,y,w,h);g.fillStyle='#744A2F';for(let k=0;k<w/70;k++)g.fillRect(x+20+k*70,y+50+(k%3)*22,26,12);g.fillStyle='#58B947';g.fillRect(x,y,w,26);for(let k=0;k<w/28;k++){g.beginPath();g.arc(x+14+k*28,y+26,14,0,Math.PI);g.fill()}g.fillStyle='#7FDB66';g.fillRect(x,y,w,8)};B(0,560,900,200);B(900,430,560,330);
     g.lineWidth=7;g.strokeStyle='#2b2140';g.lineJoin='round';const RR=(x,y,w,h,r,f)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=f;g.fill();g.stroke()};
     RR(1190,230,150,200,[75,75,6,6],'#9AA3BD');RR(1210,252,110,178,[55,55,4,4],'#8A5228');g.beginPath();g.moveTo(1265,254);g.lineTo(1265,430);g.stroke();E(1246,350,8,8,'#FFD23F');E(1284,350,8,8,'#FFD23F');RR(1238,176,54,44,10,'#FFD23F');
     RR(640,486,74,74,8,'#C98A4B');g.lineWidth=5;g.beginPath();g.moveTo(650,496);g.lineTo(704,550);g.moveTo(704,496);g.lineTo(650,550);g.stroke();
     const C=(id,x,y,k,o)=>{g.save();E(x,y,8.5*k,2*k,'rgba(20,30,50,.22)');g.translate(x,y);g.scale(k,k);PP.drawChar(g,id,o);g.restore()};
     C('oyen',250,562,10,{st:'run',ph:1.2,t:1,lk:1});C('koko',480,562,10,{st:'idle',t:2,lk:1});C('piyik',478,372,10,{st:'joy',t:1.1,lk:1});C('kiki',850,440,10,{st:'jump',t:1,lk:1});
     g.save();g.translate(1030,330);g.rotate(-.3);g.lineWidth=7;g.strokeStyle='#2b2140';g.fillStyle='#FFD23F';g.beginPath();g.arc(0,0,30,0,7);g.moveTo(12,0);g.arc(0,0,12,0,7,true);g.fill('evenodd');g.stroke();RR(28,-9,78,18,4,'#FFD23F');RR(76,8,12,18,3,'#FFD23F');RR(94,8,12,22,3,'#FFD23F');g.restore();
     return c.toDataURL('image/png')}""");print(er)
    Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB').resize((720,360),Image.LANCZOS).save(R+'adv.webp',quality=88,method=6)
K='/tmp/w/kartu/'
k=Image.open(K+'katak.png').convert('RGB');k=cerah(k);an=L.crop(L.getbbox());h=430;an=an.resize((int(an.width*h/an.height),h),Image.LANCZOS);an=ImageEnhance.Brightness(ImageEnhance.Color(an).enhance(1.1)).enhance(1.05)
sh=Image.new('RGBA',k.size,(0,0,0,0));ImageDraw.Draw(sh).ellipse((400,405,590,455),fill=(0,30,40,110));k=k.convert('RGBA');k.alpha_composite(sh.filter(ImageFilter.GaussianBlur(9)));k.alpha_composite(an,(495-an.width//2,18));simpan(k,'katak')
simpan(cerah(Image.open(K+'ular.png').convert('RGB')),'ular');simpan(cerah(Image.open(K+'pancing.png').convert('RGB'),1.25,1.14),'pancing')
# kuis: potong bagian burung hantu
q=lama('kuis');simpan(q.crop((134,40,480,40+261)).resize((960,724),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,90,2)),'kuis')
def hapus(g,kotak,rad=4):
    a=cv2.cvtColor(np.array(lama(g)),cv2.COLOR_RGB2BGR);m=np.zeros(a.shape[:2],np.uint8)
    for t,*c in kotak:
        if t=='e':cv2.ellipse(m,(c[0],c[1]),(c[2],c[3]),0,0,360,255,-1)
        else:cv2.rectangle(m,(c[0],c[1]),(c[2],c[3]),255,-1)
    return Image.fromarray(cv2.cvtColor(cv2.inpaint(a,m,rad,cv2.INPAINT_TELEA),cv2.COLOR_BGR2RGB))
for g in('kelompok','lompat','susun'):lama(g).resize((960,724),Image.LANCZOS).save(K+g+'_lama.png')
