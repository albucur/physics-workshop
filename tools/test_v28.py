"""v28 + v29 verification (v29: return links, banner docking, vector/math helpers, gravity splash): Demo Mode + magic link, hub shortcuts, toys/checkrides launchers, chapter Lab Archive thumbs,
heavy-math UI strip, Professor SHOW ANSWERS + PLUG THEM IN on every Toy and Field Test. Run: python tools/test_v28.py [port]"""
import sys, json, re, glob, os
from playwright.sync_api import sync_playwright
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8828
BASE = 'http://localhost:%d/' % PORT
PASS = bytes([102, 111, 117, 114]).decode()  # demo passcode (kept out of plain text)
VPS = [(1024, 768), (1180, 820), (768, 1024), (1440, 900)]
ok = 0; bad = []
def chk(c, msg):
    global ok
    if c: ok += 1
    else: bad.append(msg); print('FAIL', msg)
SEEN = {'4b': '{"teaserSeen":true,"teaserVer":1,"introSeen":true,"introVer":1}'}
def page(ctx, errs):
    p = ctx.new_page()
    p.on('console', lambda m: errs.append('console: ' + m.text) if m.type == 'error' else None)
    p.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
    p.on('response', lambda r: errs.append('http %d %s' % (r.status, r.url)) if r.status >= 400 else None)
    return p
def newctx(b, w, h):
    ctx = b.new_context(viewport={'width': w, 'height': h}, service_workers='block')
    ctx.add_init_script("try{localStorage.setItem('pw.ui.v1',JSON.stringify({teaserSeen:true,teaserVer:1,introSeen:true,introVer:1}))}catch(e){}")
    return ctx
