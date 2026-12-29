# Aset sel hewan, sel tumbuhan, organel, jantung -> o/sel.npz
import sys;sys.argv=['x','none'];exec(open('/tmp/bl/aset.py').read())
rng=np.random.default_rng(5);TAU=2*math.pi
def fbm3(p,s=0,f=3,o=3):return (fbm(p[:,0]*f+20,p[:,1]*f+20,o,s)+fbm(p[:,1]*f+40,p[:,2]*f+40,o,s+3)+fbm(p[:,2]*f+60,p[:,0]*f+60,o,s+6))/3
def naikH(x,y):return .11*min(1,math.hypot(x/1.0,y/1.04)*1.05)**5
def naikT(x,y):return .10*min(1,((abs(x)/.93)**5+(abs(y)/1.23)**5)**.2)**5
class M:
    def __init__(s):s.V=[];s.F=[];s.C=[];s.n=0
    def add(s,V,F,C):
        V=np.asarray(V,float);C=np.broadcast_to(np.asarray(C,float),(len(V),3));s.V.append(V);s.F+=[tuple(int(i)+s.n for i in f) for f in F];s.C.append(C);s.n+=len(V);return s
    def tr(s,scale=1,rot=0,pos=(0,0,0),tilt=0):
        V=np.concatenate(s.V)*scale;c,q=math.cos(tilt),math.sin(tilt);V=np.c_[V[:,0],V[:,1]*c-V[:,2]*q,V[:,1]*q+V[:,2]*c];c,q=math.cos(rot),math.sin(rot);V=np.c_[V[:,0]*c-V[:,1]*q,V[:,0]*q+V[:,1]*c,V[:,2]]+np.array(pos);s.V=[V];s.C=[np.concatenate(s.C)];return s
    def balik(s):s.F=[f[::-1] for f in s.F];return s
    def gab(s,o):return s.add(np.concatenate(o.V),o.F,np.concatenate(o.C))
    def obj(s,name,m):return mesh(name,np.concatenate(s.V),s.F,np.clip(np.concatenate(s.C),0,1),m)
def ring(P,rows):
    # P garis tepi (n,2); rows (skala, geser keluar, z, warna)
    n=len(P);T=np.roll(P,-1,0)-np.roll(P,1,0);T/=np.linalg.norm(T,axis=1)[:,None];N=np.c_[T[:,1],-T[:,0]];V=[];C=[]
    for s,d,z,c in rows:
        q=P*s+N*d;V.append(np.c_[q,np.full(n,z)]);C.append(np.tile(c,(n,1)))
    F=[(i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n) for i in range(len(rows)-1) for j in range(n)];return np.concatenate(V),F,np.concatenate(C)
def bump(d0,d1,h,c,k=5,z0=0):return [(1,d0+(d1-d0)*(.5-.5*math.cos(math.pi*i/k)),z0+h*math.sin(math.pi*i/k),c) for i in range(k+1)]
def muka(P,nr,dep,cf,hf=None,cx=(0,0)):
    n=len(P);r=np.linspace(0,1,nr)**.8;V=[];
    for a in r[1:]:V.append(np.c_[P*a,np.full(n,0.)])
    V=np.concatenate([[[0,0,0]]]+V);rr=np.r_[0,np.repeat(r[1:],n)];z=-dep*(1-rr**5);
    if hf is not None:z=z+hf(V[:,0],V[:,1])*(1-ss(.9,1,rr))
    V[:,2]=z;F=[(0,1+j,1+(j+1)%n) for j in range(n)]+[(1+(i-1)*n+j,1+i*n+j,1+i*n+(j+1)%n,1+(i-1)*n+(j+1)%n) for i in range(1,nr-1) for j in range(n)];return V,F,cf(V)
