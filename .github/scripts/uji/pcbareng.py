from playwright.sync_api import sync_playwright as P
from PIL import Image
src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');STUB=src[a:src.index('""")',a)+4]
KEY=[['1','2','3','4'],['7','8','9','0'],['z','x','c','v'],['m',',','.','/']]
with P() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);F=[]
    def buka(**k):
        g=br.new_context(service_workers='block',**k).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:160]));exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2800);g.set_default_timeout(6000)
        g.evaluate("()=>{document.querySelectorAll('.onb').forEach(e=>e.hidden=true);P=newProfile({name:'Budi Uji',cls:'k5'});P.gender='L';P.tour=1;APP.profiles=[P];afterLogin()}");g.wait_for_timeout(3500);g.evaluate("closeModal();go('team')");g.wait_for_timeout(700);return g,er
    def s(g,n):
        print("foto",n,flush=True);f=f'/tmp/w/pb_{n}.png';g.screenshot(path=f);F.append(f)
    g,er=buka(viewport={'width':1366,'height':768});g.evaluate("()=>{const c=closeModal;window.openModal_=openModal}")
    s(g,'root');g.click('.pcban');g.wait_for_timeout(500);g.click('[data-pn="4"]');g.wait_for_timeout(300);s(g,'hal')
    g.fill('[data-nm="1"]','Siti');g.fill('[data-nm="2"]','Andi');g.fill('[data-nm="3"]','Rina')
    for n,id in((4,'zona'),(4,'lari'),(4,'kuis'),(2,'lompat'),(2,'basket'),(2,'balap')):
        g.click(f'[data-pn="{n}"]');g.click(f'[data-pg={id}]');g.click('#pcGo');g.wait_for_function("()=>DUEL&&DUEL.sides.every(s=>s.arc.state==='play')",timeout=90000)
        if id=='zona':
            for r in range(45):
                st=g.evaluate("()=>DUEL.sides.map(s=>{const q=s.game.qs[s.game.i],z=s.M.zones.find(z=>z.t===q.ans||z.opt===q.ans||z.txt===q.ans||z.o===q.ans);return z?z.num:1})")
                for i_,k in enumerate(st):g.keyboard.press(KEY[i_][k-1])
                g.wait_for_timeout(500)
            print('zona',g.evaluate("()=>[Object.keys(DUEL.sides[0].M.zones[0]).join(),DUEL.sides.map(s=>s.game.i+'/'+s.game.score)]"))
        else:g.wait_for_timeout(2500)
        print(n,id,g.evaluate("()=>[innerHeight,Math.max(...[...document.querySelectorAll('.dside')].map(e=>Math.round(e.getBoundingClientRect().bottom)))]"),er,flush=True);s(g,id+str(n))
        g.evaluate("()=>{stopDuel();document.body.classList.remove('playing','duelon');backToPicker()}");g.wait_for_timeout(500)
    g.evaluate("()=>{GHOME='basket';PNAV='game';go('team')}");g.wait_for_timeout(500);s(g,'rumah');g.click('[data-ga=duo-off]');g.wait_for_timeout(400);g.click('[data-pn="3"]');g.click('[data-pg=adv]');g.click('#pcGo');g.wait_for_timeout(5000);s(g,'adv')
    g,er=buka(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);g.evaluate("()=>{GHOME='basket';PNAV='game';go('team');document.querySelector('[data-ga=duo-off]').click()}");g.wait_for_timeout(500);print('HP wizard',g.evaluate("!!document.querySelector('#wzN1')"),er)
k=3;o=Image.new('RGB',(k*690,((len(F)+k-1)//k)*392),'#888')
for i,f in enumerate(F):o.paste(Image.open(f).convert('RGB').resize((684,385)),(i%k*690,i//k*392))
o.save('/tmp/w/PB.jpg',quality=86)
