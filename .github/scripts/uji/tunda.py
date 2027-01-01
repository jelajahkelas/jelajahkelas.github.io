src=open('/home/claude/jelajahkelas.github.io/.github/scripts/uji/masuk.py').read();exec(src[:src.index('S=[')])
with P() as p:
    x=p.chromium.launch().new_context(service_workers='block');g=x.new_page();g.add_init_script((STUB%'(JSON.parse(localStorage.getItem("uji_c")||"{}"))'));
    g.goto('http://localhost:8770/favicon.ico');g.evaluate("localStorage.setItem('uji_c','{\"server\":\"macet\"}')")
    g.goto('http://localhost:8770/',wait_until='commit');g.wait_for_timeout(12500);g.evaluate("()=>{P.uji+=5;P.xp+=5;save()}");g.wait_for_timeout(1800);print('tunda',g.evaluate("!!localStorage.getItem('jk_tunda')"))
    for c in ('{}','{"baru":1}'):
        h=x.new_page();h.add_init_script((STUB%'(JSON.parse(localStorage.getItem("uji_c")||"{}"))'));t=g.evaluate("localStorage.getItem('jk_tunda')") if c=='{}' else t
        h.goto('http://localhost:8770/favicon.ico');h.evaluate("([a,b])=>{localStorage.setItem('uji_c',a);localStorage.setItem('jk_tunda',b)}",[c,t]);h.goto('http://localhost:8770/',wait_until='commit');h.wait_for_timeout(4500)
        print(c,'data',h.evaluate("P.uji"),'tulis',h.evaluate("__tulis.filter(a=>a[0]==='users/u1'&&a[2]!=null)"),'tunda',h.evaluate("!!localStorage.getItem('jk_tunda')"))
