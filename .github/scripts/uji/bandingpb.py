import sys,json;sys.path.insert(0,'/tmp/w')
from fuzz import HOOK
from playwright.sync_api import sync_playwright as P
JS="""()=>{const T=__T;window.__duoManual=true;const O={};const jl=(n,f)=>{for(let k=0;k<n;k++){f&&f(k);T.step(1/60)}};const S=(i,o)=>Object.assign(T.P[i].inp,{l:0,r:0,j:0,d:0},o);const pos=()=>[...T.P.map(p=>[Math.round(p.x),Math.round(p.y),p.ground]),...T.boxes.map(b=>['K',Math.round(b.x),Math.round(b.y)])];
for(const lv of [4,5,6,12,14,18,19,22,24,29]){T.load(lv-1,2);const b=T.boxes[0];O[lv]=[];S(0,{r:1});S(1,{r:1});jl(400);O[lv].push(pos());S(0,{});S(1,{});
 /* naik ke atas kotak lalu bertumpuk */const q=T.P;q[0].x=b.x-13;q[0].y=b.y;q[1].x=b.x-40;q[1].y=b.y;q.forEach(p=>{p.vx=p.vy=0});jl(20);S(0,{r:1});jl(1);S(0,{r:1,j:1});jl(26);S(0,{});jl(50);O[lv].push(pos());}
return O}"""
with P() as p:
    b=p.chromium.launch();R=[]
    for f in('/tmp/w/pb.pra.html','/home/claude/jelajahkelas.github.io/petualangan/index.html'):
        pg=b.new_page();h=open(f).read().replace("/* ====== mulai ====== */",HOOK+"/* mulai */",1)
        pg.route('**/petualangan/?*',(lambda h:lambda r:r.fulfill(body=h,content_type='text/html'))(h));pg.goto('http://localhost:8770/petualangan/?sx=L&local=1&g=5');pg.wait_for_timeout(1500);R.append(pg.evaluate(JS))
    for k in R[0]:print(k,'SAMA' if R[0][k]==R[1][k] else 'BEDA',R[0][k] if R[0][k]!=R[1][k] else '',R[1][k])
