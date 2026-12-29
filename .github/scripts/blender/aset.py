# Aset 3D JELAS dari Blender (bpy): python aset.py  -> o/*.png + o/geo.npz
import bpy,math,time,sys,numpy as np
from mathutils import Vector
rng=np.random.default_rng(7);T0=time.time()
def H(ix,iy,s=0):
    h=(ix.astype(np.int64)*374761393+iy.astype(np.int64)*668265263+s*1274126177)&0xffffffff;h=((h^(h>>13))*1274126177)&0xffffffff;return ((h^(h>>16))&0xffffff)/0xffffff
def vn(x,y,s=0,px=0):
    ix=np.floor(x).astype(int);iy=np.floor(y).astype(int);fx=x-ix;fy=y-iy;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);w=lambda i:(i%px if px else i)
    return (H(w(ix),iy,s)*(1-fx)+H(w(ix+1),iy,s)*fx)*(1-fy)+(H(w(ix),iy+1,s)*(1-fx)+H(w(ix+1),iy+1,s)*fx)*fy
def fbm(x,y,o=5,s=0,px=0):
    a=.5;r=0
    for i in range(o):r=r+a*vn(x,y,s+i,px*2**i);x=x*2;y=y*2;a*=.5
    return r
def vor(x,y,s=0,px=0):
    ix=np.floor(x).astype(int);iy=np.floor(y).astype(int);d1=np.full(x.shape,9.);d2=d1.copy();cid=np.zeros(x.shape)
    for a in(-1,0,1):
        for b in(-1,0,1):
            jx=ix+a;jy=iy+b;wx=jx%px if px else jx;d=np.hypot(jx+H(wx,jy,s)-x,jy+H(wx,jy,s+9)-y);n=d<d1;d2=np.where(n,d1,np.minimum(d2,d));cid=np.where(n,H(wx,jy,s+5),cid);d1=np.minimum(d1,d)
    return d1,d2,cid
def ss(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.samples=40;S.cycles.use_denoising=True;S.view_settings.view_transform='Standard';S.render.image_settings.file_format='PNG';W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1);return S,W
def vmat(r=.9,sp=.2):
    m=bpy.data.materials.new('v');m.use_nodes=True;t=m.node_tree;p=t.nodes['Principled BSDF'];p.inputs['Roughness'].default_value=r;p.inputs['Specular IOR Level'].default_value=sp;a=t.nodes.new('ShaderNodeVertexColor');a.layer_name='c';t.links.new(a.outputs[0],p.inputs['Base Color']);return m
def mesh(name,V,F,C=None,m=None,smooth=True):
    me=bpy.data.meshes.new(name);me.from_pydata(np.asarray(V).tolist(),[],np.asarray(F).tolist() if not isinstance(F,list) else F)
    if C is not None:
        a=me.color_attributes.new('c','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[C,np.ones(len(C))].ravel())
    if smooth:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o)
    if m:me.materials.append(m)
    return o
def gridF(nx,ny):
    a=(np.arange(ny-1)[:,None]*nx+np.arange(nx-1)[None]).ravel();return np.c_[a,a+1,a+nx+1,a+nx]
def shot(S,path,w,h,sx,sun=2.6,sky=.75,dirn=(-1.2,1.6,-2.2)):
    c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=sx;o=bpy.data.objects.new('c',c);o.location=(0,0,8);bpy.context.collection.objects.link(o);S.camera=o;S.render.resolution_x=w;S.render.resolution_y=h
    l=bpy.data.lights.new('l','SUN');l.energy=sun;l.angle=.25;lo=bpy.data.objects.new('l',l);lo.rotation_euler=Vector((-dirn[0],-dirn[1],dirn[2])).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(lo)
    S.world.node_tree.nodes['Background'].inputs[1].default_value=sky;S.render.filepath=path;bpy.ops.render.render(write_still=True);print(path,round(time.time()-T0),flush=True)
