from playwright.sync_api import sync_playwright as P
from PIL import Image
s=open('/tmp/w/potret3.py').read();ns={};import re
src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');STUB=src[a:src.index('""")',a)+4]
q=open('/tmp/w/potret.py').read();i=q.index('SEED="""');SEED=q[i+8:q.index('"""',i+9)]
a=q.index('else:g.evaluate("""')+19;GURU=q[a:q.index('""")',a)]
MUR="()=>{APP.profiles=__mk();P=APP.profiles[1];APP.cur=P.id;document.querySelectorAll('.onb').forEach(e=>e.hidden=true);afterLogin()}"
F=[]
with P() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    def buka(w,h,js,tema=None):
        g=br.new_context(viewport={'width':w,'height':h},service_workers='block').new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:160]));exec(STUB,{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2800);g.evaluate(SEED)
        if tema:g.evaluate("t=>{THEME.set(t);applyUITheme()}",tema)
        g.evaluate(js);g.wait_for_timeout(3000);g.evaluate("closeModal()");return g
    def s(g,n,js=None,t=1500):
        if js:g.evaluate(js)
        g.wait_for_timeout(t);f=f'/tmp/w/c3_{n}.png';g.screenshot(path=f);F.append(f)
    g=buka(320,568,MUR);s(g,'a',"()=>{go('learn');scrollTo(0,0)}");s(g,'b',"()=>{go('profile');$('#setOpen').click()}")
    print('setelan muat',g.evaluate("[$('#mbox').scrollHeight,$('#mbox').clientHeight,innerHeight]"))
    g.click('#sHap');g.click('#sHap');g.wait_for_timeout(300);print('getar',g.evaluate("hapOn"),g.evaluate("$('#setBody').innerText.includes('undefined')"))
    g=buka(390,844,MUR,'malam');s(g,'c',"()=>{go('learn');scrollTo(0,0)}");s(g,'d',"()=>{go('profile');$('#setOpen').click()}");s(g,'e',"()=>{closeModal();openStreak('me')}");s(g,'f',"()=>{logout()}",2500)
    g.evaluate("()=>{document.querySelectorAll('#boot,#loading').forEach(e=>e.remove());showWelcome()}");s(g,'g')
    g=buka(1366,768,GURU);s(g,'h',"()=>{closeModal();scrollTo(0,1900)}");s(g,'i',"()=>{TV=true;applyTV();go('tdash');scrollTo(0,0)}")
    g=buka(1920,1080,MUR);s(g,'j',"()=>{TV=true;applyTV();go('learn');scrollTo(0,0)}")
I=[Image.open(f).convert('RGB') for f in F];I=[i.resize((int(i.width*560/i.height),560)) for i in I]
o=Image.new('RGB',(2100,1126),'#888');x=0
for i in I[:7]:o.paste(i,(x,0));x+=i.width+6
x=0
for i in I[7:]:
    i=i.resize((690,int(i.height*690/i.width)));o.paste(i,(x,566));x+=696
o.save('/tmp/w/C3.jpg',quality=86)
