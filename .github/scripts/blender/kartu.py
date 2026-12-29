import bpy,sys,math,random
from mathutils import Vector
A=sys.argv[-1];random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def srgb(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in(0,2,4)];return [((x+.055)/1.055)**2.4 if x>.04 else x/12.92 for x in c]+[1]
M={}
def mat(h,r=.35,**k):
    key=(h,r,str(k))
    if key in M:return M[key]
    m=bpy.data.materials.new(h);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=srgb(h);b.inputs['Roughness'].default_value=r;b.inputs['Coat Weight'].default_value=k.get('coat',.3)
    b.inputs['Subsurface Weight'].default_value=k.get('sss',0);b.inputs['Transmission Weight'].default_value=k.get('tr',0);b.inputs['Metallic'].default_value=k.get('met',0)
    if k.get('em'):b.inputs['Emission Color'].default_value=srgb(h);b.inputs['Emission Strength'].default_value=k['em']
    M[key]=m;return m
def fin(o,m,bev=0,sm=True,sub=0):
    o.data.materials.clear();o.data.materials.append(m)
    if bev:
        x=o.modifiers.new('b','BEVEL');x.width=bev;x.segments=4
    if sub:
        x=o.modifiers.new('s','SUBSURF');x.levels=x.render_levels=sub
    if sm:
        for p in o.data.polygons:p.use_smooth=True
    return o
def kubus(p,s,h,bev=.06,rot=(0,0,0),r=.35):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p,rotation=rot);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return fin(o,mat(h,r),bev)
def bola(p,s,h,r=.3,rot=(0,0,0),**k):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=20,location=p,rotation=rot);o=bpy.context.object;o.scale=s if isinstance(s,tuple) else (s,)*3;return fin(o,mat(h,r,**k))
def tab(p,r,d,h,rot=(0,0,0),bev=.03,r2=None,ro=.35,v=48):
    if r2 is None:bpy.ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=d,location=p,rotation=rot)
    else:bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r2,depth=d,location=p,rotation=rot)
    return fin(bpy.context.object,mat(h,ro),bev)
def torus(p,R,r,h,rot=(0,0,0),ro=.4):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=p,rotation=rot,major_segments=64);return fin(bpy.context.object,mat(h,ro))
def kurva(pts,r,h,ro=.4,met=0):
    c=bpy.data.curves.new('k','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;c.resolution_u=16;s=c.splines.new('NURBS');s.points.add(len(pts)-1)
    for q,p in zip(s.points,pts):q.co=(*p,1)
    s.use_endpoint_u=True;s.order_u=3;o=bpy.data.objects.new('k',c);S.collection.objects.link(o);c.materials.append(mat(h,ro,met=met));return o
def pohon(x,y,z,s,h='#4FAE4B'):
    tab((x,y,z+.5*s),.12*s,1*s,'#8A5A34',bev=0)
    for dx,dy,dz,q in((0,0,1.5,.75),(.5,.1,1.2,.5),(-.5,.05,1.25,.52),(.1,-.2,2,.5)):bola((x+dx*s,y+dy*s,z+dz*s),q*s,h,.8)
def bunga(x,y,z,s,h):
    kurva([(x,y,z),(x+.02,y,z+.35*s),(x,y,z+.5*s)],.02*s,'#3E9A3E')
    for k in range(6):
        a=k*math.pi/3;bola((x+math.cos(a)*.13*s,y-.02,z+.5*s+math.sin(a)*.13*s),(.1*s,.04*s,.1*s),h,.6)
    bola((x,y-.04*s,z+.5*s),.07*s,'#FFD23F',.5)
def awan(x,y,z,s):
    for dx,dz,q in((0,0,.8),(.8,-.1,.6),(-.8,-.12,.58),(.35,.35,.55),(-.35,.28,.5)):bola((x+dx*s,y,z+dz*s),q*s,'#FFFFFF',1,sss=.0)
def teratai(x,y,z,s,rot=0,h='#5FB84A'):
    v=[(0,0,0)];n=48;gap=.36
    for i in range(n+1):
        a=gap/2+i*(2*math.pi-gap)/n;v.append((math.cos(a),math.sin(a),0.03*math.sin(a*6)))
    f=[(0,i,i+1) for i in range(1,n+1)];m=bpy.data.meshes.new('d');m.from_pydata(v,[],f);o=bpy.data.objects.new('d',m);S.collection.objects.link(o);o.location=(x,y,z);o.scale=(s,s,s);o.rotation_euler=(0,0,rot);x_=o.modifiers.new('t','SOLIDIFY');x_.thickness=.07;m.materials.append(mat(h,.35))
    for k in range(9):
        a=rot+gap+k*(2*math.pi-gap*2)/8;kurva([(x,y,z+.045),(x+math.cos(a)*s*.85,y+math.sin(a)*s*.85,z+.05)],.012*s,'#8FD67A')
def lotus(x,y,z,s):
    for ring,(n,t,l,c) in enumerate(((10,1.15,.62,'#FF8FC0'),(9,.75,.58,'#FFA9CF'),(7,.38,.5,'#FFC7E0'))):
        for k in range(n):
            a=k*2*math.pi/n+ring*.3;d=Vector((math.cos(a)*math.sin(t),math.sin(a)*math.sin(t),math.cos(t)));o=bola((x+d.x*l*s*.55,y+d.y*l*s*.55,z+.1*s+d.z*l*s*.55),(.17*s,.05*s,.36*s),c,.45,sss=.2);o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    tab((x,y,z+.28*s),.13*s,.16*s,'#FFD84D',bev=.02)
def air(h1,h2,z=0,uk=60,amp=.18):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=2,y_subdivisions=2,size=uk,location=(0,10,z));o=bpy.context.object;m=bpy.data.materials.new('air');m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;b=N['Principled BSDF'];b.inputs['Roughness'].default_value=.06;b.inputs['Coat Weight'].default_value=.5
    t=N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=2.4 if amp<.3 else 1.4;t.inputs['Detail'].default_value=3;mp=N.new('ShaderNodeMapping');tc=N.new('ShaderNodeTexCoord');mp.inputs['Scale'].default_value=(.5,1.3,1);L.new(tc.outputs['Object'],mp.inputs[0]);L.new(mp.outputs[0],t.inputs[0]);bu=N.new('ShaderNodeBump');bu.inputs['Strength'].default_value=amp;bu.inputs['Distance'].default_value=.4;L.new(t.outputs[0],bu.inputs['Height']);L.new(bu.outputs[0],b.inputs['Normal'])
    rp=N.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].color=srgb(h1);rp.color_ramp.elements[1].color=srgb(h2);rp.color_ramp.elements[0].position=.35;rp.color_ramp.elements[1].position=.7;L.new(t.outputs[0],rp.inputs[0]);L.new(rp.outputs[0],b.inputs['Base Color']);o.data.materials.append(m);return o
def bukit(x,y,z,s,h):bola((x,y,z),s,h,.95)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;N=w.node_tree.nodes;L=w.node_tree.links
tc=N.new('ShaderNodeTexCoord');sp=N.new('ShaderNodeSeparateXYZ');rp=N.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].color=srgb('#CFEFFF');rp.color_ramp.elements[1].color=srgb('#3AA6FF');rp.color_ramp.elements[0].position=.02;rp.color_ramp.elements[1].position=.34
L.new(tc.outputs['Generated'],sp.inputs[0]);L.new(sp.outputs[2],rp.inputs[0]);L.new(rp.outputs[0],N['Background'].inputs[0]);N['Background'].inputs[1].default_value=1.15
sl=bpy.data.lights.new('s','SUN');sl.energy=4.2;sl.angle=.06;sl.color=(1,.94,.84);so=bpy.data.objects.new('s',sl);so.rotation_euler=(math.radians(48),math.radians(12),math.radians(-38));S.collection.objects.link(so)
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co
def lihat(p,t,f):co.location=p;co.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();cam.lens=f
def percik(x,y,z,n,s):
    for k in range(n):
        a=random.uniform(0,6.28);q=random.uniform(.2,1);bola((x+math.cos(a)*q*s,y+math.sin(a)*q*s*.6,z+random.uniform(.05,1)*s*(1.2-q)),random.uniform(.02,.06)*s,'#EAF8FF',.05)

