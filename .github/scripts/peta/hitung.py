import json,math,heapq
D=json.load(open('/tmp/w/pt/peta.json'));W,S=D['W'],D['S'];KX=111320*math.cos(math.radians(8.462));KY=110600
m=lambda lo,la:((lo-W)*KX,(la-S)*KY)
T={'masjid':(3978/2,4025/2),'kantor':m(118.7485,-8.4618),'pasar':m(118.7221,-8.4547),'museum':m(118.7402,-8.4556),'pelabuhan':(2004/2,7885/2),'asi':(5200/2,6705/2)}
d=lambda a,b:math.dist(T[a],T[b]);print({k:tuple(round(q) for q in v) for k,v in T.items()});print('masjid-kantor',d('masjid','kantor'),'pasar-museum',d('pasar','museum'))
G={};key=lambda p:(round(p[0]),round(p[1]))
for c,n,f in D['j']:
    P=[(f[i]/2,f[i+1]/2) for i in range(0,len(f),2)]
    for a,b in zip(P,P[1:]):
        w=math.dist(a,b);G.setdefault(key(a),{})[key(b)]=w;G.setdefault(key(b),{})[key(a)]=w
N=list(G);
# sambung simpul yang berdekatan (penyederhanaan garis membuang persimpangan)
from collections import defaultdict
seg=[(key((f[i]/2,f[i+1]/2)),key((f[i+2]/2,f[i+3]/2))) for c,n,f in D['j'] for i in range(0,len(f)-2,2)]
grid=defaultdict(list)
for a,b in seg:
    k=int(max(1,math.dist(a,b)//60+1))
    for t in range(k+1):
        q=(a[0]+(b[0]-a[0])*t/k,a[1]+(b[1]-a[1])*t/k);grid[(int(q[0]//80),int(q[1]//80))].append((a,b))
for p in N:
    seen=set()
    for i in(-1,0,1):
        for j in(-1,0,1):
            for a,b in grid[(int(p[0]//80)+i,int(p[1]//80)+j)]:
                if (a,b) in seen or p in(a,b):continue
                seen.add((a,b));dx,dy=b[0]-a[0],b[1]-a[1];l=dx*dx+dy*dy
                if not l:continue
                t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l));q=(a[0]+t*dx,a[1]+t*dy);e=math.dist(p,q)
                if e<3:
                    for z in(a,b):w=e+math.dist(q,z);G[p][z]=w;G[z][p]=w
def rute(a,b):
    s=min(N,key=lambda p:math.dist(p,T[a]));t=min(N,key=lambda p:math.dist(p,T[b]));Q=[(0,s)];B={s:0};pr={}
    while Q:
        c,u=heapq.heappop(Q)
        if u==t:break
        if c>B[u]:continue
        for v,w in G[u].items():
            if c+w<B.get(v,1e9):B[v]=c+w;pr[v]=u;heapq.heappush(Q,(c+w,v))
    R=[t]
    while R[-1]!=s:R.append(pr[R[-1]])
    return B[t]+math.dist(s,T[a])+math.dist(t,T[b]),R[::-1]
r=rute('masjid','kantor');print('rute',r[0],len(r[1]));json.dump({'T':T,'rute':r[1],'pj':r[0]},open('/tmp/w/pt/hit.json','w'))
