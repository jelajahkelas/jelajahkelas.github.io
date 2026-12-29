import bpy,math,sys,os,numpy as np,time
MODE=os.environ.get('MODE','semua');W,H,SPL=int(sys.argv[-3]),int(sys.argv[-2]),int(sys.argv[-1])
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.samples=SPL;S.cycles.use_denoising=True;S.cycles.volume_step_rate=2;S.cycles.volume_max_steps=128;S.cycles.max_bounces=5;S.cycles.volume_bounces=1
rng=np.random.default_rng(4)
def nz(x,y,s,o=5,seed=0,ridge=False):
    r=np.random.default_rng(seed);t=np.zeros_like(x);a=1;tot=0
    for k in range(o):
        g=r.random((257,257));u=(x*s*2**k+r.random()*200)%256;v=(y*s*2**k+r.random()*200)%256;i=u.astype(int);j=v.astype(int);fu=u-i;fv=v-j;fu=fu*fu*(3-2*fu);fv=fv*fv*(3-2*fv);g[256]=g[0];g[:,256]=g[:,0];q=(g[i,j]*(1-fu)+g[i+1,j]*fu)*(1-fv)+(g[i,j+1]*(1-fu)+g[i+1,j+1]*fu)*fv
        if ridge:q=1-abs(2*q-1)
        t+=a*q;tot+=a;a*=.5
    return t/tot
# satuan: 1 = 100 m. gunung di (0,60), tinggi ~27
CX,CY,HT=1.5,62,27
def tinggi(x,y):
    dx,dy=x-CX,y-CY;r=np.hypot(dx,dy);th=np.arctan2(dy,dx);h=HT*np.exp(-r/17.5)*1.12-1.2
    alur=nz(np.cos(th)*7+9,np.sin(th)*7+9+r*.035,1.0,4,3,True);h-=(alur**1.5)*np.clip(r/7,0,1)*np.exp(-r/22)*4.6
    rim=2.3+.35*np.sin(th*3+1)+.5*(nz(x,y,.6,3,8)-.5);kaw=np.clip((rim-r)/1.6,0,1);puncak=HT*np.exp(-rim/17.5)*1.12-1.2;h=np.where(r<rim+.3,np.minimum(h,puncak+.4*np.sin(th*2)+.5*nz(x,y,1.2,3,5)),h)-kaw*3.2
    h+=(nz(x,y,.35,6,2,True)-.5)*1.9*np.clip(r/6,.25,1);bukit=(nz(x,y,.055,5,7)-.42)*17*np.clip((r-20)/22,0,1);return np.maximum(h,-.6)+np.maximum(bukit,0)
N=900;ys=np.linspace(-8,1,N)**1;v=np.linspace(0,1,N);Y=-6+130*v**1.35;U=np.linspace(-1,1,N)
yy=np.repeat(Y,N);xx=np.tile(U,N)*(10+yy*.62+8);zz=tinggi(xx,yy)
def grid(nm,V,nx,ny):
    me=bpy.data.meshes.new(nm);i=np.arange((ny-1)*(nx-1));a=i//(nx-1)*nx+i%(nx-1);f=np.c_[a,a+1,a+nx+1,a+nx];me.vertices.add(len(V));me.vertices.foreach_set('co',V.astype('f4').ravel());me.loops.add(f.size);me.loops.foreach_set('vertex_index',f.ravel().astype('i4'));me.polygons.add(len(f));me.polygons.foreach_set('loop_start',np.arange(len(f))*4);me.update();me.polygons.foreach_set('use_smooth',[True]*len(f));o=bpy.data.objects.new(nm,me);S.collection.objects.link(o);return o
