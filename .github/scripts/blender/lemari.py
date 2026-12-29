# Isi lemari avatar (jilbab, rambut, peci, topi, kacamata, bawahan, tas) di atas model atlet.py -> o/lemari.npz
CTX={};src=open('/tmp/bl/atlet.py').read();exec(src)
import re
HS=src[src.index("bh2=BVHTree.FromPolygons(HV.tolist(),HF);nt=64"):src.index("P['hijab']=pakai(hvv,w,hff)")]+"P['hijab']=pakai(hvv,w,hff)"
HS='\n'.join(l[8:] if l.startswith('        ') else l for l in HS.split('\n'))
HS=HS.replace("min(.150,SMP[i_,j_])+.020","max(min(.150,SMP[i_,j_])+.020,EL(yy,t))").replace("R+=lp*(.0055","R+=FX(T[None],Y)+AF*lp*(.0055").replace(";TT=np.where(op>0",";op=OP(op,Y);TT=np.where(op>0") if ";TT=np.where(op>0" in HS else HS.replace("min(.150,SMP[i_,j_])+.020","max(min(.150,SMP[i_,j_])+.020,EL(yy,t))").replace("R+=lp*(.0055","R+=FX(T[None],Y)+AF*lp*(.0055").replace("TT=np.where(op>0","op=OP(op,Y);TT=np.where(op>0")
HS=re.sub(r"def hemf\(t\):.*","hemf=HEM",HS)
def W1(n,**k):
    w=np.zeros((n,len(JN)))
    for a,b in k.items():w[:,JN.index(a)]=b
    return w
def tabung(P_,r,seg=10,tutup=True,rf=None):
    P_=np.array(P_,float);n=len(P_);T=np.gradient(P_,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];N=np.cross(T[0],[.31,.2,.93]);N/=np.linalg.norm(N);V=[]
    for i in range(n):
        N=N-T[i]*(N@T[i]);N/=np.linalg.norm(N);B=np.cross(T[i],N);rr=(r[i] if hasattr(r,'__len__') else r)
        for j in range(seg):a=TAU2*j/seg;V.append(P_[i]+(N*math.cos(a)+B*math.sin(a))*rr*(rf(i,a) if rf else 1))
    F=[[i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j] for i in range(n-1) for j in range(seg)]
    if tutup:F+=[[j for j in range(seg)][::-1],[(n-1)*seg+j for j in range(seg)]]
    return np.array(V),F
def gab(L):
    V=[];F=[];n=0
    for v,f in L:V.append(v);F+=[[a+n for a in q] for q in f];n+=len(v)
    return np.concatenate(V),F
def bez(p,n=16):p=np.array(p,float);t=np.linspace(0,1,n);from_=[np.interp(t,np.linspace(0,1,len(p)),p[:,k]) for k in range(3)];q=np.array(from_).T
def lengkung(p,n=24):
    p=np.array(p,float);m=len(p)-1;o=[]
    for t in np.linspace(0,m,n):
        i=min(int(t),m-1);f=t-i;a=p[max(0,i-1)];b=p[i];c=p[i+1];d=p[min(m,i+2)];o.append(.5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f*f+(-a+3*b-3*c+d)*f**3))
    return np.array(o)
