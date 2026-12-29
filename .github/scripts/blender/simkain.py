# Simulasi kain: tiap pakaian jatuh & berkerut oleh gravitasi di atas badan; lipatan halus dipanggang ke peta normal -> o/sim.npz + o/nm_*.png
CTX={};exec(open('/tmp/bl/atlet.py').read())
from bpy_extras import anim_utils
A_=np.load('/tmp/bl/o/asli.npz');Lm=np.load('/tmp/bl/o/lemari.npz');At=np.load('/tmp/bl/o/atlet.npz');HASIL={}
import mathutils as mu
pilih=os.environ.get('PILIH','').split() if 'os' in globals() else []
import os;pilih=os.environ.get('PILIH','').split()
def las(v):
    q=np.round(v*20000).astype(int);_,a,b=np.unique(q,axis=0,return_index=True,return_inverse=True);return a,b.ravel()
def lengan_turun(jk,p,w,der=36):
    J=CTX[jk]['J'];o=p.copy()
    for s,g in(('L',1),('R',-1)):
        c=J['lengan'+s];a=math.radians(der)*g*-1;k=w[:,[JN.index(x+s) for x in('lengan','hasta','tangan')]].sum(1)[:,None];d=p-c;R=np.c_[d[:,0]*math.cos(a)-d[:,1]*math.sin(a),d[:,0]*math.sin(a)+d[:,1]*math.cos(a),d[:,2]]+c;o=o+(R-p)*k
    return o
def rapat(jk,w,x=.092):
    # kaki dirapatkan seperti berdiri: matriks per titik (A,t)
    J=CTX[jk]['J'];A=np.repeat(np.eye(3)[None],len(w),0);t=np.zeros((len(w),3))
    for s,g in(('L',1),('R',-1)):
        c=J['paha'+s];k=J['kaki'+s];a=-g*(math.atan2(abs(k[0])-abs(c[0]),c[1]-k[1])-math.atan2(x-abs(c[0]),c[1]-k[1]));R=np.array([[math.cos(a),-math.sin(a),0],[math.sin(a),math.cos(a),0],[0,0,1]]);q=w[:,[JN.index(n+s) for n in('paha','betis','kaki','jari')]].sum(1);A+=q[:,None,None]*(R-np.eye(3));t+=q[:,None]*(c-R@c)
    return A,t
