# Rekam waktu efek suara (sfx) + sintesis musik & efek secara offline -> WAV
import os,sys,asyncio,base64,json
from playwright.async_api import async_playwright
vid=sys.argv[1];SAMPAI=int(os.environ.get('SAMPAI','99'));fps=30
SYN=r"""async ({ev,dur})=>{const X=JVID._au(),AU=X.AU,S=X.S,sr=44100,len=Math.ceil(sr*(dur+1.5));
function setup(oc){const st={T:0};AU.ac=new Proxy(oc,{get(t,p){if(p==='currentTime')return st.T;const v=t[p];return typeof v==='function'?v.bind(t):v}});
 AU.m=oc.createGain();AU.m.connect(oc.destination);AU.fx=oc.createGain();AU.fx.gain.value=.6;AU.fx.connect(AU.m);AU.mus=oc.createGain();AU.mus.gain.value=.75;AU.mus.connect(AU.m);
 const n=oc.createBuffer(1,sr*2,sr),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;AU.nb=n;AU.next=0;AU.step=0;return st}
function wav(b){const d=b.getChannelData(0),buf=new ArrayBuffer(44+d.length*2),v=new DataView(buf);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+d.length*2,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,d.length*2,true);
 for(let i=0;i<d.length;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,d[i]))*32767,true);let s='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}
const saved=[AU.ac,S.muted,S.play];S.muted=false;
let oc=new OfflineAudioContext(1,len,sr),st=setup(oc);for(const [n,du,t] of ev){st.T=Math.max(0,t-.01);X.sfx(n,du||undefined)}const fx=wav(await oc.startRendering());
let mus=null;if(S.V.music!=='none'){oc=new OfflineAudioContext(1,len,sr);st=setup(oc);S.play=true;for(let t=0;t<dur+.5;t+=.2){st.T=t;X.musTick()}mus=wav(await oc.startRendering())}
AU.ac=saved[0];S.muted=saved[1];S.play=saved[2];return {fx,mus}}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);pg=await b.new_page(viewport={'width':540,'height':960},device_scale_factor=2)
    await pg.goto('http://localhost:8770/vidtest.html');await pg.wait_for_function('!!(window.JVID&&JVID.open)',timeout=60000,polling=200);await pg.wait_for_timeout(800)
    await pg.evaluate(f"JVID.open('{vid}',{{rec:true}})");await pg.wait_for_selector('#jvid canvas',timeout=30000);await pg.wait_for_timeout(2500)
    await pg.evaluate("JVID.close()");await pg.wait_for_timeout(500)
    await pg.evaluate(f"JVID.open('{vid}',{{rec:true}})");await pg.wait_for_selector('#jvid canvas',timeout=30000);await pg.wait_for_timeout(800)
    await pg.evaluate("JVID._au().AU.log=[]")
    ev=[];n=0
    while True:
      d=await pg.evaluate(f"(()=>{{const A=JVID._au().AU,l=A.log.splice(0);const s0=JVID._st();JVID._seek({1/fps});return [l,s0.ended,s0.si]}})()")
      if d[2]>=SAMPAI:break
      for e in d[0]:ev.append([e[0],e[1],n/fps])
      n+=1
      if d[1] or n>fps*400:break
    dur=n/fps;ev+=[['tada',None,dur+.05],['pop',None,dur+1],['pop',None,dur+1.3],['ding',None,dur+1.7]];dur+=5 # kartu ajakan unduh JELAS (ajak.mp4)
    print('frames',n,'dur',dur,'fx',len(ev),flush=True)
    r=await pg.evaluate(SYN,{'ev':ev,'dur':dur})
    open(f'/home/claude/yt/{vid}_fx.wav','wb').write(base64.b64decode(r['fx']))
    if r['mus']:open(f'/home/claude/yt/{vid}_mus.wav','wb').write(base64.b64decode(r['mus']))
    json.dump({'ev':ev,'dur':dur},open(f'/home/claude/yt/{vid}.fx.json','w'));await b.close()
asyncio.run(main())