FT=bpy.data.fonts.load('/tmp/bl/fredoka.ttf')
def teks(t,p,uk,h,rot=(math.pi/2,0,0),tb=.08,bev=.025,ro=.3,em=0):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.font=FT;c.size=uk;c.extrude=tb;c.bevel_depth=bev;c.bevel_resolution=3;c.offset=-bev*.75;c.align_x='CENTER';c.align_y='CENTER';o=bpy.data.objects.new('t',c);S.collection.objects.link(o);o.location=p;o.rotation_euler=rot;c.materials.append(mat(h,ro,em=em) if em else mat(h,ro));return o
def grup(f,p=(0,0,0),r=(0,0,0),s=1):
    e=bpy.data.objects.new('g',None);S.collection.objects.link(e);b=set(bpy.data.objects);f()
    for o in set(bpy.data.objects)-b:
        if o.parent is None:o.parent=e
    e.location=p;e.rotation_euler=r;e.scale=(s,)*3;return e
def lampu(p,t,uk,w,h='#FFFFFF'):
    l=bpy.data.lights.new('a','AREA');l.size=uk;l.energy=w;l.color=srgb(h)[:3];o=bpy.data.objects.new('a',l);S.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler()
def studio(h,w_=.75,r=.6):
    pr=[(-14,0)]+[(5+2.6*math.sin(a),2.6-2.6*math.cos(a)) for a in [i*math.pi/2/14 for i in range(15)]]+[(7.6,16)]
    v=[];f=[]
    for x in(-22,22):
        for y,z in pr:v.append((x,y,z))
    n=len(pr)
    for i in range(n-1):f.append((i,i+1,n+i+1,n+i))
    m=bpy.data.meshes.new('s');m.from_pydata(v,[],f);o=bpy.data.objects.new('s',m);S.collection.objects.link(o);fin(o,mat(h,r,coat=0))
    sl.energy=2.3;N['Background'].inputs[1].default_value=w_*.72;L.new(N['Separate XYZ'].outputs[2],rp.inputs[0]);rp.color_ramp.elements[0].color=(.9,.93,1,1);rp.color_ramp.elements[1].color=(1,1,1,1)
def bintang(p,r,h='#FFD23F',rot=(math.pi/2,0,0),tb=.09,q=.5):
    v=[];n=10
    for z in(-tb,tb):
        for i in range(n):
            a=math.pi/2+i*math.pi/5;k=r if i%2==0 else r*q;v.append((math.cos(a)*k,math.sin(a)*k,z))
    f=[list(range(n))[::-1],list(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)];m=bpy.data.meshes.new('b');m.from_pydata(v,[],f);o=bpy.data.objects.new('b',m);S.collection.objects.link(o);o.location=p;o.rotation_euler=rot;return fin(o,mat(h,.25),.05,False)
def konfeti(n,x,y,z,seed=1):
    R=random.Random(seed)
    for k in range(n):
        o=kubus((R.uniform(*x),R.uniform(*y),R.uniform(*z)),(R.uniform(.1,.2),R.uniform(.06,.11),.02),R.choice(['#FF5A5F','#FFC23D','#3FA9F5','#5FCE6A','#C77DFF','#FF93C4']),.005,(R.uniform(0,3),R.uniform(0,3),R.uniform(0,3)))
WR={'oyen':('#FF9A3D','#D86F16'),'koko':('#5FCE6A','#3A9A48'),'kiki':('#FF93C4','#D9609A'),'piyik':('#FFD23F','#DBA011'),'biru':('#3D8BFF','#1F5FC9')}
def robot(jn,p,r=0,s=1,kaki=(0,0),tgn=(.4,.4),siku=(.3,.3),miring=0,lampu_='#7CF2F0',tgs=(0,0),dongak=0):
    """robot tanpa wajah, menghadap -y. kaki/tgn = ayunan (rad) kiri,kanan; tgs = angkat ke samping"""
    c,d=WR[jn];AB='#9AA3BD'
    def f():
        def bad():
            kubus((0,0,.78),(.62,.46,.6),c,.16);kubus((0,-.225,.8),(.36,.06,.28),'#FFF6E0',.05);bola((-.08,-.265,.8),.045,'#FF5A5F',.2);bola((.08,-.265,.8),.045,'#4CD98A',.2)
            kubus((0,.27,.82),(.4,.16,.44),AB,.06);
            for x in(-.1,.1):tab((x,.3,.56),.07,.14,'#5B6380',bev=.02)
        bad()
        for sd,a in((-1,kaki[0]),(1,kaki[1])):
            hx=sd*.17;lt=(hx,-math.sin(a)*.24,.52-math.cos(a)*.24);b=a-(.9 if a<-.1 else .15 if a>.1 else 0);ka=(hx,lt[1]-math.sin(b)*.22,lt[2]-math.cos(b)*.22);kurva([(hx,0,.54),lt,ka],.075,AB);o=kubus((ka[0],ka[1]-.06*math.cos(b),ka[2]-.03),(.22,.34,.15),d,.06,(-b if a<-.1 else -a*.6,0,0))
        for sd,a,k,q in((-1,tgn[0],siku[0],tgs[0]),(1,tgn[1],siku[1],tgs[1])):
            sx=sd*.34;e=(sx+sd*(.07+math.sin(q)*.24),-math.sin(a)*.25*math.cos(q),.98-math.cos(a)*math.cos(q)*.25+ (0 if q<1.6 else 0));b=a+k;h_=(e[0]+sd*math.sin(q)*.22,e[1]-math.sin(b)*.22*max(.2,abs(math.cos(q))),e[2]-math.cos(b)*math.cos(q)*.22);kurva([(sx,0,.98),e,h_],.065,AB);bola((sx,0,.98),.1,d);bola(h_,.115,d)
        z=1.42;b0=set(bpy.data.objects)
        if jn=='oyen':
            v=bola((0,0,z),(.42,.4,.36),c);tab((0,0,z+.27),.36,.4,c,bev=.02,r2=.1);tab((0,0,z+.52),.115,.2,'#FF5A5F',bev=.02,r2=.02)
            for sd in(-1,1):kubus((sd*.44,.05,z-.16),(.1,.3,.3),d,.04,(0,sd*.35,0))
        elif jn in('koko','biru'):
            kubus((0,0,z),(.84,.68,.66),c,.13);tab((0,0,z+.42),.03,.22,'#5B6380');bola((0,0,z+.56),.08,'#FF5A5F',.2,em=.6)
            for sd in(-1,1):tab((sd*.45,0,z),.15,.1,d,(0,math.pi/2,0),.03)
        elif jn=='kiki':
            bola((0,0,z),(.44,.4,.38),c)
            for sd in(-1,1):kurva([(sd*.2,0,z+.3),(sd*.26,0,z+.46),(sd*.36,0,z+.58)],.028,'#5B6380');bola((sd*.37,0,z+.6),.085,d);tab((sd*.44,0,z),.14,.1,d,(0,math.pi/2,0),.03)
        else:
            bola((0,0,z+.03),(.43,.41,.41),c);tab((0,0,z-.32),.3,.1,d,bev=.03);tab((0,0,z+.46),.1,.08,d,bev=.02)
        o=kubus((0,-.3,z-.01),(.62,.24,.32),'#1D2340',.11,r=.08);kubus((.04,-.425,z-.01),(.26,.02,.05),lampu_,.01).data.materials[0]=mat(lampu_,.3,em=3.5)
        if dongak:
            e2=bpy.data.objects.new('h',None);S.collection.objects.link(e2)
            for o in set(bpy.data.objects)-b0-{e2}:
                o.parent=e2;o.location.z-=1.14
            e2.location=(0,-.06*dongak,1.14+.04);e2.rotation_euler=(-dongak,0,0)
    return grup(f,p,(miring,0,r),s)
