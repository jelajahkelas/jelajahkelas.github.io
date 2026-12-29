# mainkan semua tugas otomatis (coba-coba sampai benar) di HP kecil; pastikan bisa selesai & tidak ada tombol tertutup
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':360,'height':640});er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.goto('http://localhost:8770/vidtest.html');pg.add_script_tag(url='/vid-unit.js');pg.wait_for_timeout(500);pg.evaluate("JLAB.open('saraf9',{})");pg.wait_for_timeout(4000)
    ids=pg.evaluate("JLAB.list()");n=0;auto=0;bad=[]
    for i in ids:
        pg.evaluate("i=>JLAB.open(i,{})",i);T=0
        while T<12:
            if not pg.evaluate("t=>{try{JLAB._task(t);return !!document.querySelector('#jlab .lq')}catch(e){return false}}",T):break
            n+=1;pg.wait_for_timeout(130)
            r=pg.evaluate("""async()=>{const R=document.querySelector('#jlab'),z=ms=>new Promise(r=>setTimeout(r,ms)),F=()=>R.querySelector('.lf'),o=[];
             const tutup=()=>[...R.querySelectorAll('.cd,.kb,.lbtn')].filter(b=>b.offsetParent&&getComputedStyle(b).visibility!=='hidden').forEach(b=>{b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(!(e&&b.contains(e)))o.push('tertutup:'+b.textContent.slice(0,20))});tutup();
             if(R.scrollWidth>R.clientWidth+1)o.push('melebar');
             if(!F().classList.contains('auto'))return[0,o];
             for(let g=0;g<90&&!F().classList.contains('ok');g++){const K=[...R.querySelectorAll('.kb')];if(K.length){const h=R.querySelector('.hit').textContent;for(const k of K){k.click();await z(30);if(R.querySelector('.kk')&&R.querySelector('.kk').style.opacity==='0.3'){await z(420);break}await z(470)}}else{const C=[...R.querySelectorAll('.pilih .cd,.kt .cd,.ops .cd:not(.x)')];const m=C.length,s=R.querySelector('.kal')?.textContent;for(const c of C){c.click();await z(20);if(!c.isConnected)break;if(R.querySelector('.ko.y')){await z(1150);break}}if(g===0)tutup()}}
             return[1,o,F().classList.contains('ok'),R.querySelector('.lmsg').textContent.slice(0,60)]}""")
            if r[0]:
                auto+=1
                if not r[2]:bad.append((i,T,'tidak selesai'))
            if r[1]:bad.append((i,T,r[1][:3]))
            T+=1
    print('tugas',n,'dimainkan otomatis',auto,'masalah',bad,er[:5]);pg.evaluate("i=>JLAB.open('sel8',{})",0)
