# Virus, bakteriofag, bakteri (bisa pecah), permukaan sel -> o/virus.npz
import sys;sys.argv=['x','none'];src=open('/tmp/bl/sel.py').read();exec(src[:src.index('def mito(')]) # aset.py + kelas M, sph, pipa
def ico():
    p=(1+5**.5)/2;V=np.array([(-1,p,0),(1,p,0),(-1,-p,0),(1,-p,0),(0,-1,p),(0,1,p),(0,-1,-p),(0,1,-p),(p,0,-1),(p,0,1),(-p,0,-1),(-p,0,1)],float);V/=np.linalg.norm(V[0]);F=[(0,11,5),(0,5,1),(0,1,7),(0,7,10),(0,10,11),(1,5,9),(5,11,4),(11,10,2),(10,7,6),(7,1,8),(3,9,4),(3,4,2),(3,2,6),(3,6,8),(3,8,9),(4,9,5),(2,4,11),(6,2,10),(8,6,7),(9,8,1)];return V,F
def geod(n):
    V,F=ico();P=[];K={};T=[]
    def idx(p):
        k=tuple(np.round(p,5));
        if k not in K:K[k]=len(P);P.append(p)
        return K[k]
    for a,b,c in F:
        g={}
        for i in range(n+1):
            for j in range(n+1-i):g[i,j]=idx(V[a]+(V[b]-V[a])*i/n+(V[c]-V[a])*j/n)
        for i in range(n):
            for j in range(n-i):
                T.append((g[i,j],g[i+1,j],g[i,j+1]))
                if i+j<n-1:T.append((g[i+1,j],g[i+1,j+1],g[i,j+1]))
    return np.array(P),T
# putar supaya satu titik sudut icosahedron di atas (y)
V0,_=ico();y=V0[0];z=np.cross(y,(1,0,0));z/=np.linalg.norm(z);x=np.cross(y,z);ROT=np.array([x,y,z])
def bulatin(P,b):return P*((1-b)+b/np.linalg.norm(P,axis=1)[:,None])
def kerah_(o,p,nr,r,h,c,seg=7,rings=2):
    # tonjolan protein (kapsomer): kubah kecil di p menghadap nr, dengan lekuk di tengah
    a=np.cross(nr,(.3,.9,.2));a/=np.linalg.norm(a);b=np.cross(nr,a);V=[];C=[];pr=[(1,-.35,.62),(.93,.45,.9),(.62,1,1.12),(.18,.62,.7)]
    for s,q,k in pr:
        for j in range(seg):t=TAU*j/seg;V.append(p+(a*math.cos(t)+b*math.sin(t))*r*s+nr*h*q);C.append(np.array(c)*k)
    n=len(pr);F=[(i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j) for i in range(n-1) for j in range(seg)]+[tuple((n-1)*seg+j for j in range(seg))];o.add(V,F,np.array(C))
def kapsid(n,R,b,c1,c2,cut=None,seg=7,sy=1,inner=None):
    P,T=geod(n);P=bulatin(P,b)@ROT.T;S_=np.array([1,sy,1]);D=P/np.linalg.norm(P,axis=1)[:,None];o=M();e=1.05/n
    cd=None if cut is None else np.array(cut[0])/np.linalg.norm(cut[0]);keep=lambda d:cd is None or d@cd<cut[1]
    # cangkang dasar
    q,t=geod(16 if cut else 8);q=bulatin(q,b)@ROT.T;dq=q/np.linalg.norm(q,axis=1)[:,None]
    if cut is not None:
        t=[f for f in t if keep(dq[list(f)].mean(0))];ed={}
        for f in t:
            for i in range(3):ed[(f[i],f[(i+1)%3])]=1
        bd=[k for k in ed if (k[1],k[0]) not in ed];n_=len(q);W=np.r_[q*R*S_*.965,q*R*S_*.86];F=[f for f in t]+[tuple(i+n_ for i in f[::-1]) for f in t]+[(b_,a_,a_+n_,b_+n_) for a_,b_ in bd];o.add(W,F,np.r_[np.tile(np.array(c1)*.55,(n_,1)),np.tile(inner,(n_,1))])
    else:o.add(q*R*S_*.96,t,np.array(c1)*.55)
    for p,d in zip(P,D):
        if not keep(d):continue
        u=fbm3(d[None]*1.1,4,2)[0];kerah_(o,p*R*S_*.95,d,e*.60*R,.085*R*(5/n)**.6,np.array(c1)*(1-u)+np.array(c2)*u,seg)
    return o
