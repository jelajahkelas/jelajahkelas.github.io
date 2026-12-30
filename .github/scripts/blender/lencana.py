import sys
ISI=sys.argv[1:];_src=open('/tmp/bl/ikon.py').read();sys.argv=['x'];exec(_src[:_src.index("S.render.engine='CYCLES'")])
B={}
def lc(f):B[f.__name__]=f;return f
def mot(n,p,s,r=(.12,0,-.22)):return grup(I[n] if isinstance(n,str) else n,p,r,s)
def lap(k,w,h=(('#FF7A1A',0),('#FFA928',-.1),('#FFE066',-.2))):pass
def api_(s=1,p=(0,0,0),w=('#FF6A1F','#FFA01F','#FFE066')):
    def bz(P,n=14):
        o=[]
        for a,b,c,d in P:
            for i in range(n):
                t=i/n;u=1-t;o.append(tuple(u**3*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t**3*d[k] for k in(0,1)))
        return o
    L=bz([((0,-1),(.55,-1),(.86,-.62),(.86,-.18)),((.86,-.18),(.86,.42),(.32,.62),(.10,1.12)),((.10,1.12),(.02,.74),(-.18,.56),(-.30,.30)),((-.30,.30),(-.38,.46),(-.44,.54),(-.56,.62)),((-.56,.62),(-.58,.30),(-.86,.10),(-.86,-.22)),((-.86,-.22),(-.86,-.64),(-.55,-1),(0,-1))])
    def f():
        for k,(h,y,q,dz) in enumerate(((w[0],0,1,0),(w[1],-.16,.68,-.27),(w[2],-.28,.40,-.52))):poly([(x*q,z*q+dz) for x,z in L],.42-.04*k,h,(0,y,0),.09*q+.02,.22,em=.25 if k else .12)
    grup(f,p,(0,0,0),s)
def hati(h,s=1,p=(0,0,0),d=.42,r=.18):
    P=[]
    for i in range(48):t=i/48*TAU;P.append((16*Sn(t)**3/17*s,(13*C(t)-5*C(2*t)-2*C(3*t)-C(4*t)+2)/17*s))
    return poly(P,d*s,h,p,.12*s,r)
def heksa(R_,d,h,y=0,bev=.05,r=.35,z=0,**k):return poly([(C(P2+i*math.pi/3)*R_,z+Sn(P2+i*math.pi/3)*R_) for i in range(6)],d,h,(0,y,0),bev,r,**k)
def pita(h,hd,w=1.85,z=-1.125,t=.38):
    for sd in(-1,1):poly([(0,-t/2),(.5,-t/2),(.32,0),(.5,t/2),(0,t/2)] if sd>0 else [(0,-t/2),(0,t/2),(-.5,t/2),(-.32,0),(-.5,-t/2)],.08,hd,(sd*(w/2-.12),-.2,z+.1),.02)
    kubus((0,-.46,z),(w,.1,t),h,.035,r=.3)
def bing(k):
    if k==1:
        heksa(1.2,.34,'#8A5630',bev=.09,r=.6);heksa(1.0,.34,'#C48E58',-.05,.03,.7)
        for z in(-.42,0,.42):kubus((0,-.225,z),(1.5 if z else 1.66,.01,.02),'#9A6638',.003)
    elif k==2:
        heksa(1.2,.34,'#C7D2E8',bev=.09,r=.2,met=.25);heksa(.98,.34,'#A9D8FF',-.05,.03,.3)
        for i in range(6):a=P2+i*math.pi/3;permata((C(a)*1.1,-.24,Sn(a)*1.1),.13,Bi)
        pita('#EEF3FB','#AEBBD3')
    else:
        for sd in(-1,1):
            for j,(z,q) in enumerate(((.38,.42),(.05,.38),(-.26,.32))):bola((sd*(1.12+.04*j),.1,z),(q,.1,.17),Y,.2,rot=(0,-sd*.28,0))
        heksa(1.2,.34,Y,bev=.09,r=.18,met=.2);heksa(.98,.34,'#6A3FD6',-.05,.03,.35)
        grup(lambda:I['mahkota'](),(0,-.12,1.18),(.1,0,0),.34)
        pita('#FFE08A',YD)
CP={'xp':('petir',.6),'perfect':('nav-quest',.62),'game':('nav-game',.66),'test':('trofi',.56),'team':('teman',.60),'chest':('chest-closed',.56),'star':('n-star',.68)}
def capai(n,k):
    bing(k);z=.02 if k<3 else -.02;zz=z+(.08 if k>1 else 0)
    if n=='api':
        if k==3:api_(.42,(-.42,-.42,zz-.18));api_(.42,(.42,-.42,zz-.18))
        api_(.62,(0,-.55,zz))
    elif n=='star' and k==3:mot('n-star',(0,-.55,zz+.1),.52);mot('n-star',(-.5,-.55,zz-.36),.26);mot('n-star',(.5,-.55,zz-.36),.26)
    elif n=='xp' and k==3:mot('petir',(0,-.55,zz),.56);mot('petir',(-.52,-.5,zz-.1),.3);mot('petir',(.52,-.5,zz-.1),.3)
    else:
        m,s=CP[n];m='chest-full' if n=='chest' and k==3 else m;mot(m,(0,-.62,zz+(.06 if n=='chest' else 0)),s,(.2,0,-.25) if n!='team' else (.05,0,0))
