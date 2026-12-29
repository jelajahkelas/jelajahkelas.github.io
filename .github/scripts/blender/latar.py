# latar avatar: dirender di Blender (tanpa makhluk bernyawa), 720x720, latar sengaja lembut (kedalaman bidang)
import bpy,math,sys,os,numpy as np,time,random,bmesh
from mathutils import Vector,noise
nama=sys.argv[-1];bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.samples=56;S.cycles.use_denoising=True;S.cycles.max_bounces=5;S.render.resolution_x=S.render.resolution_y=720;random.seed(3)
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;wt=W.node_tree;bg=wt.nodes['Background']
def bahan(c,r=.7,tek=None,sk=4,kuat=.25,emis=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;t=m.node_tree;p=t.nodes['Principled BSDF'];p.inputs['Roughness'].default_value=r;p.inputs['Base Color'].default_value=(*c,1)
    if emis:p.inputs['Emission Color'].default_value=(*c,1);p.inputs['Emission Strength'].default_value=emis
    if tek:
        co=t.nodes.new('ShaderNodeTexCoord');n=t.nodes.new('ShaderNodeTexNoise' if tek=='noda' else 'ShaderNodeTexWave');mp=t.nodes.new('ShaderNodeMapping');t.links.new(co.outputs['Object'],mp.inputs[0]);t.links.new(mp.outputs[0],n.inputs[0]);n.inputs['Scale'].default_value=sk;n.inputs['Detail'].default_value=6
        if tek=='kayu':n.inputs['Distortion'].default_value=9;n.inputs['Detail Scale'].default_value=2.2;mp.inputs['Scale'].default_value=(1.7,.10,1.7);kuat*=.38
        rp=t.nodes.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].color=(*[x*(1-kuat) for x in c],1);rp.color_ramp.elements[1].color=(*[min(1,x*(1+kuat)) for x in c],1);rp.color_ramp.elements[0].position=.3;rp.color_ramp.elements[1].position=.7;t.links.new(n.outputs[0],rp.inputs[0]);t.links.new(rp.outputs[0],p.inputs['Base Color']);b=t.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=.08 if tek=='kayu' else .3;b.inputs['Distance'].default_value=.02;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal'])
    return m
def kotak(x,y,z,a,b,c,m,bv=.01,rz=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z),rotation=(0,0,rz));o=bpy.context.object;o.scale=(a,b,c);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(m)
    if bv:q=o.modifiers.new('b','BEVEL');q.width=bv;q.segments=2
    return o
def silinder(x,y,z,r,h,m,r2=None,v=20):bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=h,location=(x,y,z));o=bpy.context.object;o.data.materials.append(m);bpy.ops.object.shade_smooth();return o
def gumpal(x,y,z,r,m,s=0,g=.75):
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=4,radius=1)
    for w in bm.verts:w.co*=1+.45*noise.fractal(w.co*2.2+Vector((s*7,s,0)),1,2,5)
    me=bpy.data.meshes.new('g');bm.to_mesh(me);o=bpy.data.objects.new('g',me);S.collection.objects.link(o);o.location=(x,y,z);o.scale=(r,r,r*g);me.materials.append(m)
    for q in me.polygons:q.use_smooth=True
    return o
def daun(m,x,y,z,r,n,bentuk=(1,1,.75)):
    # tajuk dari ribuan daun kecil supaya tidak seperti bola
    V=[];F=[]
    for i in range(n):
        d=Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1))).normalized();q=r*(random.random()**.35)*(1+.35*noise.noise(d*2.2));c=Vector((d.x*bentuk[0],d.y*bentuk[1],d.z*bentuk[2]))*q;a=Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,.6))).normalized()*r*.075;b=a.cross(d).normalized()*r*.040;k=len(V);V+=[c-a,c+b,c+a,c-b];F.append((k,k+1,k+2,k+3))
    me=bpy.data.meshes.new('d');me.from_pydata(V,[],F);o=bpy.data.objects.new('d',me);S.collection.objects.link(o);o.location=(x,y,z);me.materials.append(m);return o
