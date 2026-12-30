# latar video fluida11: kebun (samping) dan sungai menyempit (dari atas miring). python kebun.py kebun|sungai [sampel]
import sys
LB=1.3 if sys.argv[-1]=='kebunL' else 1 # kebunL: 1,3x lebih lebar untuk pinggiran Reels
exec(open(__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/dasar_latar.py').read())
from bpy_extras.object_utils import world_to_camera_view as wcv
S.cycles.samples=int(sys.argv[-2]) if len(sys.argv)>2 and sys.argv[-2].isdigit() else 40
R=np.random.default_rng(5)
def rumput(m,P,h,lebar=.012):
    # P: (n,3) pangkal; tiap helai satu segitiga melengkung
    n=len(P);a=R.random(n)*math.tau;H=h*(.6+.8*R.random(n));l=.35*H*(R.random(n)-.2);dx=np.cos(a);dy=np.sin(a);V=np.zeros((n*4,3),np.float32)
    V[0::4]=P+np.c_[-dy*lebar,dx*lebar,0*a];V[1::4]=P+np.c_[dy*lebar,-dx*lebar,0*a];V[2::4]=P+np.c_[dx*l*.4,dy*l*.4,H*.6]+np.c_[dy*lebar*.7,-dx*lebar*.7,0*a];V[3::4]=P+np.c_[dx*l,dy*l,H]
    F=np.arange(n*4).reshape(-1,4);me=bpy.data.meshes.new('r');me.from_pydata(V.tolist(),[],F.tolist());o=bpy.data.objects.new('r',me);S.collection.objects.link(o);me.materials.append(m)
def proj(cam,*p):bpy.context.view_layer.update();q=wcv(S,cam,Vector(p));return (round(-30+q.x*1140),round(-54+(1-q.y)*2027))
S.view_settings.view_transform='Standard'
cd=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',cd);S.collection.objects.link(cam);S.camera=cam
def pot(x,y,s,jenis,m):
    silinder(x,y,.19*s,.13*s,.38*s,m,.19*s,40);silinder(x,y,.37*s,.215*s,.07*s,m,.215*s,40);silinder(x,y,.385*s,.18*s,.05*s,tn,v=30)
    if jenis==0:daun(dn1,x,y,.72*s,.36*s,3400,(1,1,.95))
    elif jenis==1:
        daun(dn2,x,y,.62*s,.28*s,2200,(1,1,.8))
        for k in range(11):
            a=k*2.4;r=.22*s*math.sqrt((k+1)/11);X,Y,Z=x+math.cos(a)*r,y+math.sin(a)*r-.05,(.80+.12*random.random())*s;silinder(X,Y,Z-.12*s,.006,.24*s,dt)
            for j in range(6):
                b=j*math.pi/3;bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=1,location=(X+math.cos(b)*.038*s,Y-.02,Z+math.sin(b)*.038*s));o=bpy.context.object;o.scale=(.03*s,.014*s,.03*s);o.data.materials.append(bg1 if k%2 else bg2)
            bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=.019*s,location=(X,Y-.04,Z));bpy.context.object.data.materials.append(kng)
    else:
        for k in range(17):
            a=k*2.4;t=.25+.5*(k/17);L=(.75-.2*k/17)*s;pts=[];n=9
            for q in range(n+1):
                u=q/n;w=.05*s*math.sin(math.pi*min(1,u*.93+.07))**.8;c=Vector((math.cos(a)*math.sin(t*(.4+u))*u*L,math.sin(a)*math.sin(t*(.4+u))*u*L,.4*s+math.cos(t*(.4+u))*u*L));e=Vector((-math.sin(a),math.cos(a),0))*w;pts+=[Vector((x,y,0))+c-e,Vector((x,y,0))+c+e]
            me=bpy.data.meshes.new('l');me.from_pydata(pts,[],[(2*q,2*q+1,2*q+3,2*q+2) for q in range(n)]);o=bpy.data.objects.new('l',me);S.collection.objects.link(o);me.materials.append(dn3)
