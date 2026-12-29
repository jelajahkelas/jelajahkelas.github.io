import sys,json
from playwright.sync_api import sync_playwright as P
MOCK="""(()=>{const cps=%s,LAT=[.25,.9];let q=[],cur=null;const V=[{name:'Google Bahasa Indonesia',lang:'id-ID',localService:false}];window.UC=null;
const go=()=>{if(cur||!q.length)return;const u=cur=q.shift(),lat=LAT[0]+Math.random()*(LAT[1]-LAT[0]);u._a=setTimeout(()=>{u._t0=performance.now();window.UC=u;u.onstart&&u.onstart({});const d=u.text.length/cps+(u.text.match(/[,.!?:]./g)||[]).length*.25+.15;u._d=d;u._b=setTimeout(()=>{window.UC=null;cur=null;u.onend&&u.onend({});go()},d*1000)},lat*1000)};
const ss={speaking:false,pending:false,getVoices:()=>V,speak:u=>{q.push(u);go()},cancel:()=>{q=[];if(cur){clearTimeout(cur._a);clearTimeout(cur._b);cur=null}window.UC=null},addEventListener(){}};Object.defineProperty(window,'speechSynthesis',{value:ss,configurable:true});window.SpeechSynthesisUtterance=function(t){this.text=t}})()"""
page,vid,cps,det=sys.argv[1],sys.argv[2],sys.argv[3],float(sys.argv[4])
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);pg=b.new_page(viewport={'width':270,'height':480});er=[];pg.on('pageerror',lambda e:er.append(str(e)));pg.add_init_script(MOCK%cps)
    pg.goto('http://localhost:8770/'+page);pg.wait_for_timeout(600);pg.evaluate(f"JVID.open('{vid}',{{}})");pg.wait_for_selector('#jvid [data-go]',timeout=60000);pg.evaluate("document.querySelector('#jvid [data-go]').click()")
    # selisih (detik) = posisi teks - posisi suara sebenarnya
    pg.evaluate("""()=>{window.LOG=[];window.FR=[];let l=performance.now();const f=()=>{const n=performance.now();FR.push(n-l);l=n;const S=JVID._au().S;if(S&&UC&&UC._t0){const say=S.V.scenes[S.si].beats[S.bi].say.replace(/[\\[\\]]/g,''),off=Math.max(0,say.indexOf(UC.text)),fr=Math.min(1,(n-UC._t0)/1000/UC._d),ch=off+fr*UC.text.length;const x=(window.CI==null?0:CI);LOG.push([S.si,S.bi,ch,x,say.length])}requestAnimationFrame(f)};f()}""")
    # tangkap posisi teks: pantau kata terakhir lewat rumus yang dipakai caption
    pg.evaluate("""()=>{const upd=()=>{const S=JVID._au().S;if(S){const say=S.V.scenes[S.si].beats[S.bi].say.replace(/[\\[\\]]/g,'');let ci;if('cps' in S){ci=S.bnd>=0&&!S.fake?S.bnd:say.length*Math.max(0,Math.min(1,S.lt/Math.max(.5,S.est-.2)))}else{ci=JVID._kata?JVID._kata():0}if(S.spoken)ci=say.length;window.CI=ci}setTimeout(upd,15)};upd()}""")
    pg.wait_for_timeout(int(det*1000))
    L=pg.evaluate("LOG");F=pg.evaluate("FR");c=float(cps);d=sorted(abs(a[3]-a[2])/c for a in L);s=[(a[3]-a[2])/c for a in L];n=len(d)
    print(page,vid,'cps',cps,'| sampel',n,'| selisih rata2 %.2fs, 90%% <%.2fs, terburuk %.2fs, rentang %.2f..%.2f'%(sum(d)/n,d[int(n*.9)],d[-1],min(s),max(s)),'| adegan',pg.evaluate("JVID._st()"),'err',er[:2])
