# ikon melayang di atas pulau jalur Belajar: bervolume, dilihat sedikit dari atas. pakai: pulau.py [nama...] -> /tmp/w/pl/<nama>.png
import sys;MAU=sys.argv[1:];sys.argv=['x']
_s=open('/tmp/bl/ikon.py').read();exec(_s[:_s.index("S.render.engine='CYCLES'")])
import os
for o in list(bpy.data.objects):bpy.data.objects.remove(o)
def gembung(luar,tebal,h,sub=3,r=.25,isi=.56,**k):   # bentuk pipih yang ditiup: tepi, cincin tengah, puncak
    n=len(luar);v=[(x,0,z) for x,z in luar]+[(x*isi,-tebal*.80,z*isi) for x,z in luar]+[(x*isi,tebal*.80,z*isi) for x,z in luar]+[(0,-tebal,0),(0,tebal,0)];f=[]
    for i in range(n):
        j=(i+1)%n;f+=[(i,j,n+j,n+i),(j,i,2*n+i,2*n+j),(n+i,n+j,3*n),(2*n+j,2*n+i,3*n+1)]
    m=bpy.data.meshes.new('g');m.from_pydata(v,[],f);o=bpy.data.objects.new('g',m);S.collection.objects.link(o)
    import bmesh
    b=bmesh.new();b.from_mesh(m);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(m);b.free();return fin(o,mat(h,r,coat=.6,**k),0,True,sub)
def star():
    L=[]
    for i in range(10):
        a=P2+i*TAU/10;q=1.72 if i%2==0 else .90;L.append((C(a)*q,Sn(a)*q))
    P=[]
    for i in range(10):   # ujung ditumpulkan
        x,z=L[i];
        if i%2==0:
            a=P2+i*TAU/10
            for d in(-.13,.13):P.append((x*.95-Sn(a)*d,z*.95+C(a)*d))
        else:P.append((x,z))
    gembung(P,.70,'#FFC21F',3,.22,.50)
def play():   # segitiga putar gemuk (bukan kotak merah, supaya tidak mirip logo mana pun)
    P=[]
    for a0,(x,z) in ((P2*1.333,(-.62,.86)),(0,(1.02,0)),(-P2*1.333,(-.62,-.86))):
        for d in(.8,.27,-.27,-.8):P.append((x+C(a0+d)*.40,z+Sn(a0+d)*.40))
    gembung(P,.60,'#FF6B1A',3,.2,.60)
def lab():
    tab((0,0,-.62),1.02,.86,'#35C759',bev=.13,r2=.62,ro=.12);tab((0,0,.10),.61,.62,'#D9F1FF',bev=.0,r2=.33,ro=.08);tab((0,0,.70),.33,.70,'#E6F6FF',bev=.02,ro=.08);torus((0,0,1.06),.35,.095,W,ro=.2)
    tab((0,0,-.20),.63,.06,'#7BE495',bev=.02,ro=.1);bola((-.42,-.66,-.55),.13,'#B6F5C5',.1);bola((.18,-.78,-.72),.17,'#B6F5C5',.1);bola((.45,-.62,-.42),.09,'#B6F5C5',.1);bola((.06,-.05,1.36),.14,'#8CEBA3',.1);bola((.26,0,1.66),.09,'#8CEBA3',.1)
def game():
    grup(lambda:(stik('#8B5CF6'),bola((0,.10,-.02),(.90,.36,.46),'#6A3FD6')),(0,0,0),(0,0,0),1.28)
def test():grup(lambda:trofi('#FFC21F'),(0,0,-.25),(0,0,0),1.18)
def sport():
    P=(1+5**.5)/2;V=[Vector(p).normalized() for p in [(0,s,t*P) for s in(-1,1) for t in(-1,1)]+[(s,t*P,0) for s in(-1,1) for t in(-1,1)]+[(t*P,0,s) for s in(-1,1) for t in(-1,1)]]
    def f():
        R_=1.18;bola((0,0,0),R_,'#FFFFFF',.28)
        E=[(a,b) for i,a in enumerate(V) for b in V[i+1:] if (a-b).length<1.1]
        for p in V:
            N=sorted([q for q in V if .1<(q-p).length<1.1],key=lambda q:0);u=(N[0]-p*N[0].dot(p)).normalized();w=p.cross(u);N.sort(key=lambda q:math.atan2(q.dot(w),q.dot(u)));K=[(p*2+q).normalized() for q in N]
            v=[p*R_*1.012];n=5;ring=4;fc=[]
            for r in range(1,ring+1):
                for i in range(n):
                    for j in range(4):v.append((p*(1-r/ring)+(K[i]*(1-j/4)+K[(i+1)%n]*(j/4))*(r/ring)).normalized()*R_*(1.012 if r<ring else 1.0))
            m_=n*4
            for i in range(m_):fc.append((0,1+i,1+(i+1)%m_))
            for r in range(ring-1):
                for i in range(m_):a=1+r*m_;fc.append((a+i,a+m_+i,a+m_+(i+1)%m_,a+(i+1)%m_))
            me=bpy.data.meshes.new('s');me.from_pydata([tuple(q) for q in v],[],fc);o=bpy.data.objects.new('s',me);S.collection.objects.link(o)
            import bmesh
            b=bmesh.new();b.from_mesh(me);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(me);b.free();fin(o,mat('#23304F',.3))
        for a,b in E:
            s,e=(a*2+b).normalized(),(a+b*2).normalized();kurva([tuple((s*(1-t/6)+e*(t/6)).normalized()*R_*1.0) for t in range(7)],.018,'#8A94AE',.6)
    grup(f,(0,0,0),(.35,.25,.3))
def peti0():grup(lambda:peti(0,0),(0,0,.12),(0,0,0),1.12)
def peti1():grup(lambda:peti(1.15,1),(0,-.1,-.05),(0,0,0),1.02)
D_=dict(star=(star,(0,0,-.42)),play=(play,(0,0,-.42)),lab=(lab,(0,0,.3)),game=(game,(.10,0,-.42)),test=(test,(0,0,-.35)),sport=(sport,(0,0,0)),chest=(peti0,(0,0,-.5)),chestOpen=(peti1,(0,0,-.5)))
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;cam.lens=70;el=math.radians(20);co.location=(0,-C(el)*7.6,Sn(el)*7.6);co.rotation_euler=(Vector((0,0,0))-co.location).to_track_quat('-Z','Y').to_euler()
def lm(p,e,uk,c=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.energy=e;l.size=uk;l.color=c;o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(-Vector(p)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o)
lm((-3.2,-4.2,5.6),560,2.2,(1,.97,.92));lm((4.2,-3.0,1.2),120,3,(.8,.9,1));lm((0,4.5,4.0),380,2.5);lm((-1,-2.5,-4),40,4,(.75,.95,1))
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.85,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.42
S.render.engine='CYCLES';S.cycles.samples=64;S.cycles.use_denoising=True;S.render.resolution_x=S.render.resolution_y=360;S.render.film_transparent=True;S.render.image_settings.color_mode='RGBA';S.view_settings.view_transform='Standard';S.view_settings.exposure=-.62
tetap=set(bpy.data.objects);os.makedirs('/tmp/w/pl',exist_ok=True)
for n,(f,r) in D_.items():
    if MAU and n not in MAU:continue
    for o in set(bpy.data.objects)-tetap:bpy.data.objects.remove(o)
    grup(f,(0,0,0),r);S.render.filepath=f'/tmp/w/pl/{n}.png';bpy.ops.render.render(write_still=True)