def sph(c,r,col,n=12,m=8,sq=(1,1,1),nz=0):
    V=[];F=[]
    for i in range(m+1):
        a=math.pi*i/m
        for j in range(n):b=TAU*j/n;V.append((math.sin(a)*math.cos(b),math.sin(a)*math.sin(b),math.cos(a)))
    V=np.array(V)
    if nz:V=V*(1+nz*(fbm3(V,3,2.2)-.5))[:,None]
    for i in range(m):
        for j in range(n):F.append((i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n))
    return V*r*np.array(sq)+np.array(c),F,col
def pipa(o,P,r,col,k=8,tutup=True):
    V=[];F=[];C=[];P=np.asarray(P,float);R=np.broadcast_to(np.asarray(r,float),(len(P),)).copy()
    if tutup:R[0]*=.35;R[-1]*=.35
    tubes(P,R,k,np.asarray(col,float),V,F,C);n=len(P);b=len(V);V+= [P[0],P[-1]];C+=[np.asarray(col,float)]*2
    for j in range(k):F.append((b,(j+1)%k,j));F.append((b+1,(n-1)*k+j,(n-1)*k+(j+1)%k))
    o.add(V,F,C)
def kapsul(L,w,n=56,bend=0):
    # garis tepi berbentuk kapsul (berlawanan jarum jam)
    t=np.linspace(0,TAU,n,False);x=np.sign(np.cos(t))*np.abs(np.cos(t))**.62*L;y=np.sign(np.sin(t))*np.abs(np.sin(t))**.75*w;return np.c_[x,y+bend*(x/L)**2]
def mito(hi=False):
    o=M();L,w=1,.46;n=72 if hi else 32;P=kapsul(L,w,n);cO=(.93,.38,.10);cI=(1.,.66,.26);cG=(.80,.23,.07)
    o.add(*ring(P,bump(-.10,-.045,.05,(1.,.72,.34),3 if not hi else 5)+bump(-.045,.045,.10,cO,4 if not hi else 7)+[(1,.04,-.12,cO),(.93,.0,-.28,cO),(.7,0,-.40,cO),(.3,0,-.45,cO),(.01,0,-.46,cO)]))
    nx,ny=(96,34) if hi else (36,13);X,Y=np.meshgrid(np.linspace(-1,1,nx),np.linspace(-1,1,ny));x=X.ravel();y=Y.ravel();hw=w*(1-np.abs(x)**3.4)**.62;px=x*(L-.03);py=y*(hw-.02).clip(.01);k=9 if hi else 7;ph=(x*.5+.5)*k+.09*np.sin(y*5+x*4);i=np.floor(ph);f=np.abs(ph-i-.5);side=np.where(i%2==0,1,-1);rg=np.exp(-(f/.20)**4)*ss(-.62,-.30,y*side)*ss(1,.93,np.abs(x));z=-.13+.17*rg;t=rg;C=mix(cG,cI,t);o.add(np.c_[px,py,z],gridF(nx,ny),C);return o
def kloro(hi=False):
    o=M();L,w=1,.52;n=72 if hi else 32;P=kapsul(L,w,n);g1=(.16,.50,.08);o.add(*ring(P,bump(-.09,-.04,.04,(.45,.78,.22),3)+bump(-.04,.045,.09,g1,5)+[(1,.04,-.12,g1),(.93,0,-.28,g1),(.7,0,-.38,g1),(.3,0,-.43,g1),(.01,0,-.44,g1)]))
    o.add(*muka(P*.97,7 if hi else 4,.12,lambda V:mix((.42,.74,.20),(.60,.87,.34),fbm(V[:,0]*5+9,V[:,1]*5+9,3,4))))
    k=20 if hi else 8;pts=[(-.68,.02),(-.40,.20),(-.38,-.20),(-.08,.03),(.20,.24),(.22,-.20),(.50,.05),(.76,.0)] if hi else [(-.60,.0),(-.22,.15),(-.10,-.20),(.26,.10),(.62,-.04)]
    for q,(x,y) in enumerate(pts):
        nd=(5,4,6,5,4,6,5,3)[q] if hi else 3;r=.135 if hi else .17
        for i in range(nd):
            z=-.11+i*.052;a=np.linspace(0,TAU,k,False);c=np.array((.06,.33,.05))*(1+.12*i);Pq=np.c_[x+r*np.cos(a),y+r*np.sin(a)*.95+i*.004];V=np.r_[np.c_[Pq,np.full(k,z)],np.c_[Pq,np.full(k,z+.036)],np.c_[(Pq-[x,y])*.86+[x,y],np.full(k,z+.045)],[[x,y,z+.045]]];F=[(j,(j+1)%k,k+(j+1)%k,k+j) for j in range(k)]+[(k+j,k+(j+1)%k,2*k+(j+1)%k,2*k+j) for j in range(k)]+[(2*k+j,2*k+(j+1)%k,3*k) for j in range(k)];o.add(V,F,c)
    if hi:
        for a,b in((0,3),(1,4),(2,5),(3,6),(6,7),(1,3),(3,5)):
            A=np.array(pts[a]+(-.02,));B=np.array(pts[b]+(-.02,));u=np.linspace(0,1,6)[:,None];pipa(o,A+(B-A)*u,.018,(.10,.42,.07),5,False)
    return o
