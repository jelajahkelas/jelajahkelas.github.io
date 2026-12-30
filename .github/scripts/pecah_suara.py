# Memotong satu berkas narasi panjang (mis. dari Google AI Studio) menjadi satu berkas per kalimat beat,
# lalu diproses video_suara.py. Pakai: python3 pecah_suara.py <berkas> <naskah.txt: id\tteks> <folder-keluaran> [potong.txt: id\tmulai\takhir]
# potong.txt (opsional) = batas yang sudah dicek manual/dengan dengar.py; dipakai bila pemotongan otomatis meleset (narasi pendek ber-elipsis).
import sys,re,os,subprocess,numpy as np
f,nas,out=sys.argv[1:4];L=[l.split('\t') for l in open(nas,encoding='utf-8').read().splitlines() if '\t' in l];n=len(L)
def syl(t):
    return sum(max(1,len(re.findall(r'[aiueo]+',re.sub(r'(ai|au|oi)','a',re.sub('[^a-z]','',w.lower()))))) if not re.fullmatch(r'[A-Z]{2,}\W*',w) else 3 for w in t.split())+1.2*len(re.findall(r'[.!?](?=\s)',t))+.6*t.count(',')
sr=24000;x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
H=240;e=20*np.log10(np.sqrt((x[:len(x)//H*H].reshape(-1,H)**2).mean(1))+1e-7);thr=max(np.percentile(e,95)-34,np.percentile(e,8)+6);a=e>thr
idx=np.where(a)[0];s,t=idx[0],idx[-1]+1;P=[];i=s
while i<t:
    if not a[i]:
        j=i
        while j<t and not a[j]:j+=1
        if j-i>=14:P.append((i,j))
        i=j
    else:i+=1
if len(sys.argv)>4:
    os.makedirs(out,exist_ok=True)
    for l in open(sys.argv[4],encoding='utf-8').read().splitlines():
        c,p0,p1=l.split('\t');subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','flac',f'{out}/{c}.flac'],input=x[int(float(p0)*sr):int(float(p1)*sr)].tobytes(),check=True)
    open(f'{out}/naskah.txt','w',encoding='utf-8').write('\n'.join('\t'.join(q) for q in L));sys.exit()
S=[syl(q[1]) for q in L];B=[(s,s)]+P+[(t,t)];m=len(B)
bicara=lambda p,q:B[q][0]-B[p][1]
laju=(t-s)/sum(S);INF=1e9;D=np.full((n+1,m),INF);K=np.zeros((n+1,m),int);D[0,0]=0
for k in range(1,n+1):
    for q in range(k,m):
        if k==n and q!=m-1:continue
        for p in range(k-1,q):
            if D[k-1,p]>=INF:continue
            d=bicara(p,q);c=abs(np.log(max(d,1)/(laju*S[k-1])))*2-(0 if q==m-1 else min(1.6,(B[q][1]-B[q][0])/60))
            if D[k-1,p]+c<D[k,q]:D[k,q]=D[k-1,p]+c;K[k,q]=p
q=m-1;cut=[q]
for k in range(n,0,-1):q=K[k,q];cut.append(q)
cut=cut[::-1];os.makedirs(out,exist_ok=True);print('durasi',round(len(x)/sr,1),'jeda',len(P),'kalimat',n)
for k,(cid,tx) in enumerate(L):
    p0=max(0,B[cut[k]][1]/100-.12);p1=min(len(x)/sr,B[cut[k+1]][0]/100+.22);jd=(B[cut[k+1]][1]-B[cut[k+1]][0])/100;r=(p1-p0-.34)*100/(laju*S[k])
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','flac',f'{out}/{cid}.flac'],input=x[int(p0*sr):int(p1*sr)].tobytes(),check=True);print(cid,f'{p0:.2f}-{p1:.2f}','jeda',jd,'laju',round(r,2),'<- CEK' if not .6<r<1.6 else '',tx[:44])
open(f'{out}/naskah.txt','w',encoding='utf-8').write('\n'.join('\t'.join(q) for q in L))