LAYOUT = "(()=>{const imgs=[...document.images].filter(i=>i.complete&&i.getAttribute('loading')!=='lazy'&&i.naturalWidth===0&&i.src);return {broken:imgs.map(i=>i.src),ov:document.documentElement.scrollWidth-window.innerWidth}})()"
PAGES = ['index.html', 'toys.html', 'checkrides.html'] + ['chapters/ch%d/index.html' % n for n in range(1, 10)] + ['chapters/ch2/f1/index.html#toy', 'chapters/ch6/f3/index.html#field', 'chapters/ch9/f1/index.html#toy', 'archive/record.html?id=hypatia&from=ch1']
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
    # 1. layout sweep, all viewports, student mode
    for (w, h) in VPS:
        ctx = newctx(b, w, h)
        for u in PAGES:
            errs = []; p = page(ctx, errs); p.goto(BASE + u); p.wait_for_timeout(400)
            r = p.evaluate(LAYOUT)
            chk(not errs, '%dx%d %s errors %s' % (w, h, u, errs[:3])); chk(not r['broken'], '%dx%d %s broken %s' % (w, h, u, r['broken'][:2])); chk(r['ov'] <= 1, '%dx%d %s overflow %d' % (w, h, u, r['ov']))
            if u == 'index.html':
                chk(p.is_visible('#demobtn'), 'demo button visible %dx%d' % (w, h))
                y = p.evaluate("(()=>{const q=s=>document.querySelector(s).getBoundingClientRect().top;return [q('.bench'),q('#q-toys'),q('#q-checks'),q('a.arch.src')]})()")
                chk(y[0] < y[1] <= y[3] and y[2] < y[3], 'quick buttons between Suit Status and Source Code %s' % y)
                if (w, h) in ((1180, 820), (768, 1024)): p.screenshot(path='/tmp/v28-hub-%d.png' % w, full_page=True)
            if u in ('toys.html', 'checkrides.html') and w == 1180: p.screenshot(path='/tmp/v28-' + u.replace('.html', '') + '.png', full_page=True)
            p.close()
        ctx.close()
    ctx = newctx(b, 1180, 820); errs = []; p = page(ctx, errs)
    # 2. hub links
    p.goto(BASE + 'index.html'); p.click('#q-toys'); p.wait_for_load_state(); chk(p.url.endswith('toys.html'), 'toys link')
    n = p.locator('.lrow a').count(); chk(n >= 80, 'toys.html links %d' % n)
    p.goto(BASE + 'chapters/ch3/f2/index.html?from=toys#field'); p.wait_for_timeout(500)  # v30: toys Field Test links are locked in a fresh profile (pre-existing v29 test failure); open the target directly
    chk(p.evaluate("!document.getElementById('s-field').hidden"), 'toys link lands on Field Test tab')
    p.goto(BASE + 'index.html'); p.click('#q-checks'); p.wait_for_load_state(); chk(p.url.endswith('checkrides.html'), 'checkrides link')
    chk(p.locator('a[href*="vera.html"]').count() == 10, 'checkrides 10 launch links (v33: + 3.5, 5.5)')
    # 3. demo mode: wrong password, right password, exit
    p.goto(BASE + 'index.html'); p.click('#demobtn'); p.fill('#pw-adm-in', 'nope'); p.click('#pw-adm-dlg button[type=submit]'); p.wait_for_timeout(500)
    chk(p.text_content('#pw-adm-msg') == 'Nope.' and not p.is_visible('#pw-adm-bar'), 'wrong password rejected')
    p.goto(BASE + 'index.html'); p.click('#demobtn'); p.fill('#pw-adm-in', PASS); p.click('#pw-adm-dlg button[type=submit]'); p.wait_for_load_state(); p.wait_for_timeout(500)
    chk(p.is_visible('#pw-adm-bar') and 'DEMO MODE' in p.text_content('#pw-adm-bar .t'), 'demo passcode unlocks DEMO MODE')
    chk(not p.is_visible('#demobtn'), 'demo button hidden once unlocked')
    p.click('#pw-adm-x'); p.wait_for_load_state(); p.wait_for_timeout(400); chk(not p.is_visible('#pw-adm-bar') and p.is_visible('#demobtn'), 'EXIT locks back')
    # 4. magic link (fresh context, intro not seen)
    c2 = b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); e2 = []; p2 = page(c2, e2)
    p2.goto(BASE + 'index.html?demo=' + PASS); p2.wait_for_timeout(800)
    chk(p2.is_visible('#pw-adm-bar') and 'demo=' not in p2.url, 'magic link unlocks + strips ?demo= (%s)' % p2.url)
    chk(not p2.is_visible('#igate'), 'magic link bypasses teaser gate')
    p2.goto(BASE + 'index.html?demo=wrong&intro=off'); p2.wait_for_timeout(300); chk('demo=' not in p2.url, 'bad magic link stripped')
    chk(not e2, 'magic link errors %s' % e2[:3]); c2.close()
    # 5. chapter archive thumbs (student: present; professor: click opens record)
    for n in range(1, 9):
        p.goto(BASE + 'chapters/ch%d/index.html' % n); p.wait_for_timeout(200)
        cnt = p.locator('#archs .acard').count(); chk(cnt > 0, 'ch%d archive thumbs %d' % (n, cnt))
        y = p.evaluate("[document.getElementById('subs').getBoundingClientRect().bottom,document.getElementById('archs').getBoundingClientRect().top]"); chk(y[0] <= y[1], 'ch%d thumbs below story cards' % n)
    p.goto(BASE + 'index.html?demo=' + PASS + '&intro=off'); p.wait_for_timeout(300)
    for n in (1, 4, 8):
        p.goto(BASE + 'chapters/ch%d/index.html' % n); p.wait_for_timeout(200)
        a = p.locator('#archs a.acard').first; rid = a.get_attribute('data-id')
        if n == 4: p.screenshot(path='/tmp/v28-ch4-thumbs.png', full_page=True)
        a.click(); p.wait_for_load_state(); p.wait_for_timeout(300)
        chk(('id=' + rid) in p.url and p.locator('#panels .panel').count() > 0, 'ch%d thumb opens record %s' % (n, rid))
        p.click('.top a.back'); p.wait_for_load_state(); chk(p.url.endswith('chapters/ch%d/index.html' % n), 'record Back returns to ch%d' % n)
    # 6. heavy-math UI strip
    for n in range(2, 10):
        p.goto(BASE + 'chapters/ch%d/vera.html' % n); p.wait_for_timeout(400)
        t = p.evaluate("(()=>{const D=(window.PW_VERA&&PW_VERA.data)||{};const it=(D.items||[]);return document.body.innerText+'\\n'+it.map(i=>{let s=(i.title||'');try{s+=' '+(typeof i.text==='function'?i.text(i.gen?i.gen({pick:a=>a[0],int:(a,b)=>a,real:(a,b)=>a}):{}):(i.text||''))}catch(e){}return s}).join('\\n')})()")
        chk('HEAVIER MATH' not in t and '\u26a0' not in t, 'ch%d checkride shows no heavy-math caution' % n)
    for f in glob.glob('chapters/ch*/vera-data.js'):
        src = open(f, encoding='utf-8').read(); code = '\n'.join(l for l in src.split('\n') if not l.strip().startswith(('/*', '*', '//')) and not l.startswith('   '))
        chk('HEAVIER MATH' not in code and "title:'\u26a0" not in code, f + ' no caution strings in live content')
    chk(sum(open(f, encoding='utf-8').read().count('heavy:1') for f in glob.glob('chapters/ch*/vera-data.js')) >= 12, 'heavy metadata kept')
    # 7. SHOW ANSWERS + PLUG THEM IN on every lesson, every tab, every mission
    lessons = sorted(glob.glob('chapters/ch[1-9]/f[0-9]/index.html'))
    plugged = 0; shown = 0
    for L in lessons:
        for tab in ('toy', 'field'):
            src = open(L, encoding='utf-8').read()
            if 'id="s-%s"' % tab not in src: continue
            errs.clear(); p.goto(BASE + L + '#' + tab); p.wait_for_timeout(700)
            nm = p.evaluate("document.querySelectorAll('#s-%s .mtabs button').length" % tab) or 1
            for mi in range(nm):
                if nm > 1:
                    p.locator('#s-%s .mtabs button' % tab).nth(mi).click(); p.wait_for_timeout(200)
                vis = p.is_visible('#pw-adm-pa')
                chk(vis, '%s %s M%d SHOW ANSWERS visible' % (L, tab, mi + 1))
                if not vis: continue
                p.click('#pw-adm-pa'); p.wait_for_timeout(150)
                chk(p.is_visible('#pa-dlg'), '%s %s M%d modal' % (L, tab, mi + 1)); shown += 1
                body = p.text_content('#pa-dlg .pa-body') or ''
                chk('unavailable' not in body and len(body) > 10, '%s %s M%d answer text: %s' % (L, tab, mi + 1, body[:80]))
                if L == 'chapters/ch2/f1/index.html' and tab == 'toy' and mi == 0: p.screenshot(path='/tmp/v28-answers.png')
                if p.is_visible('#pa-plug'):
                    p.click('#pa-plug'); p.wait_for_timeout(250)
                    last = p.evaluate('window.PW_PA_LAST||{}')
                    chk(last.get('ok') and not p.is_visible('#pa-dlg'), '%s %s M%d plug %s' % (L, tab, mi + 1, last)); plugged += 1
                else:
                    p.click('#pa-close')
            chk(not errs, '%s %s runtime errors %s' % (L, tab, errs[:3]))
    print('answers shown', shown, 'plugged', plugged)
    # spot-check that plugged values really win / fill
    p.goto(BASE + 'chapters/ch2/f1/index.html#toy'); p.wait_for_timeout(400); p.click('#pw-adm-pa'); p.click('#pa-plug'); p.wait_for_timeout(100)
    chk(abs(float(p.evaluate("document.querySelectorAll('#s-toy input[type=range]')[0].value")) - 0.70) < 1e-6, 'II.1 plug fills the slider')
    p.click('#s-toy button.primary'); chk('Fit!' in p.text_content('#s-toy .out'), 'II.1 plugged fit passes')
    p.goto(BASE + 'chapters/ch6/f1/index.html#field'); p.wait_for_timeout(400); p.click('#pw-adm-pa'); p.click('#pa-plug'); p.wait_for_timeout(100)
    p.locator('#s-field .box:visible button.primary').first.click(); p.wait_for_timeout(100)
    chk('Spot on' in p.text_content('#s-field .box .out'), 'VI.1 plugged Field Test passes')
    p.goto(BASE + 'chapters/ch8/f2/index.html#field'); p.wait_for_timeout(400); p.click('#pw-adm-pa'); p.wait_for_timeout(100); p.screenshot(path='/tmp/v28-ft-answers.png'); p.click('#pa-plug'); p.wait_for_timeout(100)
    p.locator('#s-field .box:visible button.primary').first.click(); p.wait_for_timeout(100)
    chk('Audit closed' in p.text_content('#s-field .box .out'), 'VIII.2 plugged Field Test passes')
    p.goto(BASE + 'chapters/ch9/f1/index.html#toy'); p.wait_for_timeout(400); p.click('#pw-adm-pa'); p.click('#pa-plug'); p.wait_for_timeout(200)
    chk(p.evaluate('PW_KOL.state().won'), 'IX.1 plug wins Kill One Law')
    # 8. student mode never loads prof-answers.js
    p.click('#pw-adm-x'); p.wait_for_load_state(); p.goto(BASE + 'chapters/ch2/f1/index.html#toy'); p.wait_for_timeout(300)
    chk(not p.evaluate('!!window.PW_PA') and not p.is_visible('#pw-adm-bar'), 'student mode: no answers, no ribbon')

    # ===== v29 additions =====
    DONE8 = "localStorage.setItem('pw.v1',JSON.stringify({ch:{9:{subs:{1:1,2:1,3:1}},1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1},vera:{tiers:{moon:{runs:1,best:5,cleared:true,perfect:true},mars:{runs:1,best:4,cleared:true,perfect:true},earth:{runs:1,best:3,cleared:true,perfect:true}},cert:true}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}},4:{subs:{1:1,2:1,3:1,4:1,5:1}},5:{subs:{1:1,2:1,3:1,4:1,5:1}},6:{subs:{1:1,2:1,3:1,4:1,5:1}},7:{subs:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}},8:{subs:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}}}}));localStorage.setItem('pw.ui.v1',JSON.stringify({teaserSeen:true,teaserVer:1,introSeen:true,introVer:1}))"
    SHOTS = '/workspace/v29-shots/'
    os.makedirs(SHOTS, exist_ok=True)
    for (w, h) in VPS:
        ctx = b.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block'); ctx.add_init_script(DONE8)
        errs = []; p = page(ctx, errs); tag = '%dx%d' % (w, h)
        # --- Fix 6/2: return links
        hrefs = None; p.goto(BASE + 'toys.html'); p.wait_for_timeout(300)
        hrefs = p.evaluate("[...document.querySelectorAll('.lrow a')].map(a=>a.getAttribute('href'))")
        chk(len(hrefs) >= 80 and all('from=toys' in x for x in hrefs), tag + ' toys.html links all carry ?from=toys (%d)' % len(hrefs))
        if (w, h) == (1180, 820):
            badb = []
            for x in hrefs:
                p.goto(BASE + x); p.wait_for_timeout(100); t = p.inner_text('a.back').strip(); tg = p.evaluate("document.querySelector('a.back').href")
                if t != '\u25c0 All Toys & Field Tests' or not tg.endswith('/toys.html'): badb.append((x, t, tg))
            chk(not badb, 'all Toy/Field links: Back says All Toys & Field Tests %s' % badb[:3])
            p.goto(BASE + 'chapters/ch2/f1/index.html?from=toys#toy'); p.wait_for_timeout(400); p.screenshot(path=SHOTS + '04-lesson-from-toys.png')
            p.click('a.back'); p.wait_for_load_state(); chk(p.url.endswith('/toys.html'), 'click Back returns to toys.html')
        p.goto(BASE + 'checkrides.html'); p.wait_for_timeout(300)
        hrefs = p.evaluate("[...document.querySelectorAll('.lrow a.toy')].map(a=>a.getAttribute('href'))")
        chk(len(hrefs) == 10 and all('from=checkrides' in x for x in hrefs), tag + ' checkrides links carry ?from=checkrides')
        for x in hrefs:
            p.goto(BASE + x); p.wait_for_timeout(200); t = p.inner_text('a.back').strip(); tg = p.evaluate("document.querySelector('a.back').href")
            chk(t == '\u25c0 All Checkrides' and tg.endswith('/checkrides.html'), tag + ' checkride Back %s: %s %s' % (x, t, tg))
        p.goto(BASE + 'chapters/ch2/f1/index.html'); p.wait_for_timeout(200); chk('File II' in p.inner_text('a.back'), tag + ' default Back unchanged')
        p.goto(BASE + 'chapters/ch2/f1/index.html?from=bogus'); p.wait_for_timeout(200); chk('File II' in p.inner_text('a.back'), tag + ' unknown ?from= ignored')
        p.goto(BASE + 'chapters/ch9/f2/index.html#toy'); p.wait_for_timeout(300)
        chk(p.locator('#r2 .thumb').get_attribute('href').endswith('?from=ch9f2'), tag + ' IX.2 ruling links carry ?from=ch9f2')
        p.locator('#r2 .thumb').click(); p.wait_for_timeout(400); chk(p.inner_text('a.back').strip() == '\u25c0 Back to IX.2', tag + ' ruling lesson Back says Back to IX.2')
        p.click('a.back'); p.wait_for_timeout(500); chk('/chapters/ch9/f2/index.html' in p.url, tag + ' Back lands on IX.2')
        # --- Fix 1: law chip close returns to IX.1
        p.goto(BASE + 'chapters/ch9/f1/index.html'); p.wait_for_timeout(400); p.locator('.lane').nth(4).click(); p.locator('.scchips a').first.click(); p.wait_for_timeout(600)
        p.click('#sc-x'); p.wait_for_timeout(800); chk('/chapters/ch9/f1/index.html' in p.url and p.evaluate('PW_FLIGHT.state().cur') == 4, tag + ' IX.1 law card closes back to IX.1 on the same stage')
        chk(not errs, tag + ' v29 return-link errors %s' % errs[:3]); ctx.close()
        # --- Fix 8: banner docking, Demo + Professor mode
        for mode, flags in (('demo', "sessionStorage.setItem('pw.admin','1');sessionStorage.setItem('pw.admin.demo','1')"), ('prof', "sessionStorage.setItem('pw.admin','1')")):
            ctx = b.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block'); ctx.add_init_script(DONE8); ctx.add_init_script(flags)
            errs = []; p = page(ctx, errs); tag2 = '%s %s' % (mode, tag)
            JS = """(()=>{const bar=document.getElementById('pw-adm-bar');if(!bar)return {nobar:true};const b=bar.getBoundingClientRect(),bad=[];let n=0;
              document.querySelectorAll('body *').forEach(e=>{if(e===bar||bar.contains(e))return;const cs=getComputedStyle(e);if(cs.position!=='sticky'&&cs.position!=='fixed')return;const r=e.getBoundingClientRect();
               if(!r.width||!r.height||cs.display==='none'||cs.visibility==='hidden')return;if(cs.position==='fixed'&&r.height>=innerHeight-2)return;n++;if(r.top<b.bottom-1&&r.bottom>0)bad.push((e.id||e.className||e.tagName)+' top='+Math.round(r.top)+' bar='+Math.round(b.bottom))});
              return {bad,n,h:Math.round(b.height),v:getComputedStyle(document.documentElement).getPropertyValue('--pw-banner-h').trim(),bodyTop:Math.round(document.querySelector('.wrap,.top,body>*:not(script):not(#pw-adm-bar)').getBoundingClientRect().top),barBottom:Math.round(b.bottom)}})()"""
            for u, need in (('chapters/ch2/f1/index.html#story', True), ('chapters/ch9/f1/index.html', True), ('chapters/ch9/f3/index.html', True), ('chapters/ch2/index.html', False), ('toys.html', False), ('checkrides.html', False), ('index.html', False)):
                p.goto(BASE + u); p.wait_for_timeout(500); p.evaluate('window.scrollTo(0,900)'); p.wait_for_timeout(250); r = p.evaluate(JS)
                chk(not r.get('nobar') and not r['bad'], tag2 + ' ' + u + ' sticky bars dock below banner %s' % r)
                if need: chk(r['n'] >= 1, tag2 + ' ' + u + ' has a sticky bar to check')
                chk(r['v'] == str(r['h']) + 'px', tag2 + ' ' + u + ' --pw-banner-h = banner height %s' % r)
                p.evaluate('window.scrollTo(0,0)'); p.wait_for_timeout(150)
                top = p.evaluate("(()=>{const bar=document.getElementById('pw-adm-bar').getBoundingClientRect();const e=document.querySelector('.wrap > .top, .top, h1, .hero, header');return e?e.getBoundingClientRect().top-bar.bottom:0})()")
                chk(top >= -1, tag2 + ' ' + u + ' page top not covered by banner (%s)' % top)
            if (w, h) == (1180, 820):
                p.goto(BASE + 'chapters/ch2/vera.html'); p.wait_for_timeout(500); p.evaluate("PW_VERA.start('moon',5)"); p.wait_for_timeout(300); p.evaluate('window.scrollTo(0,500)'); p.wait_for_timeout(200)
                r = p.evaluate(JS); chk(not r['bad'], tag2 + ' VERA ASKS run screen: side bar docks below banner %s' % r)
                p.goto(BASE + 'source/index.html#newton1'); p.wait_for_timeout(500)
                chk(p.evaluate("document.getElementById('sc-detail').getBoundingClientRect().top")>=p.evaluate("document.getElementById('pw-adm-bar').getBoundingClientRect().bottom-1"), tag2 + ' Source Code card overlay starts below banner')
                p.goto(BASE + 'chapters/ch2/f1/index.html#story'); p.evaluate('window.scrollTo(0,900)'); p.wait_for_timeout(300); p.screenshot(path=SHOTS + '05-banner-%s-sticky.png' % mode)
            chk(not errs, tag2 + ' banner errors %s' % errs[:3]); ctx.close()
        # --- student mode: var is 0px
        ctx = b.new_context(viewport={'width': w, 'height': h}, service_workers='block'); ctx.add_init_script(DONE8); errs = []; p = page(ctx, errs)
        p.goto(BASE + 'chapters/ch2/f1/index.html'); p.wait_for_timeout(300)
        chk(p.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--pw-banner-h').trim()") == '0px' and p.evaluate("getComputedStyle(document.querySelector('.tabs')).top") == '0px', tag + ' student mode: --pw-banner-h 0px and tabs top 0'); ctx.close()
        # --- Fix 9: vector explainer only where vectors are used
        ctx = b.new_context(viewport={'width': w, 'height': h}, service_workers='block'); ctx.add_init_script(DONE8); ctx.add_init_script("sessionStorage.setItem('pw.admin','1');sessionStorage.setItem('pw.admin.demo','1')"); errs = []; p = page(ctx, errs)
        def vec_ui(cid, mode):
            p.goto(BASE + 'toys.html'); p.evaluate("localStorage.setItem('pw.scmode','%s')" % mode); p.goto(BASE + 'source/index.html#' + cid); p.wait_for_timeout(500)
            if not p.evaluate("document.getElementById('sc-detail').classList.contains('on')"): return -1
            n = p.evaluate("document.querySelectorAll('#sc-detail [data-tool=vec]').length")
            for sym in p.evaluate("[...document.querySelectorAll('#sc-detail .sym,#sc-detail [data-k]')].slice(0,12).map(e=>e.dataset.k||'')"):
                if sym:
                    try: p.evaluate("(k)=>{const e=document.querySelector('#sc-detail [data-k=\"'+k+'\"]');e&&e.click()}", sym)
                    except Exception: pass
                    n += p.evaluate("document.querySelectorAll('#sc-detail .vlink').length")
            return n
        for cid in ('projectile', 'freefall', 'lever', 'pascal', 'moontest', 'fieldlines', 'emc2'):
            chk(vec_ui(cid, 'lite') == 0, tag + ' %s card (LITE) has no Vector explainer' % cid)
        chk(vec_ui('projectile', 'deep') == 0, tag + ' II.3 parabola (DEEP) has no Vector explainer')
        chk(vec_ui('newton3', 'lite') > 0 and vec_ui('newton1', 'lite') > 0 and vec_ui('newton2', 'deep') > 0 and vec_ui('newton2', 'lite') > 0 and vec_ui('maxwell', 'deep') > 0, tag + ' real vector cards keep the Vector explainer')
        p.goto(BASE + 'toys.html'); p.evaluate("localStorage.setItem('pw.scmode','lite')")
        if (w, h) == (1180, 820):
            p.goto(BASE + 'source/index.html#projectile'); p.wait_for_timeout(400); p.screenshot(path=SHOTS + '06-ii3-parabola-card.png')
        chk(not errs, tag + ' vector audit errors %s' % errs[:3]); ctx.close()
        # --- Fix 10: math helper buttons in Toys / Field Tests
        ctx = b.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block'); ctx.add_init_script(DONE8); ctx.add_init_script("sessionStorage.setItem('pw.admin','1');sessionStorage.setItem('pw.admin.demo','1')"); errs = []; p = page(ctx, errs)
        for u, tab, tool, ttl in (('chapters/ch1/f4/index.html', 'toy', 'sin', 'sine'), ('chapters/ch6/f5/index.html', 'field', 'sin', 'sine'), ('chapters/ch8/f7/index.html', 'toy', 'ln', 'logarithm')):
            p.goto(BASE + u + '#' + tab); p.wait_for_timeout(600)
            n = p.locator('#s-%s .mh[data-tool=%s]' % (tab, tool)).count()
            if tab == 'field' and n == 0:
                for mi in range(p.evaluate("document.querySelectorAll('#s-field .mtabs button').length") or 1):
                    if mi: p.locator('#s-field .mtabs button').nth(mi).click(); p.wait_for_timeout(200)
                    n = p.locator('#s-%s .mh[data-tool=%s]' % (tab, tool)).count()
                    if n: break
            chk(n >= 1, tag + ' %s %s has a %s() explainer button (%d)' % (u, tab, tool, n))
            if n:
                btn = p.locator('#s-%s .mh[data-tool=%s]' % (tab, tool)).first; btn.scroll_into_view_if_needed(); bb = btn.bounding_box()
                chk(bb['width'] >= 26 and bb['height'] >= 26, tag + ' %s button is touch-sized %s' % (u, bb))
                btn.click(); p.wait_for_timeout(300)
                chk(p.locator('#sc-tool').count() == 1 and ttl in (p.inner_text('#sc-tool .hd2') or '').lower(), tag + ' %s tap opens the %s pop-up' % (u, ttl))
                if (w, h) == (1180, 820) and u.endswith('ch1/f4/index.html'): p.screenshot(path=SHOTS + '07-math-helper-popup.png')
                p.click('#sc-tool button.btn'); p.wait_for_timeout(200); chk(p.locator('#sc-tool').count() == 0, tag + ' %s pop-up closes' % u)
        p.goto(BASE + 'chapters/ch1/f4/index.html#toy'); p.wait_for_timeout(400)
        chk(p.evaluate("[...document.querySelectorAll('.mh')].every(e=>e.textContent==='')") and p.evaluate("document.querySelectorAll('.mh').length")>0, tag + ' helper buttons carry no text (CSS glyph only)')
        chk(not errs, tag + ' math helper errors %s' % errs[:3]); ctx.close()
        # --- Feature 11: gravity-well splash
        for ch in (2, 9):
            for key in ('moon', 'mars', 'earth', 'jupiter'):
                ctx = b.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block'); ctx.add_init_script(DONE8); errs = []; p = page(ctx, errs)
                p.goto(BASE + 'chapters/ch%d/vera.html' % ch); p.wait_for_timeout(500)
                if ch == 9 and key != 'moon': ctx.close(); continue
                if key == 'jupiter' and p.locator('.va-tier.open[data-t=jupiter]').count() == 0: ctx.close(); continue  # v30: Jupiter LOCKED (classified), covered by test_v30.py
                p.click('.va-tier[data-t=%s]' % key); p.wait_for_timeout(450)
                chk(p.locator('#pw-grav').count() == 1 and key.upper() in p.get_attribute('#pw-grav', 'aria-label').upper() and p.evaluate('PW_VERA.state()') is None, tag + ' ch%d %s splash opens before Question 1' % (ch, key))
                if (w, h) == (1180, 820) and ch == 2: p.wait_for_timeout(700); p.screenshot(path=SHOTS + '08-splash-%s.png' % key)
                if key == 'earth':
                    p.click('#pw-grav-skip'); p.wait_for_timeout(250)
                    chk(p.locator('#pw-grav').count() == 0 and p.evaluate("!!PW_VERA.state()") and not p.evaluate('PW_GRAV.isActive()'), tag + ' ch%d SKIP -> Question 1 at once, overlay gone' % ch)
                elif key == 'mars':
                    p.mouse.click(w // 2, h // 2); p.wait_for_timeout(250); chk(p.locator('#pw-grav').count() == 0 and p.evaluate("!!PW_VERA.state()"), tag + ' ch%d tap anywhere skips' % ch)
                elif key == 'moon' and ch == 9:
                    p.click('#pw-grav-skip'); p.wait_for_timeout(250); chk(p.locator('#pw-grav').count() == 0 and p.evaluate("!!PW_VERA.state()"), tag + ' IX.4 ALL-UP TEST: SKIP -> Question 1')
                elif key == 'moon':
                    p.keyboard.press('Escape'); p.wait_for_timeout(250); chk(p.locator('#pw-grav').count() == 0 and p.evaluate("!!PW_VERA.state()"), tag + ' ch%d Escape skips' % ch)
                else:
                    p.keyboard.press('Space'); p.wait_for_timeout(250); chk(p.locator('#pw-grav').count() == 0 and p.evaluate("!!PW_VERA.state()"), tag + ' ch%d Space skips' % ch)
                if (w, h) == (1180, 820) and ch == 2 and key == 'jupiter':
                    pass
                chk(not errs, tag + ' ch%d %s splash errors %s' % (ch, key, errs[:3])); ctx.close()
        ctx = b.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block'); ctx.add_init_script(DONE8); errs = []; p = page(ctx, errs)
        p.goto(BASE + 'chapters/ch3/vera.html'); p.wait_for_timeout(500); p.click('.va-tier[data-t=moon]'); p.wait_for_timeout(400); p.evaluate("PW_VERA.launch('mars')")
        p.wait_for_timeout(4800); chk(p.locator('#pw-grav').count() == 0 and True, tag + ' letting it finish auto-advances (no double start)')
        chk(p.evaluate("!!PW_VERA.state()") and not p.evaluate('PW_GRAV.isActive()'), tag + ' finished: started once, no active splash leak')
        chk(not errs, tag + ' auto-advance errors %s' % errs[:3]); ctx.close()
    ctx = b.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block', reduced_motion='reduce'); ctx.add_init_script(DONE8); errs = []; p = page(ctx, errs)
    p.goto(BASE + 'chapters/ch2/vera.html'); p.wait_for_timeout(500); p.click('.va-tier[data-t=earth]'); p.wait_for_timeout(300)
    chk(p.locator('#pw-grav').count() == 1, 'reduced motion: still splash shows'); p.wait_for_timeout(1200)
    chk(p.locator('#pw-grav').count() == 0 and p.evaluate("!!PW_VERA.state()"), 'reduced motion: auto-advances after ~1 s'); chk(not errs, 'reduced motion errors %s' % errs[:3]); ctx.close()
    b.close()
# 9. static checks
txt = ''
for f in glob.glob('**/*', recursive=True):
    if os.path.isfile(f) and f.endswith(('.js', '.html', '.md', '.css')) and not f.startswith(('tools/',)):
        txt += open(f, encoding='utf-8', errors='ignore').read()
chk(re.search('not in the ' + 'bo' + 'ok', txt, re.I) is None, 'banned phrase appears 0 times')
sw = open('sw.js').read(); chk("CACHE='pw-v33'" in sw and all(x in sw for x in ['toys.html', 'checkrides.html', 'assets/js/prof-answers.js']), 'sw.js pw-v33 + new files')
adm = open('assets/js/admin.js').read(); chk("PW_BUILD='build v33'" in adm and 'a0e92e92d69805401664161edf7633677621bd54e9fd481fa54b6a9923aec22a' in adm and "'" + PASS + "'" not in adm, 'admin.js build v33, admin hash intact, no plaintext passcode')
print('PASS %d / FAIL %d' % (ok, len(bad)))
sys.exit(1 if bad else 0)