def koin(h,pit=True,Rk=Y):
    cak((0,0,.12),1.2,.3,Rk,.08,.18);o=cak((0,-.07,.12),1.03,.26,h,.02,.4)
    if pit:pita('#FFD95E',YD)
def kembang(p,r_,h,n=12):
    for i in range(n):
        a=i*TAU/n;kurva([(p[0]+C(a)*r_*.3,p[1],p[2]+Sn(a)*r_*.3),(p[0]+C(a)*r_*.6,p[1],p[2]+Sn(a)*r_*.6),(p[0]+C(a)*r_*.86,p[1],p[2]+Sn(a)*r_*.86)],.022,h).data.materials[0]=mat(h,.3,em=.7);bola((p[0]+C(a)*r_,p[1],p[2]+Sn(a)*r_),.045,h,.3,em=.7)
    bola(p,.07,'#FFFFFF',.3,em=1)
def lampion(p,s):
    def f():
        bola((0,0,0),(.5,.5,.42),'#F2394B',.35,em=.25);[torus((0,0,z),(1-(z/.42)**2)**.5*.5,.018,Y) for z in(-.2,0,.2)]
        for z in(-.42,.42):tab((0,0,z),.22,.1,Y,bev=.02)
        tab((0,0,.62),.015,.34,Y,bev=0);tab((0,0,-.68),.06,.4,'#FF8A3D',bev=.02,r2=.03)
    grup(f,p,(0,0,0),s)
def padi(p,rot,s,n=6):
    def f():
        kurva([(0,0,-.9),(.03,0,-.2),(0,0,.7)],.03,'#D9A52E')
        for k in range(n):
            z=-.25+k*.17
            for sd in(-1,1):bola((sd*.13,-.02,z),(.085,.07,.14),Y,.4,rot=(0,sd*.5,0))
        bola((0,0,.82),(.08,.07,.14),Y,.4)
    grup(f,p,(0,rot,0),s)
def daun(p,rot,s,h=G_,n=5):
    def f():
        for k in range(n):
            a=-1.15+k*.42
            bola((C(a)*.9,0,Sn(a)*.9),(.1,.06,.22),h,.4,rot=(0,-a-.35,0))
        kurva([(C(-1.3+k*.2)*.8,0,Sn(-1.3+k*.2)*.8) for k in range(12)],.025,GD)
    grup(f,p,rot,s)
def toga(p,s):
    def f():tab((0,0,-.18),.42,.3,'#23304F',bev=.03);kubus((0,0,.02),(1.35,1.35,.08),'#2E3D63',.02,(0,0,math.pi/4));bola((0,0,.08),.06,Y);kurva([(0,0,.08),(.45,-.35,.08),(.62,-.5,-.05),(.64,-.52,-.4)],.022,Y);tab((.64,-.52,-.48),.06,.18,Y,bev=.01,r2=.03)
    grup(f,p,(.35,0,.25),s)
F=-.5
def m1():
    koin('#1B2A6B');kembang((-.42,F,.55),.36,'#FF7AB6');kembang((.42,F,.62),.32,'#FFD84D');kembang((0,F-.05,.05),.34,'#5AD1FF')
    for i,(x,h) in enumerate(((-.78,.3),(-.55,.5),(-.3,.36),(-.05,.58),(.2,.4),(.45,.62),(.7,.34))):kubus((x,-.3,-.92+h/2),(.23,.2,h),('#33418F','#2A377D')[i%2],.01);[kubus((x+dx,-.405,-.92+h-.1-.12*k),(.05,.01,.06),'#FFE27A',.002) for dx in(-.05,.05) for k in range(2)]
def m2():koin('#C22638');lampion((-.4,F,.42),.8);lampion((.42,F,.2),.68);[kurva([(-1+k*.0,F,1.0),(0,F,.86),(.95,F,.98)],.02,Y) for k in(0,)];bintang((.42,F,.85),.12,Y);bintang((-.72,F,-.35),.11,Y)
def m3():
    koin('#1C7FD6');mot('globe',(.36,F-.05,.02),.52)
    def t():bola((0,0,-.2),(.5,.4,.5),'#5CC8FF',.06);tab((0,0,.42),.43,.9,'#5CC8FF',bev=0,r2=.01,ro=.06);bola((-.18,-.33,-.12),(.08,.04,.16),W,.1)
    grup(t,(-.42,F,.3),(0,0,0),.72)