def inti():
    o=M();n=64;t=np.linspace(0,TAU,n,False);P=np.c_[np.cos(t),np.sin(t)]*(1+.02*np.sin(t*3))[:,None];a=(.44,.24,.72);o.add(*ring(P,bump(-.14,-.07,.06,(.66,.47,.90),4)+bump(-.07,.05,.12,a,6)+[(1,.05,-.15,a),(.97,0,-.4,a),(.8,0,-.7,a),(.5,0,-.92,a),(.01,0,-1,a)]))
    o.add(*muka(P*.97,12,.22,lambda V:mix((.60,.42,.86),(.80,.66,.97),fbm(V[:,0]*4+9,V[:,1]*4+9,3,4))))
    for i in range(9): # benang kromatin
        c=rng.random()*TAU;r=.35+.38*rng.random();u=np.linspace(0,1,16);wv=rng.random()*6;x=r*np.cos(c+u*1.7)+.10*np.sin(u*13+wv);y=r*np.sin(c+u*1.7)+.10*np.cos(u*11+wv);m=np.hypot(x,y);k=np.minimum(1,.80/m);pipa(o,np.c_[x*k,y*k,-.17+.05*np.sin(u*9+i)],.036,(.36,.16,.62),6)
    o.add(*sph((.12,-.05,-.10),.27,(.86,.30,.55),20,12,nz=.18));return o
def retikulum(k=4,ribo=True):
    o=M()
    for i in range(k):
        r=1.0+.17*i;a=np.linspace(-.85+.08*i,1.0-.10*i,26);w=.035*np.sin(a*9+i*1.4);P=np.c_[(r+w)*np.cos(a),(r+w)*np.sin(a)];n=26
        T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];N=np.c_[-T[:,1],T[:,0]];h=.045*np.r_[.3,np.ones(24),.3];z0,z1=-.12,.05;c=(.30,.55,.90);d=(.50,.74,.98);R=[(h,z0,c),(h,z1-.02,c),(h*.6,z1+.012,d),(-h*.6,z1+.012,d),(-h,z1-.02,c),(-h,z0,c)];V=np.concatenate([np.c_[P+N*q[:,None],np.full(n,z)] for q,z,_ in R]);F=[(b*n+j,b*n+j+1,(b+1)*n+j+1,(b+1)*n+j) for b in range(5) for j in range(n-1)];o.add(V,F,np.concatenate([np.tile(c_,(n,1)) for _,_,c_ in R]))
        if ribo:
            for j in range(1,25,3):q=sph(np.r_[P[j]+N[j]*.05,.05],.032,(.86,.22,.30),6,4);o.add(q[0],[f[::-1] for f in q[1]],q[2])
    return o
