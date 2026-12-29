import sys,re
sys.argv=['x'];src=open('/tmp/w/kartu2.py').read()
import base64,io,subprocess
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import numpy as np,cv2
G='/home/claude/jelajahkelas.github.io/'
def lama(g):return Image.open(io.BytesIO(subprocess.check_output(['git','-C',G,'show',f'bce7742:games/{g}.webp']))).convert('RGB').resize((960,724),Image.LANCZOS)
def inp(im,e,rad=6):
    a=cv2.cvtColor(np.array(im),cv2.COLOR_RGB2BGR);m=np.zeros(a.shape[:2],np.uint8)
    for x,y,rx,ry in e:cv2.ellipse(m,(x,y),(rx,ry),0,0,360,255,-1)
    return Image.fromarray(cv2.cvtColor(cv2.inpaint(a,m,rad,cv2.INPAINT_TELEA),cv2.COLOR_BGR2RGB))
def klon(im,x,y,rx,ry,dx,dy):
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).ellipse((x-rx,y-ry,x+rx,y+ry),fill=255);m=m.filter(ImageFilter.GaussianBlur(7));s=Image.new('RGB',im.size);s.paste(im,(-dx,-dy));return Image.composite(s,im,m)
def kulit(im,x,y,rx,ry,c,rot=0,gel=.9):
    s=Image.new('RGB',im.size,c);d=ImageDraw.Draw(s)
    for i in range(24,0,-1):
        q=i/24;k=gel+(1-gel)*(1-q)+.04*(1-q);d.ellipse((x-rx*1.3*q-rx*.1,y-ry*1.3*q-ry*.12,x+rx*1.3*q-rx*.1,y+ry*1.3*q-ry*.12),fill=tuple(min(255,int(v*k)) for v in c))
    m=Image.new('L',im.size,0);ImageDraw.Draw(m).ellipse((x-rx,y-ry,x+rx,y+ry),fill=255)
    if rot:m=m.rotate(rot,center=(x,y))
    return Image.composite(s,im,m.filter(ImageFilter.GaussianBlur(4)))
def ikon(im,x,y,r,p,rot):
    im=im.convert('RGBA');q=Image.open(f'{G}props/{p}.webp').convert('RGBA');q=q.crop(q.getbbox());q.thumbnail((int(r*1.75),)*2,Image.LANCZOS);q=q.rotate(rot,expand=True,resample=Image.BICUBIC);im.alpha_composite(q,(x-q.width//2,y-q.height//2));return im.convert('RGB')
def simpan(im,g):im.resize((480,362),Image.LANCZOS).save(f'{G}games/{g}.webp',quality=87,method=6)
k=lama('kelompok');k=inp(k,[(257,505,21,23),(346,496,28,27),(306,520,26,17),(606,503,26,27),(700,505,21,23),(592,520,17,15),(721,529,17,15),(657,523,27,19)],8)
a=np.array(k)
w=np.array(k.crop((4,8,140,34)));b=np.tile(w[-1:],(98,1,1));m=Image.new('L',k.size,0);ImageDraw.Draw(m).rectangle((0,36,143,131),fill=255);s=k.copy();s.paste(Image.fromarray(cv2.resize(b,(146,98))),(0,34));k=Image.composite(s,k,m.filter(ImageFilter.GaussianBlur(1)))
k=ikon(k,40,92,40,'globe',0);k=ikon(k,104,98,34,'dadu',0)
for x,y,r,p,ro in((686,162,42,'lampu',-14),(680,325,42,'bola',-14),(597,423,38,'bulan',4),(676,424,38,'tanaman',0)):k=inp(k,[(x,y,r,r-2)],5);k=ikon(k,x,y,r,p,ro)
simpan(k,'kelompok')
l=lama('lompat')
l=klon(l,246,84,72,56,-40,-2) if False else l;l=klon(l,634,146,54,54,-6,104);l=klon(l,728,196,50,48,-34,64)
l=klon(l,254,86,66,54,386,150);l=kulit(l,453,150,47,40,(246,196,152));simpan(l,'lompat')
u=lama('susun');u=inp(u,[(839,326,14,16),(896,328,20,20),(864,353,30,24),(259,419,24,14)],9);simpan(u,'susun')
x=lama('lari');x=kulit(x,322,364,66,50,(250,190,146));x=kulit(x,572,338,54,40,(250,196,156));simpan(x,'lari')
z=lama('zona');z=kulit(z,292,336,44,33,(240,176,132),20);simpan(z,'zona')

from io import BytesIO
def lc(n):return Image.open(BytesIO(subprocess.check_output(['git','-C',G,'show',f'bce7742:lencana/{n}.webp']))).convert('RGBA')
b=lc('m7');b=b.resize((880,880),Image.LANCZOS);m=Image.new('L',b.size,0);d=ImageDraw.Draw(m);d.rectangle((120,416,362,500),fill=255);d.rectangle((120,470,350,716),fill=255);c=Image.new('L',b.size,0);ImageDraw.Draw(c).ellipse((444-352,432-352,444+352,432+352),fill=255)
from PIL import ImageChops
m=ImageChops.multiply(m,c);f=Image.new('RGBA',b.size,b.getpixel((200,300)));b=Image.composite(f,b,m)
q=Image.open(G+'props/abc.webp').convert('RGBA');q=q.crop(q.getbbox());q=q.resize((232,int(232*q.height/q.width)),Image.LANCZOS);b.alpha_composite(q,(134,716-q.height));b.resize((220,220),Image.LANCZOS).save(G+'lencana/m7.webp',quality=90,method=6)
w=lc('m3').resize((880,880),Image.LANCZOS);al=w.split()[3];w=inp(w.convert('RGB'),[(249,430,38,44),(404,428,34,44),(218,487,38,26),(326,490,50,34),(392,486,18,18)],12);dw=ImageDraw.Draw(w);co=w.getpixel((330,470));gm=Image.new('L',w.size,0);ImageDraw.Draw(gm).ellipse((380,415,440,510),fill=255);ImageDraw.Draw(gm).ellipse((582-168,526-168,582+168,526+168),fill=0);w=Image.composite(Image.new('RGB',w.size,co),w,gm.filter(ImageFilter.GaussianBlur(3)));ImageDraw.Draw(w).arc((582-174,526-174,582+174,526+174),170,232,fill=(8,14,30),width=10);w.putalpha(al);w.resize((220,220),Image.LANCZOS).save(G+'lencana/m3.webp',quality=90,method=6)
t=lc('m3').resize((880,880),Image.LANCZOS);m=Image.new('L',t.size,0);ImageDraw.Draw(m).ellipse((444-350,432-350,444+350,432+350),fill=255);ImageDraw.Draw(m).rectangle((0,700,880,880),fill=0)
bg=Image.new('RGBA',t.size,(150,105,190,255));dd=ImageDraw.Draw(bg)
import math
for k in range(16):
    a=k*math.pi/8;dd.polygon([(440,300),(440+900*math.cos(a-.09),300+900*math.sin(a-.09)),(440+900*math.cos(a+.09),300+900*math.sin(a+.09))],fill=(172,130,210,255))
def tp(p,w_,x,y):
    q=Image.open(G+f'props/{p}.webp').convert('RGBA');q=q.crop(q.getbbox());q=q.resize((w_,int(w_*q.height/q.width)),Image.LANCZOS);bg.alpha_composite(q,(x-w_//2,y-q.height))
tp('lampu',250,440,420);tp('baca',430,440,706);t=Image.composite(bg,t,m);t.resize((220,220),Image.LANCZOS).save(G+'lencana/m4.webp',quality=90,method=6)
