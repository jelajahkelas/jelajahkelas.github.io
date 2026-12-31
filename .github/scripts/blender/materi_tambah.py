for n in('buahbagi','kerjasama','prasasti','eCek','piknik','lampuislam','tangandoa','datagrafik_'):I.pop(n,None)
@ik
def angklung():
    for z,w in((.95,2.2),(-.9,2.2)):tab((0,0,z),.06,w,KD,(0,P2,0),.02)
    for x in(-1.0,1.0):tab((x,0,0),.06,2.05,KD,bev=.02)
    for i,(x,q) in enumerate(((-.62,1.55),(-.12,1.25),(.36,1.0),(.74,.78))):
        tab((x,-.05,.8-q/2),.15,q,('#EBC66A','#DDB251')[i%2],bev=.04,ro=.5);[torus((x,-.05,.8-q*f),.155,.02,KD) for f in(.12,.6)];garis((x,-.05,.8),(x,0,.95),.03,KD);tab((x,-.05,-.86),.17,.1,KY,bev=.02)
@ik
def helm():
    n=40;v=[];f=[];m_=14
    for j in range(m_+1):
        t=j/m_*P2
        for i in range(n):a=TAU*i/n;v.append((C(a)*C(t)*.95,Sn(a)*C(t)*1.08,Sn(t)*.85-.15))
    for j in range(m_):
        for i in range(n):f.append((j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i))
    m=bpy.data.meshes.new('h');m.from_pydata(v,[],f);o=bpy.data.objects.new('h',m);S.collection.objects.link(o);fin(o,mat(Y,.2));o=tab((0,-.08,-.18),1.2,.1,Y,bev=.045,ro=.2);o.scale=(.95,1.08,1)
    for x,w in((0,.2),(-.42,.1),(.42,.1)):kurva([(x*(1-.0),C(t)*1.1*(1-(x/.95)**2)**.5,Sn(t)*.88*(1-(x/.95)**2)**.5-.14) for t in[math.pi*i/20 for i in range(3,18)]],w*.5,'#FFDB6E' if x==0 else YD)
@ik
def otak():
    RR=random.Random(5);bola((0,0,.12),(.92,.72,.66),PK,.45)
    P_=[]
    for k in range(70):
        z=1-2*(k+.5)/70;r_=(1-z*z)**.5;a=k*2.4;x,y,zz=C(a)*r_*.9,Sn(a)*r_*.7,z*.64+.12
        if zz>-.3:P_.append((x,y,zz))
    for i,p in enumerate(P_):
        d=(Vector(p)-Vector((0,0,.12))).normalized();s_=d.cross(Vector((RR.uniform(-1,1),RR.uniform(-1,1),RR.uniform(-1,1)))).normalized()*.17
        q=Vector(p)+d*.02;kurva([tuple(q-s_),tuple(q-s_*.3+d.cross(s_)*.35),tuple(q+s_*.3-d.cross(s_)*.35),tuple(q+s_)],.075,('#FF8DBD','#FF7DB3')[i%2],.4)
    kubus((0,-.35,.45),(.05,.9,.75),'#E8508E',.02);bola((.35,.35,-.5),(.42,.3,.24),'#E8508E',.5);tab((.1,.2,-.75),.13,.5,'#FFB8D0',(0,-.2,0),.04)
@ik
def simetri():
    A=[(0,1.05),(.28,.35),(1.0,.3),(.45,-.15),(.65,-.9),(0,-.45)]
    poly(A,.3,Bi,(.05,0,0),.05);poly([(-x,z) for x,z in A],.3,AI,(-.05,0,0),.05);[kubus((0,-.2,1.15-k*.33),(.05,.05,.2),R,.01) for k in range(8)]
@ik
def molekulair():
    bola((0,0,.15),.6,R,.15);[(bola((sd*.72,-.05,-.42),.38,W,.2)) for sd in(-1,1)];T('H',-.2,-1.05,.42,D,-.1,.03);T('2',.04,-1.15,.26,D,-.1,.03);T('O',.27,-1.05,.42,D,-.1,.03)