g=grid('tanah',np.c_[xx,yy,zz],N,N)
r=np.hypot(xx-CX,yy-CY);th=np.arctan2(yy-CY,xx-CX);G=zz.reshape(N,N)
# lereng untuk batas hutan
sx=np.gradient(G,axis=1)/(np.gradient(xx.reshape(N,N),axis=1)+1e-6);sy=np.gradient(G,axis=0)/(np.gradient(yy.reshape(N,N),axis=0)+1e-6);lr=np.hypot(sx,sy).ravel()
hut=np.clip((9.5+4*(nz(xx,yy,.25,4,11)-.5)-zz)/2.2,0,1)*np.clip((1.9-lr)/.5,0,1)
lava=np.zeros(len(xx))
for a0,w0,pj in((-1.80,.02,15),(-1.36,.012,9),(-1.62,.01,6)):
    c=a0+.13*np.sin(r*.6)+.07*np.sin(r*1.7+1);lava=np.maximum(lava,np.exp(-((th-c)*np.maximum(r,1.5)/(.10+w0*4+.018*r))**2)*np.clip((pj-r)/3,0,1)*np.clip((r-1.7)/.5,0,1))
lava=np.maximum(lava,np.clip((1.75-r)/.4,0,1));lava*=.35+.9*nz(xx,yy,2.2,4,21,True)
A=g.data.color_attributes.new('m','FLOAT_COLOR','POINT');A.data.foreach_set('color',np.c_[hut,np.clip(lava,0,1),np.clip((r-2)/14,0,1),np.ones(len(xx))].astype('f4').ravel())
def img(p,cs='sRGB'):i=bpy.data.images.load(p);i.colorspace_settings.name=cs;return i
m=bpy.data.materials.new('t');m.use_nodes=True;t=m.node_tree;L=t.links.new;n=t.nodes;P=n['Principled BSDF'];P.inputs['Roughness'].default_value=.93;P.inputs['Specular IOR Level'].default_value=.15
at=n.new('ShaderNodeVertexColor');at.layer_name='m';sp=n.new('ShaderNodeSeparateColor');L(at.outputs[0],sp.inputs[0]);co=n.new('ShaderNodeTexCoord')
def tx(p,s,rot=0):
    mp=n.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(s,s,s);mp.inputs['Rotation'].default_value=(0,0,rot);L(co.outputs['Object'],mp.inputs[0]);i=n.new('ShaderNodeTexImage');i.image=img(p);i.projection='BOX';i.projection_blend=.4;L(mp.outputs[0],i.inputs[0]);return i
def mix(a,b,f,md='MIX'):
    x=n.new('ShaderNodeMix');x.data_type='RGBA';x.blend_type=md
    if hasattr(f,'is_output'):L(f,x.inputs[0])
    else:x.inputs[0].default_value=f
    for s,k in((a,6),(b,7)):
        if hasattr(s,'is_output'):L(s,x.inputs[k])
        else:x.inputs[k].default_value=s
    return x.outputs[2]
