# bahan peta Kota Bima dari OSM (peta.json): tanah.webp (tekstur 3D), cetak.webp (peta kertas), bima.bin (bangunan & pohon). © OpenStreetMap contributors, ODbL
import json,math,struct,gzip,random,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
D=json.load(open('/tmp/w/pt/peta.json'));O='/home/claude/jelajahkelas.github.io/lib/peta/';LX,LY=D['LX'],D['LY'];rng=np.random.default_rng(3);random.seed(3)
PT=lambda f:[(f[i]/2,f[i+1]/2) for i in range(0,len(f),2)]
coast=max((PT(f) for k,n,f in D['a'] if k=='coastline'),key=len)
# laut = sisi barat garis pantai (pantai urut utara -> selatan)
def poly_laut():return [(-9000,coast[0][1]+0)]+coast+[(-9000,coast[-1][1])]
def kanvas(w,ss):
    s=w*ss/LX;W,H=int(LX*s),int(LY*s);return s,W,H,(lambda P:[(x*s,H-y*s) for x,y in P])
def topeng(W,H,P,fn):m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m);fn(d);return m
def noise(H,W,sc,o=4):
    a=np.zeros((H,W),np.float32);amp=1;t=0
    for k in range(o):
        g=rng.random((int(H/sc)+3,int(W/sc)+3)).astype(np.float32);a+=amp*np.asarray(Image.fromarray(g).resize((W,H),Image.BICUBIC));t+=amp;amp*=.55;sc=max(2,sc/2.1)
    return a/t-.5
B=np.array(D['b']).reshape(-1,6)
def sudut(b,ex=0,geser=(0,0)):
    x,y,w,h,a,l=b;a=math.radians(a);c,s=math.cos(a),math.sin(a);x/=2;y/=2;w=w/2+ex;h=h/2+ex
    return [(x+u*w/2*c-v*h/2*s+geser[0],y+u*w/2*s+v*h/2*c+geser[1]) for u,v in((-1,-1),(1,-1),(1,1),(-1,1))]
# ---------- tekstur tanah ----------
s,W,H,Q=kanvas(2560,1);laut=np.asarray(topeng(W,H,None,lambda d:d.polygon(Q(poly_laut()),fill=255)))>0
base=np.zeros((H,W,3),np.float32);base[:]=(150,176,104);n1=noise(H,W,220);n2=noise(H,W,14,3);base+=n1[...,None]*np.array((60,40,30))+n2[...,None]*np.array((26,24,18))
def isi(keys,col,nz=20,blur=2.5):
    global base
    m=topeng(W,H,None,lambda d:[d.polygon(Q(PT(f)),fill=255) for k,n,f in D['a'] if k in keys and len(f)>=8]);m=np.asarray(m.filter(ImageFilter.GaussianBlur(blur)),np.float32)[...,None]/255
    c=np.array(col,np.float32)+n2[...,None]*nz*2+n1[...,None]*nz;base=base*(1-m)+c*m
# kawasan kota: tanah lebih terang di sekitar bangunan
bg=topeng(W,H,None,lambda d:[d.polygon(Q(sudut(b,14)),fill=255) for b in B]);bg=np.asarray(bg.filter(ImageFilter.GaussianBlur(9)),np.float32)[...,None]/255;base=base*(1-bg*.85)+(np.array((206,196,172),np.float32)+n2[...,None]*30)*bg*.85
isi(('farmland','farmyard'),(176,190,96),26);isi(('grass','village_green','recreation_ground','ls_park','ls_garden','cemetery','ls_nature_reserve','ls_pitch'),(126,180,86));isi(('scrub',),(118,150,74),40);isi(('orchard',),(104,150,70),30);isi(('forest','wood'),(66,112,54),44,4);isi(('ls_track','ls_stadium'),(200,150,96))
im=Image.fromarray(base.clip(0,255).astype('uint8'));d=ImageDraw.Draw(im)
for k,n,f in D['a']:
    if k in('ww_river','ww_stream','ww_tidal_channel') and not(f[:2]==f[-2:]):
        d.line(Q(PT(f)),fill=(120,132,92),width=int((26 if k=='ww_river' else 13)*s),joint='curve');d.line(Q(PT(f)),fill=(74,142,158),width=max(2,int((18 if k=='ww_river' else 8)*s)),joint='curve')
    if k=='water' :d.polygon(Q(PT(f)),fill=(74,142,158))
LB=[(22,(120,120,124)),(18,(130,130,133)),(14,(140,140,142)),(9,(168,164,158)),(6,(186,180,168))]
for e in(1,0):
    for c,n,f in sorted(D['j'],key=lambda q:-q[0]):
        w,col=LB[c];P=Q(PT(f));w=max(1.0,w*s);d.line(P,fill=col if not e else tuple(int(v*.86) for v in col),width=round(w+(2 if e else 0)),joint='curve')
for c,n,f in D['j']:
    if c==0:d.line(Q(PT(f)),fill=(246,226,150),width=1)
