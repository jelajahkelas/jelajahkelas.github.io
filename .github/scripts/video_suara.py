# Merapikan rekaman narasi video (potong jeda, kurangi desis, samakan volume) dan menghitung waktu tiap kata
# untuk teks karaoke. Dipakai oleh .github/workflows/video-suara.yml.
# Pakai: python3 video_suara.py <folder-rekaman-berisi-naskah.txt> <folder-keluaran> <id-video>
import numpy as np,glob,json,re,subprocess,sys,os,time
from scipy.io import wavfile
SRC=sys.argv[1];OUT=sys.argv[2];vid=sys.argv[3]
nas={l.split('\t')[0]:l.split('\t')[1] for l in open(f'{SRC}/naskah.txt',encoding='utf-8').read().splitlines() if '\t' in l}
def syl(w):
  if re.fullmatch(r'[A-Z]{2,5}(-\w+)?\W*',w):return len(re.match('[A-Z]+',w).group())+(1 if '-' in w else 0) # singkatan dieja: DNA = de-en-a
  w=re.sub(r'[^a-z]','',w.lower());w=re.sub(r'(ai|au|oi)','A',w);n=len(re.findall(r'[aiueoA]+',w));return max(1,n)
res={};os.makedirs(OUT,exist_ok=True)
for cid,text in nas.items():
  src=[f for f in glob.glob(f'{SRC}/{cid}.*') if not f.endswith('.wav')]
  if not src:print('MISSING',cid);continue
  tmp=f'/tmp/p_{cid}.wav';subprocess.run(['ffmpeg','-v','error','-y','-i',src[0],'-ac','1','-ar','48000','-af','highpass=f=75,afftdn=nf=-45:nr=8','-c:a','pcm_f32le',tmp],check=True)
  sr,x=wavfile.read(tmp);H=480;fr=x[:len(x)//H*H].reshape(-1,H);e=20*np.log10(np.sqrt((fr**2).mean(1))+1e-9)
  thr=max(np.percentile(e,10)+14,np.percentile(e,95)-32);act=e>thr
  # isi celah pendek (<70ms) dan buang letupan pendek (<50ms)
  def runs(m):
    r=[];i=0
    while i<len(m):
      j=i
      while j<len(m) and m[j]==m[i]:j+=1
      r.append((m[i],i,j));i=j
    return r
  for v,i,j in runs(act):
    if not v and j-i<7 and i>0 and j<len(act):act[i:j]=True
  for v,i,j in runs(act):
    if v and j-i<5:act[i:j]=False
  # buang napas/letupan terpencil (<150ms, terpisah >=250ms)
  R=runs(act)
  for k,(v,i,j) in enumerate(R):
    if v and j-i<15:
      gl=R[k-1][2]-R[k-1][1] if k>0 and not R[k-1][0] else 99
      gr=R[k+1][2]-R[k+1][1] if k+1<len(R) and not R[k+1][0] else 99
      if (k<=1 or k>=len(R)-2) and (gl>=25 or gr>=25):act[i:j]=False
  hi=np.percentile(e,95)-24;strong=[k for k in range(len(e)-6) if (e[k:k+6]>hi).all()]
  idx=np.where(act)[0];a0,a1=idx[0],idx[-1]+1
  if strong:
    s0=strong[0];b0=s0
    while b0>0 and act[b0-1] and s0-b0<15:b0-=1
    a0=max(a0,b0)
  t0=max(0,a0*H/sr-.08);t1=min(len(x)/sr,a1*H/sr+.2)
  pauses=[((i+a0)*H/sr-t0,(j+a0)*H/sr-t0) for v,i,j in runs(act[a0:a1]) if not v and j-i>=10]
  words=text.split();S=[syl(w) for w in words];cum=np.concatenate([[0],np.cumsum(S)]);T=cum[-1];nb=len(words)
  st=a0*H/sr-t0;en=a1*H/sr-t0
  tot=(en-st)-sum(p1-p0 for p0,p1 in pauses)
  fr_=[];acc=0;prev=st
  for p0,p1 in pauses:acc+=p0-prev;prev=p1;fr_.append(acc/tot)
  def strength(b):
    w=words[b-1]
    return 1.0 if re.search(r'[.!?:]$',w) else .6 if re.search(r'[,;]$',w) else .12
  def mcost(pi,b):
    p0,p1=pauses[pi];L=min(1,(p1-p0)/.35);return abs(fr_[pi]-cum[b]/T)*3-strength(b)*(.4+.6*L)
  P=len(pauses);INF=1e9
  # dp[i][j]: pause ke-i.., batas mulai j..
  from functools import lru_cache
  import sys as _s;_s.setrecursionlimit(10000)
  @lru_cache(None)
  def dp(i,j):
    if i==P:return (0,())
    best=dp(i+1,j)
    for b in range(j,nb):
      c=mcost(i,b)
      if c<0:
        r=dp(i+1,b+1);v=(c+r[0],((i,b),)+r[1])
        if v[0]<best[0]:best=v
    return best
  match=dp(0,1)[1]
  anchors=[(0,st),(T,en)]
  for i,b in match:p0,p1=pauses[i];anchors+=[(cum[b]-1e-6,p0),(cum[b],p1)]
  anchors.sort();used=match
  ks=np.array([a[0] for a in anchors]);ts=np.array([a[1] for a in anchors])
  ws=[round(float(np.interp(cum[i],ks,ts)),2) for i in range(len(words))]
  out=f'{OUT}/{cid}.mp3'
  subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{t0:.3f}','-to',f'{t1:.3f}','-i',tmp,'-af','loudnorm=I=-16:TP=-1.5:LRA=9,afade=t=in:d=0.03,areverse,afade=t=in:d=0.08,areverse','-ar','44100','-ac','1','-c:a','libmp3lame','-b:a','40k',out],check=True)
  d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout)
  res[cid]={'d':round(d,2),'w':ws};print(cid,round(d,2),'jeda',len(pauses),'jangkar',len(used))
res['_v']=int(time.time());json.dump(res,open(f'{OUT}/waktu.json','w'),separators=(',',':'))
