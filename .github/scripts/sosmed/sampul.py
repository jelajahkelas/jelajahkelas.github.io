import sys,base64
from playwright.sync_api import sync_playwright as P
vid,t,judul,out=sys.argv[1],float(sys.argv[2]),sys.argv[3].split('|'),sys.argv[4]
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':540,'height':960},device_scale_factor=2);pg.goto('http://localhost:8770/vidtest.html');pg.wait_for_timeout(800)
    pg.evaluate(f"JVID.open('{vid}',{{rec:true,sos:true}})");pg.wait_for_selector('#jvid canvas',timeout=60000);pg.wait_for_timeout(1500)
    d=pg.evaluate("""async([t,J])=>{JVID._au().S.V.cap='x';const S=JVID._au().S;JVID._seek(t);const c=document.querySelector('#jvid canvas');const k=document.createElement('canvas');k.width=1080;k.height=1920;const x=k.getContext('2d');x.drawImage(c,0,0,1080,1920);const g=x.createLinearGradient(0,880,0,1920);g.addColorStop(0,'rgba(20,16,60,0)');g.addColorStop(.27,'rgba(20,16,60,.97)');g.addColorStop(1,'rgba(20,16,60,1)');x.fillStyle=g;x.fillRect(0,880,1080,1040);await document.fonts.load('900 100px Nunito');x.textAlign='center';x.lineJoin='round';let y=1290;J.forEach((s,i)=>{let z=i?118:150;x.font=`900 ${z}px Nunito,sans-serif`;while(x.measureText(s).width>930){z-=4;x.font=`900 ${z}px Nunito,sans-serif`}x.lineWidth=22;x.strokeStyle='#140f3c';x.strokeText(s,540,y);x.fillStyle=i?'#fff':'#ffd43b';x.fillText(s,540,y);y+=i?128:146});return k.toDataURL('image/jpeg',.92)}""",[t,judul])
    open(out,'wb').write(base64.b64decode(d.split(',')[1]))
