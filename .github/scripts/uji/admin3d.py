# web admin (beda alamat): semua video & simulasi 3D harus terbuka. 8770 = aplikasi (CORS *), 8772 = admin
import http.server,threading,re,sys
from playwright.sync_api import sync_playwright as P
A='/home/claude/jelajahkelas.github.io';B='/home/claude/jelasadmin.github.io'
def sv(port,d,ubah=None):
    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(s,*a,**k):super().__init__(*a,directory=d,**k)
        def end_headers(s):s.send_header('Access-Control-Allow-Origin','*');super().end_headers()
        def log_message(s,*a):pass
        def do_GET(s):
            if ubah and s.path in('/','/index.html'):
                b=ubah(open(d+'/index.html').read()).encode();s.send_response(200);s.send_header('Content-Type','text/html');s.send_header('Content-Length',str(len(b)));s.end_headers();s.wfile.write(b);return
            super().do_GET()
    h=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=h.serve_forever,daemon=True).start()
sv(8773,A);sv(8772,B,lambda t:t.replace('https://jelajahkelas.github.io/','http://localhost:8773/'))
src=open('/tmp/w/hdr.py').read();a=src.index('g.add_init_script(');b=src.index('""")',a)+4
with P() as p:
    g=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']).new_context(viewport={'width':360,'height':760},service_workers='block').new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:160]));g.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' and '403' not in m.text and 'ERR_' not in m.text else 0)
    exec(src[a:b],{'g':g});g.goto('http://localhost:8772/');g.wait_for_timeout(5000);print('admin?',g.evaluate("[!!window.ADMIN_WEB,location.origin,document.baseURI]"))
    g.evaluate("async()=>{for(const f of ['vid.js?v='+VID_V,'lab.js?v='+LAB_V])await new Promise((o,n)=>{const s=document.createElement('script');s.src=f;s.onload=o;s.onerror=n;document.head.appendChild(s)})}")
    V=sys.argv[1:] or g.evaluate("()=>Object.keys(JVID.list||window.VIDS||{}).length?Object.keys(JVID.list||window.VIDS):Object.values(VID_UNIT).flatMap(x=>Object.values(x)).flatMap(x=>Object.values(x)).flat()")
    print(len(V),'video');bad=[]
    for v in V:
        g.evaluate("v=>{try{JVID.open(v,{})}catch(e){console.error('open '+v+' '+e)}}",v)
        for _ in range(40):
            g.wait_for_timeout(250);t=g.evaluate("()=>{const t=document.body.innerText;return t.includes('perlu internet sekali')?'GAGAL':document.querySelector('#jvid canvas,.jvid canvas,#jvid')?'ok':''}")
            if t:break
        if t!='ok':bad.append((v,t))
        if v==V[-1]:g.wait_for_timeout(2500);g.screenshot(path='/tmp/w/adm.png')
        g.evaluate("()=>{try{JVID.close()}catch(e){}}");g.wait_for_timeout(250 if t=='ok' else 2700)
    print('gagal',bad,'galat',list(dict.fromkeys(er))[:6])
    print('game3d/gerak3d',g.evaluate("async()=>[!!await gd3Muat(),!!await g3Muat().catch(e=>0)]"))
