# Penutup kepala nyata: topi 6 panel, kupluk rajut, peci beludru, sorban lilit -> mengganti isi lemari2.npz + tekstur lib/av/t_*.webp (relief dihitung langsung dari fungsi tinggi)
import sys;sys.argv=['x','none'];exec(open('/tmp/bl/aset.py').read())
import mathutils;from mathutils.bvhtree import BVHTree
V3_=mathutils.Vector;A=np.load('/tmp/bl/o/asli2.npz');L=dict(np.load('/tmp/bl/o/lemari2.npz'));T2=2*math.pi;PET={}
def ss(a,b,x):t=np.clip((np.asarray(x,float)-a)/(b-a),0,1);return t*t*(3-2*t)
def gauss(x,s):return np.exp(-(x/s)**2)
def lipat(t,p):return (t+p/2)%p-p/2
OR=np.random.default_rng(5)
def acak(u,v,su,sv,seed=0):
    g=np.random.default_rng(seed).random((129,129));x=(u*su)%128;y=(v*sv)%128;i=x.astype(int);j=y.astype(int);fx=x-i;fy=y-j;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);return (g[i,j]*(1-fx)+g[i+1,j]*fx)*(1-fy)+(g[i,j+1]*(1-fx)+g[i+1,j+1]*fx)*fy
