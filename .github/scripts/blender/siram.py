from playwright.sync_api import sync_playwright as P
import base64,re
src=open('/home/claude/jelajahkelas.github.io/avatar3d.js').read()
src=src.replace("else if (p === 'baca') {","else if (p === 'siram') { const y = J.pinggul.y + .155; q.tR = { p: [-.035, y + .015, .40], s: [-.8, -.8, -.2], j: [.30, -.05, .95], k: [.80, -.50, .1] }; q.tL = { p: [.050, y - .035, .25], s: [.9, -.7, -.3], j: [-.45, 0, .85], k: [-.75, -.55, .1] }; q.kepala[0] = .20; q.kepala[1] = 0; q.pinggul.r[1] = 0; q.badan[1] = 0; } else if (p === 'baca') {",1)
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_context(service_workers='block').new_page();pg.on('console',lambda m:'cKulit' in m.text and print(m.text));pg.on('pageerror',lambda e:print('ERR',e))
    pg.route(re.compile('avatar3d.js'),lambda r:r.fulfill(body=src,content_type='text/javascript'))
    pg.goto('http://localhost:8770/');pg.wait_for_timeout(3000)
    d=pg.evaluate("""async()=>{await import('/avatar3d.js?v=99');P=newProfile({name:'U',cls:'k5'});P.gender='L';const o=av3Cfg({v:3});o.shirt='kaos';o.cBaju='#f59f00';o.cBawah='#2f5aa8';o.bw='celana';const B=await AVATAR3D.boneka('L','foto');B.fl.scale.setScalar(1e-4);const cfg=o;console.log(JSON.stringify(cfg));await AVATAR3D.foto(cfg,{w:100,h:100});B.pakai({...cfg,pose:'siram',kecil:1});const im=B.potret(1400,2000,{...cfg,pose:'siram',potong:[1.9,.93],serong:-1.18},.3);const c=document.createElement('canvas');c.width=700;c.height=1000;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,700,1000);return c.toDataURL('image/png')}""")
    open('/tmp/w/siram.png','wb').write(base64.b64decode(d.split(',')[1]))