if nama.startswith('kebun'):
    langit((.22,.55,.95),(.72,.88,1),1.0)
    tn=bahan((.16,.09,.05),1,'noda',20,.4);pt1=bahan((.80,.30,.15),.7,'noda',12,.10);pt2=bahan((.16,.42,.66),.35);pt3=bahan((.92,.80,.55),.6,'noda',12,.08);dn1=daunan((.13,.42,.08));dn2=daunan((.16,.46,.12));dn3=daunan((.18,.50,.14));dt=bahan((.2,.5,.12),.6);bg1=bahan((.95,.25,.42),.5);bg2=bahan((1,.62,.12),.5);kng=bahan((1,.85,.2),.6)
    tanah=bahan((.20,.36,.09),1,'noda',3,.3);bpy.ops.mesh.primitive_plane_add(size=60,location=(0,18,0));bpy.context.object.data.materials.append(tanah)
    rm=daunan((.20,.44,.09));n=520000;y=2.7-13*R.random(n)**1.15;x=(R.random(n)-.5)*(2.2+.42*(y+11))*1.35*(1.35 if LB>1 else 1);rumput(rm,np.c_[x,y,0*x],.075,.006)
    ky=bahan((.90,.84,.72),.7,'kayu',3,.12)
    for k in range(-24,25):
        x=k*.17+.02;kotak(x,2.9,.62,.125,.035,1.24,ky,.012,0);o=kotak(x,2.9,1.24,.088,.035,.088,ky,.01);o.rotation_euler=(0,math.pi/4,0)
    for z in(.35,.95):kotak(0,2.95,z,9,.05,.10,ky,.01)
    for x,z,r,q in((-2.2,1.35,.75,dn1),(-1.2,1.1,.6,dn2),(2.0,1.4,.8,dn1),(.9,1.05,.5,dn2),(0,.95,.45,dn1)):daun(q,x,3.7,z,r,15000,(1.2,.8,.9))
    bt=bahan((.30,.18,.10),.9,'kayu',4,.3);silinder(-1.6,6.5,1.5,.16,3,bt,.10);daun(dn1,-1.6,6.5,3.6,1.5,26000);silinder(2.3,8.5,1.5,.18,3,bt,.1);daun(dn2,2.3,8.5,3.5,1.7,26000)
    pot(.42,.05,.85,1,pt2);pot(1.03,.12,.85,2,pt3);pot(1.66,0,1.0,0,pt1)
    # tiang keran
    lg_=bahan((.80,.82,.86),.22);lg_.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value=1;mr_=bahan((.85,.10,.10),.35);kotak(-1.80,.30,.55,.13,.13,1.10,bahan((.62,.40,.22),.7,'kayu',4,.25),.015)
    def sil(p,r,h,rot,m,r2=None):o=silinder(*p,r,h,m,r2,28);o.rotation_euler=rot;return o
    sil((-1.66,.24,.90),.034,.20,(0,math.pi/2,0),lg_);sil((-1.73,.24,.90),.060,.03,(0,math.pi/2,0),lg_);sil((-1.565,.24,.865),.036,.13,(0,0,0),lg_);sil((-1.565,.24,.805),.046,.05,(0,0,0),lg_);sil((-1.635,.24,.965),.018,.10,(0,0,0),lg_)
    for a in range(4):b=a*math.pi/2+.4;sil((-1.635+math.cos(b)*.05,.24+math.sin(b)*.05,1.015),.014,.10,(0,math.pi/2,b),mr_)
    matahari(3.4,(1,.94,.80),46,-38,.03)
    cam.location=(0,-15,1.35);cd.sensor_fit='VERTICAL';cam.rotation_euler=(math.radians(88.9),0,0);cd.angle=2*math.atan(3.75*LB/15);cd.dof.use_dof=True;cd.dof.focus_distance=15;cd.dof.aperture_fstop=.55
    print('PX',{k:proj(cam,*p) for k,p in dict(keran=(-1.565,.24,.78),kaki=(-1.1,0,0),kepala=(-1.45,0,1.6),pot1=(.42,.05,.35),pot2=(1.03,.12,.35),pot3=(1.66,0,.42),tanah0=(0,0,0),m1=(1,0,0)).items()})
