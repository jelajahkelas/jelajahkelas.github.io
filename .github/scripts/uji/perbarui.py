# pembaruan otomatis dengan service worker asli (salinan situs di /tmp/w/situs, port 8771)
import subprocess,time
from playwright.sync_api import sync_playwright as P
s=open('/tmp/w/potret.py').read();src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');b=src.index('""")',a)+4;STUB=src[a:b];i=s.index('SEED="""');SEED=s[i+8:s.index('"""',i+9)]
srv=subprocess.Popen(['python3','-m','http.server','8771','-d','/tmp/w/situs'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
M="()=>{instOffer=()=>{};APP.profiles=__mk();P=APP.profiles[1];APP.cur=P.id;P.gender='l';P.cls='k4';document.querySelectorAll('.onb').forEach(e=>e.hidden=true);window.tourAsk=()=>false;afterLogin();document.querySelectorAll('.instsheet').forEach(e=>e.remove())}"
try:
  with P() as p:
    c=p.chromium.launch().new_context(viewport={'width':390,'height':844});g=c.new_page();er=[];nav=[];g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('framenavigated',lambda f:nav.append(time.time()) if f==g.main_frame else None)
    exec(STUB,{'g':g});g.goto('http://localhost:8771/');g.wait_for_timeout(9000);g.reload();g.wait_for_timeout(3000)
    masuk=lambda:(g.evaluate(SEED),g.evaluate(M),g.wait_for_timeout(1500))
    masuk();v0=g.evaluate("jUpd.kini");print('versi awal',v0,'sw',g.evaluate("!!navigator.serviceWorker.controller"),'dipakai?',g.evaluate("jUpd.dipakai()"))
    # 1) sedang mengerjakan soal: tidak boleh memuat ulang
    g.evaluate("()=>{const u=SUBJ().units[0];beginRun({kind:'lesson',ui:0,ni:0,idx:0,qs:unitQs(u,3),mode:'kuis',title:u.t})}");g.wait_for_timeout(1000);n=len(nav)
    subprocess.run(['bash','/tmp/w/naik.sh']);g.evaluate("jUpd.cek()");g.wait_for_timeout(14000)
    print('saat mengerjakan soal: muat ulang',len(nav)-n,'kali; status',g.evaluate("jUpd.status()"),'dipakai',g.evaluate("jUpd.dipakai()"))
    # 2) selesai lalu buka Peringkat: memuat ulang sendiri
    n=len(nav);t=time.time();g.evaluate("()=>{game=null;document.body.classList.remove('playing','lessonmode');go('league')}")
    while len(nav)==n and time.time()-t<25:g.wait_for_timeout(200)
    print('sesudah selesai: muat ulang dalam',round(time.time()-t,1),'dtk');g.wait_for_timeout(1500);masuk();g.wait_for_timeout(2500)
    print('versi sekarang',g.evaluate("jUpd.kini"),'tab',g.evaluate("curTab"),'pesan',g.evaluate("$('#toast').textContent"))
    n=len(nav);g.wait_for_timeout(9000);print('tidak berulang:',len(nav)-n)
    # 3) sedang mengetik
    subprocess.run(['bash','/tmp/w/naik.sh']);n=len(nav);g.evaluate("()=>{const i=document.createElement('input');i.id='uji';document.querySelector('#app').prepend(i);i.focus();i.value='abc'}");g.evaluate("jUpd.cek()");g.wait_for_timeout(9000);print('saat mengetik: muat ulang',len(nav)-n)
    g.evaluate("()=>document.querySelector('#uji').remove()");t=time.time()
    while len(nav)==n and time.time()-t<25:g.wait_for_timeout(200)
    g.wait_for_timeout(1500);print('versi akhir',g.evaluate("jUpd.kini"),'galat',er)
finally:srv.kill()