def m4():koin('#8B5CF6');mot('baca',(0,F-.1,-.2),.55,(.1,0,0));mot('lampu',(0,F,.55),.42,(0,0,0))
def m5():
    koin('#14A08D')
    for z,h,dx in((-.52,R,0),(-.3,Bi,.05),(-.08,Y,-.04)):kubus((dx,F,z),(1.15,.5,.2),h,.03,(0,0,.12));kubus((dx+.03,F-.02,z),(1.12,.5,.13),'#FFF7E6',.01,(0,0,.12))
    toga((-.02,F-.05,.36),.72);pensil((.78,F-.1,-.12),(0,.18,0),.55)
def m6():
    koin('#2F9B4C');bintang((0,F-.05,.18),.52,Y,tb=.12);padi((-.68,F,.05),-.25,.72)
    kurva([(.55,F,-.72),(.72,F,-.2),(.62,F,.5)],.03,KD)
    for x,z in((.5,.55),(.78,.2),(.55,-.18)):[bola((x+dx,F-.05,z+dz),.115,W,.9) for dx,dz in((0,.09),(-.1,-.02),(.1,-.02),(0,-.07))];bola((x,F+.05,z-.13),(.13,.08,.07),GD)
def m7():koin('#FFB52E');mot('balon',(.05,F,.46),.6,(0,0,0));mot('abc',(-.32,F-.2,-.3),.38);mot('bola',(.5,F-.2,-.36),.26)
def m8():
    koin('#4DB2FF');mot('bendera',(-.12,F,.2),.68,(0,0,0));kurva([(.55,F-.1,1.0),(.55,F-.1,.7),(.55,F-.1,.4)],.02,RD)
    for a in range(9):b=a*TAU/9;torus((.55+C(b)*.2,F-.15,.05+Sn(b)*.2),.12,.04,'#FFF1D0',(P2,0,0),.8)
    torus((.55,F-.15,.05),.12,.045,'#FFF1D0',(P2,0,0),.8)
def m9():
    koin('#2F6FE0')
    def o():tab((0,0,-.4),.09,.9,YD,bev=.02,r2=.2);tab((0,0,.1),.26,.16,Y,bev=.04)
    grup(o,(-.4,F,-.1),(0,-.0,0),.85);api_(.36,(-.4,F,.42));mot('bola',(.42,F-.15,-.12),.44)
def m10():
    koin('#6B3A1B');q=.52
    for i in range(-3,4):
        for j in range(-3,4):
            cx,cz=i*q,.12+j*q
            for a in range(4):
                b=math.pi/4+a*P2;x,z=cx+C(b)*q*.36,cz+Sn(b)*q*.36
                if math.hypot(x,z-.12)<.84:bola((x,-.2,z),(.075,.05,.15),'#F0C068',.35,rot=(0,P2-b,0))
            if math.hypot(cx,cz-.12)<.9:bola((cx,-.2,cz),.045,'#FFE6A8',.3)
            if math.hypot(cx+q/2,cz-.12)<.9:bola((cx+q/2,-.2,cz),(.05,.04,.05),'#C98A3C',.4)
def m11():
    koin('#22356F')
    grup(lambda:(tab((0,0,-.1),.09,1.7,'#7DBB4A',bev=.02),tab((0,0,.9),.09,.32,'#CFE59A',bev=0,r2=.01),[torus((0,0,z),.093,.018,'#4F8A2C') for z in(-.6,-.1,.4)]),(-.45,F+.05,.12),(0,-.38,0),.86)
    mot('bendera',(.32,F,.28),.56,(0,.18,0));grup(lambda:tameng('#3D8BFF',Y,Y),(-.02,F-.2,-.12),(0,0,0),.5)
def m12():
    koin('#FF8FB8');poly([(-.5,.1),(.5,.1),(.12,-.95),(-.12,-.95)],.3,'#FFE3EC',(0,F,.12),.03,.7);kubus((0,F-.17,-.5),(.34,.08,.12),R,.03)
    def bg(p,s,h):
        for r_,n,k in((.27,7,0),(.15,5,.4)):
            for i in range(n):a=i*TAU/n+k;bola((p[0]+C(a)*r_*s,p[1]-(.12 if r_<.2 else 0),p[2]+Sn(a)*r_*s),(.17*s,.12*s,.17*s),h,.5)
        bola((p[0],p[1]-.2,p[2]),.12*s,gelap_(h),.5)
    for p,s,h in(((-.42,F-.05,.36),1,'#F2557F'),((.42,F-.05,.36),1,'#FF7A9E'),((0,F-.1,.66),1,'#FFFFFF'),((0,F-.2,.2),1.05,'#E8335F')):bg(p,s,h)
    for x,z in((-.72,.05),(.72,.05),(-.35,.85),(.38,.85)):bola((x,F+.1,z),(.2,.05,.1),G_,.5,rot=(0,x,0))
    hati('#FF3D6E',.3,(.55,F-.25,-.42))
