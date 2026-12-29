import sys,base64
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
    for i,av in enumerate((dict(v=3,hair='topi',hc='h16',shirt='hoodie',cc='c3',bw='celana',body='sedang',skin='s3',g='L'),dict(v=3,hair='h_panjang',shirt='gamis',cc='c5',body='sedang',g='P'),dict(v=3,hair='hijab',shirt='kemeja',bw='rok',body='gemuk',g='P'))):
        r=pg.evaluate("""async a=>{P=newProfile({name:'U',cls:'k5'});P.gender=a.g;P.avatar=avNorm(a);const A=await av3Muat();const t=performance.now(),r=await A.lompat(av3Cfg(P.avatar));r.ms=performance.now()-t;return r}""",av)
        d=r.pop('gbr');open(f'/tmp/w/lj{i}.webp','wb').write(base64.b64decode(d.split(',')[1]));print(len(d),r)
