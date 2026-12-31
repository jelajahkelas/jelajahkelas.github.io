# semua halaman di banyak lebar: cek melebar, header bertabrakan, tombol bawah keluar layar; plus soal & TV
import re
s=open('/tmp/w/potret.py').read()
STUB_I=s.index("SEED=")
src=s
for w,h in ((1000,700),(1200,700),(1366,700),(1440,800),(1920,1080)):
    t=src.replace("W,H=(390,844) if mode=='hp' else (1366,768)",f"W,H=({w},{h})")
    t=t.replace("F.append((t,foto(g,r+'_'+t)))","print(W,r,t,x) if (x:=g.evaluate(CEK)) else 0").replace("1500 if t!='learn' else 3500","450").replace("for r,F in hasil.items():","for r,F in {}.items():").replace("print(r,er[:3])","print(W,r,er[:3]) if er else 0")
    t='''CEK="""()=>{const o=[],V=innerWidth;const vis=e=>e.offsetWidth&&getComputedStyle(e).visibility!=='hidden';const H=[...document.querySelectorAll('#statsBar,#tBar,#tTop,.pjhead,.adbrand,.adtop')].filter(vis);
H.forEach(h=>{const k=[...h.querySelectorAll('.jt,button,.datepill,.tsearch,.adtitle')].filter(e=>vis(e)&&!e.closest('[hidden]')&&!(e.parentElement.closest('button,.tsearch'))&&!e.closest('.tdpmenu,.tbpop')).map(e=>[e,e.getBoundingClientRect()]).filter(x=>x[1].width>0).sort((a,b)=>a[1].left-b[1].left);k.forEach(([e,r],i)=>{if(r.right>V+1)o.push('keluar:'+(e.id||e.className));if(i&&k[i-1][1].right>r.left+1.5)o.push('tabrak:'+(k[i-1][0].id||k[i-1][0].className)+'|'+(e.id||e.className));});h.querySelectorAll('.jt').forEach(e=>{if(vis(e)&&e.scrollWidth>e.clientWidth+1)o.push('potong:'+e.textContent)})});
const N=[...document.querySelectorAll('.snavs .snav,#tBot button,.pjb,.adnav .adnb')].filter(vis);if(V<1000)N.forEach(e=>{const s=e.querySelector('span');if(s&&s.scrollWidth>e.clientWidth+1)o.push('label:'+s.textContent)});
document.querySelectorAll('#main .view:not([hidden]) *,#parentApp main *').forEach(e=>{if(!vis(e))return;const r=e.getBoundingClientRect();if(r.right>V+2&&r.width<V*1.2&&!e.closest('.tablewrap,.pakids,.rk2-ladder,.rkm,.bdrow,.shopi,svg,canvas,.plist,.uhead,.deco'))o.push('lebar:'+e.tagName+'.'+String(e.className).slice(0,20))});return [...new Set(o)].slice(0,6).join(' ; ')}"""
'''+t
    import sys;sys.argv=['x','l','hp'];exec(compile(t,'x','exec'),{'__name__':'q'})
    print('selesai',w,flush=True)