def gelap_(h):return {'#F2557F':'#C93261','#FF7A9E':'#D94C76','#FFFFFF':'#FFD23F','#E8335F':'#B01E46'}[h]
def pendukung():
    koin('#6A3FD6',False);hati('#FF6FA8',.72,(0,-.42,.05),.5);T('J',0,-.02,1.0,W,-.68,.06);toga((.1,-.72,.55),.5)
    for x,z,q in((-.72,.65,.1),(.75,.55,.12),(-.7,-.42,.08),(.68,-.5,.09)):bintang((x,-.3,z),q,'#FFE27A')
def medal(n):
    h,hd,p=((Y,YD,R),('#D5DDEC','#9FACC4',Bi),('#E09A5C','#B06A32',G_))[n-1]
    for sd in(-1,1):poly([(-.24,0),(.24,0),(.24,-1.0),(0,-.78),(-.24,-1.0)],.08,p,(sd*.26,.08,-.3),.015,rot=(0,-sd*.25,0))
    cak((0,0,.3),.82,.24,hd,.06,.2);cak((0,-.09,.3),.66,.16,h,.03,.2);T(str(n),0,.3,.95,W,-.2,.05)
def alas(h='#C7D2E8',hd='#8E9BB8',z=-1):
    kubus((0,0,z),(1.15,.85,.24),hd,.05);kubus((0,0,z+.2),(.85,.62,.22),h,.05)
def krist(p,r,t,h,rot=(0,0,0),em=0):
    def f():
        a=tab((0,0,t*.35),r,t*.7,h,bev=0,v=6,r2=r*1.12,ro=.08);b=tab((0,0,t*.85),r*1.12,t*.3,h,bev=0,v=6,r2=.01,ro=.08)
        for o in(a,b):
            for q in o.data.polygons:q.use_smooth=False
            if em:o.data.materials[0]=mat(h,.08,em=em)
    grup(f,p,rot)
def tier(n):
    if n==0:trofi('#D9823F','#7A3F1C')
    if n==1:trofi('#D5DDEC','#5B6784')
    if n==2:trofi();daun((-.1,.1,.15),(0,0,math.pi),1.15);daun((.1,.1,.15),(0,0,0),1.15)
    if n==3:alas();tab((0,0,-.55),.1,.5,'#C7D2E8',bev=.02);bintang((0,0,.42),1.0,Bi,tb=.2,q=.55);bintang((0,-.24,.42),.55,'#8FC2FF',tb=.05,q=.55)
    if n==4:tab((0,0,-1.0),.5,.18,YD,bev=.05,r2=.42);tab((0,.06,-.6),.11,.8,Y,bev=.02);hati(Y,.98,(0,.06,.3),.34);hati('#F2394B',.78,(0,-.12,.32),.4,.08);bola((-.3,-.36,.62),(.13,.05,.09),'#FFB3BF',.1,rot=(0,.6,0))
    if n==5:
        grup(lambda:tameng('#1FBF6A',Y,W),(0,0,.25),(0,0,0),.9);daun((-.15,.12,.1),(0,0,math.pi),1.12);daun((.15,.12,.1),(0,0,0),1.12);tab((0,0,-1.0),.5,.18,YD,bev=.05,r2=.42);tab((0,.06,-.7),.13,.6,Y,bev=.02)
    if n==6:
        tab((0,0,-1),.85,.24,'#4A4266',bev=.05,r2=.72)
        for x,y,r_,t,a in((0,0,.3,1.9,0),(-.42,-.05,.2,1.25,-.35),(.42,-.05,.2,1.35,.35),(-.22,-.35,.15,.85,-.2),(.24,-.38,.16,.8,.22),(-.68,0,.13,.8,-.7),(.68,0,.13,.8,.7)):krist((x*.8,y,-.9),r_,t,('#A25CF5','#8B45E6','#B97BFF')[int(abs(x)*10)%3],(0,a,0))
    if n==7:
        tab((0,0,-1),.62,.2,'#D9689F',bev=.05,r2=.5);tab((0,0,-.8),.2,.3,'#F59BCF',bev=.03)
        for k in range(9):a=math.radians(18+k*18);o=bola((C(a)*.52,.28,-.38+Sn(a)*.72),(.17,.12,.62),('#FFB6DC','#F59BCF')[k%2],.25,rot=(0,P2-a,0))
        o=bola((0,-.05,-.52),(.95,.6,.2),'#F59BCF',.25);bola((0,-.12,-.42),(.78,.46,.12),'#FFD9EC',.3);bola((0,-.22,-.08),.36,'#FFF6FB',.05,coat=1,sss=.2)
    if n==8:
        tab((0,0,-1),.8,.26,'#2C303E',bev=.05,r2=.68,v=8);krist((0,0,-.9),.46,2.1,'#3A3F52');krist((-.42,-.1,-.9),.24,1.1,'#2F3444',(0,-.25,0));krist((.42,-.12,-.9),.26,1.3,'#454B60',(0,.22,0))
        for pt in([(-.1,-.5,-.7),(.08,-.52,-.35),(-.12,-.5,.05),(.06,-.5,.4)],[(.3,-.42,-.75),(.2,-.46,-.45),(.36,-.4,-.2)],[(-.38,-.38,-.7),(-.3,-.4,-.4),(-.44,-.34,-.15)]):kurva(pt,.035,'#FF7A1F').data.materials[0]=mat('#FF7A1F',.3,em=4)
        torus((0,0,-.88),.62,.05,'#FFA01F').data.materials[0]=mat('#FFA01F',.3,em=3)
    if n==9:
        tab((0,0,-1),.75,.22,'#C7D2E8',bev=.05);tab((0,0,-.62),.5,.6,'#EEF3FB',bev=.04);tab((0,0,-.25),.78,.2,'#C7D2E8',bev=.05)
        for k in range(8):a=k*TAU/8+.2;krist((C(a)*.62,Sn(a)*.62,-.2),.15,.75 if k%2 else 1.0,('#7DDCFF','#38C9EE')[k%2],(Sn(a)*-.3,C(a)*.3,0))
        krist((0,0,-.2),.24,1.45,'#A9EAFF');permata((0,-.52,-.62),.2,'#38C9EE')