def daunan(c):
    m=bahan(c,.55);t=m.node_tree;p=t.nodes['Principled BSDF'];g=t.nodes.new('ShaderNodeNewGeometry');h=t.nodes.new('ShaderNodeHueSaturation');h.inputs['Color'].default_value=(*c,1);mr=t.nodes.new('ShaderNodeMapRange');mr.inputs[3].default_value=.5;mr.inputs[4].default_value=1.55;t.links.new(g.outputs['Random Per Island'],mr.inputs[0]);t.links.new(mr.outputs[0],h.inputs['Value']);t.links.new(h.outputs[0],p.inputs['Base Color']);tr=t.nodes.new('ShaderNodeBsdfTranslucent');t.links.new(h.outputs[0],tr.inputs[0]);mx=t.nodes.new('ShaderNodeMixShader');mx.inputs[0].default_value=.35;t.links.new(p.outputs[0],mx.inputs[1]);t.links.new(tr.outputs[0],mx.inputs[2]);t.links.new(mx.outputs[0],t.nodes['Material Output'].inputs[0]);return m
def matahari(e,c,rx,rz,a=.02):l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=c;l.angle=a;o=bpy.data.objects.new('s',l);o.rotation_euler=(math.radians(rx),0,math.radians(rz));S.collection.objects.link(o)
def lampu(x,y,z,e,s,c=(1,1,1),rot=(0,0,0)):l=bpy.data.lights.new('a','AREA');l.energy=e;l.size=s;l.color=c;o=bpy.data.objects.new('a',l);o.location=(x,y,z);o.rotation_euler=rot;S.collection.objects.link(o)
def langit(atas,bawah,k=1.):
    co=wt.nodes.new('ShaderNodeTexCoord');s=wt.nodes.new('ShaderNodeSeparateXYZ');r=wt.nodes.new('ShaderNodeValToRGB');wt.links.new(co.outputs['Generated'],s.inputs[0]);wt.links.new(s.outputs[2],r.inputs[0]);r.color_ramp.elements[0].color=(*bawah,1);r.color_ramp.elements[1].color=(*atas,1);r.color_ramp.elements[1].position=.45;n=wt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.6;n.inputs['Detail'].default_value=9;n.inputs['Roughness'].default_value=.56;mp=wt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,1,2.6);wt.links.new(co.outputs['Generated'],mp.inputs[0]);wt.links.new(mp.outputs[0],n.inputs[0]);a=wt.nodes.new('ShaderNodeValToRGB');a.color_ramp.elements[0].position=.50;a.color_ramp.elements[1].position=.68;wt.links.new(n.outputs[0],a.inputs[0]);m=wt.nodes.new('ShaderNodeMix');m.data_type='RGBA';wt.links.new(a.outputs[0],m.inputs[0]);wt.links.new(r.outputs[0],m.inputs[6]);m.inputs[7].default_value=(1,.98,.95,1);wt.links.new(m.outputs[2],bg.inputs[0]);bg.inputs[1].default_value=k