def pakaiM(M,v):return np.einsum('nij,nj->ni',M[0],v)+M[1]
Bl=lambda v:np.c_[v[:,0],-v[:,2],v[:,1]];iB=lambda v:np.c_[v[:,0],v[:,2],-v[:,1]]
def sim(jk,nm,v,f,uv,pin,kol,shrink=-.05,bend=.4,frames=46,sub=1,mass=.25,tens=12,jarak=.0035,kend=.9,balik=None):
    """v: titik (boleh terbelah di jahitan UV), f: segitiga, uv: per titik, pin: 0..1 per titik, kol: [(v,f)] penabrak"""
    S,_=reset();S.frame_start=1;S.frame_end=frames;a,b=las(v);vw=v[a];fw=b[f];ok=(fw[:,0]!=fw[:,1])&(fw[:,1]!=fw[:,2])&(fw[:,0]!=fw[:,2]);fw=fw[ok];fu=f[ok]
    for i,(kv,kf) in enumerate(kol):
        o=mesh('kol%d'%i,Bl(kv),kf);o.modifiers.new('c','COLLISION');o.collision.thickness_outer=jarak;o.collision.thickness_inner=.02;o.collision.cloth_friction=8;o.collision.damping=.6;o.hide_render=True
    def badan(nama):
        o=mesh(nama,Bl(vw),fw.tolist());u=o.data.uv_layers.new(name='uv');u.data.foreach_set('uv',np.c_[uv[fu.ravel()][:,0],1-uv[fu.ravel()][:,1]].astype('f4').ravel());return o
    hi=badan('hi');g=hi.vertex_groups.new(name='pin');pw=np.zeros(len(vw));np.maximum.at(pw,b,pin)
    for i in np.where(pw>.01)[0]:g.add([int(i)],float(pw[i]),'REPLACE')
    m=hi.modifiers.new('s','SUBSURF');m.subdivision_type='SIMPLE' if sub<2 else 'CATMULL_CLARK';m.levels=sub;m.render_levels=sub
    c=hi.modifiers.new('k','CLOTH');q=c.settings;q.quality=7;q.mass=mass;q.tension_stiffness=tens;q.compression_stiffness=tens;q.shear_stiffness=tens*.6;q.bending_stiffness=bend;q.tension_damping=6;q.compression_damping=6;q.shear_damping=6;q.air_damping=2;q.vertex_group_mass='pin';q.pin_stiffness=1;q.shrink_min=shrink;q.shrink_max=shrink
    c.collision_settings.collision_quality=3;c.collision_settings.distance_min=jarak;c.collision_settings.use_self_collision=False;c.point_cache.frame_start=1;c.point_cache.frame_end=frames
    t=time.time()
    for fr in range(1,frames+1):S.frame_set(fr)
    dg=bpy.context.evaluated_depsgraph_get();ev=hi.evaluated_get(dg);me=bpy.data.meshes.new_from_object(ev);hv=np.empty(len(me.vertices)*3);me.vertices.foreach_get('co',hv);hv=hv.reshape(-1,3);hi.modifiers.clear();hd=bpy.data.objects.new('hd',me);bpy.context.collection.objects.link(hd);bpy.data.objects.remove(hi)
    geser=np.linalg.norm(hv[:len(vw)]-Bl(vw),axis=1);me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));sb=hd.modifiers.new('s','SUBSURF');sb.levels=1;sb.render_levels=1
    # titik ringan mengikuti hasil simulasi yang sedikit dihaluskan
    lv=hv[:len(vw)];lv=lv+.35*(smooth(lv,fw.tolist(),2,.5)-lv);lo=mesh('lo',lv,fw.tolist());u=lo.data.uv_layers.new(name='uv');u.data.foreach_set('uv',np.c_[uv[fu.ravel()][:,0],1-uv[fu.ravel()][:,1]].astype('f4').ravel())
    mt=bpy.data.materials.new('n');mt.use_nodes=True;im=bpy.data.images.new('n',1024,1024,float_buffer=False);im.colorspace_settings.name='Non-Color';nd=mt.node_tree.nodes.new('ShaderNodeTexImage');nd.image=im;mt.node_tree.nodes.active=nd;lo.data.materials.append(mt)
    S.cycles.samples=4;bpy.ops.object.select_all(action='DESELECT');hd.hide_render=False;hd.select_set(True);lo.select_set(True);bpy.context.view_layer.objects.active=lo;R=S.render.bake;R.use_selected_to_active=True;R.cage_extrusion=.012;R.max_ray_distance=.03;R.margin=10;R.normal_space='TANGENT'
    bpy.ops.object.bake(type='NORMAL',use_selected_to_active=True,cage_extrusion=.012,max_ray_distance=.03,margin=10);im.filepath_raw=f'/tmp/bl/o/nm_{jk}_{nm}.png';im.file_format='PNG';im.save()
    nv=iB(lv)[b]
    if balik is not None:nv=np.einsum('nij,nj->ni',np.linalg.inv(balik[0]),nv-balik[1])
    print('SIM',jk,nm,len(vw),'->',len(hv),'geser maks %.3f rata %.3f'%(geser.max(),geser.mean()),round(time.time()-t),'dtk',flush=True)
    HASIL[f'{jk}_{nm}_v']=nv;HASIL[f'{jk}_{nm}_u']=uv;HASIL[f'{jk}_{nm}_i']=f.ravel()
    np.savez('/tmp/bl/o/sim'+os.environ.get('NAMA','')+'.npz',**HASIL)
