import sys,base64,json
from playwright.sync_api import sync_playwright
from PIL import Image
import io
vid=sys.argv[1];F=[float(x) for x in sys.argv[2].split(',')];sos=len(sys.argv)>3
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);g=b.new_page(viewport={'width':540,'height':960});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:m.type=='error' and er.append(m.text))
    g.goto('http://localhost:8770/vidtest.html');g.wait_for_timeout(800);g.evaluate(f"JVID.open('{vid}',{{rec:true,sos:{'true' if sos else 'false'}}})");g.wait_for_selector('#jvid canvas',timeout=30000);g.wait_for_timeout(700)
    T=0;im=[];last=None;acc=0;beats=[];g.evaluate("JVID._seek(0)")
    # cari batas beat
    t=0
    while t<260:
        s=g.evaluate("JVID._st()");key=(s['si'],s['bi'])
        if key!=last:beats.append([key,t-s['lt']]);last=key
        if s['ended']:break
        g.evaluate("JVID._seek(.25)");t+=.25
    beats.append([None,t]);print('total',t,len(beats)-1)
    g.evaluate("JVID.close&&JVID.close()");g.wait_for_timeout(500);g.evaluate(f"JVID.open('{vid}',{{rec:true,sos:{'true' if sos else 'false'}}})");g.wait_for_selector('#jvid canvas');g.wait_for_timeout(700);cur=0
    for i in range(len(beats)-1):
        a,z=beats[i][1],beats[i+1][1]
        for f in F:
            q=a+(z-a)*f;g.evaluate(f"JVID._seek({q-cur})");cur=q;d=g.evaluate("document.querySelector('#jvid canvas').toDataURL('image/jpeg',.8)");j=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1])));im.append(j.resize((360,round(360*j.height/j.width))))
    n=10
    for s in range(0,len(im),n):
        c=im[s:s+n];w,h=c[0].size;o=Image.new('RGB',(w*5,h*2));[o.paste(x,(k%5*w,k//5*h)) for k,x in enumerate(c)];o.save(f'/tmp/w/tbs_{s//n}.jpg',quality=80)
    print('ERR',er,len(im))
