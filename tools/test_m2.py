# v33 Milestone 2 QA: Chapter 5.5 (internal ch11). Self-contained: starts its own static server on 127.0.0.1:8735.
# Loads the ch11 hub, all 5 lessons (every tab), VERA ASKS, the SOURCE CODE vault and the Lab Archive at 1280x800, 1024x768 and 768x1024
# (console errors, uncaught exceptions, 4xx/5xx, horizontal overflow); checks every ch11 image; completes all 5 Toys and Field Tests through their hooks;
# renders all 16 ch11 SOURCE CODE cards in LITE and DEEP CODE (KaTeX errors), all 10 Lab Archive records, all 27 VERA ASKS items;
# learner-name swap Avi -> Mira; and a text scan of chapters/ch11 for Avram, BONUS, brand names and the outside-the-book phrase. Exit 0 = all pass.
import sys,os,re,glob,threading,functools,http.server,socketserver
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT=8735;B='http://127.0.0.1:%d/'%PORT
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.ThreadingTCPServer(('127.0.0.1',PORT),functools.partial(Q,directory=ROOT));threading.Thread(target=srv.serve_forever,daemon=True).start()
VP=[(1280,800),(1024,768),(768,1024)]
LESSONS=['chapters/ch11/f%d/index.html'%k for k in range(1,6)]
PAGES=['chapters/ch11/index.html']+LESSONS+['chapters/ch11/vera.html','source/index.html','archive/index.html']
fails=[];npass=0
def chk(name,ok,info=''):
    global npass
    print(('PASS ' if ok else 'FAIL ')+name+(' '+str(info) if (info and not ok) else ''))
    if ok: npass+=1
    else: fails.append(name)
def newpage(br,w,h):
    pg=br.new_page(viewport={'width':w,'height':h},has_touch=(w<1280));pg._errs=[];pg._bad=[]
    pg.on('console',lambda m: pg._errs.append(m.text) if m.type=='error' else None)
    pg.on('pageerror',lambda e: pg._errs.append('PAGEERR '+str(e)))
    pg.on('response',lambda r: pg._bad.append(str(r.status)+' '+r.url) if r.status>=400 else None)
    return pg
OVF="document.documentElement.scrollWidth>window.innerWidth+1"
def wait_until(pg,js,ms=8000):
    try: pg.wait_for_function(js,timeout=ms);return True
    except Exception: return False
# ---- 0. static text scan ----
BAD=re.compile(r'(?i:Avram|not in the bo'+'ok|Marvel|Iron ?Man|Stark|Disney|Pixar|Lego|Nintendo|Samsung|Tesla|Google|Starbucks|Coca|Pepsi|Nike|Sony|DJI|Boeing|Lockheed|Microsoft|Amazon)|\bBONUS\b')
hits=[]
for f in glob.glob(os.path.join(ROOT,'chapters/ch11/**/*.*'),recursive=True):
    for i,l in enumerate(open(f,encoding='utf8')):
        for m in BAD.finditer(l): hits.append('%s:%d %s'%(os.path.relpath(f,ROOT),i+1,m.group(0)))