def isi(jk):
    kv=A[f'{jk}_kepala2_v'];ki=A[f'{jk}_kepala2_i'].reshape(-1,3)
    if jk=='L':rv=A['L_rb_cepak_v'];ri=A['L_rb_cepak_i'].reshape(-1,3)
    else:rv=L['P_h_sport_v'];ri=L['P_h_sport_i'].reshape(-1,3)
    bv=[BVHTree.FromPolygons(v.tolist(),i.tolist()) for v,i in((kv,ki),(rv,ri))];top=max(kv[:,1].max(),rv[:,1].max());mk=kv[kv[:,1]>kv[:,1].max()-.20];top0=kv[:,1].max();H=.214 if jk=='L' else .197;dagu=top0-H;zc=(mk[:,2].min()+mk[:,2].max())/2
    def rad(t,y):
        d=np.array([math.sin(t),0,math.cos(t)]);o=np.array([0,y,zc])+d*.4;r=0
        for b in bv:
            h=b.ray_cast(V3_(o),V3_(-d))
            if h[0] is not None and h[3]<.4:r=max(r,.4-h[3])
        return r
    # tabel jari-jari kepala+rambut
    ty=np.linspace(dagu+.35*H,top+.004,40);tt=np.arange(72)*T2/72;RT=np.array([[rad(t,y) for t in tt] for y in ty])
    for _ in range(3):RT=.5*RT+.25*(np.roll(RT,1,1)+np.roll(RT,-1,1))
    def R(t,y):
        a=np.clip((np.asarray(y)-ty[0])/(ty[-1]-ty[0])*39,0,38.999);i=a.astype(int);fa=a-i;b=(np.asarray(t)%T2)/T2*72;j=b.astype(int)%72;fb=b-np.floor(b);g=lambda i,j:RT[i,j%72];return (g(i,j)*(1-fb)+g(i,j+1)*fb)*(1-fa)+(g(i+1,j)*(1-fb)+g(i+1,j+1)*fb)*fa
    def tepi(dep,sam,bel):
        return lambda t:dagu+H*(np.where(np.cos(t)>0,sam+(dep-sam)*np.cos(t)**2,sam+(bel-sam)*np.cos(t)**2))
    def kisi(P,F=None,uv=None):return P,F,uv
    def lembar(X,Y,Z,U,Vv,tutup=False):
        n,m=X.shape;P=np.c_[X.ravel(),Y.ravel(),Z.ravel()];i=np.arange((n-1)*(m-1));a=i//(m-1)*m+i%(m-1);f=np.r_[np.c_[a,a+1,a+m+1],np.c_[a,a+m+1,a+m]];return P,f,np.c_[U.ravel(),Vv.ravel()]
    def gab(L_):
        P=[];F=[];U=[];n=0
        for p,f,u in L_:P.append(p);F.append(np.asarray(f)+n);U.append(u);n+=len(p)
        return np.concatenate(P),np.concatenate(F),np.concatenate(U)
    def mahkota(ty_,tinggi,longgar,p,q,nt=96,ns=30,vmx=.60,tamb=None,belakang=0):
        # s=0 tepi bawah .. 1 puncak
        t=np.linspace(0,T2,nt+1);s=np.linspace(0,1,ns+1)**.85;S,TT=np.meshgrid(s,t,indexing='ij');yb=ty_(TT);yp=top+tinggi;Y=yb+(yp-yb)*S;r0=R(TT,yb+.012)+longgar;pp=p+(q-p)*(.5-.5*np.cos(TT));r=r0*np.clip(1-S**pp,0,1)**(1/2.05);kep=np.where(Y<top-.001,R(TT,np.minimum(Y,top-.002))+longgar*.75,0)
        r=np.maximum(r,kep*(S<.93));
        for _ in range(5):r[1:-1]=.5*r[1:-1]+.25*(r[2:]+r[:-2])
        r[-1]=0;r[:,-1]=r[:,0]
        if tamb is not None:r=r+tamb(TT,S)*(1-S**6)
        return lembar(r*np.sin(TT),Y,zc+belakang*S**2+r*np.cos(TT),TT/T2,S*vmx)
    def simpan2(nm,P,F,U,ao=True):
        k=f'{jk}_{nm}';S_,_=reset();mt=vmat();o0=mesh('kep',np.c_[kv[:,0],-kv[:,2],kv[:,1]],ki.tolist(),np.ones((len(kv),3)),mt);o=mesh(k,np.c_[P[:,0],-P[:,2],P[:,1]],F.tolist(),np.ones((len(P),3)),mt)
        if S_.world.light_settings:S_.world.light_settings.distance=.05
        simpan(k,o,None,True);c=OUT[k+'_c'];_,b_=np.unique(np.round(P*2e4).astype(int),axis=0,return_inverse=True);b_=b_.ravel();m=np.bincount(b_,c[:,0])/np.bincount(b_);L[k+'_c']=np.repeat((.30+.70*m)[b_][:,None],3,1);L[k+'_v']=P;L[k+'_i']=F.ravel();L[k+'_u']=U;w=np.zeros((len(P),4));w[:,0]=1;L[k+'_w']=w;j=np.zeros((len(P),4),int);j[:]=[4,0,1,2];L[k+'_j']=j;print(k,len(P),len(F))
    # ---- TOPI: 6 panel, bagian depan tegak, lidah melengkung ----
    et=tepi(.735,.70,.60);pan=lambda t,s:.0016*np.abs(np.sin(3*t))**.6-.0010*gauss(lipat(t,T2/6),.022)
    kr=mahkota(et,.016 if jk=='L' else .012,.0065,2.9,2.25,96,30,.58,pan,-.004)
    a0=math.radians(66);n1,n2=48,16;a=np.linspace(-1,1,n1+1);q=np.linspace(0,1,n2+1);Q,AA=np.meshgrid(q,a,indexing='ij');t=AA*a0;yb=et(t)+.0035;rb=R(t,yb+.010)+.0062;x0=rb*np.sin(t);z0=zc+rb*np.cos(t);ze=(zc+(R(a0,et(a0)+.012)+.006)*math.cos(a0));zf=z0.max();xw=abs(x0).max()*1.02;pj=.066 if jk=='L' else .062;b=AA*math.pi/2;x1=xw*np.sin(b);z1=ze+(zf+pj-ze)*np.clip(np.cos(b),0,1)**.62;X=x0+(x1-x0)*Q;Z=z0+(z1-z0)*Q
    def ybr(X,Z,Q):return (-(.009*Q+.010*Q**2)-.024*(np.abs(X)/xw)**2.0*Q)*np.clip(np.cos(b)*1.35,0,1)**.7-.0015
    Y=yb+ybr(X,Z,Q);tb=.0026;uu=.5+AA*.5
    atas=lembar(X,Y,Z,uu*.98+.01,.62+Q*.36);X2=x0+(x1-x0)*Q*.995;Z2=z0+(z1-z0)*Q*.992;bawah=lembar(X2,Y-tb,Z2,uu*.98+.01,.62+Q*.36);bawah=(bawah[0],bawah[1][:,::-1],bawah[2])
    # bibir lidah membulat
    k=np.linspace(0,math.pi,6);ex=X[-1];ey=Y[-1];ez=Z[-1];nx=np.gradient(ez);nz_=-np.gradient(ex);ln=np.hypot(nx,nz_)+1e-9;sg=np.sign(nz_[len(nz_)//2]) or 1;nx,nz_=nx/ln*sg,nz_/ln*sg
    K,_=np.meshgrid(k,a,indexing='ij');bx=ex+nx*np.sin(K)*tb*.6;bz=ez+nz_*np.sin(K)*tb*.6;by=ey-tb/2+np.cos(K)*tb/2;bib=lembar(bx,by,bz,np.repeat((uu[0]*.98+.01)[None],6,0),np.full_like(bx,.975))
    # kancing puncak
    kt=np.linspace(0,T2,17);ks=np.linspace(0,1,6);KS,KT=np.meshgrid(ks,kt,indexing='ij');kp=lembar(.0078*np.sin(KS*math.pi/2+.0)*np.sin(KT),kr[0][:,1].max()+.0042*np.cos(KS*math.pi/2)-.0004,zc-.004+.0078*np.sin(KS*math.pi/2)*np.cos(KT),np.full_like(KS,.5),np.full_like(KS,.02))
    simpan2('topi',*gab([kr,atas,bawah,bib,kp]))
    # ---- KUPLUK: rajut pas di kepala, lipatan bawah, pompom benang ----
    ek=tepi(.70,.60,.46);bd=mahkota(ek,.022,.0085,2.35,2.2,96,30,.62,lambda t,s:.0010*np.cos(t*48)*(s<.9),-.006)
    t=np.linspace(0,T2,97);h=np.array([0,.03,.12,.5,.88,.97,1.0,.97,.5,.05,0]);d=np.array([.004,.0085,.0105,.0112,.0105,.0085,.004,.0005,0,.0,.004]);hh,TT=np.meshgrid(np.arange(len(h)),t,indexing='ij');yy=ek(TT)-.003+h[hh]*.043;rr=np.maximum(R(TT,yy),R(TT,ek(TT)+.02)*.99)+.0085+d[hh]
    lp=lembar(rr*np.sin(TT),yy,zc-.0008+rr*np.cos(TT),TT/T2,.64+.34*np.minimum(np.arange(len(h))/6,1)[hh])
    pr=np.random.default_rng(3);pv=[];pf=[];pu=[];cp=np.array([0,top+.022+.020,zc-.006]);m=1500
    for i in range(m):
        dr=pr.normal(size=3);dr/=np.linalg.norm(dr);sd=np.cross(dr,pr.normal(size=3));sd/=np.linalg.norm(sd);l=.0245*(.86+.2*pr.random());ln_=dr*l+pr.normal(size=3)*.0016;w=.00115;n=len(pv);pv+=[cp+dr*.006-sd*w,cp+dr*.006+sd*w,cp+ln_+sd*w*.8,cp+ln_-sd*w*.8];pf+=[[n,n+1,n+2],[n,n+2,n+3]];g=.1+.8*pr.random();pu+=[[g,.005],[g,.005],[g,.03],[g,.03]]
    simpan2('kupluk',*gab([bd,lp,(np.array(pv),np.array(pf),np.array(pu))]))
    if jk=='P':return
    # ---- PECI: beludru, dinding sedikit menyempit, puncak rata berlipit ----
    ep=tepi(.76,.725,.69);t=np.linspace(0,T2,97);prf=[(0,0,-.0005),(0,.0,.0022),(.02,.0,.0030),(.25,0,.0022),(.5,0,.0010),(.75,0,-.0004),(.955,0,-.0018),(.985,0,-.0028),(1,0,-.0052),(1.002,.12,0),(.992,.30,0),(.985,.6,0),(.985,.97,0),(.985,1,0)];X=[];Y=[];Z=[];U=[];Vv=[]
    tg=.080
    for i,(hh,ms,dl) in enumerate(prf):
        yb=ep(t);y=yb+(dagu+.735*H+tg-yb)*hh;r0=np.maximum(R(t,ep(t)+.006),.0)+.0058;r0=.75*r0+.25*np.roll(r0,48);r=(r0*(1-.035*hh)+dl)*(1-ms);X.append(r*np.sin(t));Y.append(y);Z.append(zc+r*np.cos(t));U.append(t/T2);Vv.append(np.full_like(t,min(i/13,.98)))
    simpan2('peci',*lembar(*map(np.array,(X,Y,Z,U,Vv))))
    # ---- SORBAN: kopiah + lilitan kain bersilang, ujung kain di belakang ----
    es=tepi(.74,.70,.60);bag=[mahkota(es,.020,.006,2.4,2.3,72,18,.30)];ng=14;t=np.linspace(0,T2,121)
    for i,(hf,mr,fz,lb,tl) in enumerate(((.012,.024,0,.036,.013),(.030,-.026,.6,.036,.0145),(.046,.020,1.7,.034,.015),(.062,-.018,2.6,.032,.013),(.024,.040,3.4,.030,.018),(.074,.010,.9,.028,.009))):
        gg=np.linspace(0,T2,ng+1);G,TT=np.meshgrid(gg,t,indexing='ij');yc=es(TT)+hf+mr*np.cos(TT-(0 if i%2 else math.pi)*0)*1.0+.003*np.sin(TT*3+fz);rc=np.maximum(R(TT,np.clip(yc,ty[0],top-.012)),R(TT,es(TT)+.02)*(1-.10*ss(.05,.10,yc-es(TT))))+.006+tl*.55+.002*np.sin(TT*2+fz*2)
        rd=1+.10*np.cos(G*4+TT*2+fz)+.07*np.cos(G*7-TT*3);cy=np.sin(G)*lb*.5*rd;cr=np.cos(G)*tl*rd;r=rc+cr;bag.append(lembar(r*np.sin(TT),yc+cy,zc+r*np.cos(TT),1-np.abs(2*TT/T2-1),.32+.64*G/T2))
    # ujung kain
    n1,n2=22,8;u=np.linspace(0,1,n1+1);w=np.linspace(-1,1,n2+1);UU,WW=np.meshgrid(u,w,indexing='ij');yb=es(math.pi)+.020;rb=R(np.full(1,math.pi),np.full(1,yb))[0]+.020;zz=zc-rb+.0-.012*np.sin(UU*1.6)+.020*UU**2;zz-= .0035*np.cos(WW*5+UU*3);bag.append(lembar(.012+WW*(.021+.007*UU)+.004*np.sin(UU*4),yb-UU*.145,zz,.1+.3*(WW+1)/2,.34+.6*UU))
    simpan2('sorban',*gab(bag))
for jk in'LP':isi(jk)
np.savez('/tmp/bl/o/lemari2.npz',**L)
# ---- peta relief + serat (abu-abu) ----
W_,H_=1024,768;u,v=np.meshgrid((np.arange(W_)+.5)/W_,(np.arange(H_)+.5)/H_)
def tulis(nm,h,al,lu,lv):
    gx=np.gradient(h,axis=1)*W_/lu;gy=np.gradient(h,axis=0)*H_/lv;n=np.dstack([-gx,gy,np.ones_like(h)]);n/=np.linalg.norm(n,axis=2)[...,None];np.savez(f'/tmp/bl/o/tx_{nm}.npz',n=((n+1)*127.5).round().astype('u1'),a=np.clip(al,0,255).round().astype('u1'))
twill=lambda u,v,k:np.sin((u*620+v*430)*k)
# topi
kr=v<.60;s=v/.58;t=u*T2;sm_=lipat(t,T2/6);lbr=.56*np.clip(1-s**2.6,.02,1)**.5;dm=sm_/T2*lbr # jarak meter ke jahitan
jh=lambda d,w:gauss(d,w);ben=lambda q,per:np.clip(np.sin(q/per*T2)*3,0,1)
h=.00006*twill(u,v,3)+.0007*np.exp(-(dm/.0055)**4)-.0009*jh(dm,.0009);a=np.full_like(u,186.)+5*twill(u,v,3)-34*jh(dm,.0011)
for sd in(-1,1):st=jh(dm-sd*.0040,.0006)*ben(s*.14,.0034);h+=.00035*st-.0002*jh(dm-sd*.004,.0012);a+=38*st-12*jh(dm-sd*.004,.0013)
hy=s*.13
for y0 in(.0045,.0215):st=jh(hy-y0,.0006)*ben(u*.56,.0034);h+=.0003*st-.0002*jh(hy-y0,.0012);a+=34*st-10*jh(hy-y0,.0013)
mt=lipat(t-T2/12,T2/6)/T2*lbr;dl=np.hypot(mt,(s-.66)*.115);h+=.0011*gauss(dl-.0036,.0011)-.0012*gauss(dl,.0021);a+=22*gauss(dl-.0036,.0011)-130*gauss(dl,.0020)
q=np.clip((v-.62)/.36,0,1);aa=(u-.01)/.98*2-1;pjg=.066*np.clip(np.cos(aa*math.pi/2),.05,1)**.62;h2=.00005*twill(u,v,3);a2=np.full_like(u,186.)+5*twill(u,v,3)
for i in range(7):
    d=(q-(.10+i*.132))*pjg;st=jh(d,.0006)*ben(aa*.10*(.7+.5*q),.0034);h2+=.00034*st-.00035*jh(d,.0016);a2+=30*st-12*jh(d,.0016)
h=np.where(kr,h,h2);a=np.where(kr,a,a2);tulis('topi',h,a,.56,.24)
# kupluk: rusuk rajut
def rajut(u,v,nu,nv):x=(u*nu)%1;y=(v*nv+np.abs(x-.5)*1.1)%1;return (1-np.abs(2*x-1)**2.2)*(.55+.45*np.sin(y*math.pi)),np.exp(-((x-.5)/.10)**2)
b,c=rajut(u,v,132,60);b2,c2=rajut(u,v,96,64);lp=v>.63;kn=np.where(lp,.0022*np.abs(np.sin(u*48*math.pi))**.7+.0004*b2,.0009*b);al=150+70*np.where(lp,.35*b2+.65*np.abs(np.sin(u*48*math.pi))**.8,b);al=np.where(v<.035,120+v/.035*95+30*np.sin(u*900),al);tulis('kupluk',kn,al,.56,.24)
# peci: beludru
n=acak(u,v,120,90,1)*.5+acak(u,v,38,30,2)*.5;f=acak(u,v,9,3,7);sj=gauss(lipat(u-.25,.5)*.56,.0012);h=.00025*n-.0006*sj;for_=0
al=168+26*(f-.5)+18*(n-.5)-40*sj;d=gauss((v-.62)*.2,.0016);h+=.0008*d;al+=14*d;tulis('peci',h,al,.56,.20)
# sorban: katun kusut
k=0
for i,(su,sv,am) in enumerate(((5,22,1.),(9,46,.5),(18,90,.18))):k=k+am*np.abs(2*acak(u+.03*np.sin(v*20),v,su,sv,11+i)-1)
wv=np.sin(u*2600)*np.sin(v*1500);k=.7*k;tulis('sorban',.00075*k+.00004*wv,184+9*(k-.5)+4*wv,.56*.5,.12)