def panggung(p,r,t,h,h2):
    tab((p[0],p[1],p[2]+t/2),r,t,h,bev=.06,v=96);torus((p[0],p[1],p[2]+t),r*.93,.045,h2)
def kotaktanya(p,s=1,rot=(0,0,0),h='#FFC23D',t='?'):
    def f():
        kubus((0,0,0),(1,1,1),h,.12);teks(t,(0,-.5,-.02),.78,'#FFFFFF');
        for x in(-.36,.36):
            for z in(-.36,.36):bola((x,-.5,z),.05,'#B87400')
    return grup(f,p,rot,s)
def luar(h='#7FCF58'):
    bpy.ops.mesh.primitive_plane_add(size=90,location=(0,20,0));fin(bpy.context.object,mat(h,.95,coat=0),sm=False);bukit(-8,20,-1.5,(8,3,4),'#8FD66F');bukit(6,21,-1.5,(9,3,4.8),'#74C45A')
    for x,y,s_ in((-7.5,11,1.5),(-5,13.5,1.2),(6.3,12.5,1.4),(8.6,10.5,1.6),(2.6,15,1.1),(-1.6,15.5,1)):pohon(x,y,0,s_,random.choice(['#4FAE4B','#3E9C48','#63BE55']))
    awan(-5.5,28,9.6,1.3);awan(5,28,10.6,1.5)
def bendera(p,h,s=1):
    tab((p[0],p[1],p[2]+1.1*s),.045*s,2.2*s,'#E8ECF6');bola((p[0],p[1],p[2]+2.22*s),.08*s,'#FFC23D');kubus((p[0]+.42*s,p[1],p[2]+1.85*s),(.8*s,.04,.55*s),h,.02)
def catur(p,nx,ny,q,rot=(0,0,0)):
    def f():
        for i in range(nx):
            for j in range(ny):kubus(((i-nx/2+.5)*q,(j-ny/2+.5)*q,0),(q,q,.03),'#FFFFFF' if (i+j)%2 else '#1D2340',.002)
    grup(f,p,rot)
if A=='katak':
    air('#1C7FB8','#3FB6E8');lihat((0,-7.0,3.5),(0,.7,.75),37);bukit(-6,15,-1.6,(6,3,3.4),'#7CCB5C');bukit(5,16,-1.6,(7,3,3.9),'#69BC52');bukit(0,18,-1.5,(9,3,3),'#8FD66F')
    for x,y,s_ in((-6,10.5,1.4),(-3.6,12,1.2),(4.4,11.5,1.4),(7,10,1.6),(1.2,13,1.1)):pohon(x,y,0,s_,random.choice(['#4FAE4B','#3E9C48','#63BE55']))
    for x in range(-9,10):bola((x*.95,9+random.random(),0),(.7,.5,.55+random.random()*.3),random.choice(['#4FAE4B','#5DBB50']),.9)
    for x,y in((-3.7,1.6),(-4,1.1),(3.9,2.3),(4.2,1.8)):kurva([(x,y,-.2),(x+.05,y,1.4),(x+.12,y,2.3)],.035,'#4E9A3E');tab((x+.1,y,2.2),.1,.55,'#8A5228',bev=.05)
    for (x,y,s_,ro),t,h in zip(((-2.0,.55,1,2.4),(.05,1.5,1,.8),(2.1,.65,1,1.2)),'ABC',('#FF5A5F','#FFC23D','#3FA9F5')):
        teratai(x,y,.05,s_,ro,'#5FB84A');tab((x,y,.18),.52,.2,h,bev=.06);teks(t,(x,y,.31),.72,'#FFFFFF',(math.radians(20),0,0),.03)
    teratai(-.35,-1.75,.05,1.12,2,'#54AE45');lotus(2.75,-1.75,.02,1.1);lotus(-3.0,-1.3,.02,.85);percik(-.35,-1.5,.08,30,.7)
    robot('oyen',(-1.0,-.85,1.15),math.radians(198),.98,(-.9,.5),(2.5,2.3),(.3,.3),.12,tgs=(.5,.5));awan(-4.5,22,7.5,1.1);awan(4.8,22,8.4,1.2)
elif A=='lompat':
    luar();lihat((-.1,-8.8,3.0),(.1,.4,1.8),33.5)
    def tn(x,w_,h,y=0):
        kubus((x,y,h/2-.15),(w_,2,h+.3),'#B06F3E',.05,r=.9);kubus((x,y,h+.02),(w_+.08,2.08,.26),'#6CC84F',.08,r=.9)
        for k in range(int(w_*2)):kubus((x-w_/2+.3+k*.5,y-1.0,h*.45+(k%2)*.25-.1),(.24,.06,.13),'#8E5529',.02,r=.9)
    tn(-3.4,2.6,.55);tn(0,1.6,.95);tn(3.4,2.8,1.45)
    kotaktanya((.0,0,3.3),.82);kotaktanya((-3.7,.5,2.9),.6,(0,0,.2),'#F28C28','!')
    robot('koko',(-1.35,-.1,1.75),math.radians(62),1.02,(-.95,.8),(2.7,1.7),(.2,.5),0,tgs=(.2,.2))
    for x,z in((-2.55,1.7),(1.35,2.35),(1.95,2.65),(2.6,2.75)):
        tab((x,-.2,z),.24,.09,'#FFC23D',(math.pi/2,0,.25),.03);tab((x,-.25,z),.15,.06,'#FFE27A',(math.pi/2,0,.25),.02)
    bendera((4.1,.1,1.55),'#FF5A5F',.95)
    def pt():kubus((0,0,.22),(.9,.6,.45),'#A9632C',.05);o=tab((0,0,.45),.3,.9,'#C27A3A',(0,math.pi/2,0),.04);kubus((0,-.31,.38),(.18,.06,.24),'#FFC23D',.03);[kubus((x,0,.24),(.09,.63,.5),'#FFC23D',.02) for x in(-.36,.36)]
    grup(pt,(2.9,-.35,1.58),(0,0,-.2));[bunga(x,-1.7-random.random(),0,.9,h) for x,h in((-1.7,'#FF8FC0'),(1.6,'#FFFFFF'),(-4.2,'#FF7A5C'),(4.6,'#C79BFF'),(.4,'#FF8FC0'))]
elif A=='lari':
    luar();lihat((.2,-7.8,2.9),(0,1.6,1.15),35);kubus((0,9,.02),(7.4,40,.04),'#E8693F',.001,r=.9)
    for x in(-3.6,-1.2,1.2,3.6):kubus((x,9,.05),(.1,40,.03),'#FFFFFF',.001)
    for sd in(-1,1):
        tab((sd*3.9,7,1.9),.24,3.8,'#3D8BFF');[tab((sd*3.9,7,z),.26,.4,'#FFC23D') for z in(.7,1.7,2.7)];bola((sd*3.9,7,3.95),.34,'#FF5A5F')
    kubus((0,7,3.5),(7.6,.22,.95),'#FFFFFF',.06);teks('FINIS',(0,6.84,3.47),1.02,'#E8323C',tb=.04,bev=.015);catur((0,6.2,.07),18,3,.4)
    robot('kiki',(-1.9,.2,.16),math.radians(8),1.12,(-1.05,.85),(1.0,-.9),(1.2,1.0),.16);robot('oyen',(0.25,-1.5,.2),math.radians(-4),1.12,(.9,-1.05),(-.95,1.0),(1.0,1.2),.16);robot('koko',(2.45,1.7,.14),math.radians(-8),1.12,(-1.0,.8),(1.0,-.9),(1.2,1.0),.16)
    for x,y in((-1.4,1.3),(.7,-.4),(2.9,2.8)):
        for k in range(4):bola((x+random.uniform(-.3,.3),y+k*.18,.14+random.random()*.16),.11+random.random()*.1,'#FFFFFF',1)
    for x,y in((-4.4,2),(4.5,3.4),(-4.6,-.6)):tab((x,y,.45),.3,.9,'#FF7A1A',r2=.06);tab((x,y,.5),.2,.2,'#FFFFFF',r2=.15);kubus((x,y,.04),(.72,.72,.08),'#FF7A1A',.02)
