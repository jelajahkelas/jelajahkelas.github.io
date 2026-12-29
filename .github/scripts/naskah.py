import sys
from playwright.sync_api import sync_playwright as P
with P() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto('http://localhost:8770/vidtest.html');pg.wait_for_timeout(600)
    import re;s=open('/home/claude/jelajahkelas.github.io/vid.js').read();i=s.index(f'VIDS.{sys.argv[1]}=');j=s.find('\nVIDS.',i+5);j=j if j>0 else s.index('function noteState');o=[];si=0
    for sc in re.split(r"\{label:'",s[i:j])[1:]:
        si+=1
        for bi,t in enumerate(re.findall(r"\{say:'((?:[^'\\]|\\.)*)'",sc),1):o.append(f"{sys.argv[1]}_{si}_{bi}\t"+re.sub(r'[\[\]]','',t))
    print('\n'.join(o))