def genom(R,turn,c):
    # benang heliks ganda tergulung rapi seperti bola benang
    o=M();n=330;u=np.linspace(.03,.97,n);ph=np.arccos(1-2*u);th=u*turn*TAU;r=R*(1+.05*np.sin(u*47));P=np.c_[r*np.sin(ph)*np.cos(th),r*np.cos(ph),r*np.sin(ph)*np.sin(th)];pipa(o,P,.058*R/.6,c[0],6);k=np.linspace(0,1,n)*150;N=P/np.linalg.norm(P,axis=1)[:,None];T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];B=np.cross(N,T);pipa(o,P+(N*np.cos(k)[:,None]+B*np.sin(k)[:,None])*.052*R/.6,.026*R/.6,c[1],4);return o
def amplop():
    # virus bersampul: bola membran berbintil + tonjolan protein (paku)
    o=M();q,t=geod(14);q=q/np.linalg.norm(q,axis=1)[:,None];d1,_,c=vor(q[:,0]*7+q[:,2]*3+40,q[:,1]*7+q[:,2]*5+40,3);h=.03*(1-d1)+.02*fbm3(q,2,3);o.add(q*(.80+h)[:,None],t,mix((.62,.07,.20),(.96,.36,.40),np.clip(1.1-d1+.3*(c-.5),0,1)))
    k=46;i=np.arange(k)+.5;ph=np.arccos(1-2*i/k);th=math.pi*(1+5**.5)*i;D=np.c_[np.cos(th)*np.sin(ph),np.sin(th)*np.sin(ph),np.cos(ph)]
    for j,d in enumerate(D):
        a=np.cross(d,(.3,.9,.2));a/=np.linalg.norm(a);b=np.cross(d,a);tl=(a*math.cos(j)+b*math.sin(j))*.02;pipa(o,[d*.78,d*.88+tl*.4,d*.97+tl],[.040,.026,.032],(.98,.62,.22),6)
        for s in range(3):w=s*TAU/3+j;o.add(*sph(d*1.02+tl+(a*math.cos(w)+b*math.sin(w))*.048,.056,(1.,.78,.30),7,5))
    return o
def ekor():
    o=M();n=17
    for i in range(n):
        y0=.46+i*.052;V=[];C=[];seg=18;a0=i*.5
        for rr,yy,k in((.085,0,.6),(.150,.008,.85),(.158,.026,1.1),(.150,.044,.85),(.085,.052,.6)):
            for j in range(seg):t=TAU*j/seg+a0;r=rr*(1+.07*math.cos(6*t-6*a0));V.append((r*math.cos(t),y0+yy,r*math.sin(t)));C.append(np.array((.20,.52,.86))*k)
        F=[(q*seg+(j+1)%seg,q*seg+j,(q+1)*seg+j,(q+1)*seg+(j+1)%seg) for q in range(4) for j in range(seg)];o.add(V,F,np.array(C))
    # leher + lempeng dasar segi enam
    for y0,y1,r0,r1,c in((1.34,1.40,.21,.23,(.98,.70,.20)),(.36,.46,.27,.20,(.98,.62,.16))):
        seg=6;V=[];
        for r,y in((r0*.4,y0),(r0,y0),(r0*1.04,y0+.02),(r1*1.04,y1-.02),(r1,y1),(r1*.4,y1)):
            for j in range(seg*3):t=TAU*j/(seg*3);k=math.cos(math.pi/6)/math.cos((t%(TAU/6))-math.pi/6);V.append((r*k*math.cos(t),y,r*k*math.sin(t)))
        s=seg*3;F=[(q*s+(j+1)%s,q*s+j,(q+1)*s+j,(q+1)*s+(j+1)%s) for q in range(5) for j in range(s)];o.add(V,F,c)
    return o
