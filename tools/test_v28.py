"""v28 verification: Demo Mode + magic link, hub shortcuts, toys/checkrides launchers, chapter Lab Archive thumbs,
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
    p.click('a[href="chapters/ch3/f2/index.html#field"]'); p.wait_for_timeout(500)
    chk(p.evaluate("!document.getElementById('s-field').hidden"), 'toys link lands on Field Test tab')
    p.goto(BASE + 'index.html'); p.click('#q-checks'); p.wait_for_load_state(); chk(p.url.endswith('checkrides.html'), 'checkrides link')
    chk(p.locator('a[href$="vera.html"]').count() == 8, 'checkrides 8 launch links')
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
    b.close()
# 9. static checks
txt = ''
for f in glob.glob('**/*', recursive=True):
    if os.path.isfile(f) and f.endswith(('.js', '.html', '.md', '.css')) and not f.startswith(('tools/',)):
        txt += open(f, encoding='utf-8', errors='ignore').read()
chk(re.search('not in the ' + 'bo' + 'ok', txt, re.I) is None, 'banned phrase appears 0 times')
sw = open('sw.js').read(); chk("CACHE='pw-v28'" in sw and all(x in sw for x in ['toys.html', 'checkrides.html', 'assets/js/prof-answers.js']), 'sw.js pw-v28 + new files')
adm = open('assets/js/admin.js').read(); chk("PW_BUILD='build v28'" in adm and 'a0e92e92d69805401664161edf7633677621bd54e9fd481fa54b6a9923aec22a' in adm and "'" + PASS + "'" not in adm, 'admin.js build v28, admin hash intact, no plaintext passcode')
print('PASS %d / FAIL %d' % (ok, len(bad)))
sys.exit(1 if bad else 0)
