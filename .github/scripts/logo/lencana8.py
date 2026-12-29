# 24 lencana pencapaian: bingkai perunggu / perak / legenda + benda (tanpa hewan)
import base64,io,math
from playwright.sync_api import sync_playwright as P
from PIL import Image
R='/home/claude/jelajahkelas.github.io/'
b64=lambda f:'data:image/webp;base64,'+base64.b64encode(open(R+f,'rb').read()).decode()
K='#1B1E3D'
def hexa(r,cx=200,cy=200,rr=0):
    p=[(cx+r*math.sin(math.radians(60*i)),cy-r*math.cos(math.radians(60*i))) for i in range(6)];return 'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in p)+'Z'
def bin_(x,y,s,c='#FFE58A'):return f'<path transform="translate({x} {y}) scale({s})" d="M0-12L3.4-3.4L12 0L3.4 3.4L0 12L-3.4 3.4L-12 0L-3.4-3.4Z" fill="{c}"/>'
def permata(x,y,c='#4CC2FF',d='#1C78C8'):return f'<g transform="translate({x} {y})"><path d="M-13-6L-7-13H7L13-6L0 13Z" fill="{c}" stroke="{K}" stroke-width="4" stroke-linejoin="round"/><path d="M-13-6H13M-5-6L0 11L5-6L0-12Z" fill="none" stroke="{d}" stroke-width="2"/></g>'
DEF=f'''<linearGradient id="pr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9A765"/><stop offset=".5" stop-color="#B8713A"/><stop offset="1" stop-color="#8A4A20"/></linearGradient><radialGradient id="pi"><stop offset="0" stop-color="#C98A52"/><stop offset="1" stop-color="#8F5427"/></radialGradient>
<linearGradient id="ag" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#B9C4D6"/><stop offset=".6" stop-color="#EEF3FA"/><stop offset="1" stop-color="#8794AC"/></linearGradient><radialGradient id="ai"><stop offset="0" stop-color="#F4FBFF"/><stop offset="1" stop-color="#A9D8F7"/></radialGradient>
<linearGradient id="au" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0A0"/><stop offset=".45" stop-color="#FFC21F"/><stop offset=".6" stop-color="#FFE27A"/><stop offset="1" stop-color="#D98A00"/></linearGradient><radialGradient id="ui"><stop offset="0" stop-color="#8E63F0"/><stop offset="1" stop-color="#35167F"/></radialGradient>
<linearGradient id="ap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7A1A"/><stop offset="1" stop-color="#F2332E"/></linearGradient><filter id="bs" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="4" flood-color="#000" flood-opacity=".35"/></filter>'''
def bingkai(t,isi):
    if t==1:f=f'<path d="{hexa(178)}" fill="url(#pr)" stroke="{K}" stroke-width="9" stroke-linejoin="round"/><path d="{hexa(146)}" fill="url(#pi)" stroke="#6B3815" stroke-width="6" stroke-linejoin="round"/>'+''.join(f'<path d="M{90+i*14} {120+i*36}q50 -14 110 0t{100-i*10} 0" fill="none" stroke="#7A4420" stroke-width="3" opacity=".45"/>' for i in range(5));d=''
    elif t==2:
        f=f'<path d="{hexa(180)}" fill="url(#ag)" stroke="{K}" stroke-width="9" stroke-linejoin="round"/><path d="{hexa(146)}" fill="url(#ai)" stroke="#7B8AA5" stroke-width="6" stroke-linejoin="round"/>'
        d=''.join(permata(200+166*math.sin(math.radians(60*i)),200-166*math.cos(math.radians(60*i))) for i in range(6))+f'<path d="M96 326L74 372L112 362L122 338ZM304 326L326 372L288 362L278 338Z" fill="#8794AC" stroke="{K}" stroke-width="7" stroke-linejoin="round"/><path d="M92 318Q200 358 308 318V346Q200 388 92 346Z" fill="url(#ag)" stroke="{K}" stroke-width="7" stroke-linejoin="round"/>'
    else:
        say=''.join(f'<g transform="translate(400 0) scale(-1 1)">{w}</g>' if m else w for m in(0,1) for w in [f'<path d="M52 140C10 128 -2 160 14 186C-6 200 4 228 26 236C16 258 38 280 70 268L92 210Z" fill="url(#au)" stroke="{K}" stroke-width="8" stroke-linejoin="round"/><path d="M22 184C40 180 52 182 66 188M32 234C46 226 56 224 70 226" fill="none" stroke="#B87400" stroke-width="5" stroke-linecap="round"/>'])
        f=say+f'<path d="{hexa(170,200,212)}" fill="url(#au)" stroke="{K}" stroke-width="9" stroke-linejoin="round"/><path d="{hexa(138,200,212)}" fill="url(#ui)" stroke="#8A5600" stroke-width="6" stroke-linejoin="round"/>'+''.join(bin_(x,y,s) for x,y,s in((120,160,.9),(284,170,1.1),(112,270,.8),(290,274,.8),(200,112,.8)))
        d=f'<path d="M138 74L126 14L166 40L200 2L234 40L274 14L262 74Z" fill="url(#au)" stroke="{K}" stroke-width="8" stroke-linejoin="round"/><circle cx="200" cy="52" r="10" fill="#F2394B" stroke="{K}" stroke-width="4"/><circle cx="160" cy="58" r="6" fill="#3FC1FF"/><circle cx="240" cy="58" r="6" fill="#3FC1FF"/><path d="M182 366L200 346L218 366L200 390Z" fill="#F2394B" stroke="{K}" stroke-width="6" stroke-linejoin="round"/>'
    dy=0 if t<3 else 12
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs>{DEF}</defs>{f}<g filter="url(#bs)" transform="translate(0 {dy})">{isi}</g>{d}</svg>'
im=lambda f,x,y,w:f'<image href="{b64(f)}" x="{x}" y="{y}" width="{w}" height="{w}"/>'
def bintang(cx,cy,r,c='#FFC21F'):
    p=[(cx+(r if i%2==0 else r*.52)*math.sin(math.pi*i/5),cy-(r if i%2==0 else r*.52)*math.cos(math.pi*i/5)) for i in range(10)];d='M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in p)+'Z';return f'<path d="{d}" fill="{c}" stroke="{K}" stroke-width="{max(7,r*.1)}" stroke-linejoin="round"/><path d="M{cx-r*.3} {cy-r*.12}L{cx-r*.05} {cy-r*.5}" stroke="#fff" stroke-width="{r*.09}" stroke-linecap="round" opacity=".8"/>'
