# simpan2: meja dilihat dari atas + papan nilai tempat (puluhan | satuan) + lidi, ikatan sepuluh, karet.
# pakai: lidi.py meja | mejaL | mejap | mejapL (polos) | telur | lidi | lidi2 | ikat | ikat2 | karet      100 px = 1 satuan
import os,sys
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'dasar_latar.py')).read())
OUT='/tmp/w/lidi/';os.makedirs(OUT,exist_ok=True)
MJ=nama.startswith('meja');LB=nama.endswith('L');PL=nama.startswith('mejap')
def kam(w,h):
    cd=bpy.data.cameras.new('c');cd.type='ORTHO';cd.ortho_scale=max(w,h)/100;o=bpy.data.objects.new('c',cd);o.location=(0,0,20);S.collection.objects.link(o);S.camera=o;S.render.resolution_x=w;S.render.resolution_y=h
def X(p):return (p-540)/100
def Y(p):return (960-p)/100
bg.inputs[0].default_value=(.86,.92,1,1);bg.inputs[1].default_value=.62
matahari(2.7,(1,.94,.82),38,-32,.05)
WARNA={'':(.78,.44,.12),'2':(.20,.46,.10)}
def lidi(x,z,m,p=3.5,r=.068,s=0,rot=0):
    random.seed(s);cu=bpy.data.curves.new('l','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=5;cu.use_fill_caps=True;sp=cu.splines.new('POLY');n=14;sp.points.add(n)
    a=random.uniform(-.035,.035)
    for i in range(n+1):
        u=i/n;sp.points[i].co=(a*math.sin(u*math.pi)+rot*(u-.5),(u-.5)*p,0,1);sp.points[i].radius=1.0-.38*u
    o=bpy.data.objects.new('l',cu);o.location=(x,0,z);S.collection.objects.link(o);cu.materials.append(m);sp.use_smooth=True;return o
def mlidi(w,s):
    c=tuple(min(1,q*(1+(s%5-2)*.055)) for q in WARNA[w]);return bahan(c,.5,'noda',5,.22)
def karet(z=0,w=.40,h=.30):
    m=bahan((.86,.07,.06),.38)
    for k in(-.07,.02,.10):
        bpy.ops.mesh.primitive_torus_add(major_radius=1,minor_radius=.13,major_segments=64,minor_segments=12,location=(0,k,z),rotation=(math.pi/2,0,k*.5));o=bpy.context.object;o.scale=(w,h,.40);o.data.materials.append(m);bpy.ops.object.shade_smooth()
if MJ:
    ky=bahan((.34,.17,.075),.45,'kayu',.8,.30)
    kotak(0,0,-.5,60,50,.1,bahan((.05,.025,.012),.9),0)
    for i in range(-12,13):kotak(i*2.4,0,-.25+random.uniform(-.006,.006),2.37,40,.4,ky,.02)
    if not PL:
     # papan nilai tempat: bingkai kayu muda, dua alas kertas
     bk=bahan((.86,.64,.38),.5,'kayu',1.6,.22);x0,x1,y0,y1=X(36),X(1044),Y(1236),Y(372);cx,cy=(x0+x1)/2,(y0+y1)/2
     kotak(cx,cy,.0,x1-x0,y1-y0,.12,bk,.05)
     for a,b,c in((58,532,(.22,.46,.80)),(548,1022,(.93,.52,.60))):
         l=X(a);r=X(b);t=Y(394);bw=Y(1214);kotak((l+r)/2,(t+bw)/2,.03,r-l,t-bw,.10,bahan(c,.8,'noda',7,.05),.02)
         kotak((l+r)/2,Y(446),.075,r-l-.3,.74,.06,bahan((.98,.97,.93),.7),.05)
     for y in(383,1225):kotak(cx,Y(y),.112,x1-x0+.03,.215,.215,bk,.05)
     for x in(47,540,1033):kotak(X(x),cy,.10,.16 if x==540 else .20,y1-y0,.20,bk,.05)
    kam(*((1620,2880) if LB else (1080,1920)));S.cycles.samples=36 if LB else 64
else:
    S.render.film_transparent=True;S.cycles.samples=64
    if nama.startswith('lidi'):lidi(0,.1,mlidi(nama[4:],2),s=2);kam(64,384)
    elif nama=='telur':
        bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=40,radius=1,location=(0,0,.4));o=bpy.context.object
        for v in o.data.vertices:v.co.x*=1-.16*v.co.y
        o.scale=(.36,.47,.36);o.data.materials.append(bahan((.80,.44,.24),.42,'noda',9,.07));bpy.ops.object.shade_smooth();kam(128,128)
    elif nama=='karet':karet(.2);kam(128,128)
    else:
        # sepuluh lidi bertumpuk 4-3-3, diikat karet merah
        w=nama[4:];P=[(-.21,0),(-.07,0),(.07,0),(.21,0),(-.14,.12),(0,.12),(.14,.12),(-.07,.24),(.07,.24),(0,-.1)]
        for i,(x,z) in enumerate(P):lidi(x*1.05,z+.15,mlidi('2' if (w=='x' and i>=8) else ('' if w=='x' else w),i),s=i+3,rot=x*-.35)
        karet(.27,.33,.27);kam(128,384)
S.view_settings.view_transform='Standard';S.view_settings.exposure=-.12
S.render.filepath=OUT+nama+'.png';bpy.ops.render.render(write_still=True)
