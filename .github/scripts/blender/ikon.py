import sys,os,math,random
sys.argv=[sys.argv[0]]+sys.argv[1:];DAFTAR=sys.argv[1:];A=''
exec(open('/tmp/bl/alat.py').read())
P2=math.pi/2;TAU=math.pi*2;C,Sn=math.cos,math.sin
R,RD,Y,YD,G_,GD,Bi,BD,U,UD,PK,W,D,AB,KY,KD='#F2394B','#B8202F','#FFC93C','#E0A010','#4CC36A','#2F9B4C','#3D8BFF','#1F5FC9','#8B5CF6','#6A3FD6','#FF6FA8','#FFFFFF','#23304F','#9AA3BD','#C98B4B','#8F5A2B'
def poly(pts,d,h,p=(0,0,0),bev=.05,r=.35,rot=(0,0,0),**k):
    n=len(pts);v=[(x,-d/2,z) for x,z in pts]+[(x,d/2,z) for x,z in pts];f=[list(range(n)),list(range(n,2*n))[::-1]]+[(i,n+i,n+(i+1)%n,(i+1)%n) for i in range(n)]
    m=bpy.data.meshes.new('p');m.from_pydata(v,[],f);m.validate();o=bpy.data.objects.new('p',m);S.collection.objects.link(o);o.location=p;o.rotation_euler=rot;fin(o,mat(h,r,**k),bev,False)
    import bmesh
    bm=bmesh.new();bm.from_mesh(m);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(m);bm.free();return o
def bul(cx,cz,r,a0,a1,n=24):return [(cx+C(a0+(a1-a0)*i/n)*r,cz+Sn(a0+(a1-a0)*i/n)*r) for i in range(n+1)]
def cak(p,r,d,h,bev=.03,ro=.35):return tab(p,r,d,h,(P2,0,0),bev,ro=ro)
def T(t,x,z,u,h,y=-.5,tb=.03):return teks(t,(x,y,z),u,h,tb=tb,bev=.012)
def buku(sp='#2F6FE0',pita=None,rx=.75,z=0,s=1):
    def f():
        for sd in(-1,1):
            q=[(sd*x,.10+.16*Sn(min(1,x/.95)*math.pi*.92)*(1-x*.25)) for x in[i/14*1.12 for i in range(15)]]
            poly(q+[(sd*1.12,.0),(0,.0)],1.5,'#FFF7E6',bev=.012,r=.8);poly([(0,-.06),(sd*1.24,-.06),(sd*1.24,.03),(0,.03)],1.66,sp,bev=.03)
            for k in range(5):
                y=-.5+k*.25;kurva([(sd*x,y,.115+.16*Sn(min(1,x/.95)*math.pi*.92)*(1-x*.25)) for x in(.2,.4,.6,.8,.98)],.014,'#C9B79A',.9)
        if pita:poly([(.3,0),(.52,0),(.52,-.75),(.41,-.6),(.3,-.75)],.03,pita,(0,0,.33),.005,rot=(-P2,0,0))
    grup(f,(0,0,z),(rx,0,0),s)
def dadu(p,rot,h,m=(5,3,6)):
    PT={1:[(0,0)],3:[(-.25,-.25),(0,0),(.25,.25)],5:[(-.25,-.25),(.25,.25),(0,0),(-.25,.25),(.25,-.25)],6:[(x,z) for x in(-.25,.25) for z in(-.28,0,.28)]}
    def f():
        kubus((0,0,0),(1,1,1),h,.14)
        for a,b in PT[m[0]]:bola((a,-.5,b),(.09,.03,.09),W)
        for a,b in PT[m[1]]:bola((.5,a,b),(.03,.09,.09),W)
        for a,b in PT[m[2]]:bola((a,b,.5),(.09,.09,.03),W)
    grup(f,p,rot)
def peti(buka=0,isi=0,glow=0):
    ky,kd='#A9622E','#7E431C'
    kubus((0,0,-.42),(2.0,1.3,.95),ky,.06,r=.6)
    for z in(-.62,-.3):kubus((0,-.655,z),(1.9,.03,.025),kd,.005)
    for x in(-.92,.92):kubus((x,0,-.42),(.2,1.37,.98),Y,.05,r=.25)
    kubus((0,0,-.02),(2.06,1.4,.14),Y,.05,r=.25);kubus((0,0,-.86),(2.06,1.4,.12),Y,.05,r=.25)
    def tutup():
        n=16;pr=[(C(a)*.65,Sn(a)*.62) for a in[math.pi*i/n for i in range(n+1)]]
        poly(pr,1.96,ky,(0,-.65,0),.03,.6,(0,0,P2))
        for x in(-.92,.92):poly([(a*1.06,b*1.08) for a,b in pr],.2,Y,(x,-.65,0),.03,.25,(0,0,P2))
        kubus((0,-.65,.02),(2.06,1.42,.13),Y,.05,r=.25);poly([(a*1.05,b*1.06) for a,b in pr],.16,Y,(0,-.65,0),.03,.25,(0,0,P2))
        if buka>.5:kubus((0,-.65,-.05),(1.78,1.1,.03),'#5A2E12',.005,r=.9)
    grup(tutup,(0,.65,.08+(.16 if glow else 0)),(-buka,0,0))
    cak((0,-.74,-.1+(.0 if buka<.5 else 0)),.24,.1,Y,.04,.25);cak((0,-.8,-.06),.07,.03,'#4A2A08',.01);kubus((0,-.8,-.17),(.06,.03,.16),'#4A2A08',.005)
    if glow:kubus((0,0,.14),(1.86,1.2,.16),'#FFE98A',.02).data.materials[0]=mat('#FFE98A',.3,em=5)
    if buka>.5 and not isi:kubus((0,0,.055),(1.76,1.08,.02),'#3E1F0B',.005,r=1)
    if isi:
        RR=random.Random(3);bola((0,0,-.05),(.86,.5,.36),Y,.25)
        for k in range(46):
            a=RR.uniform(0,TAU);q=RR.uniform(0,1)**.5;x,y=C(a)*q*.8,Sn(a)*q*.48;tab((x,y,.05+.3*(1-q*q)),.13,.045,RR.choice([Y,'#FFD95E','#F5B51F']),(RR.uniform(-.7,.7),RR.uniform(-.7,.7),0),.012,ro=.2)
        for x,y,z,h in((-.45,-.25,.3,'#38C6F4'),(.35,-.3,.32,'#FF5C8A'),(.02,-.1,.46,'#7C5CFF'),(.6,.05,.28,'#4CD98A')):permata((x,y,z),.17,h)