EXTRA={}
def isi(jk):
    C=CTX[jk];X={};J=C['J'];HV=C['HV'];HF=C['HF'];r0=C['r'];c=C['c'];mid=C['mid'];n=J['leher'];yk=J['kepala'][1];ax=C['ax'];yh=C['yh'];yw=C['yw'];top=C['top'];nu0,nv0=40,28
    KR=lambda t:np.array([.060*math.sin(t),n[1]+.012-.026*(.5+.5*math.cos(t))+.010*abs(math.sin(t)),n[2]-.002+.060*math.cos(t)])
    if jk=='P': # r di CTX tertimpa: hitung ulang jari-jari kepala
        r0=np.linalg.norm(HV-c,axis=1).reshape(nv0+1,nu0)
    else:r0=np.linalg.norm(HV-c,axis=1).reshape(nv0+1,nu0)
    def grid(nu,nv):
        a=np.linspace(0,math.pi,nv+1);b=np.arange(nu)*TAU2/nu;A,B=np.meshgrid(a,b,indexing='ij');fa=A/math.pi*nv0;ia=np.minimum(fa.astype(int),nv0-1);fa=fa-ia;fb=B/TAU2*nu0;ib=fb.astype(int)%nu0;fb=fb-np.floor(fb);R=(r0[ia,ib]*(1-fb)+r0[ia,(ib+1)%nu0]*fb)*(1-fa)+(r0[ia+1,ib]*(1-fb)+r0[ia+1,(ib+1)%nu0]*fb)*fa
        d=np.stack([np.sin(A)*np.sin(B),np.cos(A),np.sin(A)*np.cos(B)],-1).reshape(-1,3);F=[[i*nu+j,(i+1)*nu+j,(i+1)*nu+(j+1)%nu,i*nu+(j+1)%nu] for i in range(nv) for j in range(nu)];return d,R.ravel(),F
    ytop=HV[:,1].max();jr=lambda y,t:(lambda L:np.interp(t%TAU2,np.r_[L[0]-TAU2,L[0],L[0]+TAU2],np.r_[L[1],L[1],L[1]]))(ring(y))
    memo={}
    def ring(y):
        k=round(y,4)
        if k not in memo:
            d,R,F=grid(72,96);V=c+d*R[:,None];A=np.arctan2(V[:,0],V[:,2]-mid[2])%TAU2;m=np.abs(V[:,1]-y)<.006;rr=np.hypot(V[:,0],V[:,2]-mid[2]);t=np.arange(72)*TAU2/72;v=np.array([np.median(rr[m][np.argsort(np.abs((A[m]-q+math.pi)%TAU2-math.pi))[:3]]) if m.sum()>3 else .05 for q in t]);v=.5*v+.25*(np.roll(v,1)+np.roll(v,-1));memo[k]=(t,v)
        return memo[k]
    kp=lambda V:W1(len(V),kepala=1)
    def rambut(tut,tebal,nu=84,nv=60,soft=.09):
        d,R,F=grid(nu,nv);dy=d[:,1];dz=d[:,2];dx=d[:,0];T_=tut(dx,dy,dz);t=ss(T_-.04,T_+soft,dy);U=c+d*(R+.002+tebal(dx,dy,dz)*t)[:,None];w=np.zeros((len(U),len(JN)));kk=ss(yk-.03,yk+.02,U[:,1]);w[:,4]=kk;w[:,3]=1-kk;return pakai(U,w,[f for f in F if t[f].mean()>.05])
    base=lambda dx,dy,dz:np.where(dz>.15,.40-.10*np.abs(dx),np.maximum(-.42,.40-(.15-dz)*1.25))
    X['cepak']=rambut(base,lambda x,y,z:.006+.004*fbm(x*60+9,z*60+9,2,3))
    hel=lambda a:.004*np.sin(a)
    if jk=='L':
        X['poni']=rambut(lambda x,y,z:np.where(z>.15,.20+.07*np.sin(x*19+1)+.05*np.sin(x*41)-.12*np.abs(x),np.maximum(-.40,.24-(.15-z)*1.1)),lambda x,y,z:.026+.012*ss(.3,1,y)+.008*np.sin(np.arctan2(x,z)*22+y*6)*ss(.95,.5,y)+.010*(fbm(x*9+9,z*9+9,3,4)-.5))
        X['belah']=rambut(lambda x,y,z:np.where(z>.15,.34-.16*np.clip(x+.25,-1,1)**2*0+.10*ss(.05,.5,np.abs(x+.22))*-1.4+.10,np.maximum(-.42,.34-(.15-z)*1.2)),lambda x,y,z:.034*(1-.75*np.exp(-((x+.24)/.055)**2)*ss(-.35,.05,z))+.006*np.sin((x+.24)*55+z*12)+.006*(fbm(x*8+3,z*8+3,3,5)-.5))
        X['keriting']=rambut(lambda x,y,z:base(x,y,z)-.05,lambda x,y,z:.022+.026*(1-np.minimum(1,vor(np.arctan2(x,z)*6.5+30+y,y*7.5+30+.3*np.sin(x*9),7)[0]*1.35))+.008*ss(.2,1,y),110,80)
        X['jabrik']=rambut(base,lambda x,y,z:.012+ss(.25,.8,y)*(.012+.052*np.clip(1-vor(x*7.5+20,z*7.5+20,4)[0]*1.5,0,1)**1.4),120,90)
        # peci: tabung lonjong meruncing sedikit, puncak rata berlipit
        yb=lambda t:mid[1]+.042+.012*math.cos(t);nt=56;V=[];rows=[(0,.0),(0,.006),(.35,.0085),(.8,.007),(.97,.004),(1,-.004),(1.0,-.03),(.90,-.05),(.96,-.075),(.95,-.12)]
        for u,o in rows:
            for k in range(nt):t=k*TAU2/nt;y0=yb(t);y=y0+(ytop+.024-y0)*u;q=jr(y0,t);R_=max(.004,(q*(1-.07*min(u,1)))+o);V.append([R_*math.sin(t),y,mid[2]+R_*math.cos(t)])
        V=np.array(V);F=[[i*nt+j,i*nt+(j+1)%nt,(i+1)*nt+(j+1)%nt,(i+1)*nt+j] for i in range(len(rows)-1) for j in range(nt)]+[[(len(rows)-1)*nt+j for j in range(nt)]];X['peci']=(V,kp(V),F)
        # sorban: lilitan kain
        L=[]
        for i in range(7):
            t=np.linspace(math.pi,3*math.pi,49);y=mid[1]+.050+i*.0125;tl=(.030 if i%2 else -.030)*(1-i*.05);q=np.array([[ (jr(min(y,ytop-.02),a)+.012-.0035*max(0,i-2))*math.sin(a),y+tl*math.sin(a+.4*i)*.7+.012*math.cos(a),mid[2]+(jr(min(y,ytop-.02),a)+.012-.0035*max(0,i-2))*math.cos(a)] for a in t]);L.append(tabung(q,.0195,10,False,lambda k,a:1+.10*math.sin(a*3+k*.7)))
        d,R,F=grid(48,30);U=c+d*(R+.022)[:,None];m=pakai(U,U*0,[f for f in F if d[f][:,1].mean()>.45]);L.append((m[0],m[2]));V,F=gab(L);X['sorban']=(V,kp(V),F)
    def kubah(off,bawah,nu=64,nv=44,alur=None):
        d,R,F=grid(nu,nv);th=np.arctan2(d[:,0],d[:,2]);U=c+d*(R+off+(alur(th,d[:,1]) if alur else 0))[:,None];yb_=np.array([bawah(t) for t in th]);U[:,1]=np.maximum(U[:,1],yb_);K=pakai(U,U*0,[f for f in F if (U[f][:,1]>yb_[f]+1e-6).any()]);return K[0],K[2]
    bt=lambda t:mid[1]+.040+.006*math.cos(t)
    ty=np.arange(0,49)*TAU2/48;lk=lambda off,dy=0:np.array([[(jr(bt(a),a)+off)*math.sin(a),bt(a)+dy,mid[2]+(jr(bt(a),a)+off)*math.cos(a)] for a in ty])
    ho=.013 if jk=='L' else .024
    kb=kubah(ho,bt);br=[];nb=25
    for i in range(6):
        u=i/5
        for j in range(nb):a=(j/(nb-1)-.5)*2.25;q=jr(bt(a),a)+ho-.004;ex=.085*u*math.cos(a*.70)**.8;p=np.array([q*math.sin(a),bt(a)+.004,mid[2]+q*math.cos(a)]);br.append(p+[ex*math.sin(a)*.35,-.020*u*u-.035*u*math.sin(a)**2,ex])
    bf=[[i*nb+j,i*nb+j+1,(i+1)*nb+j+1,(i+1)*nb+j] for i in range(5) for j in range(nb-1)];br=np.array(br);b2=br-[0,.005,0];brf=bf+[[q+len(br) for q in f[::-1]] for f in bf];ed=[5*nb+j for j in range(nb)];brf+=[[a,b,b+len(br),a+len(br)] for a,b in zip(ed,ed[1:])]
    e=sph_(12,8);kn=(e[0]*[.008,.005,.008]+[0,ytop+ho+.002,c[2]],e[1]);V,F=gab([kb,(np.r_[br,b2],brf),kn,tabung(lk(ho+.0005,.004),.005,8,False)]);X['topi']=(V,kp(V),F)
    kk=kubah(ho+.006,bt,96,50,lambda t,y:.0035*np.sin(t*34)*ss(.98,.8,y));pt=tabung(lk(ho+.012,.010),.019,12,False,lambda k,a:1+.0*a);e=sph_(26,18);pv=e[0]*.030*(1+.22*(vor(np.arctan2(e[0][:,0],e[0][:,2])*3+9,e[0][:,1]*5+9,3)[0]-.4))[:,None]+[0,ytop+ho+.026,c[2]];V,F=gab([kk,pt,(pv,e[1])]);X['kupluk']=(V,kp(V),F)
    # kacamata (badan tanpa wajah; bingkai saja)
    bk=C.get('bv3') or BVHTree.FromPolygons(HV.tolist(),HF);ye=mid[1]+.006
    dp=lambda x,y:(lambda h:h[0][2] if h[0] is not None else mid[2]+.08)(BVHTree.FromPolygons(HV.tolist(),HF).ray_cast(mathutils.Vector((x,y,mid[2]+.4)),mathutils.Vector((0,0,-1))))
    xs=jr(ye,math.pi/2)
    def kaca(rx,ry,p,tb,lensa=False):
        L=[];LN=[];zz=dp(.034,ye)+.006
        for s in(1,-1):
            t=np.linspace(0,TAU2,33);q=np.c_[s*.034+rx*np.sign(np.cos(t))*np.abs(np.cos(t))**p,ye+ry*np.sign(np.sin(t))*np.abs(np.sin(t))**p,0*t];q[:,2]=zz-(np.abs(q[:,0])/.07)**2*.012;L.append(tabung(q,tb,8,False));L.append(tabung(lengkung([[s*(.034+rx),ye+.005,zz-(((.034+rx))/.07)**2*.012],[s*(xs+.004),ye+.006,zz-.035],[s*(xs+.005),ye+.004,mid[2]],[s*(xs+.001),ye-.014,mid[2]-.030]],14),tb*.9,6));
            if lensa:g=q[:-1].copy();LN.append((np.r_[g,[[s*.034,ye,zz-.002]]],[[i,(i+1)%32,32] for i in range(32)]))
        L.append(tabung(lengkung([[-.034+rx,ye+.004,zz-.001],[0,ye+.009,zz+.003],[.034-rx,ye+.004,zz-.001]],8),tb,6));return gab(L),(gab(LN) if lensa else None)
    for nm_,a in(('kaca_bulat',(.0255,.0255,1,.0021)),('kaca_kotak',(.0275,.019,.55,.0027))):
        (V,F),_=kaca(*a);X[nm_]=(V,kp(V),F)
    (V,F),(V2,F2)=kaca(.0290,.0225,.72,.0027,True);X['kaca_hitam']=(V,kp(V),F);X['lensa']=(V2,kp(V2),F2)
    hh=ho+.012;ar=np.linspace(-1.42,1.42,25);q=np.array([[ (xs+hh)*math.sin(a),mid[1]+.0+(ytop+hh-mid[1])*math.cos(a),mid[2]-.006] for a in ar]);L=[tabung(q,.0085,10)]
    for s in(1,-1):e=sph_(20,12);v=e[0].copy();v=np.sign(v)*np.abs(v)**.8;L.append((v*[.020,.036,.031]+[s*(xs+hh*.7+.004),mid[1]-.008,mid[2]-.006],e[1]))
    V,F=gab(L);X['headphone']=(V,kp(V),F)
    # ransel
    bvb=BVHTree.FromPolygons(C['Ubaju'].tolist(),C['fb']);nemp=lambda x,y,s:(lambda h:h[0][2] if h[0] is not None else ax[2]+s*.09)(bvb.ray_cast(mathutils.Vector((x,y,ax[2]+s*.5)),mathutils.Vector((0,0,-s))))
    bl=nemp(.05,n[1]-.18,-1);e=sph_(36,22);v=e[0];v=np.sign(v)*np.abs(v)**.42;tg=(v*[.118,.165,.055]+[0,n[1]-.225,bl-.050],e[1]);v=e[0];v=np.sign(v)*np.abs(v)**.45;sk_=(v*[.085,.070,.024]+[0,n[1]-.30,bl-.112],e[1]);L=[tg,sk_]
    for s in(1,-1):
        x=.088*s;at=(lambda h:h[0][1] if h[0] is not None else n[1]-.02)(bvb.ray_cast(mathutils.Vector((x,2.2,ax[2])),mathutils.Vector((0,-1,0))));P_=[[x*.85,n[1]-.10,bl-.012],[x*.95,at-.012,nemp(x*.95,at-.025,-1)-.004],[x,at+.009,ax[2]-.005],[x,at-.018,nemp(x,at-.03,1)+.006]]+[[x*(1+.10*k),at-.03-.055*k,nemp(x*(1+.1*k),at-.03-.055*k,1)+.008] for k in(1,2,3)]+[[x*1.42,at-.25,ax[2]+.045],[x*1.25,at-.28,bl-.02]];L.append(tabung(lengkung(P_,34),.0135,10,True,lambda k,a:1.0))
    V,F=gab(L[:2]);X['ransel']=(V,W1(len(V),dada=1),F);V,F=gab(L[2:]);X['tali']=(V,W1(len(V),dada=1),F)
    # tudung hoodie di tengkuk
    a=np.linspace(math.pi*.34,math.pi*1.66,31);q=np.array([[.071*math.sin(t),n[1]+.012-.020*(.5-.5*math.cos(t))*0+.012*math.cos(t)*-1-.012,n[2]-.002+.066*math.cos(t)-.020*max(0,-math.cos(t))] for t in a]);rr=.010+.022*np.sin(np.linspace(0,math.pi,31))**.8;V,F=tabung(q,rr,14,True,lambda k,b:1+.10*math.sin(b*2+1));X['tudung']=(V,W1(len(V),dada=.9,leher=.1),F)
    # bawahan panjang (rok, gamis, sarung)
    nt=72;T=np.arange(nt)*TAU2/nt;tp=np.interp(T,np.r_[np.arange(56)*TAU2/56,TAU2],np.r_[top,top[0]])
    def rok(y0,y1,rx,rz,lip,kemp,awal=0,nl=9,rows=26,susut=0):
        V=[];w=np.zeros(((rows+1)*nt,len(JN)))
        for k in range(rows+1):
            u=k/rows;y=y0+(y1-y0)*u;e=rx*rz/np.sqrt((rz*np.sin(T))**2+(rx*np.cos(T))**2);g=ss(0,kemp,np.array([u]))[0];r=(tp+awal)*(1-g)+e*g*(1+.16*u)+lip*u**.8*np.sin(T*nl+1+.6*math.sin(u*3))+lip*.4*u*np.sin(T*(nl*2+1)+2);V.append(np.c_[r*np.sin(T),np.full(nt,y),ax[2]+r*np.cos(T)]);l=np.clip(.5+.5*np.sin(T)*1.5,0,1);b=.55*ss(yh,yh-.25,np.array([y]))[0];s_=slice(k*nt,(k+1)*nt);atas=ss(yw-.09,yw+.0,np.array([y]))[0];w[s_,0]=(1-b)*(1-atas);w[s_,1]=(1-b)*atas;w[s_,JN.index('pahaL')]=b*l;w[s_,JN.index('pahaR')]=b*(1-l)
        V=np.concatenate(V);return V,w,[[k*nt+j,(k+1)*nt+j,(k+1)*nt+(j+1)%nt,k*nt+(j+1)%nt] for k in range(rows) for j in range(nt)]
    if jk=='P':
        X['gamis']=rok(yw+.012,.055,.195,.165,.012,.55,.003);X['rok']=rok(yh+.02,.055,.172,.140,.010,.35,.004,11)
        g=dict(C);U=C['Ubaju'].copy();Wb=W.copy();te=tepi(C['fb']);m=te[np.hypot(U[te,0],U[te,2]-n[2])<.11];m=m[U[m,1]>n[1]-.09]
        for i in m:U[i]=KR(math.atan2(U[i,0],U[i,2]-n[2]+.002));Wb[i]=0;Wb[i,2]=.8;Wb[i,3]=.2
        # kain dada rata (lekuk tubuh tidak terbentuk)
        mk_=(np.abs(U[:,0])<.150)*ss(n[1]-.03,n[1]-.07,U[:,1])*ss(yw-.002,yw+.02,U[:,1])*(U[:,2]>ax[2]);dp_=U[:,2]-ax[2];lb=np.sqrt(np.clip(1-(U[:,0]/.172)**2,0,1))*(.112+.010*ss(n[1]-.06,yw,U[:,1]));U[:,2]+=(np.maximum(lb,dp_*.6+lb*.4)-dp_)*mk_;U=smooth(U,C['fb'],14,.5,mk_)
        X['badanU']=pakai(U,Wb,C['fb']);cv=[]
        for a_ in range(40):
            t=a_*TAU2/40;p=KR(t)
            for b_ in range(8):q=b_*TAU2/8;cv.append(p+np.array([math.sin(t)*math.cos(q)*.0085+math.sin(t)*max(0,-math.sin(q))*.010,math.sin(q)*.017,math.cos(t)*math.cos(q)*.0085+math.cos(t)*max(0,-math.sin(q))*.010]))
        X['kerahP']=(np.array(cv),W1(320,dada=.8,leher=.2),[[a_*8+b_,((a_+1)%40)*8+b_,((a_+1)%40)*8+(b_+1)%8,a_*8+(b_+1)%8] for a_ in range(40) for b_ in range(8)])
        def hij(HEM,EL=lambda y,t:0,FX=lambda T,Y:0,AF=1,OP=lambda o,Y:o):
            h=dict(globals());h.update(C);h.update(HEM=HEM,EL=EL,FX=FX,AF=AF,OP=OP,P={'badan':C['P']['badan']});exec(HS,h);return h['P']['hijab']
        cs=lambda t:math.cos(t)
        X['h_panjang']=hij(lambda t:n[1]-.30-(.10*max(0,cs(t))+.04*max(0,-cs(t))),lambda y,t:(lambda u:(.150+.105*u)*(.125+.065*u)/math.sqrt(((.125+.065*u)*math.sin(t))**2+((.150+.105*u)*math.cos(t))**2))(float(ss(n[1]-.01,n[1]-.22,np.array([y]))[0])),AF=1.5)
        X['h_sport']=hij(lambda t:n[1]-.085-.150*max(0,cs(t))**.7-.03*abs(math.sin(t)),lambda y,t:(.165*.150/math.sqrt((.150*math.sin(t))**2+(.165*math.cos(t))**2))*float(ss(n[1]-.02,n[1]-.12,np.array([y]))[0])*max(0,cs(t))**.25,AF=.55)
        h0=hij(lambda t:n[1]-.055-(.17*max(0,cs(t))**1.1 if cs(t)>0 else .03*(-cs(t))**1.3),FX=lambda T,Y:ss(n[1]-.10,n[1]-.02,Y)*ss(mid[1]-.045,mid[1]-.10,Y)*(.013*np.abs(np.sin((Y-n[1])*46+np.sin(T)*1.1))+.004),AF=.8)
        rb=[];na=20
        for i in range(na):
            u=i/(na-1);y=n[1]-.02-.36*u;z=max(nemp(.055,min(y,n[1]-.05),1),ax[2]+.09)+.042-.004*math.sin(u*9)
            for j in range(9):v=j/8-.5;rb.append([.058+v*(.062+.030*u)+.006*math.sin(u*7),y-.010*math.cos(v*6)*u,z+.006*math.sin(v*14+u*3)-.035*max(0,abs(v)-.3)])
        rb=np.array(rb);rf=[[i*9+j,(i+1)*9+j,(i+1)*9+j+1,i*9+j+1] for i in range(na-1) for j in range(8)];V,F=gab([(h0[0],h0[2]),(rb,rf)]);X['h_pashmina']=(V,np.r_[h0[1],W1(len(rb),dada=1)],F)
        buka=lambda o,Y:np.where(Y<mid[1]-.0,np.maximum(o,1.28),o)
        hl=lambda k:(lambda T,Y:.0028*np.sin(T*k+Y*9)+.0016*np.sin(T*(k*2+3)-Y*14)+.004)
        X['r_panjang']=hij(lambda t:n[1]-.035-.045*max(0,-cs(t)),FX=hl(26),AF=.3,OP=buka)
        q=hij(lambda t:yk-.012,FX=hl(24),AF=0,OP=lambda o,Y:np.where(Y<mid[1],np.maximum(o,1.35),o));zb=mid[2]-jr(mid[1]+.02,math.pi)-.010;ek=lengkung([[0,mid[1]+.035,zb+.012],[0,mid[1]+.040,zb-.030],[0,mid[1]-.020,zb-.062],[0,mid[1]-.110,zb-.055],[.008,mid[1]-.190,zb-.040]],30);u=np.linspace(0,1,30);rr=.010+.030*np.sin(np.clip(u*1.15,0,1)*math.pi)**.7*(1-.35*u);e2=tabung(ek,rr,20,True,lambda k,a:1+.07*math.sin(a*7+k*.35));V,F=gab([(q[0],q[2]),e2]);w=np.r_[q[1],W1(len(e2[0]),kepala=1)];X['r_kuncir']=(V,w,F)
    else:X['sarung']=rok(yh+.05,.055,.160,.130,.004,.4,.004,3)
    EXTRA[jk]=X
    # panggang AO: tiap barang sendiri-sendiri di atas badan
    for k,(v,w,f) in X.items():
        S,_=reset();mt=vmat();al=[q for q in('kepala','badan','bawah','celana') if not(k in('gamis','sarung','rok') and q in('celana',)) and not(k=='badanU' and q=='badan') and not(k=='gamis' and q=='bawah')]
        for q in al:pv,_w,pf=C['P'][q];mesh('d_'+q,np.c_[pv[:,0],-pv[:,2],pv[:,1]],pf,np.ones((len(pv),3)),mt)
        o=mesh(k,np.c_[v[:,0],-v[:,2],v[:,1]],f,np.ones((len(v),3)),mt);bpy.context.view_layer.objects.active=o;o.select_set(True)
        if k not in('lensa','gamis','rok','sarung','badanU') and k[:2] not in('h_','r_'):bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT')
        S.cycles.samples=32
        if S.world.light_settings:S.world.light_settings.distance=.25
        simpan(jk+'_'+k,o,None,True);OUT[jk+'_'+k+'_v']=v;id_=np.argsort(-w,axis=1)[:,:4];ww=np.take_along_axis(w,id_,1);ww/=ww.sum(1)[:,None]+1e-9;OUT[jk+'_'+k+'_j']=id_;OUT[jk+'_'+k+'_w']=ww
for jk in'LP':isi(jk)
np.savez('/tmp/bl/o/lemari.npz',**{k:v for k,v in OUT.items() if k[2:-2] in EXTRA[k[0]] or k.endswith('_J')});print({jk:{k:len(v[0]) for k,v in EXTRA[jk].items()} for jk in 'LP'})
