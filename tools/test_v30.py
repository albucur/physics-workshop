"""v30 verification: PREFLIGHT CHECK tier (29 conceptual items moved out of Jupiter), Preflight splash, Jupiter LOCKED (14 numeric items banked),
active-tier totals, All Checkrides hub, Professor/Demo Mode, build v33 / pw-v33 (v31: Jupiter banner removed). 4 viewports. Run from site root: /workspace/pw-venv/bin/python tools/test_v30.py"""
import subprocess, time, os, sys, json, re, glob
from playwright.sync_api import sync_playwright
PORT = 8830; B = 'http://localhost:%d/' % PORT
PREV = os.path.join(os.getcwd(), 'preview'); os.makedirs(PREV, exist_ok=True)
PASS = bytes([102, 111, 117, 114]).decode()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
ok = 0; bad = []
def chk(c, msg):
    global ok
    if c: ok += 1
    else: bad.append(msg); print('FAIL', msg)
PF = {2: 4, 3: 4, 4: 6, 5: 6, 6: 2, 7: 2, 8: 3, 9: 2, 10: 4, 11: 4}; JB = {2: 0, 3: 0, 4: 0, 5: 0, 6: 4, 7: 4, 8: 3, 9: 3}
# ---- static: data files
ex = json.loads(subprocess.run(['node', '-e', r'''
const fs=require('fs'),vm=require('vm');const out={};
for(const c of [2,3,4,5,6,7,8,9]){const ctx={console,Math,JSON};ctx.window=ctx;ctx.PW_VERA={fmt:x=>String(x)};ctx.document={currentScript:null};vm.createContext(ctx);
vm.runInContext(fs.readFileSync('chapters/ch'+c+'/vera-data.js','utf8'),ctx);out[c]=ctx.PW_VERA_DATA.items.map(i=>({id:i.id,tier:i.tier,num:!!i.ask,heavy:i.heavy||0,hn:i.heavyNote||''}))}
console.log(JSON.stringify(out))'''], capture_output=True, text=True).stdout)
tp = sum(1 for c in ex for i in ex[c] if i['tier'] == 'preflight'); tj = sum(1 for c in ex for i in ex[c] if i['tier'] == 'jupiter')
chk(tp == 29 and tj == 14, 'preflight 29 / banked jupiter 14 (got %d / %d)' % (tp, tj))
for c in ex:
    n = int(c); its = ex[c]
    chk(sum(i['tier'] == 'preflight' for i in its) == PF[n], 'ch%s preflight count %d' % (c, PF[n]))
    chk(sum(i['tier'] == 'jupiter' for i in its) == JB[n], 'ch%s banked jupiter count %d' % (c, JB[n]))
    chk(all(not i['num'] for i in its if i['tier'] == 'preflight'), 'ch%s preflight items are all conceptual' % c)
    chk(all(i['num'] for i in its if i['tier'] == 'jupiter'), 'ch%s banked jupiter items are all numeric' % c)
heavy = sorted((c, i['id'], i['hn']) for c in ex for i in ex[c] if i['heavy'])
chk(len(heavy) == 12, 'heavy/heavyNote flags intact in source: %d' % len(heavy))
cfg = open('assets/js/vera-config.js').read()
chk("preflightCounts:{2:4,3:4,10:4,11:4,4:6,5:6,6:2,7:2,8:3,9:2}" in cfg, 'vera-config preflightCounts matches the data files')
txt = ''
for f in glob.glob('**/*', recursive=True):
    if os.path.isfile(f) and f.endswith(('.js', '.html', '.md', '.css', '.json')) and not f.startswith(('tools/', 'preview/')):
        txt += open(f, encoding='utf-8', errors='ignore').read()