def golgi():
    o=M()
    for i in range(5):
        x=np.linspace(-1,1,18)*(.62+.10*math.sin(i*1.3+1));y=-.30+i*.155+.30*(x**2);pipa(o,np.c_[x,y,.02*np.sin(x*4+i)],.066*(1+.45*np.abs(np.linspace(-1,1,18))**4),(.98-.05*i,.72-.10*i,.16+.05*i),8)
    for x,y,r in((-.80,.52,.09),(.78,.62,.08),(.05,.66,.10),(-.35,.74,.07),(.42,.80,.07)):o.add(*sph((x,y,.02),r,(.98,.70,.22),10,7))
    return o
def dasarH():
    n=120;t=np.linspace(0,TAU,n,False);R=1+.045*np.sin(t*2+.6)+.035*np.sin(t*3+2)+.02*np.sin(t*5);P=np.c_[R*np.cos(t)*1.02,R*np.sin(t)*1.06];o=M();a=(.95,.55,.60);b=(.99,.74,.76);o.add(*ring(P,bump(-.075,-.035,.03,b,4)+bump(-.035,.035,.055,a,6)+[(1,.035,-.08,a),(.99,.01,-.25,a),(.92,0,-.5,a),(.76,0,-.75,a),(.5,0,-.93,a),(.2,0,-1.02,a),(.01,0,-1.03,a)]))
    o.add(*muka(P*.98,20,.11,lambda V:mix((.98,.80,.72),(1.,.91,.84),fbm(V[:,0]*3+9,V[:,1]*3+9,4,4)),lambda x,y:.022*(fbm(x*5+9,y*5+9,3,8)-.5)));return o
def tepiT(n=132):
    t=np.linspace(0,TAU,n,False);c,s=np.cos(t),np.sin(t);q=(np.abs(c)**5+np.abs(s)**5)**(-1/5);return np.c_[q*c*1.0,q*s*1.32]*(1+.012*np.sin(t*3+1))[:,None]
def dasarT():
    P=tepiT();o=M();w=(.36,.62,.16);w2=(.62,.82,.34);m=(.90,.93,.52);o.add(*ring(P,bump(-.145,-.10,.02,m,4)+bump(-.10,.05,.085,w2,8)+[(1,.05,-.10,w),(1,.05,-.45,w),(1,.05,-.85,w),(.96,0,-1.02,w),(.6,0,-1.06,w),(.01,0,-1.06,w)]))
    o.add(*muka(P*.93,20,.10,lambda V:mix((.84,.93,.62),(.93,.98,.76),fbm(V[:,0]*3+9,V[:,1]*3+9,4,4)),lambda x,y:.022*(fbm(x*5+9,y*5+9,3,8)-.5)));return o
def ribos(P,k,nk):
    o=M()
    for x,y in P[:k]:o.add(*sph((x,y,-.085+nk(x,y)),.020+.008*rng.random(),(.80,.18,.28),6,4))
    return o
def bebas(n,lim,hind):
    R=[]
    while len(R)<n:
        x,y=rng.random(2)*2-1;x*=lim[0];y*=lim[1]
        if lim[2] and (x/lim[0])**2+(y/lim[1])**2>1:continue
        if any(((x-a)/c)**2+((y-b)/d)**2<1 for a,b,c,d in hind):continue
        R.append((x,y))
    return R
def grup(pre,D):
    S,_=reset();m=vmat(.5,.4);O={k:v.obj(k,m) for k,v in D.items()}
    for k,o in O.items():simpan(pre+k,o,None,True)
def sumbu(k):# simpan() memutar z-atas jadi y-atas; kita butuh z ke depan, jadi kembalikan
    V=OUT[k];OUT[k]=np.c_[V[:,0],-V[:,2],V[:,1]]
def semuaMito(L,nk):
    o=M()
    for x,y,s,r in L:o.gab(mito().tr(s,r,(x,y,-.055+nk(x,y)+.01)))
    return o