# bayangan bangunan
sh=topeng(W,H,None,lambda d:[d.polygon(Q(sudut(b,1.5,(7,-7))),fill=150) for b in B]).filter(ImageFilter.GaussianBlur(1.6));im=Image.composite(Image.new('RGB',(W,H),(50,58,52)),im,sh.point(lambda v:int(v*.62)))
a=np.asarray(im,np.float32).copy();dl=nd.distance_transform_edt(laut)/s;dd=nd.distance_transform_edt(~laut)/s
pas=np.exp(-(dd/16)**2)[...,None]*(~laut)[...,None];a=a*(1-pas*.8)+np.array((232,214,168))*pas*.8
dx=np.clip(dl/420,0,1)[...,None]**.65;sea=np.array((112,206,204))*(1-dx)+np.array((28,112,168))*dx+n1[...,None]*22+n2[...,None]*8
fo=np.exp(-((dl-7+n2*18)/5)**2)[...,None];sea=sea*(1-fo*.7)+255*fo*.7;L=laut[...,None];a=np.where(L,sea,a)
im=Image.fromarray(a.clip(0,255).astype('uint8'));d=ImageDraw.Draw(im)
for k,n,f in D['a']:
    if k=='mm_pier':
        P=Q(PT(f));d.line(P,fill=(196,190,180),width=5) if f[:2]!=f[-2:] else d.polygon(P,fill=(196,190,180),outline=(150,146,140))
im.save(O+'tanah.webp',quality=80,method=6);print('tanah',im.size)
# ---------- peta cetak ----------
s,W,H,Q=kanvas(1900,2);im=Image.new('RGB',(W,H),(250,245,232));d=ImageDraw.Draw(im)
def pg(keys,c,o=None):
    for k,n,f in D['a']:
        if k in keys and len(f)>=8:d.polygon(Q(PT(f)),fill=c,outline=o)
m=topeng(W,H,None,lambda d:[d.polygon(Q(sudut(b,34)),fill=255) for b in B]).filter(ImageFilter.GaussianBlur(14)).point(lambda v:255 if v>110 else 0).filter(ImageFilter.GaussianBlur(2));im.paste((249,214,170),(0,0),m)
pg(('farmland',),(238,238,196));pg(('forest','wood'),(176,214,150),(120,176,100));pg(('scrub','orchard','ls_park','ls_garden','cemetery','grass'),(204,226,168));pg(('water',),(150,206,236))
for k,n,f in D['a']:
    if k in('ww_river','ww_stream') and f[:2]!=f[-2:]:d.line(Q(PT(f)),fill=(96,176,226),width=int((30 if k=='ww_river' else 14)*s),joint='curve')
for b in B:d.polygon(Q(sudut(b)),fill=(214,160,112))
RB=[(44,(224,72,56)),(32,(245,150,50)),(24,(250,205,80)),(11,(255,255,255)),(0,None)]
for e in(1,0):
    for c,n,f in sorted(D['j'],key=lambda q:-q[0]):
        w,col=RB[c]
        if w and not(e and c>2):d.line(Q(PT(f)),fill=(110,70,50) if e else col,width=round(w*s+(5 if e else 0)),joint='curve')
im2=im.copy();dl2=ImageDraw.Draw(im2);dl2.polygon(Q(poly_laut()),fill=(170,218,242));
d=ImageDraw.Draw(im2);d.line(Q(coast),fill=(40,120,180),width=9,joint='curve')
for k,n,f in D['a']:
    if k=='mm_pier':d.line(Q(PT(f)),fill=(70,80,96),width=6)
# garis air di sepanjang pantai
lm=np.asarray(topeng(W,H,None,lambda d:d.polygon(Q(poly_laut()),fill=255)))>0;dt=nd.distance_transform_edt(lm)/s;A=np.asarray(im2,np.float32).copy()
for r,al in((40,.55),(85,.38),(140,.24)):
    g=(np.exp(-((dt-r)/3.2)**2)*al*lm)[...,None];A=A*(1-g)+np.array((60,140,200))*g
im2=Image.fromarray(A.astype('uint8')).resize((W//2,H//2),Image.LANCZOS);im2.save(O+'cetak.webp',quality=84,method=6);print('cetak',im2.size)
# ---------- bangunan & pohon ----------
keep=[b for b in B if 0<b[0]/2<LX and 0<b[1]/2<LY];out=bytearray()
P=[]
import matplotlib.path as mp
for k,n,f in D['a']:
    if k in('forest','wood','orchard','scrub'):
        q=PT(f);xs=[p[0] for p in q];ys=[p[1] for p in q];pa=mp.Path(q);A=(max(xs)-min(xs))*(max(ys)-min(ys));N=int(A/(1500 if k!='scrub' else 5200));r=np.c_[rng.uniform(min(xs),max(xs),N),rng.uniform(min(ys),max(ys),N)];r=r[pa.contains_points(r)];P+=[tuple(p) for p in r if 15<p[0]<LX-15 and 15<p[1]<LY-15]
print('bangunan',len(keep),'pohon',len(P));out+=struct.pack('<II',len(keep),len(P))
for x,y,w,h,a,l in keep:out+=struct.pack('<HHBBBB',x,y,min(255,max(5,w)),min(255,max(5,h)),a%180,min(9,l))
for x,y in P:out+=struct.pack('<HH',int(x*2),int(y*2))
open(O+'bima.bin','wb').write(out);open(O+'bima.bin.gz','wb').write(gzip.compress(bytes(out),9))