fok=4.2;kam=(0,-4,1.25);lihat=1.35;fs=1.6
if nama=='taman':
    langit((.13,.36,.80),(.62,.80,.95),1.05);matahari(4.6,(1,.90,.74),48,-52);rp=bahan((.10,.26,.045),.9,'noda',3,.5);kotak(0,20,-.05,80,60,.1,rp,0);jl=bahan((.62,.55,.45),.9,'noda',9,.2);kotak(.6,8,.012,2.2,30,.02,jl,0);dn=[daunan(c) for c in((.05,.20,.03),(.09,.27,.04),(.13,.30,.05))];kb=bahan((.20,.12,.07),.9,'noda',12,.4)
    for x,y,h,r in((-3.4,6,2.5,1.7),(3.9,7.5,2.9,1.9),(-6,12,3,2.4),(6.5,13,3.2,2.5),(-1.8,17,3.4,2.4),(2.6,19,3.2,2.3)):silinder(x,y,h/2,.16,h,kb,.10);[daun(dn[i%3],x+random.uniform(-.6,.6)*r*.6,y+random.uniform(-.5,.5)*r*.6,h+.3+random.uniform(-.2,.6)*r*.6,r*.75,9000) for i in range(4)]
    for i in range(16):daun(dn[i%3],-8+i*1.08+random.uniform(-.2,.2),9.5+random.uniform(-.4,.4),.35,.62,2600)
    bung=[bahan(c,.5) for c in((.85,.10,.18),(.95,.62,.05),(.80,.22,.55),(.95,.92,.88))]
    for i in range(150):
        x=random.choice((-1,1))*random.uniform(1.7,4.2)+.6;y=random.uniform(3,9);gumpal(x,y,.16+random.random()*.1,.055,bung[i%4],i)
    for i in range(60):x=random.choice((-1,1))*random.uniform(1.7,4.4)+.6;daun(dn[1],x,random.uniform(3,9),.08,.2,160)
    ds=bahan((.93,.86,.72),.8);at=bahan((.62,.20,.10),.75,'noda',14,.25);kc=bahan((.12,.20,.28),.15);kotak(-1,27,2.1,20,4,4.2,ds,.05);[kotak(-9+i*2.6,24.95,2.2,1.3,.08,1.6,kc,.02) for i in range(8)];o=kotak(-1,27,4.75,21,5.4,.25,at,.05)
if nama=='kelas':
    bg.inputs[0].default_value=(.75,.88,1,1);bg.inputs[1].default_value=.9;tb=bahan((.93,.87,.74),.85,'noda',2,.05);lt=bahan((.66,.45,.26),.38,'kayu',3,.25);ky=bahan((.52,.31,.15),.5,'kayu',6,.3);pt=bahan((.045,.16,.11),.6,'noda',2.5,.35);pu=bahan((.95,.95,.93),.5)
    kotak(0,3,-.05,12,14,.1,lt,0);kotak(0,6.05,3,12,.1,6,tb,0);kotak(5,3,3,.1,8,6,tb,0);kotak(0,5.96,1.75,4.4,.06,1.75,ky,.02);kotak(0,5.92,1.75,4.2,.05,1.55,pt,0);kotak(0,5.86,.86,4.2,.12,.05,ky,.01)
    # jendela kiri
    kotak(-5,3,.45,.1,8,.9,tb,0);kotak(-5,3,4.5,.1,8,3,tb,0);[kotak(-5,-1+i*2,1.95,.12,.16,2.4,pu,.01) for i in range(5)];kotak(-5,3,1.95,.08,8,.05,pu,0)
    wr=[bahan(c,.6) for c in((.80,.12,.14),(.12,.36,.72),(.95,.66,.08),(.12,.52,.28),(.45,.22,.62))]
    kotak(3.55,5.7,.9,1.7,.45,1.8,ky,.02)
    for r_ in range(3):
        x=2.82
        kotak(3.55,5.55,.35+r_*.58,1.56,.40,.03,bahan((.35,.2,.1),.6),0)
        while x<4.25:w=random.uniform(.05,.09);h=random.uniform(.30,.44);kotak(x+w/2,5.45,.37+r_*.58+h/2,w*.94,.26,h,wr[random.randrange(5)],.004);x+=w
    for i in range(3):
        for j in range(2):
            x=-2.7+i*2.7;y=2.9+j*1.5;kotak(x,y,.74,1.15,.55,.045,ky,.012);[kotak(x+a*.5,y+b*.22,.36,.05,.05,.72,ky,.005) for a in(-1,1) for b in(-1,1)];kotak(x+.2,y,.79,.24,.17,.04,wr[(i+j)%5],.004)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.22,location=(-2.9,5.55,1.18));gb=bpy.context.object;gb.data.materials.append(bahan((.10,.36,.62),.3,'noda',5,.9));bpy.ops.object.shade_smooth();kotak(-2.9,5.55,.45,.7,.4,.9,ky,.02);silinder(-2.9,5.55,.94,.12,.05,ky)
    for i in range(7):kotak(-1.9+i*.62,5.88,3.05,.42,.02,.30,wr[i%5],.01)
    matahari(5.5,(1,.86,.66),58,-78,.04);lampu(0,2.5,3.4,120,4,(1,.96,.9));fok=5.2;lihat=1.45
