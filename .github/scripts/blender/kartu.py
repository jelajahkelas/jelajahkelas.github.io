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
tc=N.new('ShaderNodeTexCoord');sp=N.new('ShaderNodeSeparateXYZ');rp=N.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].color=srgb('#DDF5FF');rp.color_ramp.elements[1].color=srgb('#3FA9F5');rp.color_ramp.elements[0].position=.0;rp.color_ramp.elements[1].position=.45
L.new(tc.outputs['Generated'],sp.inputs[0]);L.new(sp.outputs[2],rp.inputs[0]);L.new(rp.outputs[0],N['Background'].inputs[0]);N['Background'].inputs[1].default_value=.95
sl=bpy.data.lights.new('s','SUN');sl.energy=4.2;sl.angle=.06;sl.color=(1,.94,.84);so=bpy.data.objects.new('s',sl);so.rotation_euler=(math.radians(48),math.radians(12),math.radians(-38));S.collection.objects.link(so)
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co
def lihat(p,t,f):co.location=p;co.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler();cam.lens=f
def percik(x,y,z,n,s):
    for k in range(n):
        a=random.uniform(0,6.28);q=random.uniform(.2,1);bola((x+math.cos(a)*q*s,y+math.sin(a)*q*s*.6,z+random.uniform(.05,1)*s*(1.2-q)),random.uniform(.02,.06)*s,'#EAF8FF',.05)
if A=='katak':
    air('#1C7FB8','#3FB6E8');lihat((0,-7.2,3.3),(0,.6,.55),38)
    bukit(-6,15,-1.6,(6,3,3.4),'#7CCB5C');bukit(5,16,-1.6,(7,3,3.9),'#69BC52');bukit(0,18,-1.5,(9,3,3),'#8FD66F')
    for x,y,s in((-6,10.5,1.4),(-3.6,12,1.2),(4.4,11.5,1.4),(7,10,1.6),(1.2,13,1.1)):pohon(x,y,0,s,random.choice(['#4FAE4B','#3E9C48','#63BE55']))
    for x in range(-9,10):bola((x*.95,9+random.random(),0),(.7,.5,.55+random.random()*.3),random.choice(['#4FAE4B','#5DBB50']),.9)
    for x,y in((-3.6,1.5),(-3.9,1.1),(3.9,2.3),(4.2,1.8),(3.6,2.6)):
        kurva([(x,y,-.2),(x+.05,y,1.4),(x+.12,y,2.3)],.035,'#4E9A3E');tab((x+.1,y,2.2),.1,.55,'#8A5228',bev=.05)
    teratai(-1.65,-1.9,.05,1.05,.6);teratai(.15,.5,.05,.95,2.2,'#54AE45');teratai(1.95,-1.1,.05,1.1,1.4,'#6CC455');teratai(-2.4,2.6,.05,.9,3);teratai(2.4,3.4,.05,.9,.5);teratai(.2,4.4,.05,.8,1.7,'#54AE45')
    lotus(2.95,-2.1,.02,1.25);lotus(-3.0,.2,.02,.95);lotus(1.4,2.2,.02,.7)
    percik(-1.65,-1.1,.05,26,.6);awan(-4.5,22,7.5,1.1);awan(4.8,22,8.4,1.2)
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
S.render.engine='CYCLES';S.cycles.samples=72;S.cycles.use_denoising=True;S.render.resolution_x=960;S.render.resolution_y=724;S.view_settings.view_transform='Standard';S.view_settings.look='Medium High Contrast' if False else 'None';S.view_settings.exposure=-.35;S.render.filepath=f'/tmp/w/kartu/{A}.png';bpy.ops.render.render(write_still=True)
