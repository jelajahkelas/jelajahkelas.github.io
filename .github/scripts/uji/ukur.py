# ukur.py [id,id] : tinggi terendah tiap bagian tubuh (cm) per fase, dari titik kulit/pakaian sesungguhnya
import sys,json
from playwright.sync_api import sync_playwright as P
ids=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='semua' else None;N=int(sys.argv[2]) if len(sys.argv)>2 else 12
JS="""async([ids,o,N])=>{await import('./avatar3d.js?v=5');const b=await AVATAR3D.olahraga(o);await new Promise(r=>setTimeout(r,800));ids=ids||GERAK3D.daftar();const T=b.T,nm=Object.keys(T.B),out={};const V=T.root.position.constructor;
for(const id of ids){out[id]=[];for(let f=0;f<N;f++){await GERAK3D._bingkai(id,f/N,{figur:()=>Promise.resolve(b)},64,64,0);T.root.updateMatrixWorld(true);const m={};const v=new V();
 for(const k in b.M){const q=b.M[k];if(!q.visible||!['tangan2','kepala2','jins','sepatu2','kaos','sweter','lengan2'].includes(k))continue;q.skeleton.update();const p=q.geometry.attributes.position,si=q.geometry.attributes.skinIndex,sw=q.geometry.attributes.skinWeight;for(let i=0;i<p.count;i+=3){v.fromBufferAttribute(p,i);q.applyBoneTransform(i,v);let j=0,mx=-1;for(let c=0;c<4;c++){const w=sw.getComponent(i,c);if(w>mx){mx=w;j=si.getComponent(i,c)}}const n=nm[j];if(!(n in m)||v.y<m[n])m[n]=v.y}}
 out[id].push(m)}}return out}"""
CF={'L':dict(jk='L',body='sedang',hair='pendek',shirt='kaos',bw='celana',acc='',mt='polos',pose='santai',cRambut='#27406F',cBaju='#26BF66',cBawah='#24262C',cKulit='#D08B5B',gfx='roket',cSepatu='#E9ECEF')};CF['P']=dict(CF['L'],jk='P',hair='hijab')
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();pg.goto('http://localhost:8770/vidtest.html')
    for jk in(sys.argv[3] if len(sys.argv)>3 else 'L'):
        R=pg.evaluate(JS,[ids,CF[jk],N])
        G={'kakiL':['kakiL','jariL'],'kakiR':['kakiR','jariR'],'tgnL':['tanganL'],'tgnR':['tanganR'],'hastL':['hastaL'],'hastR':['hastaR'],'lutL':['betisL'],'lutR':['betisR'],'pahL':['pahaL'],'pant':['pinggul'],'prt':['perut'],'dada':['dada','bahuL','bahuR'],'kpl':['kepala','leher']}
        for id,F in R.items():
            print('==',jk,id)
            for g,bn in G.items():print('  %-6s'%g,' '.join('%5.1f'%(100*min([m[x] for x in bn if x in m] or [9])) for m in F))