if nama=='pantai':
    langit((.10,.40,.86),(.70,.88,.98),1.05);matahari(4.8,(1,.92,.78),50,48);ps=bahan((.86,.72,.50),.95,'noda',6,.14)
    N=160;V=[];F=[]
    for j in range(N):
        for i in range(N):x=-16+32*i/(N-1);y=-4+22*j/(N-1);V.append((x,y,-.045*max(0,y-1)-.0+.06*noise.fractal(Vector((x*.5,y*.6,0)),1,2,4)))
    F=[(j*N+i,j*N+i+1,(j+1)*N+i+1,(j+1)*N+i) for j in range(N-1) for i in range(N-1)];me=bpy.data.meshes.new('p');me.from_pydata(V,[],F);o=bpy.data.objects.new('p',me);S.collection.objects.link(o);me.materials.append(ps);[setattr(q,'use_smooth',True) for q in me.polygons]
    ar=bahan((.02,.30,.38),.06);t=ar.node_tree;p=t.nodes['Principled BSDF'];co=t.nodes.new('ShaderNodeTexCoord');s_=t.nodes.new('ShaderNodeSeparateXYZ');t.links.new(co.outputs['Object'],s_.inputs[0]);mr=t.nodes.new('ShaderNodeMapRange');mr.inputs[1].default_value=-.47;mr.inputs[2].default_value=-.36;t.links.new(s_.outputs[1],mr.inputs[0]);rp=t.nodes.new('ShaderNodeValToRGB');e=rp.color_ramp.elements;e[0].color=(.60,.86,.80,1);e[1].color=(.015,.20,.36,1);q=e.new(.35);q.color=(.06,.52,.55,1);t.links.new(mr.outputs[0],rp.inputs[0]);t.links.new(rp.outputs[0],p.inputs['Base Color']);n=t.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=90;n.inputs['Detail'].default_value=5;t.links.new(co.outputs['Object'],n.inputs[0]);b=t.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=.5;b.inputs['Distance'].default_value=.25;t.links.new(n.outputs[0],b.inputs['Height']);t.links.new(b.outputs[0],p.inputs['Normal'])
    bpy.ops.mesh.primitive_plane_add(size=1,location=(0,86,-.20));o=bpy.context.object;o.scale=(1,1,1);o.data.transform(__import__('mathutils').Matrix.Diagonal((240,164,1,1)));
    mr.inputs[1].default_value=-82;mr.inputs[2].default_value=-62;n.inputs['Scale'].default_value=.8;o.data.materials.append(ar);bh=bahan((.95,.97,.97),.6)
    for k in range(3):
        cv=[];[cv.append((x:=-20+i*.25,5.2+k*1.5+.35*noise.noise(Vector((x*.25,k*5,0)))*2,-.185)) for i in range(161)];V=[];[V.extend([(a,b_-.09-.09*random.random(),c),(a,b_+.05,c+.02)]) for a,b_,c in cv];me=bpy.data.meshes.new('b');me.from_pydata(V,[],[(2*i,2*i+2,2*i+3,2*i+1) for i in range(160)]);o=bpy.data.objects.new('b',me);S.collection.objects.link(o);me.materials.append(bh)
    dk=daunan((.08,.24,.035));bt=bahan((.36,.26,.17),.9,'noda',14,.35)
    for x0,y0,cond,h in((-3.2,3.6,.9,4.2),(-4.6,5.0,.35,3.7),(4.7,4.6,-1.0,4.3)):
        pr=None
        for i in range(26):
            u=i/25;x=x0+cond*u**1.7;z=h*u;silinder(x,y0,z,.13-.05*u,h/25*1.15,bt,.115-.05*u,12)
        V=[];F=[]
        for k in range(13):
            a=k*2*math.pi/13+random.random()*.3;L=2.0+random.random()*.4;pt=[]
            for i in range(26):u=i/25;pt.append(Vector((x+math.cos(a)*L*u,y0+math.sin(a)*L*u,h+.55*math.sin(u*2.0)-1.5*u**2.3)))
            for i in range(2,25):
                t_=(pt[i+1]-pt[i-1]).normalized();sd=t_.cross(Vector((0,0,1))).normalized();l=.52*math.sin(math.pi*(i/25)**.75)+.05
                for g in(-1,1):b0=len(V);w=t_*.035;tip=pt[i]+sd*g*l+t_*l*.45+Vector((0,0,-l*.45));V+=[pt[i]-w,pt[i]+w,tip];F.append((b0,b0+1,b0+2))
        me=bpy.data.meshes.new('k');me.from_pydata(V,[],F);o=bpy.data.objects.new('k',me);S.collection.objects.link(o);me.materials.append(dk)
        for k in range(4):gumpal(x+math.cos(k*1.6)*.17,y0+math.sin(k*1.6)*.17,h-.12,.11,bahan((.16,.22,.05),.5),k,1)
    hj=bahan((.05,.15,.06),.95,'noda',.4,.4);gumpal(17,70,-1,11,hj,3,.55);gumpal(6,85,-1,9,hj,8,.45)