def api(s,x=200,y=205,c1='url(#ap)',c2='#FFD23F'):return f'<g transform="translate({x} {y}) scale({s})"><path d="M0-100C14-62 62-44 62 20C62 64 32 92 0 92C-32 92-62 64-62 20C-62-8-46-26-36-48C-30-30-22-24-14-22C-20-52-14-80 0-100Z" fill="{c1}" stroke="{K}" stroke-width="{9/s}" stroke-linejoin="round"/><path d="M2-22C10 0 34 12 34 42C34 64 20 78 0 78C-20 78-34 64-34 44C-34 28-22 20-16 6C-10 14-6 16-2 16C-6 2-4-10 2-22Z" fill="{c2}"/></g>'
def isi(k,t):
    if k=='api':return [api(1.05),api(1.0,200,196),api(.62,130,216)+api(.62,270,216)+api(1.0,200,196,'url(#ap)','#FFF0A0')][t-1]
    if k=='chest':return im(['props/chest-closed.webp','props/chest-empty.webp','props/chest-full.webp'][t-1] if t!=2 else 'props/chest-glow.webp',[110,112,100][t-1],[112,104,98][t-1],[180,176,200][t-1])
    if k=='game':return im('nav/game.webp',[108,108,104][t-1],[112,104,104][t-1],[184,184,192][t-1])+('' if t<3 else bintang(200,120,26))
    if k=='perfect':
        def sas(cx,cy,r):return ''.join(f'<circle cx="{cx}" cy="{cy}" r="{r*q}" fill="{c}" stroke="{K}" stroke-width="{7 if q==1 else 0}"/>' for q,c in((1,'#F2394B'),(.76,'#fff'),(.52,'#F2394B'),(.28,'#FFD23F')))
        def pan(x,y,a,s=1):return f'<g transform="translate({x} {y}) rotate({a}) scale({s})"><path d="M0 0H92" stroke="{K}" stroke-width="13" stroke-linecap="round"/><path d="M4 0H90" stroke="#C98A4B" stroke-width="6" stroke-linecap="round"/><path d="M78 0L96-18H122L106 0L122 18H96Z" fill="#3FA9F5" stroke="{K}" stroke-width="6" stroke-linejoin="round"/></g>'
        return sas(192,206,[82,80,82][t-1])+pan(192,206,-42)+(pan(192,206,-8,.86) if t>1 else '')+(pan(192,206,-76,.86) if t>2 else '')
    if k=='star':return [bintang(200,206,94),bintang(200,196,92),bintang(128,232,46,'#FF9A3D')+bintang(272,232,46,'#FF9A3D')+bintang(200,190,86)][t-1]
    if k=='team':return im('props/teman.webp',[106,108,104][t-1],[108,100,104][t-1],[188,184,192][t-1])
    if k=='test':return im('props/trofi.webp',[108,108,100][t-1],[110,100,96][t-1],[184,184,200][t-1])
    if k=='xp':
        z=lambda x,y,s,c='#FFC21F':f'<g transform="translate({x} {y}) scale({s})"><path d="M18-96L-58 12H-8L-26 96L58-20H8L30-96Z" fill="{c}" stroke="{K}" stroke-width="{9/s}" stroke-linejoin="round"/><path d="M12-78L-30-14" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".75"/></g>'
        return [z(200,204,1),z(200,194,.98),z(126,224,.56,'#7CF2F0')+z(274,224,.56,'#7CF2F0')+z(200,194,1)][t-1]
if __name__=='__main__':
    with P() as p:
        b=p.chromium.launch();pg=b.new_page(viewport={'width':400,'height':400})
        for k in'api chest game perfect star team test xp'.split():
            for t in(1,2,3):
                pg.set_content('<style>body{margin:0}svg{display:block}</style>'+bingkai(t,isi(k,t)));pg.wait_for_timeout(120);Image.open(io.BytesIO(pg.screenshot(omit_background=True))).resize((240,240),Image.LANCZOS).save(R+f'capai/{k}{t}.webp',quality=88,method=6)
