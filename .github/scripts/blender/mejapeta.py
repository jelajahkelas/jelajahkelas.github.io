# meja kayu dari atas + kertas kosong + pensil & penghapus (video skala6). 1 satuan = 1 cm; 150 px/cm pada kanvas 1080
import sys
exec(open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/dasar_latar.py').read())
S.cycles.samples=int(sys.argv[-2]) if sys.argv[-2].isdigit() else 60;S.render.resolution_x=1440;S.render.resolution_y=2560 # argumen terakhir mejaL = 1,3x lebih lebar untuk pinggiran Reels
S.view_settings.view_transform='Standard';bg.inputs[0].default_value=(.85,.92,1,1);bg.inputs[1].default_value=.55
XY=lambda px,py:((px-540)/150,(959.5-py)/150)
ky=bahan((.46,.22,.09),.42,'kayu',.42,.42)
for k in range(-3,4):o=kotak(k*3.1+.4,0,-.5,3.08,30,1,ky,.03);o.rotation_euler=(0,0,0)
# kertas: kisi melengkung tipis, sudut kanan bawah sedikit terangkat
x0,y1=XY(50,190);x1,y0=XY(1030,1262);n=60;V=[];F=[]
for j in range(n+1):
    for i in range(n+1):
        u,v=i/n,j/n;z=.012+.010*math.sin(u*5+1)*math.sin(v*4)+.30*max(0,(u+(1-v)-1.72)/.28)**2+.10*max(0,((1-u)+v-1.80)/.20)**2;V.append((x0+(x1-x0)*u,y0+(y1-y0)*v,z))
F=[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)]
me=bpy.data.meshes.new('k');me.from_pydata(V,[],F);o=bpy.data.objects.new('k',me);S.collection.objects.link(o);me.materials.append(bahan((.93,.91,.85),.8,'noda',14,.025))
for q in me.polygons:q.use_smooth=True
sd=o.modifiers.new('s','SOLIDIFY');sd.thickness=.012
def batang(p,q,r,m,r2=None,v=6):
    a=Vector(p);b=Vector(q);d=b-a;bpy.ops.mesh.primitive_cone_add(vertices=v,radius1=r,radius2=r if r2 is None else r2,depth=d.length,location=(a+b)/2);o=bpy.context.object;o.rotation_euler=d.to_track_quat('Z','Y').to_euler();o.data.materials.append(m)
    if v>10:bpy.ops.object.shade_smooth()
    return o
kn=bahan((.98,.66,.08),.35);ky2=bahan((.90,.70,.45),.7);ar=bahan((.06,.06,.07),.4);pk=bahan((.92,.42,.45),.6);lg=bahan((.8,.8,.82),.25);lg.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=1
A=Vector((*XY(120,1470),.36));Bp=Vector((*XY(960,1372),.36));u=(Bp-A).normalized()
batang(A+u*1.0,Bp,.34,kn);batang(A+u*.22,A+u*1.0,.075,ky2,.34,24);batang(A,A+u*.24,.012,ar,.08,16)
batang(Bp,Bp+u*.32,.33,lg,None,24);batang(Bp+u*.32,Bp+u*.72,.31,pk,.29,24)
kotak(0,0,-1.2,40,40,.2,bahan((.10,.05,.03),.9),0)
p=kotak(*XY(230,1735),.42,2.1,1.15,.80,pk,.14,.32);p2=kotak(*XY(262,1724),.42,1.35,1.19,.84,bahan((.16,.36,.72),.5),.03,.32)
matahari(2.6,(1,.94,.84),38,-128,.06);lampu(-5,6,9,520,6,(1,.97,.92),(math.radians(-28),math.radians(-24),0))
# bayangan daun jendela lembut
cd=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',cd);S.collection.objects.link(cam);S.camera=cam;cd.type='ORTHO';cd.sensor_fit='VERTICAL';cd.ortho_scale=2027/150*(1.3 if nama=='mejaL' else 1);cam.location=(0,0,30)
S.view_settings.exposure=-.62;S.render.filepath='/tmp/w/pt/'+('mejaL' if nama=='mejaL' else 'meja')+'.png'
if len(sys.argv)>3:S.render.resolution_percentage=35
bpy.ops.render.render(write_still=True)