mix=lambda a,b,t:np.asarray(a)*(1-t[:,None])+np.asarray(b)*t[:,None]
def soil(path,n,size,seed,peb,px,wet):
    S,W=reset();u=np.linspace(-.52*size,.52*size,n);X,Y=np.meshgrid(u,u);x=X.ravel();y=Y.ravel();qx=x+.12*fbm(x*3,y*3,3,seed);qy=y+.12*fbm(x*3+9,y*3,3,seed+3)
    a1,b1,c1=vor(qx*4.5+50,qy*4.5+50,seed);a2,b2,c2=vor(qx*13+50,qy*13+50,seed+1);a3,_,c3=vor(qx*34+50,qy*34+50,seed+2)
    h=.10*(1-a1)*(.4+c1)+.055*np.sqrt(np.clip(1-a2,0,1))*(.3+c2)+.018*(1-a3)*(.3+c3)+.12*fbm(x*1.5,y*1.5,4,seed+7)
    t=np.clip(.25+.35*c1+.35*c2+.3*(c3-.5)-.35*ss(.5,.95,a2),0,1);C=mix((.075,.034,.016),(.27,.135,.062),t)*(wet+.35*fbm(x*.8+4,y*.8,3,seed+8))[:,None]
    m=vmat();mesh('t',np.c_[x,y,h],gridF(n,n),C,m)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4,radius=1);b=bpy.context.object;bv=np.array([v.co for v in b.data.vertices]);bf=[tuple(p.vertices) for p in b.data.polygons];bpy.data.objects.remove(b)
    for i in range(peb):
        r=.035+.13*rng.random()**2.5;p=(rng.random(2)-.5)*size;s=np.array([1+.5*rng.random(),.75+.4*rng.random(),.7]);v=bv*s;v=v*(1+.22*(fbm(bv[:,0]*1.6+i*7,bv[:,1]*1.6+bv[:,2],3,i)-.5))[:,None];an=rng.random()*6.3;v=np.c_[v[:,0]*math.cos(an)-v[:,1]*math.sin(an),v[:,0]*math.sin(an)+v[:,1]*math.cos(an),v[:,2]]*r+[p[0],p[1],.13];g=.07+.13*rng.random();col=np.array([g*1.22,g,g*.76]);mesh('p',v,bf,col*(.7+.6*fbm(bv[:,0]*6+i,bv[:,1]*6+bv[:,2]*3,3,i))[:,None],m)
    shot(S,path,px,px,size)
def daun():
    S,W=reset();nx,ny=520,360;u,v=np.meshgrid(np.linspace(0,1,nx),np.linspace(-1,1,ny));u=u.ravel();v=v.ravel();x=(u-.5)*2;y=v*.5
    mid=np.exp(-(v/.035)**2)*(1-.6*u);ph=(u*1.12-np.abs(v)*.24+.10*v*v)*7;d=np.abs(ph-np.round(ph))/7;sec=np.exp(-(d/(.0075+.004*(1-np.abs(v))))**2)*ss(1.02,.7,np.abs(v))
    a,b,c=vor(x*26+90+.0*y,y*26+90,3);net=1-ss(0,.10,b-a);h=.05*mid+.022*sec+.006*net-.010*np.cos(ph*2*math.pi)*(1-mid)
    t=np.clip(.5*fbm(x*3+5,y*3+5,4,2)+.22*c,0,1);C=mix((.035,.20,.022),(.12,.42,.05),t);C=mix(C,np.tile((.42,.66,.22),(len(u),1)),np.clip(.85*mid+.6*sec+.16*net,0,1));mesh('d',np.c_[x,y,h],gridF(nx,ny),C,vmat(.45,.4));shot(S,'/tmp/bl/o/daun.png',768,384,2,2.4,.8)
def kulit():
    S,W=reset();nx,ny=1000,500;u,v=np.meshgrid(np.linspace(0,1,nx),np.linspace(0,1,ny));u=u.ravel();v=v.ravel()
    # koordinat berulang di u supaya sambungannya tidak terlihat
    w=.35*(fbm(u*8,v*6,4,3,8)-.5);a,b,c=vor(u*22+w*2,v*5+w*3,4,22);r=ss(.0,.42,b-a);f=fbm(u*64,v*26,4,8,64);h=.10*r+.035*f*r+.02*fbm(u*16,v*40,3,2,16)
    C=mix((.05,.026,.014),(.33,.205,.125),np.clip(r*(.45+.45*c+.35*(f-.4)),0,1));mesh('k',np.c_[(u-.5)*4.1,(v-.5)*2.05,h],gridF(nx,ny),C,vmat());shot(S,'/tmp/bl/o/kulit.png',1024,512,4)
def lingkar():
    S,W=reset();n=620;u=np.linspace(-1.02,1.02,n);X,Y=np.meshgrid(u,u);x=X.ravel();y=Y.ravel();th=np.arctan2(y,x);R=np.hypot(x,y);rr=R*(1+.05*(fbm(np.cos(th)*1.5+5,np.sin(th)*1.5+5,3,2)-.5)*2);k=rr*12;fr=k-np.floor(k);dark=ss(.55,.97,fr)*ss(1.0,.985,fr);gr=fbm(th*60+400,R*3,3,5);crack=np.zeros(len(x))
    for a0,l in((.4,.75),(2.3,.5),(4.1,.62),(5.3,.4)):crack=np.maximum(crack,np.exp(-((np.angle(np.exp(1j*(th-a0-.05*np.sin(R*9))))*R)/.006)**2)*ss(l,l-.2,R)*ss(.02,.1,R))
    C=mix((.80,.56,.31),(.45,.235,.095),np.clip(dark*.95+.22*(gr-.4),0,1));C=C*(1-.22*ss(.45,.1,R))[:,None]*(1-.8*crack)[:,None];h=-.010*dark-.05*crack+.006*gr;mesh('l',np.c_[x,y,h],gridF(n,n),C,vmat());shot(S,'/tmp/bl/o/lingkar.png',768,768,2,2.2,.8)