def sel():
    mH=[(-.62,.42,.20,.6),(.54,-.56,.20,-.6),(-.50,-.55,.20,2.3),(.10,.76,.18,.1),(-.74,-.08,.16,1.4)]
    hH=[(x,y,s*1.15,s*1.15) for x,y,s,r in mH]+[(.10,.05,.62,.60),(-.12,-.74,.30,.24)]
    grup('h_',{'dasar':dasarH(),'inti':inti().tr(.36,0,(.08,.06,-.02)),'mito':semuaMito(mH,naikH),'re':retikulum().balik().tr(.40,-.1,(.08,.06,-.05)),'golgi':golgi().tr(.25,.12,(-.12,-.74,-.03)),'ribo':ribos(bebas(70,(.86,.90,1),hH),70,naikH)})
    mT=[(-.66,-.98,.15,.3),(.10,1.12,.15,.05),(.72,-.60,.14,1.5)];kT=[(-.70,.70,.20,1.45),(-.72,.10,.20,1.6),(-.70,-.48,.20,1.5),(.72,.62,.20,1.65),(-.10,-1.10,.21,.05),(.74,.02,.20,1.55),(-.42,1.08,.20,.12)]
    V=M();n=64;t=np.linspace(0,TAU,n,False);q=(np.abs(np.cos(t))**2.8+np.abs(np.sin(t))**2.8)**(-1/2.8);P=np.c_[q*np.cos(t)*.44+.0,q*np.sin(t)*.74+.02]*(1+.03*np.sin(t*3))[:,None];c1=(.22,.58,.92);V.add(*ring(P,[(1,.02,-.12,c1),(1,.03,-.04,c1),(1,.012,.03,(.45,.76,.98)),(.94,0,.075,(.40,.72,.97)),(.80,0,.11,(.36,.70,.97)),(.55,0,.13,(.34,.68,.96)),(.25,0,.137,(.34,.68,.96)),(.01,0,.138,(.34,.68,.96))]))
    K=M()
    for x,y,s,r in kT:K.gab(kloro().tr(s,r,(x,y,-.04+naikT(x,y))))
    hT=[(x,y,s*1.1,s*1.1) for x,y,s,r in mT+kT]+[(0,.02,.52,.82),(.52,-.98,.32,.30)]
    grup('t_',{'dasar':dasarT(),'inti':inti().tr(.25,0,(.48,-.93,.03)),'mito':semuaMito(mT,naikT),'kloro':K,'vak':V.balik(),'golgi':golgi().tr(.15,1.6,(.62,1.0,0)),'ribo':ribos(bebas(46,(.84,1.16,0),hT),46,naikT)})
    grup('',{'mito1':mito(True)});grup('',{'kloro1':kloro(True)})
    for k in list(OUT):
        if k.endswith('_v'):sumbu(k)
