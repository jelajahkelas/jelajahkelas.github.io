# induksi12: meja lab gelap + kumparan & galvanometer, magnet, alas cas, HP, trafo. Kamera ortografik miring 32 derajat, 100 px = 1 satuan.
# pakai: induksi.py meja|mejaL|kumparan|kumparanD|magnet|alas|alasK|hp|hpK|trafo   (selain meja = lapisan transparan + bayangan)
import os,sys
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'dasar_latar.py')).read())
OUT='/tmp/w/induksi/';os.makedirs(OUT,exist_ok=True);EL=math.radians(32);cE,sE=math.cos(EL),math.sin(EL);MJ=nama.startswith('meja')
def P(px,py,z=0):return ((px-540)/100,((960-py)/100-z*cE)/sE,z)   # titik dunia yang tampak di piksel (px,py) pada ketinggian z
bg.inputs[0].default_value=(.55,.72,1,1);bg.inputs[1].default_value=.42
matahari(2.6,(1,.93,.84),44,-34,.09);lampu(-6,-4,9,500,6,(.45,.75,1),(math.radians(30),math.radians(-30),0))
cu=bahan((.78,.30,.09),.26);cu.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=.85
cu2=bahan((.90,.52,.10),.26);cu2.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=.8
hitam=bahan((.025,.03,.045),.35);abu=bahan((.55,.60,.68),.38);putih=bahan((.93,.94,.96),.45);kayu=bahan((.62,.38,.18),.5,'kayu',1.2,.25)
def kurva(T,r,m,sik=False):
    c=bpy.data.curves.new('k','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=5;s=c.splines.new('POLY');s.points.add(len(T)-1)
    for i,t in enumerate(T):s.points[i].co=(*t,1)
    s.use_cyclic_u=sik;s.use_smooth=True;o=bpy.data.objects.new('k',c);S.collection.objects.link(o);c.materials.append(m);return o
def kabel(A,m=None,r=.055):
    # A titik kendali; dihaluskan Catmull-Rom
    A=[Vector(a) for a in A];Q=[A[0]]+A+[A[-1]];T=[]
    for i in range(1,len(Q)-2):
        for j in range(16):
            t=j/16;a,b,c,d=Q[i-1:i+3];T.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    T.append(A[-1]);kurva(T,r,m or hitam)
def lapis(x,y,z,a,b,c,m,rd=.3,rz=0):   # kotak bersudut bulat (HP, alas)
    bpy.ops.mesh.primitive_plane_add(size=1);o=bpy.context.object;bpy.ops.object.mode_set(mode='EDIT');bm=bmesh.from_edit_mesh(o.data)
    for v in bm.verts:v.co.x*=a;v.co.y*=b
    bmesh.ops.bevel(bm,geom=bm.verts[:],offset=rd,segments=14,affect='VERTICES',profile=.5);r=bmesh.ops.extrude_face_region(bm,geom=bm.faces[:]);bmesh.ops.translate(bm,verts=[v for v in r['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,0,c));bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]);bmesh.update_edit_mesh(o.data);bpy.ops.object.mode_set(mode='OBJECT')
    o.location=(x,y,z);o.rotation_euler=(0,0,rz);o.data.materials.append(m);q=o.modifiers.new('b','BEVEL');q.width=min(.05,c*.3);q.segments=3;q.limit_method='ANGLE';return o
def spiral(x,y,z,r0,r1,n,m,r=.055):kurva([(x+(r0+(r1-r0)*i/(n*60))*math.cos(i/60*TAU),y+(r0+(r1-r0)*i/(n*60))*math.sin(i/60*TAU),z) for i in range(n*60+1)],r,m)
TAU=math.tau
def meja(tangkap):
    bpy.ops.mesh.primitive_plane_add(size=120,location=(0,0,0));o=bpy.context.object
    if tangkap:o.is_shadow_catcher=True;return
    m=bahan((.030,.065,.135),.62,'noda',3,.12);o.data.materials.append(m);g=bahan((.10,.22,.38),.7)
    for i in range(-14,15):kotak(i*1.8,0,.002,.018,90,.004,g,0);kotak(0,i*1.8,.002,90,.018,.004,g,0)
KX,KY,KZ=P(350,620,2.0);R=1.32;N=9;LK=3.9
def lilitan(a0,a1):
    for i in range(N):
        x=KX-LK/2+LK*i/(N-1);T=[(x+.17*(t/TAU-.5),KY-R*math.sin(t),KZ+R*math.cos(t)) for t in[a0+(a1-a0)*j/40 for j in range(41)]];kurva(T,.10,cu)
if MJ:meja(False)
elif nama=='kumparan':
    meja(True);lilitan(0,TAU)
    for s in(-1,1):
        x=KX+s*(LK/2+.02);kotak(x,KY,.42,.22,1.5,.84,kayu,.05)
    kotak(KX,KY,.10,LK+.9,2.3,.2,kayu,.06)
    gx,gy,gz=P(560,1000,1.3);n=Vector((0,-cE,sE))
    def gb(a,b,c,d,m,bv,dp):   # kotak tegak lurus kamera
        o=kotak(0,0,0,a,b,c,m,bv);o.rotation_euler=(-(math.pi/2-EL)+math.pi/2-0,0,0);o.rotation_euler=(math.pi/2-EL,0,0);o.location=Vector((gx,gy,gz))+n*dp+Vector((0,sE,cE))*d;return o
    gb(4.7,2.9,.9,0,hitam,.16,-.45);gb(4.3,2.0,.10,.30,putih,.05,.02)
    for s,c in((-1,(.85,.06,.05)),(1,(.05,.05,.06))):
        o=silinder(0,0,0,.17,.42,bahan(c,.3));o.rotation_euler=(math.pi/2-EL,0,0);o.location=Vector((gx+s*1.75,gy,gz))+n*.2-Vector((0,sE,cE))*1.06
    a=lambda s:Vector((gx+s*1.75,gy,gz))+n*.40-Vector((0,sE,cE))*1.06
    kabel([(KX-LK/2,KY-R*.5,KZ-R*.86),(KX-LK/2-.25,KY-1.7,.3),(KX-LK/2-.1,KY-3.2,.08),(gx-3.1,gy-.4,.08),a(-1)-Vector((.5,.7,.1)),a(-1)],bahan((.85,.06,.05),.35))
    kabel([(KX+LK/2,KY-R*.5,KZ-R*.86),(KX+LK/2+.5,KY-1.8,.3),(gx+3.3,gy+2.4,.08),(gx+3.2,gy-.4,.08),a(1)-Vector((-.5,.7,.1)),a(1)])
elif nama=='kumparanD':lilitan(math.radians(-14),math.radians(166))
elif nama=='magnet':
    for s,c in((-1,(.80,.035,.03)),(1,(.03,.16,.72))):kotak(s*1.05,0,0,2.1,.95,.95,bahan(c,.32),.07)
    kotak(-2.02,0,0,.16,.96,.96,abu,.05);kotak(2.02,0,0,.16,.96,.96,abu,.05)
elif nama in('alas','alasK'):
    meja(True);x,y,z=P(540,1010,0);silinder(x,y,.16,2.75,.32,hitam if nama=='alas' else bahan((.07,.09,.13),.4),2.66,96)
    if nama=='alas':
        bpy.ops.mesh.primitive_torus_add(major_radius=2.35,minor_radius=.025,major_segments=96,location=(x,y,.325));bpy.context.object.data.materials.append(bahan((.2,.9,.55),.4,emis=2.2))
    else:spiral(x,y,.42,.62,2.25,9,cu,.075)
    kabel([(x+2.6,y+.3,.14),(x+3.6,y+.5,.10),(x+4.6,y+1.5,.08),(x+7.5,y+2.0,.08)],r=.085)
elif nama in('hp','hpK'):
    if nama=='hp':
        lapis(0,0,0,7.0,3.5,.36,abu,.5);lapis(0,0,.30,6.82,3.32,.09,hitam,.42);silinder(3.05,0,.40,.07,.02,bahan((.10,.14,.22),.2))
    else:   # HP tembus: bingkai + kumparan penerima + baterai
        lapis(0,0,0,7.0,3.5,.10,bahan((.16,.20,.28),.45),.5);spiral(0,0,.18,.45,1.45,8,cu2,.062)
        lapis(-2.55,0,.10,1.35,2.6,.20,bahan((.10,.42,.24),.4),.12);lapis(2.55,.55,.10,1.2,1.2,.10,bahan((.05,.25,.20),.4),.08)
        for i in range(3):kotak(2.3+.28*i,.55,.24,.16,.5,.10,hitam,.02)
        kabel([(1.45,0,.2),(1.8,.1,.24),(2.1,.4,.24)],cu2,.05);kabel([(2.5,1.1,.2),(1.2,1.6,.2),(-1.2,1.6,.2),(-2.4,1.2,.3)],bahan((.85,.06,.05),.35),.05)
elif nama=='trafo':
    meja(True);x,y,z=P(540,880,0);bs=bahan((.20,.22,.26),.38,'noda',9,.10);H=4.9;L=5.6;t=.95
    for i in range(7):
        d=(i-3)*.155
        for s in(-1,1):kotak(x+s*(L-t)/2,y+d,H/2,t,.14,H,bs,.012)
        for h in(t/2,H-t/2):kotak(x,y+d,h,L-2*t+.02,.138,t,bs,.012)
    for s,n,m in((-1,10,cu),(1,20,cu2)):
        r=.105 if n==10 else .074;h0,h1=1.32,H-1.32;T=[];a,b=t/2+.13,.70
        for i in range(n*48+1):
            q=i/48*TAU;c,ss=math.cos(q),math.sin(q);T.append((x+s*(L-t)/2+a*math.copysign(abs(c)**.45,c),y-b*math.copysign(abs(ss)**.45,ss),h0+(h1-h0)*i/(n*48)))
        kurva(T,r,m);X=x+s*(L-t)/2+s*a
        for h in(h0,h1):kabel([(X,y,h),(X+s*.6,y-.4,h),(X+s*1.25,y-.9,h-.05)],m,r)
cd=bpy.data.cameras.new('c');cd.type='ORTHO';w,h=(1620,2880) if nama=='mejaL' else (1080,1920) if nama not in('magnet','hp','hpK','kumparanD') else (1080,1080);w=1400 if nama in('alas','alasK') else w;w=560 if nama=='magnet' else w;h=360 if nama=='magnet' else h
cd.ortho_scale=max(w,h)/100;cd.clip_end=400;o=bpy.data.objects.new('c',cd);S.collection.objects.link(o);S.camera=o;o.rotation_euler=(math.pi/2-EL,0,0)
pus=Vector((KX,KY,KZ)) if nama=='kumparanD' else Vector((0,0,0));o.location=pus+Vector((0,-cE,sE))*120;S.render.resolution_x=w;S.render.resolution_y=h
S.cycles.samples=36 if MJ else 40;S.render.film_transparent=not MJ;S.view_settings.view_transform='Standard';S.view_settings.exposure=-.25
S.render.filepath=OUT+nama+'.png';bpy.ops.render.render(write_still=True)