b1=tx('/tmp/bl/ai/batu.png',.55);b2=tx('/tmp/bl/ai/batu.png',.13,.7);bt=mix(b1.outputs[0],b2.outputs[0],.5);abu=n.new('ShaderNodeTexNoise');abu.inputs['Scale'].default_value=.25;abu.inputs['Detail'].default_value=8;L(co.outputs['Object'],abu.inputs[0])
bt=mix(bt,(.23,.17,.135,1),.45);bt=mix(bt,(.62,.55,.50,1),.35,'MULTIPLY');bt=mix(bt,(.30,.25,.22,1),abu.outputs[0],'SOFT_LIGHT')
h1=tx('/tmp/bl/ai/hutan.png',.28,.3);hj=mix(h1.outputs[0],(.55,.62,.40,1),.5,'MULTIPLY');ds=mix(bt,hj,sp.outputs[0]);L(ds,P.inputs['Base Color'])
ln=n.new('ShaderNodeTexNoise');ln.inputs['Scale'].default_value=5;ln.inputs['Detail'].default_value=7;L(co.outputs['Object'],ln.inputs[0]);mm=n.new('ShaderNodeMath');mm.operation='MULTIPLY';L(sp.outputs[1],mm.inputs[0]);L(ln.outputs[0],mm.inputs[1]);cr=n.new('ShaderNodeValToRGB');e=cr.color_ramp.elements;e[0].position=.14;e[0].color=(0,0,0,1);e[1].position=.55;e[1].color=(1,.42,.06,1);q=e.new(.27);q.color=(.75,.05,.005,1);L(mm.outputs[0],cr.inputs[0]);L(cr.outputs[0],P.inputs['Emission Color']);P.inputs['Emission Strength'].default_value=4.2
bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.75;bp.inputs['Distance'].default_value=.25;L(b1.outputs[0],bp.inputs['Height']);L(bp.outputs[0],P.inputs['Normal']);g.data.materials.append(m)
# pohon: tajuk tersebar
def tajuk(s):
    import bmesh
    from mathutils import noise,Vector
    bm=bmesh.new();bmesh.ops.create_icosphere(bm,subdivisions=3,radius=1)
    for w in bm.verts:
        d=noise.fractal(w.co*2.3+Vector((s*9,0,0)),1,2,4);w.co*=1+.42*d;w.co.z*=.78
    me=bpy.data.meshes.new('tj%d'%s);bm.to_mesh(me);o=bpy.data.objects.new('tj%d'%s,me);S.collection.objects.link(o);mt=bpy.data.materials.new('d%d'%s);mt.use_nodes=True;nt=mt.node_tree;p=nt.nodes['Principled BSDF'];p.inputs['Roughness'].default_value=.75;ob=nt.nodes.new('ShaderNodeObjectInfo');rp=nt.nodes.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].color=(.012,.035,.007,1);rp.color_ramp.elements[1].color=(.075,.12,.022,1);nt.links.new(ob.outputs['Random'],rp.inputs[0]);tc=nt.nodes.new('ShaderNodeTexCoord');im=nt.nodes.new('ShaderNodeTexImage');im.image=bpy.data.images['hutan.png'];im.projection='BOX';mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(.35,.35,.35);nt.links.new(tc.outputs['Object'],mp.inputs[0]);nt.links.new(mp.outputs[0],im.inputs[0]);mx=nt.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='OVERLAY';mx.inputs[0].default_value=.8;nt.links.new(rp.outputs[0],mx.inputs[6]);nt.links.new(im.outputs[0],mx.inputs[7]);nt.links.new(mx.outputs[2],p.inputs['Base Color']);me.materials.append(mt);o.location=(0,-500,0);return o
TJ=[tajuk(i) for i in range(5)];K=60000;kv=rng.random(K);py=-5+75*kv**1.7;px=(rng.random(K)*2-1)*(10+py*.55+6);pz=tinggi(px,py);pr=np.hypot(px-CX,py-CY);ok=(pz<8.5+3*(nz(px,py,.25,4,11)-.5))&(pr>9);px,py,pz=px[ok],py[ok],pz[ok];print('pohon',len(px))
col=bpy.data.collections.new('pohon');S.collection.children.link(col);sk=(.10+.10*rng.random(len(px)))*(1+np.clip(py/70,0,1)*.9)
for i in range(len(px)):
    o=bpy.data.objects.new('p',TJ[i%5].data);s=sk[i];o.location=(px[i],py[i],pz[i]+s*.55);o.scale=(s,s,s*(.9+.5*rng.random()));o.rotation_euler=(0,0,rng.random()*6.3);col.objects.link(o)
# asap: volume
bpy.ops.mesh.primitive_cube_add(size=1);k=bpy.context.object;k.location=(CX+6,CY,HT+15);k.scale=(30,16,38);bpy.ops.object.transform_apply(location=False,scale=True)
mv=bpy.data.materials.new('v');mv.use_nodes=True;t2=mv.node_tree;n2=t2.nodes;n2.remove(n2['Principled BSDF']);pv=n2.new('ShaderNodeVolumePrincipled');t2.links.new(pv.outputs[0],n2['Material Output'].inputs['Volume']);pv.inputs['Color'].default_value=(.62,.58,.57,1);pv.inputs['Anisotropy'].default_value=.35
tc=n2.new('ShaderNodeTexCoord');sx_=n2.new('ShaderNodeSeparateXYZ');t2.links.new(tc.outputs['Object'],sx_.inputs[0])
def M(op,a,b=None,c=None):
    x=n2.new('ShaderNodeMath');x.operation=op
    for i,w in enumerate((a,b,c)):
        if w is None:continue
        if hasattr(w,'is_output'):t2.links.new(w,x.inputs[i])
        else:x.inputs[i].default_value=w
    return x.outputs[0]