def ic(n):
    if n=='flame':api_()
    if n=='gem':
        def f():
            for o in(tab((0,0,-.38),.001,1.1,'#1CB0F6',bev=0,r2=1,v=8,ro=.05),tab((0,0,.37),1,.4,'#5FD0FF',bev=0,r2=.62,v=8,ro=.05)):
                for q in o.data.polygons:q.use_smooth=False
        grup(f,(0,0,0),(.28,0,.39))
    if n=='heart':hati('#FF4B5C',1,(0,0,0),.5);bola((-.42,-.3,.42),(.16,.06,.11),'#FFC2CA',.1,rot=(0,.6,0))
    if n=='bolt':I['petir']()
    if n=='check':cak((0,0,0),1,.34,'#26BF66',.1);kurva([(-.45,-.24,0),(-.3,-.24,-.16),(-.12,-.24,-.34)],.12,W);kurva([(-.12,-.24,-.34),(.18,-.24,.0),(.48,-.24,.36)],.12,W);[bola((x,-.24,z),.12,W) for x,z in((-.45,0),(-.12,-.34),(.48,.36))]
    if n=='clock':jamw(Bi);kubus((0,-.27,.2),(.08,.03,.42),D,.01);kubus((.14,-.29,-.06),(.07,.03,.34),D,.01,(0,2.0,0));cak((0,-.29,0),.07,.06,R)
    if n=='ice':
        grup(lambda:(kubus((0,0,0),(1.6,1.6,1.6),'#8FD6FF',.22),[kubus((0,-.83-.004*q,0),(1.1,.05,.13),W,.03,(0,q*math.pi/3,0)) for q in range(3)]),(0,0,0),(.2,0,.4))
