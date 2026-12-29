import json,struct,numpy as np,io
def buka(f):
    d=open(f,'rb').read();n=struct.unpack('<I',d[12:16])[0];j=json.loads(d[20:20+n]);b=d[20+n+8:];T={5120:'<i1',5121:'<u1',5122:'<i2',5123:'<u2',5125:'<u4',5126:'<f4'};C={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
    def acc(i):
        a=j['accessors'][i];c=C[a['type']];v=j['bufferViews'][a['bufferView']];dt=np.dtype(T[a['componentType']]);o=v.get('byteOffset',0)+a.get('byteOffset',0);st=v.get('byteStride') or c*dt.itemsize;raw=np.frombuffer(b,'u1',count=(a['count']-1)*st+c*dt.itemsize,offset=o);ix=np.arange(a['count'])[:,None]*st+np.arange(c*dt.itemsize)[None];x=raw[ix].copy().view(dt).reshape(a['count'],c)
        if a.get('normalized'):x=x.astype(float)/np.iinfo(dt).max
        return x
    M={}
    for m in j['meshes']:
        p=m['primitives'][0];A=p['attributes'];mt=j['materials'][p['material']];e={'v':acc(A['POSITION']).astype(float),'uv':acc(A['TEXCOORD_0']).astype(float),'f':acc(p['indices']).reshape(-1,3).astype(int),'n':acc(A['NORMAL']).astype(float),'mat':mt};M.setdefault(m['name'],e)
    I={i.get('name'):b[j['bufferViews'][i['bufferView']].get('byteOffset',0):][:j['bufferViews'][i['bufferView']]['byteLength']] for i in j.get('images',[])}
    return M,I,j
