# v33 Milestone 1 QA: v32 patches + Chapter 3.5 (internal ch10). Run with the local server on 127.0.0.1:8733.
# Loads the patched pages and every ch10 page at 1280x800, 1024x768 and 768x1024 (errors, 404s, horizontal overflow on every tab),
# then completes all 4 Toys and all 4 Field Tests through their hooks, opens the VERA ASKS checkride tiers, the SOURCE CODE
# library, and the Lab Archive records. Exit code 0 = all pass.
import sys,json
from playwright.sync_api import sync_playwright
B='http://127.0.0.1:8733/'
VP=[(1280,800),(1024,768),(768,1024)]
PAGES=['index.html','chapters/ch5/f4/index.html','chapters/ch9/index.html','chapters/ch10/index.html',
 'chapters/ch10/f1/index.html','chapters/ch10/f2/index.html','chapters/ch10/f3/index.html','chapters/ch10/f4/index.html',
 'chapters/ch10/vera.html','source/index.html','archive/index.html']
fails=[]
def chk(name,ok,info=''):
    print(('PASS ' if ok else 'FAIL ')+name+(' '+str(info) if info else ''))
    if not ok: fails.append(name)
def newpage(br,w,h):
    pg=br.new_page(viewport={'width':w,'height':h})
    pg._errs=[];pg._bad=[]
    pg.on('console',lambda m: pg._errs.append(m.text) if m.type=='error' else None)
    pg.on('pageerror',lambda e: pg._errs.append('PAGEERR '+str(e)))
    pg.on('response',lambda r: pg._bad.append(str(r.status)+' '+r.url) if r.status>=400 else None)
    return pg
