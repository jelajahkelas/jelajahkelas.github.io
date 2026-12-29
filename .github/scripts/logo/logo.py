import base64,io,json,os,sys
from playwright.sync_api import sync_playwright as P
from PIL import Image
R='/home/claude/jelajahkelas.github.io'
def isi(pfx='jl',bayang=True):
    f=f' filter="url(#{pfx}s)"' if bayang else ''
    J='M322 176V310C322 374 280 408 228 408C174 408 139 375 133 328';road='fill="none" stroke-linecap="round" stroke-linejoin="round"'
    defs=f'<linearGradient id="{pfx}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38B6FF"/><stop offset=".55" stop-color="#2F7BFF"/><stop offset="1" stop-color="#5B3DF5"/></linearGradient><linearGradient id="{pfx}k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFDB52"/><stop offset="1" stop-color="#FFA800"/></linearGradient>'
    if bayang:defs+=f'<filter id="{pfx}s" filterUnits="userSpaceOnUse" x="0" y="0" width="512" height="512"><feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#0B1E6B" flood-opacity=".32"/></filter>'
    m=f'<g{f}><path d="{J}" stroke="#fff" stroke-width="92" {road}/></g><path d="M322 244V310C322 374 280 408 228 408C174 408 139 375 133 328" stroke="#2F7BFF" stroke-width="11" stroke-dasharray="25 26" {road}/><g{f}><path d="M244 150V204C262 230 382 230 400 204V150Z" fill="#EE9500"/><path d="M322 70L462 132L322 194L182 132Z" fill="url(#{pfx}k)" stroke="url(#{pfx}k)" stroke-width="18" stroke-linejoin="round"/></g><path d="M322 132L432 146V222" stroke="#fff" stroke-width="12" {road}/><circle cx="432" cy="232" r="16" fill="#fff"/>'
    return defs,m
def ikon(rx=112,sk=1,bg=True):
    d,m=isi();t=f'<g transform="translate({256-256*sk} {256-248*sk}) scale({sk}) translate(-8 0)">{m}</g>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 512 512"><defs>{d}</defs>'+(f'<rect width="512" height="512" rx="{rx}" fill="url(#jlb)"/>' if bg else '')+t+'</svg>'
F="data:font/woff2;base64,"
def og(play=False,W=1200,H=630):
    ft=[f for f in os.listdir(R+'/fonts')];fr=next((f for f in ft if 'redoka' in f.lower()),None);nu=next((f for f in ft if 'unito' in f.lower()),None)
    ff=''.join(f"@font-face{{font-family:{n};src:url(data:font/woff2;base64,{base64.b64encode(open(R+'/fonts/'+f,'rb').read()).decode()});font-weight:300 900}}" for n,f in(('FR',fr),('NU',nu)) if f)
    pr=['baca','kalkulator','globe','tabung','bola','palet'];im=''.join(f'<img src="data:image/webp;base64,{base64.b64encode(open(f"{R}/props/{p}.webp","rb").read()).decode()}">' for p in pr)
    btn='<div class=b><svg viewBox="0 0 24 24" width=40 height=40><path d="M6 3l14 9-14 9z" fill="#fff"/></svg>Unduh gratis di Google Play</div>' if play else f'<div class=p>{im}</div>'
    return f'''<style>{ff}*{{margin:0;box-sizing:border-box}}body{{width:{W}px;height:{H}px;background:linear-gradient(135deg,#38B6FF,#2F7BFF 55%,#5B3DF5);font-family:NU,sans-serif;display:grid;place-items:center;overflow:hidden}}.c{{width:{W-120}px;height:{H-120}px;background:#fff;border-radius:52px;display:flex;align-items:center;gap:50px;padding:0 56px;box-shadow:0 18px 0 rgba(12,30,110,.22)}}.l{{width:{int(H*.5)}px;flex:none}}.l svg{{width:100%;height:auto;display:block;filter:drop-shadow(0 14px 18px rgba(30,60,180,.25))}}h1{{font:700 132px/1 FR;color:#2F6BFF;letter-spacing:-2px}}h2{{font:600 50px/1.2 FR;color:#1B1E3D;margin:2px 0 8px}}p{{font:700 27px/1.3 NU;color:#5b6472}}.p{{display:flex;gap:18px;margin-top:26px}}.p img{{height:78px}}.b{{margin-top:28px;display:inline-flex;gap:14px;align-items:center;background:#58CC02;color:#fff;font:600 36px FR;padding:20px 34px;border-radius:26px;box-shadow:0 7px 0 #46A302;white-space:nowrap}}</style><div class=c><div class=l>{ikon()}</div><div><h1>JELAS</h1><h2>Jelajah Kelas</h2><p>Belajar seru sambil main, TK sampai SMA/SMK</p>{btn}</div></div>'''
