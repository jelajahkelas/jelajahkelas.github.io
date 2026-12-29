# Murid laki-laki & perempuan untuk olahraga: MakeHuman base (CC0) -> pakaian, hijab, kepala tanpa wajah, tulang -> o/atlet.npz
import sys,json;sys.argv=['x','none'];exec(open('/tmp/bl/aset.py').read())
import mathutils
from mathutils.bvhtree import BVHTree
D='/tmp/bl/mh/makehuman/data/'
V0=[];F=[];FG=[];g=None
for l in open(D+'3dobjs/base.obj'):
    if l[:2]=='v ':V0.append([float(x) for x in l.split()[1:4]])
    elif l[:2]=='g ':g=l[2:].strip()
    elif l[:2]=='f ':F.append([int(x.split('/')[0])-1 for x in l.split()[1:]]);FG.append(g)
V0=np.array(V0);FG=np.array(FG);sk=json.load(open(D+'rigs/default.mhskel'));WJ=json.load(open(D+'rigs/default_weights.mhw'))['weights']
def tgt(n):
    d=np.zeros_like(V0)
    for l in open(D+'targets/macrodetails/'+n+'.target'):
        if l.strip() and l[0]!='#':a=l.split();d[int(a[0])]=[float(x) for x in a[1:4]]
    return d
JN=['pinggul','perut','dada','leher','kepala']+[a+s for s in('L','R') for a in('bahu','lengan','hasta','tangan','paha','betis','kaki','jari')]
def peta(b):
    s=b[-1] if b[-2:] in('.L','.R') else '';n=b[:-2] if s else b
    if n in('root','pelvis','spine05'):return'pinggul'
    if n in('spine04','spine03'):return'perut'
    if n in('spine02','spine01','breast'):return'dada'
    if n[:4]=='neck':return'leher'
    if n in('clavicle','shoulder01'):return'bahu'+s
    if n[:8]=='upperarm':return'lengan'+s
    if n[:8]=='lowerarm':return'hasta'+s
    if n[:5]=='wrist' or n[:6]=='finger' or n[:5]=='metac':return'tangan'+s
    if n[:8]=='upperleg':return'paha'+s
    if n[:8]=='lowerleg':return'betis'+s
    if n=='foot':return'kaki'+s
    if n[:3]=='toe':return'jari'+s
    return'kepala'
W=np.zeros((len(V0),len(JN)))
for b,L in WJ.items():
    j=JN.index(peta(b))
    for i,w in L:W[i,j]+=w
punya=W.sum(1)>0;W[punya]/=W[punya].sum(1)[:,None]
print('berbobot',punya.sum(),'dari',len(V0),{k:int(punya[np.unique(np.concatenate([F[i] for i in np.where(FG==k)[0]]))].sum()) for k in('body','helper-tights','helper-skirt')})
def smooth(V,faces,it,lam=.5,mask=None,pin=None):
    E=set()
    for f in faces:
        for a,b in zip(f,f[1:]+f[:1]):E.add((a,b));E.add((b,a))
    E=np.array(sorted(E));n=np.bincount(E[:,0],minlength=len(V)).astype(float);V=V.copy();ok=n>0
    for _ in range(it):
        s=np.zeros_like(V)
        for k in range(V.shape[1]):s[:,k]=np.bincount(E[:,0],V[E[:,1],k],minlength=len(V))
        d=np.zeros_like(V);d[ok]=s[ok]/n[ok][:,None]-V[ok]
        if mask is not None:d*=mask[:,None]
        V+=lam*d
    return V
def normals(V,faces):
    N=np.zeros_like(V)
    for f in faces:
        p=V[f];n=np.cross(p[1]-p[0],p[2]-p[0])+(np.cross(p[2]-p[0],p[3]-p[0]) if len(f)>3 else 0)
        for i in f:N[i]+=n
    return N/(np.linalg.norm(N,axis=1)[:,None]+1e-9)
def pakai(V,W,faces):
    u=np.unique(np.concatenate(faces));m=-np.ones(len(V),int);m[u]=np.arange(len(u));return V[u],W[u],[[int(m[i]) for i in f] for f in faces]
class cKDTree:
    def __init__(s,P):s.P=P
    def query(s,Q,k):
        i=np.array([np.argpartition(((s.P-q)**2).sum(1),k)[:k] for q in Q]);return None,i
