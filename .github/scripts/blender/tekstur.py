# tekstur nyata -> lib/av/*.webp (diperkecil, wajah & badan yang tidak dipakai dihapus)
import sys;sys.path.insert(0,'/tmp/bl')
from glb import buka;from PIL import Image,ImageDraw,ImageFilter;import io,os,numpy as np
O=sys.argv[1];os.makedirs(O,exist_ok=True);G='/tmp/bl/glb/';Z=np.load('/tmp/bl/o/asli.npz')
def im(f,k):return Image.open(io.BytesIO(buka(G+f+'.glb')[1][k]))
def simpan(a,n,mx,q=80):
    s=mx/max(a.size);a=a.resize((round(a.width*s/4)*4,round(a.height*s/4)*4),Image.LANCZOS) if s<1 else a;a.save(f'{O}/{n}.webp',quality=q,method=6);print(n,a.size,os.path.getsize(f'{O}/{n}.webp')//1024,'KB')
# kulit
A=im('base_body','skin_albedo').convert('RGB');N=im('base_body','skin_normal').convert('RGB').resize(A.size);w=A.width
def masker(nm,f=None):
    m=Image.new('L',A.size,0);d=ImageDraw.Draw(m)
    for jk in('L','P'):
        k=f'{jk}_{nm}'
        if k+'_u' not in Z:continue
        u=Z[k+'_u'];t=Z[k+'_i'].reshape(-1,3);mm=Z[k+'_m'] if f else None
        for q in t:
            if np.ptp(u[q],0).max()>.2:continue
            v=int(255*mm[q].mean()) if f else 255
            d.polygon([tuple(p*w) for p in u[q]],fill=v,outline=v)
    return m
pk=Image.new('L',A.size,0)
for n in('kepala2','tangan2','lengan2'):pk=Image.fromarray(np.maximum(np.array(pk),np.array(masker(n))))
wj=masker('kepala2',1).filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.GaussianBlur(14));pk=pk.filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.GaussianBlur(6))
a=np.array(A,float);k=np.clip(np.array(pk)/255*(1-np.clip(np.array(wj)/255*1.6,0,1)),0,1)[...,None];sel=(k[...,0]>.95);rata=np.median(a[sel],0);print('rata',rata);rng=np.random.default_rng(1);nz=np.array(Image.fromarray((rng.random((w,w))*255).astype('u1')).filter(ImageFilter.GaussianBlur(1.6)),float);nz=(nz-nz.mean())/nz.std()*1.6
sm=lambda b:np.array(Image.fromarray(np.clip(b,0,255).astype('u1')).filter(ImageFilter.GaussianBlur(2)),float)
# samakan warna dasar tiap daerah supaya leher, tangan & kepala menyatu
bl=np.array(A.filter(ImageFilter.GaussianBlur(60)),float);a2=a-(bl-rata)*.55;o=a2*k+(rata+nz[...,None])*(1-k);simpan(Image.fromarray(np.clip(o,0,255).astype('u1')),'kulit',1024,78)
nn=np.array(N,float);o=nn*k+np.array([128,128,255.])*(1-k);simpan(Image.fromarray(o.astype('u1')),'kulit_n',512,75)
# pakaian
t=im('clothing_tshirt','cloth_tshirt_albedo').convert('RGB');W,H=t.size;x=np.array(t,float);cx,cy,hx,hy=.575*W,.405*H,.085*W,.20*H;yy,xx=np.mgrid[0:H,0:W];m=np.clip((1.25-np.hypot((xx-cx)/hx,(yy-cy)/hy))/.25,0,1)[...,None];x=x*(1-m)+np.roll(x,int(.35*W),1)*m;simpan(Image.fromarray(x.astype('u1')),'kaos',640)
for f,n,mx in(('shirt','kemeja',512),('hoodie','hoodie',512),('jacket','jaket',768),('jeans','jins',768),('shoes','sepatu',640),('boots','bot',512)):
    simpan(Image.fromarray(np.maximum(np.array(im('clothing_'+f,f'cloth_{f}_albedo').convert('RGB')),112 if n=='jaket' else 0)),n,mx)
for f,n,mx in(('jacket','jaket_n',512),('jeans','jins_n',512),('shoes','sepatu_n',512),('tshirt','kaos_n',256)):simpan(im('clothing_'+f,f'cloth_{f}_normal').convert('RGB'),n,mx,75)
for f,n in(('short02','rb_pendek'),('short04','rb_cepak'),('afro01','rb_afro'),('long01','rb_panjang'),('ponytail01','rb_kuncir'),('bob02','rb_bob')):simpan(im('hair_'+f,'hair_'+f),n,512 if 'afro' in n else 640,60 if 'afro' in n else 74)