def serabut():
    o=M()
    for i in range(6):
        a=TAU*i/6+math.pi/6;c,s=math.cos(a),math.sin(a);f=lambda r,y:np.array((r*c,y,r*s));pipa(o,[f(.20,.42),f(.36,.58),f(.56,.80),f(.68,.92)],.030,(.96,.56,.14),6);pipa(o,[f(.68,.92),f(.76,.62),f(.84,.30),f(.90,.02)],[.028,.026,.024,.022],(.99,.70,.24),6);o.add(*sph(f(.68,.92),.045,(.88,.42,.08),8,6));o.add(*sph(f(.90,.02),.042,(.88,.42,.08),8,5,(1,.7,1)))
        b=a+math.pi/6;c,s=math.cos(b),math.sin(b);pipa(o,[f(.22,.38),f(.27,.27)],.024,(.90,.44,.10),5)
    return o
L_,RB=1.32,1.0 # setengah panjang silinder, jari-jari
def bakteri():
    # tabung berujung bulat, sumbu x, dengan jendela terbuka di depan (z+)
    nx,nt=88,58;s=np.linspace(0,1,nx);tot=2*L_+math.pi*RB;d=s*tot;X=np.where(d<math.pi/2*RB,-L_-RB*np.cos(d/RB),np.where(d>tot-math.pi/2*RB,L_+RB*np.cos((tot-d)/RB),d-math.pi/2*RB-L_));R=np.where(d<math.pi/2*RB,RB*np.sin(d/RB),np.where(d>tot-math.pi/2*RB,RB*np.sin((tot-d)/RB),RB));R=np.maximum(R,.002)
    buka=.92*ss(.10,.62,R);TH=[];
    for i in range(nx):TH.append(np.linspace(math.pi/2-.10+buka[i],math.pi/2-.10-buka[i]+TAU,nt)) # sudut dari y+ ke z+; jendela di z+
    TH=np.array(TH);XX=np.repeat(X[:,None],nt,1);RR=np.repeat(R[:,None],nt,1);D=np.stack([np.zeros_like(TH),np.cos(TH),np.sin(TH)],-1);sr=np.gradient(X)[:,None];rr=np.gradient(R)[:,None];nl=np.hypot(sr,rr);N=np.stack([np.broadcast_to(-rr/nl,TH.shape),D[...,1]*sr/nl,D[...,2]*sr/nl],-1);P=np.stack([XX,RR*D[...,1],RR*D[...,2]],-1)
    f=P.reshape(-1,3);d1,_,c=vor(f[:,0]*6+f[:,2]*2+50,np.arctan2(f[:,2],f[:,1])*5+50,6);h=(.020*(1-d1)+.03*(fbm3(f,3,3)-.5)).reshape(nx,nt)[...,None];o=M();n=nx*nt;tb=.13
    A=(P+N*h).reshape(-1,3);B_=(P-N*np.minimum(tb,RR*.6)[...,None]).reshape(-1,3);cA=mix((.10,.42,.20),(.36,.72,.30),np.clip(1.05-d1+.4*(c-.5),0,1));cB=mix((.62,.80,.42),(.80,.92,.60),fbm3(f,7,4));F=[];g=lambda i,j:i*nt+j
    for i in range(nx-1):
        for j in range(nt-1):F.append((g(i,j),g(i,j+1),g(i+1,j+1),g(i+1,j)));F.append((n+g(i,j),n+g(i+1,j),n+g(i+1,j+1),n+g(i,j+1)))
        for j in(0,nt-1):
            q=(g(i,j),g(i+1,j),n+g(i+1,j),n+g(i,j));F.append(q if j==0 else q[::-1])
    V=np.r_[A,B_];C=np.r_[cA,cB];ed=np.zeros((nx,nt),bool);ed[:,0]=ed[:,-1]=1;ed=np.r_[ed.ravel(),ed.ravel()];C[ed]=(.55,.86,.36);o.add(V,F,C);return o
