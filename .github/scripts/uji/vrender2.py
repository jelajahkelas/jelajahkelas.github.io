import sys,base64,asyncio,subprocess
from playwright.async_api import async_playwright
vid=sys.argv[1];fps=15
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);pg=await b.new_page(viewport={'width':540,'height':960})
    await pg.goto('http://localhost:8770/vidtest.html');await pg.wait_for_timeout(800)
    await pg.evaluate(f"JVID.open('{vid}',{{rec:true}})");await pg.wait_for_selector('#jvid canvas',timeout=30000);await pg.wait_for_timeout(500)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-','-vf','scale=540:960,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','24',f'/home/claude/{vid}_pratinjau.mp4'],stdin=subprocess.PIPE)
    n=0;M={}
    while True:
      d=await pg.evaluate(f"(JVID._seek({1/fps}),[document.querySelector('#jvid canvas').toDataURL('image/jpeg',.8),JVID._st().ended,JVID._st().si,JVID._st().bi,JVID._au().S.lt])")
      ff.stdin.write(base64.b64decode(d[0].split(',')[1]));n+=1;k=(d[2],d[3])
      if d[4]>=0 and k not in M:M[k]=n/fps-d[4]
      if d[1] or n>fps*200:break
    ff.stdin.close();ff.wait();print('frames',n)
    R='/home/claude/jelajahkelas.github.io/vid/'+vid+'/';ks=sorted(M);a=['ffmpeg','-y','-v','error','-i',f'/home/claude/{vid}_pratinjau.mp4'];fl=''
    for i,k in enumerate(ks):a+=['-i',f'{R}{vid}_{k[0]+1}_{k[1]+1}.mp3'];q=int(M[k]*1000);fl+=f'[{i+1}]adelay={q}|{q}[a{i}];'
    fl+=''.join(f'[a{i}]' for i in range(len(ks)))+f'amix=inputs={len(ks)}:normalize=0[o]'
    subprocess.run(a+['-filter_complex',fl,'-map','0:v','-map','[o]','-c:v','copy','-c:a','aac','-b:a','96k',f'/home/claude/{vid}_bersuara.mp4'],check=True);print({f'{k[0]+1}_{k[1]+1}':round(v,2) for k,v in M.items()});await b.close()
asyncio.run(main())
