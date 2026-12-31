# embun4: gelas es, sirop, teh hangat, daun berembun, panci, cermin. Satu kamera untuk semua gelas supaya bisa bersambung halus.
# pakai: embun.py <nama> [persen]   nama: gelasA gelasB gelasM gelasT daunM daunP panci cermin  -> /tmp/w/embun/<nama>.png (1620x2880, tengahnya 1080x1920 = layar aplikasi)
import bpy,bmesh,sys,math,random,os
from mathutils import Vector
nama=sys.argv[1];PCT=int(sys.argv[2]) if len(sys.argv)>2 else 75;random.seed(7);TAU=math.tau
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;OUT='/tmp/w/embun/';os.makedirs(OUT,exist_ok=True)
def bahan(c,r=.4,tr=0,ior=1.45,emis=0,coat=0,sss=0,met=0,al=1,noda=0,byg=1):
    m=bpy.data.materials.new('m');m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];I=b.inputs
    I['Base Color'].default_value=(*c,1);I['Roughness'].default_value=r;I['Transmission Weight'].default_value=tr;I['IOR'].default_value=ior;I['Coat Weight'].default_value=coat;I['Subsurface Weight'].default_value=sss;I['Metallic'].default_value=met
    if emis:I['Emission Color'].default_value=(*c,1);I['Emission Strength'].default_value=emis
    if noda:
        N=m.node_tree.nodes;L=m.node_tree.links;t=N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=noda;t.inputs['Detail'].default_value=6;bp=N.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.12;L.new(t.outputs[0],bp.inputs['Height']);L.new(bp.outputs[0],I['Normal'])
    if tr:   # sinar bayangan menembus benda bening, supaya permukaan di bawah air/kaca tidak menghitam
        N=m.node_tree.nodes;L=m.node_tree.links;lp=N.new('ShaderNodeLightPath');mx=N.new('ShaderNodeMixShader');tp=N.new('ShaderNodeBsdfTransparent');tp.inputs[0].default_value=(*[(.25+.75*x)*byg for x in c],1);ad=N.new('ShaderNodeMath');ad.operation='MAXIMUM';L.new(lp.outputs['Is Shadow Ray'],ad.inputs[0]);ad.inputs[1].default_value=0
        L.new(ad.outputs[0],mx.inputs[0]);L.new(b.outputs[0],mx.inputs[1]);L.new(tp.outputs[0],mx.inputs[2]);L.new(mx.outputs[0],N['Material Output'].inputs[0])
    return m
def obj(o,m,halus=True):
    o.data.materials.clear();o.data.materials.append(m)
    if halus:
        for p in o.data.polygons:p.use_smooth=True
    return o
def putar(prof,m,n=96,p=(0,0,0)):   # benda bubut dari profil (r,z)
    v=[];f=[];k=len(prof)
    for i in range(n):
        a=i/n*TAU;v+=[(r*math.cos(a),r*math.sin(a),z) for r,z in prof]
    for i in range(n):
        for j in range(k-1):a=i*k+j;b=((i+1)%n)*k+j;f.append((a,b,b+1,a+1))
    e=bpy.data.meshes.new('b');e.from_pydata(v,[],f);o=bpy.data.objects.new('b',e);S.collection.objects.link(o);o.location=p
    bm=bmesh.new();bm.from_mesh(e);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(e);bm.free();return obj(o,m)
def kotak(p,s,m,bv=.05,rot=(0,0,0),seg=4):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p,rotation=rot);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False);o.data.materials.append(m)
    if bv:q=o.modifiers.new('b','BEVEL');q.width=bv;q.segments=seg
    for f in o.data.polygons:f.use_smooth=True
    return o
