# python pasang.py vid.js vid3d.js lab.js "Unit" idmapel kelas id
import re,sys
fv,f3,fl,unit,mp,kl,vid=sys.argv[1:8]
v=open('vid.js').read();l=open('lab.js').read();t3=open('vid3d.js').read()
for f,t in((fv,v),(fl,l),(f3,t3)):
    if f=='-':continue
    for x in re.findall(r'^(?:function |async function |const |let )(\w+)',open(f).read(),re.M):
        if re.search(r'(?:function |const |let |,)'+x+r'\b *[=(]',t):print('DUP',f,x)
if f3!='-':
    s=open(f3).read();m='function get(key, build, mk = rig)';assert t3.count(m)==1;nm=[x for x in re.findall(r'^(?:async )?function (\w+)',s,re.M)]
    t3=t3.replace(m,s+m).replace("muat, siap, ",', '.join(nm)+", muat, siap, ");open('vid3d.js','w').write(t3)
    n=int(re.search(r'const V3D_V=(\d+);',v)[1]);v=v.replace(f'const V3D_V={n};',f'const V3D_V={n+1};');l=l.replace(f'const V3D_V={n};',f'const V3D_V={n+1};')
m='function noteState(';assert v.count(m)==1;open('vid.js','w').write(v.replace(m,open(fv).read()+m))
m='function lerp(a,b,t){return a+(b-a)*t}\n})();';assert l.count(m)==1;open('lab.js','w').write(l.replace(m,open(fl).read()+m))
s=open('vid-unit.js').read();a=s.index('window.VID_UNIT=')+16;e=s.index('};\n',a)
body=s[a:e+1]
import json,subprocess
o=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify('+body+'))']));o.setdefault(kl,{}).setdefault(mp,{})[unit]=vid
s=s[:a]+json.dumps(o,ensure_ascii=False,separators=(',',':'))+s[e+1:]
for k in('VID_V','LAB_V'):s=re.sub(k+r'=(\d+)',lambda m:f'{k}={int(m[1])+1}',s,count=1)
s=s.replace("'];\nwindow.LAB_UNIT",f"','{vid}'];\nwindow.LAB_UNIT");assert f"'{vid}']" in s
open('vid-unit.js','w').write(s);print(re.findall(r'(?:VID_V|LAB_V)=\d+',s))
