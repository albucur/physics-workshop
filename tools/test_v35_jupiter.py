#!/usr/bin/env python3
"""v35 QA suite: Jupiter (2.53 g) unlocked after Earth + gold TEST PILOT badge across all 10 Core chapters.
Runs on desktop (1280x800) and iPad landscape (1024x768)."""
import functools, http.server, json, os, socketserver, threading, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args): pass

def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    httpd = socketserver.TCPServer(('127.0.0.1', 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port

passed = 0
failed = 0
failures = []

def check(name, cond, detail=''):
    global passed, failed
    if cond:
        passed += 1
    else:
        failed += 1
        msg = f'FAIL: {name}' + (f' ({detail})' if detail else '')
        failures.append(msg)
        print(msg)

def play_tier_win(page, tier_key, seed=42):
    page.evaluate(f"PW_VERA.start('{tier_key}', {seed})")
    page.wait_for_selector('.va-run', timeout=5000)
    for _ in range(90):
        if page.locator('.va-results').count() > 0:
            break
        if page.locator('#va-next').count() > 0 and page.locator('#va-next').is_visible():
            page.locator('#va-next').click()
            page.wait_for_timeout(120)
            continue
        if page.locator('#va-go').count() > 0 and not page.locator('#va-go').is_disabled():
            page.evaluate("PW_VERA.autoPart(true)")
            page.wait_for_timeout(150)
        else:
            page.wait_for_timeout(300)
    page.wait_for_selector('.va-results', timeout=8000)

def run():
    # Static version checks
    sw_txt = open(os.path.join(ROOT, 'sw.js')).read()
    adm_txt = open(os.path.join(ROOT, 'assets/js/admin.js')).read()
    cfg_txt = open(os.path.join(ROOT, 'assets/js/vera-config.js')).read()
    check('sw.js is pw-v35', "const CACHE='pw-v35';" in sw_txt)
    check('admin.js is build v35', "const PW_BUILD='build v35';" in adm_txt)
    check('vera-config.js Jupiter unlocked after earth', "unlock:'earth'" in cfg_txt and "badge:'TEST PILOT'" in cfg_txt and "locked:true" not in cfg_txt)

    httpd, port = start_server()
    base = f'http://127.0.0.1:{port}'
    all_done_save = {
        'ch': {
            1: {'built': True, 'subs': {2: True, 3: True, 4: True}},
            2: {'subs': {1: True, 2: True, 3: True, 4: True}},
            3: {'subs': {1: True, 2: True, 3: True, 4: True, 5: True, 6: True}},
            10: {'subs': {1: True, 2: True, 3: True, 4: True}},
            4: {'subs': {1: True, 2: True, 3: True, 4: True, 5: True}},
            5: {'subs': {1: True, 2: True, 3: True, 4: True, 5: True}},
            11: {'subs': {1: True, 2: True, 3: True, 4: True, 5: True}},
            6: {'subs': {1: True, 2: True, 3: True, 4: True, 5: True}},
            7: {'subs': {1: True, 2: True, 3: True, 4: True, 5: True, 6: True}},
            8: {'subs': {1: True, 2: True, 3: True, 4: True, 5: True, 6: True, 7: True}},
            9: {'subs': {1: True, 2: True, 3: True, 4: True, 5: True}},
        }
    }

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
            for vp_name, vp in [('desktop-1280x800', {'width': 1280, 'height': 800}), ('ipad-landscape-1024x768', {'width': 1024, 'height': 768})]:
                ctx = browser.new_context(viewport=vp)
                page = ctx.new_page()
                errors = []
                bad_status = []
                page.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
                page.on('console', lambda m: errors.append(f'console.{m.type}: {m.text}') if m.type == 'error' else None)
                page.on('response', lambda r: bad_status.append(f'{r.status} {r.url}') if r.status >= 400 else None)

                # Seed a v34-compatible save (Mars cleared on ch2, Earth NOT cleared yet)
                save_pre = json.loads(json.dumps(all_done_save))
                save_pre['ch']['2']['vera'] = {'tiers': {'moon': {'runs': 1, 'best': 5, 'cleared': True}, 'mars': {'runs': 1, 'best': 4, 'cleared': True}}}
                page.goto(f'{base}/index.html', wait_until='domcontentloaded')
                page.evaluate("""(s) => {
                    localStorage.clear();
                    localStorage.setItem('pw.v1', JSON.stringify(s));
                    localStorage.setItem('pw.ui.v1', JSON.stringify({teaserSeen:true,teaserVer:1,introSeen:true,introVer:1}));
                    sessionStorage.setItem('pw.intro.seen','1');
                }""", save_pre)

                # 1. Check ch2 Vera: Earth open, Jupiter LOCKED before Earth cleared
                page.goto(f'{base}/chapters/ch2/vera.html', wait_until='networkidle')
                ovf = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                check(f'[{vp_name}] ch2 vera home no overflow', ovf <= 1, f'ovf={ovf}')
                earth_open = page.locator('.va-tier[data-t="earth"].open').count() == 1
                jup_locked = page.locator('.va-tier[data-t="jupiter"].locked').count() == 1
                jup_not_classified = page.locator('.va-tier[data-t="jupiter"].classified').count() == 0
                check(f'[{vp_name}] ch2 Earth open, Jupiter locked before Earth clear', earth_open and jup_locked and jup_not_classified)

                # 2. Clear Earth -> certifies FLIGHT CERTIFIED + unlocks Jupiter!
                play_tier_win(page, 'earth', seed=101)
                res_txt = page.locator('.va-results').inner_text()
                check(f'[{vp_name}] ch2 Earth clear shows FLIGHT CERTIFIED', 'FLIGHT CERTIFIED' in res_txt)
                check(f'[{vp_name}] ch2 Earth clear announces Jupiter unlocked', 'Jupiter (2.53 g) is now unlocked' in res_txt)

                # Back to planets -> Jupiter now OPEN!
                page.locator('#va-home').click()
                page.wait_for_selector('.va-tiers', timeout=5000)
                check(f'[{vp_name}] ch2 Jupiter unlocked immediately after Earth clear', page.locator('.va-tier[data-t="jupiter"].open').count() == 1)

                # 3. Play & clear Jupiter on ch2 -> gold TEST PILOT badge!
                play_tier_win(page, 'jupiter', seed=202)
                jres_txt = page.locator('.va-results').inner_text()
                check(f'[{vp_name}] ch2 Jupiter pass shows gold TEST PILOT stamp', page.locator('.va-stamp-gold').count() == 1 and 'TEST PILOT' in jres_txt)
                ovf_r = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                check(f'[{vp_name}] ch2 Jupiter results no overflow', ovf_r <= 1, f'ovf={ovf_r}')

                # Back to home -> both FLIGHT CERTIFIED and TEST PILOT shown
                page.locator('#va-home').click()
                page.wait_for_selector('.va-tiers', timeout=5000)
                check(f'[{vp_name}] ch2 home shows FLIGHT CERTIFIED + TEST PILOT',
                      page.locator('.va-certline').count() == 1 and page.locator('.va-tpline').count() == 1 and page.locator('.va-tpchip').count() == 1)

                # 4. Check chapter Vera tile (ch2/index.html)
                page.goto(f'{base}/chapters/ch2/index.html', wait_until='networkidle')
                tile_txt = page.locator('#va-tile').inner_text()
                check(f'[{vp_name}] ch2 Vera tile shows FLIGHT CERTIFIED + TEST PILOT',
                      'FLIGHT CERTIFIED' in tile_txt and 'TEST PILOT' in tile_txt and page.locator('#va-tile .pl.tp').count() == 1)

                # 5. Check checkrides.html hub
                page.goto(f'{base}/checkrides.html', wait_until='networkidle')
                cr_ovf = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                check(f'[{vp_name}] checkrides.html no overflow', cr_ovf <= 1, f'ovf={cr_ovf}')
                check(f'[{vp_name}] checkrides.html shows gold TEST PILOT badge + no locked Jupiter',
                      page.locator('.tpbadge').count() == 1 and page.locator('.tp.lk').count() == 0)

                # 6. Check Workshop hub (index.html)
                page.goto(f'{base}/index.html', wait_until='networkidle')
                hub_ovf = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                check(f'[{vp_name}] index.html hub no overflow', hub_ovf <= 1, f'ovf={hub_ovf}')
                check(f'[{vp_name}] index.html ch2 slot shows FLIGHT CERTIFIED + TEST PILOT',
                      page.locator('.slot[data-ch="2"] .vcert').count() == 1 and page.locator('.slot[data-ch="2"] .vtp').count() == 1)

                # 7. Spot-check Jupiter full runs on Ch III, Ch IV, Ch 5.5 (ch11), and Ch IX!
                # First mark earth cleared for all chapters in save (also tests v34->v35 save compatibility)
                page.evaluate("""() => {
                    const s = JSON.parse(localStorage.getItem('pw.v1'));
                    for (const ch of [3,10,4,5,11,6,7,8,9]) {
                        s.ch[ch].vera = {cert:true, tiers:{earth:{runs:1,best:3,cleared:true}}};
                    }
                    localStorage.setItem('pw.v1', JSON.stringify(s));
                }""")
                for ch in [3, 4, 11, 9]:
                    page.goto(f'{base}/chapters/ch{ch}/vera.html', wait_until='networkidle')
                    check(f'[{vp_name}] ch{ch} Jupiter unlocked from v34-compatible Earth save',
                          page.locator('.va-tier[data-t="jupiter"].open').count() == 1)
                    play_tier_win(page, 'jupiter', seed=300 + ch)
                    check(f'[{vp_name}] ch{ch} Jupiter run passes with gold TEST PILOT stamp',
                          page.locator('.va-stamp-gold').count() == 1)

                check(f'[{vp_name}] zero console/page errors', len(errors) == 0, '; '.join(errors[:5]))
                check(f'[{vp_name}] zero HTTP 4xx/5xx', len(bad_status) == 0, '; '.join(bad_status[:5]))
                ctx.close()
            browser.close()
    finally:
        httpd.shutdown()

    print(f'\nv35 Jupiter QA: {passed} passed, {failed} failed')
    if failed:
        sys.exit(1)

if __name__ == '__main__':
    run()
