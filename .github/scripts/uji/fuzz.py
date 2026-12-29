import sys,json
from playwright.sync_api import sync_playwright as P
HOOK="window.__T={get P(){return P},get boxes(){return boxes},get SOL(){return SOL},get BARS(){return BARS},get MOV(){return MOV},get door(){return door},get KEYS(){return KEYS},get dying(){return dying},get won(){return won},get cam(){return CAM},get view(){return VIEW},LEVELS,step,load(i,n){NPL=n;loadLevel(i);running=true;paused=false;quizOpen=false},unlock(){quizOpen=false;document.getElementById('pQuiz').hidden=true;unlockDoor()},solidsNear,ov,get run(){return running},set run(v){running=v},get quiz(){return quizOpen},closeq(){qClose()},restartLevel,draw,camStep,startLevel};\n"
JS="""({lv,n,dur,seed})=>{let s=seed;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};const T=__T;window.__duoManual=true;T.load(lv,n);const B={};const bug=(k,d)=>{(B[k]=B[k]||{n:0,c:d}).n++};let mati=0;
for(let f=0;f<dur*60;f++){T.P.forEach(p=>{if(rnd()<.05){const r=rnd();p.inp.l=r<.38?1:0;p.inp.r=r>.38&&r<.86?1:0}p.inp.j=rnd()<.06?1:(rnd()<.3?0:p.inp.j)});
 if(T.quiz){if(rnd()<.6)T.unlock();else T.closeq()}
 const pre=T.P.map(p=>[p.x,p.y,p.ent]),pb=T.boxes.map(b=>[b.x,b.y]);const d0=T.dying;try{T.step(1/60)}catch(e){bug('ERR '+e.message,f);break}
 if(T.dying>0&&!(d0>0))mati++;if(d0>0||T.dying>0)continue;
 T.P.forEach((p,i)=>{if(p.ent)return;if(!isFinite(p.x+p.y))bug('NaN',f);const dx=Math.abs(p.x-pre[i][0]),dy=Math.abs(p.y-pre[i][1]);if(dx>7)bug('lompat-x',{f,i,dx,x:pre[i][0],y:pre[i][1],to:p.x});if(dy>11)bug('lompat-y',{f,i,dy,x:p.x,y:pre[i][1],to:p.y});
  const r={x:p.x+.6,y:p.y+.6,w:10.8,h:14.8};if(T.solidsNear(r,p.ign).some(q=>T.ov(r,q)))bug('dalam-tembok',{f,i,x:p.x,y:p.y});if(T.boxes.some(b=>T.ov(r,b)))bug('dalam-kotak',{f,i,x:p.x,y:p.y});
  T.P.forEach((q,j)=>{if(j>i&&!q.ent&&Math.abs(q.x-p.x)<2&&Math.abs(q.y-p.y)<2&&f>200)bug('tumpuk-sama',f)});});
 T.boxes.forEach((b,i)=>{if(Math.abs(b.x-pb[i][0])>4||Math.abs(b.y-pb[i][1])>9)bug('kotak-loncat',{f,i,b:pb[i],to:[b.x,b.y]});const r={x:b.x+.6,y:b.y+.6,w:14.8,h:14.8};if(T.solidsNear(r).some(q=>T.ov(r,q)))bug('kotak-tembok',{f,x:b.x,y:b.y})});
 if(T.won){T.load(lv,n)}}
return {B,mati}}"""
if __name__=='__main__':
  with P() as p:
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',str(e)[:200]))
    pg.route('**/petualangan/?*',lambda r:(lambda x:r.fulfill(response=x,body=x.text().replace("/* ====== mulai ====== */",HOOK+"/* mulai */",1)))(r.fetch()))
    pg.goto('http://localhost:8770/petualangan/?sx=L&local=1&g=5');pg.wait_for_timeout(1500);tot={}
    for lv in range(30):
        for n in(2,4):
            r=pg.evaluate(JS,{'lv':lv,'n':n,'dur':240,'seed':lv*31+n+7})
            for k,v in r['B'].items():
                t=tot.setdefault(k,[0,[]]);t[0]+=v['n'];t[1].append((lv+1,n,v['n'],v['c']))
    for k,v in tot.items():print(k,v[0],'level',sorted({x[0] for x in v[1]}),json.dumps(v[1][:3])[:500])
    print('selesai')