elif A=='zona':
    studio('#5B6CF0');lihat((0,-9.2,4.2),(0,.2,1.15),41);lampu((-5,-5,8),(0,0,0),5,520);lampu((6,-3,6),(0,0,0),4,260,'#C9D4FF')
    for x,t,h in((-3.0,'A','#FF5A9E'),(0,'B','#FFC23D'),(3.0,'C','#35D0F5')):
        tab((x,1.4,.14),1.3,.28,'#E8ECF6',bev=.08,v=96);tab((x,1.4,.3),1.12,.08,h,bev=.03,v=96);o=torus((x,1.4,.36),1.05,.05,h);o.data.materials[0]=mat(h,.4,em=3);teks(t,(x,1.4,1.75),1.9,h,tb=.16,bev=.05)
        for k in range(7):bola((x+random.uniform(-.9,.9),1.4+random.uniform(-.5,.5),random.uniform(.6,3)),.05+random.random()*.05,h,.3,em=2)
    robot('biru',(-1.55,-1.5,.05),math.radians(160),1.15,(-1.0,.9),(1.1,-.9),(1.0,1.0),.16);robot('kiki',(1.65,-1.2,.05),math.radians(205),1.05,(.8,-.95),(-.9,1.0),(1.0,1.0),.14);bintang((3.2,-1.9,.35),.34,'#FFD23F',(.3,0,.4))
elif A=='kelompok':
    studio('#FFD9A8');lihat((0,-8.6,4.0),(0,.2,1.35),38);lampu((-5,-5,8),(0,0,0),5,430);lampu((6,-3,6),(0,0,1),4,180,'#FFE7C9')
    def krj(h,h2):
        def f():
            for k in range(6):torus((0,0,.16+k*.2),1.02+k*.055,.13,h if k%2 else h2,ro=.55)
            tab((0,0,.1),1.05,.2,h2,bev=.05);torus((0,0,1.32),1.36,.13,h2,ro=.5)
            for sd in(-1,1):kurva([(sd*1.36,-.3,1.3),(sd*1.85,-.3,1.55),(sd*1.85,.3,1.55),(sd*1.36,.3,1.3)],.09,h2)
        return f
    grup(krj('#FF9A3D','#E8741A'),(-2.15,.2,0));grup(krj('#4FA9FF','#1F78DC'),(2.15,.2,0))
    for x,y,z,h in((-2.7,0,1.3,'#FF5A5F'),(-1.9,-.25,1.35,'#FFC23D'),(-2.3,.6,1.45,'#5FCE6A'),(-1.55,.4,1.35,'#C77DFF')):bola((x,y,z),.42,h,.15,coat=1)
    for x,y,z,h,q in((1.6,-.1,1.35,'#5FCE6A',.4),(2.45,-.2,1.4,'#FF93C4',.9),(2.15,.55,1.5,'#FFC23D',.2),(2.95,.35,1.35,'#FF7A5C',.6)):kubus((x,y,z),(.68,)*3,h,.1,(.3,.2,q))
    bola((-1.5,-.4,2.85),.42,'#3FA9F5',.15,coat=1);bola((-2.75,.1,3.35),.42,'#FF93C4',.15,coat=1);kubus((1.6,-.3,2.9),(.68,)*3,'#C77DFF',.1,(.5,.3,.5));kubus((2.8,.1,3.3),(.68,)*3,'#FF5A5F',.1,(.2,.5,.8));kubus((.05,-.6,2.2),(.62,)*3,'#FFC23D',.1,(.6,.2,.3))
elif A=='kuis':
    studio('#5A34C9');lihat((0,-9.4,3.6),(0,.3,1.6),37);lampu((-5,-6,8),(0,0,1),4,480,'#FFF1D8');lampu((6,-4,6),(0,0,1),4,260,'#C9B8FF');lampu((0,4,7),(0,1,1),3,320,'#FF9ACB')
    panggung((0,1.2,0),3.4,.4,'#7A55F0','#FFC23D');panggung((0,1.2,.4),2.3,.35,'#9B7BFF','#FFE27A');teks('?',(0,1.2,2.45),3.5,'#FFC23D',tb=.28,bev=.09,ro=.2)
    for i,(t,h) in enumerate(zip('ABCD',('#FF5A5F','#3FA9F5','#FFB020','#4CC36A'))):
        def tb_(t=t,h=h):tab((0,0,.16),.8,.32,'#E8ECF6',bev=.08,v=72);tab((0,0,.42),.65,.36,h,bev=.12,v=72);teks(t,(0,0,.62),.95,'#FFFFFF',(0,0,0),.03,.02)
        grup(tb_,(-2.7+i*1.8,-2.1,.2),(math.radians(38),0,0))
    for x,z,r_ in((-3,3.1,.4),(3.1,3.4,.45),(-2.1,4.2,.28),(2.2,2.2,.26)):bintang((x,1.6,z),r_,'#FFE27A',(math.pi/2,random.uniform(-.4,.4),random.uniform(-.4,.4)))
    konfeti(46,(-4.6,4.6),(-.5,3),(1.6,5))
elif A=='benarsalah':
    studio('#8FE0D0');lihat((0,-8.8,3.7),(0,.1,1.25),38);lampu((-5,-5,8),(0,0,0),5,430);lampu((6,-3,6),(0,0,1),4,200,'#E0F4FF')
    for x,h,h2 in((-1.95,'#35C464','#1E8F45'),(1.95,'#FF5A5F','#C22F3A')):
        def f(h=h,h2=h2,b=x<0):
            kubus((0,.12,0),(2.9,.5,2.9),h2,.35);kubus((0,-.14,.04),(2.75,.5,2.75),h,.33)
            if b:kubus((-.42,-.5,-.18),(.42,.3,1.0),'#FFFFFF',.12,(0,math.radians(-45),0));kubus((.28,-.515,.12),(.42,.3,1.85),'#FFFFFF',.12,(0,math.radians(42),0))
            else:[kubus((0,-.5-.0003*(q+45),.04),(.44,.3,2.0),'#FFFFFF',.12,(0,math.radians(q),0)) for q in(45,-45)]
        grup(f,(x,.3,1.62),(math.radians(-10),0,math.radians(8 if x<0 else -8)))
    for x,y,z,r_ in((-3.2,-1.5,.36,.38),(3.2,-1.5,.36,.38),(0,-1.7,.32,.34)):bintang((x,y,z),r_,'#FFC23D',(math.radians(70),0,random.uniform(-.3,.3)))
    konfeti(16,(-4.5,4.5),(-.4,2),(3,4.4),3)