chk('text scan chapters/ch11: zero Avram / BONUS / brand names',not hits,hits[:5])
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    # ---- 1. every page, every viewport, every tab ----
    for (w,h) in VP:
        for path in PAGES:
            pg=newpage(br,w,h);pg.goto(B+path);pg.wait_for_timeout(600);ov=pg.evaluate(OVF)
            if path in LESSONS:
                for t in ['toy','code','field','patch','story']:
                    pg.evaluate("t=>{const b=document.querySelector('.tab[data-s=\"'+t+'\"]');b&&b.click()}",t);pg.wait_for_timeout(250);ov=ov or pg.evaluate(OVF)
            chk('load %s @%dx%d'%(path,w,h),not pg._errs and not pg._bad and not ov,{'errs':pg._errs[:3],'404':pg._bad[:3],'overflow':ov});pg.close()
    # ---- 2. every ch11 image ----
    pg=newpage(br,1024,768);pg.goto(B+'chapters/ch11/index.html')
    names=['p%02d'%i for i in range(1,42)]+['a%d'%i for i in range(1,11)]
    res=pg.evaluate("""ns=>Promise.all(ns.map(n=>new Promise(r=>{const i=new Image();i.onload=()=>r([n,i.naturalWidth>0]);i.onerror=()=>r([n,false]);i.src='../../assets/art/ch11/'+n+'.jpg'})))""",names)
    badimg=[n for n,ok in res if not ok];chk('all 51 ch11 images load (p01-p41, a1-a10)',len(res)==51 and not badimg,badimg);pg.close()
    pg=newpage(br,1024,768);pg.goto(B+'chapters/ch11/f5/index.html');pg.wait_for_timeout(500)
    pg.evaluate("window.scrollTo(0,document.body.scrollHeight)");pg.wait_for_timeout(800)
    n=pg.evaluate("[...document.querySelectorAll('#panels img')].filter(i=>i.complete&&i.naturalWidth>0).length");chk('5.5.5 story renders 9 panels incl. swapped p40',n==9 and 'p40.jpg' in pg.evaluate("document.querySelector('#panels').innerHTML"),n);pg.close()
    def lesson(k,tab):
        pg=newpage(br,1024,768);pg.goto(B+'chapters/ch11/f%d/index.html#%s'%(k,tab));pg.wait_for_timeout(700);return pg
    # ---- 3. Toys (interactive response + full win) and Field Tests (3 stars) ----
    pg=lesson(1,'toy')
    r=pg.evaluate("(()=>{const J=PW_JARBANK;J.go(0);const v0=J.V();J.crank(4);const v1=J.V();J.setLink('par');J.setJars(3);const vp=J.V();J.setLink('ser');const vs=J.V();return [v0,v1,vp,vs]})()")
    chk('f1 toy responds (crank raises V; series > parallel)',r[1]>r[0] and r[3]>r[2],r)
    pg.evaluate("(()=>{const J=PW_JARBANK;J.go(0);J.crank(10);J.crank(30);J.go(1);J.crank(5);J.guessC(J.hidden(),'µF');J.go(2);J.setJars(4);J.setLink('par');J.crank(Math.round(Math.sqrt(2*J.target()/1000/40e-6)*40/10));J.fire()})()")
    pg.evaluate("(()=>{const J=PW_JARBANK;J.go(3);J.crank(10);J.discharge();return J.overdrive(J.ovR())})()")
    st=pg.evaluate("PW_JARBANK.state()");st['stored']=pg.evaluate("!!(PW_STORE.chapter(11).subs||{})[1]&&(PW_STORE.chapter(11).toy||{})[1]>=1");chk('f1 Jar Bank Bench complete (part online, stars saved)',st['won'] and st['stored'],{'state':st,'errs':pg._errs[:3]});pg.close()
    pg=lesson(1,'field');pg.evaluate("PW_FT111.setC(100);PW_FT111.setV(200);PW_FT111.fire()")
    s=pg.evaluate("PW_FT111.stars()");chk('f1 Pulse Supply 3 stars',s==3,{'stars':s,'errs':pg._errs[:3]});pg.close()
    pg=lesson(2,'toy')
    r=pg.evaluate("(()=>{const P=PW_BUS;P.go(0);P.setE(12);P.place('A1',4);const a=P.I();P.place('B1',4);const b=P.I();return [a,b]})()")
    chk('f2 toy responds (second branch raises current)',r[1]>r[0]>0,r)
    pg.evaluate("(()=>{const P=PW_BUS;P.go(0);P.setE(12);P.place('A1',12);P.checkM1();P.go(1);const v=P.probe('Vp'),i=P.probe('IB');P.guessR(v/i,'Ω');P.go(2);P.setE(6);P.place('A1',12);P.place('B1',12);P.place('C1',12);P.checkM3();P.go(3);P.place('A1',4);return P.overdrive(P.solve().Vt)})()")
    st=pg.evaluate("PW_BUS.state()");st['stored']=pg.evaluate("!!(PW_STORE.chapter(11).subs||{})[2]&&(PW_STORE.chapter(11).toy||{})[2]>=1");chk('f2 Power-Bus Breadboard complete (part online, stars saved)',st['won'] and st['stored'],{'state':st,'errs':pg._errs[:3]});pg.close()
    pg=lesson(2,'field')
    pg.evaluate("(()=>{const F=PW_FT112,a=F.answer();const v=F.probe('Vp'),i=F.probe(a.branch==='left'?'IL':'IR');F.setBranch(a.branch);F.setR(Math.round(v/i*10)/10);F.submit()})()")
    s=pg.evaluate("PW_FT112.stars()");chk('f2 Bus Fault Hunt 3 stars',s==3,{'stars':s,'errs':pg._errs[:3]});pg.close()
    pg=lesson(3,'toy')
    r=pg.evaluate("(()=>{const P=PW_FLATCAR;P.go(0);P.setSpeed(10);P.run();const a=P.fBefore();P.setSpeed(30);P.run();return [a,P.fBefore(),P.fAfter()]})()")
    chk('f3 toy responds (faster car, higher approach pitch)',r[1]>r[0]>440>r[2],r)
    pg.evaluate("(()=>{const P=PW_FLATCAR;P.go(0);P.setSpeed(15);P.run();P.go(1);const r=P.run(),R=r.fBefore/r.fAfter;P.guessV(343*(R-1)/(R+1),'m/s');P.go(2);const cs=P.cases();cs.forEach((c,i)=>P.runCase(i));P.judge(cs)})()")
    st=pg.evaluate("PW_FLATCAR.state()");st['stored']=pg.evaluate("!!(PW_STORE.chapter(11).subs||{})[3]&&(PW_STORE.chapter(11).toy||{})[3]>=1");chk('f3 Railway Flatcar Bench complete (part online, stars saved)',st['won'] and st['stored'],{'state':st,'errs':pg._errs[:3]});pg.close()
    pg=lesson(3,'field')
    pg.evaluate("(()=>{const F=PW_FT113,A=F.answer();F.set(0,{v:Math.round(A[0].v*10)/10,dir:'app'});F.set(1,{v:Math.round(A[1].v*10)/10,dir:'app'});F.set(2,{rej:'reject'});F.submit()})()")
    s=pg.evaluate("PW_FT113.stars()");chk('f3 Drone Pass Log 3 stars',s==3,{'stars':s,'errs':pg._errs[:3]})
    pg.evaluate("(()=>{const F=PW_FT113,A=F.answer();F.set(1,{v:13.7});return F.submit()})()");s2=pg.evaluate("(()=>{const F=PW_FT113;F.set(1,{v:13.7});return F.submit().stars})()")
    chk('f3 field test: warm sound speed for B loses the third star',s2==2,s2);pg.close()
    pg=lesson(4,'toy')
    r=pg.evaluate("(()=>{const P=PW_OPTICAL;P.go(0);P.setScreen(10);const a=P.sharp();P.setScreen(15);return [a,P.sharp(),P.v()]})()")
    chk('f4 toy responds (screen at 15 cm sharp for u = 30)',r[0]==False and r[1]==True and abs(r[2]-15)<1e-6,r)
    pg.evaluate("(()=>{const P=PW_OPTICAL;P.go(0);P.setScreen(15);P.checkM1();P.go(1);const f=P.hidden();[f+5,f+10,f+20].forEach(u=>{u=Math.min(45,Math.round(u*2)/2);P.setU(u);P.setScreen(Math.round(1/(1/f-1/u)*10)/10);P.logPair()});P.guessF(f,'cm');P.go(2);P.setLens(10);P.setU(15);P.setScreen(30);P.checkM3();P.go(3);P.setU(6);P.look();P.go(4);P.overdrive(40+P.feF())})()")
    st=pg.evaluate("PW_OPTICAL.state()");st['stored']=pg.evaluate("!!(PW_STORE.chapter(11).subs||{})[4]&&(PW_STORE.chapter(11).toy||{})[4]>=1");chk('f4 Optical Bench complete (part online, stars saved)',st['won'] and st['stored'],{'state':st,'errs':pg._errs[:3]});pg.close()
    pg=lesson(4,'field')
    pg.evaluate("(()=>{const F=PW_FT114;F.setTarget(30);F.setD(6.00);F.lock();F.setTarget(60);F.setD(5.45);F.lock();F.forecast(0.364,'cm','inv');F.submit()})()")
    s=pg.evaluate("PW_FT114.stars()");chk('f4 Visor Focus Repair 3 stars',s==3,{'stars':s,'errs':pg._errs[:3]});pg.close()
    pg=lesson(5,'toy')
    r=pg.evaluate("(()=>{const P=PW_CHLADNI;P.go(0);P.setF(400);const a=P.pattern();P.setF(870);const b=P.pattern();P.setStation('pipe');P.setF(1000);P.setL(0.15);const q=P.loud();P.setL(0.0855);return [a,b,q,P.loud()]})()")
    chk('f5 toy responds (pattern at resonance; pipe loud at lambda/4)',r[0] is None and r[1]==870 and r[3]>0.8>r[2],r)
    pg.evaluate("(()=>{const P=PW_CHLADNI;P.go(0);P.setF(540);P.go(1);[0.0855,0.2575,0.429].forEach(m=>{P.setL(m);P.mark()});P.guessV(343,'m/s');P.go(2);P.setL(0.1675);P.sweep();P.go(3);P.overdrive(0.1715)})()")
    st=pg.evaluate("PW_CHLADNI.state()");st['stored']=pg.evaluate("!!(PW_STORE.chapter(11).subs||{})[5]&&(PW_STORE.chapter(11).toy||{})[5]>=1");chk('f5 Chladni Plate & Pipe Bench complete (part online, stars saved)',st['won'] and st['stored'],{'state':st,'errs':pg._errs[:3]});pg.close()
    pg=lesson(5,'field')
    pg.evaluate("(()=>{const F=PW_FT115;F.identify(428.75,'Hz');F.setL(0.25);F.run()})()")
    s=pg.evaluate("PW_FT115.stars()");chk('f5 Helmet Resonance Check 3 stars',s==3,{'stars':s,'errs':pg._errs[:3]});pg.close()
    # ---- 4. chapter progress: hub shows 5 done, VERA tile unlocked ----
    pg=newpage(br,1024,768);pg.goto(B+'chapters/ch11/index.html');pg.wait_for_timeout(300)
    pg.evaluate("[1,2,3,4,5].forEach(k=>PW_STORE.sub(11,k))");pg.reload();pg.wait_for_timeout(600)
    d=pg.evaluate("({done:PW_STORE.chapterDone(11),cards:document.querySelectorAll('.sub.done').length,tile:!!document.querySelector('a.va-tile')})")
    chk('ch11 hub progress (5 files done) + VERA tile unlocked',d['done'] and d['cards']==5 and d['tile'],d);pg.close()
    # ---- 5. VERA ASKS: every item of every playable tier renders; chargeshare sim runs ----
    pg=newpage(br,1024,768);pg.goto(B+'chapters/ch11/vera.html');pg.wait_for_timeout(800)
    n=pg.evaluate("PW_VERA.data.items.length");chk('vera asks pool = 27',n==27,n)
    ids=pg.evaluate("PW_VERA.data.items.filter(i=>i.tier!=='jupiter').map(i=>[i.tier,i.id])");bad=[]
    for tier,iid in ids:
        pg.evaluate("a=>PW_VERA.start(a[0],7,[a[1]])",[tier,iid]);pg.wait_for_timeout(200)
        if not pg.evaluate("!!document.querySelector('#vera-root .va-opt, #vera-root .va-card, #vera-root input, #vera-root button')"): bad.append(iid)
    for t in ['moon','mars','earth']:
        pg.evaluate("t=>PW_VERA.start(t,11)",t);pg.wait_for_timeout(250)
    chk('vera asks: 23 playable items render',not bad and not pg._errs and len(ids)==23,{'bad':bad,'errs':pg._errs[:3]})
    jb=pg.evaluate("PW_VERA.data.items.filter(i=>i.tier==='jupiter').length");chk('vera asks: 4 Jupiter items banked',jb==4,jb)
    pg.evaluate("PW_VERA.start('earth',5,['E2'])");pg.wait_for_timeout(300)
    pg.evaluate("(()=>{const b=[...document.querySelectorAll('#vera-root .va-opt')];b[1]&&b[1].click()})()");pg.wait_for_timeout(300)
    pg.evaluate("(()=>{const b=[...document.querySelectorAll('#vera-root button')].find(x=>/LOCK|COMMIT|CHECK/i.test(x.textContent));b&&b.click()})()");pg.wait_for_timeout(4000)
    chk('vera chargeshare sim ran',pg.evaluate("!!document.querySelector('.va-sim svg, svg.sim')") and not pg._errs,pg._errs[:3]);pg.close()
    # ---- 6. SOURCE CODE: 16 ch11 cards, LITE and DEEP CODE, zero KaTeX errors ----
    pg=newpage(br,1024,768);pg.goto(B+'chapters/ch11/f5/index.html#code');pg.wait_for_timeout(900)
    c=pg.evaluate("PW_SC.filter(c=>c.ch===11).length");chk('16 ch11 SOURCE CODE cards',c==16,c)
    deep=pg.evaluate("PW_SC.filter(c=>c.ch===11&&c.eqFull).map(c=>c.id)");chk('DEEP CODE forms on capenergy, rcdischarge, thinlens, standing, pipes',set(deep)=={'capenergy','rcdischarge','thinlens','standing','pipes'},deep)
    ke=pg.evaluate("""(()=>{const X=PW_SCX,out={};['lite','deep'].forEach(m=>{X.setScMode(m);PW_SC.filter(c=>c.ch===11).forEach(c=>{const b=document.createElement('div');document.body.appendChild(b);X.detail(c,b);const n=b.querySelectorAll('.katex-error').length+(b.querySelector('.katex')?0:1);if(n)out[m+':'+c.id]=n;b.remove()})});X.setScMode('lite');return out})()""")
    chk('16 ch11 cards render in LITE and DEEP CODE with zero KaTeX errors',not ke and not pg._errs,{'bad':ke,'errs':pg._errs[:3]})
    calc=pg.evaluate("""PW_SC.filter(c=>c.ch===11).filter(c=>/\\\\Di|\\\\Dd|\\\\Dp|\\\\int|\\\\partial|\\\\frac\\{d/.test(c.eq)).map(c=>c.id)""")
    chk('calculus only inside DEEP CODE (no d/dt or integrals in LITE eq)',not calc,calc);pg.close()
    for kk in range(1,6):
        pg=newpage(br,1024,768);pg.goto(B+'chapters/ch11/f%d/index.html#code'%kk);pg.wait_for_timeout(700)
        k=pg.evaluate("document.querySelectorAll('.katex-error').length");chk('no KaTeX errors in 5.5.%d SOURCE CODE tab'%kk,k==0 and not pg._errs,{'katexErr':k,'errs':pg._errs[:3]});pg.close()
    # ---- 7. Lab Archive records ----
    pg=newpage(br,1024,768);okr=[];pg.goto(B+'chapters/ch11/index.html');pg.evaluate("[1,2,3,4,5].forEach(k=>PW_STORE.sub(11,k))")
    for rid in ['kiteSafely','shockParty','wheatstone','internalR','dopplerStars','sonicBoom','leeuwenhoek','eyeLens','helmholtzRes','napoleonChladni']:
        pg.goto(B+'archive/record.html?id='+rid+'&from=ch11');pg.wait_for_timeout(450)
        okr.append(pg.evaluate("[...document.images].some(i=>/ch11\\/a\\d+\\.jpg/.test(i.src)&&i.complete&&i.naturalWidth>0)"))
    back=pg.evaluate("document.querySelector('a.back').getAttribute('href')")
    chk('10 ch11 archive records open with their art (+ back link to File 5.5)',all(okr) and back=='../chapters/ch11/index.html' and not pg._errs and not pg._bad,{'ok':okr,'errs':pg._errs[:3],'404':pg._bad[:3]});pg.close()
    # ---- 8. learner-name swap ----
    pg=newpage(br,1024,768);pg.goto(B+'chapters/ch11/f1/index.html');pg.evaluate("setLearnerName('Mira')");pg.reload();pg.wait_for_timeout(800)
    t=pg.evaluate("document.body.innerText");chk('learner name swap on ch11 (Avi -> Mira)',('Mira' in t or 'MIRA' in t) and not re.search(r'\bAvi\b|\bAVI\b',t))
    pg.goto(B+'chapters/ch11/vera.html');pg.wait_for_timeout(500);pg.evaluate("PW_VERA.start('moon',5,['M1'])");pg.wait_for_timeout(300)
    t=pg.evaluate("document.getElementById('vera-root').innerText");chk('learner name swap in ch11 VERA ASKS',not re.search(r'\bAvi\b',t),t[:200])
    pg.evaluate("setLearnerName('Avi')");pg.close()
    br.close()
srv.shutdown()
print('PASSED',npass,'FAILED',len(fails),fails)
sys.exit(1 if fails else 0)