else:
    langit((.3,.6,1),(.8,.92,1),.9)
    tn=None;sis=lambda y:.62+1.05*(1-math.exp(-(y/1.45)**4)) # setengah lebar; sempit di y=0
    pus=lambda y:.16*math.sin(y*.7)
    nx,ny=300,420;X=np.linspace(-4.2,4.2,nx);Y=np.linspace(-7,7.5,ny);V=[]
    for y in Y:
        w=sis(y);c=pus(y)
        for x in X:
            d=abs(x-c)-w;nn=noise.fractal(Vector((x*.9,y*.9,3)),1,2,5);kn_=noise.fractal(Vector((x*3,y*3,9)),1,2,4)
            tb=1.25*math.exp(-(y/1.9)**2)+.38;z=-.5+ (.5+tb)*(1/(1+math.exp(-(d+.05*kn_-.03)*13)))+(.10*nn+.03*kn_)*(1 if d>0 else .3);V.append((x,y,z))
    F=[(j*nx+i,j*nx+i+1,(j+1)*nx+i+1,(j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)];me=bpy.data.meshes.new('t');me.from_pydata(V,[],F);o=bpy.data.objects.new('t',me);S.collection.objects.link(o)
    for q in me.polygons:q.use_smooth=True
    m=bahan((.30,.56,.14),.95,'noda',2.2,.28);t=m.node_tree;p=t.nodes['Principled BSDF'];lk=p.inputs['Base Color'].links[0].from_socket;g=t.nodes.new('ShaderNodeNewGeometry');sp=t.nodes.new('ShaderNodeSeparateXYZ');t.links.new(g.outputs['Normal'],sp.inputs[0]);rp=t.nodes.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].position=.60;rp.color_ramp.elements[1].position=.80;t.links.new(sp.outputs[2],rp.inputs[0]);bt=t.nodes.new('ShaderNodeTexNoise');bt.inputs['Scale'].default_value=9;bt.inputs['Detail'].default_value=8;rb=t.nodes.new('ShaderNodeValToRGB');rb.color_ramp.elements[0].color=(.20,.15,.11,1);rb.color_ramp.elements[1].color=(.60,.50,.39,1);t.links.new(bt.outputs[0],rb.inputs[0]);mx=t.nodes.new('ShaderNodeMix');mx.data_type='RGBA';t.links.new(rp.outputs[0],mx.inputs[0]);t.links.new(rb.outputs[0],mx.inputs[6]);t.links.new(lk,mx.inputs[7]);t.links.new(mx.outputs[2],p.inputs['Base Color']);me.materials.append(m)
    air=bahan((.05,.42,.62),.08);t=air.node_tree;p=t.nodes['Principled BSDF'];nz=t.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=5;nz.inputs['Detail'].default_value=3;bp=t.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.12;t.links.new(nz.outputs[0],bp.inputs['Height']);t.links.new(bp.outputs[0],p.inputs['Normal']);p.inputs['Alpha'].default_value=.86
    bpy.ops.mesh.primitive_plane_add(size=20,location=(0,0,0));bpy.context.object.data.materials.append(air)
    d1=daunan((.10,.36,.08));d2=daunan((.20,.46,.10));d3=daunan((.06,.27,.10));kb=bahan((.28,.17,.09),.9);bt2=bahan((.52,.48,.43),.9,'noda',6,.3)
    def tinggi(x,y):
        i=int((x+4.2)/8.4*(nx-1));j=int((y+7)/14.5*(ny-1));return V[max(0,min(ny-1,j))*nx+max(0,min(nx-1,i))][2]
    L=[];k=0
    while len(L)<46 and k<4000:
        k+=1;x=random.uniform(-3.3,3.3);y=random.uniform(-6,7);r=random.uniform(.24,.46)
        if abs(x-pus(y))-sis(y)<r+.12 or any((x-a)**2+(y-b)**2<(r+c)**2*.7 for a,b,c in L):continue
        L.append((x,y,r));z=tinggi(x,y);silinder(x,y,z+r*.5,r*.13,r*1.3,kb);daun(random.choice((d1,d2,d3)),x,y,z+r*1.35,r,4200,(1,1,1.05))
    for k in range(60):
        y=random.uniform(-6,6.5);sd=random.choice((-1,1));w=sis(y);gumpal(pus(y)+sd*(w+random.uniform(-.10,.05)),y,.02,random.uniform(.06,.17),bt2,k,.7)
    matahari(3.6,(1,.94,.82),38,-42,.02)
    cd.type='ORTHO';cd.sensor_fit='VERTICAL';cd.ortho_scale=9.0;cam.location=(0,-9.2,12);cam.rotation_euler=(math.radians(36),0,0)
    print('PX',{str(y):(proj(cam,pus(y),y,0),proj(cam,pus(y)-sis(y),y,0)[0],proj(cam,pus(y)+sis(y),y,0)[0]) for y in(-5,-4,-3,-2,-1,0,1,2,3,4,5)})
S.view_settings.exposure=-.1;S.render.filepath=f'/tmp/w/fl_{nama}.png'
if len(sys.argv)>3:S.render.resolution_percentage=40
bpy.ops.render.render(write_still=True)