@ik
def ring():
    kubus((0,.2,.35),(2.0,.12,1.35),W,.05);[kubus((0,.12,z),(.7,.03,.05),R,.01) for z in(-.12,.4)];[kubus((x,.12,.14),(.05,.03,.55),R,.01) for x in(-.33,.33)];torus((0,-.3,-.15),.42,.05,R);[kurva([(C(a)*.42,-.3+Sn(a)*.42,-.15),(C(a+.25)*.33,-.3+Sn(a+.25)*.33,-.5),(C(a)*.27,-.3+Sn(a)*.27,-.85)],.02,'#C9D0DF') for a in[k*TAU/10 for k in range(10)]];bola((.65,-.6,-.62),.36,'#F2782B',.6);[torus((.65,-.6,-.62),.36,.012,D,q) for q in((P2,0,.4),(.3,0,0))]
@ik
def voli():
    def f():
        o=bola((0,0,0),1,W,.35);o.data.materials.append(mat(Bi,.35));o.data.materials.append(mat(Y,.35))
        for q in o.data.polygons:
            z=q.center.z;q.material_index=1 if .16<z<.46 else 2 if -.46<z<-.16 else 0
        for z in(.156,.454,-.156,-.454,.707,-.707):torus((0,0,z),(1-z*z)**.5,.013,'#8A93A8')
        for sd in(-1,1):kurva([(C(t)*.72*1.0,sd*.0-Sn(t)*0,0) for t in(0,1)],.001,W)
    grup(f,(0,0,0),(.55,.65,.0))
def cair(o,h,e=.35):return nyala(o,h,e)
@ik
def reaksi():
    kc=mat('#CFEFFF',.04,tr=.9,coat=1);cair(tab((0,0,-.42),.735,.78,OR,bev=.09,r2=.42,ro=.1),'#FF7A2A',.45);[o.data.materials.__setitem__(0,kc) for o in(tab((0,0,-.3),.72,1.1,W,bev=.08,r2=.24),tab((0,0,.45),.22,.5,W,bev=.02))];torus((0,0,.7),.24,.05,'#E8F6FF');[bola((x,-.1,z),q,h,.2) for x,z,q,h in((-.1,.85,.14,Y),(.18,1.05,.18,PK),(-.2,1.2,.12,R))];[bola((x,y,z),q,'#FFD9A8',.1) for x,y,z,q in((-.2,-.55,-.4,.08),(.15,-.6,-.55,.1),(.05,-.48,-.2,.06))]
@ik
def lajureaksi():grup(I['reaksi'],(-.35,0,-.05),(0,0,0),.85);grup(LAMA['stopwatch'],(.7,-.45,-.5),(0,0,0),.5)
@ik
def rasio():
    for x,n in((-.6,2),(.6,4)):
        kaca(tab((x,0,0),.42,1.9,W,bev=.04));cair(tab((x,0,-.95+n*.2),.425,n*.4,(PK,AI)[n>2],bev=.03,ro=.1),(PK,AI)[n>2],.3);[kubus((x,-.43,-.9+k*.4),(.2,.03,.03),D,.003) for k in range(1,5)]
    [bola((0,-.2,z),.08,D) for z in(-.18,.18)]
@ik
def minuman():
    kaca(tab((0,0,-.15),.42,1.5,W,bev=.03,r2=.58));cair(tab((0,0,-.27),.425,1.22,OR,bev=.03,r2=.555,ro=.1),'#FF9A2A',.35);grup(lambda:tab((0,0,0),.05,1.5,R),(.2,0,.5),(0,.35,0));cak((-.5,-.1,.62),.32,.1,'#FFB23D',.02);cak((-.5,-.16,.62),.25,.05,'#FFD98A',.01)
@ik
def toples():
    kaca(tab((0,0,-.2),.68,1.5,W,bev=.14));cair(tab((0,0,-.45),.685,.95,'#F3DE9A',bev=.13,ro=.3),'#F3DE9A',.3);tab((0,0,.62),.6,.26,Bi,bev=.05);[bola((x,-.6,z),q,W,.1) for x,z,q in((-.3,-.05,.07),(.35,-.1,.06),(-.42,-.6,.06),(.42,-.5,.08),(.1,.1,.05))];kubus((0,-.68,-.4),(.65,.06,.4),W,.03);T('MO',0,-.4,.26,GD,-.72,.01)