chk(re.search('not in the ' + 'bo' + 'ok', txt, re.I) is None, 'banned phrase appears 0 times')
chk(re.search(r"(password|passcode)\s*[:=]\s*['\"](?!\s*['\"])[^'\"]{3,}['\"]", txt, re.I) is None and ("'" + PASS + "'") not in open('assets/js/admin.js').read(), 'no plaintext passwords/passcodes')
chk("CACHE='pw-v33'" in open('sw.js').read(), 'sw.js CACHE pw-v33'); chk("PW_BUILD='build v33'" in open('assets/js/admin.js').read(), 'admin.js build v33')
DONE8 = "if(!localStorage.getItem('pw.v1'))localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}},4:{subs:{1:1,2:1,3:1,4:1,5:1}},5:{subs:{1:1,2:1,3:1,4:1,5:1}},6:{subs:{1:1,2:1,3:1,4:1,5:1}},7:{subs:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}},8:{subs:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}},9:{subs:{1:1,2:1,3:1,4:1,5:1}},10:{subs:{1:1,2:1,3:1,4:1}},11:{subs:{1:1,2:1,3:1,4:1,5:1}}}}));localStorage.setItem('pw.ui.v1',JSON.stringify({teaserSeen:true,teaserVer:1,introSeen:true,introVer:1}));sessionStorage.setItem('pw.intro.seen','1')"
OVF = "(()=>{const W=innerWidth;return document.documentElement.scrollWidth-W})()"
VPS = {'desktop-1440x900': (1440, 900), 'ipad-land-1024x768': (1024, 768), 'ipad-port-768x1024': (768, 1024), 'mobile-390x844': (390, 844)}
SHOTV = ('desktop-1440x900', 'ipad-land-1024x768')
def page(ctx, errs):
    p = ctx.new_page()
    p.on('console', lambda m: errs.append('console: ' + m.text) if m.type == 'error' else None)
    p.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
    p.on('response', lambda r: errs.append('http %d %s' % (r.status, r.url)) if r.status >= 400 else None)
    return p
def play_run(p):
    for _ in range(40):
        st = p.evaluate("(()=>{const S=PW_VERA.state();return S?{k:S.k,n:S.items.length}:null})()")
        if not st or st['k'] >= st['n']: break
        for _ in range(80):
            if p.locator('#va-next').count(): break
            if p.evaluate("(()=>{const g=document.querySelector('#va-go');return !!g&&!g.disabled})()"): p.evaluate('PW_VERA.autoPart(true)')
            p.wait_for_timeout(120)
        p.click('#va-next', timeout=5000); p.wait_for_timeout(80)