OUT={}
def simpan(name,o,uv=None,ao=False):
    me=o.data
    if ao:
        S=bpy.context.scene;S.cycles.samples=48;a=me.color_attributes.new('ao','FLOAT_COLOR','POINT');me.color_attributes.active_color=a
        bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
    me.calc_loop_triangles();n=len(me.vertices);V=np.empty(n*3);me.vertices.foreach_get('co',V);V=V.reshape(-1,3);T=np.empty(len(me.loop_triangles)*3,int);me.loop_triangles.foreach_get('vertices',T);OUT[name+'_v']=np.c_[V[:,0],V[:,2],-V[:,1]];OUT[name+'_i']=T
    if uv is not None:OUT[name+'_u']=uv
    if 'c' in me.color_attributes:
        c=np.empty(n*4);me.color_attributes['c'].data.foreach_get('color',c);c=c.reshape(-1,4)[:,:3]
        if ao:
            q=np.empty(n*4);me.color_attributes['ao'].data.foreach_get('color',q);c=c*(.25+.75*np.clip(q.reshape(-1,4)[:,:1]*1.15,0,1))
        OUT[name+'_c']=c
    print(name,n,len(T)//3,round(time.time()-T0),flush=True)
def tubes(P,R,k,cols,V,F,C):
    # P: titik garis tengah (n,3)
    n=len(P);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None]+1e-9;up=np.array([.13,.21,.97]);A=np.cross(T,up);A/=np.linalg.norm(A,axis=1)[:,None]+1e-9;B=np.cross(T,A);b=len(V)
    for i in range(n):
        for j in range(k):
            q=2*math.pi*j/k;V.append(P[i]+R[i]*(A[i]*math.cos(q)+B[i]*math.sin(q)));C.append(cols[i] if np.ndim(cols)>1 else cols)
    for i in range(n-1):
        for j in range(k):F.append((b+i*k+j,b+i*k+(j+1)%k,b+(i+1)*k+(j+1)%k,b+(i+1)*k+j))
