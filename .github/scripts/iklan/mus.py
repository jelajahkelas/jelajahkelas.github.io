import numpy as np,wave
sr=44100;D=27.0;N=int(sr*(D+.5));L=np.zeros(N);R=np.zeros(N);rng=np.random.default_rng(4)
def add(x,t,g=1,pan=0):
    i=int(t*sr)
    if i>=N or i<0:return
    x=x[:N-i];L[i:i+len(x)]+=x*g*np.cos((pan+1)*np.pi/4)*1.2;R[i:i+len(x)]+=x*g*np.sin((pan+1)*np.pi/4)*1.2
T=lambda d:np.arange(int(sr*d))/sr
mf=lambda m:440*2**((m-69)/12)
def lp(x,a):
    from scipy.signal import butter,lfilter
    b,c=butter(2,a/(sr/2));return lfilter(b,c,x)
def hp(x,a):
    from scipy.signal import butter,lfilter
    b,c=butter(2,a/(sr/2),'high');return lfilter(b,c,x)
def kick():
    t=T(.32);return np.sin(2*np.pi*(48*t+ (110/18)*(1-np.exp(-t*18))*1.0))*np.exp(-t*9)+.25*np.exp(-t*220)
def clap():
    t=T(.22);n=hp(rng.standard_normal(len(t)),1100);e=np.exp(-t*22);
    for d in(.011,.022):e+=np.where(t>d,np.exp(-(t-d)*60),0)*.6
    return n*e*.32
def hat(o=False):
    t=T(.18 if o else .05);return hp(rng.standard_normal(len(t)),7000)*np.exp(-t*(18 if o else 70))*.25
def pluck(m,d=.42,b=2600):
    t=T(d);f=mf(m);x=sum(np.sin(2*np.pi*f*k*t+k)*np.exp(-t*(5+3*k))/k for k in range(1,7));return x*np.minimum(1,t*400)*.5
def bass(m,d):
    t=T(d);f=mf(m);x=np.tanh(1.6*np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t));return x*np.minimum(1,t*200)*np.minimum(1,(d-t)*60)*.5
def pad(ms,d):
    t=T(d);x=sum(np.sin(2*np.pi*mf(m)*(1+e)*t+m) for m in ms for e in(-.003,.003));return lp(x,1800)*np.minimum(1,t*4)*np.minimum(1,(d-t)*4)*.09
def whoosh(d=.5,a=400,b=5000):
    t=T(d);n=rng.standard_normal(len(t));o=np.zeros(len(t));bl=np.linspace(0,1,8)
    for i in range(8):
        s=int(i*len(t)/8);e=int((i+1)*len(t)/8);f=a*(b/a)**((i+.5)/8);seg=hp(lp(n,min(f*1.6,16000)),f*.5);w=np.interp(np.arange(len(t)),[s-len(t)//8,(s+e)//2,e+len(t)//8],[0,1,0]);o+=seg*w
    return o*np.sin(np.pi*t/d)**1.5*.55
def pop(f=500):
    t=T(.13);return np.sin(2*np.pi*(f*t+f*3*t*t))*np.exp(-t*24)*.6
def ding(m=84):
    t=T(.9);return sum(np.sin(2*np.pi*mf(m)*k*t)*np.exp(-t*(4+k*2))/k for k in(1,2,3))*.32
def boom():
    t=T(1.2);return (np.sin(2*np.pi*(38*t+6*(1-np.exp(-t*9))))*np.exp(-t*3.2)+lp(rng.standard_normal(len(t)),500)*np.exp(-t*6)*.5)*.95
def riser(d):
    t=T(d);n=hp(rng.standard_normal(len(t)),1500);f=200*(8**(t/d));return (n*.12+np.sin(2*np.pi*np.cumsum(f)/sr)*.14)*(t/d)**2
# 0-4: tegang, jam berdetak
for i in range(7):add(pluck(45+(i%2)*3,.3),i*.5,.34);add(hat(),i*.5+.25,.8,.3)
for i in range(8):add(kick(),i*.5,.35 if i<4 else .5)
add(pad([45,51,57],3.6),0,1.1);add(riser(1.6),2.02,1.0)
for i in range(8):add(whoosh(.35,600,4000),.12*i,.3,(-1)**i*.6)
add(boom(),0,.6);add(pop(200),.85,.9)
for i in range(10):add(pop(300+i*30),2+i*.1,.16)
add(whoosh(.8,300,7000),2.9,1.0);add(boom(),3.62,1.0)
# 4-26: riang, I-V-vi-IV di C
CH=[([60,64,67],36),([59,62,67],43),([60,64,69],45),([60,65,69],41)]
ME=[76,79,84,79,76,72,74,76, 74,79,83,79,74,71,72,74, 76,81,84,81,76,72,74,76, 77,81,84,86,84,81,79,77]
for b in range(44):
    t=4+b*.5
    if t>=25.5:break
    c,rt=CH[(b//4)%4];br=18.6<=t<19.0
    if not br:add(kick(),t,.85)
    if b%2:add(clap(),t,.75)
    add(hat(),t,.5,.3);add(hat(b%4==3),t+.25,.6,-.3)
    for h in(0,.25):add(bass(rt+(12 if h else 0),.22),t+h,.5)
    add(sum(np.pad(pluck(m,.3),(0,0)) for m in c)*.33,t+.25,.55,-.25)
    if b%4==0:add(pad([m-12 for m in c]+[c[0]],2.05),t,.8)
    for k in range(2):
        n=ME[(b*2+k)%32]
        if (b*2+k)%8 not in(3,6):add(pluck(n,.36),t+k*.25,.30 if t<21.5 else .38,.35)
# efek per adegan
for t in(5.85,8.85,10.85,12.85,15.85,18.4,21.35):add(whoosh(.45),t,.8)
for t in(4.35,4.75,6.1,6.5,9.1,9.5,13.1,13.5,16.05,16.4,18.7,19.1,21.75,22.1):add(pop(420),t,.6)
for t in(9.25,11.2,13.3):add(whoosh(.35,300,2500),t,.7);add(pop(240),t+.1,.9)
for t in(8.55,14.1,16.6,17.05):add(pop(900),t,.5)
add(ding(84),17.3,.9);add(ding(91),17.42,.8)
for i in range(4):add(boom()[:9000]*np.linspace(1,0,9000),18.95+i*.25,.5);add(pop(340+i*70),18.95+i*.25,.7)
for i,m in enumerate([72,76,79,84]):add(ding(m),21.75+i*.09,.6)
add(ding(88),22.5,.5);add(ding(91),22.8,.5);add(ding(96),23.2,.6)
for m in[48,60,64,67,72,76]:add(pluck(m,1.4),26,.5)
add(boom(),26,.7)
x=np.stack([L,R],1)[:int(sr*D)];f=np.ones(len(x));k=int(.6*sr);f[-k:]=np.linspace(1,0,k)**1.5;x*=f[:,None];x=np.tanh(x/np.abs(x).max()*2.2);x*=.93/np.abs(x).max()
w=wave.open('mus.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((x*32767).astype('<i2').tobytes());w.close()