elif A=='buah':
    studio('#FF9DB4');lihat((0,-8.6,3.5),(0,0,1.75),38);lampu((-5,-5,8),(0,0,0),5,430);lampu((6,-3,6),(0,0,1),4,200,'#FFF0E0')
    def iris(r,kl,pt,is_,sg=False,bj=0):
        def f():
            bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32);o=bpy.context.object
            import bmesh
            bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,0),plane_no=(0,-1,0),clear_outer=True);bm.to_mesh(o.data);bm.free();o.scale=(r,)*3;fin(o,mat(kl,.35))
            tab((0,-.01,0),r*.99,.04,pt,(math.pi/2,0,0),.01,v=64);tab((0,-.03,0),r*.87,.05,is_,(math.pi/2,0,0),.01,v=64)
            if sg:
                for k in range(8):
                    a=k*math.pi/4;kubus((math.cos(a)*r*.44,-.06,math.sin(a)*r*.44),(r*.86,.02,.035),pt,.005,(0,-a,0))
            for k in range(bj):
                a=k*2*math.pi/bj;q=r*(.55 if k%2 else .36);bola((math.cos(a)*q,-.07,math.sin(a)*q),(.05,.02,.085),'#2B1B12',.3,(0,math.pi/2-a,0))
        return f
    grup(iris(1.25,'#2F9E44','#EAF8D8','#FF4B5C',bj=12),(-1.55,.2,2.35),(math.radians(-14),math.radians(-18),math.radians(14)));grup(iris(1.25,'#2F9E44','#EAF8D8','#FF4B5C',bj=12),(-1.15,.9,.95),(math.radians(-60),math.radians(20),math.radians(-20)))
    grup(iris(.92,'#FF8A1F','#FFF1D0','#FFB03A',True),(1.45,-.3,3.0),(math.radians(-12),.3,math.radians(-16)));grup(iris(.92,'#FF8A1F','#FFF1D0','#FFB03A',True),(2.35,.2,1.55),(math.radians(-25),-.5,math.radians(-30)))
    def apel():
        bola((0,0,0),(.78,.78,.72),'#E8323C',.18,coat=1);bola((0,0,.66),(.2,.2,.1),'#A81F28',.5);kurva([(0,0,.6),(.05,0,.85),(.16,0,1.05)],.045,'#6B4423');bola((.32,0,.98),(.26,.1,.07),'#5FCE6A',.4,(0,-.4,0))
    grup(apel,(.55,-1.3,.74),(0,.12,0));
    for k in range(34):
        t=random.random();bola((-1.6+3.4*t+random.uniform(-.7,.7),-.5+random.uniform(-.5,.5),2.4+random.uniform(-1.5,1.6)),random.uniform(.03,.1),random.choice(['#FF4B5C','#FFB03A']),.08)
elif A=='memori':
    studio('#B79BFF');lihat((0,-7.8,5.6),(0,.15,.55),38);lampu((-5,-5,8),(0,0,0),5,430);lampu((6,-3,6),(0,0,1),4,180,'#F0E6FF')
    def kartu(p,rot,buka,ik=None):
        def f():
            kubus((0,0,0),(1.5,2.0,.1),'#FFFFFF',.05)
            if buka:kubus((0,0,.05),(1.3,1.8,.04),'#FFF3CF',.02);ik()
            else:kubus((0,0,.05),(1.3,1.8,.04),'#6A46E8',.02);kubus((0,0,.08),(.62,.62,.03),'#8E6BFF',.02,(0,0,math.pi/4));teks('?',(0,0,.11),.95,'#FFE27A',(0,0,0),.02,.015)
        grup(f,p,rot)
    st=lambda:bintang((0,0,.16),.52,'#FFB020',(0,0,0),.07)
    for i in range(4):
        for j in range(2):
            x=-2.7+i*1.8;y=-1.0+j*2.4
            if (i,j) in((1,0),(2,1)):kartu((x,y,.5),(math.radians(16),0,.05 if i==1 else -.06),True,st)
            else:kartu((x,y,.06),(0,0,random.uniform(-.04,.04)),False)
    for k in range(12):bola((random.uniform(-3,3),random.uniform(-1,2),random.uniform(1.2,2.4)),.04+random.random()*.05,'#FFE27A',.3,em=2)
elif A=='susun':
    studio('#9ED8FF');lihat((-.3,-8.4,3.6),(0,.2,1.15),38);lampu((-5,-5,8),(0,0,0),5,430);lampu((6,-3,6),(0,0,1),4,200,'#FFF0DC')
    def balok(t,h,p,rot=(0,0,0),s_=1.42):
        def f():
            kubus((0,0,0),(1,1,1),'#E9BE82',.09,r=.6)
            for q in(((0,-.5,0),(.76,.05,.76)),((0,0,.5),(.76,.76,.05)),((.5,0,0),(.05,.76,.76))):kubus(q[0],q[1],h,.02)
            teks(t,(0,-.54,-.01),.68,'#FFFFFF',tb=.03,bev=.018)
        grup(f,p,rot,s_)
    for i,(t,h) in enumerate(zip('JELA',('#FF5A5F','#FFB020','#4CC36A','#3FA9F5'))):balok(t,h,(-3.3+i*1.58,.2,.71),(0,0,random.uniform(-.07,.07)))
    balok('S','#B06BFF',(3.15,.1,1.75),(.12,-.3,-.16));torus((3.05,.2,.03),.75,.04,'#FFFFFF')
    balok('?','#FF93C4',(-2.3,2.6,.71),(0,0,.5),1.3)
    def pensil():tab((0,0,0),.13,2.4,'#FFC23D',(0,math.pi/2,0),.02,v=6);tab((1.36,0,0),.13,.34,'#F2D3A4',(0,math.pi/2,0),0,.03,v=6);tab((1.5,0,0),.045,.1,'#2B304F',(0,math.pi/2,0),0,.004);tab((-1.26,0,0),.135,.16,'#C9CDD8',(0,math.pi/2,0));tab((-1.4,0,0),.13,.18,'#FF93A8',(0,math.pi/2,0),.04)
    grup(pensil,(-.6,-1.8,.14),(0,0,.22))
elif A=='urut':
    studio('#FFC98F');lihat((0,-9,3.9),(0,.3,1.55),38);lampu((-5,-5,8),(0,0,0),5,430);lampu((6,-3,6),(0,0,1),4,200,'#FFF0DC')
    for i,h in enumerate(('#3FA9F5','#4CC36A','#FFB020','#FF5A5F')):
        x=-2.7+i*1.72;H=.8+i*.72;kubus((x,.5,H/2),(1.55,1.5,H),h,.12);teks(str(i+1),(x,-.27,H/2),.95 if i else .72,'#FFFFFF',tb=.05)
    robot('piyik',(2.46,.45,2.98),math.radians(-14),.92,(0,0),(2.9,2.8),(.1,.1),0,tgs=(.45,.45));bintang((-2.7,.4,1.35),.38,'#FFE27A');kurva([(-3.4,-1.1,1.6),(-1.5,-1.1,2.75),(.6,-1.1,3.5)],.07,'#FFFFFF');tab((.85,-1.1,3.6),.2,.4,'#FFFFFF',(0,math.radians(68),0),.01,.01);konfeti(20,(-1,4.4),(-.3,1.8),(3.8,5.2),5)
