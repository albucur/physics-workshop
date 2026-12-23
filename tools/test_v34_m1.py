#!/usr/bin/env python3
"""Milestone 1 QA suite for Build the Suit v34 (Suit Boosters + Core VII/VIII Finales + Toggle + Art)."""
import functools, http.server, json, os, socketserver, threading, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SHOT_DIR = '/tmp/v34-m1-shots'
os.makedirs(SHOT_DIR, exist_ok=True)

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

def run():
    httpd, port = start_server()
    base = f'http://127.0.0.1:{port}'
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
            for vp_name, vp in [('desktop', {'width': 1280, 'height': 800}), ('ipad-landscape', {'width': 1024, 'height': 768})]:
                ctx = browser.new_context(viewport=vp)
                page = ctx.new_page()
                errors = []
                bad_status = []
                page.on('pageerror', lambda e: errors.append(f'pageerror: {e}'))
                page.on('console', lambda m: errors.append(f'console.{m.type}: {m.text}') if m.type == 'error' else None)
                page.on('response', lambda r: bad_status.append(f'{r.status} {r.url}') if r.status >= 400 else None)

                # Clear storage and skip intro modal cleanly
                page.goto(f'{base}/index.html', wait_until='networkidle')
                page.evaluate("localStorage.clear();")
                page.reload(wait_until='networkidle')
                if page.locator('#ijump').is_visible():
                    page.click('#ijump')
                    page.wait_for_timeout(300)

                # 1. Default CORE SUIT mode on Workshop home
                check(f'{vp_name}: default core pressed', page.get_attribute('#bs-core', 'aria-pressed') == 'true')
                check(f'{vp_name}: default boost unpressed', page.get_attribute('#bs-boost', 'aria-pressed') == 'false')
                check(f'{vp_name}: default OFF-SPEC hidden', page.is_hidden('#bs-led'))
                check(f'{vp_name}: default SVG hardpoints hidden', page.is_hidden('#b-hp'))
                check(f'{vp_name}: default Experimental Bay hidden', page.is_hidden('#booster-bay'))

                # 2. Flip to SUIT + BOOSTERS
                page.click('#bs-boost')
                check(f'{vp_name}: boost pressed', page.get_attribute('#bs-boost', 'aria-pressed') == 'true')
                check(f'{vp_name}: OFF-SPEC visible', page.is_visible('#bs-led'))
                check(f'{vp_name}: SVG hardpoints visible', page.is_visible('#b-hp'))
                check(f'{vp_name}: Experimental Bay visible', page.is_visible('#booster-bay'))
                check(f'{vp_name}: 3 Booster cards rendered', page.locator('#ebay-grid .ebcard').count() == 3)
                check(f'{vp_name}: zero horizontal overflow', page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 2"))

                if vp_name == 'ipad-landscape':
                    page.screenshot(path=f'{SHOT_DIR}/hub-boosters-ipad.png', full_page=True)

                # Flip back to CORE SUIT for Core checks
                page.click('#bs-core')
                check(f'{vp_name}: back to CORE hides bay', page.is_hidden('#booster-bay'))

                # 3. Source Code filtering (CORE vs BOOSTERS + DEEP CODE untouched)
                page.goto(f'{base}/source/index.html', wait_until='networkidle')
                core_cards = page.locator('.sc-card').count()
                check(f'{vp_name}: Source Code hides 4 booster cards in Core', core_cards == 165, f'got {core_cards}')
                check(f'{vp_name}: Source Code has 0 booster badges in Core', page.locator('.sc-bbadge').count() == 0)
                check(f'{vp_name}: DEEP CODE switch present', page.locator('.sc-mode').count() >= 1)

                page.evaluate("PW_STORE.setBoosters(true)")
                page.reload(wait_until='networkidle')
                boost_cards = page.locator('.sc-card').count()
                check(f'{vp_name}: Source Code shows 169 cards with Boosters ON', boost_cards == 169, f'got {boost_cards}')
                check(f'{vp_name}: Source Code shows 4 BOOSTER badges', page.locator('.sc-bbadge').count() == 4)

                # 4. Lab Archive filtering (CORE vs BOOSTERS)
                page.evaluate("PW_STORE.setBoosters(false)")
                page.goto(f'{base}/archive/index.html', wait_until='networkidle')
                core_arch = page.locator('.rec').count()
                check(f'{vp_name}: Archive hides 10 booster records in Core', page.locator('.rec.is-booster').count() == 0)

                page.evaluate("PW_STORE.setBoosters(true)")
                page.reload(wait_until='networkidle')
                boost_arch = page.locator('.rec').count()
                check(f'{vp_name}: Archive shows 10 booster records when ON', page.locator('.rec.is-booster').count() == 10 and boost_arch == core_arch + 10, f'core={core_arch} boost={boost_arch}')

                # 5. Vera Asks filtering (Ch VII & Ch VIII)
                page.evaluate("PW_STORE.setBoosters(false)")
                page.goto(f'{base}/chapters/ch8/vera.html', wait_until='networkidle')
                c8_core_counts = page.evaluate("(() => { const v = PW_VERA_DATA.items.filter(i=>!i.booster||PW_STORE.getBoosters()); return {e:v.filter(i=>i.tier==='earth').length, p:v.filter(i=>i.tier==='preflight').length}; })()")
                check(f'{vp_name}: Ch8 Vera Core pools exclude booster items', c8_core_counts['e'] == 5 and c8_core_counts['p'] == 2, str(c8_core_counts))

                page.evaluate("PW_STORE.setBoosters(true)")
                page.reload(wait_until='networkidle')
                c8_boost_counts = page.evaluate("(() => { const v = PW_VERA_DATA.items.filter(i=>!i.booster||PW_STORE.getBoosters()); return {e:v.filter(i=>i.tier==='earth').length, p:v.filter(i=>i.tier==='preflight').length}; })()")
                check(f'{vp_name}: Ch8 Vera Booster pools include booster items', c8_boost_counts['e'] == 8 and c8_boost_counts['p'] == 3, str(c8_boost_counts))

                # Launch C8E4 explicitly with Boosters ON and verify BOOSTER badge renders
                page.evaluate("PW_VERA.start('earth', 1, ['C8E4'])")
                check(f'{vp_name}: Vera Asks renders BOOSTER badge on C8E4', page.locator('.va-bbadge').count() == 1)

                # 6. All 3 Booster pages + hub
                page.goto(f'{base}/boosters/index.html', wait_until='networkidle')
                check(f'{vp_name}: Boosters hub lists 3 cards', page.locator('.bcard').count() == 3)

                page.goto(f'{base}/boosters/b1/index.html', wait_until='networkidle')
                page.click('#tab-toy')
                b1_ok = page.evaluate("PW_TRACK.solve(0); PW_TRACK.solve(1); PW_TRACK.solve(2); PW_STORE.boosterDone('b1')")
                check(f'{vp_name}: Booster 1 toy completes & saves b1', b1_ok is True)

                page.goto(f'{base}/boosters/b2/index.html', wait_until='networkidle')
                page.click('#tab-toy')
                b2_ok = page.evaluate("PW_MIRROR.solve(0); PW_MIRROR.solve(1); PW_MIRROR.solve(2); PW_STORE.boosterDone('b2')")
                check(f'{vp_name}: Booster 2 toy completes & saves b2', b2_ok is True)
                page.click('#tab-ref')
                check(f'{vp_name}: Booster 2 Referee has 2 rulings', page.locator('.bref-card').count() == 2)
                page.locator('#bref-0 .opt').first.click()
                page.locator('#bref-1 .opt').first.click()
                check(f'{vp_name}: Booster 2 Referee completes cleanly', 'BOOSTER REFEREE COMPLETE' in page.inner_text('#bref-done'))

                page.goto(f'{base}/boosters/b3/index.html', wait_until='networkidle')
                page.click('#tab-toy')
                b3_txt = page.inner_text('#s-toy')
                check(f'{vp_name}: Booster 3 updated to 169 laws (no 135)', 'sixty-nine' in b3_txt and 'thirty-five' not in b3_txt)
                b3_ok = page.evaluate("PW_BLUE.pick(0); PW_BLUE.stamp(); PW_STORE.boosterDone('b3')")
                check(f'{vp_name}: Booster 3 stamp saves b3', b3_ok is True)

                # 7. Core VII.6 closer & Core VIII.7 finale + 10-chapter markComplete()
                page.goto(f'{base}/chapters/ch7/index.html', wait_until='networkidle')
                check(f'{vp_name}: Ch VII Core lists 6 files', page.locator('#subs .sub').count() == 6)

                page.goto(f'{base}/chapters/ch7/f6/index.html#patch', wait_until='networkidle')
                page.evaluate("for(let k=1;k<=6;k++)PW_STORE.sub(7,k); window.dispatchEvent(new CustomEvent('pw-built'));")
                check(f'{vp_name}: Ch VII.6 shows CHAPTER VII COMPLETE', page.is_visible('#chapter-done') and 'CHAPTER VII COMPLETE' in page.inner_text('#chapter-done'))

                page.goto(f'{base}/chapters/ch8/f7/index.html', wait_until='networkidle')
                story_txt = page.inner_text('#s-story')
                check(f'{vp_name}: Core VIII.7 celebrates 10 of 10 systems & Rossi muon clock', '10 OF 10' in story_txt and 'ROSSI' in story_txt and 'Yukawa' not in story_txt)
                page.click('#tab-toy')
                d_ok = page.evaluate("PW_DIAG87.solve(0); PW_DIAG87.solve(1); PW_DIAG87.solve(2); PW_STORE.chapter(8).subs[7] === true")
                check(f'{vp_name}: Core VIII.7 diagnostics completes', d_ok is True)

                # markComplete() must require ALL 10 Core chapters (including 3.5=10 and 5.5=11)
                mc_test = page.evaluate("""(() => {
                    PW_STORE.reset();
                    PW_STORE.set(1,{built:true,subs:{2:true,3:true,4:true}});
                    const req={2:[1,2,3,4],3:[1,2,3,4,5,6],4:[1,2,3,4,5],5:[1,2,3,4,5],6:[1,2,3,4,5],7:[1,2,3,4,5,6],8:[1,2,3,4,5,6,7]};
                    for(const [ch,ks] of Object.entries(req)) ks.forEach(k=>PW_STORE.sub(+ch,k));
                    const withoutHalf = PW_STORE.markComplete();
                    [1,2,3,4].forEach(k=>PW_STORE.sub(10,k));
                    [1,2,3,4,5].forEach(k=>PW_STORE.sub(11,k));
                    const withAllTen = PW_STORE.markComplete();
                    return {withoutHalf, withAllTen};
                })()""")
                check(f'{vp_name}: markComplete requires 3.5 & 5.5 (all 10 Core chapters)', mc_test['withoutHalf'] is False and mc_test['withAllTen'] is True, str(mc_test))

                # 8. Legacy v33 save migration
                mig = page.evaluate("""(() => {
                    localStorage.setItem('pw.v1', JSON.stringify({
                        ch: {
                            7: {subs: {7: true}, toy: {7: 3}},
                            8: {subs: {7: true}, toy: {7: 2}},
                            9: {subs: {5: true}, card: {pick: 1, a: 1, b: 2, sw: 0, t: 1700000000}}
                        }
                    }));
                    PW_STORE.migrate();
                    return {
                        b1: PW_STORE.boosterDone('b1'),
                        b2: PW_STORE.boosterDone('b2'),
                        b3: PW_STORE.boosterDone('b3'),
                        b3pick: (PW_STORE.booster('b3').card||{}).pick
                    };
                })()""")
                check(f'{vp_name}: v33 save migration carries VII.7/VIII.7/IX.5 -> B1/B2/B3', mig['b1'] and mig['b2'] and mig['b3'] and mig['b3pick'] == 1, str(mig))

                # 9. Generated IX.1 failure art reachable
                for fname in ['fail-spin-tumble.jpg', 'fail-doppler-optics.jpg']:
                    r = page.request.get(f'{base}/assets/art/ch9/{fname}')
                    check(f'{vp_name}: art {fname} HTTP 200', r.status == 200)

                # Zero console/page errors or 404s across the entire viewport pass
                check(f'{vp_name}: zero console/page errors', len(errors) == 0, '; '.join(errors[:5]))
                check(f'{vp_name}: zero HTTP >=400 responses', len(bad_status) == 0, '; '.join(bad_status[:5]))

                ctx.close()
            browser.close()
    finally:
        httpd.shutdown()
        httpd.server_close()

    print(f'SUMMARY: {passed} passed, {failed} failed')
    if failed:
        sys.exit(1)

if __name__ == '__main__':
    run()