def kisi(v,kol,baris,tutup,vmax=1.):
    """kisi teratur -> uv; tutup: tabung (kolom terakhir digandakan)"""
    i=np.arange(baris*kol);r=i//kol;k=i%kol
    if not tutup:return v,np.c_[k/(kol-1),r/(baris-1)*vmax],np.arange(len(v)),kol
    ix=np.arange(baris*kol).reshape(baris,kol);ix=np.c_[ix,ix[:,:1]].ravel();n=kol+1;j=np.arange(len(ix));return v[ix],np.c_[(j%n)/(n-1),(j//n)/(baris-1)*vmax],ix,n
def segi(baris,n):
    q=[]
    for i in range(baris-1):
        for j in range(n-1):a=i*n+j;q+=[[a,a+n,a+n+1],[a,a+n+1,a+1]]
    return np.array(q)
def jalan(jk):
    C=CTX[jk];V=C['V'];B=C['B'];J=C['J'];n=J['leher'];yh=J['pinggul'][1];D_=lambda s,k:s[f'{jk}_{k}_v'];wr=lambda s,k:(lambda w:w)(np.array([np.bincount(a,b,minlength=len(JN)) for a,b in zip(s[f'{jk}_{k}_j'],s[f'{jk}_{k}_w'])]))
    leher=lambda v:ss(n[1]-.055,n[1]-.02,v[:,1])*(np.abs(v[:,0])<.13)
    def manset(v):
        o=np.zeros(len(v))
        for s in'LR':
            a=J['tangan'+s];d=J['hasta'+s]-a;d/=np.linalg.norm(d);t=(v-a)@d;o=np.maximum(o,(np.linalg.norm(v-a,axis=1)<.15)*ss(.07,.03,t))
        return o
    badan=[(V,B)];mau=lambda k:not pilih or jk+'_'+k in pilih
    P=jk=='P'
    for k,sh,bd in((('kaos',-.055,.10),('kemeja',-.07,.10),('hoodie',-.065,.30),('jaket',-.025,1.5)) if not P else (('sweter',-.06,.18),('kemeja',-.07,.10),('hoodie',-.065,.30),('jaket',-.025,1.5))):
        if not mau(k):continue
        v=A_[f'{jk}_{k}_v'];pin=np.maximum(leher(v),manset(v) if k!='kaos' else 0);
        if k=='jaket':pin=np.maximum(pin,.35*ss(n[1]-.16,n[1]-.05,v[:,1]))
        sim(jk,k,v,A_[f'{jk}_{k}_i'].reshape(-1,3),A_[f'{jk}_{k}_u'],pin,badan,sh,bd,44,3 if k=='kaos' else 2)
    if mau('jins'):
        v=A_[f'{jk}_jins_v'];t=v[:,1].max();b_=v[:,1].min();pin=np.maximum(ss(t-.06,t-.02,v[:,1]),ss(b_+.035,b_+.01,v[:,1])*.9);sim(jk,'jins',v,A_[f'{jk}_jins_i'].reshape(-1,3),A_[f'{jk}_jins_u'],pin,badan,-.06,.5,40,3)
    for k in(('sarung',) if not P else('rok','gamis')):
        if not mau(k):continue
        v=Lm[f'{jk}_{k}_v'];y=v[:,1];kol=int(np.argmax(np.abs(np.diff(y))>.004)+1);kol=72 if len(v)%72==0 and kol<8 else kol;br=len(v)//kol;print(k,'kisi',br,kol)
        v2,uv,ix,nn=kisi(v,kol,br,True);t=v[:,1].max();wg=wr(Lm,k)[ix];Mg=rapat(jk,wg);kb_=[(pakaiM(rapat(jk,W),V),B)];sim(jk,k,pakaiM(Mg,v2),segi(br,nn),uv,ss(t-.07,t-.03,v2[:,1]),kb_,-.05 if k!='sarung' else -.03,.10,64,2,balik=Mg);HASIL[f'{jk}_{k}_ix']=ix
    if P:
        sw=lambda k:(lengan_turun(jk,A_[f'P_{k}_v'],wr(A_,k)),A_[f'P_{k}_i'].reshape(-1,3).tolist());K=[(lengan_turun(jk,V,W),B),sw('sweter')];kp=(A_['P_kepala2_v'],A_['P_kepala2_i'].reshape(-1,3).tolist())
        for k in('hijab','h_panjang','h_sport','h_pashmina'):
            if not mau(k):continue
            s=At if k=='hijab' else Lm;v=s[f'P_{k}_v'];n0=3445;v0=v[:n0];_,uv,ix,_=kisi(v0,65,53,False,.86 if len(v)>n0 else 1.);f=segi(53,65);r=np.arange(n0)//65;j=np.arange(n0)%65;tp=np.minimum(j,64-j)
            pin=np.maximum(ss(n[1]+.045,n[1]+.085,v0[:,1]),(tp<2)*ss(n[1]-.02,n[1]+.0,v0[:,1])*1.)
            if len(v)>n0:
                m=len(v)-n0;br=m//9;i=np.arange(m);uv=np.r_[uv,np.c_[(i//9)/(br-1),.90+.09*(i%9)/8]];f=np.r_[f,segi(br,9)+n0];pin=np.r_[pin,(i//9<2)*1.]
            sim(jk,k,v,f,uv,pin,[kp]+K,-.06 if k!='h_sport' else -.02,.05 if k!='h_sport' else .3,60,1,.2);HASIL[f'P_{k}_ix']=np.arange(len(v))
for jk in os.environ.get('JK','LP'):jalan(jk)
np.savez('/tmp/bl/o/sim'+os.environ.get('NAMA','')+'.npz',**HASIL)
