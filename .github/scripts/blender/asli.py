# Pakaian, rambut & kulit nyata (MakeHuman system assets, CC0) dipaskan ke tubuh murid (atlet.py) -> o/asli.npz
CTX={};exec(open('/tmp/bl/atlet.py').read())
sys.path.insert(0,'/tmp/bl');from glb import buka;import bmesh
ISI='/tmp/bl/glb/'
# UV base.obj -> indeks titik
VT=[];FT=[]
for l in open(D+'3dobjs/base.obj'):
    if l[:3]=='vt ':VT.append([float(x) for x in l.split()[1:3]])
    elif l[:2]=='f ':FT.append([int(x.split('/')[1])-1 for x in l.split()[1:]])
VT=np.array(VT);kn=lambda u,v:(round(u*4096),round(v*4096));PU={}
for f,t,g_ in zip(F,FT,FG):
    if g_=='body':
        for a,b in zip(f,t):PU.setdefault(kn(*VT[b]),a)
M,_,_=buka(ISI+'base_body.glb');bb=M['base'];Pt=np.full((len(V0),3),np.nan);gagal=0
for p,(u,v) in zip(bb['v'],bb['uv']):
    k=kn(u,1-v);i=None
    for du in(0,1,-1):
        for dv in(0,1,-1):
            if i is None:i=PU.get((k[0]+du,k[1]+dv))
    if i is None:gagal+=1
    else:Pt[i]=p
ok=~np.isnan(Pt[:,0]);print('cocok',ok.sum(),'gagal',gagal,flush=True);IX=np.where(ok)[0]
def knn(P_,Q,k):
    I=[];D_=[]
    for a in range(0,len(Q),400):
        d=((Q[a:a+400,None]-P_[None])**2).sum(2);i=np.argpartition(d,k,1)[:,:k];I.append(i);D_.append(np.take_along_axis(d,i,1))
    return np.concatenate(I),np.concatenate(D_)
def las(v):
    q=np.round(v*20000).astype(int);_,a,b=np.unique(q,axis=0,return_index=True,return_inverse=True);return a,b.ravel()
def pindah(g,jk,it=12):
    V=CTX[jk]['V'];v=g['v'];i,d=knn(Pt[IX],v,10);w=1/(d+2e-5);w/=w.sum(1)[:,None];s=.95 if jk=='L' else .90
    q=(w[...,None]*(V[IX][i]+s*(v[:,None]-Pt[IX][i]))).sum(1);a,b=las(v);dl=(q-v)[a];ff=[[int(x) for x in f] for f in b[g['f']] if len(set(f))==3]
    dl=smooth(dl,ff,it,.5);return v+dl[b],ff,a,b
def bobot(p,V,W_,k=6):
    i,d=knn(V[IX],p,k);w=1/(d+1e-5);w/=w.sum(1)[:,None];return (w[...,None]*W_[IX][i]).sum(1)