def kayu(gelap=False):
    m=bpy.data.materials.new('kayu');m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=N['Principled BSDF'];tc=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.35,3.2,1);t=N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=1.6;t.inputs['Detail'].default_value=9;t.inputs['Distortion'].default_value=1.4
    r=N.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(.20,.085,.03,1);r.color_ramp.elements[1].color=(.50,.26,.11,1);r.color_ramp.elements[0].position=.33;r.color_ramp.elements[1].position=.68
    L.new(tc.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],t.inputs[0]);L.new(t.outputs[0],r.inputs[0]);L.new(r.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.55;b.inputs['Specular IOR Level'].default_value=.25;return m
AIR=lambda c=(1,1,1),r=.0,b=1:bahan(c,r,1,1.33,byg=b)
KACA=lambda:bahan((.97,.99,1),.0,1,1.46)
# ---- latar
def dunia(c1,c2,k):
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;N=w.node_tree.nodes;L=w.node_tree.links;tc=N.new('ShaderNodeTexCoord');s=N.new('ShaderNodeSeparateXYZ');r=N.new('ShaderNodeValToRGB');r.color_ramp.elements[0].color=(*c1,1);r.color_ramp.elements[1].color=(*c2,1);r.color_ramp.elements[0].position=.0;r.color_ramp.elements[1].position=.6
    L.new(tc.outputs['Generated'],s.inputs[0]);L.new(s.outputs[2],r.inputs[0]);L.new(r.outputs[0],N['Background'].inputs[0]);N['Background'].inputs[1].default_value=k
def matahari(e,c,rot,ang=.08):
    l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=c;l.angle=ang;o=bpy.data.objects.new('s',l);o.rotation_euler=[math.radians(x) for x in rot];S.collection.objects.link(o)
def lampu(p,e,uk,c,ke):
    l=bpy.data.lights.new('a','AREA');l.energy=e;l.size=uk;l.color=c;o=bpy.data.objects.new('a',l);o.location=p;o.rotation_euler=(Vector(ke)-Vector(p)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o)
def dapur():
    for x in(-8.5,8.5):
        k=kotak((x,-1,4.5),(.1,9,9),bahan((1,1,1),.5,emis=1.1),0);k.visible_camera=False;k.visible_shadow=False;k.visible_diffuse=False
    dunia((.62,.70,.80),(.75,.88,1),.55);matahari(2.4,(1,.92,.80),(50,8,-42));lampu((-6,3,7),260,4,(1,1,1),(0,0,1.5));lampu((6,5,5),220,3,(.85,.93,1),(0,0,1.8))
    kotak((0,-5.5,-.25),(40,34,.5),kayu(),.06)
    kotak((0,16,3),(50,.3,24),bahan((.40,.60,.62),.8),0)            # dinding hijau kebiruan lembut
    j=bahan((.80,.93,1),.5,emis=.95);kotak((-3.6,15.7,5.2),(5.4,.1,7.4),j,0);p=bahan((.93,.90,.84),.5)
    for x in(-6.4,-3.6,-.8):kotak((x,15.5,5.2),(.28,.3,7.8),p,.03)
    for z in(1.4,5.2,9.0):kotak((-3.6,15.5,z),(5.9,.3,.28),p,.03)
    hj=bahan((.10,.36,.10),.7);putar([(0,0),(.75,0),(1.0,1.5),(.9,1.5),(0,1.4)],bahan((.78,.36,.20),.7),48,(4.3,12,0))
    for i in range(46):
        a=random.uniform(0,TAU);t=random.uniform(.2,1.15);bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,location=(4.3+math.cos(a)*t*1.2,12+math.sin(a)*t*1.2,2.0+random.uniform(0,2.4)));o=bpy.context.object;o.scale=(.55,.16,.24);o.rotation_euler=(random.uniform(-.6,.6),random.uniform(-1,1),a);obj(o,hj)
R0,R1,H,Z0=.84,1.09,3.35,.17      # jari-jari bawah/atas, tinggi, letak alas gelas di atas piring
rl=lambda z:R0+(R1-R0)*z/H
def piring():putar([(0,.05),(1.0,.05),(1.12,.0),(1.2,.02),(1.95,.20),(1.98,.235),(1.93,.25),(1.25,.11),(1.05,.10),(0,.10)],bahan((.93,.93,.92),.16,coat=.6),128)
def gelas(isi,es=True,tinggi=2.75):
    t=.05;putar([(0,0),(R0-.05,0),(R0,.05)]+[(rl(z),z) for z in(.6,1.4,2.3,H-.04)]+[(R1-.02,H),(R1-t+.02,H),(R1-t,H-.04)]+[(rl(z)-t,z) for z in(2.3,1.4,.6,.30)]+[(R0-t-.10,.22),(0,.22)],KACA(),128,(0,0,Z0))
    t=.048;putar([(0,.215),(R0-t-.11,.215),(rl(.30)-t,.31)]+[(rl(z)-t,z) for z in(.6,1.4,2.3,tinggi)]+[(0,tinggi)],isi,128,(0,0,Z0))
    if es:
        m=bahan((.96,.985,1),.04,1,1.31,noda=2.2);D=[(-.42,-.25,2.62,.3),(.36,-.32,2.70,.9),(.05,.42,2.66,.5),(-.36,.18,2.02,1.2),(.40,.16,2.05,.2),(-.02,-.42,1.92,.7)]
        for x,y,z,a in D:kotak((x,y,Z0+z),(.66,.66,.60),m,.10,(a*.5,a*.35,a*2),5)
tetes=None
def butir(P,m,k=.55):   # tetes air = bola gepeng yang menempel pada permukaan; P=[(titik, arah keluar, besar, molor)]
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12);b=bpy.context.object;obj(b,m);e=b.data;bpy.data.objects.remove(b)
    for p,n,r,s in P:
        o=bpy.data.objects.new('t',e);S.collection.objects.link(o);n=Vector(n).normalized();o.location=Vector(p)+n*r*.10;q=n.to_track_quat('Z','Y');o.rotation_euler=q.to_euler();o.scale=(r,r*s,r*k)
