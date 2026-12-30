# latar avatar: dirender di Blender (tanpa makhluk bernyawa), 720x720, latar sengaja lembut (kedalaman bidang)
import bpy,math,sys,os,numpy as np,time,random,bmesh
from mathutils import Vector,noise
nama=sys.argv[-1];bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.samples=44;S.cycles.use_denoising=True;S.cycles.max_bounces=5;S.render.resolution_x=1080;S.render.resolution_y=1920;random.seed(3)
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

bg.inputs[0].default_value=(.80,.90,1,1);bg.inputs[1].default_value=.55
tb=bahan((.86,.62,.34),.9,'noda',2,.04);ky=bahan((.56,.30,.13),.40,'kayu',5,.34);pu=bahan((.97,.96,.93),.5);kn=bahan((.98,.50,.28),.85,'noda',9,.10)
kotak(0,-.75,.72,6.2,4.7,.07,ky,.03)
# dinding + jendela berisi langit dan bukit
kotak(-3.15,2.9,2,3.2,.1,5,tb,0);kotak(3.15,2.9,2,3.2,.1,5,tb,0);kotak(0,2.93,.3,3.5,.1,1.5,tb,0);kotak(0,2.93,4.25,3.5,.1,1.9,tb,0)
for x in(-1.55,0,1.55):kotak(x,2.84,2.18,.10,.14,2.3,pu,.02)
for z in(1.05,2.2,3.3):kotak(0,2.835,z,3.2,.11,.10,pu,.02)
kotak(0,2.72,1.0,3.5,.42,.08,pu,.02)
lg=bahan((.25,.58,.95),1,emis=.75);kotak(0,14,5,40,.1,20,lg,0)
for x,y,r,c in((-2.6,9,2.6,(.25,.58,.20)),(2.2,10,3.0,(.33,.66,.24)),(0,8,1.9,(.42,.74,.30))):o=silinder(x,y,-.9,r,.1,pu);bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=r,location=(x,y,-1.1));o=bpy.context.object;o.scale=(1.5,1,.92);o.data.materials.append(bahan(tuple(q*.62 for q in c),.95));bpy.ops.object.shade_smooth()
# gorden
for sd in(-1,1):
    for k in range(7):silinder(sd*(1.02+k*.085),2.66+(k%2)*.05,2.35,.062,2.75,kn,v=16)
# pot tanaman di ambang jendela
pt=bahan((.86,.36,.20),.7);silinder(-1.05,2.66,1.18,.13,.28,pt,.18);dn=daunan((.10,.36,.08));daun(dn,-1.05,2.66,1.52,.26,2200)
matahari(1.9,(1,.93,.80),44,-34,.12);lampu(0,-3,4.2,55,4,(1,.97,.92),(math.radians(38),0,0))
cd=bpy.data.cameras.new('c');co_=bpy.data.objects.new('c',cd);S.collection.objects.link(co_);S.camera=co_;co_.location=(0,-4.1,2.55);d=Vector((0,.55,1.18))-co_.location;co_.rotation_euler=d.to_track_quat('-Z','Y').to_euler();cd.sensor_fit='VERTICAL';cd.angle=math.radians(44);cd.dof.use_dof=True;cd.dof.focus_distance=4.3;cd.dof.aperture_fstop=1.1
S.view_settings.view_transform='Standard';S.view_settings.exposure=-.1;S.render.filepath='/tmp/w/meja.png';bpy.ops.render.render(write_still=True)
