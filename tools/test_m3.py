# v33 Milestone 3 QA: Workshop hub integration of Chapter 3.5 (ch10) and 5.5 (ch11).
# Self-contained: starts its own static server on 127.0.0.1:8736 and stops it when done. Run from anywhere:
#   /workspace/suit-venv/bin/python tools/test_m3.py [shots_dir]
# Hub at 1280x800, 1024x768, 768x1024: zero 404s / console errors / exceptions / horizontal overflow; curriculum order I II III 3.5 IV V 5.5 VI VII VIII (+IX);
# tile labels unclipped; into 3.5 / 5.5 and back; three new suit modules (Reaction Wheel Mk I, Pulse Bank Mk I, Zoom Visor Mk II) light on their own files
# without touching the III / V parts; counts (10 systems, 42 giants, 169 SOURCE CODE cards); SOURCE CODE vault order + KaTeX (LITE and DEEP CODE);
# Lab Archive order + records open; Toys / Checkrides lists; SUIT LOG counts; learner-name swap Avi -> Mira on the hub. Exit 0 = all pass.
import sys,os,re,threading,functools,http.server,socketserver,json
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS=sys.argv[1] if len(sys.argv)>1 else None
PORT=8736;B='http://127.0.0.1:%d/'%PORT
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.ThreadingTCPServer(('127.0.0.1',PORT),functools.partial(Q,directory=ROOT));threading.Thread(target=srv.serve_forever,daemon=True).start()
VP=[(1280,800),(1024,768),(768,1024)]
ORDER=['I','II','III','3.5','IV','V','5.5','VI','VII','VIII']
fails=[];npass=0
def chk(name,ok,info=''):
    global npass
    print(('PASS ' if ok else 'FAIL ')+name+(' '+str(info) if (info and not ok) else ''))
    if ok: npass+=1
    else: fails.append(name)
UI="localStorage.setItem('pw.ui.v1',JSON.stringify({teaserSeen:true,teaserVer:1,introSeen:true,introVer:1}));"
P_ALL={'ch':{'10':{'subs':{str(k):True for k in range(1,5)}},'11':{'subs':{str(k):True for k in range(1,6)}}}}
P_PB={'ch':{'11':{'subs':{'1':True}}}}
def init(prog=None,learner=None,extra=''):
    s="try{if(!sessionStorage.getItem('m3init')){sessionStorage.setItem('m3init','1');localStorage.clear();"+UI
    if prog is not None: s+="localStorage.setItem('pw.v1',%s);"%json.dumps(json.dumps(prog))
    if learner: s+="localStorage.setItem('pw.learner','%s');"%learner
    s+=extra+"}}catch(e){}"
    return s
def ctx_page(br,w,h,prog=None,learner=None,extra=''):
    ctx=br.new_context(viewport={'width':w,'height':h},has_touch=(w<1280),service_workers='block')
    ctx.add_init_script(init(prog,learner,extra))
    pg=ctx.new_page();pg._errs=[];pg._bad=[]
    pg.on('console',lambda m: pg._errs.append(m.text) if m.type=='error' else None)
    pg.on('pageerror',lambda e: pg._errs.append('PAGEERR '+str(e)))
    pg.on('response',lambda r: pg._bad.append(str(r.status)+' '+r.url) if r.status>=400 else None)
    return ctx,pg