def embunGelas(m):
    P=[];ada=[];n=0
    for besar,jml in((.075,46),(.05,150),(.032,520),(.019,1300)):
        for _ in range(jml):
            a=random.uniform(-math.pi,0) if random.random()<.8 else random.uniform(0,math.pi);z=random.uniform(.12,2.85);r=besar*random.uniform(.75,1.25);x=(a*rl(z),z)
            if any((x[0]-u)**2+(x[1]-v)**2<(r+w)**2*1.05 for u,v,w in ada):continue
            ada.append((x[0],x[1],r));P.append(((rl(z)*math.cos(a),rl(z)*math.sin(a),Z0+z),(math.cos(a),math.sin(a),-.07),r,1.0 if besar<.05 else random.uniform(1.05,1.45)))
    butir(P,m)
def genangan(m):   # air bening di piring
    P=[]
    for i in range(15):
        a=-math.pi/2+random.uniform(-1.25,1.25);d=random.uniform(1.12,1.5);P.append(((d*math.cos(a),d*math.sin(a),.09+max(0,(d-1.2)*.22)),(0,-.1,1),random.uniform(.05,.13),random.uniform(.8,1.3)))
    P+=[((-.55,-1.16,.10),(0,0,1),.30,.45),((.35,-1.22,.10),(0,0,1),.36,.42)];butir(P,m,.22)
def daun(basah):
    hj=bpy.data.materials.new('d');hj.use_nodes=True;N=hj.node_tree.nodes;L=hj.node_tree.links;b=N['Principled BSDF'];b.inputs['Base Color'].default_value=(.07,.30,.05,1);b.inputs['Roughness'].default_value=.38;b.inputs['Subsurface Weight'].default_value=.15;b.inputs['Coat Weight'].default_value=.3
    ur=bahan((.22,.50,.14),.5);nx,ny=44,28
    def titik(u,v):     # u -1..1 panjang, v -1..1 lebar
        w=1.42*max(0,(1-abs(u)**2.3))**.8*(1-.18*u);x=u*3.0;y=v*w;z=.42*(1-u*u)+.30*abs(v)**1.5*(w/1.42)+.045*math.cos((abs(v)*2.2-u*6)*3.0)*abs(v)-.28*max(0,u)**2;return Vector((x,y,z))
    V=[titik(-1+2*i/nx,-1+2*j/ny) for i in range(nx+1) for j in range(ny+1)];F=[(i*(ny+1)+j,(i+1)*(ny+1)+j,(i+1)*(ny+1)+j+1,i*(ny+1)+j+1) for i in range(nx) for j in range(ny)]
    e=bpy.data.meshes.new('d');e.from_pydata(V,[],F);o=bpy.data.objects.new('d',e);S.collection.objects.link(o);obj(o,hj);q=o.modifiers.new('s','SOLIDIFY');q.thickness=.03;q.offset=-1
    G=bpy.data.objects.new('g',None);S.collection.objects.link(G);o.parent=G
    def garis(T,r):
        c=bpy.data.curves.new('k','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3;s=c.splines.new('POLY');s.points.add(len(T)-1)
        for i,t in enumerate(T):s.points[i].co=(*t,1)
        k=bpy.data.objects.new('k',c);S.collection.objects.link(k);c.materials.append(ur);k.parent=G
    garis([Vector((-4.6,0,-.5)),Vector((-3.7,0,-.1))]+[titik(u/20,0)+Vector((0,0,.0)) for u in range(-20,20)],.045)
    for i in range(-7,8):
        for sg in(-1,1):garis([titik(min(.97,i/9+t*.16*1.5),sg*t*.92)+Vector((0,0,.004)) for t in[j/8 for j in range(9)]],.014)
    if basah:
        P=[];ada=[]
        for besar,jml in((.17,9),(.10,34),(.055,120),(.03,260)):
            for _ in range(jml):
                u,v=random.uniform(-.9,.92),random.uniform(-.86,.86);p=titik(u,v);r=besar*random.uniform(.8,1.2)
                if any((p-q).length<(r+w)*1.1 for q,w in ada):continue
                a=titik(u+.01,v)-titik(u-.01,v);c=titik(u,v+.01)-titik(u,v-.01);n=a.cross(c).normalized();n=n if n.z>0 else -n;ada.append((p,r));P.append((p,n,r,1))
        m=AIR(b=.7);sb=set(bpy.data.objects);butir(P,m,.72)
        for t in set(bpy.data.objects)-sb:t.parent=G
    G.rotation_euler=(math.radians(33),math.radians(8),math.radians(24));G.location=(0,0,1.75);G.scale=(.86,)*3
    pagi=nama=='daunP';g2=bahan((.06,.22,.05) if pagi else (.03,.10,.09),.8)
    for i in range(110):   # semak kabur
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=8,location=(random.uniform(-10,10),random.uniform(10,20),random.uniform(-9,7)));o=bpy.context.object;s=random.uniform(1.0,2.4);o.scale=(s,s*.3,s*.6);o.rotation_euler=[random.uniform(-1,1) for _ in range(3)];obj(o,g2)
    if pagi:dunia((.45,.62,.42),(1,.86,.62),.75);matahari(4.2,(1,.82,.55),(58,0,-48));lampu((-4,-5,7),260,4,(1,.96,.88),(0,0,1.7))
    else:dunia((.02,.05,.10),(.05,.10,.26),.9);matahari(1.5,(.55,.70,1),(40,0,35));lampu((4,-4,8),260,3,(.55,.70,1),(0,0,1.7))
