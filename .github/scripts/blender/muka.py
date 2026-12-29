# selubung muka polos yang mulus (menutup bekas hidung/mulut) -> o/muka.npz
CTX={};exec(open('/tmp/bl/atlet.py').read())
O_={};A=np.load('/tmp/bl/o/asli.npz')
for jk in'LP':
    C=CTX[jk];c=C['c'];r=C['r'];nu,nv=C['nu'],C['nv'];yd=C['HV'][:,1].min();J=C['J'];yk=J['kepala'][1]
    r0=r.copy()
    for _ in range(4):r=.5*r+.125*(np.roll(r,1,1)+np.roll(r,-1,1)+np.r_[r[:1],r[:-1]]+np.r_[r[1:],r[-1:]])
    def rr(d,r=None,lin=False):
        r=r_ if r is None else r
        a=np.arccos(np.clip(d[:,1],-1,1))/math.pi*nv;b=(np.arctan2(d[:,0],d[:,2])%TAU2)/TAU2*nu;i=np.clip(a.astype(int),0,nv-1);fa=a-i;j=b.astype(int)%nu;fb=b-np.floor(b);g=lambda i,j:r[i,j%nu];return (g(i,j)*(1-fb)+g(i,j+1)*fb)*(1-fa)+(g(i+1,j)*(1-fb)+g(i+1,j+1)*fb)*fa
    r_=r
    n1,n2=44,40;d=[]
    for i in range(n2+1):
        a=.30+(math.pi*.93-.30)*i/n2
        for k in range(n1+1):b=-1.45+2.9*k/n1;d.append([math.sin(a)*math.sin(b),math.cos(a),math.sin(a)*math.cos(b)])
    d=np.array(d);R=rr(d);G=R.reshape(n2+1,n1+1)
    for _ in range(10):G[1:-1,1:-1]=.4*G[1:-1,1:-1]+.15*(G[2:,1:-1]+G[:-2,1:-1]+G[1:-1,2:]+G[1:-1,:-2])
    R=G.ravel();p0=c+d*rr(d)[:,None];m=ss(.10,.42,d[:,2])*ss(yd-.004,yd+.022,p0[:,1]);ats=1-ss(.30,.55,d[:,1]);R=np.maximum(R,rr(d,r0))
    R=R+.0022*ss(.25,.6,m)*ats-.0012*(1-ss(.15,.3,m))-.004*(1-ats);v=c+d*R[:,None]
    f=[]
    for i in range(n2):
        for k in range(n1):
            a=i*(n1+1)+k;q=[a,a+n1+1,a+n1+2,a+1]
            if m[q].mean()>.12 and d[q][:,1].mean()<.52:f+=[[q[0],q[1],q[2]],[q[0],q[2],q[3]]]
    f=np.array(f);u=np.unique(f);mp=-np.ones(len(v),int);mp[u]=np.arange(len(u));v=v[u];f=mp[f];kv=A[f'{jk}_kepala2_v'];km=A[f'{jk}_kepala2_m'];ku=A[f'{jk}_kepala2_u'];i0=np.argmin(((kv-(c+np.array([0,.0,.11])))**2).sum(1)+(km<.95)*9)
    w=np.zeros((len(v),len(JN)));k_=ss(yk-.03,yk+.02,v[:,1]);w[:,4]=k_;w[:,3]=1-k_;id_=np.argsort(-w,axis=1)[:,:4]
    O_[jk+'_v']=v;O_[jk+'_i']=f.ravel();O_[jk+'_u']=np.repeat(ku[i0][None],len(v),0);O_[jk+'_j']=id_;O_[jk+'_w']=np.take_along_axis(w,id_,1);O_[jk+'_c']=np.full((len(v),3),.97);print('muka',jk,len(v),len(f),ku[i0])
np.savez('/tmp/bl/o/muka.npz',**O_)