AS={}
def bangun(jk):
    C=CTX[jk];V=C['V'];J=C['J'];B=C['B'];n=J['leher'];yh=J['pinggul'][1];ax=C['ax'];fd=C['fd'];X={};P=jk=='P';cen=lambda f:V[f].mean(0)
    Nb=normals(V,B);bv=BVHTree.FromPolygons(V.tolist(),B)
    def luar(p,mn):
        # dorong keluar supaya tidak tembus badan
        i,d=knn(V[IX],p,3);i=IX[i];nn_=Nb[i].mean(1);nn_/=np.linalg.norm(nn_,axis=1)[:,None]+1e-9;t=((p-V[i].mean(1))*nn_).sum(1);dekat=np.sqrt(d.min(1))<.05;return p+nn_*np.where(dekat,np.maximum(0,mn-t),0)[:,None]
    def kain_(nama,f,mn=.004,ed=None,it=12):
        M,_,_=buka(ISI+f+'.glb');g=next(iter(M.values()));p,ff,a,b=pindah(g,jk,it);p0=luar(p,mn);dl=smooth((p0-p)[a],ff,3,.5);p=p+np.maximum(0,1)*dl[b];w=bobot(p,V,W);wa=smooth(w[a],ff,6,.5);w=wa[b]
        fa=g['f'];uv=g['uv']
        if ed:p,w,fa=ed(p,w,fa,b)
        X[nama]=(p,w,[list(map(int,q)) for q in fa],uv)
    def buangtitik():
        for k,(p,w,f,uv) in list(X.items()):
            u=np.unique(np.concatenate([np.asarray(q) for q in f]));m=-np.ones(len(p),int);m[u]=np.arange(len(u));X[k]=(p[u],w[u],[[int(m[i]) for i in q] for q in f],uv[u])
    yw=yh+.10;yhem=yh-.27
    def panjang(p,w,fa,b):
        # atasan perempuan: dipanjangkan jadi tunik sampai atas lutut, jatuh longgar
        lo=p[np.abs(p[:,0])<.2][:,1].min();m=(p[:,1]<yw)&(np.abs(p[:,0])<.235)&(p[:,1]>lo-.01);u=np.clip((yw-p[m,1])/(yw-lo),0,1.02);x=p[m,0];z=p[m,2]-ax[2];r=np.hypot(x,z);t=np.arctan2(x,z);rx=.150+.052*u;rz=.120+.045*u;e=rx*rz/np.sqrt((rz*np.sin(t))**2+(rx*np.cos(t))**2);r2=r+(np.maximum(r,e)-r)*ss(0,.35,u)+.007*np.sin(t*9+u*1.5)*ss(.15,1,u);p=p.copy();p[m]=np.c_[r2*np.sin(t),yw-(yw-yhem)*u,ax[2]+r2*np.cos(t)]
        kb=ss(yh+.03,yh-.22,p[m,1])*.86;l=np.clip(.5+.75*np.sin(t),0,1);q=np.zeros((m.sum(),len(JN)));pp=ss(yh+.02,yh+.12,p[m,1]);q[:,0]=(1-kb)*(1-pp);q[:,1]=(1-kb)*pp;q[:,JN.index('pahaL')]=kb*l;q[:,JN.index('pahaR')]=kb*(1-l);h=ss(yw,yw-.08,p[m,1])[:,None];w=w.copy();w[m]=w[m]*(1-h)+q*h;return p,w,fa
    # kaus lengan pendek hanya laki-laki; perempuan memakai atasan lengan panjang
    def tanpatudung(p,w,fa,b):
        # komponen terhubung terbesar = sweter; sisanya tudung
        par=np.arange(b.max()+1)
        def cari(i):
            while par[i]!=i:par[i]=par[par[i]];i=par[i]
            return i
        for f in b[fa]:
            r=[cari(i) for i in f];par[r[0]]=par[r[1]]=cari(r[2])
        c=np.array([cari(i) for i in b]);u,k=np.unique(c[fa[:,0]],return_counts=True);print(jk,'komponen hoodie',dict(zip(u.tolist(),k.tolist())));return c,u[np.argmax(k)]
    if not P:kain_('kaos','clothing_tshirt',.006)
    kain_('kemeja','clothing_shirt',.007,panjang if P else None)
    kain_('hoodie','clothing_hoodie',.008,panjang if P else None)
    kain_('jaket','clothing_jacket',.012,panjang if P else None)
    def polos(p,w,fa,b):
        c,u=tanpatudung(p,w,fa,b);fa=fa[c[fa[:,0]]==u];return panjang(p,w,fa,b) if P else (p,w,fa)
    kain_('sweter','clothing_hoodie',.007,polos)
    hemL=min(X[k][0][np.abs(X[k][0][:,0])<.18][:,1].min() for k in(['kaos','kemeja','sweter'] if not P else ['sweter','kemeja']))
    def pot(p,w,fa,b):
        y=p[fa][:,:,1].mean(1);return p,w,fa[y<hemL+(.055 if not P else .10)]
    kain_('jins','clothing_jeans',.006,pot)
    kain_('sepatu2','clothing_shoes',.002,None,6);kain_('bot','clothing_boots',.002,None,6)
    # rambut asli
    def rbt(p,w,fa,b):
        w=np.zeros((len(p),len(JN)));k=ss(n[1]-.02,J['kepala'][1]+.01,p[:,1]);w[:,4]=k;w[:,2]=1-k
        return p,w,fa
    for nm,f in ((('rb_pendek','hair_short02'),('rb_cepak','hair_short04'),('rb_afro','hair_afro01')) if not P else (('rb_panjang','hair_long01'),('rb_kuncir','hair_ponytail01'),('rb_bob','hair_bob02'))):kain_(nm,f,.003,rbt,20)
    # kulit: kepala tanpa wajah + leher + tangan (UV asli)
    c=C['c'];r=C['r'];nu,nv=C['nu'],C['nv']
    def rr(d):
        a=np.arccos(np.clip(d[:,1],-1,1))/math.pi*nv;b=(np.arctan2(d[:,0],d[:,2])%TAU2)/TAU2*nu;i=np.clip(a.astype(int),0,nv-1);fa=a-i;j=b.astype(int)%nu;fb=b-np.floor(b);g=lambda i,j:r[i,j%nu];return (g(i,j)*(1-fb)+g(i,j+1)*fb)*(1-fa)+(g(i+1,j)*(1-fb)+g(i+1,j+1)*fb)*fa
    bi=[k for k in range(len(F)) if FG[k]=='body'];kp=[k for k in bi if fd(F[k],('kepala','leher')) and cen(F[k])[1]>n[1]-.075 or (cen(F[k])[1]>n[1]-.075 and np.hypot(cen(F[k])[0],cen(F[k])[2]-n[2])<.105 and not fd(F[k],('lenganL','lenganR')))]
    U=V.copy();ky=np.unique(np.concatenate([F[k] for k in kp]));dv=U[ky]-c;R0=np.linalg.norm(dv,axis=1);dv/=R0[:,None]+1e-9;RR=rr(dv);yd=C['HV'][:,1].min()
    m=ss(.10,.42,dv[:,2])*ss(yd-.004,yd+.022,U[ky,1]);dalam=np.zeros(len(V),bool);dalam[ky]=(R0<RR-.014)&(U[ky,1]>yd+.004)&(dv[:,2]>.05);RN=R0+(RR-R0)*m;U[ky]=c+dv*RN[:,None];msk=np.zeros(len(V));msk[ky]=m
    kp=[k for k in kp if not dalam[F[k]].all() and not (dalam[F[k]].sum()>=2)]
    tg=[k for k in bi if fd(F[k],('tanganL','tanganR')) or (fd(F[k],('hastaL','hastaR')) and min(np.linalg.norm(cen(F[k])-J['tanganL']),np.linalg.norm(cen(F[k])-J['tanganR']))<.10)]
    ln=[k for k in bi if fd(F[k],('hastaL','hastaR','lenganL','lenganR')) and k not in set(tg)]
    def kulit(nama,ks,isi=False):
        id_={};vv=[];uu=[];ww=[];ff=[];mm=[]
        for k in ks:
            q=[]
            for a,t in zip(F[k],FT[k]):
                if (a,t) not in id_:id_[(a,t)]=len(vv);vv.append(U[a]);uu.append([VT[t][0],1-VT[t][1]]);ww.append(W[a] if W[a].sum()>0 else np.eye(len(JN))[4]);mm.append(msk[a])
                q.append(id_[(a,t)])
            ff.append(q)
        vv=np.array(vv);uu=np.array(uu);ww=np.array(ww);mm=np.array(mm)
        if isi:
            # tutup lubang mata, hidung, mulut
            a,b=las(vv);from collections import defaultdict
            E=defaultdict(int)
            for f in ff:
                g=[b[i] for i in f]
                for x,y in zip(g,g[1:]+g[:1]):E[(min(x,y),max(x,y))]+=1
            nb=defaultdict(list)
            for (x,y),k in E.items():
                if k==1 and x!=y and vv[a[x]][1]>yd and vv[a[x]][2]>c[2]+.02:nb[x].append(y);nb[y].append(x)
            see=set();L=0
            for s in list(nb):
                if s in see:continue
                lp=[s];see.add(s)
                while 1:
                    t=[y for y in nb[lp[-1]] if y not in see]
                    if not t:break
                    lp.append(t[0]);see.add(t[0])
                if len(lp)>2:
                    L+=1;p=vv[a[lp]];o=p.mean(0);d=o-c;d/=np.linalg.norm(d);o=c+d*rr(d[None])[0];vv=np.r_[vv,[o]];uu=np.r_[uu,[uu[a[lp[0]]]]];ww=np.r_[ww,[ww[a[lp[0]]]]];mm=np.r_[mm,[1]]
                    for x,y in zip(lp,lp[1:]+lp[:1]):
                        q=[int(a[x]),int(a[y]),len(vv)-1];nn_=np.cross(vv[q[1]]-vv[q[0]],vv[q[2]]-vv[q[0]]);ff.append(q if nn_@d>0 else q[::-1])
            print(jk,'lubang ditutup',L)
            a,b=las(vv);fw=[[int(b[i]) for i in f] for f in ff];sv=smooth(vv[a],fw,14,.5,mm[a]);dd=sv-c;q=np.linalg.norm(dd,axis=1);t=c+dd/q[:,None]*rr(dd/q[:,None])[:,None];sv=sv+(t-sv)*mm[a][:,None];vv=sv[b]
        X[nama]=(vv,ww,ff,uu);OUT[jk+'_'+nama+'_m']=mm
        return mm
    kulit('kepala2',kp,True);kulit('tangan2',tg)
    if not P:kulit('lengan2',ln)
    buangtitik();return X
HASIL={}
for jk in'LP':
    X=bangun(jk);HASIL[jk]=X;V=CTX[jk]['V'];B=CTX[jk]['B']
    for k,(p,w,f,uv) in X.items():
        S,_=reset();mt=vmat()
        if k[:2]!='rb' and k not in('kepala2','tangan2','lengan2'):mesh('bdn',np.c_[V[:,0],-V[:,2],V[:,1]],B,np.ones((len(V),3)),mt)
        o=mesh(k,np.c_[p[:,0],-p[:,2],p[:,1]],f,np.ones((len(p),3)),mt)
        if S.world.light_settings:S.world.light_settings.distance=.16
        simpan(jk+'_'+k,o,uv,True);OUT[jk+'_'+k+'_v']=p;id_=np.argsort(-w,axis=1)[:,:4];ww=np.take_along_axis(w,id_,1);ww/=ww.sum(1)[:,None]+1e-9;OUT[jk+'_'+k+'_j']=id_;OUT[jk+'_'+k+'_w']=ww
np.savez('/tmp/bl/o/asli.npz',**{k:v for k,v in OUT.items() if v is not None and k[2:-2] in HASIL[k[0]]});print({j:{k:len(v[0]) for k,v in HASIL[j].items()} for j in HASIL})