if nama.startswith('gelas'):
    dapur();piring()
    if nama=='gelasT':gelas(bahan((.86,.36,.07),.0,1,1.33),False,2.6)
    else:gelas(bahan((.93,.035,.05),.0,1,1.33) if nama=='gelasM' else AIR())
    if nama in('gelasB','gelasM'):embunGelas(AIR());genangan(AIR(b=.72))
elif nama.startswith('daun'):daun(nama=='daunP')
elif nama=='panci':
    dapur();bj=bahan((.72,.74,.77),.20,met=1);ht=bahan((.03,.03,.035),.5)
    kotak((0,.2,.18),(4.7,3.7,.36),bahan((.05,.055,.06),.25,coat=.5),.12);putar([(0,.40),(1.35,.40),(1.4,.37),(1.35,.36)],bahan((1,.16,.03),.4,emis=2.0),64,(0,.2,0))
    putar([(0,.46),(1.45,.46),(1.55,.55),(1.55,2.15),(1.62,2.18),(1.62,2.23),(1.50,2.23),(1.49,.60),(1.4,.53),(0,.53)],bj,128,(0,.2,0));putar([(0,.5),(1.488,.5),(1.488,1.85),(0,1.85)],bahan((.50,.76,.88),.06,coat=1),96,(0,.2,0))
    for s in(-1,1):kotak((s*1.88,.2,1.86),(.62,.62,.15),ht,.07)
    m=AIR()
    for i in range(34):
        a=random.uniform(0,TAU);d=random.uniform(0,1.35);r=random.uniform(.05,.15);bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=10,radius=r,location=(d*math.cos(a),.2+d*math.sin(a),1.86));obj(bpy.context.object,m)
elif nama=='cermin':
    dapur();ky=bahan((.60,.30,.12),.35,coat=.4);G=bpy.data.objects.new('g',None);S.collection.objects.link(G);sb=set(bpy.data.objects)
    putar([(1.60,-.10),(1.86,-.10),(1.90,0),(1.84,.11),(1.68,.12),(1.62,.05),(1.60,-.10)],ky,128);putar([(0,-.10),(1.64,-.10),(1.64,.04),(0,.04)],bahan((.86,.92,.96),.02,met=1),128)
    for o in set(bpy.data.objects)-sb:o.parent=G
    G.rotation_euler=(math.radians(84),0,0);G.location=(0,0,2.45);kotak((0,.05,.12),(2.3,1.1,.24),ky,.09);kotak((0,.12,.42),(.42,.24,.6),ky,.05)
# ---- kamera
c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);S.collection.objects.link(o);S.camera=o;el=math.radians(15);T=Vector((0,0,1.12));D=26;o.location=T+Vector((0,-math.cos(el),math.sin(el)))*D;o.rotation_euler=(T-o.location).to_track_quat('-Z','Y').to_euler()
c.sensor_fit='VERTICAL';c.angle=2*math.atan(6.99/D);c.dof.use_dof=True;c.dof.focus_distance=D-1.0;c.dof.aperture_fstop=.05 if not nama.startswith('daun') else .035;c.clip_end=300
S.render.engine='CYCLES';Y=S.cycles;Y.samples=72;Y.use_adaptive_sampling=True;Y.adaptive_threshold=.03;Y.use_denoising=True;Y.max_bounces=32;Y.transmission_bounces=32;Y.transparent_max_bounces=12;Y.caustics_reflective=False;Y.caustics_refractive=False;Y.sample_clamp_indirect=6
S.render.resolution_x=1620;S.render.resolution_y=2880;S.render.resolution_percentage=PCT;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.35
S.render.filepath=OUT+nama+'.png';bpy.ops.render.render(write_still=True)