def papan(p,r,s=1):return grup(lambda:(kubus((0,0,0),(1.5,.14,2.0),W,.05,r=.6),),p,r,s)
def bust(x,y,z,s,h):bola((x,y,z+.56*s),.34*s,Y);poly([(x+C(math.pi*k/24)*.6*s,z-.72*s+Sn(math.pi*k/24)*.86*s) for k in range(25)],.62*s,h,(0,y,0),.2*s)
def guru(n):
    if n=='dash':
        def f():
            kubus((0,.06,0),(2.1,.26,2.1),Bi,.12);kubus((0,-.04,0),(1.84,.2,1.84),W,.05,r=.5);kubus((0,-.16,-.68),(1.56,.06,.06),'#A9B8D6',.02)
            for x,h_,c in((-.5,.65,Bi),(0,1.25,G_),(.5,.92,'#FF9A1F')):kubus((x,-.24,-.65+h_/2),(.34,.26,h_),c,.06)
        grup(f,(0,0,0),(.06,0,-.3))
    if n=='cal':
        def f():
            kubus((0,0,-.1),(1.9,.36,1.8),W,.1,r=.6);kubus((0,-.02,.66),(1.94,.42,.5),R,.1)
            for x in(-.5,.5):kurva([(x,-.12,.78),(x,-.34,.9),(x,-.3,1.12),(x,0,1.14),(x,.1,.9)],.06,'#C7D2E8')
            kurva([(-.42,-.24,-.26),(-.28,-.24,-.4),(-.1,-.24,-.58)],.1,G_);kurva([(-.1,-.24,-.58),(.2,-.24,-.24),(.48,-.24,.06)],.1,G_);[bola((x,-.24,z),.1,G_) for x,z in((-.42,-.26),(-.1,-.58),(.48,.06))]
        grup(f,(0,0,0),(.08,0,-.3))
    if n=='tv':
        def f():
            kubus((0,0,.2),(2.3,.22,1.5),'#2E3D63',.09);kubus((0,-.1,.2),(2.06,.06,1.26),Bi,.03,r=.15);poly([(-.24,-.34),(.36,0),(-.24,.34)],.14,W,(0,-.17,.2),.04)
            tab((0,.05,-.72),.11,.45,'#9AA8C4',bev=.02);tab((0,0,-.95),.55,.1,'#C7D2E8',bev=.03)
        grup(f,(0,0,0),(.06,0,-.25))
    if n=='teach':
        def f():
            for sd in(-1,1):kurva([(sd*.55,.1,-.3),(sd*.68,.08,-.75),(sd*.82,.05,-1.2)],.07,KD)
            kubus((0,0,.25),(2.3,.2,1.6),'#B87A45',.07);kubus((0,-.08,.25),(2.04,.1,1.34),'#1FA35B',.02,r=.7);kubus((0,-.2,-.55),(1.5,.22,.08),KD,.02)
            for z,w,x in((.62,.9,-.4),(.36,1.1,-.3),(.1,.7,-.5)):kubus((x,-.14,z),(w,.03,.09),W,.01)
            bintang((.62,-.16,.34),.24,Y,tb=.04);kubus((.3,-.24,-.47),(.3,.09,.09),W,.02)
        grup(f,(0,0,0),(.06,0,-.25))
    if n=='report':
        def f():
            kubus((0,.06,0),(1.6,.12,2.1),Bi,.06);kubus((0,-.04,-.05),(1.38,.1,1.8),W,.03,r=.6);kubus((0,-.1,.98),(.62,.16,.24),'#C7D2E8',.05)
            for z,w in((.52,.95),(.24,.95),(-.04,.7)):kubus((-.475+w/2,-.1,z),(w,.03,.1),'#A9B8D6',.01)
            cak((.42,-.18,-.62),.44,.16,Y,.05);T('A',.42,-.62,.56,W,-.28,.04)
        grup(f,(0,0,0),(.06,0,-.25))
    if n=='team':bust(.48,.35,.12,.92,G_);bust(-.36,-.2,-.05,1.12,Bi)
    if n=='anak':
        def f():
            kubus((0,0,-.4),(1.55,1.1,1.15),'#FFF1D6',.05,r=.7);poly([(-.77,.12),(.77,.12),(0,.86)],1.08,'#FFF1D6',bev=.01,r=.7)
            for sd in(-1,1):kubus((sd*.52,0,.56),(1.46,1.4,.18),'#FF8A1F',.06,(0,sd*math.radians(43),0))
            hati('#FF3D6E',.44,(0,-.6,-.28),.2)
        grup(f,(0,0,0),(.08,0,-.25))
    if n=='gear':
        def f():
            tab((0,0,0),.78,.42,'#8FA0C4',(P2,0,0),.06)
            for i in range(8):a=i*TAU/8;kubus((C(a)*.86,0,Sn(a)*.86),(.42,.42,.36),'#8FA0C4',.07,(0,-a,0))
            cak((0,-.16,0),.6,.18,'#B9C6E0',.04);cak((0,-.25,0),.28,.06,'#3B4766',.01)
        grup(f,(0,0,0),(.1,.2,-.35))
    if n=='exit':
        def f():
            kubus((-.2,.1,0),(1.5,.2,2.2),KD,.05);kubus((-.2,.0,-.03),(1.2,.1,1.96),'#2E3D63',.02);grup(lambda:(kubus((.52,0,0),(1.04,.12,1.92),Y,.04),bola((.86,-.12,-.05),.08,YD)),(-.78,-.08,-.03),(0,0,-.65))
            poly([(0,-.14),(.6,-.14),(.6,-.4),(1.12,0),(.6,.4),(.6,.14),(0,.14)],.2,G_,(.35,-.55,0),.04)
        grup(f,(0,0,0),(.05,0,-.1))
    if n=='quiz':
        def f():kubus((-.22,.18,.12),(1.4,.14,1.9),Y,.08);kubus((.16,-.06,-.08),(1.4,.14,1.9),W,.08,r=.6);kubus((.16,-.02,-.08),(1.52,.12,2.02),U,.08);T('?',.16,-.08,1.5,U,-.16,.07)
        grup(f,(0,0,0),(.06,0,-.25))
    if n=='key':
        def f():torus((-.6,0,0),.42,.17,Y);kubus((.45,0,0),(1.4,.24,.26),Y,.06);kubus((.72,0,-.26),(.2,.22,.36),Y,.05);kubus((1.05,0,-.3),(.2,.22,.44),Y,.05)
        f.__call__();
        for o in bpy.data.objects:
            if o.type=='MESH' and o.name.startswith('Torus'):o.rotation_euler=(P2,0,0)
