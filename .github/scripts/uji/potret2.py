import sys
from playwright.sync_api import sync_playwright as P
from PIL import Image,ImageDraw
aw=sys.argv[1];W,H=(390,844) if sys.argv[2]=='hp' else (1366,768);tema=sys.argv[3] if len(sys.argv)>3 else ''
s=open('/tmp/w/potret.py').read();src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');b=src.index('""")',a)+4;STUB=src[a:b]
i=s.index('SEED="""');SEED=s[i+8:s.index('"""',i+9)]
hid="document.querySelectorAll('.onb').forEach(e=>e.hidden=true);"
MASUK="()=>{APP.profiles=__mk();P=APP.profiles[1];APP.cur=P.id;P.clsName='5A';"+hid+"afterLogin()}"
S=[('buka',None,"()=>{try{WEL.force=true}catch(e){};showWelcome()}"),('masuk',None,"()=>showLogin()"),('daftar',None,"()=>{closeAuth();onbIntro(0)}"),('daftarguru',None,"()=>{closeAuth();teacherSetup()}"),
('profil2',1,"()=>{go('profile');setTimeout(()=>scrollTo(0,620),300)}"),('profil3',1,"()=>{go('profile');setTimeout(()=>scrollTo(0,1350),300)}"),('atur',1,"()=>{go('profile');$('#setOpen').click()}"),('avatar',1,"()=>{go('profile');$('#avEdit').click()}"),
('runtun',1,"()=>openStreak('me')"),('mapel',1,"()=>{go('learn');scrollTo(0,0);setTimeout(()=>$('#subjBtn').click(),300)}"),('permata',1,"()=>{go('learn');setTimeout(()=>$('#gemBtn').click(),300)}"),('panduan',1,"()=>{go('learn');setTimeout(()=>document.querySelector('.guide').click(),300)}"),('titik',1,"()=>{go('learn');scrollTo(0,0);setTimeout(()=>{const n=document.querySelector('.node.cur')||document.querySelector('.node');n.click()},400)}"),
('game',1,"()=>{go('team');setTimeout(()=>document.querySelectorAll('.gcard')[4].click(),400)}"),('liga2',1,"()=>{go('league');setTimeout(()=>scrollTo(0,500),300)}"),('selesai',1,"()=>{}")]
with P() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);F=[];g=None;st=0
    for n,m,js in S:
        if n=='selesai':continue
        if g is None or (m and not st):
            if g:g.close()
            g=br.new_context(viewport={'width':W,'height':H},service_workers='block').new_page();g.on('pageerror',lambda e:print('ERR',n,str(e)[:160]));exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(3000);g.evaluate(SEED)
            if tema:g.evaluate("t=>{THEME.set(t);applyUITheme()}",tema)
            if m:g.evaluate(MASUK);g.wait_for_timeout(3000);st=1
        try:
            g.evaluate("()=>{try{closeModal();closePop()}catch(e){};document.querySelectorAll('.aved,.fsov').forEach(e=>0)}");g.evaluate(js)
        except Exception as e:print(n,str(e)[:160])
        g.wait_for_timeout(2200);f=f'/tmp/w/q_{aw}_{n}.png';g.screenshot(path=f);F.append((n,f))
        if n in('avatar','runtun'):g.reload();g.wait_for_timeout(3000);g.evaluate(SEED);g.evaluate(MASUK);g.wait_for_timeout(2000)
sz,k=((300,649),5) if W<500 else ((683,384),3)
o=Image.new('RGB',((sz[0]+8)*k,(sz[1]+8)*((len(F)+k-1)//k)),'#888')
for i,(n,f) in enumerate(F):
    im=Image.open(f).convert('RGB').resize(sz);ImageDraw.Draw(im).text((4,2),n,fill='red');o.paste(im,(i%k*(sz[0]+8),i//k*(sz[1]+8)))
o.save(f'/tmp/w/Q_{aw}_{sys.argv[2]}.jpg',quality=86)