elif A=='tembak':
    luar();lihat((0,-8.2,2.7),(0,.6,1.85),37)
    def sasar(p,s_,rot=0):
        def f():
            for r_,h,y in((1.3,'#E8323C',0),(1.02,'#FFFFFF',-.06),(.74,'#E8323C',-.12),(.46,'#FFFFFF',-.18),(.2,'#FFC23D',-.24)):tab((0,y,0),r_,.16,h,(math.pi/2,0,0),.03,v=72)
            for sd in(-1,1):kubus((sd*.62,.25,-1.35),(.13,.13,2.0),'#A9632C',.03,(0,sd*-.16,0))
        grup(f,p,(0,0,rot),s_)
    sasar((0,.6,2.15),1.05);sasar((-3.2,2.6,1.75),.8,.15);sasar((3.2,2.6,1.75),.8,-.15)
    def panah():tab((0,0,0),.05,2.3,'#C98A4B',(math.pi/2,0,0));tab((0,1.22,0),.0,.3,'#5B6380',(math.pi/2,0,0),0,.12);[kubus((math.cos(a)*.14,-1.0,math.sin(a)*.14),(.3,.5,.03),'#3FA9F5',.01,(0,-a,0)) for a in(math.pi/2,math.pi*7/6,math.pi*11/6)]
    grup(panah,(.12,-.65,2.22),(math.radians(-7),0,math.radians(7)));grup(panah,(-.3,-.62,1.95),(math.radians(5),0,math.radians(-9)));grup(panah,(3.12,1.55,1.85),(math.radians(-5),0,math.radians(5)),.85)
    for x,y,h in((-4.2,1.2,'#FF93C4'),(4.3,1,'#C77DFF'),(-1.8,-1.4,'#FFFFFF'),(2.3,-1.6,'#FF7A5C'),(-3.2,-.8,'#FF7A5C')):bunga(x,y,0,.95,h)
elif A=='basket':
    luar('#8FD66F');lihat((-.3,-8.4,2.4),(.1,.6,2.2),36);kubus((0,3,.02),(11,12,.05),'#E8894F',.001,r=.8);o=torus((0,2.0,.05),2.3,.05,'#FFFFFF')
    tab((1.7,3.4,1.9),.13,3.8,'#3D5BB8');kubus((1.7,2.9,3.7),(3.0,.14,2.0),'#FFFFFF',.08);kubus((1.7,2.8,3.5),(1.15,.06,.8),'#FF5A5F',.03);kubus((1.7,2.76,3.5),(.95,.06,.6),'#FFFFFF',.02);torus((1.7,2.05,3.05),.68,.06,'#FF6A1F')
    for k in range(14):
        a=k*2*math.pi/14
        for sd in(1,-1):kurva([(1.7+math.cos(a)*.66,2.05+math.sin(a)*.66,3.03),(1.7+math.cos(a+sd*.35)*.52,2.05+math.sin(a+sd*.35)*.52,2.6),(1.7+math.cos(a+sd*.6)*.42,2.05+math.sin(a+sd*.6)*.42,2.2)],.017,'#FFFFFF')
    def bolab():
        bola((0,0,0),.72,'#F0782A',.6);[torus((0,0,0),.722,.022,'#3A2418',q) for q in((0,0,0),(math.pi/2,0,0),(math.pi/2,0,math.pi/2))]
    grup(bolab,(-.75,-.3,3.45),(.5,.3,.4),.92)
    robot('biru',(-2.6,.4,.04),math.radians(196),1.1,(0,.15),(2.7,2.6),(.2,.2),0,tgs=(.25,.25))
elif A=='balap':
    luar();lihat((.3,-8.2,4.2),(0,1.4,.45),37);kubus((0,9,.02),(7.6,40,.05),'#5B6380',.001,r=.9)
    for sd in(-1,1):
        for k in range(26):kubus((sd*3.95,-5+k*1.0,.09),(.34,.98,.16),'#FFFFFF' if k%2 else '#E8323C',.03)
    for x in(-1.27,1.27):[kubus((x,-5+k*1.9,.05),(.1,1.0,.03),'#FFFFFF',.001) for k in range(14)]
    def mobil(h,no):
        def f():
            kubus((0,0,.42),(1.3,2.5,.42),h,.17);kubus((0,-1.12,.34),(1.36,.36,.24),h,.1);kubus((0,.2,.78),(1.0,1.15,.5),'#22305E',.18,r=.08);kubus((0,.2,.99),(.86,.8,.12),h,.05);[kubus((sd*.17,-.02,.645 if q<0 else 1.055),(.14,2.4 if q<0 else .8,.03),'#FFFFFF',.005) for sd in(-1,1) for q in(-1,1) if not(q<0 and 0)]
            kubus((0,1.2,.98),(1.4,.3,.07),'#22305E',.03);[kubus((sd*.5,1.2,.8),(.07,.2,.34),'#22305E',.02) for sd in(-1,1)];tab((0,-.78,.66),.27,.05,'#FFFFFF');teks(no,(0,-.78,.7),.36,'#22305E',(0,0,0),.008,.004)
            for sd in(-1,1):
                bola((sd*.42,-1.27,.42),(.15,.07,.1),'#FFF3B0',.1,em=2.5)
                for y in(-.78,.8):tab((sd*.67,y,.29),.31,.28,'#20243A',(0,math.pi/2,0),.06);tab((sd*.8,y,.29),.16,.06,'#E8ECF6',(0,math.pi/2,0),.02)
        return f
    grup(mobil('#FF4B4B','1'),(-.05,-1.35,.05),(0,0,.05),1.02);grup(mobil('#3D8BFF','2'),(-2.55,1.4,.05),(0,0,.07),1.02);grup(mobil('#FFC23D','3'),(2.5,2.5,.05),(0,0,-.06),1.02)
    for sd in(-1,1):tab((sd*4.3,8,1.9),.17,3.8,'#E8ECF6')
    kubus((0,8,3.5),(8.9,.2,.95),'#1D2340',.05);[kubus((-4.2+k*.6,7.88,3.5+(.23 if k%2 else -.23)),(.6,.05,.46),'#FFFFFF',.002) for k in range(15)]
elif A=='adv':
    luar();lihat((0,-11.6,3.1),(0,.3,2.2),43)
    def tn(x,w_,h):kubus((x,0,h/2-.15),(w_,2.2,h+.3),'#B06F3E',.05,r=.9);kubus((x,0,h+.02),(w_+.08,2.28,.26),'#6CC84F',.08,r=.9);[kubus((x-w_/2+.4+k*.75,-1.1,h*.45+(k%2)*.22-.05),(.3,.06,.15),'#8E5529',.02,r=.9) for k in range(int(w_/.75))]
    tn(-2.2,7.0,.5);tn(3.6,4.6,1.35)
    robot('oyen',(-3.75,-.1,.65),math.radians(40),1.0,(-.8,.8),(.9,-.8),(.8,.8),.1);robot('koko',(-1.95,0,.65),math.radians(12),1.05,(0,0),(2.9,2.9),(0,0),0,tgs=(.25,.25));robot('piyik',(-1.95,0,2.78),math.radians(-10),.98,(0,0),(2.7,2.4),(.2,.2),0,lampu_='#7CF2B0',tgs=(.6,.6));robot('kiki',(.75,-.2,1.8),math.radians(55),1.0,(-.9,.7),(2.6,1.9),(.2,.3),0,tgs=(.2,.2))
    def kunci():torus((0,0,0),.27,.085,'#FFC23D',(math.pi/2,0,0),.2);kubus((.72,0,0),(.95,.13,.15),'#FFC23D',.04,r=.2);kubus((.92,0,-.17),(.13,.13,.24),'#FFC23D',.03,r=.2);kubus((1.13,0,-.19),(.13,.13,.28),'#FFC23D',.03,r=.2)
    grup(kunci,(1.75,-.4,3.3),(0,-.35,.2),1.05)
    def pintu():
        kubus((0,0,.95),(1.6,.5,1.9),'#9AA3BD',.05);tab((0,0,1.9),.8,.5,'#9AA3BD',(math.pi/2,0,0),.05);kubus((0,-.12,.9),(1.16,.4,1.8),'#A9632C',.03);tab((0,-.10,1.8),.58,.38,'#A9632C',(math.pi/2,0,0),.03);kubus((0,-.33,1.1),(.04,.03,2.3),'#6B3F1C',.005);[bola((x,-.36,1.05),.08,'#FFC23D',.2) for x in(-.18,.18)];bintang((0,-.3,2.65),.3,'#FFD23F')
    grup(pintu,(3.35,.35,1.48));kubus((-.35,-.15,1.0),(.75,.75,.75),'#D39A5B',.05,r=.7)
    [bunga(x,-1.9-random.random(),0,.9,h) for x,h in((-4.6,'#FF8FC0'),(-1.2,'#FFFFFF'),(2,'#FF7A5C'),(4.9,'#C79BFF'))]