def dome():
    n=104;u=np.linspace(-1,1,n);X,Z=np.meshgrid(u,u);x=X.ravel()*4.2;z=Z.ravel()*4.2;d1,d2,c=vor(x*2.6+50,z*2.6+50,5);b1,_,c2=vor(x*7+50,z*7+50,9);y=-.10*(x*x+z*z)*.55+.10*np.sqrt(np.clip(1-d1,0,1))+.035*(1-b1)+.16*fbm(x*.8+9,z*.8+9,3,2);C=mix((.72,.30,.30),(.99,.70,.60),np.clip(1.15-d1*1.2+.35*(c-.5)+.2*(c2-.5),0,1));o=M();o.add(np.c_[x,y,z],[(a,d,c_,b) for a,b,c_,d in gridF(n,n).tolist()],C);return o
def simpanM(k,o):
    # M memakai y-atas; blender z-atas
    V=np.concatenate(o.V);S,_=reset();ob=mesh(k,np.c_[V[:,0],-V[:,2],V[:,1]],o.F,np.clip(np.concatenate(o.C),0,1),vmat(.5,.4));bpy.context.view_layer.objects.active=ob;ob.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');
    if k not in('dome',):bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode='OBJECT');simpan(k,ob,None,True)
simpanM('kapsid',kapsid(5,1,.45,(.36,.22,.78),(.66,.48,.98),((.30,.22,1),.60),8,1,(.86,.80,.98)))
simpanM('genom',genom(.60,9,((.98,.42,.12),(1.,.80,.30))))
simpanM('amplop',amplop())
o=kapsid(4,.50,.12,(.40,.20,.78),(.70,.46,.98),None,6,1.22)
for i in range(len(o.V)):o.V[i]=np.asarray(o.V[i])+np.array((0,1.96,0))
simpanM('kepala',o);simpanM('ekor',ekor());simpanM('serabut',serabut());simpanM('bak',bakteri());simpanM('dome',dome())
# pecahan bakteri
V,I,C=OUT['bak_v'],OUT['bak_i'].reshape(-1,3),OUT['bak_c'];ce=V[I].mean(1);K=11;r2=np.random.default_rng(3);sd=[]
while len(sd)<K:
    p=ce[r2.integers(len(ce))]
    if all(np.linalg.norm(p-q)>.85 for q in sd) or r2.random()<.002:sd.append(p)
sd=np.array(sd);w=.30*np.stack([fbm3(ce,s,2.4)-.5 for s in(11,12,13)],1);l=np.argmin(((ce[:,None]+w[:,None]-sd[None])**2).sum(2),1)
for k in range(K):
    t=I[l==k];u,inv=np.unique(t,return_inverse=True);OUT[f'p{k}_v']=V[u];OUT[f'p{k}_i']=inv.ravel();OUT[f'p{k}_c']=C[u]
np.savez('/tmp/bl/o/virus.npz',**OUT);print({k:len(OUT[k]) for k in OUT if k.endswith('_v')})
S,W=reset();MT=vmat(.4,.5)
def lih(k,off,s=1):V=OUT[k+'_v']*s;mesh(k,V+np.array(off),OUT[k+'_i'].reshape(-1,3).tolist(),OUT[k+'_c'],MT)
lih('kapsid',(-4.6,.9,0));lih('genom',(-4.6,.9,0));lih('amplop',(-4.6,-1.3,0));
for k in('kepala','ekor','serabut'):lih(k,(-2.4,-1.5,0),1.1)
for k in range(K):lih(f'p{k}',(1.2,.9,0),.9)
lih('dome',(1.6,-1.3,-3),.6)
shot(S,'/tmp/bl/o/virus.png',1900,900,12,1.7,.35)
