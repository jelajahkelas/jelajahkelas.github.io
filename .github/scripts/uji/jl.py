from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();er=[]
    for i,(w,h,cls,tema) in enumerate(((390,800,'k8',''),(390,800,'k5','malam'),(1280,760,'k5',''),(340,640,'k2',''))):
        c=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=w<900,is_mobile=w<900);pg=c.new_page();pg.on('pageerror',lambda e:er.append(str(e)[:200]));pg.on('response',lambda r:er.append(r.url) if r.status==404 else None);pg.goto('http://localhost:8770/');pg.wait_for_timeout(2500)
        pg.evaluate("""([cls,t])=>{P=newProfile({name:'Uji',cls});P.gender='L';P.gems=90;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);if(t)document.documentElement.dataset.theme=t;try{afterLogin()}catch(e){};const pr=progOf();pr.done=2;try{renderPath()}catch(e){}}""",[cls,tema]);pg.evaluate("document.querySelectorAll('.onb').forEach(e=>e.hidden=true);closeModal()");pg.wait_for_timeout(4500);pg.evaluate("document.querySelectorAll('.instsheet').forEach(e=>e.remove());scrollTo(0,0)");pg.wait_for_timeout(600);pg.screenshot(path=f'/tmp/w/jl{i}.png')
        if i==0:pg.evaluate("openChest(2)");pg.wait_for_timeout(2500);pg.screenshot(path='/tmp/w/jl9.png')
        c.close()
    print(er)
