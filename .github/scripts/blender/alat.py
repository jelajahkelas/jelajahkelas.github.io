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
