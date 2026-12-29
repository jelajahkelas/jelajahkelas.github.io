from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    n=0
    for g,bg,pose,hair,sh,w,h,t in(('P','l_taman','lipat','hijab','batik',360,640,0),('L','l_kelas','baca','peci','koko',360,640,0),('P','l_pantai','lambai','h_panjang','gamis',390,844,1),('L','l_pustaka','hormat','pendek','pramuka',1280,720,0),('L','l_gunung','santai','keriting','jaket',360,640,0)):
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5,service_workers='block');pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.goto('http://localhost:8770/');pg.wait_for_timeout(2200)
        pg.evaluate(f"()=>{{P=newProfile({{name:'Uji',cls:'k5',gender:'{g}'}});APP.profiles=[P];P.gender='{g}';P.gems=100;P.avatar=avNorm({{v:3,hair:'{hair}',hc:'{'h16' if g=='P' else 'h1'}',shirt:'{sh}',cc:'c5',bw:'{'rok' if g=='P' else 'celana'}',bg:'{bg}',pose:'{pose}'}});document.querySelectorAll('.onb').forEach(e=>e.hidden=true);{'document.body.classList.add(\"teacher\");' if t else ''}ensureDay();go('profile')}}");pg.wait_for_timeout(8000);pg.screenshot(path=f'/tmp/w/lt_{n}.png');n+=1
        pg.evaluate("openAvatarEditor()");pg.wait_for_timeout(2500);pg.click('#avEd [data-t="'+('bg' if n%4 else 'pose')+'"]');pg.wait_for_timeout(7000);pg.screenshot(path=f'/tmp/w/lt_{n}.png');n+=1;print(er[:3]);c.close()
