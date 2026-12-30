# rapikan foto tokoh: jari menggenggam selang, noda kaos, selang di tangan
from PIL import Image,ImageDraw,ImageFilter
import math
i=Image.open('/tmp/w/siram.png').crop((280,250,600,860));K=6;W,H=i.width*K,i.height*K;b=i.resize((W,H),Image.LANCZOS)
Z=K/2 # koordinat gambar tinjau (2x) -> kanvas kerja
P=lambda *q:[(x*Z,y*Z) for x,y in q]
# hapus jari lurus
m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m);d.polygon(P((448,415),(560,400),(560,520),(470,512),(455,505),(425,498),(447,470)),fill=255);d.polygon(P((398,488),(425,496),(470,500),(470,560),(395,552),(385,520)),fill=255);b.paste((0,0,0,0),(0,0),m)
# noda biru di ujung kaos
px=b.load()
for y in range(int(596*Z),int(626*Z)):
    for x in range(int(76*Z),int(126*Z)):
        r,g,bb,a=px[x,y]
        if a and bb>r:px[x,y]=(176,112,14,a)
t=b.crop((int(74*Z),int(590*Z),int(128*Z),int(627*Z))).filter(ImageFilter.GaussianBlur(7));b.paste(t,(int(74*Z),int(590*Z)),t.split()[3])
def garis(d,p,q,w,c):
    d.line([p,q],fill=c,width=int(w));[d.ellipse((x-w/2,y-w/2,x+w/2,y+w/2),fill=c) for x,y in(p,q)]
A=(300,556);B=(522,428);ux,uy=(B[0]-A[0]),(B[1]-A[1]);L=math.hypot(ux,uy);ux/=L;uy/=L;nx,ny=-uy,ux
S=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(S);f=lambda s,o=0:((A[0]+ux*s+nx*o)*Z,(A[1]+uy*s+ny*o)*Z)
for w,c,o in((30,(24,92,44,255),0),(25,(43,150,68,255),-.5),(13,(84,190,104,255),-4),(4,(190,240,200,255),-7)):garis(d,f(0,o),f(L-6,o),w*Z,c)
garis(d,f(L-12),f(L),33*Z,(236,186,40,255));garis(d,f(L-11,-6),f(L-1,-6),7*Z,(255,232,150,255))
badan=b.copy();o=Image.new('RGBA',(W,H),(0,0,0,0));o.alpha_composite(S);
# urutan: selang di atas telapak, jari di atas selang
b.alpha_composite(S);d=ImageDraw.Draw(b)
for s0,sk in((92,(222,166,120)),(148,(236,184,140))):
    for k in range(4):
        s=s0+k*13.5;p,q=f(s+3,-15),f(s-2,13);garis(d,p,q,14.5*Z,tuple(int(c*.66) for c in sk)+(255,));garis(d,p,q,12*Z,sk+(255,));garis(d,f(s+2,-13),f(s,2),4.5*Z,tuple(min(255,int(c*1.10)) for c in sk)+(255,))
b=b.resize((i.width*2,i.height*2),Image.LANCZOS);b.save('/tmp/w/siram_ok.png');u=2/2
print('ukuran',b.size,'ujung',B,'pangkal',A,'kaki',(155,1190));c=Image.new('RGBA',b.size,(190,215,240,255));c.alpha_composite(b);c.convert('RGB').save('/tmp/w/siram.jpg')