def permata(p,s,h):
    def f():tab((0,0,-.35),.001,.9,h,(0,0,0),0,1,.05,8);tab((0,0,.27),1,.34,h,(0,0,0),0,.62,.05,8)
    e=grup(f,p,(.35,.2,.3),s)
    for o in e.children:
        for q in o.data.polygons:q.use_smooth=False
def trofi(h=Y,al='#8A4B22'):
    pr=[(0,.0),(.2,.0),(.5,.25),(.62,.6),(.66,1.0)];n=len(pr)
    import bmesh
    v=[];f=[];N_=40
    pts=[(.12,-.02),(.34,.08),(.54,.32),(.64,.65),(.68,1.02),(.74,1.06),(.62,1.06),(.56,.7),(.4,.36),(.1,.16)]
    for i in range(N_):
        a=TAU*i/N_
        for r_,z in pts:v.append((C(a)*r_,Sn(a)*r_,z))
    k=len(pts)
    for i in range(N_):
        for j in range(k-1):f.append((i*k+j,((i+1)%N_)*k+j,((i+1)%N_)*k+j+1,i*k+j+1))
    m=bpy.data.meshes.new('t');m.from_pydata(v,[],f);o=bpy.data.objects.new('t',m);S.collection.objects.link(o);fin(o,mat(h,.18,met=.35))
    for sd in(-1,1):kurva([(sd*.62,0,.9),(sd*1.02,0,.95),(sd*1.02,0,.5),(sd*.7,0,.28),(sd*.5,0,.3)],.065,h,.18,.35)
    tab((0,0,-.2),.1,.45,h,bev=.02);tab((0,0,-.42),.3,.1,h,bev=.04);tab((0,0,-.62),.46,.32,al,bev=.05,r2=.4);kubus((0,-.44,-.62),(.4,.05,.14),Y,.02);bintang((0,-.68,.62),.27,W,(P2-.12,0,0),.05)
def notb(p,h,s=1,dua=False,rot=0):
    def f():
        bola((-.0,0,0),(.24,.13,.18),h,rot=(0,-.4,0));kurva([(.2,0,.05),(.2,0,1.0)],.05,h)
        if dua:bola((.75,0,.12),(.24,.13,.18),h,rot=(0,-.4,0));kurva([(.95,0,.17),(.95,0,1.12)],.05,h);poly([(.15,.85),(1.0,.97),(1.0,1.2),(.15,1.08)],.12,h,bev=.03)
        else:kurva([(.2,0,1.0),(.3,0,.78),(.52,0,.62),(.46,0,.36)],.06,h)
    grup(f,p,(0,rot,0),s)
def pensil(p,rot,s=1):
    def f():tab((0,0,0),.15,1.3,Y,bev=0,v=6);tab((0,0,-.8),.02,.32,'#F6D3A0',bev=0,r2=.15,v=24);tab((0,0,-.93),.004,.1,D,bev=0,r2=.05,v=16);tab((0,0,.7),.155,.14,AB);tab((0,0,.86),.15,.2,PK,bev=.05)
    grup(f,p,rot,s)
def stik(h=U):
    bola((0,0,0),(.95,.26,.5),h);[bola((sd*.78,0,-.34),(.42,.25,.55),h,rot=(0,-sd*.35,0)) for sd in(-1,1)]
    kubus((-.58,-.27,.08),(.36,.1,.12),W,.03);kubus((-.58,-.275,.08),(.12,.1,.36),W,.03)
    for dx,dz,c in((0,.15,R),(.15,0,Y),(0,-.15,G_),(-.15,0,Bi)):cak((.58+dx,-.27,.08+dz),.075,.08,c)
    [ (cak((x,-.24,-.24),.17,.1,D,.03),cak((x,-.31,-.24),.12,.1,AB,.03)) for x in(-.28,.28)];[kubus((x,-.26,.2),(.13,.06,.06),W,.02) for x in(-.1,.1)]
def tameng(h1=Y,h2=YD,b=W):
    def sp(k,z=0):
        r=[(0,1.12),(.5,.98),(.95,.9),(.95,.2),(.82,-.3),(.5,-.75),(0,-1.1)];q=[(x*k,z_*k) for x,z_ in r];return q+[(-x,z_) for x,z_ in q[-2:0:-1]]
    poly(sp(1),.34,h2,bev=.08);poly(sp(.8),.34,h1,(0,-.1,0),.06);bintang((0,-.32,.02),.48,b,tb=.07)
def sasaran():
    for r_,h,y in((1,R,0),(.78,W,-.03),(.56,R,-.06),(.34,W,-.09),(.15,R,-.12)):cak((0,y,0),r_,.2,h,.03)
    def f():tab((0,0,.75),.035,1.5,KD);[kubus((C(a)*.1,Sn(a)*.1,1.45),(.2,.02,.36),Y,.005,(0,0,a)) for a in(0,math.pi/2,math.pi)]
    grup(f,(0,-.2,0),(.75,.6,0))
def jamw(h,bel=1):
    cak((0,0,0),.86,.4,h,.08);cak((0,-.2,0),.7,.06,'#FFFBEF',.01)
    for k in range(12):
        a=k*math.pi/6;kubus((C(a)*.58,-.24,Sn(a)*.58),(.04,.02,.13 if k%3 else .17),D,.004,(0,P2-a if 1 else 0,0))
def bin_(p,s=1,h=Y):bintang(p,s,h)
def sayur(p,s):[bola((p[0]+dx*s,p[1],p[2]+dz*s),.16*s,GD,.8) for dx,dz in((0,.15),(-.14,0),(.14,0),(0,0))]
def monitor(h='#26324F',isi=None):
    kubus((0,0,.15),(2.0,.16,1.35),h,.07);kubus((0,-.085,.18),(1.78,.02,1.12),'#0F1B2E',.02);kubus((0,.05,-.66),(.24,.12,.4),h,.02);kubus((0,0,-.88),(.9,.5,.08),h,.04)