@ik
def kacangkoin():
    kaca(tab((0,0,-.2),.7,1.4,W,bev=.18));RR=random.Random(4)
    for k in range(60):a=RR.uniform(0,TAU);o=tab((C(a)*.5,Sn(a)*.5,-.74+k*.0125),.19,.06,RR.choice([Y,'#F5B51F']),(P2+RR.uniform(-.3,.3),0,a+P2+RR.uniform(-.3,.3)),.012,ro=.2)
    tab((0,0,.58),.62,.22,R,bev=.05);kubus((0,0,.7),(.4,.09,.03),D,.01);cak((0,0,1.0),.26,.08,Y,.03,.2)
@ik
def koloid():
    kaca(tab((0,0,-.1),.75,1.7,W,bev=.05));cair(tab((0,0,-.32),.755,1.25,AI,bev=.05,ro=.1),AI,.25);RR=random.Random(4)
    for _ in range(22):a=RR.uniform(3.4,6.0);bola((C(a)*.75,Sn(a)*.75,RR.uniform(-.85,.2)),RR.uniform(.05,.1),RR.choice([W,Y,PK]))
    grup(lambda:tab((0,0,0),.05,1.7,AB),(.3,-.0,.55),(0,.3,0))
@ik
def gerhana():
    cair(bola((.14,.4,.05),.8,Y),'#FFB81F',.45);bola((-.16,-.2,.0),.72,'#2B3355',.6);[bintang((x,0,z),q,'#FFE27A',tb=.04) for x,z,q in((-1.05,.75,.15),(1.1,.85,.12),(1.05,-.8,.16))]
@ik
def sabuk():
    o=torus((0,.35,.3),.95,.15,R,(0,0,0),.8);o.scale=(1,.55,1);kubus((0,-.22,.27),(.44,.34,.4),RD,.1,r=.8)
    for sd in(-1,1):grup(lambda:(kubus((0,0,-.5),(.26,.1,1.0),R,.02,r=.8),kubus((0,0,-.93),(.27,.11,.12),Y,.01,r=.8)),(sd*.1,-.25+sd*.04,.2),(0,-sd*.4,0))
@ik
def origami():
    poly([(-1.05,.0),(1.05,.0),(.6,-.62),(-.6,-.62)],.5,AI,(0,0,-.05),.01,.8);poly([(-.55,.02),(0,.02),(0,.85)],.08,W,(0,0,-.05),.005,.8);poly([(0,.02),(.55,.02),(0,.85)],.08,'#C9DAF2',(0,-.01,-.05),.005,.8);garis((-.55,-.27,-.62),(0,-.27,-.06),.012,Bi);garis((.55,-.27,-.62),(0,-.27,-.06),.012,Bi);[bola((-1.0+k*.5,-.2,-.85),(.34,.3,.12),(Bi,AI)[k%2],.1) for k in range(5)]
@ik
def sajadah():
    def f():
        kubus((0,0,0),(1.3,.06,2.1),GD,.02,r=.95);kubus((0,-.03,0),(1.12,.03,1.92),R,.005,r=.95);poly([(-.42,-.8),(.42,-.8),(.42,.3),(0,.78),(-.42,.3)],.04,CR,(0,-.05,0),.004,.95);poly([(-.28,-.66),(.28,-.66),(.28,.22),(0,.55),(-.28,.22)],.04,G_,(0,-.07,0),.004,.95);[kubus((-.6+k*.12,0,sd*1.1),(.03,.03,.16),CR,.005) for k in range(11) for sd in(-1,1)]
    grup(f,(0,0,0),(-.5,0,.35))
@ik
def lengkungan():
    kubus((0,.1,-1.05),(2.5,.8,.12),'#C9D0DF',.03)
    for x in(-1,0,1):tab((x,0,-.5),.09,1.05,'#D9A05E',bev=.01);kubus((x,0,.06),(.3,.44,.14),CR,.02)
    for x in(-.5,.5):
        for k in range(11):a=math.pi*(k+.5)/11;kubus((x+C(a)*.47,0,.16+Sn(a)*.5),(.24,.38,.145),(R,CR)[k%2],.01,(0,-a,0))
    kubus((0,.05,.8),(2.45,.42,.2),CR,.03);[poly([(-.12,0),(.12,0),(0,.2)],.3,CR,(-1.05+k*.35,.05,.9),.01) for k in range(7)]