u=M('ADD',sx_.outputs[2],19.6) # tinggi di atas kawah
cx=M('MULTIPLY',M('POWER',M('MAXIMUM',u,0),1.55),.052);rx=M('ADD',M('MULTIPLY',M('POWER',M('MAXIMUM',u,.01),.80),.62),1.0);dx=M('SUBTRACT',M('ADD',sx_.outputs[0],6),cx);rr=M('SQRT',M('ADD',M('MULTIPLY',dx,dx),M('MULTIPLY',sx_.outputs[1],sx_.outputs[1])))
GER=[];MP=n2.new('ShaderNodeMapping');t2.links.new(tc.outputs['Object'],MP.inputs[0])
def ns(sc,d,det):
    q=n2.new('ShaderNodeTexNoise');q.inputs['Scale'].default_value=sc;q.inputs['Detail'].default_value=det;q.inputs['Roughness'].default_value=.58;q.inputs['Distortion'].default_value=d;q.noise_dimensions='4D';GER.append(q);t2.links.new(MP.outputs[0],q.inputs['Vector']);return q.outputs[0]
bil=M('ADD',M('MULTIPLY',M('SUBTRACT',ns(.22,.3,2),.5),2.1),M('MULTIPLY',M('SUBTRACT',ns(.75,.4,6),.5),1.5));f=M('SUBTRACT',M('SUBTRACT',1.0,M('DIVIDE',rr,rx)),M('MULTIPLY',bil,-1));dn=M('MULTIPLY',M('MINIMUM',M('MAXIMUM',M('MULTIPLY',f,4.0),0),1),M('MULTIPLY',M('GREATER_THAN',u,-1.2),M('MAXIMUM',M('SUBTRACT',2.4,M('MULTIPLY',u,.052)),.25)));t2.links.new(dn,pv.inputs['Density']);k.data.materials.append(mv)
# kabut lembah & udara
bpy.ops.mesh.primitive_cube_add(size=1);kb=bpy.context.object;kb.location=(0,70,2.5);kb.scale=(260,170,7);mk=bpy.data.materials.new('kb');mk.use_nodes=True;nk=mk.node_tree;nk.nodes.remove(nk.nodes['Principled BSDF']);vs=nk.nodes.new('ShaderNodeVolumeScatter');vs.inputs['Density'].default_value=.0105;vs.inputs['Anisotropy'].default_value=.5;vs.inputs['Color'].default_value=(1,.86,.74,1);nk.links.new(vs.outputs[0],nk.nodes['Material Output'].inputs['Volume']);kb.data.materials.append(mk)
# langit AI di belakang (bidang), cahaya sore
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;wn=w.node_tree;bg=wn.nodes['Background'];bg.inputs[0].default_value=(.42,.52,.72,1);bg.inputs[1].default_value=.55
bpy.ops.mesh.primitive_plane_add(size=1);lp=bpy.context.object;lp.location=(6,260,96);lp.rotation_euler=(math.pi/2,0,0);lp.scale=(430,213,1);ml=bpy.data.materials.new('l');ml.use_nodes=True;nl=ml.node_tree;nl.nodes.remove(nl.nodes['Principled BSDF']);em=nl.nodes.new('ShaderNodeEmission');il=nl.nodes.new('ShaderNodeTexImage');il.image=img('/tmp/bl/ai/langit.png');il.extension='EXTEND';nl.links.new(il.outputs[0],em.inputs[0]);em.inputs[1].default_value=1.0;nl.links.new(em.outputs[0],nl.nodes['Material Output'].inputs[0]);lp.data.materials.append(ml);lp.visible_shadow=False;lp.visible_diffuse=False;lp.visible_volume_scatter=False
s=bpy.data.lights.new('s','SUN');s.energy=5.2;s.angle=.012;s.color=(1,.70,.44);so=bpy.data.objects.new('s',s);so.rotation_euler=(math.radians(66),0,math.radians(-58));S.collection.objects.link(so)
gl=bpy.data.lights.new('g','POINT');gl.energy=42000;gl.color=(1,.25,.05);gl.shadow_soft_size=1.2;go=bpy.data.objects.new('g',gl);go.location=(CX,CY,HT+.3);S.collection.objects.link(go)
cam=bpy.data.cameras.new('c');cam.lens=38;cam.sensor_fit='VERTICAL';cam.sensor_height=36;c=bpy.data.objects.new('c',cam);S.collection.objects.link(c);S.camera=c;c.location=(0,-9,float(tinggi(np.array([0.]),np.array([-9.]))[0])+5.2);c.rotation_euler=(math.radians(99.5),0,0);cam.clip_end=2000
S.render.resolution_x=W;S.render.resolution_y=H;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.15;S.render.image_settings.file_format='PNG';D='/tmp/bl/ai/'
def jalan(f):S.render.filepath=D+f;t0=time.time();bpy.ops.render.render(write_still=True);print('RENDER',f,round(time.time()-t0,1),flush=True)
def polos(warna):
    mt=bpy.data.materials.new('px');mt.use_nodes=True;nt=mt.node_tree;nt.nodes.remove(nt.nodes['Principled BSDF']);e=nt.nodes.new('ShaderNodeEmission');warna(nt,e);nt.links.new(e.outputs[0],nt.nodes['Material Output'].inputs[0]);return mt