def pulau(v=0,b=0):
    R_=1.0 if not b else 1.5
    tab((0,0,0),R_,.3,'#6CCB4E',bev=.1);tab((0,0,-.2),R_*.97,.16,'#4FAE3B',bev=.05)
    tab((0,0,-.62),R_*.5,.72,'#A8693C',bev=.04,r2=R_*.92,v=14);tab((.05,0,-1.1),R_*.2,.42,'#8E5530',bev=.03,r2=R_*.52,v=12)
    for a,z,q in((3.9,-.5,.13),(4.9,-.62,.16),(5.6,-.42,.11)):bola((C(a)*R_*.74,Sn(a)*R_*.74,z),q,'#C98A58',.8)
    if v==1:
        for x,y,h in((-.68,-.35,'#FF7AB6'),(.72,-.2,'#FFD23F'),(.6,.45,'#FF7AB6')):
            tab((x,y,.25),.025,.24,GD,bev=0)
            for i in range(5):a=i*TAU/5;bola((x+C(a)*.085,y-.02,.4+Sn(a)*.085),.06,h)
            bola((x,y-.06,.4),.05,W if h!='#FFD23F' else '#FF9A1F')
    if v==2:
        for x,y,q in((-.7,.25,.26),(-.48,.42,.2),(.75,.3,.22)):bola((x,y,.24),q,'#3E9C48',.8)
    if b:
        for x,y,q in((-1.15,.5,.75),(1.2,.55,.62)):tab((x,y,.15+q*.5),.09*q+.02,q,'#8A5A34',bev=0);tab((x,y,.25+q*1.1),.5*q,.8*q,'#3E9C48',bev=.05,r2=.12);tab((x,y,.25+q*1.55),.38*q,.7*q,'#55B83F',bev=.04,r2=.02)
def tg(n):
    if n=='pulau1':pulau(1)
    if n=='pulau2':pulau(2)
    if n=='pulau3':pulau(0,1)
    if n=='awan':[bola((x,y,z),q,W,1) for x,y,z,q in((0,0,0,.8),(.85,.05,-.12,.6),(-.85,.05,-.14,.58),(.38,.1,.36,.55),(-.38,.1,.3,.5),(1.35,.1,-.3,.36),(-1.35,.1,-.32,.34))]
    if n=='silang':
        cak((0,0,0),1,.34,'#FF4B5C',.1)
        for a in(1,-1):kubus((0,-.24-.004*a,0),(1.25,.2,.26),W,.09,(0,a*math.pi/4,0))
