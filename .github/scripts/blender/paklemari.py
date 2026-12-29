# lemari.npz -> lib/lemariL.bin & lib/lemariP.bin (+gz)
import numpy as np,json,struct,sys,gzip
NM=sys.argv[2] if len(sys.argv)>2 else 'lemari';Z=np.load(f'/tmp/bl/o/{NM}2.npz');BUANG={'P':{'cepak'},'L':{'poni','belah','keriting','jabrik'}} if NM=='lemari' else {'P':{'bot'},'L':{'bot'}}
if NM=='lemari':BUANG['P']|={'r_panjang','r_kuncir','badanU','kerahP','tudung'};BUANG['L']|={'tudung'}
for jk in 'LP':
    H={'g':{}};B=b''
    def add(b):
        global B
        B+=b'\0'*((-len(B))%4);o=len(B);B+=b;return o
    for k in sorted({x[2:-2] for x in Z.files if x.startswith(jk+'_') and x.endswith('_v')}-BUANG[jk]):
        p=f'{jk}_{k}_';V=Z[p+'v'];lo=V.min(0);sz=(V.max(0)-lo).max();q=np.round((V-lo)/sz*65535).astype('<u2');I=Z[p+'i'].astype('<u2');c=np.round(np.clip(Z[p+'c'],0,1)**(1/2.2)*255).astype('u1');w=np.round(Z[p+'w']*255).astype(int);w[:,0]+=255-w.sum(1)
        H['g'][k]={'n':len(V),'o':lo.tolist(),'s':float(sz),'v':add(q.tobytes()),'i':[add(I.tobytes()),len(I)],'c':add(c.tobytes()),'j':add(Z[p+'j'].astype('u1').tobytes()),'w':add(w.astype('u1').tobytes())}
        if p+'u' in Z.files:H['g'][k]['u']=add(np.round(np.clip(Z[p+'u'],0,1)*65535).astype('<u2').tobytes())
    h=json.dumps(H,separators=(',',':')).encode();h+=b' '*((-len(h))%4);d=struct.pack('<I',len(h))+h+B;f=sys.argv[1]+'/'+NM+jk+'.bin';open(f,'wb').write(d);open(f+'.gz','wb').write(gzip.compress(d,9,mtime=0));print(jk,len(d)//1024,'KB gz',len(gzip.compress(d,9))//1024)
