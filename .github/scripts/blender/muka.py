# muka polos: permukaan luar kepala asli diambil dengan sinar, lekuk hidung/mulut/mata dihaluskan, tepi menyatu dengan rahang -> o/muka.npz
import sys;sys.argv=['x','none'];exec(open('/tmp/bl/aset.py').read())
import mathutils;from mathutils.bvhtree import BVHTree
A=np.load('/tmp/bl/o/asli.npz');O_={}
def ss(a,b,x):t=np.clip((np.asarray(x,float)-a)/(b-a),0,1);return t*t*(3-2*t)
for jk in'LP':
    v=A[f'{jk}_kepala2_v'];f=A[f'{jk}_kepala2_i'].reshape(-1,3);tp=v[:,1].max();H=.214 if jk=='L' else .197;dagu=tp-H;mk=v[v[:,1]>dagu];c=np.array([0,tp-.46*H,(mk[:,2].min()+mk[:,2].max())/2+.012]);bv=BVHTree.FromPolygons(v.tolist(),f.tolist())
    n1,n2=56,60;al=np.linspace(.42,2.62,n2+1);be=np.linspace(-1.5,1.5,n1+1);AL,BE=np.meshgrid(al,be,indexing='ij');Dr=np.dstack([np.sin(AL)*np.sin(BE),np.cos(AL),np.sin(AL)*np.cos(BE)]);Ra=np.full(AL.shape,np.nan)
    for i in range(n2+1):
        for k in range(n1+1):
            d=Dr[i,k];h=bv.ray_cast(mathutils.Vector(c+d*.35),mathutils.Vector(-d))
            if h[0] is not None and h[3]<.35:Ra[i,k]=.35-h[3]
    m=np.isnan(Ra);Ra[m]=np.nanmedian(Ra)
    P=c+Dr*Ra[...,None];w=ss(.12,.46,Dr[...,2])*ss(dagu-.002,dagu+.014,P[...,1])*(1-ss(.42,.66,Dr[...,1]))
    G=Ra.copy();
    for it in range(24):
        for lm in(.62,-.65):
            S=.25*(np.roll(G,1,0)+np.roll(G,-1,0)+np.roll(G,1,1)+np.roll(G,-1,1));G=np.where(w>.02,G+(S-G)*lm*np.clip(w*3,0,1),Ra)
    # simetris & sedikit membulat supaya pipi dan dagu tetap berisi
    G=.5*(G+G[:,::-1]);G=np.where(w>.02,G,Ra);G=Ra+(G-Ra)*ss(.25,.8,w);R=G+.0005*ss(.3,.9,w)-.0004*(1-ss(.02,.2,w));P=c+Dr*R[...,None];pv=P.reshape(-1,3);W=w.ravel()
    i=np.arange(n2*n1);a=i//n1*(n1+1)+i%n1;q=np.c_[a,a+n1+1,a+n1+2,a+1];q=q[W[q].max(1)>.02];F=np.r_[q[:,[0,1,2]],q[:,[0,2,3]]];u=np.unique(F);mp=-np.ones(len(pv),int);mp[u]=np.arange(len(u));pv=pv[u];F=mp[F]
    # titik kepala lama yang pasti tertutup
    d=v-c;r=np.linalg.norm(d,axis=1);d/=r[:,None]+1e-9;ia=(np.arccos(np.clip(d[:,1],-1,1))-al[0])/(al[-1]-al[0])*n2;ib=(np.arctan2(d[:,0],d[:,2])-be[0])/(be[-1]-be[0])*n1;ok=(ia>0)&(ia<n2)&(ib>0)&(ib<n1)&(d[:,2]>0);bu=np.zeros(len(v));bu[ok]=w[np.clip(ia[ok].round().astype(int),0,n2),np.clip(ib[ok].round().astype(int),0,n1)]
    O_[jk+'_buang']=bu;i0=np.argmin(np.linalg.norm(v-(c+np.array([0,.0,.10])),axis=1));n=len(pv);O_[jk+'_v']=pv;O_[jk+'_i']=F.ravel();O_[jk+'_u']=np.repeat(A[f'{jk}_kepala2_u'][i0][None],n,0);O_[jk+'_c']=np.full((n,3),.97);jj=np.zeros((n,4),int);jj[:]=[4,3,0,1];ww=np.zeros((n,4));k_=ss(dagu-.02,dagu+.025,pv[:,1]);ww[:,0]=k_;ww[:,1]=1-k_;O_[jk+'_j']=jj;O_[jk+'_w']=ww;print('muka',jk,n,len(F),'bolong',m.sum())
np.savez('/tmp/bl/o/muka.npz',**O_)