def geo():
    reset()
    # daun: bentang x 0..1, dua bentuk (kuncup terlipat & terbuka)
    nx,ny=26,13;U,Q=np.meshgrid(np.linspace(0,1,nx),np.linspace(-1,1,ny));u=U.ravel();q=Q.ravel();wd=.36*np.sin(math.pi*np.clip(u,0,1)**.78)**.85*(1-.12*u);y=q*wd
    z=.16*np.sin(u*2.6)-.30*u*u+.10*np.abs(q)*np.sin(math.pi*u)+.014*np.sin(u*math.pi*9-np.abs(q)*3)*np.abs(q)
    uv=np.c_[u,.5+y/1.0];o=mesh('daun',np.c_[u,y,z],gridF(nx,ny));simpan('daun',o,uv)
    # keping biji (separuh kacang): sisi datar z=0
    n=26;m=12;V=[];C=[]
    for i in range(m+1):
        for j in range(n):
            a=2*math.pi*j/n;r=math.sin(math.pi/2*(1-i/m));zz=math.cos(math.pi/2*(1-i/m));xx=r*math.cos(a);yy=r*math.sin(a);yy=yy*.62-.20*(1-xx*xx)+.10;V.append((xx,yy,zz*.44));C.append((.62,.60,.24) if True else 0)
    V=np.array(V);F=gridF(n,m+1).tolist();F=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(m) for j in range(n)];V=np.r_[V,[[0,-.1,0]]];F+=[(j,len(V)-1,(j+1)%n) for j in range(n)]
    t=fbm(V[:,0]*4+9,V[:,1]*4+9,4,3);o=mesh('keping',V,F,mix((.50,.50,.17),(.74,.70,.34),t));simpan('keping',o)
    # kelopak bunga
    nx,ny=12,9;U,Q=np.meshgrid(np.linspace(0,1,nx),np.linspace(-1,1,ny));u=U.ravel();q=Q.ravel();w=.40*np.sin(math.pi*np.clip(.06+.80*u,0,1))**.7;z=.10*u+.30*u*u*0+.16*q*q*(1-u)+.05*np.sin(q*7+u*3)*u;o=mesh('kelopak',np.c_[u,q*w,z],gridF(nx,ny),mix((.98,.62,.05),(1.,.88,.22),ss(0,.7,u)));simpan('kelopak',o)
    # sarang
    V=[];F=[];C=[]
    for i in range(210):
        lv=rng.random();r0=.78+.50*lv+.10*rng.normal();z0=-.32+.62*lv**1.2+.05*rng.normal();a0=rng.random()*6.283;L=.9+1.1*rng.random();n=8;t=np.linspace(-.5,.5,n);a=a0+t*L;r=r0+.10*np.sin(t*5+i)+.35*t*t;z=z0+.16*rng.normal()*t*2+.05*np.sin(t*7+i);P=np.c_[r*np.cos(a),r*np.sin(a),z];rad=(.018+.022*rng.random())*(1-1.1*np.abs(t)**3*4*.8);g=rng.random();col=np.array((.46,.29,.14))*(.55+.75*g) if i%6 else np.array((.70,.58,.30));tubes(P,np.maximum(rad,.006),4,col,V,F,C)
    for i in range(80):
        a=rng.random()*6.283;r=.75*rng.random()**.5;L=.5+.5*rng.random();b=rng.random()*6.28;t=np.linspace(-.5,.5,5);P=np.c_[r*math.cos(a)+L*t*math.cos(b),r*math.sin(a)+L*t*math.sin(b),-.36+.35*(r**2)+.05*rng.random()+.10*t*t];tubes(P,np.full(5,.018),4,np.array((.62,.45,.22))*(.6+.6*rng.random()),V,F,C)
    o=mesh('sarang',V,F,np.array(C));simpan('sarang',o,None,True)
    # pohon: batang bercabang + gugus daun
    reset();V=[];F=[];C=[];tips=[]
    def cab(p,d,L,r,lv):
        n=7;P=[np.array(p,float)];d=np.array(d,float)
        for i in range(n-1):
            d=d+rng.normal(size=3)*.09+np.array((0,0,.05));d/=np.linalg.norm(d);P.append(P[-1]+d*L/(n-1))
        P=np.array(P);R=np.linspace(r,r*.62,n)
        if lv==0:R=R*(1+.9*np.exp(-np.linspace(0,1,n)*7))
        tubes(P,R,max(4,9-lv*2),np.array((.30,.185,.11))*(.8+.4*rng.random()),V,F,C)
        if lv>=3:tips.append(P[-1]);tips.append(P[3]);return
        if lv==2:tips.append(P[-1])
        k=(5,4,3)[lv];o0=rng.random()*6.28
        for j in range(k):
            a=o0+j*6.283/k+rng.normal()*.3;s=.75+.3*rng.random();nd=np.array((math.cos(a)*s,math.sin(a)*s,.75 if lv==0 else .45));at=P[-1] if j<2 else P[3+rng.integers(0,3)];cab(at,d*.55+nd,L*(.72 if lv else .62)*(.85+.3*rng.random()),r*.56,lv+1)
    cab((0,0,0),(0,0,1),1.5,.17,0);tips=np.array(tips);cen=tips.mean(0);print('tips',len(tips))
    for p in tips:
        for j in range(24):
            q=p+rng.normal(size=3)*.21;s=.095+.06*rng.random();nrm=(q-cen);nrm/=np.linalg.norm(nrm)+1e-6;nrm=nrm*.8+rng.normal(size=3)*.45+np.array((0,0,.35));nrm/=np.linalg.norm(nrm);a=np.cross(nrm,rng.normal(size=3));a/=np.linalg.norm(a);b=np.cross(nrm,a);k=len(V);V+= [q-a*s,q+b*s*.5,q+a*s,q-b*s*.5];F.append((k,k+1,k+2,k+3));g=rng.random();col=np.array((.16,.50,.07))*(1-g)+np.array((.42,.78,.14))*g;C+=[col]*4
    o=mesh('pohon',V,F,np.array(C),None,False);simpan('pohon',o,None,True)
    np.savez('/tmp/bl/o/geo.npz',**OUT)
W=[a for a in sys.argv[1:] if a!='none'] if 'none' in sys.argv else sys.argv[1:] or['depan','atas','daun','kulit','lingkar','geo']
if'depan'in W:soil('/tmp/bl/o/depan.png',760,4.5,11,85,1024,.62)
if'atas'in W:soil('/tmp/bl/o/atas.png',560,3.2,31,30,512,.85)
if'daun'in W:daun()
if'kulit'in W:kulit()
if'lingkar'in W:lingkar()
if'geo'in W:geo()