elif A=='ular':
    bpy.ops.mesh.primitive_plane_add(size=80,location=(0,20,0));fin(bpy.context.object,mat('#7FCF58',.95),sm=False);lihat((-.4,-7.4,4.0),(.1,.9,.72),36)
    bukit(-7,17,-1.5,(7,3,3.6),'#8FD66F');bukit(5,18,-1.5,(8,3,4.2),'#74C45A')
    for x,y,s in((-6.5,9,1.5),(-4.2,11.5,1.2),(5.6,10.5,1.4),(7.8,8.5,1.6),(2.4,13,1.1)):pohon(x,y,0,s,random.choice(['#4FAE4B','#3E9C48','#63BE55']))
    P=lambda u:Vector((-3.6+7.2*u+ (0),1.1+2.6*math.sin(u*math.pi*1.55-2.3)*(1.15-u*.35)-u*1.0,0))
    pts=[P(i/40*1.25-.12) for i in range(41)]
    for sd in(-1,1):
        q=[]
        for i in range(1,40):
            t=(pts[i+1]-pts[i-1]).normalized();n=Vector((-t.y,t.x,0));q.append(tuple(pts[i]+n*.27*sd+Vector((0,0,.1))))
        kurva(q,.035,'#8A93A8',.25,.9)
    for i in range(1,40):
        t=(pts[i+1]-pts[i-1]);kubus(tuple(pts[i]+Vector((0,0,.03))),(.16,.86,.06),'#9A6A3E',.015,(0,0,math.atan2(t.y,t.x)),.9)
    def grp(u,f):
        a=P(u);t=P(u+.01)-P(u-.01);e=bpy.data.objects.new('g',None);S.collection.objects.link(e);b=set(bpy.data.objects);f()
        for o in set(bpy.data.objects)-b:o.parent=e
        e.location=a+Vector((0,0,.12));e.rotation_euler=(0,0,math.atan2(t.y,t.x))
    def roda(xs,r=.17):
        for x in xs:
            for y in(-.3,.3):tab((x,y,r),r,.08,'#2B304F',(math.pi/2,0,0),.02);tab((x,y*1.16,r),r*.45,.05,'#FFD23F',(math.pi/2,0,0),.01)
    def loko():
        kubus((0,0,.34),(1.35,.62,.16),'#23357A',.04);tab((.2,0,.66),.29,.85,'#2F7BFF',(0,math.pi/2,0),.05);tab((.66,0,.66),.31,.1,'#FFC23D',(0,math.pi/2,0),.03);kubus((-.42,0,.82),(.5,.62,.82),'#2F7BFF',.06);kubus((-.42,0,1.28),(.66,.76,.1),'#FFC23D',.04);kubus((-.42,-.31,.98),(.3,.04,.28),'#CFEBFF',.02);tab((.42,0,1.08),.09,.32,'#23357A',bev=.02,r2=.15);tab((.05,0,.99),.1,.12,'#FFC23D',bev=.04);bola((.74,0,.7),.09,'#FFF3B0',.1,em=2);tab((.78,0,.3),.36,.24,'#FF5A5F',(0,math.pi/2,0),.02,.16,v=3);roda((-.45,0,.42),.19)
        for x,z,q in((.36,1.45,.13),(.18,1.72,.19),(-.12,2.02,.25),(-.5,2.28,.3)):bola((x,0,z),q,'#FFFFFF',1)
    def ger(h,b):
        def f():
            kubus((0,0,.42),(.95,.66,.34),h,.06);kubus((0,0,.27),(1.05,.5,.08),'#23357A',.02);roda((-.28,.28));bola((0,0,.78),.33,b,.08,coat=1)
        return f
    grp(.93,loko);grp(.735,ger('#FF7A8A','#FFC23D'));grp(.56,ger('#5FCE6A','#FF5A5F'));grp(.385,ger('#FFB23D','#9B6BFF'));grp(.21,ger('#9B6BFF','#4CC9F0'))
    for x,y,q,h in((-2.7,-2.2,.42,'#FF5A5F'),(-1.2,-2.7,.34,'#3DA5D9'),(3.6,1.4,.36,'#5FCE6A'),(-4.4,-.2,.34,'#B57EDC')):bola((x,y,q),q,h,.08,coat=1)
    for k in range(26):
        x=random.uniform(-5.5,5.5);y=random.uniform(-3,7)
        if min((P(i/20)-Vector((x,y,0))).length for i in range(21))>.8:bunga(x,y,0,random.uniform(.7,1.1),random.choice(['#FF8FC0','#FFFFFF','#FF7A5C','#C79BFF']))
    awan(-4.5,24,8.6,1.2);awan(5,24,9.4,1.3)
elif A=='pancing':
    air('#1272B4','#2FA6E0',amp=.45);lihat((0,-8.2,2.7),(.25,0,1.25),38)
    bukit(-8,24,-1.4,(6,3,3),'#6FBF5C');bukit(9,26,-1.4,(8,3,4),'#7FCB66');bola((-7,20,-.4),(4,1.5,.8),'#F1DDA2',.95)
    for x in(-8.4,-6.2):
        kurva([(x,19,0),(x+.3,19,1.6),(x+.8,19,3)],.13,'#A9763F')
        for k in range(7):
            a=k*.9;kurva([(x+.8,19,3),(x+.8+math.cos(a)*.8,19+math.sin(a)*.4,3.35),(x+.8+math.cos(a)*1.6,19+math.sin(a)*.7,2.7)],.11,'#3E9C48')
    # perahu
    v=[];f=[];n=24;prof=[(0,-.32),(.42,-.24),(.66,.08),(.76,.42)]
    for i in range(n+1):
        t=i/n*2-1;w_=(1-abs(t)**2.6)**.7;lift=.42*abs(t)**3
        for sd in(1,-1):
            for (y,z) in prof:v.append((t*1.9*(1+.06*(z>.1)),sd*y*w_*1.0,z+lift))
    for i in range(n):
        for sd in range(2):
            for k in range(3):
                a=i*8+sd*4+k;b=a+8;f.append((a,b,b+1,a+1))
    m=bpy.data.meshes.new('p');m.from_pydata(v,[],f);o=bpy.data.objects.new('p',m);S.collection.objects.link(o);x_=o.modifiers.new('t','SOLIDIFY');x_.thickness=.09;x_.offset=1;fin(o,mat('#B9743B',.45),sub=1);o.location=(-1.35,0,.22)
    rim=[]
    for sd in(1,-1):kurva([(-1.35+t/12*1.95*1.04,sd*.79*(1-abs(t/12)**2.6)**.7,.68+.42*abs(t/12)**3) for t in range(-12,13)],.06,'#E2483D')
    kubus((-1.9,0,.5),(.36,1.2,.08),'#8A5228',.02);kubus((-.75,0,.5),(.36,1.2,.08),'#8A5228',.02)
    tab((-2.15,0,.8),.3,.5,'#D9A259',bev=.05,r2=.36,ro=.8);torus((-2.15,0,1.05),.35,.05,'#9A6A3E')
    kubus((-1.35,-.05,.66),(.42,.42,.34),'#3D8BFF',.05);kubus((-1.35,-.05,.87),(.46,.46,.08),'#FFC23D',.03)
    kurva([(-.7,-.1,.5),(-.2,-.1,1.7),(.7,-.1,2.75),(1.55,-.1,2.95)],.045,'#7A4A22');tab((-.62,-.1,.78),.1,.2,'#5A5D66',(math.pi/2,0,0));kurva([(1.55,-.1,2.95),(1.6,-.1,2.6),(1.62,-.1,2.2)],.012,'#FFFFFF')
    torus((1.62,-.1,2.1),.08,.02,'#C9CDD8',(math.pi/2,0,0))
    e=bpy.data.objects.new('b',None);S.collection.objects.link(e);b=set(bpy.data.objects)
    g=mat('#7FE3C0',.04,tr=.82,coat=1);o=tab((0,0,0),.4,1.05,'#7FE3C0',bev=.12);o.data.materials[0]=g;o=tab((0,0,.68),.36,.34,'#7FE3C0',bev=.02,r2=.14);o.data.materials[0]=g;o=tab((0,0,.95),.14,.26,'#7FE3C0',bev=.03);o.data.materials[0]=g;tab((0,0,1.14),.12,.22,'#B9793F',bev=.03,ro=.9);tab((0,0,0),.22,.78,'#FFF1CF',bev=.02,ro=.9);torus((0,0,0),.225,.035,'#E2483D')
    for o in set(bpy.data.objects)-b:o.parent=e
    e.location=(1.72,-.15,1.28);e.rotation_euler=(0,math.radians(20),0);e.scale=(1.05,)*3
    percik(1.7,-.1,.1,70,1.05);torus((1.7,-.1,.03),.75,.05,'#DDF4FF');torus((1.7,-.1,.02),1.15,.03,'#BFE8FB')
    for x,y,z,s in((3.5,-2.2,.1,.5),(-3.6,-2.4,.1,.45)):torus((x,y,z),.42*s*1.6,.15*s*1.4,'#FF5A5F',(math.radians(70),0,.3))
    awan(-4,30,8.6,1.4);awan(5.5,30,9.6,1.6)