def orang():
    cak((0,.05,0),1,.24,U,.06);bola((0,-.12,.27),(.31,.16,.31),W);bola((0,-.1,-.42),(.56,.14,.4),W)
I={}
def ik(f):I[f.__name__.strip('_').replace('X','-')]=f;return f
@ik
def abc():
    for x,z,h,t in((-.52,-.5,U,'B'),(.52,-.5,'#FF8A3D','C'),(0,.5,G_,'A')):kubus((x,0,z),(.96,.96,.96),h,.12);T(t,x,z,.75,W)
@ik
def angka():
    for i,h in enumerate((R,Y,Bi)):kubus(((i-1)*1.02,0,0),(.96,.96,.96),h,.12);T(str(i+1),(i-1)*1.02,0,.75,W)
@ik
def apel():
    for sd in(-1,1):bola((sd*.22,0,0),(.78,.86,.86),R,.2)
    tab((.04,0,.92),.05,.4,KD,(0,.25,0));bola((.36,0,1.02),(.34,.12,.17),G_,rot=(0,-.45,0));bola((-.55,-.6,.4),(.14,.06,.2),'#FF9AA4',.1,rot=(0,.4,.6))
@ik
def atom():
    bola((0,0,0),.27,Bi,.15)
    for k,h in enumerate((R,Y,G_)):
        a=k*math.pi/3
        def f(h=h):
            o=torus((0,0,0),1,.035,D,(P2,0,0));o.scale=(1,.42,1);bola((1*C(.6+k),0,Sn(.6+k)*.42),.13,h,.15)
        grup(f,(0,0,0),(0,a+P2,0))
@ik
def awan_():
    for dx,dz,q_ in((0,0,.8),(.8,-.1,.6),(-.8,-.12,.58),(.35,.35,.55),(-.35,.28,.5)):bola((dx*.78,0,.25+dz*.78),q_*.78,'#D3E6FA',.7)
    for x,z in((-.7,-.6),(-.25,-.85),(.25,-.62),(.7,-.88)):bola((x,0,z),(.09,.09,.13),Bi,.1);tab((x,0,z+.16),.08,.2,Bi,r2=.005,bev=0,ro=.1)
@ik
def baca():buku('#2F6FE0')
@ik
def balon():
    for x,z,y,h in((-.55,.45,.1,U),(.55,.45,.1,G_),(0,.85,.15,'#FF8A3D'),(-.25,.25,-.3,Bi),(.32,.2,-.25,PK)):bola((x,y,z),(.36,.36,.43),h,.12);kurva([(x,y,z-.42),(x*.4,0,-.4),(0,0,-.95)],.012,AB)
    bola((-.14,-.05,-.98),(.15,.07,.1),R);bola((.14,-.05,-.98),(.15,.07,.1),R);bola((0,-.08,-.98),.07,RD)
@ik
def bendera():
    tab((-.95,0,-.05),.055,2.2,KD);bola((-.95,0,1.1),.11,Y,.2)
    for z0,h in((.52,R),(.02,W)):
        v=[];f=[];n=24
        for i in range(n+1):
            x=-.9+i/n*1.8;y=Sn(i/n*TAU*1.05)*.14
            v+=[(x,y-.02,z0),(x,y-.02,z0+.5),(x,y+.02,z0),(x,y+.02,z0+.5)]
        for i in range(n):
            a,b=i*4,i*4+4;f+=[(a,b,b+1,a+1),(a+2,a+3,b+3,b+2),(a,a+2,b+2,b),(a+1,b+1,b+3,a+3)]
        m=bpy.data.meshes.new('b');m.from_pydata(v,[],f);o=bpy.data.objects.new('b',m);S.collection.objects.link(o);fin(o,mat(h,.6))
@ik
def bentuk():bola((0,.1,.5),.5,Bi,.2);kubus((-.55,-.1,-.5),(.86,.86,.86),PK,.08);tab((.6,-.1,-.5),.55,.95,G_,bev=.03,r2=.01)
@ik
def biner():
    monitor()
    for i,t in enumerate(('010110','101001','011010','110101')):T(t,0,.56-i*.26,.27,'#4CF08A',-.1,.004)
@ik
def bola_():
    import itertools
    q=(1+5**.5)/2;V=[Vector(v).normalized() for v in [(0,a,b*q) for a in(-1,1) for b in(-1,1)]+[(a,b*q,0) for a in(-1,1) for b in(-1,1)]+[(b*q,0,a) for a in(-1,1) for b in(-1,1)]]
    def f():
        bola((0,0,0),1,W,.25)
        for v in V:o=tab(v*.955,.34,.1,D,bev=.02,v=5);o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
        for a,b in itertools.combinations(V,2):
            if (a-b).length<1.1:kurva([tuple((a.lerp(b,t)).normalized()*1.0) for t in(.3,.4,.5,.6,.7)],.014,'#8A93A8')
    grup(f,(0,0,0),(.35,.2,.3))
@ik
def bulan():
    a=bul(0,0,1,math.radians(50.3),math.radians(309.7),40);b=bul(.42,.0,.8,math.radians(284),math.radians(76),40);poly(a+b,.4,Y,(-.2,0,0),.045)
    bintang((.55,0,.45),.32,'#FFE27A');bintang((.35,0,-.12),.2,'#FFE27A');bintang((.85,0,-.35),.24,'#FFE27A')
