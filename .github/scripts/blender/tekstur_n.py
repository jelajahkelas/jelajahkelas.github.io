# peta relief hasil simulasi (+ jahitan asli untuk jaket & jins) -> lib/av/n_*.webp
import sys,glob,os,numpy as np;from PIL import Image,ImageFilter
sys.path.insert(0,'/tmp/bl');from glb import buka;import io
O=sys.argv[1];tot=0
for f in sorted(glob.glob('/tmp/bl/o/nm_*.png')):
    n=os.path.basename(f)[3:-4];a=np.array(Image.open(f).convert('RGB'),float)/127.5-1;xy=a[...,:2];mg=np.hypot(xy[...,0],xy[...,1]);bad=(mg>.80)|(a[...,2]<.35)
    bm=np.array(Image.fromarray((bad*255).astype('u1')).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(4)),float)/255;xy=xy*(1-np.clip(bm*1.5,0,1))[...,None]
    if n[2:] in('jaket','jins'):
        g=n[2:].replace('jaket','jacket').replace('jins','jeans');d=np.array(Image.open(io.BytesIO(buka(f'/tmp/bl/glb/clothing_{g}.glb')[1][f'cloth_{g}_normal'])).convert('RGB').resize(a.shape[1::-1]),float)/127.5-1;xy=xy+d[...,:2]*.9
    z=np.sqrt(np.clip(1-(xy**2).sum(-1),.05,1));o=np.dstack([xy,z]);im=Image.fromarray(np.clip((o+1)*127.5,0,255).round().astype('u1')).resize((512,512),Image.LANCZOS);p=f'{O}/n_{n}.webp';im.save(p,quality=72,method=6);tot+=os.path.getsize(p)
for x in('jaket_n','jins_n','kaos_n'):
    if os.path.exists(f'{O}/{x}.webp'):os.remove(f'{O}/{x}.webp')
print('peta relief',tot//1024,'KB')