def ss(a,b,x):t=np.clip((np.asarray(x,float)-a)/(b-a),0,1);return t*t*(3-2*t)
def tepi(faces):
    from collections import Counter
    c=Counter()
    for f in faces:
        for a,b in zip(f,f[1:]+f[:1]):c[(min(a,b),max(a,b))]+=1
    return np.array(sorted({i for e,k in c.items() if k==1 for i in e}))
def buat(jk):
    G='male' if jk=='L' else'female';V=V0.copy()
    for a,w in(('young',.72),('child',.28)):V+=w*(tgt(f'asian-{G}-{a}')+tgt(f'universal-{G}-{a}-averagemuscle-averageweight'))
    V=V/10;J={}
    jp=lambda n:V[sk['joints'][n]].mean(0)
    kep=lambda b,e='head':jp(sk['bones'][b][e])
    y0=V[np.unique(np.concatenate([F[i] for i in np.where(FG=='body')[0]]))][:,1].min();V[:,1]-=y0
    J={'pinggul':kep('root'),'perut':kep('spine04'),'dada':kep('spine02'),'leher':kep('neck01'),'kepala':kep('head')}
    for s in'LR':J.update({'bahu'+s:kep('clavicle.'+s),'lengan'+s:kep('upperarm01.'+s),'hasta'+s:kep('lowerarm01.'+s),'tangan'+s:kep('wrist.'+s),'paha'+s:kep('upperleg01.'+s),'betis'+s:kep('lowerleg01.'+s),'kaki'+s:kep('foot.'+s),'jari'+s:kep('toe2-1.'+s)})
    J['puncak']=kep('head','tail');J['ujungL']=kep('finger3-3.L','tail');J['ujungR']=kep('finger3-3.R','tail')
    H=V[:,1][np.unique(np.concatenate([F[i] for i in np.where(FG=='body')[0]]))].max();print(jk,'tinggi',round(H,2),{k:np.round(v,2).tolist() for k,v in J.items() if k[-1]!='R'})
    B=[F[i] for i in np.where(FG=='body')[0]];top=W.argmax(1);nm=np.array(JN)[top];fd=lambda f,s:sum(nm[i] in s for i in f)>=len(f)/2
    P={};HVmin=V[np.unique(np.concatenate([f for f in B if fd(f,('kepala',))]))][:,1].min()
    hands=('tanganL','tanganR');arm=('hastaL','hastaR','lenganL','lenganR','bahuL','bahuR');tor=('dada','perut','pinggul');leg=('pahaL','pahaR','betisL','betisR');ft=('kakiL','kakiR','jariL','jariR')
    yh=J['pinggul'][1];n=J['leher'];yk=J['kepala'][1];an=J['kakiL'][1];ax=np.array([0,0,J['perut'][2]+.005])
    cen=lambda f:V[f].mean(0)
    fs=[f for f in B if fd(f,hands)]+[f for f in B if fd(f,('hastaL','hastaR')) and min(np.linalg.norm(cen(f)-J['tanganL']),np.linalg.norm(cen(f)-J['tanganR']))<.085]
    kv,kw,kf=pakai(V,W,fs);te=tepi(kf)
    for sn in'LR':
        a=J['tangan'+sn];d=J['hasta'+sn]-a;L_=np.linalg.norm(d);d/=L_;m=te[(((kv[te]-a)@d)>.02)&(np.linalg.norm(kv[te]-a,axis=1)<.13)];q=(kv[m]-a)@d;kv[m]+=d*(np.median(q)+.012-q)[:,None]
    lv=[];lw=[];mk=26
    for k in range(9):
        u=k/8;y=n[1]-.045+(yk+.035-n[1]+.045)*u
        for b in range(mk):
            t=b*2*math.pi/mk;r=.047+.010*(1-u)**2+.004*u;lv.append([r*math.sin(t)*.98,y+.012*math.cos(t)*-u,n[2]+(J['kepala'][2]-n[2]+.004)*u+r*math.cos(t)]);z=np.zeros(len(JN));kp=float(ss(.55,1,u));dd=float(1-ss(.1,.5,u));z[4]=kp;z[2]=dd*.8;z[3]=1-z[4]-z[2];lw.append(z)
    lf=[[k*mk+b,k*mk+(b+1)%mk,(k+1)*mk+(b+1)%mk,(k+1)*mk+b] for k in range(8) for b in range(mk)];o_=len(kv);P['kulit']=(np.r_[kv,np.array(lv)],np.r_[kw,np.array(lw)],kf+[[a+o_ for a in f] for f in lf])
    halus=1-W[:,[JN.index(h) for h in hands+ft]].sum(1)*.9;halus*=(W[:,4]<.5)
    def baju(faces,it,off,noise,mask=None):
        U=smooth(V,B,it,.5,halus)
        if mask is not None:U=smooth(U,B,mask[1],.5,mask[0])
        N=normals(U,B);d=off(U);k=(fbm(U[:,0]*9+U[:,2]*7+30,U[:,1]*14+30,3,4)-.5)*noise;return U+N*(d+k)[:,None]
    # celana panjang longgar sampai mata kaki
    fp=[f for f in B if (fd(f,leg) or (fd(f,ft) and cen(f)[1]>an-.012) or (fd(f,('pinggul',)) and cen(f)[1]<yh-.03))]
    U=baju(fp,16,lambda U:.017+(.014 if jk=='L' else .022)*ss(yh,an+.05,U[:,1]),.012)
    q=ss(an+.09,an-.01,U[:,1]);U[:,1]-=.018*q
    for sd in(1,-1):
        m=(U[:,0]*sd>0)&(q>0);a=J['kakiL']*[sd,1,1];dl=U[m][:,[0,2]]-a[[0,2]]-[0,.004];R=np.hypot(*dl.T);tr=.058 if jk=='L' else .062;R2=R+(np.maximum(tr,R)-R)*q[m];U[np.where(m)[0][:,None],[0,2]]=a[[0,2]]+[0,.004]+dl*(R2/R)[:,None]
    te=tepi(fp);te=te[U[te,1]<an+.03]
    for sd in(1,-1):
        a=J['kakiL']*[sd,1,1]+[0,0,.004];m=te[U[te,0]*sd>0];t=np.arctan2(U[m,0]-a[0],U[m,2]-a[2]);rr=np.median(np.hypot(U[m,0]-a[0],U[m,2]-a[2]))+.004;y=np.median(U[m,1])-.006;U[m]=np.c_[a[0]+rr*np.sin(t),np.full(len(m),y),a[2]+rr*np.cos(t)]
    P['celana']=pakai(U,W,fp)
    # kaus/tunik: badan atas dari tubuh, bagian bawah dari tabung supaya kelimannya rapi
    yw=yh+.10;fb=[f for f in B if fd(f,arm+tor) and not fd(f,hands) and cen(f)[1]>yw-.004 and not(np.hypot(cen(f)[0],cen(f)[2]-n[2])<.050 and cen(f)[1]>n[1]-.03)]
    fb=[f for f in fb if min(np.linalg.norm(cen(f)-J['tanganL']),np.linalg.norm(cen(f)-J['tanganR']))>.018]
    ms=(np.abs(V[:,0])<J['lenganL'][0]*.98)*ss(n[1]-.02,n[1]-.09,V[:,1])
    def ob(U):b=1-ss(J['lenganL'][0]-.03,J['lenganL'][0]+.05,np.abs(U[:,0]));r=ss(J['tanganL'][0],J['tanganL'][0]-.10,np.abs(U[:,0]));return .007+.010*r+b*(.008+.010*ss(n[1]-.05,yw,U[:,1])+(.006 if jk=='P' else 0))
    U=baju(fb,14,ob,.010,(ms,30));
    # kain badan jatuh lurus dari dada (longgar), lekuk tubuh tidak terbentuk
    b0=BVHTree.FromPolygons(U.tolist(),B);gy=np.linspace(n[1]-.02,yw-.03,44);gt=np.arange(48)*TAU2/48;G_=np.zeros((44,48));mxr=J['lenganL'][0]*.84
    for a_,y_ in enumerate(gy):
        for b_,t_ in enumerate(gt):
            h=b0.ray_cast(mathutils.Vector([0,y_,ax[2]]),mathutils.Vector((math.sin(t_),0,math.cos(t_))));G_[a_,b_]=min(h[3],mxr) if h[0] is not None else .11
    for _ in range(26):G_=.5*G_+.125*(np.roll(G_,1,1)+np.roll(G_,-1,1)+np.r_[G_[:1],G_[:-1]]+np.r_[G_[1:],G_[-1:]])
    for a_ in range(1,44):
        if gy[a_]<n[1]-.10:G_[a_]=np.maximum(G_[a_],G_[a_-1]*.9965)
    for _ in range(6):G_=.5*G_+.125*(np.roll(G_,1,1)+np.roll(G_,-1,1)+np.r_[G_[:1],G_[:-1]]+np.r_[G_[1:],G_[-1:]])
    th=np.arctan2(U[:,0],U[:,2]-ax[2])%TAU2;fa=np.clip((n[1]-.02-U[:,1])/(gy[0]-gy[-1])*43,0,42.999);ia=fa.astype(int);fa-=ia;fb_=th/TAU2*48;ib=fb_.astype(int)%48;fb_-=np.floor(fb_);g2=lambda i,k:G_[i,k%48]
    rb=(g2(ia,ib)*(1-fb_)+g2(ia,ib+1)*fb_)*(1-fa)+(g2(ia+1,ib)*(1-fb_)+g2(ia+1,ib+1)*fb_)*fa;R_=np.hypot(U[:,0],U[:,2]-ax[2])
    wb=ss(n[1]-.03,n[1]-.12,U[:,1])*np.maximum(ss(mxr*1.16,mxr*.90,np.abs(U[:,0])),ss(J['lenganL'][1]-.15,J['lenganL'][1]-.21,U[:,1])*(np.abs(U[:,0])<mxr*1.35));lp_=.0035*np.sin(th*9+U[:,1]*20)*ss(n[1]-.12,yw,U[:,1]);RN=R_+(rb+.004+lp_-R_)*wb;U[:,0]*=RN/(R_+1e-9);U[:,2]=ax[2]+(U[:,2]-ax[2])*RN/(R_+1e-9)
    Wb=W.copy();te=tepi(fb)
    for sn in'LR':
        a=J['tangan'+sn];d=a-J['hasta'+sn];d/=np.linalg.norm(d);m=te[np.linalg.norm(U[te]-a,axis=1)<.06];q=(U[m]-a)@d;v_=U[m]-a-q[:,None]*d;rr=np.linalg.norm(v_,axis=1);U[m]=a+d*(np.median(q)+.004)+v_*((.5*rr+.5*np.median(rr)+.003)/rr)[:,None]
    KR=lambda t:np.array([.060*math.sin(t),n[1]+.012-.026*(.5+.5*math.cos(t))+.010*abs(math.sin(t)),n[2]-.002+.060*math.cos(t)])
    if jk=='L':
        m=te[np.hypot(U[te,0],U[te,2]-n[2])<.11];m=m[U[m,1]>n[1]-.09]
        for i in m:U[i]=KR(math.atan2(U[i,0],U[i,2]-n[2]+.002));Wb[i]=0;Wb[i,2]=.8;Wb[i,3]=.2
    Ubaju=U.copy();P['badan']=pakai(U,Wb,fb);bc=BVHTree.FromPolygons(P['celana'][0].tolist(),P['celana'][2])
    bv=BVHTree.FromPolygons(U.tolist(),fb)
    def jari(y,th,sm=1,mx=.17):
        o=ax+np.array([0,y,0]);d=np.array([math.sin(th),0,math.cos(th)]);h=bv.ray_cast(mathutils.Vector(o),mathutils.Vector(d));return min(h[3],mx) if h[0] is not None else None
    nt=56;hem=yh-(.10 if jk=='L' else .30);rows=9 if jk=='L' else 16;T=np.arange(nt)*TAU2/nt;top=np.array([jari(yw,t) or .13 for t in T]);
    for _ in range(4):top=.5*top+.25*(np.roll(top,1)+np.roll(top,-1))
    rx,rz=(.170,.130) if jk=='L' else(.205,.165);TV=[];TW=[]
    for k in range(-1,rows+1):
        u=max(0,k)/rows;y=yw+(hem-yw)*u+(.016 if k<0 else 0);e=rx*rz/np.sqrt((rz*np.sin(T))**2+(rx*np.cos(T))**2);pc=np.array([(lambda h:.4-h[3]+.010 if h[0] is not None and h[3]<.4 else 0)(bc.ray_cast(mathutils.Vector(ax+[.4*math.sin(t),y,.4*math.cos(t)]),mathutils.Vector((-math.sin(t),0,-math.cos(t))))) for t in T]);pc=np.where(np.abs(np.sin(T))>.75,np.minimum(pc,rx+.02),pc);pc=np.max([np.roll(pc,q) for q in(-1,0,1)],0) if y>hem+.0 else pc;e2=np.maximum(e,top+.004);g_=ss(0,.62 if jk=='L' else .8,np.array([u]))[0];r=np.maximum(top+.0008+(e2-top)*g_,top+(pc-top)*ss(0,.4,np.array([u]))[0])+(.006 if jk=='L' else .011)*u*np.sin(T*(7 if jk=='L' else 9)+1+u*1.2)*u
        r=.6*r+.2*(np.roll(r,1)+np.roll(r,-1))
        if k<0:r=np.array([jari(y,t) or .13 for t in T]);r=.5*r+.25*(np.roll(r,1)+np.roll(r,-1))-.006
        elif k==0:r=r+.0050
        TV.append(np.c_[r*np.sin(T),np.full(nt,y),ax[2]+r*np.cos(T)])
        w=np.zeros((nt,len(JN)));kb=ss(np.array(yh+.03),np.array(yh-(.11 if jk=='L' else .20)),np.array([y]))[0]*.88;l=np.clip(.5+.5*np.sin(T)*1.5,0,1);pp=1-ss(np.array(yw-.08),np.array(yw+.01),np.array([y]))[0];w[:,0]=(1-kb)*pp;w[:,1]=(1-kb)*(1-pp);w[:,JN.index('pahaL')]=kb*l;w[:,JN.index('pahaR')]=kb*(1-l);TW.append(w)
    # bobot kain bawah: ikut badan di pinggang, ikut celana di keliman; celana yang tertutup kain dibuang supaya tidak tembus
    TA=np.concatenate(TV);wa=P['badan'][1][cKDTree(P['badan'][0]).query(TA,k=4)[1]].mean(1);wc=P['celana'][1][cKDTree(P['celana'][0]).query(TA,k=6)[1]].mean(1);R3=lambda a:a.reshape(rows+2,nt,-1);wc=R3(wc);wa=R3(wa)
    for _ in range(10 if jk=='L' else 22):wc=.5*wc+.25*(np.roll(wc,1,1)+np.roll(wc,-1,1))
    for _ in range(3):wa=.5*wa+.25*(np.roll(wa,1,1)+np.roll(wa,-1,1))
    tt=ss(yw-.015,yh-.045,TA[:,1]).reshape(rows+2,nt,1);wt=wa*(1-tt)+wc*tt;wt/=wt.sum(2)[...,None];TW=list(wt)
    cv_,cw_,cf_=P['celana'];P['celana']=pakai(cv_,cw_,[f for f in cf_ if cv_[f][:,1].mean()<hem+(.045 if jk=='L' else .085)])
    P['bawah']=(np.concatenate(TV),np.concatenate(TW),[[k*nt+j,(k+1)*nt+j,(k+1)*nt+(j+1)%nt,k*nt+(j+1)%nt] for k in range(rows+1) for j in range(nt)])
    # sepatu: bungkus kaki dengan selubung cembung, lalu dihaluskan
    SV=[];SF=[];nn=0;import bmesh
    for sd,sn in((1,'L'),(-1,'R')):
        idx=np.array([i for i in np.unique(np.concatenate([f for f in B if fd(f,ft+('betisL','betisR'))])) if V[i,0]*sd>0 and V[i,1]<an+.055]);pt=V[idx];reset();obs=[]
        for sel in(pt[pt[:,1]<.050],pt[(pt[:,2]<J['kakiL'][2]+.045)]):
            bm=bmesh.new();[bm.verts.new(p) for p in sel];bmesh.ops.convex_hull(bm,input=bm.verts);me=bpy.data.meshes.new('h');bm.to_mesh(me);o=bpy.data.objects.new('h',me);bpy.context.collection.objects.link(o);obs.append(o)
        for o in obs:o.select_set(True)
        bpy.context.view_layer.objects.active=obs[0];bpy.ops.object.join();o=bpy.context.object;m=o.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=.0105;t=o.modifiers.new('s','SMOOTH');t.iterations=12;t.factor=.5;bpy.ops.object.modifier_apply(modifier='r');bpy.ops.object.modifier_apply(modifier='s')
        hv=np.array([v.co for v in o.data.vertices]);hf=[list(p.vertices) for p in o.data.polygons];hv=hv+normals(hv,hf)*.0125;hv[:,1]=np.maximum(hv[:,1],0);hv[:,1]+=.020*ss(J['jariL'][2]-.05,J['jariL'][2]+.02,hv[:,2])*ss(.012,.026,hv[:,1]);SV.append(hv);SF+=[[a+nn for a in f] for f in hf];nn+=len(hv)
    SV=np.concatenate(SV);w=np.zeros((len(SV),len(JN)))
    for sd,sn in((1,'L'),(-1,'R')):
        m=SV[:,0]*sd>0;jz=J['jariL'][2];a=ss(jz-.02,jz+.025,SV[:,2]);b=ss(an+.01,an+.06,SV[:,1])*(SV[:,2]<jz-.04);w[m,JN.index('jari'+sn)]=a[m];w[m,JN.index('betis'+sn)]=(b*.6)[m];w[m,JN.index('kaki'+sn)]=(1-a-b*.6*(1-a))[m]
    w=np.clip(w,0,1);w/=w.sum(1)[:,None];P['sepatu']=pakai(SV,w,SF);WS=ss(.004,.025,P['sepatu'][0][:,1])
    # kepala tanpa wajah: permukaan terluar dihaluskan
    bh=[f for f in B if fd(f,('kepala',)) or fd(f,('leher',))];bv3=BVHTree.FromPolygons(V.tolist(),bh);c=J['kepala'].copy();c[1]+=.085;c[2]+=.012
    nu,nv=40,28;hv=[]
    for i in range(nv+1):
        a=math.pi*i/nv
        for k in range(nu):
            b=TAU2*k/nu;d=np.array([math.sin(a)*math.sin(b),math.cos(a),math.sin(a)*math.cos(b)]);o=c+d*.4;h=bv3.ray_cast(mathutils.Vector(o),mathutils.Vector(-d));hv.append((.4-h[3] if h[0] is not None and h[3]<.4 else .1,)+tuple(d))
    hv=np.array(hv);r=hv[:,0].reshape(nv+1,nu)
    for _ in range(9):r=.4*r+.15*(np.roll(r,1,1)+np.roll(r,-1,1)+np.r_[r[:1],r[:-1]]+np.r_[r[1:],r[-1:]])
    r=np.minimum(r,.150);d=hv[:,1:];HV=c+d*r.ravel()[:,None];HF=[[i*nu+j,(i+1)*nu+j,(i+1)*nu+(j+1)%nu,i*nu+(j+1)%nu] for i in range(nv) for j in range(nu)]
    WH=np.zeros((len(HV),len(JN)));kk=ss(yk-.03,yk+.02,HV[:,1]);WH[:,4]=kk;WH[:,3]=1-kk;P['kepala']=(HV,WH,HF);mid=(HV.max(0)+HV.min(0))/2
    if jk=='L':
        cv=[];cf=[];na,nb=40,8
        for a_ in range(na):
            t=a_*TAU2/na;h=bv.ray_cast(mathutils.Vector((.25*math.sin(t),n[1]+.03-.034*(.5+.5*math.cos(t)),n[2]+.25*math.cos(t))),mathutils.Vector((-math.sin(t),-.25,-math.cos(t))));p=KR(t)
            for b_ in range(nb):q=b_*TAU2/nb;cv.append(p+np.array([math.sin(t)*math.cos(q)*.0085+math.sin(t)*max(0,-math.sin(q))*.010,math.sin(q)*.017,math.cos(t)*math.cos(q)*.0085+math.cos(t)*max(0,-math.sin(q))*.010]))
        cf=[[a_*nb+b_,((a_+1)%na)*nb+b_,((a_+1)%na)*nb+(b_+1)%nb,a_*nb+(b_+1)%nb] for a_ in range(na) for b_ in range(nb)];cv=np.array(cv);w=np.zeros((len(cv),len(JN)));w[:,2]=.8;w[:,3]=.2;P['kerah']=(cv,w,cf)
        ev=[];ef=[]
        for q_,s_ in enumerate((1,-1)):
            e=sph_(12,8);xr=np.abs(HV[(np.abs(HV[:,1]-c[1]+.012)<.02)][:,0]).max();ev.append(e[0]*[.010,.027,.017]+[s_*(xr+.001),c[1]-.014,c[2]-.012]);ef+=[[a+q_*len(e[0]) for a in f] for f in e[1]]
        ev=np.concatenate(ev);w=np.zeros((len(ev),len(JN)));w[:,4]=1;P['telinga']=(ev,w,ef)
        dy=d[:,1];dz=d[:,2];dx=np.abs(d[:,0]);tut=np.where(dz>.15,.40-.10*dx,np.maximum(-.42,.40-(.15-dz)*1.25))
        t=ss(tut-.05,tut+.09,dy);U=HV+d*((.002+.020*t+.010*t*ss(.5,1,dy)+.007*(fbm(d[:,0]*7+9,dz*9+9,3,3)-.5)*t))[:,None];P['rambut']=pakai(U,WH,[f for f in HF if t[f].mean()>.04])
    else:
        # hijab: satu kain dari ubun-ubun sampai dada, terbuka di wajah
        bh2=BVHTree.FromPolygons(HV.tolist(),HF);nt=64;ytop=HV[:,1].max()+.016;ny=52;ryh=np.ptp(HV[:,1])/2;hr=np.abs(HV[:,0]).max();dagu=HV[:,1].min()
        zc=lambda y:np.interp(y,[n[1]-.3,n[1],yk,mid[1]],[ax[2]+.01,n[2]+.012,mid[2]-.012,mid[2]-.006])
        T=np.arange(nt+1)*TAU2/nt;U_=np.linspace(0,1,ny+1)
        def hemf(t):cc=math.cos(t);return n[1]-.055-(.215*max(0,cc)**1.1 if cc>0 else .03*(-cc)**1.3)
        R=np.zeros((ny+1,nt+1));Y=np.zeros_like(R);SMP=np.zeros_like(R)
        for j_,t in enumerate(T):
            y=ytop+(hemf(t)-ytop)*(U_**1.0)
            # lebih rapat di puncak
            a=np.linspace(0,1,ny+1);y=np.where(a<.30,ytop-(ytop-mid[1])*(1-np.cos(a/.30*math.pi/2)),mid[1]+(hemf(t)-mid[1])*((a-.30)/.70));Y[:,j_]=y;dr=np.array([math.sin(t),0,math.cos(t)])
            for i_ in range(ny+1):
                yy=y[i_];o=np.array([0,yy,zc(yy)]);v=None
                if yy>dagu+.02:
                    h=bh2.ray_cast(mathutils.Vector(o+dr*.4),mathutils.Vector(-dr));
                    e=max(0,1-((yy-mid[1])/(ryh+.018))**2)**.5;v=max((.4-h[3]+.015) if h[0] is not None and h[3]<.4 else 0,(hr+.014)*e*(.97+.10*abs(math.cos(t))))
                R[i_,j_]=v if v is not None else np.nan
                if yy<n[1]+.0:
                    o2=np.array([0,yy,ax[2]]);h=bv.ray_cast(mathutils.Vector(o2),mathutils.Vector(dr))
                    if h[0] is not None:p=np.array(h[0]);SMP[i_,j_]=np.hypot(p[0],p[2]-zc(yy));R[i_,j_]=min(.150,SMP[i_,j_])+.020
                    else:R[i_,j_]=np.nan
        for j_ in range(nt+1):
            q=R[:,j_];ok=~np.isnan(q);q[~ok]=np.interp(np.where(~ok)[0],np.where(ok)[0],q[ok]);lo=int(np.argmin(np.abs(Y[:,j_]-(n[1]-.03))));q[lo:]=np.maximum.accumulate(q[lo:])
        R[:,-1]=R[:,0]
        for _ in range(7):R[1:-1]=.5*R[1:-1]+.25*(R[2:]+R[:-2]);R[:]=.5*R+.25*(np.c_[R[:,-2:-1],R[:,:-1]]+np.c_[R[:,1:],R[:,1:2]])
        R=np.where(SMP>0,np.maximum(R,np.minimum(SMP,.168)+.020),R);R[0]=0;lp=ss(yk+.0,n[1]-.05,Y);R+=lp*(.0055*np.sin(T[None]*8+Y*26)+.003*np.sin(T[None]*15-Y*30))
        fy=mid[1]-.008;fh=ryh*.80;op=np.clip(1-((Y-fy)/fh)**2,0,1)**.5*.93  # setengah sudut bukaan wajah
        TT=np.where(op>0,op+(TAU2-2*op)*T[None]/TAU2,T[None]);HV2=np.zeros((ny+1,nt+1,3))
        for i_ in range(ny+1):
            for j_ in range(nt+1):
                t=TT[i_,j_];r_=np.interp(t,T,R[i_]);yy=Y[i_,j_];tp=min(j_,nt-j_)
                if op[i_,j_]>0 and tp<3:
                    o=np.array([0,yy,zc(yy)]);dr=np.array([math.sin(t),0,math.cos(t)]);h=bh2.ray_cast(mathutils.Vector(o+dr*.4),mathutils.Vector(-dr))
                    if h[0] is not None:r_=r_+((.4-h[3])+.0045-r_)*[1,.45,.12][tp]*min(1,op[i_,j_]*3)
                HV2[i_,j_]=[r_*math.sin(t),yy,zc(yy)+r_*math.cos(t)]
        hvv=HV2.reshape(-1,3);m1=nt+1;hff=[[i*m1+j,(i+1)*m1+j,(i+1)*m1+j+1,i*m1+j+1] for i in range(ny) for j in range(nt)]
        w=np.zeros((len(hvv),len(JN)));a=ss(n[1]-.0,yk+.03,hvv[:,1]);b=ss(n[1]-.08,n[1]+.01,hvv[:,1]);w[:,4]=a;w[:,3]=(1-a)*b*.8;w[:,2]=1-w[:,4]-w[:,3];P['hijab']=pakai(hvv,w,hff)
        bv_,bw_,bf_=P['badan'];P['badan']=pakai(bv_,bw_,[f for f in bf_ if not(abs(bv_[f][:,0].mean())<.105 and bv_[f][:,1].mean()>hemf(math.atan2(bv_[f][:,0].mean(),bv_[f][:,2].mean()-ax[2]))+.042)])
    if 'CTX' in globals():CTX[jk]=dict(locals());CTX[jk]['P']=dict(P)
    # panggang bayangan antar bagian (AO) lalu simpan
    S,_=reset();O={};mt=vmat()
    for k,(v,w,f) in P.items():O[k]=mesh(k,np.c_[v[:,0],-v[:,2],v[:,1]],f,np.ones((len(v),3)),mt)
    S.cycles.samples=40
    if S.world.light_settings:S.world.light_settings.distance=.35
    for k,(v,w,f) in P.items():
        o=O[k];simpan(jk+'_'+k,o,None,True);OUT[jk+'_'+k+'_v']=v;id_=np.argsort(-w,axis=1)[:,:4];ww=np.take_along_axis(w,id_,1);ww/=ww.sum(1)[:,None]+1e-9;OUT[jk+'_'+k+'_j']=id_;OUT[jk+'_'+k+'_w']=ww
        if k=='sepatu':OUT[jk+'_sepatu_c']=OUT[jk+'_sepatu_c']*(np.array([[.95,.95,.95]])*(1-WS[:,None])+np.array([[.96,.36,.05]])*WS[:,None])
    OUT[jk+'_J']=np.array([J[n] for n in JN+['puncak','ujungL','ujungR']])
    # gambar periksa
    wr={'kulit':(.80,.56,.40),'kepala':(.80,.56,.40),'telinga':(.80,.56,.40),'badan':(.10,.45,.85),'bawah':(.10,.45,.85),'sol':(.9,.9,.9),'celana':(.08,.10,.18),'sepatu':(1,1,1),'kerah':(.06,.30,.62),'rambut':(.03,.02,.02),'hijab':(.92,.92,.96)};
    for k,o in O.items():
        a=o.data.color_attributes['c'];n=len(o.data.vertices);c=OUT[jk+'_'+k+'_c'];a.data.foreach_set('color',np.c_[c*np.array(wr[k]),np.ones(n)].ravel())
    cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=1.9;co=bpy.data.objects.new('c',cam);bpy.context.collection.objects.link(co);S.camera=co;S.render.resolution_x=560;S.render.resolution_y=700;l=bpy.data.lights.new('l','SUN');l.energy=2.4;lo=bpy.data.objects.new('l',l);lo.rotation_euler=(.8,.3,-.5);bpy.context.collection.objects.link(lo);S.world.node_tree.nodes['Background'].inputs[1].default_value=.55
    for i,a in enumerate((0,.9,3.14)):
        co.location=(6*math.sin(a),-6*math.cos(a),.82);co.rotation_euler=(math.pi/2,0,a);S.render.filepath=f'/tmp/bl/o/at_{jk}{i}.png';bpy.ops.render.render(write_still=True)
TAU2=2*math.pi
def sph_(n,m):
    v=[];f=[]
    for i in range(m+1):
        for j in range(n):a=math.pi*i/m;b=TAU2*j/n;v.append((math.sin(a)*math.sin(b),math.cos(a),math.sin(a)*math.cos(b)))
    for i in range(m):
        for j in range(n):f.append([i*n+j,(i+1)*n+j,(i+1)*n+(j+1)%n,i*n+(j+1)%n])
    return np.array(v),f
for jk in'LP':buat(jk)
np.savez('/tmp/bl/o/atlet.npz',**OUT)