def tk(n):
    if n in('apelm','apelh'):
        import bmesh
        me=bpy.data.meshes.new('ap');V=[];Fc=[];A,B_=64,40
        for i in range(B_+1):
            th=.001+(math.pi-.002)*i/B_
            for j in range(A):
                a=j*TAU/A;R_=1-.40*math.exp(-(th/.40)**2)-.20*math.exp(-((math.pi-th)/.36)**2);lb=1+.035*math.cos(5*a)*max(0,(th-1.7)/1.4)
                w=Sn(th)*R_*(1.02-.10*max(0,th-1.5))*lb;V.append((C(a)*w,Sn(a)*w,C(th)*R_*.93))
        for i in range(B_):
            for j in range(A):Fc.append((i*A+j,(i+1)*A+j,(i+1)*A+(j+1)%A,i*A+(j+1)%A))
        me.from_pydata(V,[],Fc);o=bpy.data.objects.new('ap',me);S.collection.objects.link(o)
        for q in me.polygons:q.use_smooth=True
        h,h2=('#F0263C','#FF8A3A') if n=='apelm' else ('#6FC22E','#D6EE5A');m=mat(h,.22,coat=.6);t=m.node_tree;pb=t.nodes['Principled BSDF'];tc=t.nodes.new('ShaderNodeTexCoord');mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(5,5,.7);nz=t.nodes.new('ShaderNodeTexNoise');rp=t.nodes.new('ShaderNodeValToRGB');t.links.new(tc.outputs['Object'],mp.inputs[0]);t.links.new(mp.outputs[0],nz.inputs[0]);t.links.new(nz.outputs[0],rp.inputs[0]);c=pb.inputs['Base Color'].default_value[:];c2=mat(h2).node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value[:];rp.color_ramp.elements[0].color=c;rp.color_ramp.elements[0].position=.52;rp.color_ramp.elements[1].color=[c[k]*.45+c2[k]*.55 for k in range(3)]+[1];rp.color_ramp.elements[1].position=.8;t.links.new(rp.outputs[0],pb.inputs['Base Color']);me.materials.append(m)
        kurva([(0,0,.42),(.03,0,.75),(.12,0,1.08)],.05,KD);bola((.42,-.05,1.06),(.34,.13,.045),G_,.35,rot=(.35,-.35,-.1))
    if n in('klb','klo'):bola((0,0,0),1,'#2F8CFF' if n=='klb' else '#FF8A1F',.04,coat=1);[torus((0,0,0),.985,.035+.02*q,'#BFE0FF' if n=='klb' else '#FFE0B0',(1.15+.38*q,.5,.3)) for q in range(2)]
    if n in('pmm','pmu'):
        h='#FF4F7B' if n=='pmm' else '#8B5CF6';bola((0,0,0),(.72,.6,.6),h,.15,coat=1)
        for a in range(3):kurva([(-.4+a*.4,-.60,-.2),(-.3+a*.4,-.63,.0),(-.36+a*.4,-.58,.26)],.06,W)
        for sd in(-1,1):
            for k in range(5):a=(k-2)*.34;poly([(0,0),(sd*.62*C(a-.13),.62*Sn(a-.13)),(sd*.62*C(a+.13),.62*Sn(a+.13))],.12,h if k%2 else W,(sd*.62,(k%2)*.03,0),.02,.3)
    if n=='krj':
        tab((0,0,-.35),.72,.85,'#C98A48',bev=.05,r2=1.0,v=40,ro=.7);tab((0,0,.055),.92,.06,'#8A5A2C',bev=0,v=40);[torus((0,0,z),r,.05,c) for z,r,c in((-.7,.75,'#A86B30'),(-.42,.84,'#E0A860'),(-.14,.93,'#A86B30'),(.08,1.0,'#E0A860'))];[kurva([(C(a)*.73,Sn(a)*.73,-.74),(C(a)*1.0,Sn(a)*1.0,.06)],.028,'#A86B30') for a in [i*TAU/22 for i in range(22)]]
GR='dash cal tv teach report team anak gear exit quiz key'.split()
SEMUA=[f'capai/{n}{k}' for n in('api','xp','perfect','game','test','team','chest','star') for k in(1,2,3)]+[f'lencana/m{k}' for k in range(1,13)]+['lencana/pendukung']+[f'liga/medal{k}' for k in(1,2,3)]+[f'liga/tier{k}' for k in range(10)]+[f'nav/g-{n}' for n in GR]+[f'nav/i-{n}' for n in('flame','gem','heart','bolt','check','clock','ice')]
def buat2(n):
    d_,b=n.split('/');lencana=d_ in('capai','lencana','putar')
    def f():
        if d_=='capai':capai(b[:-1],int(b[-1]))
        elif d_=='lencana':globals()[b]()
        elif d_=='putar':grup(lambda:bintang((0,0,0),1,Y,tb=.17,q=.56),(0,0,0),(0,0,math.pi*int(b)/32))
        elif b.startswith('medal'):medal(int(b[-1]))
        elif b.startswith('tier'):tier(int(b[-1]))
        elif d_=='tg':tg(b)
        elif d_=='tk':tk(b)
        elif b[:2]=='g-':guru(b[2:])
        else:ic(b[2:])
    if not lencana:I['_']=f;buat('_');os.replace('/tmp/w/ikon/_.png',f'/tmp/w/lc/{d_}-{b}.png');return
    for o in list(bpy.data.objects):
        if o not in(so,co):bpy.data.objects.remove(o)
    random.seed(4);sl.energy=2.7;sl.angle=.25;so.rotation_euler=(math.radians(42),math.radians(-10),math.radians(28));N['Background'].inputs[1].default_value=.75;f()
    c=Vector((0,0,.0));d=Vector((.0,-1,.10)).normalized();co.location=c+d*20;co.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler();cam.type='ORTHO';cam.ortho_scale=2.9 if d_=='lencana' else 2.3 if d_=='putar' else 3.05;lampu((-4,-4,4),(0,0,0),4,260)
    S.render.filepath=f'/tmp/w/lc/{d_}-{b}.png';bpy.ops.render.render(write_still=True)
S.render.engine='CYCLES';S.cycles.samples=40;S.cycles.use_denoising=True;S.render.resolution_x=S.render.resolution_y=300;S.render.film_transparent=True;S.render.image_settings.color_mode='RGBA';S.view_settings.view_transform='Standard';S.view_settings.exposure=-.12
os.makedirs('/tmp/w/lc',exist_ok=True);os.makedirs('/tmp/w/ikon',exist_ok=True)
for n in (ISI or SEMUA):
    try:buat2(n)
    except Exception as e:
        import traceback;print('GAGAL',n,traceback.format_exc()[-400:],flush=True)