elif A=='pushup':
    studio('#FF8F6B');lihat((0,-8.6,2.9),(0,.1,1.15),41);lampu((-5,-5,8),(0,0,0),5,430);lampu((6,-3,6),(0,0,1),4,200,'#FFF0DC')
    for x,h,j,r_ in((-1.75,'#3D8BFF','koko',.95),(1.9,'#6A46E8','kiki',-.95)):
        e=grup(lambda h=h:(kubus((0,0,.06),(1.75,3.3,.12),h,.06,r=.8),kubus((0,0,.125),(1.5,3.05,.02),'#FFFFFF',.01),kubus((0,0,.135),(1.42,2.97,.02),h,.01,r=.8)),(x,.15,0),(0,0,r_))
        ex=Vector((math.sin(r_),-math.cos(r_),0));p=Vector((x,.15,0))-ex*1.0;robot(j,(p.x,p.y,.2),r_,1.22,(0,0),(1.2,1.2),(.0,.0),1.12,tgs=(.12,.12),dongak=.95)
    teks('VS',(.07,-.6,2.75),1.05,'#FFFFFF',tb=.12,bev=.03);tab((0,1.9,.0),.0001,.0001,'#FFFFFF',bev=0)
    def dumbel():
        tab((0,0,0),.06,.9,'#C9CDD8',(0,math.pi/2,0));[tab((sd*q,0,0),rr_,.16,'#22305E',(0,math.pi/2,0),.04) for sd in(-1,1) for q,rr_ in((.36,.26),(.52,.19))]
    grup(dumbel,(.1,-1.9,.27),(0,0,.35));bintang((-3.3,1.6,2.9),.33,'#FFE27A');bintang((3.3,1.6,3.1),.38,'#FFE27A')
elif A=='pulang':
    luar();lihat((-.1,-9,3.0),(.1,.4,1.65),37)
    kubus((0,-.3,.02),(16,1.5,.05),'#E9C98C',.02,r=.95)
    def rumah():
        kubus((0,0,.85),(2.0,1.7,1.7),'#FFF1D6',.05,r=.7)
        for sd in(-1,1):kubus((sd*.62,0,2.13),(1.65,2.1,.16),'#E8432E',.05,(0,sd*math.radians(38),0))
        m=bpy.data.meshes.new('g');m.from_pydata([(-1,-.85,1.7),(1,-.85,1.7),(0,-.85,2.48),(-1,.85,1.7),(1,.85,1.7),(0,.85,2.48)],[],[(0,1,2),(5,4,3)]);o=bpy.data.objects.new('g',m);S.collection.objects.link(o);fin(o,mat('#FFF1D6',.7),sm=False)
        kubus((0,-.88,.6),(.56,.1,1.15),'#A9632C',.05);bola((.17,-.95,.6),.05,'#FFC23D');[ (kubus((sd*.66,-.87,1.0),(.42,.08,.46),'#FFFFFF',.03),kubus((sd*.66,-.9,1.0),(.32,.06,.36),'#8FD6FF',.02)) for sd in(-1,1)];kubus((.62,.2,2.6),(.3,.3,.75),'#B8603A',.03)
        for x,z,q in((.62,3.15,.14),(.72,3.45,.19),(.9,3.8,.25)):bola((x,.2,z),q,'#FFFFFF',1)
    grup(rumah,(2.75,1.4,.02),(0,0,-.2),1.12)
    robot('oyen',(-1.55,-.35,.06),math.radians(62),1.12,(-.7,.7),(1.9,-.6),(1.1,.6),.05)
    def payung():
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24);o=bpy.context.object
        import bmesh
        bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,.1),plane_no=(0,0,-1),clear_outer=True);bm.to_mesh(o.data);bm.free();o.scale=(1.05,1.05,.62);fin(o,mat('#3D8BFF',.4))
        for k in range(8):
            a=k*math.pi/4;kurva([(0,0,.63),(math.cos(a)*.62,math.sin(a)*.62,.5),(math.cos(a)*1.03,math.sin(a)*1.03,.1)],.018,'#FFFFFF')
        tab((0,0,-.3),.035,1.7,'#5B6380');bola((0,0,.68),.06,'#FFC23D')
    grup(payung,(-1.2,-.75,2.65),(.05,.1,0),1.05)
    for dx,dz,q in((0,0,.62),(.62,-.08,.46),(-.62,-.1,.45),(.25,.26,.42),(-.28,.2,.4)):bola((-1.5+dx,-.2,4.15+dz),q,'#AEBBD0',1)
    for k in range(20):kurva([(z0:=-2.6+random.random()*2.3,-.9+random.random()*1.2,z1:=random.uniform(.6,3.5)),(z0+.05,-.6,z1+.09),(z0+.1,-.6,z1+.19)],.022,'#8FD0FF',.1)
    grup(lambda:(bola((0,0,0),(.4,.4,.48),'#FF5A5F',.15,coat=1),tab((0,0,-.5),.06,.1,'#C22F3A',r2=.02),kurva([(0,0,-.55),(.08,0,-1.0),(0,0,-1.5)],.014,'#FFFFFF')),(.75,-.2,2.75),(0,.1,0));bintang((.75,-.35,.75),.26,'#FFC23D')
    [bunga(x,-1.75-random.random()*.8,0,1,h) for x,h in((-3.4,'#FF8FC0'),(-.3,'#FFFFFF'),(1.7,'#FF7A5C'),(3.6,'#C79BFF'))]
S.render.engine='CYCLES';S.cycles.samples=int(__import__('os').environ.get('SPP','56'));S.cycles.use_denoising=True;S.render.resolution_x=960;S.render.resolution_y=724;S.render.resolution_percentage=int(__import__('os').environ.get('PCT','100'));S.view_settings.view_transform='Standard';S.view_settings.look='Medium High Contrast' if False else 'None';S.view_settings.exposure=-.35;S.render.filepath=f'/tmp/w/kartu/{__import__('os').environ.get('PRE','')}{A}.png';bpy.ops.render.render(write_still=True)
