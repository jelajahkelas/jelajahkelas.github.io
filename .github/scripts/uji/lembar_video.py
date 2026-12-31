import sys,base64,io
from playwright.sync_api import sync_playwright as P
from PIL import Image,ImageDraw
vid=sys.argv[1];sos=len(sys.argv)>2 and sys.argv[2]=='sos';pil=sys.argv[3] if len(sys.argv)>3 else '';F=[]
with P() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':540,'height':960});g.on('pageerror',lambda e:print('ERR',str(e)[:300]));g.goto('http://localhost:8770/vidtest.html');g.wait_for_timeout(800)
    for _ in range(2):
        g.evaluate(f"JVID.open('{vid}',{{rec:true,sos:{'true' if sos else 'false'}}})");g.wait_for_selector('#jvid canvas');g.wait_for_timeout(2500)
        if _==0:g.evaluate("JVID.close()");g.wait_for_timeout(400)
    T=0;last=None;D={}
    while T<200:
        s=g.evaluate("(()=>{JVID._seek(1/15);const s=JVID._st();return [s.si,s.bi,s.lt,s.ended]})()");T+=1/15
        k=(s[0],s[1])
        if k!=last:D[k]=T;last=k;nx=[.25,1.6,3.2,5.2]
        if nx and s[2]>=nx[0] and s[2]>0:
            nx.pop(0)
            if not pil or str(s[0]+1) in pil:F.append((f'{s[0]+1}_{s[1]+1} {s[2]:.1f} T{T:.0f}',g.evaluate("(()=>{const c=document.querySelector('#jvid canvas'),o=document.createElement('canvas');o.width=270;o.height=480;o.getContext('2d').drawImage(c,0,0,270,480);return o.toDataURL('image/jpeg',.85)})()")))
        if s[3]:break
    print('total',round(T,1),{f'{a+1}_{b+1}':round(v,1) for (a,b),v in D.items()})
n=9
for q in range(0,len(F),n*2):
    A=F[q:q+n*2];o=Image.new('RGB',(n*274,(1+(len(A)-1)//n)*500),'#222');d=ImageDraw.Draw(o)
    for i,(t,u) in enumerate(A):o.paste(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))),(i%n*274,i//n*500+18));d.text((i%n*274+4,i//n*500+3),t,fill='yellow')
    o.save(f'/tmp/w/LB{q//(n*2)}.jpg',quality=86);print('LB',q//(n*2))
