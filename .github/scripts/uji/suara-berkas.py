# putar nyata dengan audio, catat panjang & kecocokan
from playwright.sync_api import sync_playwright as P
import time
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']);pg=b.new_page(viewport={'width':270,'height':480});er=[];rq=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('response',lambda r:'virus10/' in r.url and rq.append((r.url.split('/')[-1],r.status)))
    pg.route('**/vid/virus10/*.mp3*',lambda r:r.fulfill(status=200,content_type='audio/wav',body=open('/tmp/w/wv/'+r.request.url.split('/')[-1].split('.')[0]+'.wav','rb').read()));pg.goto('http://localhost:8770/vidtest.html');pg.wait_for_timeout(800);pg.evaluate("JVID.open('virus10',{})");pg.wait_for_selector('#jvid [data-go]',timeout=60000);pg.evaluate("document.querySelector('#jvid [data-go]').click()");t0=time.time();seen=[];mx=0
    while time.time()-t0<200:
        d=pg.evaluate("(()=>{const S=JVID._au().S;if(!S||!S.V)return null;const a=Object.entries(S.ac||{}).filter(([k,a])=>!a.paused&&a.currentTime>0).map(([k,a])=>[k,a.currentTime,a.duration]);return {si:S.si,bi:S.bi,lt:S.lt,sp:S.spoken,a,end:!!S.ended}})()")
        if not d:
            if time.time()-t0<15:time.sleep(.3);continue
            break
        k=(d['si'],d['bi'])
        if not seen or seen[-1][0]!=k:seen.append([k,time.time()-t0,None,0])
        if d['a']:
            seen[-1][2]=d['a'][0][0];mx=abs(d['a'][0][1]-d['lt']);seen[-1][3]=max(seen[-1][3],mx)
        if d['end']:break
        time.sleep(.15)
    for q in seen:print(q[0],round(q[1],1),q[2],'selisih max',round(q[3],2))
    print('total',round(time.time()-t0,1),'berkas',len({r for r in rq}),[r for r in rq if r[1]>=400],er)