OVF="document.documentElement.scrollWidth>window.innerWidth+1"
CLIP="""[...document.querySelectorAll('#grid .slot .nm,#grid .slot .pp,#grid .slot .rn,.mod b,.mod small,#ptxt,#subline')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)"""
LABCLIP="""[...document.querySelectorAll('#grid .slot:not(.ix)')].filter(s=>{const l=s.querySelector('.lab').getBoundingClientRect(),r=s.getBoundingClientRect();return l.bottom>r.bottom+1||l.right>r.right+1}).map(s=>s.dataset.roman)"""
def bodytext(pg): return pg.evaluate("document.body.innerText")
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    # ---- 1. hub at every viewport ----
    for (w,h) in VP:
        ctx,pg=ctx_page(br,w,h);pg.goto(B+'index.html');pg.wait_for_timeout(700)
        chk('hub load @%dx%d: zero errors / 404s / overflow'%(w,h),not pg._errs and not pg._bad and not pg.evaluate(OVF),{'errs':pg._errs[:3],'404':pg._bad[:3]})
        order=pg.evaluate("[...document.querySelectorAll('#grid .slot:not(.ix)')].map(s=>s.dataset.roman)")
        chk('hub DOM order I II III 3.5 IV V 5.5 VI VII VIII @%dx%d'%(w,h),order==ORDER,order)
        vis=pg.evaluate("[...document.querySelectorAll('#grid .slot:not(.ix)')].map(s=>{const r=s.getBoundingClientRect();return [Math.round(r.top),Math.round(r.left),s.dataset.roman]}).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2])")
        chk('hub visual reading order matches curriculum @%dx%d'%(w,h),vis==ORDER,vis)
        ix=pg.evaluate("(()=>{const s=[...document.querySelectorAll('#grid .slot')];return s.length===11&&s[10].id==='tile-ix'})()")
        chk('Chapter IX tile closes the wall after VIII @%dx%d'%(w,h),ix)
        clip=pg.evaluate(CLIP);lc=pg.evaluate(LABCLIP)
        chk('tile labels / module callouts unclipped @%dx%d'%(w,h),not clip and not lc,{'clip':clip[:4],'lab':lc})
        t=bodytext(pg)
        chk('hub: zero BONUS labels @%dx%d'%(w,h),'BONUS' not in t.upper())
        chk('hub counts: Ten systems / Forty giants / 0 of 10 / 3 modules @%dx%d'%(w,h),'Ten systems. Forty giants' in t and '10 of 10 Core blueprints' in t and '0 of 10 Core parts online' in t and '0 of 3 new modules' in t,re.findall(r'.*(?:systems|blueprints).*',t)[:2])
        segs=pg.evaluate("document.querySelectorAll('#segs .seg').length");chk('10 suit-status segments @%dx%d'%(w,h),segs==10,segs)
        mods=pg.evaluate("[...document.querySelectorAll('.mod')].map(m=>[m.dataset.m,m.className,m.querySelector('b').textContent])")
        chk('3 module callouts, amber (chapter open, file not done) @%dx%d'%(w,h),[m[0] for m in mods]==['rwheel','pbank','zvisor'] and all('un' in m[1].split() for m in mods) and 'Reaction Wheel Mk I' in mods[0][2] and 'Pulse Bank Mk I' in mods[1][2] and 'Zoom Visor Mk II' in mods[2][2],mods)
        tap=pg.evaluate("[...document.querySelectorAll('#grid .slot')].map(s=>s.getBoundingClientRect()).every(r=>r.width>=44&&r.height>=44)");chk('tiles are touch-sized (>=44px) @%dx%d'%(w,h),tap)
        if SHOTS and (w,h)==(1024,768): pg.screenshot(path=os.path.join(SHOTS,'hub-ipad-landscape.png'),full_page=True)
        if SHOTS and (w,h)==(768,1024): pg.screenshot(path=os.path.join(SHOTS,'hub-ipad-portrait.png'),full_page=True)
        ctx.close()
    # ---- 2. into 3.5 / 5.5 and back ----
    for roman,n in [('3.5',10),('5.5',11)]:
        for (w,h) in [(1024,768),(768,1024)]:
            ctx,pg=ctx_page(br,w,h);pg.goto(B+'index.html');pg.wait_for_timeout(500)
            pg.click('#grid .slot[data-roman="%s"]'%roman);pg.wait_for_url('**/chapters/ch%d/index.html'%n);pg.wait_for_timeout(500)
            hd=pg.evaluate("document.querySelector('h1 small').textContent")
            ok1=('HOLO-FILE '+roman) in hd
            pg.click('a.back');pg.wait_for_url('**/index.html');pg.wait_for_timeout(500)
            back=pg.evaluate("location.pathname.endsWith('/index.html')&&!location.pathname.includes('/chapters/')&&!!document.querySelector('#grid .slot[data-roman=\"%s\"]')"%roman)
            chk('hub -> Chapter %s (ch%d) -> Workshop round trip @%dx%d'%(roman,n,w,h),ok1 and back and not pg._errs and not pg._bad,{'hd':hd,'errs':pg._errs[:2],'404':pg._bad[:2]})
            ctx.close()
    # ---- 3. suit modules light on their own files ----
    ctx,pg=ctx_page(br,1024,768,prog=P_PB);pg.goto(B+'index.html');pg.wait_for_timeout(500)
    st=pg.evaluate("Object.fromEntries([...document.querySelectorAll('#suit .m')].map(g=>[g.dataset.m,g.getAttribute('class')]))")
    chk('5.5.1 done -> Pulse Bank Mk I online only',st=={'rwheel':'m un','pbank':'m on','zvisor':'m un'},st)
    t=bodytext(pg);chk('partial: 1 of 3 new modules, 0 parts online',('1 of 3 new modules' in t) and ('0 of 10 Core parts online' in t))
    ctx.close()
    for (w,h) in VP:
        ctx,pg=ctx_page(br,w,h,prog=P_ALL);pg.goto(B+'index.html');pg.wait_for_timeout(700)
        st=pg.evaluate("Object.fromEntries([...document.querySelectorAll('#suit .m')].map(g=>[g.dataset.m,g.getAttribute('class')]))")
        md=pg.evaluate("[...document.querySelectorAll('.mod')].map(m=>m.className+'|'+m.textContent)")
        chk('3.5 + 5.5 done: all 3 module shapes lit @%dx%d'%(w,h),all(v=='m on' for v in st.values()) and len(st)==3,st)
        chk('3.5 + 5.5 done: all 3 callouts ONLINE @%dx%d'%(w,h),len(md)==3 and all(x.startswith('mod on') and 'ONLINE' in x for x in md),md)
        zn=pg.evaluate("Object.fromEntries([...document.querySelectorAll('#suit .z')].map(z=>[z.dataset.z,z.getAttribute('class')]))")
        chk('waist (3.5) + legs (5.5) zones built; III boots / V arm untouched @%dx%d'%(w,h),zn['waist']=='z bt' and zn['legs']=='z bt' and zn['boots']=='z un' and zn['armR']=='z un',zn)
        tl=pg.evaluate("['3.5','5.5'].map(r=>document.querySelector('#grid .slot[data-roman=\"'+r+'\"]').className)")
        chk('3.5 + 5.5 tiles ONLINE @%dx%d'%(w,h),all('built' in c for c in tl),tl)
        t=bodytext(pg);chk('counts 2 of 10 parts online, 3 of 3 new modules @%dx%d'%(w,h),'2 of 10 Core parts online' in t and '3 of 3 new modules' in t)
        chk('unlocked hub clean @%dx%d'%(w,h),not pg._errs and not pg._bad and not pg.evaluate(OVF) and not pg.evaluate(CLIP),{'errs':pg._errs[:2]})
        if (w,h)==(1024,768):
            pg.click('#savebtn');pg.wait_for_timeout(400);sl=pg.evaluate("document.getElementById('sl-st').textContent")
            chk('SUIT LOG reads 2 of 10 parts online',sl.startswith('2 of 10 parts online'),sl);pg.click('#sl-close');pg.wait_for_timeout(300)
            if SHOTS:
                pg.evaluate("document.querySelector('.bench').scrollIntoView({block:'center'})");pg.wait_for_timeout(300)
                pg.screenshot(path=os.path.join(SHOTS,'suit-unlocked-landscape.png'),full_page=True)
        ctx.close()
    # ---- 4. SOURCE CODE vault ----
    for mode in ['lite','deep']:
        ctx,pg=ctx_page(br,1024,768,prog=P_ALL,extra="localStorage.setItem('pw.scmode','%s');"%mode);pg.goto(B+'source/index.html');pg.wait_for_timeout(1500)
        secs=pg.evaluate("[...document.querySelectorAll('#cards h3.sec')].map(h=>h.textContent.replace('CHAPTER ',''))")
        chk('vault (%s): chapter sections in curriculum order'%mode,secs==ORDER,secs)
        cnt=pg.evaluate("document.getElementById('count').textContent");tot=pg.evaluate("PW_SC.length")
        chk('vault (%s): 169 cards total (165 Core visible), 34 decrypted (ch10 18 + ch11 16)'%mode,tot==169 and cnt.startswith('34 of 165'),[tot,cnt])
        kx=pg.evaluate("[...document.querySelectorAll('.sc-card')].filter(c=>/ 3\\.5\\.| 5\\.5\\./.test(c.textContent)&&!c.classList.contains('locked')).length")
        ke=pg.evaluate("document.querySelectorAll('.katex-error').length")
        det=pg.evaluate("""(()=>{const X=PW_SCX;let n=0,bad=0;PW_SC.filter(c=>c.ch===10||c.ch===11).forEach(c=>{const b=document.createElement('div');document.body.appendChild(b);X.detail(c,b);n++;bad+=b.querySelectorAll('.katex-error').length;b.remove()});return [n,bad]})()""")
        chk('vault (%s): 34 ch10/ch11 cards render, zero KaTeX errors (cards + details)'%mode,kx==34 and ke==0 and det==[34,0] and not pg._errs and not pg._bad,{'cards':kx,'kerr':ke,'det':det,'errs':pg._errs[:2]})
        pg.evaluate("document.querySelector('.sc-card[data-id]:not(.locked)')&&0")
        ctx.close()
    # ---- 5. Lab Archive ----
    ctx,pg=ctx_page(br,1024,768,prog=P_ALL);pg.goto(B+'archive/index.html');pg.wait_for_timeout(700)
    secs=pg.evaluate("[...document.querySelectorAll('h3.sec')].map(h=>h.textContent.replace('CHAPTER ',''))")
    chk('Lab Archive sections in curriculum order (3.5 after III, 5.5 after V)',[s for s in secs if s in ORDER]==ORDER,secs)
    links=pg.evaluate("ARCHIVE_LIST.filter(r=>r[0]===10||r[0]===11).map(r=>r[4])")
    live=pg.evaluate("[...document.querySelectorAll('a.rec.open')].map(a=>new URL(a.href).searchParams.get('id'))")
    chk('all 20 ch10/ch11 records listed and open',len(links)==20 and all(l in live for l in links),[len(links),len(live)])
    chk('archive index clean',not pg._errs and not pg._bad and not pg.evaluate(OVF),pg._errs[:2])
    ctx.close()
    bad=[]
    for rid in links:
        ctx,pg=ctx_page(br,1024,768,prog=P_ALL);pg.goto(B+'archive/record.html?id='+rid);pg.wait_for_timeout(500)
        ok=pg.evaluate("[...document.images].every(i=>i.complete&&i.naturalWidth>0)&&document.body.innerText.length>200")
        if not ok or pg._errs or pg._bad: bad.append([rid,pg._errs[:1],pg._bad[:1]])
        ctx.close()
    chk('all 20 ch10/ch11 archive records open cleanly',not bad,bad[:3])
    # ---- 6. Toys + Checkrides lists ----
    ctx,pg=ctx_page(br,1024,768,prog=P_ALL);pg.goto(B+'toys.html');pg.wait_for_timeout(600)
    hs=pg.evaluate("[...document.querySelectorAll('h2.chs')].map(h=>h.textContent.split(' · ')[0].replace('Chapter ',''))")
    n10=pg.evaluate("document.querySelectorAll('a[href*=\"chapters/ch10/\"]').length");n11=pg.evaluate("document.querySelectorAll('a[href*=\"chapters/ch11/\"]').length")
    chk('Toys list: 3.5 after III, 5.5 after V; 8 + 10 toy/FT links',hs[:7]==['I','II','III','3.5','IV','V','5.5'] and n10==8 and n11==10 and not pg._errs and not pg._bad,[hs,n10,n11])
    ctx.close()
    ctx,pg=ctx_page(br,1024,768);pg.goto(B+'checkrides.html');pg.wait_for_timeout(600)
    cr=pg.evaluate("[...document.querySelectorAll('.vcard h3 small')].map(s=>s.textContent.split(' · ')[0].replace('CHAPTER ',''))")
    chk('Checkrides list: II III 3.5 IV V 5.5 VI VII VIII IX',cr==['II','III','3.5','IV','V','5.5','VI','VII','VIII','IX'] and not pg._errs and not pg._bad,cr)
    ctx.close()
    for pth in ['toys.html','checkrides.html','source/index.html','archive/index.html']:
        ctx,pg=ctx_page(br,768,1024,prog=P_ALL);pg.goto(B+pth);pg.wait_for_timeout(700)
        chk('%s @768x1024: no BONUS, no overflow, clean'%pth,'BONUS' not in bodytext(pg).upper() and not pg.evaluate(OVF) and not pg._errs and not pg._bad,pg._errs[:2])
        ctx.close()
    # ---- 7. learner name swap on the hub ----
    ctx,pg=ctx_page(br,1024,768,learner='Mira');pg.goto(B+'index.html');pg.wait_for_timeout(800)
    ALL="(()=>{const t=document.body.innerText,attrs=[...document.querySelectorAll('[alt],[title],[aria-label]')].map(e=>(e.getAttribute('alt')||'')+(e.getAttribute('title')||'')+(e.getAttribute('aria-label')||'')).join(' ');return t+' '+attrs})()"
    # the hub's own Avi line (intro still alt) is swapped; then content added later (a toast / re-render) is swapped live too
    pg.evaluate("document.getElementById('toast').textContent='Avi built the suit';PW_RENDER()");pg.wait_for_timeout(300)
    txt=pg.evaluate(ALL);ialt=pg.evaluate("(document.querySelector('#intro img')||{}).alt||''")
    res=[bool(re.search(r'\bAvi\b',txt)),'Mira built the suit' in txt,pg.evaluate("getLearnerName()"),ialt]
    chk('learner name Avi -> Mira on the hub (static alt + live-added text)',res[:3]==[False,True,'Mira'] and ('Avi' not in ialt),res)
    ctx.close()
    br.close()
srv.shutdown();srv.server_close()
print('\n%d passed, %d failed'%(npass,len(fails)))
sys.exit(1 if fails else 0)
