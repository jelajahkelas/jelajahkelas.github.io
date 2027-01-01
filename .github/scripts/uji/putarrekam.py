# studio narasi admin: putar rekaman tersimpan (normal, lambat, hilang, rusak)
import base64,json
from playwright.sync_api import sync_playwright as P
src=open('/home/claude/jelajahkelas.github.io/.github/scripts/uji/masuk.py').read();exec(src[:src.index('S=[')])
D='data:audio/webm;codecs=opus;base64,'+base64.b64encode(open('/tmp/w/r.webm','rb').read()).decode()
with P() as p:
    g=p.chromium.launch().new_page(viewport={'width':360,'height':760});er=[];g.on('pageerror',lambda e:er.append(str(e)[:150]));g.add_init_script(STUB%'{}');g.goto('http://localhost:8770/');g.wait_for_timeout(3000)
    g.evaluate("()=>new Promise((o,n)=>{const s=document.createElement('script');s.src='vid.js?v='+VID_V;s.onload=o;s.onerror=n;document.head.appendChild(s)})")
    g.evaluate("""D=>{const a=FB.db.doc;FB.db.doc=p=>p.startsWith('vrek/')?{get:()=>{const c=p.split('_').pop();return new Promise(r=>setTimeout(()=>r({exists:c!=='2',data:()=>({d:c==='3'?'data:audio/webm;base64,AAAA':D})}),p.includes('_2_1')?6500:300))}}:a(p);
      const m=JVID.meta().find(x=>x.id==='zat4')||JVID.meta()[0],sc=JVID.script(m.id),n={};sc.scenes.forEach((s,i)=>s.beats.forEach((t,j)=>n[`${m.id}_${i+1}_${j+1}`]=1));ADV.st[m.id]={n};document.querySelectorAll('#modal').forEach(e=>e.hidden=true);advStudio(m)}""",D)
    for k,w in [('_1_1',900),('_1_2',900),('_2_1',7500)]:
        g.evaluate("k=>{const c=[...document.querySelectorAll('.vrcard')].find(c=>c.dataset.id.endsWith(k));c.scrollIntoView({block:'center'})}",k);g.locator(f".vrcard[data-id$='{k}'] .ssplay").click();g.wait_for_timeout(w)
        print(k,g.evaluate("k=>[document.querySelector(`.vrcard[data-id$='${k}'] .ssplay`).textContent,$('#toast').hidden?'':$('#toast').textContent]",k))
        if k=='_1_1':g.wait_for_timeout(1500);print('selesai →',g.evaluate("document.querySelector('.ssplay').textContent"))
    g.evaluate("()=>document.querySelector('.sstudio .ssbody').scrollTo(0,0)");g.wait_for_timeout(300);g.screenshot(path='/tmp/w/st.png');print('kartu lebar',g.evaluate("document.querySelector('.vrcard').getBoundingClientRect().width"));print('galat',er)