if nama=='pustaka':
    bg.inputs[0].default_value=(.9,.8,.65,1);bg.inputs[1].default_value=.25;ky=bahan((.34,.18,.085),.42,'kayu',5,.35);lt=bahan((.40,.24,.13),.32,'kayu',3,.3);tb=bahan((.80,.70,.55),.85);kotak(0,3,-.05,12,14,.1,lt,0);kotak(0,6.3,3.5,14,.1,7,tb,0);kotak(-6,2,3.5,.1,9,7,tb,0);kotak(6,2,3.5,.1,9,7,tb,0)
    wr=[bahan(c,.55) for c in((.55,.07,.08),(.07,.20,.42),(.80,.50,.08),(.08,.32,.18),(.32,.14,.42),(.75,.70,.60),(.10,.40,.45),(.70,.26,.10))]
    for sx,yy in((-3.35,4.6),(0,5.9),(3.35,4.6)):
        rz=0 if sx==0 else (-.55 if sx<0 else .55);C,Sn=math.cos(-rz),math.sin(-rz);P=lambda a,b:(sx+a*math.cos(rz)-b*math.sin(rz),yy+a*math.sin(rz)+b*math.cos(rz))
        q=P(0,.20);kotak(q[0],q[1],1.65,3.2,.05,3.3,ky,.01,rz)
        for a in(-1.6,0,1.6):q=P(a,0);kotak(q[0],q[1],1.65,.07,.42,3.3,ky,.008,rz)
        for l in range(8):
            z=.12+l*.45;q=P(0,0);kotak(q[0],q[1],z,3.2,.42,.045,ky,.006,rz)
            if l<7:
                a=-1.54
                while a<1.5:
                    w=random.uniform(.045,.095);h=random.uniform(.26,.38)
                    if abs(a+w/2)>.06 and random.random()>.04:q=P(a+w/2,-.03);kotak(q[0],q[1],z+.022+h/2,w*.93,.26,h,wr[random.randrange(8)],.004,rz)
                    a+=w
    lampu(0,1.5,3.9,260,3,(1,.80,.55));lampu(-3.5,2.5,3.2,90,1.2,(1,.72,.45));lampu(3.5,2.5,3.2,90,1.2,(1,.72,.45));fok=4.4;lihat=1.5;fs=1.1
c=bpy.data.cameras.new('c');c.lens=42;o=bpy.data.objects.new('c',c);S.collection.objects.link(o);S.camera=o;o.location=kam;d=Vector((0,6,lihat+.25))-Vector(kam);o.rotation_euler=d.to_track_quat('-Z','Y').to_euler();c.dof.use_dof=True;c.dof.focus_distance=fok;c.dof.aperture_fstop=fs
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure={'taman':.15,'kelas':-.75,'pantai':-.75,'pustaka':-.1}[nama];S.render.image_settings.file_format='PNG';S.render.filepath=f'/tmp/bl/ai/latar_{nama}.png';t0=time.time();bpy.ops.render.render(write_still=True);print('LATAR',nama,round(time.time()-t0),flush=True)
