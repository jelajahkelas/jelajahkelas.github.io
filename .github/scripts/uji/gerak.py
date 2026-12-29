# gshot.py id,id n [jk] [az]
import sys,base64
from playwright.sync_api import sync_playwright as P
ids=sys.argv[1].split(',');n=int(sys.argv[2]);jk=sys.argv[3] if len(sys.argv)>3 else 'L';az=float(sys.argv[4]) if len(sys.argv)>4 else 0
W={'L':"{kulit:'#e0ac82',baju:'#1c8ef0',baju2:'#0f5fae',celana:'#2b3350',rambut:'#2a1c14',hijab:'#ffffff'}",'P':"{kulit:'#e0ac82',baju:'#e64980',baju2:'#a61e4d',celana:'#3a2f55',rambut:'#2a1c14',hijab:'#f3e8ff'}"}[jk]
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.goto('http://localhost:8770/vidtest.html');pg.evaluate("import('./gerak3d.js?t='+Date.now()).then(()=>1)");
    if ids==['semua']:ids=pg.evaluate("GERAK3D.daftar()")
    for i in ids:
        for k in range(n):
            d=pg.evaluate(f"GERAK3D._bingkai('{i}',{k/n},{{jk:'{jk}',warna:{W}}},900,900,{az})");open(f'/tmp/w/g_{i}_{k}.png','wb').write(base64.b64decode(d.split(',')[1]))
    print(ids,er)
