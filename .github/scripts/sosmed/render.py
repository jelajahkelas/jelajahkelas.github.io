# Render video JELAS + narasi rekaman (vid/<id>/*.mp3) menjadi MP4 untuk YouTube.
import sys,base64,asyncio,subprocess,json,os
from playwright.async_api import async_playwright
vid=sys.argv[1];SAMPAI=int(os.environ.get('SAMPAI','99'));fps=30;out=f'/home/claude/yt/{vid}.mp4';os.makedirs('/home/claude/yt',exist_ok=True)
REPO='/home/claude/jelajahkelas.github.io'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':540,'height':960},device_scale_factor=2)
    pg.on('pageerror',lambda e:print('galat halaman:',str(e)[:300],flush=True));pg.on('response',lambda r:r.status>=400 and print(r.status,r.url,flush=True));pg.on('requestfailed',lambda r:print('gagal muat:',r.url,r.failure,flush=True))
    await pg.goto('http://localhost:8770/vidtest.html');await pg.wait_for_function('!!(window.JVID&&JVID.open)',timeout=60000,polling=200);await pg.wait_for_timeout(800)
    await pg.evaluate(f"JVID.open('{vid}',{{rec:true,sos:true}})");await pg.wait_for_selector('#jvid canvas',timeout=30000);await pg.wait_for_timeout(2500)
    await pg.evaluate("JVID.close()");await pg.wait_for_timeout(500)
    await pg.evaluate(f"JVID.open('{vid}',{{rec:true,sos:true}})");await pg.wait_for_selector('#jvid canvas',timeout=30000);await pg.wait_for_timeout(800)
    wh=await pg.evaluate("[document.querySelector('#jvid canvas').width,document.querySelector('#jvid canvas').height]");print('canvas',wh,flush=True)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-','-vf','scale=1080:1920:flags=lanczos,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','20','/tmp/w/yt_v.mp4'],stdin=subprocess.PIPE)
    n=0;last=None;starts=[]
    while True:
      d=await pg.evaluate(f"(()=>{{const s0=JVID._st();const r=[document.querySelector('#jvid canvas').toDataURL('image/jpeg',.9),s0.si,s0.bi,s0.ended,s0.lt];JVID._seek({1/fps});return r}})()")
      if d[1]>=SAMPAI:break
      key=(d[1],d[2])
      if key!=last and d[4]>=0:starts.append([key[0],key[1],n/fps-d[4]]);last=key
      ff.stdin.write(base64.b64decode(d[0].split(',')[1]));n+=1
      if d[3] or n>fps*400:break
      if n%300==0:print('frames',n,flush=True)
    ff.stdin.close();ff.wait();await b.close()
  dur=n/fps;inputs=[];flt=[];k=0
  for si,bi,t0 in starts:
    f=f'{REPO}/vid/{vid}/{vid}_{si+1}_{bi+1}.mp3'
    if os.path.exists(f):inputs+=['-i',f];flt.append(f'[{k+1}:a]adelay={int(t0*1000)}|{int(t0*1000)},volume=1.6[a{k}]');k+=1
  print('clips',k,'dur',dur,flush=True)
  fc=';'.join(flt)+';'+''.join(f'[a{i}]' for i in range(k))+f'amix=inputs={k}:normalize=0,apad,atrim=0:{dur:.2f},loudnorm=I=-16:TP=-1.5[aout]'
  subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/w/yt_v.mp4',*inputs,'-filter_complex',fc,'-map','0:v','-map','[aout]','-c:v','copy','-c:a','aac','-b:a','160k','-shortest',out],check=True)
  json.dump(starts,open(f'/home/claude/yt/{vid}.beats.json','w'));print('done',out,flush=True)
asyncio.run(main())