def lencana():
    d,m=isi('jp')
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><defs>{d}<radialGradient id="u"><stop offset="0" stop-color="#8E7BFF"/><stop offset="1" stop-color="#4A35C9"/></radialGradient><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE58A"/><stop offset=".5" stop-color="#FFB800"/><stop offset="1" stop-color="#E08A00"/></linearGradient><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7A9A"/><stop offset="1" stop-color="#F0315E"/></linearGradient></defs><circle cx="256" cy="256" r="246" fill="url(#g)"/><circle cx="256" cy="256" r="212" fill="url(#u)"/>'+''.join(f'<path transform="translate({x} {y}) scale({s})" d="M0 -14L4 -4L14 0L4 4L0 14L-4 4L-14 0L-4 -4Z" fill="#FFE58A"/>' for x,y,s in((110,190,1.2),(402,180,1.4),(130,340,.9),(390,344,1)))+f'<g filter="url(#jps)"><path d="M256 412C130 330 104 250 140 196C172 150 232 160 256 206C280 160 340 150 372 196C408 250 382 330 256 412Z" fill="url(#h)"/></g><g transform="translate(152 158) scale(.42)">{m}</g></svg>'
def badge():
    return '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="60 40 440 440"><path d="M322 190V310C322 374 280 408 228 408C174 408 139 375 133 328" fill="none" stroke="#fff" stroke-width="84" stroke-linecap="round"/><path d="M322 66L470 132L322 198L174 132Z" fill="#fff" stroke="#fff" stroke-width="16" stroke-linejoin="round"/><path d="M448 140V226" stroke="#fff" stroke-width="18" stroke-linecap="round"/><circle cx="448" cy="236" r="20" fill="#fff"/></svg>'
if __name__=='__main__':
    O=R+'/icons/'
    with P() as p:
        b=p.chromium.launch()
        def shot(h,w,he,tr=True):
            pg=b.new_page(viewport={'width':w,'height':he});pg.set_content('<style>body{margin:0}svg{display:block}</style>'+h);pg.wait_for_timeout(500);d=pg.screenshot(omit_background=tr);pg.close();return Image.open(io.BytesIO(d))
        A=shot(ikon(),1024,1024)
        for n,s in(('icon-512',512),('icon-192',192),('favicon-96',96)):A.resize((s,s),Image.LANCZOS).save(O+n+'.png',optimize=True)
        A.save(R+'/favicon.ico',sizes=[(16,16),(32,32),(48,48),(64,64)])
        shot(ikon(0,.80),1024,1024).convert('RGB').resize((512,512),Image.LANCZOS).save(O+'maskable-512.png',optimize=True)
        shot(ikon(0,1),1024,1024).convert('RGB').resize((512,512),Image.LANCZOS).save(R+'/playstore/ikon-play-512.png',optimize=True)
        B=shot(badge().replace('width="96" height="96"','width="384" height="384"'),384,384)
        for s in(72,96):B.resize((s,s),Image.LANCZOS).save(O+f'badge-{s}.png',optimize=True)
        shot(og(),1200,630,False).convert('RGB').save(O+'og.png',optimize=True)
        shot(og(True),1200,630,False).convert('RGB').save(O+'og-play.png',optimize=True)
        shot(og(False,1024,500).replace('132px','108px').replace('gap:50px','gap:44px').replace('700 27px','700 24px').replace('.p img{{height:78px}}'.replace('{{','{').replace('}}','}'),'.p img{height:60px}'),1024,500,False).convert('RGB').save(R+'/playstore/feature-1024x500.png',optimize=True)
        shot(lencana(),512,512).resize((320,320),Image.LANCZOS).save(R+'/lencana/pendukung.webp',quality=90)
    open(O+'logo.svg','w').write(ikon().replace('width="1024" height="1024" ',''))