@ik
def dadu_():dadu((-.45,.2,.3),(.1,0,.45),R);dadu((.55,-.4,-.4),(0,.1,-.35),'#FF5A5F',(3,6,1))
@ik
def dna():
    def f():
        n=60
        for q,h in((0,R),(math.pi,Bi)):kurva([(C(i/n*TAU*1.4+q)*.42,Sn(i/n*TAU*1.4+q)*.42,-1.15+i/n*2.3) for i in range(n+1)],.085,h)
        for i in range(2,n-1,5):
            a=i/n*TAU*1.4;z=-1.15+i/n*2.3
            for q,h in((0,(Y,G_,PK,U)[i//5%4]),(math.pi,(G_,U,Y,PK)[i//5%4])):kurva([(0,0,z),(C(a+q)*.2,Sn(a+q)*.2,z),(C(a+q)*.42,Sn(a+q)*.42,z)],.045,h)
    grup(f,(0,0,0),(0,.35,0))
@ik
def globe():
    o=bola((0,0,.2),.78,'#3AA6FF',.2);m=bpy.data.materials.new('g');m.use_nodes=True;N=m.node_tree.nodes;L=m.node_tree.links;t=N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=1.5;c=N.new('ShaderNodeTexCoord');r=N.new('ShaderNodeValToRGB');r.color_ramp.interpolation='CONSTANT';r.color_ramp.elements[0].color=srgb('#2F95F2');r.color_ramp.elements[1].position=.52;r.color_ramp.elements[1].color=srgb('#4CC36A');L.new(c.outputs['Object'],t.inputs[0]);L.new(t.outputs[0],r.inputs[0]);b=N['Principled BSDF'];L.new(r.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.25;b.inputs['Coat Weight'].default_value=.4;o.data.materials[0]=m
    kurva([(C(a)*.95,0,.2+Sn(a)*.95) for a in[math.radians(65+i*12) for i in range(20)]],.05,Y,.2,.3);bola((.4,0,1.06),.08,Y);bola((-.4,0,-.66),.08,Y);tab((0,0,-.86),.07,.22,Y);tab((0,0,-1.0),.5,.14,KD,bev=.05,r2=.36)
@ik
def grafik():
    kubus((0,0,0),(1.9,.1,1.45),W,.03);kubus((0,0,.78),(2.1,.16,.16),Bi,.05);kubus((0,0,-.78),(2.1,.16,.16),Bi,.05)
    for i,(q,h) in enumerate(((.35,R),(.6,Y),(.85,G_),(1.12,Bi))):kubus((-.62+i*.42,-.12,-.62+q/2),(.28,.18,q),h,.03)
    torus((0,0,.98),.12,.03,AB,(P2,0,0))
@ik
def gulungan():
    kubus((0,0,0),(1.3,.05,1.6),'#F3DDA6',.01,r=.9)
    for z,sd in((.88,1),(-.88,-1)):tab((0,0,z),.17,1.62,'#E9C985',(0,P2,0),.03,ro=.8);[tab((x,0,z),.07,.2,KD,(0,P2,0),.03) for x in(-.9,.9)]
    for k in range(5):kubus((-.05 if k%2 else 0,-.04,.5-k*.25),(.9 if k%2 else 1.0,.02,.06),'#B98C4E',.01)
def gelembung(h):
    bola((0,0,.12),(1.12,.26,.78),h,.3);poly([(-.75,-.35),(-.25,-.55),(-.85,-1.0)],.26,h,bev=.08)
@ik
def halo():gelembung('#D6E2FF')
@ik
def hello():gelembung('#8FD6FF')
@ik
def jam():
    jamw(R);kubus((-.17,-.27,.12),(.07,.03,.42),D,.01,(0,-.95,0));kubus((.2,-.29,.13),(.055,.03,.52),D,.01,(0,1.0,0));cak((0,-.29,0),.07,.06,R)
    for sd in(-1,1):bola((sd*.55,0,.92),(.36,.28,.27),RD,rot=(0,sd*.6,0));tab((sd*.55,0,-.88),.07,.4,AB,(0,-sd*.55,0))
    kubus((0,0,1.02),(.12,.12,.28),AB,.03)
@ik
def kalkulator():
    kubus((0,0,0),(1.5,.3,2.1),Bi,.12);kubus((0,-.16,.68),(1.2,.06,.42),'#BFF0C2',.03);T('123',.22,.67,.34,D,-.2,.004)
    for i,t in enumerate('789+456-123×0.÷='):
        x,z=-.45+i%4*.3,.24-i//4*.32;kubus((x,-.18,z),(.25,.1,.25),'#FF8A3D' if i==15 else Y if i%4==3 else W,.04);T(t,x,z,.2,D if i!=15 else W,-.235,.004)
@ik
def keranjang():
    for x,z,h,q in((-.5,.1,U,.24),(-.25,.02,R,.36),(.25,.1,'#FF8A3D',.34),(.62,.05,Y,.27),(-.68,.12,U,.2),(-.4,.3,U,.2)):bola((x,-.05,z),q,h,.2)
    sayur((.35,.15,.45),1.3)
    for k in range(6):o=torus((0,0,-.12-k*.13),.95-k*.055,.085,(KY,'#E0A866')[k%2],ro=.7);o.scale=(1,.7,1)
    kurva([(-.95,0,-.1),(-.85,0,.7),(0,0,1.15),(.85,0,.7),(.95,0,-.1)],.075,KD,.7)
@ik
def koin():
    for x,y,n in((-.62,0,4),(.62,0,5),(0,.35,8)):
        for k in range(n):tab((x+random.uniform(-.03,.03),y,-.85+k*.2),.5,.18,(Y,'#F5B51F')[k%2],bev=.04,ro=.2)
    cak((.12,-.7,-.5),.46,.13,Y,.04,.2);bintang((.12,-.79,-.5),.26,'#E0A010',tb=.03)
@ik
def kubus_():
    V=[(a,b,c) for a in(-.8,.8) for b in(-.8,.8) for c in(-.8,.8)]
    def f():
        for i,p in enumerate(V):
            bola(p,.12,Y,.2)
            for q in V[i+1:]:
                if sum(abs(a-b) for a,b in zip(p,q))<1.7:kurva([p,tuple((a+b)/2 for a,b in zip(p,q)),q],.045,Bi)
        o=kubus((0,0,0),(1.55,1.55,1.55),'#BFE3FF',.02);o.data.materials[0]=mat('#BFE3FF',.05,tr=.95,coat=1)
    grup(f,(0,0,0),(0,0,.5))
@ik
def lambai():
    tab((0,.06,-.35),.1,1.7,KD);kubus((0,-.05,.42),(1.9,.16,.82),KY,.07,r=.6);[kubus((0,-.135,.42+z),(1.8,.01,.02),KD,.003) for z in(-.14,.14)];[cak((x,-.14,.42),.045,.04,AB) for x in(-.8,.8)]
@ik
def lampu_():
    bola((0,0,.3),.66,'#FFE27A',.12).data.materials[0]=mat('#FFE27A',.12,em=.75);tab((0,0,-.32),.27,.42,'#FFE27A',r2=.45,bev=0).data.materials[0]=mat('#FFE27A',.12,em=.75)
    for k in range(3):tab((0,0,-.6-k*.13),.27,.11,AB,bev=.04)
    tab((0,0,-.98),.15,.1,D)
    for k in range(5):a=math.radians(18+k*36);kubus((C(a)*1.0,0,.3+Sn(a)*1.0),(.26,.07,.07),Y,.03,(0,-a,0))
@ik
def laptop():
    kubus((0,0,-.55),(2.1,1.4,.12),'#C9D0DF',.05);kubus((0,.12,-.485),(1.8,.7,.02),D,.01);[kubus((-.76+c*.17,-.1+r*.17,-.47),(.13,.13,.03),W,.01) for c in range(10) for r in range(4)];kubus((0,-.45,-.485),(.5,.3,.02),AB,.02)
    grup(lambda:(kubus((0,0,.65),(2.1,.1,1.35),D,.05),kubus((0,-.055,.66),(1.88,.02,1.14),'#4DB2FF',.02),poly([(-.2,-.25),(.3,0),(-.2,.25)],.05,W,(0,-.09,.66),.02)),(0,.68,-.52),(-.25,0,0))
@ik
def lentera():
    h='#C98A1B';tab((0,0,-.85),.5,.14,h,bev=.04,v=6);tab((0,0,.42),.52,.12,h,bev=.03,v=6);tab((0,0,.66),.46,.42,h,bev=.03,r2=.08,v=6);tab((0,0,.92),.07,.16,h);torus((0,0,1.12),.13,.035,h,(P2,0,0))
    o=tab((0,0,-.2),.36,1.12,'#FFE08A',bev=0,v=6);o.data.materials[0]=mat('#FFD25E',.3,em=2.2)
    for k in range(6):a=k*math.pi/3;kurva([(C(a)*.45,Sn(a)*.45,-.8),(C(a)*.47,Sn(a)*.47,-.2),(C(a)*.45,Sn(a)*.45,.4)],.045,h)
    for z in(-.45,.1):torus((0,0,z),.44,.028,h)
@ik
def magnet():
    def f():
        kurva([(-.55,0,.75),(-.55,0,.0)]+[(C(a)*.55,0,Sn(a)*.55) for a in[math.pi+i*math.pi/14 for i in range(15)]]+[(.55,0,0),(.55,0,.75)],.24,R)
        [tab((x,0,.88),.245,.34,'#E8ECF6',bev=.03) for x in(-.55,.55)]
    grup(f,(-.1,0,-.05),(0,.7,0))
    for p,r_ in(((.35,-.1,1.0),.1),((1.05,-.1,.45),.7)):poly([(.05,.25),(-.12,-.02),(0,-.02),(-.06,-.27),(.13,.04),(.01,.04)],.08,Y,p,.02,rot=(0,r_,0))
@ik
def mahkota():
    n=5;pr=[(-1,-.6),(1,-.6),(1.1,.5),(.52,-.02),(0,.85),(-.52,-.02),(-1.1,.5)];poly(pr,.36,Y,bev=.07,r=.2);kubus((0,0,-.62),(2.1,.46,.24),YD,.07,r=.25)
    for x,z in((-1.1,.55),(0,.92),(1.1,.55)):bola((x,0,z),.13,'#FFE27A',.15)
    for x,h in((-.6,Bi),(0,R),(.6,Bi)):permata((x,-.26,-.22),.16,h)
@ik
def medali():
    for sd,h in((-1,R),(1,Bi)):poly([(-.2,0),(.2,0),(.2,1.1),(-.2,1.1)],.08,h,(sd*.12,.03*sd,.1),.01,rot=(0,-sd*-.42,0));poly([(-.06,0),(.06,0),(.06,1.1),(-.06,1.1)],.1,W,(sd*.12,.03*sd,.1),.005,rot=(0,-sd*-.42,0))
    cak((0,-.1,-.4),.68,.2,YD,.06,.2);cak((0,-.18,-.4),.55,.12,Y,.03,.2);bintang((0,-.27,-.4),.34,'#FFF1B8',tb=.05)
@ik
def menulis():buku('#2F6FE0',z=-.2,s=.9);pensil((.45,-.55,.42),(.35,.55,0),.95)
@ik
def mikroskop():
    kubus((0,0,-.95),(1.3,.95,.18),D,.07);kurva([(.3,0,-.9),(.72,0,-.45),(.68,0,.2),(.25,0,.55)],.13,W);kubus((-.05,0,-.35),(.85,.7,.1),AB,.03);tab((-.05,0,-.65),.14,.3,'#FFE08A').data.materials[0]=mat('#FFE08A',.3,em=1.2)
    grup(lambda:(tab((0,0,.1),.2,.95,Bi,bev=.04),tab((0,0,.68),.15,.3,D),tab((0,0,-.48),.13,.26,AB,bev=.02,r2=.17)),(.05,-.05,.35),(0,.3,0));cak((.62,-.18,-.2),.15,.12,Y)
@ik
def musik():notb((-.75,0,-.2),PK,1,True);notb((.55,-.1,.25),Bi,.75,rot=.15);notb((-.35,-.2,-1.0),Y,.62);notb((.45,-.2,-.95),G_,.75);bintang((-.95,0,.55),.13,U);bintang((1.05,0,-.35),.12,'#FF8A3D')
@ik
def ops():
    q=.62
    kubus((-q,0,q),(.95,.32,.3),G_,.09);kubus((-q,-.004,q),(.3,.33,.95),G_,.09);kubus((q,0,q),(.95,.32,.3),R,.09)
    for s_ in(-1,1):kubus((-q,s_*.004,-q),(1.05,.32,.3),Y,.09,(0,s_*math.pi/4,0));cak((q,0,-q+s_*.33),.15,.3,Bi,.06)
    kubus((q,0,-q),(.95,.32,.24),Bi,.09)
@ik
def palet():
    a=[(C(t)*1.05*(1-.18*max(0,Sn(t*1.0+.9))**6),Sn(t)*.85) for t in[i/48*TAU for i in range(48)]];poly(a,.16,'#D9A05E',(0,0,0),.05,.6)
    cak((.45,-.09,-.42),.17,.02,'#7A4A1E',.005)
    for x,z,h in((-.6,.1,Bi),(-.35,.5,G_),(.1,.6,Y),(.55,.4,R),(-.45,-.35,PK),(0,-.1,W)):bola((x,-.1,z),(.17,.08,.15),h,.1)
    grup(lambda:(tab((0,0,.45),.055,1.3,KD),tab((0,0,-.25),.075,.2,AB),tab((0,0,-.47),.01,.3,R,bev=0,r2=.09)),(.55,-.35,.1),(.3,.55,0))
@ik
def penggaris():
    def f():
        kubus((0,0,0),(2.5,.14,.62),Y,.05)
        for k in range(17):q=.26 if k%4==0 else .15;kubus((-1.12+k*.14,-.075,.29-q/2),(.028,.02,q),D,.003)
        cak((-1.02,-.075,-.16),.075,.02,'#B07A10',.005)
    grup(f,(0,0,0),(0,-.72,0))
@ik
def perisai():tameng('#2F6FE0','#FFC93C',Y)
@ik
def persen():cak((0,0,0),1,.26,YD,.07,.2);cak((0,-.08,0),.84,.2,Bi,.03);T('%',0,0,1.25,W,-.22,.05)
@ik
def peta():
    for i in range(3):poly([(-.34,-.8),(.34,-.8),(.34,.8),(-.34,.8)],.05,('#F6E3B0','#EDD394')[i%2],((i-1)*.66,(.06 if i%2 else 0),0),.01,.9,(0,0,(.2 if i%2 else -.2)))
    for x,z in((-.7,.35),(-.5,.45)):tab((x,-.16,z),.2,.32,G_,r2=.01,bev=0)
    kurva([(-.8,-.14,-.5),(-.4,-.14,-.3),(-.3,-.14,.05),(.1,-.14,.0)],.05,Bi)
    for k in range(5):bola((.15+k*.13,-.13,.05+k*.08+.05*Sn(k*2)),.035,R)
    [kubus((.75,-.15+s_*.004,.5),(.36,.05,.09),R,.02,(0,s_*math.pi/4,0)) for s_ in(-1,1)];pohon(.5,-.15,-.62,.17)
@ik
def petir():poly([(.25,1.1),(-.62,-.12),(-.08,-.12),(-.3,-1.1),(.65,.25),(.1,.25),(.55,1.1)],.36,Y,bev=.08,r=.2)
@ik
def pizza():
    def potong(a0,a1,p,k):
        pt=[(0,0)]+bul(0,0,1,a0,a1,30);poly(pt,.12,'#FFD46B',p,.02,.6);poly([(0,0)]+bul(0,0,.86,a0,a1,30),.05,'#F2643D',(p[0],p[1]-.05,p[2]),.005,.7);poly([(0,0)]+bul(0,0,.8,a0,a1,30),.06,'#FFDA7A',(p[0],p[1]-.075,p[2]),.005,.6)
        kurva([(p[0]+C(a0+(a1-a0)*i/20)*.96,p[1],p[2]+Sn(a0+(a1-a0)*i/20)*.96) for i in range(21)],.1,'#D9913F',.8)
        for q,rr in k:cak((p[0]+C(q)*rr,p[1]-.11,p[2]+Sn(q)*rr),.14,.05,R,.02)
    d=math.radians;potong(d(25),d(325),(-.08,0,.05),[(d(t),r_) for t,r_ in((60,.55),(110,.6),(165,.55),(215,.6),(265,.55),(310,.6),(150,.2),(280,.2))]);potong(d(-32),d(22),(.14,-.05,-.02),[(d(-5),.6),(d(-15),.35)])
    for k in range(9):a=random.uniform(.6,5.4);bola((-.08+C(a)*.45,-.1,.05+Sn(a)*.42),.04,GD)
@ik
def planet():
    def f():
        bola((0,0,0),.72,'#F5B35A',.4)
        for z,h in((.3,'#FFD08A'),(0,'#E08F3A'),(-.3,'#FFD08A')):tab((0,0,z),(.725**2-z*z)**.5+.003,.12,h,bev=.0)
        o=torus((0,0,0),1.2,.13,'#FFE2A8');o.scale=(1,1,.18);o=torus((0,0,0),1.0,.05,'#D98F45');o.scale=(1,1,.3)
    grup(f,(0,0,0),(.32,-.4,0))
@ik
def rehal():
    buku('#1F8A4C',z=.35,s=.88,rx=.6)
    for sd in(-1,1):kubus((sd*.0,.0,-.4),(1.75,.75,.1),KD,.03,(0,sd*.72,0),.6);kubus((0,-.38+sd*.004,-.4),(1.75,.03,.13),KY,.02,(0,sd*.72,0),.6)
@ik
def robot_():robot('biru',(0,0,-1),-.0,1.12,tgn=(.2,.3),tgs=(0,2.3))
@ik
def segitiga():
    def br(a,b,q):
        kurva([(a[0],0,a[1]),((a[0]+b[0])/2,0,(a[1]+b[1])/2),(b[0],0,b[1])],q,'#6FC3FF',.12)
    poly([(-1.05,-.85),(1.05,-.85),(1.05,1.05)],.12,'#8FD2FF',(0,.03,0),.04,.12);poly([(-.05,-.42),(.62,-.42),(.62,.2)],.14,W,(0,0,0),.02,.5)
    for k in range(12):kubus((-.7+k*.14,-.05,-.76),(.025,.03,.15 if k%4 else .22),D,.003)
@ik
def sorak():
    def f():
        for k in range(5):tab((0,0,-.8+k*.26+.13),.1+k*.11,.26,(R,Y)[k%2],bev=.0,r2=.1+(k+1)*.11)
        torus((0,0,.5),.64,.05,Y)
    grup(f,(-.45,0,-.4),(0,.75,0));RR=random.Random(5)
    for k in range(22):
        a=RR.uniform(.15,1.5);q=RR.uniform(.7,1.7);p=(-.35+C(a)*q,RR.uniform(-.3,.3),-.3+Sn(a)*q);kubus(p,(.15,.05,.1),RR.choice([R,Y,Bi,G_,U,PK]),.01,(RR.random()*3,RR.random()*3,0))
    kurva([(.2,-.2,.2),(.4,-.2,.5),(.25,-.2,.75),(.55,-.2,1.0)],.04,Bi);kurva([(.35,-.2,.0),(.7,-.2,.1),(.85,-.2,-.1),(1.2,-.2,.1)],.04,PK)
@ik
def stopwatch():
    jamw(Bi);poly([(0,0)]+bul(0,0,.5,P2,P2-1.1,14),.03,R,(0,-.24,0),.004);kubus((.22,-.28,.12),(.05,.03,.5),D,.01,(0,1.1,0));cak((0,-.29,0),.07,.06,D);tab((0,0,1.0),.13,.26,AB);kubus((0,0,1.2),(.42,.3,.16),Bi,.06);kubus((.72,0,.76),(.2,.2,.24),R,.05,(0,.75,0))
@ik
def tabung():
    kc=mat('#CFEFFF',.04,tr=.9,coat=1)
    def labu():
        tab((0,0,-.4),.62,.8,'#4CD96A',bev=.06,r2=.36,ro=.1);o=tab((0,0,.12),.68,1.9,W,bev=0,r2=.68)
        bpy.data.objects.remove(o);o=tab((0,0,-.3),.72,1.1,W,bev=.08,r2=.24);o.data.materials[0]=kc;o=tab((0,0,.5),.22,.55,W,bev=.02);o.data.materials[0]=kc;torus((0,0,.78),.24,.05,'#E8F6FF')
        for p,q in(((-.2,-.3,-.25),.08),((.12,-.35,-.42),.1),((.05,-.1,.95),.09),((.2,-.1,1.15),.07)):bola(p,q,'#B6FFC4',.1)
    grup(labu,(-.4,-.15,-.05))
    kubus((.75,.2,-.25),(.85,.3,.1),KY,.03);kubus((.75,.2,-.85),(.95,.4,.1),KY,.03);[kubus((.75+x,.2,-.55),(.08,.3,.6),KD,.02) for x in(-.4,.4)]
    for x,h in((.56,U),(.94,Bi)):tab((x,.15,-.35),.12,.75,h,bev=.08,ro=.1);o=tab((x,.15,-.1),.14,1.25,W,bev=.09);o.data.materials[0]=kc
@ik
def tanaman():
    tab((0,0,-.7),.36,.7,'#D9743A',bev=.03,r2=.52,ro=.7);tab((0,0,-.32),.6,.2,'#E8874A',bev=.05,ro=.7);tab((0,0,-.22),.5,.04,'#5A3820',bev=0,ro=1);kurva([(0,0,-.25),(.04,0,.2),(0,0,.55)],.06,GD)
    for sd in(-1,1):o=bola((sd*.48,0,.75),(.56,.14,.3),G_ if sd>0 else '#5FD67A',rot=(0,-sd*.5,0));kurva([(sd*.05,-.12,.48),(sd*.45,-.15,.74),(sd*.85,-.1,.98)],.018,GD)
@ik
def teman():
    robot('koko',(-.72,0,-1),.5,1.05,tgn=(.2,2.6),siku=(.2,.2));robot('oyen',(.72,0,-1),-.5,1.05,tgn=(2.6,.2),siku=(.2,.2))
    for x,z,q in((0,1.05,.2),(-.4,1.2,.13),(.42,1.22,.13)):bola((x-q*.42,-.2,z),q*.55,PK);bola((x+q*.42,-.2,z),q*.55,PK);tab((x,-.2,z-q*.5),.005,q*1.0,PK,bev=0,r2=q*.85)
@ik
def teropong():
    grup(lambda:(tab((0,0,0),.2,1.1,Y,(0,P2,0),.03,ro=.25),tab((.75,0,0),.27,.5,'#F5B51F',(0,P2,0),.04,ro=.25),tab((-.7,0,0),.14,.5,D,(0,P2,0),.03),tab((1.0,0,0),.24,.03,'#8FD6FF',(0,P2,0),.005,ro=.05),torus((.5,0,0),.24,.04,KD,(0,P2,0))),(-.05,0,.45),(0,-.42,.35))
    bola((0,0,.15),.13,D)
    for a in(.5,2.6,4.7):kurva([(0,0,.12),(C(a)*.3,Sn(a)*.3,-.5),(C(a)*.6,Sn(a)*.6,-1.15)],.06,KD)
@ik
def tidur():
    o=kubus((0,0,-.35),(1.9,1.1,.62),'#8FC7FF',.28);o.modifiers.new('s','SUBSURF').render_levels=2;o.rotation_euler=(.25,0,0)
    for sx in(-1,1):
        for sy in(-1,1):bola((sx*.92,sy*.5,-.35-sy*-.12),.12,'#6FB2F5',.6)
    T('Z',.35,.55,.62,U,-.2,.06);T('Z',.8,.95,.42,PK,-.2,.05)
@ik
def timbangan():
    tab((0,0,-.95),.55,.14,YD,bev=.05);tab((0,0,-.1),.06,1.7,Y,ro=.2);bola((0,0,.85),.14,Y,.2);kubus((0,0,.62),(1.95,.1,.09),Y,.03,r=.2)
    for sd in(-1,1):
        x=sd*.92
        for q in(-.3,.3):kurva([(x,0,.6),(x+q*.5,0,.15),(x+q,0,-.28)],.014,AB)
        o=bola((x,0,-.3),(.38,.38,.16),Y,.2);bola((x,0,-.18),(.18,.18,.18),(R if sd<0 else Bi),.2)
@ik
def trofi_():trofi()
@ik
def wifi():
    bola((0,0,-.75),.24,Bi,.2)
    for r_,h in((.62,'#38C6F4'),(1.12,Bi),(1.62,BD)):kurva([(C(a)*r_,0,-.8+Sn(a)*r_) for a in[math.radians(45+i*6) for i in range(16)]],.15,h);[bola((C(math.radians(t))*r_,0,-.8+Sn(math.radians(t))*r_),.15,h) for t in(45,135)]
@ik
def chestXclosed():peti()
@ik
def chestXglow():peti(.12,glow=1)
@ik
def chestXempty():peti(1.75)
@ik
def chestXfull():peti(1.75,1)
@ik
def navXhome():
    kubus((0,0,-.45),(1.5,1.2,1.1),'#FFF1D6',.05,r=.7);poly([(-.75,.1),(.75,.1),(0,.8)],1.18,'#FFF1D6',bev=.01,r=.7)
    for sd in(-1,1):kubus((sd*.5,0,.5),(1.4,1.5,.17),R,.06,(0,sd*math.radians(43),0))
    kubus((.55,.1,.75),(.26,.26,.6),'#B8603A',.03);kubus((-.3,-.62,-.62),(.42,.1,.78),Bi,.05);bola((-.18,-.7,-.62),.045,Y);kubus((.36,-.62,-.4),(.44,.08,.44),W,.03);kubus((.36,-.65,-.4),(.34,.06,.34),'#7CCBFF',.02);cak((0,-.62,.25),.17,.08,'#7CCBFF')
    for x in(-.85,.85):[bola((x+dx,-.6,-.85+dz),q,G_,.8) for dx,dz,q in((0,0,.22),(.16,-.05,.16),(-.16,-.05,.16))]
@ik
def navXmodul():
    def f():
        kubus((0,-.2,0),(1.5,.09,2.0),'#14B8A6',.04);kubus((0,.2,0),(1.5,.09,2.0),'#14B8A6',.04);kubus((-.73,0,0),(.12,.46,2.0),'#0E8F81',.05);kubus((.03,0,0),(1.38,.34,1.86),'#FFF7E6',.02,r=.8)
        kubus((.08,-.255,.42),(.95,.03,.5),'#FFF7E6',.04);bintang((.08,-.29,.42),.19,Y,tb=.03);poly([(-.14,.3),(.14,.3),(.14,-.62),(0,-.44),(-.14,-.62)],.05,R,(.42,-.27,-.62),.01)
    grup(f,(0,0,0),(0,.12,-.32))
@ik
def navXgame():stik()
@ik
def navXleague():tameng()
@ik
def navXquest():sasaran()
@ik
def navXshop():
    poly([(-.78,-1),(.78,-1),(.9,.55),(-.9,.55)],.75,PK,bev=.07);[kurva([(-.38,y,.5),(-.36,y,1.05),(0,y,1.25),(.36,y,1.05),(.38,y,.5)],.055,'#C23A78') for y in(-.4,.4)]
    bintang((0,-.42,-.2),.42,Y,tb=.05)
@ik
def navXuser():orang()
@ik
def nXstar():bintang((0,0,0),1,Y,tb=.22,q=.56)
@ik
def nXsport():
    I['bola']()
@ik
def nXgame():stik('#FFFFFF')
@ik
def nXtest():trofi()
@ik
def nXplay():poly([(-.62,-.85),(.95,0),(-.62,.85)],.42,W,bev=.16)
@ik
def nXlab():
    poly([(-.22,.9),(.22,.9),(.22,.15),(.82,-.8),(.7,-1),(-.7,-1),(-.82,-.8),(-.22,.15)],.34,W,bev=.08);poly([(-.36,-.18),(.36,-.18),(.68,-.76),(.6,-.88),(-.6,-.88),(-.68,-.76)],.4,'#4CD96A',bev=.04);kubus((0,0,.95),(.66,.4,.15),W,.05)
    [bola((x,-.22,z),q,'#D9FFE0',.1) for x,z,q in((-.2,-.45,.08),(.15,-.6,.1),(.1,-.35,.06))]
def buat(n):
    global sl
    tetap={so,co}
    for o in list(bpy.data.objects):
        if o not in tetap:bpy.data.objects.remove(o)
    random.seed(4);sl.energy=2.7;sl.angle=.25;so.rotation_euler=(math.radians(42),math.radians(-10),math.radians(28));N['Background'].inputs[1].default_value=.75
    I[n]();bpy.context.view_layer.update()
    # kamera ortografik pas isi
    datar=n in('halo','hello','lambai');d=Vector((.0 if datar else .30,-1,.16 if datar else .34)).normalized();q=(-d).to_track_quat('-Z','Y');co.rotation_euler=q.to_euler();cam.type='ORTHO';M_=q.to_matrix().transposed()
    dg=bpy.context.evaluated_depsgraph_get();x0=z0=9;x1=z1=-9
    for o in bpy.data.objects:
        if o.type not in('MESH','CURVE','FONT'):continue
        e=o.evaluated_get(dg);me=e.to_mesh()
        for v in me.vertices:
            p=M_@(e.matrix_world@v.co);x0=min(x0,p.x);x1=max(x1,p.x);z0=min(z0,p.y);z1=max(z1,p.y)
        e.to_mesh_clear()
    cam.ortho_scale=max(x1-x0,z1-z0)*1.05;c=q@Vector(((x0+x1)/2,(z0+z1)/2,0));co.location=c+d*20
    a=q@Vector((-1,.6,1));lampu(tuple(c+a*4),tuple(c),4,260);
    S.render.filepath=f'/tmp/w/ikon/{n}.png';bpy.ops.render.render(write_still=True)
S.render.engine='CYCLES';S.cycles.samples=40;S.cycles.use_denoising=True;S.render.resolution_x=S.render.resolution_y=256;S.render.film_transparent=True;S.render.image_settings.color_mode='RGBA';S.view_settings.view_transform='Standard';S.view_settings.exposure=-.12
os.makedirs('/tmp/w/ikon',exist_ok=True)
for n in (DAFTAR or I):
    try:buat(n)
    except Exception as e:
        import traceback;print('GAGAL',n,traceback.format_exc()[-300:],flush=True)