def jantung():
    S,_=reset();bl=[((0,-.15,0),(.62,.80,.52),-.35),((.18,.0,.10),(.50,.66,.42),.10),((-.36,.02,.06),(.42,.60,.40),.25),((-.52,.52,.0),(.32,.32,.30),0),((.42,.55,-.10),(.34,.28,.28),0),((.05,-.62,.02),(.34,.42,.30),-.35)]
    # x kanan, y atas, z depan -> blender (x,-z,y)
    obs=[]
    for c,r,a in bl:
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,location=(c[0],-c[2],c[1]));q=bpy.context.object;q.scale=(r[0],r[2],r[1]);q.rotation_euler=(0,a,0);obs.append(q)
    def pip(P,R,nm):
        cu=bpy.data.curves.new(nm,'CURVE');cu.dimensions='3D';cu.bevel_depth=1;cu.bevel_resolution=6;cu.use_fill_caps=True;sp=cu.splines.new('BEZIER');sp.bezier_points.add(len(P)-1)
        for b,p,r in zip(sp.bezier_points,P,R):b.co=(p[0],-p[2],p[1]);b.radius=r;b.handle_left_type=b.handle_right_type='AUTO'
        ob=bpy.data.objects.new(nm,cu);bpy.context.collection.objects.link(ob);return ob
    A=[(.02,.35,.05),(-.06,.85,.08),(.12,1.18,.0),(.42,1.10,-.18),(.50,.65,-.32)];Pu=[(.12,.30,.30),(.20,.72,.28),(.36,.96,.05),(.62,1.0,-.12)];Vc=[(-.52,.35,-.05),(-.50,.85,-.06),(-.48,1.25,-.06)];Vi=[(-.48,.2,-.15),(-.46,-.5,-.25),(-.45,-.85,-.28)]
    TB=[(A,.17,(.85,.12,.12)),(Pu,.155,(.20,.36,.80)),(Vc,.145,(.24,.42,.86)),(Vi,.13,(.24,.42,.86)),([(.06,1.12,.02),(.02,1.42,.02)],.07,(.85,.12,.12)),([(.24,1.15,-.05),(.26,1.45,-.05)],.065,(.85,.12,.12))]
    for i,(P,r,c) in enumerate(TB):obs.append(pip(P,[r]*len(P),'t%d'%i))
    bpy.ops.object.select_all(action='DESELECT')
    for q in obs:q.select_set(True)
    bpy.context.view_layer.objects.active=obs[0];bpy.ops.object.convert(target='MESH');bpy.ops.object.join();o=bpy.context.object;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    r=o.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=.054;s=o.modifiers.new('s','SMOOTH');s.iterations=5;s.factor=.5;bpy.ops.object.modifier_apply(modifier='r');bpy.ops.object.modifier_apply(modifier='s')
    me=o.data;V=np.array([v.co for v in me.vertices]);q=np.c_[V[:,0],V[:,2],-V[:,1]];C=mix((.66,.10,.12),(.88,.26,.22),fbm3(q,2,2.6));atr=np.exp(-((q[:,1]-.60)/.26)**2)*(np.abs(q[:,0])>.22);C=mix(C,np.tile((.93,.46,.36),(len(C),1)),np.clip(atr*.6,0,1));fat=ss(.55,.75,fbm3(q,9,3.4))*np.exp(-((q[:,1]-.26)/.14)**2);C=mix(C,np.tile((.98,.80,.42),(len(C),1)),fat*.8)
    def dist(P):
        P=np.array(P,float);best=np.full(len(q),9.)
        for a,b in zip(P[:-1],P[1:]):
            u=np.clip(((q-a)@(b-a))/((b-a)@(b-a)),0,1);best=np.minimum(best,np.linalg.norm(q-a-u[:,None]*(b-a),axis=1))
        return best
    for P,r,c in TB:
        k=ss(r*1.75,r*1.35,dist(P))*ss(.34,.56,q[:,1] if P is not Vi else -q[:,1]+.02);C=mix(C,np.tile(c,(len(C),1)),k)
    a=me.color_attributes.new('c','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[np.clip(C,0,1),np.ones(len(C))].ravel());me.materials.clear();me.materials.append(vmat(.4,.5));me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));simpan('jantung',o,None,True)
sel();jantung()
G=np.load('/tmp/bl/o/geo.npz')
for k in('daun_v','daun_i','daun_u'):OUT[k]=G[k]
np.savez('/tmp/bl/o/sel.npz',**OUT);print('total verts',sum(len(OUT[k]) for k in OUT if k.endswith('_v')))
# gambar periksa
S,W=reset()
def lih(ks,off):
    for k in ks:
        V=OUT[k+'_v'];o=mesh(k,np.c_[V[:,0]+off[0],V[:,1]+off[1],V[:,2]],OUT[k+'_i'].reshape(-1,3).tolist(),OUT.get(k+'_c'),MT)
MT=vmat(.4,.5);lih(['h_dasar','h_inti','h_mito','h_re','h_golgi','h_ribo'],(-3.4,0));lih(['t_dasar','t_inti','t_mito','t_kloro','t_vak','t_golgi','t_ribo'],(-1,0));lih(['mito1'],(1.4,.9));lih(['kloro1'],(1.4,-.6));lih(['jantung'],(3.5,-.2))
shot(S,'/tmp/bl/o/sel.png',1800,760,10,1.6,.35)