if MODE=='pelat':
    k.hide_render=True;mm.inputs[1].default_value=0
    for l_ in list(t.links):
        if l_.to_socket==mm.inputs[1] or l_.to_socket==P.inputs['Emission Color']:t.links.remove(l_)
    P.inputs['Emission Strength'].default_value=0;gl.energy=9000;jalan('p_dasar.png')
if MODE=='data':
    # R: topeng lahar, G: jarak dari kawah (arah aliran), B: kedalaman
    k.hide_render=True;kb.hide_render=True;S.view_settings.view_transform='Raw';S.view_settings.look='None';S.view_settings.exposure=0;S.cycles.use_denoising=False
    def w1(nt,e):
        a=nt.nodes.new('ShaderNodeVertexColor');a.layer_name='m';sp=nt.nodes.new('ShaderNodeSeparateColor');nt.links.new(a.outputs[0],sp.inputs[0]);cd=nt.nodes.new('ShaderNodeCameraData');dv=nt.nodes.new('ShaderNodeMath');dv.operation='DIVIDE';nt.links.new(cd.outputs['View Z Depth'],dv.inputs[0]);dv.inputs[1].default_value=150;cb=nt.nodes.new('ShaderNodeCombineColor');nt.links.new(sp.outputs[1],cb.inputs[0]);nt.links.new(sp.outputs[2],cb.inputs[1]);nt.links.new(dv.outputs[0],cb.inputs[2]);nt.links.new(cb.outputs[0],e.inputs[0])
    m2=polos(w1);g.data.materials.clear();g.data.materials.append(m2)
    for o in TJ:o.data.materials.clear();o.data.materials.append(m2)
    lp.hide_render=True;bg.inputs[1].default_value=0;S.render.image_settings.color_depth='16';jalan('p_data.png')
if MODE=='asap':
    kb.hide_render=True;lp.hide_render=True;S.render.film_transparent=True;S.render.image_settings.color_mode='RGBA';S.render.use_persistent_data=True;col.hide_render=True;g.is_holdout=True;S.cycles.volume_bounces=2;S.cycles.volume_step_rate=2.5;gl.energy=52000
    # potong ke daerah asap
    S.render.use_border=True;S.render.use_crop_to_border=True;S.render.border_min_x=.30;S.render.border_max_x=1;S.render.border_min_y=.555;S.render.border_max_y=1
    a,b=map(int,os.environ['FR'].split('-'))
    for f in range(a,b):
        T_=f/8;MP.inputs['Location'].default_value=(-.32*T_,0,-1.15*T_)
        for q in GER:q.inputs['W'].default_value=.10*T_*(1.6 if q.inputs['Scale'].default_value>.5 else 1)
        jalan('asap/%03d.png'%f)