OVF="document.documentElement.scrollWidth>window.innerWidth+1"
def wait_until(pg,js,ms=15000):
    try: pg.wait_for_function(js,timeout=ms);return True
    except Exception: return False
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    # ---- 1. load every page at every viewport ----
    for (w,h) in VP:
        for path in PAGES:
            pg=newpage(br,w,h);pg.goto(B+path);pg.wait_for_timeout(700)
            ov=pg.evaluate(OVF)
            if '/f' in path and 'ch10' in path or 'ch5/f4' in path:
                for t in ['toy','code','field','patch','story']:
                    pg.evaluate("t=>{const b=document.querySelector('.tab[data-s=\"'+t+'\"]');b&&b.click()}",t);pg.wait_for_timeout(300)
                    ov=ov or pg.evaluate(OVF)
            chk('load %s @%dx%d'%(path,w,h),not pg._errs and not pg._bad and not ov,{'errs':pg._errs[:3],'404':pg._bad[:3],'overflow':ov})
            pg.close()
    # ---- 2. Toys and Field Tests, through hooks (1024x768) ----
    def lesson(k,tab):
        pg=newpage(br,1024,768);pg.goto(B+'chapters/ch10/f%d/index.html#%s'%(k,tab));pg.wait_for_timeout(800);return pg
    # f1 Clay Drop Bench
    pg=lesson(1,'toy')
    for hcm in [20,40,60,80]:
        pg.evaluate("h=>{PW_CLAY.setBall(100);PW_CLAY.setH(h);PW_CLAY.drop()}",hcm);wait_until(pg,"!PW_CLAY.busy()");pg.evaluate("PW_CLAY.log()")
    pg.evaluate("PW_CLAY.fit('h')");pg.evaluate("PW_CLAY.go(1)");pg.evaluate("PW_CLAY.guessMass(PW_CLAY.hidden(),'g')")
    pg.evaluate("PW_CLAY.go(2)");wait_until(pg,"!PW_CLAY.busy()");pg.evaluate("PW_CLAY.predict(PW_CLAY.target().d)");wait_until(pg,"!PW_CLAY.busy()")
    pg.evaluate("PW_CLAY.go(3)");o=pg.evaluate("(()=>{const v=PW_CLAY.ov();return PW_CLAY.overdrive(v.h,v.d)})()")
    st=pg.evaluate("PW_CLAY.state()");chk('f1 toy complete',st['won'] and o['pass'],{'state':st,'stars':pg.evaluate("PW_CLAY.stars()"),'errs':pg._errs[:3]});pg.close()
    pg=lesson(1,'field')
    pg.evaluate("PW_FT101.setK(70000);PW_FT101.setPad('earth');PW_FT101.drop()");wait_until(pg,"!PW_FT101.busy()")
    pg.evaluate("PW_FT101.setPad('mars');PW_FT101.drop()");wait_until(pg,"!PW_FT101.busy()")
    s=pg.evaluate("PW_FT101.stars()");chk('f1 field test 3 stars',s==3,{'stars':s,'errs':pg._errs[:3]});pg.close()
    # f2 Whirling-Bung Bench
    pg=lesson(2,'toy')
    pg.evaluate("PW_BUNG.go(0);PW_BUNG.setM(200);PW_BUNG.setR(0.40);PW_BUNG.balance()");pg.wait_for_timeout(600);pg.evaluate("PW_BUNG.log()")
    pg.evaluate("PW_BUNG.setM(400);PW_BUNG.setR(0.40);PW_BUNG.balance()");pg.wait_for_timeout(600);pg.evaluate("PW_BUNG.log()")
    pg.evaluate("PW_BUNG.go(1);PW_BUNG.guessMass(PW_BUNG.hidden(),'g')")
    pg.evaluate("(()=>{PW_BUNG.go(2);const t=PW_BUNG.target();let b=null;for(let r=0.20;r<=0.5001;r+=0.05)for(let M=50;M<=500;M+=50){const tt=2*Math.PI*Math.sqrt(0.1*r/(M/1000*9.81)),e=Math.abs(tt-t);if(!b||e<b.e)b={r:+r.toFixed(2),M,e}}PW_BUNG.setR(b.r);PW_BUNG.setM(b.M);PW_BUNG.balance()})()");pg.wait_for_timeout(600);pg.evaluate("PW_BUNG.log()")
    pg.evaluate("PW_BUNG.go(3);PW_BUNG.balance();PW_BUNG.cut('out')");pg.wait_for_timeout(400)
    pg.evaluate("PW_BUNG.go(4);PW_BUNG.moon(0.272)")
    st=pg.evaluate("PW_BUNG.state()");chk('f2 toy complete',st['won'],{'state':st,'stars':pg.evaluate("PW_BUNG.stars()"),'errs':pg._errs[:3]});pg.close()
    pg=lesson(2,'field')
    for r in [0,1]:
        pg.evaluate("PW_FT102.setDial(PW_FT102.round()===0?25:20);PW_FT102.survey();PW_FT102.forecast(PW_FT102.answer(),'m/s');PW_FT102.run()");pg.wait_for_timeout(4500)
        if r==0: pg.evaluate("PW_FT102.next()");pg.wait_for_timeout(300)
    s=pg.evaluate("PW_FT102.stars()");chk('f2 field test 3 stars',s==3,{'stars':s,'errs':pg._errs[:3]});pg.close()
    # f3 Spring Bench
    pg=lesson(3,'toy')
    pts=pg.evaluate("(()=>{PW_SPRING.go(0);for(let i=0;i<4;i++){PW_SPRING.addMass(100);PW_SPRING.logPt()}return PW_SPRING.checkK(25,'N/m')})()")
    pg.evaluate("PW_SPRING.go(1);PW_SPRING.guessMass(PW_SPRING.hidden(),'g')")
    pg.evaluate("(()=>{PW_SPRING.go(2);const T=PW_SPRING.target(),m=Math.round(25*T*T/(4*Math.PI*Math.PI)*1000);PW_SPRING.setK3(25);PW_SPRING.setM3(m);return PW_SPRING.release()})()");pg.wait_for_timeout(500)
    pg.evaluate("PW_SPRING.go(3);PW_SPRING.release(0.04)");pg.wait_for_timeout(300);pg.evaluate("PW_SPRING.release(0.10)");pg.wait_for_timeout(300)
    st=pg.evaluate("PW_SPRING.state()");chk('f3 toy complete',st['won'],{'state':st,'k':pts,'stars':pg.evaluate("PW_SPRING.stars()"),'errs':pg._errs[:3]});pg.close()
    pg=lesson(3,'field')
    pg.evaluate("PW_FT103.setLoad(60);PW_FT103.setK(11700);PW_FT103.release()");pg.wait_for_timeout(2500)
    pg.evaluate("PW_FT103.setLoad(90);PW_FT103.setK(17550);PW_FT103.release()");pg.wait_for_timeout(2500)
    s=pg.evaluate("PW_FT103.stars()");chk('f3 field test 3 stars',s==3,{'stars':s,'errs':pg._errs[:3]});pg.close()
    # f4 Gyro & Flywheel Bench
    pg=lesson(4,'toy')
    pg.evaluate("""(()=>{PW_GYRO.go(0);const tq=PW_GYRO.target()*0.050/6;let best=null;
      for(let a=0.010;a<=0.0601;a+=0.005)for(let m=50;m<=300;m+=10){const e=Math.abs(a*m/1000*9.81-tq);if(!best||e<best.e)best={a:+a.toFixed(3),m,e}}
      PW_GYRO.setArm(best.a);PW_GYRO.setMass(best.m);return PW_GYRO.release()})()""");pg.wait_for_timeout(3500)
    pg.evaluate("PW_GYRO.go(1);PW_GYRO.setArm(0.05);PW_GYRO.setMass(200)");r=pg.evaluate("PW_GYRO.release()");pg.wait_for_timeout(2500)
    pg.evaluate("r=>PW_GYRO.guessI(r.tau*r.t/r.omega,'kg·m²')",r)
    pg.evaluate("PW_GYRO.go(2);PW_GYRO.spinGyro(110);PW_GYRO.autopilot(1);PW_GYRO.startRun()");wait_until(pg,"!PW_GYRO.running()",14000)
    pg.evaluate("PW_GYRO.go(3);PW_GYRO.spinTT();PW_GYRO.slide(0.10)")
    o=pg.evaluate("PW_GYRO.go(4);PW_GYRO.chain(120*3.73*0.8,2*Math.PI*Math.sqrt(60/12000),Math.atan(36/(15*9.81))*180/Math.PI)")
    st=pg.evaluate("PW_GYRO.state()");chk('f4 toy complete',st['won'] and o['pass'],{'state':st,'stars':pg.evaluate("PW_GYRO.stars()"),'errs':pg._errs[:3]});pg.close()
    pg=lesson(4,'field')
    pg.evaluate("PW_FT104.inertia(8.0,'kg·m²');PW_FT104.forecast(104.7,'rad/s');PW_FT104.setW(105);PW_FT104.run()");wait_until(pg,"PW_FT104.done()",8000)
    s=pg.evaluate("PW_FT104.stars()");chk('f4 field test 3 stars',s==3,{'stars':s,'heading':pg.evaluate("PW_FT104.heading()"),'errs':pg._errs[:3]});pg.close()
    # ---- 3. chapter progress: picker shows 4 done, chapter done ----
    pg=newpage(br,1024,768);pg.goto(B+'chapters/ch10/index.html')
    pg.evaluate("[1,2,3,4].forEach(k=>PW_STORE.sub(10,k))");pg.reload();pg.wait_for_timeout(700)
    d=pg.evaluate("({done:PW_STORE.chapterDone(10),cards:document.querySelectorAll('.sub.done').length,tile:!!document.querySelector('a.va-tile')})")
    chk('ch10 picker progress + VERA tile unlocked',d['done'] and d['cards']==4 and d['tile'],d);pg.close()
    # ---- 4. VERA ASKS: every item of every playable tier renders ----
    pg=newpage(br,1024,768);pg.goto(B+'chapters/ch10/index.html');pg.evaluate("[1,2,3,4].forEach(k=>PW_STORE.sub(10,k))")
    pg.goto(B+'chapters/ch10/vera.html');pg.wait_for_timeout(800)
    ids=pg.evaluate("PW_VERA.data.items.filter(i=>i.tier!=='jupiter').map(i=>[i.tier,i.id])")
    bad=[]
    for tier,iid in ids:
        pg.evaluate("a=>PW_VERA.start(a[0],7,[a[1]])",[tier,iid]);pg.wait_for_timeout(250)
        ok=pg.evaluate("!!document.querySelector('#vera-root .va-opt, #vera-root .va-card, #vera-root input, #vera-root button')")
        if not ok: bad.append(iid)
    for t in ['moon','mars','earth']:
        pg.evaluate("t=>PW_VERA.start(t,11)",t);pg.wait_for_timeout(300)
    chk('vera asks: %d items render'%len(ids),not bad and not pg._errs and len(ids)==23,{'bad':bad,'errs':pg._errs[:3]})
    n=pg.evaluate("PW_VERA.data.items.length");chk('vera asks pool = 27',n==27,n)
    pg.evaluate("PW_VERA.start('moon',5,['M2'])");pg.wait_for_timeout(300)
    pg.evaluate("(()=>{const b=[...document.querySelectorAll('#vera-root .va-opt')];b[1]&&b[1].click()})()");pg.wait_for_timeout(300)
    pg.evaluate("(()=>{const b=[...document.querySelectorAll('#vera-root button')].find(x=>/LOCK|COMMIT|CHECK/i.test(x.textContent));b&&b.click()})()");pg.wait_for_timeout(4500)
    chk('vera tangent sim ran',pg.evaluate("!!document.querySelector('.va-sim svg')") and not pg._errs,pg._errs[:3]);pg.close()
    # ---- 5. SOURCE CODE: ch10 cards exist and render ----
    pg=newpage(br,1024,768);pg.goto(B+'chapters/ch10/f4/index.html#code');pg.wait_for_timeout(1200)
    c=pg.evaluate("PW_SC.filter(c=>c.ch===10).length");chk('18 ch10 SOURCE CODE cards',c==18,c)
    k=pg.evaluate("document.querySelectorAll('.katex-error').length");chk('no KaTeX errors in 3.5.4 SOURCE CODE tab',k==0 and not pg._errs,{'katexErr':k,'errs':pg._errs[:3]});pg.close()
    for kk in [1,2,3]:
        pg=newpage(br,1024,768);pg.goto(B+'chapters/ch10/f%d/index.html#code'%kk);pg.wait_for_timeout(1000)
        k=pg.evaluate("document.querySelectorAll('.katex-error').length");chk('no KaTeX errors in 3.5.%d SOURCE CODE tab'%kk,k==0 and not pg._errs,{'katexErr':k,'errs':pg._errs[:3]});pg.close()
    # ---- 6. Lab Archive records ----
    pg=newpage(br,1024,768)
    for rid in ['mvormv2','countess','whereHalf','huygensNewton','centrifugal','hookeNewton','balanceSpring','eulerDark','spaceWheels','fallingCat']:
        pg.goto(B+'archive/record.html?id='+rid);pg.wait_for_timeout(500)
    chk('10 archive records open',not pg._errs and not pg._bad,{'errs':pg._errs[:3],'404':pg._bad[:3]});pg.close()
    # ---- 7. learner name hydration ----
    pg=newpage(br,1024,768);pg.goto(B+'chapters/ch10/f1/index.html');pg.evaluate("setLearnerName('Mira')");pg.reload();pg.wait_for_timeout(900)
    t=pg.evaluate("document.body.innerText");chk('learner name swap (Avi -> Mira)',('Mira' in t or 'MIRA' in t) and ' Avi ' not in t)
    pg.evaluate("setLearnerName('Avi')");pg.close()
    br.close()
print('FAILS',len(fails),fails)
sys.exit(1 if fails else 0)