@ik
def tulispasir():
    kubus((0,0,0),(1.9,.12,1.5),GD,.05);kubus((0,0,0),(2.05,.1,1.65),KY,.05);T('ا ب',0,0,.1,W,-.1,.01) if 0 else baris(0,.4,1.3,4,W,-.09,.24,.07);kubus((.6,-.2,-.83),(.5,.14,.12),W,.03)
@ik
def pasardunia():grup(I['dunia'],(-.1,.1,.1),(0,0,0),.85);[tab((.7,-.6,-.85+k*.13),.3,.12,(Y,'#F5B51F')[k%2],bev=.03,ro=.2) for k in range(4)]
@ik
def bukuhati():LAMA['baca']();hati((0,-.35,.75),.38,R,.45)
@ik
def keluarga():
    grup(LAMA['nav-home'],(0,.2,.1),(0,0,0),.95);hati((.75,-.75,-.55),.36,R,.45);hati((.28,-.85,-.78),.2,PK,.45)
@ik
def salam():LAMA['hello']();T('Hai!',0,.12,.7,BD,-.28,.04)
@ik
def bukusejarah():grup(I['bukutumpuk'],(-.2,.1,-.15),(0,0,0),.85);grup(I['jampasir'],(.72,-.45,-.25),(0,0,0),.55)
@ik
def jalan():I['penunjukarah']()
I.pop('jalan')
@ik
def permatas():
    permata((0,0,.0),1.0,AI);[bintang((x,-.2,z),q,'#FFE27A',tb=.04) for x,z,q in((-1.0,.6,.18),(1.0,.75,.14),(.95,-.45,.18))]
@ik
def hp_():hp('#4DB2FF');[(kubus((-.28+c*.28,-.1,.6-r*.32),(.21,.04,.21),(R,Y,G_,U,OR,PK,AI,W,TL)[r*3+c],.05)) for r in range(3) for c in range(3)];kubus((0,-.1,-.62),(.76,.04,.26),W,.06)
@ik
def pensilgambar():
    kubus((-.1,.05,-.05),(1.75,.1,2.0),W,.02);[torus((-.75+k*.25,.02,.95),.08,.022,AB,(0,P2,0)) for k in range(6)];kurva([(-.7,-.02,-.5),(-.35,-.02,.1),(-.05,-.02,-.25),(.25,-.02,.25),(.55,-.02,-.5)],.03,D);torus((.35,-.01,.5),.15,.025,D,(P2,0,0));baris(-.1,-.7,1.3,1,'#C9D0DF',-.01);grup(lambda:pensil((0,0,0),(0,0,0),.95),(.7,-.4,.0),(.25,.45,0))
@ik
def buahsoal():
    grup(LAMA['apel'],(-.95,0,.35),(0,0,0),.42);grup(LAMA['apel'],(.45,0,.35),(0,0,0),.42);T('+',-.25,.35,.75,G_,-.1,.06);T('=',-.75,-.62,.75,D,-.1,.05);kubus((.3,0,-.6),(.85,.6,.85),Y,.14);T('?',.3,-.58,.7,W,-.31,.04)
@ik
def kacangkoin():
    kaca(tab((0,0,-.2),.7,1.4,W,bev=.18));RR=random.Random(4)
    for k in range(60):a=RR.uniform(0,TAU);nyala(tab((C(a)*.55,Sn(a)*.55,-.74+k*.0125),.19,.06,Y,(P2+RR.uniform(-.3,.3),0,a+P2+RR.uniform(-.3,.3)),.012,ro=.2),('#FFC93C','#F0A81A')[k%2],.55)
    tab((0,0,.58),.62,.22,R,bev=.05);kubus((0,0,.7),(.4,.09,.03),D,.01);cak((0,0,1.0),.26,.08,Y,.03,.2)
