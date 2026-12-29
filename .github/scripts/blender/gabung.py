# gabungkan hasil simulasi ke asli/lemari, AO dipanggang ulang, lalu simpan
exec(open('/tmp/bl/aset.py').read()) if 0 else None
import sys;sys.argv=['x','none'];exec(open('/tmp/bl/aset.py').read())
import os
S1={}
for j in'LP':S1.update(np.load(f'/tmp/bl/o/sim_{j}.npz'))
A=dict(np.load('/tmp/bl/o/asli.npz'));L=dict(np.load('/tmp/bl/o/lemari.npz'));At=np.load('/tmp/bl/o/atlet.npz')
for k in sorted({x[:-2] for x in S1 if x.endswith('_v')}):
    D=A if k+'_v' in A and k[2:] not in('rok','gamis','sarung') else L;v=S1[k+'_v'];src=At if k=='P_hijab' else D;ix=S1.get(k+'_ix');j_=src[k+'_j'];w_=src[k+'_w']
    if ix is not None:j_=j_[ix];w_=w_[ix]
    D[k+'_v']=v;D[k+'_i']=S1[k+'_i'];D[k+'_u']=S1[k+'_u'];D[k+'_j']=j_;D[k+'_w']=w_
    S,_=reset();mt=vmat();b=k[0]
    for o_,s_ in (('kepala2',A),('jins',A)):
        if o_!=k[2:] and not(b=='P' and o_=='jins'):pv=s_[f'{b}_{o_}_v'];mesh('d'+o_,np.c_[pv[:,0],-pv[:,2],pv[:,1]],s_[f'{b}_{o_}_i'].reshape(-1,3),np.ones((len(pv),3)),mt)
    o=mesh(k,np.c_[v[:,0],-v[:,2],v[:,1]],D[k+'_i'].reshape(-1,3),np.ones((len(v),3)),mt)
    if S.world.light_settings:S.world.light_settings.distance=.10
    simpan(k,o,None,True);c=OUT[k+'_c'];q=np.round(v*20000).astype(int);_,b_=np.unique(q,axis=0,return_inverse=True);b_=b_.ravel();m=np.bincount(b_,c[:,0])/np.bincount(b_);c=np.repeat(m[b_][:,None],3,1);D[k+'_c']=np.clip(.35+.65*c,0,1) if k[2:] in('hijab','h_panjang','h_sport','h_pashmina') else c
for b in 'LP':
    m=np.clip(A[b+'_kepala2_m']*2.5,0,1)[:,None];c=A[b+'_kepala2_c'];A[b+'_kepala2_c']=c*(1-m)+np.maximum(c,.96)*m
Mk=np.load('/tmp/bl/o/muka.npz')
for b in 'LP':
    # buang permukaan lama di bawah selubung muka supaya bekas mulut tidak tembus
    p=b+'_kepala2_';y=A[p+'v'][:,1];tp=y.max();Hh=.214 if b=='L' else .197;f=A[p+'i'].reshape(-1,3);mm=A[b+'_kepala2_m'][:len(y)];bu=(Mk[b+'_buang'][f].min(1)>.75)&(y[f].min(1)>tp-Hh+.024);A[p+'i']=f[~bu].ravel();print('buang',b,bu.sum())
hv=A['L_rb_cepak_v'];hf=A['L_rb_cepak_i'].reshape(-1,3);kz=A['L_kepala2_v'];kz=kz[kz[:,1]>kz[:,1].max()-.2];zc=(kz[:,2].min()+kz[:,2].max())/2;tp=kz[:,1].max();ps=hv[hf].mean(1);ok=~((ps[:,2]>zc+.035)&(ps[:,1]>tp-.112))
for x in 'vujwc':A['L_rb_bawah_'+x]=A['L_rb_cepak_'+x]
A['L_rb_bawah_i']=hf[ok].ravel()
for b in 'LP':
    p=b+'_kepala2_';n=len(A[p+'v']);A[p+'i']=np.r_[A[p+'i'],Mk[b+'_i']+n]
    for x in 'vujwc':A[p+x]=np.r_[A[p+x],Mk[b+'_'+x]]
np.savez('/tmp/bl/o/asli.npz' if 0 else '/tmp/bl/o/asli2.npz',**A)
for b in 'LP':
    for k in('kaca_bulat','kaca_kotak','kaca_hitam','lensa'):
        v=L[f'{b}_{k}_v'];v[:,2]+=.0075*np.clip((v[:,2]-.02)/.08,0,1);v[:,0]*=1.03
np.savez('/tmp/bl/o/lemari2.npz',**L)
