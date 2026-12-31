# interaksi: lembar Lainnya, pelajaran, TV, orang tua sebagai guru, kembali
from playwright.sync_api import sync_playwright as P
from PIL import Image
src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');b=src.index('""")',a)+4
L=[]
with P() as p:
    br=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for w,h in((390,844),(1366,768)):
        c=br.new_context(viewport={'width':w,'height':h},service_workers='block');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:200]))
        exec(src[a:b],{'g':g});g.goto('http://localhost:8770/');g.wait_for_timeout(2500)
        g.evaluate("()=>{document.querySelectorAll('.onb').forEach(e=>e.hidden=true);P=newProfile({name:'Budi Uji',cls:'k5'});APP.profiles=[P];afterLogin()}");g.wait_for_timeout(2500);print('popup:',g.evaluate("$('#modal').hidden?'':$('#mbox').innerText.slice(0,60)"));g.evaluate('closeModal()');g.set_default_timeout(6000)
        def s(n):
            f=f'/tmp/w/m_{w}_{n}.png';g.screenshot(path=f);L.append(f)
        if w<1000:
            g.click('.smore');g.wait_for_timeout(300);g.click('#jsShop');g.wait_for_timeout(700);print('toko',g.evaluate("[document.body.dataset.tab,$('#sTitle').textContent,$('#modal').hidden]"))
            g.click('.smore');g.wait_for_timeout(300);g.mouse.click(200,100);g.wait_for_timeout(300);print('tutup di luar',g.evaluate("$('#modal').hidden"))
        g.click('#sAv');g.wait_for_timeout(700);print('avatar',g.evaluate("document.body.dataset.tab"))
        g.evaluate("()=>{go('learn')}");g.wait_for_timeout(600);g.click('#clsBtn');g.wait_for_timeout(400);s('kelas');g.evaluate('closePop()')
        g.evaluate("()=>startNode(0,0)");g.wait_for_timeout(1800);s('soal');print('main',g.evaluate("[document.body.className,!!$('#statsBar').offsetParent,!!$('#sideNav').offsetParent]"))
        g.evaluate("()=>{try{quitPlay&&0}catch(e){};location.hash='';}")
        g.reload();g.wait_for_timeout(2500);s('awal')
        g.evaluate("""()=>{document.querySelectorAll('.onb').forEach(e=>e.hidden=true);APP.profiles=['Ani','Budi'].map(n=>newProfile({name:n,cls:'k5'}));APP.teacher={name:'Guru Uji',user:'uji',school:'SD',cls:'k5',kkm:75,days:[1,2,3,4,5],unlimited:true};FBX.user={uid:'u',email:'a@b.c'};FBX.admin=true;FBX.me={role:'teacher',name:'Guru Uji'};document.body.classList.add('teacher');go('tdash')}""");g.wait_for_timeout(1500)
        if w<1000:
            g.click('#tBot [data-bt=more]');g.wait_for_timeout(400);g.click('.jtutup');g.wait_for_timeout(400);print('laci tutup',g.evaluate("document.body.classList.contains('tnav-open')"))
            g.click('#tBot [data-bt=more]');g.wait_for_timeout(400);g.click('#sideNav [data-tab=trapor]');g.wait_for_timeout(500);print(g.evaluate("[document.body.dataset.tab,$('#tBarTitle').textContent,document.body.classList.contains('tnav-open')]"))
        s('guru');g.evaluate('closeModal()');g.click('[data-tanak]:visible');g.wait_for_timeout(700);s('anak');g.click('#paBack');g.wait_for_timeout(400);print('kembali',g.evaluate("[!!$('#parentApp'),document.body.className]"))
        g.evaluate("go('teval')");g.wait_for_timeout(500);g.click('#evWiz');g.wait_for_timeout(700);s('wiz');g.evaluate('closeModal()')
        print(w,er);g.close()
H=600;I=[Image.open(f).convert('RGB') for f in L];I=[i.resize((int(i.width*H/i.height),H)) for i in I];n=len(I)//2
o=Image.new('RGB',(max(sum(i.width+6 for i in I[:n]),sum(i.width+6 for i in I[n:n+3])),H*3+12),'#888')
def baris(R,y):
    x=0
    for i in R:o.paste(i,(x,y));x+=i.width+6
baris(I[:n],0);baris(I[n:n+3],H+6);baris(I[n+3:],2*H+12);o.save('/tmp/w/M.jpg',quality=80)
