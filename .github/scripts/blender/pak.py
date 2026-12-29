# gabung aset -> satu berkas biner (posisi 16-bit, warna 8-bit, tekstur webp)
import numpy as np,json,struct,io,sys
from PIL import Image
# python pak.py keluar.bin sumber.npz geo1,geo2 tex:lebar:tinggi:mutu,...
Z=np.load(sys.argv[2]);GL=sys.argv[3].split(',');TL=[t.split(':') for t in sys.argv[4].split(',') if t!='-'];H={'g':{},'t':{}};B=b''
def add(b):
    global B
    B+=b'\0'*((-len(B))%4);o=len(B);B+=b;return o
for n in GL:
    V=Z[n+'_v'];lo=V.min(0);sz=(V.max(0)-lo).max();q=np.round((V-lo)/sz*65535).astype('<u2');I=Z[n+'_i'].astype('<u2');e={'n':len(V),'o':lo.tolist(),'s':float(sz),'v':add(q.tobytes()),'i':[add(I.tobytes()),len(I)]}
    if n+'_u' in Z:e['u']=add(np.round(np.clip(Z[n+'_u'],0,1)*65535).astype('<u2').tobytes())
    if n+'_c' in Z:e['c']=add(np.round(np.clip(Z[n+'_c'],0,1)**(1/2.2)*255).astype('u1').tobytes())
    H['g'][n]=e
for n,w,q in[(t[0],(int(t[1]),int(t[2])),int(t[3])) for t in TL]:
    f=io.BytesIO();Image.open(f'/tmp/bl/o/{n}.png').convert('RGB').resize(w,Image.LANCZOS).save(f,'WEBP',quality=q,method=6);b=f.getvalue();H['t'][n]=[add(b),len(b)];print(n,len(b)//1024,'KB')
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*((-len(h))%4);open(sys.argv[1],'wb').write(struct.pack('<I',len(h))+h+B);print('total',(len(h)+len(B))//1024,'KB')