try:
  with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome')
    for name, (w, h) in VPS.items():
        ctx = b.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block'); ctx.add_init_script(DONE8); errs = []; p = page(ctx, errs)
        shot = lambda tag, full=False: p.screenshot(path=os.path.join(PREV, '%s-%s.png' % (name, tag)), full_page=full) if name in SHOTV else None
        # --- checkrides hub
        p.goto(B + 'checkrides.html'); p.wait_for_timeout(400)
        chk(p.locator('.tp[data-t=preflight]').count() == 10 and p.locator('.tp.lk[data-t=jupiter]').count() == 10, name + ' hub: 10 Preflight pills + 10 Jupiter LOCKED pills')
        pfs = p.eval_on_selector_all('.tp[data-t=preflight]', 'e=>e.map(x=>x.textContent)')
        chk(pfs == ['PREFLIGHT · %d' % PF[n] for n in (2, 3, 10, 4, 5, 11, 6, 7, 8, 9)], name + ' hub Preflight counts %s' % pfs)
        chk(all('0 / 4 active tiers cleared' in x for x in p.eval_on_selector_all('.prog .pc', 'e=>e.map(x=>x.textContent)')), name + ' hub totals count 4 active tiers')
        chk(p.evaluate(OVF) <= 1, name + ' hub no overflow'); shot('01-checkrides-hub', True)
        # --- chapter checkride home
        p.goto(B + 'chapters/ch2/vera.html'); p.wait_for_timeout(500)
        order = p.eval_on_selector_all('.va-tier', 'e=>e.map(x=>x.dataset.t)')
        chk(order == ['preflight', 'moon', 'mars', 'earth', 'jupiter'], name + ' tier order %s' % order)
        chk(p.locator('.va-tier.open[data-t=preflight]').count() == 1 and p.locator('.va-tier.open[data-t=moon]').count() == 1, name + ' Preflight AND Moon immediately playable')
        chk(p.locator('.va-tier.locked[data-t=mars]').count() == 1, name + ' Mars still unlocks after Moon')
        chk(p.locator('.va-tier.classified[data-t=jupiter] .va-lock').count() == 1 and 'LOCKED' in p.inner_text('.va-tier[data-t=jupiter]'), name + ' Jupiter padlock + LOCKED')
        chk('PREFLIGHT' in p.inner_text('.va-tier[data-t=preflight]') and 'Preflight Check' in p.inner_text('.va-tier[data-t=preflight]'), name + ' PREFLIGHT pill + Preflight Check title')
        chk(p.evaluate(OVF) <= 1, name + ' ch2 home no overflow')
        # v31 (owner t120u): the big horizontal Jupiter banner is gone; the locked tile alone says LOCKED and cannot launch a run
        chk(p.locator('#va-lockmsg').count() == 0 and p.locator('.va-lockmsg').count() == 0, name + ' no Jupiter banner before tapping')
        jt = p.locator('.va-tier[data-t=jupiter]'); chk(jt.get_attribute('aria-disabled') == 'true' and 'locked' in (jt.get_attribute('aria-label') or '').lower(), name + ' Jupiter tile aria-disabled + aria-label says locked')
        p.click('.va-tier[data-t=jupiter]', force=True); p.wait_for_timeout(500)
        chk(p.locator('#va-lockmsg').count() == 0 and p.locator('.va-lockmsg').count() == 0 and p.locator('[role=status]:has-text("future mission")').count() == 0, name + ' tapping Jupiter shows NO big horizontal box')
        chk(p.locator('.va-tier.classified[data-t=jupiter] .va-lock').count() == 1 and 'LOCKED' in p.inner_text('.va-tier[data-t=jupiter]'), name + ' Jupiter tile still shows padlock + LOCKED')
        chk(p.locator('#pw-grav').count() == 0 and p.evaluate('PW_VERA.state()') is None, name + ' Jupiter is non-playable (no splash, no run)')
        p.evaluate("PW_VERA.start('jupiter')"); chk(p.evaluate('PW_VERA.state()') is None, name + ' PW_VERA.start(jupiter) refuses')
        p.evaluate("PW_VERA.launch('jupiter')"); p.wait_for_timeout(300); chk(p.evaluate('PW_VERA.state()') is None and p.locator('#pw-grav').count() == 0 and p.locator('#va-lockmsg').count() == 0, name + ' PW_VERA.launch(jupiter) refuses, no banner')
        p.evaluate('window.scrollTo(0,0)'); p.wait_for_timeout(500); shot('checkride-landing')
        p.evaluate('window.scrollTo(0,0)'); p.wait_for_timeout(100); shot('02a-tier-bar')
        # --- preflight splash
        p.click('.va-tier[data-t=preflight]'); p.wait_for_timeout(1700)
        chk(p.locator('#pw-grav.pw-grav-preflight').count() == 1 and 'grounded before we light the engines' in (p.get_attribute('#pw-grav', 'aria-label') or ''), name + ' Preflight splash with Vera line')
        chk(p.evaluate('PW_VERA.state()') is None, name + ' splash plays before Question 1'); shot('03-preflight-splash')
        p.click('#pw-grav-skip'); p.wait_for_timeout(300)
        chk(p.locator('#pw-grav').count() == 0 and p.evaluate("PW_VERA.state().tier.key") == 'preflight' and p.evaluate("PW_VERA.state().items.length") == 4, name + ' SKIP -> Preflight Question 1 (4 drawn)')
        hd = p.inner_text('.va-head'); chk('PREFLIGHT' in hd and ' g' not in hd.split('·')[1] if '·' in hd else False, name + ' run header says PREFLIGHT, no planet g: %s' % hd[:60])
        chk(p.evaluate(OVF) <= 1, name + ' preflight question no overflow'); shot('02-preflight-question')
        play_run(p); t = p.inner_text('#vera-root')
        chk('LIFTOFF' in t and 'Grounded' in t, name + ' clean Preflight run lifts off')
        # --- tap-to-skip and key-skip on preflight
        p.goto(B + 'chapters/ch6/vera.html'); p.wait_for_timeout(500); p.click('.va-tier[data-t=preflight]'); p.wait_for_timeout(400)
        p.mouse.click(w // 2, h // 2); p.wait_for_timeout(300); chk(p.locator('#pw-grav').count() == 0 and p.evaluate("PW_VERA.state().items.length") == 2, name + ' ch6 (2 Preflight items): tap skips, run of 2')
        chk(p.evaluate("PW_VERA.state().pass") == 1.5, name + ' ch6 Preflight pass mark 1.5 of 2')
        # --- every chapter: preflight full run + active total reaches 100%
        if name == 'ipad-land-1024x768':
            for n in (2, 3, 10, 4, 5, 11, 6, 7, 8, 9):
                p.goto(B + 'chapters/ch%d/vera.html' % n); p.wait_for_timeout(400)
                chk(p.locator('.va-tier.classified[data-t=jupiter]').count() == 1, 'ch%d Jupiter locked' % n)
                for k in ('preflight', 'moon', 'mars', 'earth'):
                    p.evaluate("PW_VERA.start('%s')" % k); play_run(p)
                    chk('LIFTOFF' in p.inner_text('#vera-root'), 'ch%d %s clean run lifts off' % (n, k))
            p.goto(B + 'checkrides.html'); p.wait_for_timeout(400)
            pcs = p.eval_on_selector_all('.prog .pc', 'e=>e.map(x=>x.textContent)')
            chk(all('4 / 4 active tiers cleared · 100%' in x for x in pcs), 'hub reaches 100%% on active tiers with Jupiter locked %s' % pcs[:2])
            chk(p.locator('.cert').count() == 10, 'all 10 FLIGHT CERTIFIED after Earth')
            p.goto(B + 'chapters/ch2/index.html'); p.wait_for_timeout(400)
            chk('Jupiter 🔒' in p.inner_text('#va-tile') and 'Preflight ✓' in p.inner_text('#va-tile'), 'chapter tile: Preflight ✓ … Jupiter 🔒')
            p.goto(B + 'chapters/ch2/vera.html'); p.wait_for_timeout(400)
            chk(p.locator('.va-tier.classified[data-t=jupiter]').count() == 1, 'perfect Earth runs do not uncloak Jupiter while locked')
            shot('05-all-cleared-tiers')
        chk(not errs, name + ' errors %s' % errs[:3]); ctx.close()
        # --- Demo/Professor mode
        ctx = b.new_context(viewport={'width': w, 'height': h}, service_workers='block'); ctx.add_init_script("try{localStorage.setItem('pw.ui.v1',JSON.stringify({teaserSeen:true,teaserVer:1,introSeen:true,introVer:1}))}catch(e){}"); errs = []; p = page(ctx, errs)
        p.goto(B + 'index.html'); p.wait_for_timeout(300); p.click('#demobtn'); p.fill('#pw-adm-in', PASS); p.click('#pw-adm-dlg button[type=submit]'); p.wait_for_load_state(); p.wait_for_timeout(400)
        p.goto(B + 'chapters/ch7/vera.html'); p.wait_for_timeout(500)
        chk(p.locator('.va-tier.open').count() == 4 and p.locator('.va-tier.classified[data-t=jupiter]').count() == 1, name + ' Demo Mode: 4 active tiers open, Jupiter still LOCKED')
        p.evaluate("PW_VERA.start('preflight')"); p.wait_for_timeout(200)
        chk(p.locator('#pw-adm-skip').count() == 1 and p.locator('#pw-adm-ans').count() == 1, name + ' Demo Mode ribbon SKIP / SHOW ANSWER on Preflight')
        p.click('#pw-adm-ans'); p.wait_for_timeout(200); chk(p.locator('#va-peek').count() == 1, name + ' SHOW ANSWER works on Preflight')
        chk(not errs, name + ' demo errors %s' % errs[:3]); ctx.close()
    # reduced motion preflight still
    ctx = b.new_context(viewport={'width': 1024, 'height': 768}, service_workers='block', reduced_motion='reduce'); ctx.add_init_script(DONE8); errs = []; p = page(ctx, errs)
    p.goto(B + 'chapters/ch3/vera.html'); p.wait_for_timeout(400); p.click('.va-tier[data-t=preflight]'); p.wait_for_timeout(300)
    chk(p.locator('#pw-grav').count() == 1, 'reduced motion: Preflight still frame'); p.wait_for_timeout(1800)
    chk(p.locator('#pw-grav').count() == 0 and p.evaluate("!!PW_VERA.state()"), 'reduced motion: auto-advances'); chk(not errs, 'reduced motion errors %s' % errs[:3]); ctx.close()
    # auto-advance after full duration
    ctx = b.new_context(viewport={'width': 1440, 'height': 900}, service_workers='block'); ctx.add_init_script(DONE8); errs = []; p = page(ctx, errs)
    p.goto(B + 'chapters/ch4/vera.html'); p.wait_for_timeout(400); p.click('.va-tier[data-t=preflight]'); p.wait_for_timeout(4200)
    chk(p.locator('#pw-grav').count() == 0 and p.evaluate("PW_VERA.state().tier.key") == 'preflight', 'Preflight splash auto-advances once'); chk(not errs, 'auto-advance errors %s' % errs[:3]); ctx.close()
    b.close()
finally:
    srv.terminate()
print('PASS %d / FAIL %d' % (ok, len(bad)))
sys.exit(1 if bad else 0)
