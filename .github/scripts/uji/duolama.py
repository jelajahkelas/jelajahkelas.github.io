# main berdua di PC lewat tombol sungguhan (tetikus + papan tombol)
from playwright.sync_api import sync_playwright as P
from PIL import Image
src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');STUB=src[a:src.index('""")',a)+4]
import sys
with P() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);F=[]
    g=br.new_context(viewport={'width':1366,'height':768},service_workers='block').new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:160]));exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2800);g.set_default_timeout(5000)
    g.evaluate("()=>{document.querySelectorAll('.onb').forEach(e=>e.hidden=true);P=newProfile({name:'Budi Uji',cls:'k5'});P.gender='L';APP.profiles=[P];afterLogin()}");g.wait_for_timeout(2500);g.evaluate('closeModal()')
    ids=g.evaluate("()=>{go('team');return [...document.querySelectorAll('.gcard[data-g]')].map(b=>b.dataset.g)}");print(ids)
    for id in (sys.argv[1:] or ids):
        try:
            g.evaluate("id=>{try{closeModal()}catch(e){};GHOME=id;PNAV='game';go('team')}",id);g.wait_for_timeout(500)
            t=g.evaluate("()=>[...document.querySelectorAll('[data-ga]')].map(b=>b.dataset.ga+(b.dataset.why?'✗'+b.dataset.why:''))")
            g.click('[data-ga=duo-off]');g.wait_for_timeout(500);lang=[]
            for k in range(5):
                v=g.evaluate("()=>{const b=document.querySelector('#wzNext');return b&&b.offsetWidth?b.textContent.trim():null}");lang.append(v)
                if not v:break
                g.click('#wzNext');g.wait_for_timeout(600)
            g.wait_for_timeout(4500);st=g.evaluate("()=>[document.body.className.slice(0,50),!!(window.DUEL||typeof DUEL!=='undefined'&&DUEL),$('#vDuel').hidden]")
            f=f'/tmp/w/duo_{id}.png';g.screenshot(path=f);F.append(f)
            k0=g.evaluate("()=>typeof DUEL!=='undefined'&&DUEL?DUEL.sides.map(s=>s.game.i+':'+s.game.score+':'+s.arc.state):0")
            g.wait_for_timeout(5000)
            import random
            g.keyboard.down('d') if id=='lompat' else 0;g.keyboard.down('ArrowRight') if id=='lompat' else 0
            for r in range(60):
                for k in(('w','ArrowUp') if id=='lompat' else (random.choice('wasd'),random.choice(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight']))):g.keyboard.press(k,delay=90)
                g.wait_for_timeout(250)
                if r in(20,59):g.screenshot(path=f'/tmp/w/duo_{id}{"" if r==59 else "b"}.png')
                if r%15==0:print(id,r,g.evaluate("()=>DUEL?DUEL.sides.map(s=>[s.game.i,s.game.score,s.arc.state,s.game.lives,s.done]):'selesai'"),flush=True)
                if r%6==5:
                    for k in('1','7'):g.keyboard.press(k)
            k1=g.evaluate("()=>typeof DUEL!=='undefined'&&DUEL?DUEL.sides.map(s=>s.game.i+':'+s.game.score+':'+s.arc.state):0")
            print(id,t,lang,st,k0,k1,er);er.clear()
        except Exception as e:print('GAGAL',id,str(e)[:200].replace('\n',' '),er);er.clear();g.screenshot(path=f'/tmp/w/duo_{id}.png');F.append(f'/tmp/w/duo_{id}.png')
        g.evaluate("()=>{try{DUEL&&(DUEL.active=false)}catch(e){};const b=document.querySelector('#duelBack,.duelbar .back');b&&b.click();setTimeout(()=>{const y=document.querySelector('#mYes');y&&y.click()},200)}");g.wait_for_timeout(700)
    k=4;o=Image.new('RGB',(k*500,((len(F)+k-1)//k)*285),'#888')
    for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((494,278)),(i%k*500,i//k*285))
    o.save('/tmp/w/DUO.jpg',quality=85)
