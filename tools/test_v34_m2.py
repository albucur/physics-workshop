#!/usr/bin/env python3
"""v34 Milestone 2 Playwright QA: 10-system Chapter IX rebuild, Toys Booster filter, build v34.
Tests Desktop (1280x800) and iPad landscape (1024x768).
"""
import os, sys, threading, http.server, socketserver
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)
    def log_message(self, *a):
        pass

def start_server():
    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port

passed = 0
failed = 0
failures = []

def ok(cond, msg):
    global passed, failed
    if cond:
        passed += 1
    else:
        failed += 1
        failures.append(msg)
        print("FAIL:", msg)

IMG_JS = "() => [...document.querySelectorAll('img')].filter(i => i.offsetParent !== null && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))"
OVF_JS = "() => document.documentElement.scrollWidth > window.innerWidth + 2"

def run():
    httpd, port = start_server()
    base = f"http://127.0.0.1:{port}/"
    viewports = [("desktop", 1280, 800), ("ipad-land", 1024, 768)]

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
            for sz, w, h in viewports:
                ctx = browser.new_context(viewport={"width": w, "height": h})
                pg = ctx.new_page()
                console_errs = []
                bad_reqs = []
                pg.on("console", lambda m: console_errs.append(m.text) if m.type == "error" else None)
                pg.on("response", lambda r: bad_reqs.append(f"{r.status} {r.url}") if r.status >= 400 else None)

                # 1. Workshop hub: build v34
                pg.goto(base + "index.html", wait_until="networkidle")
                build_txt = pg.evaluate("() => window.PW_ADMIN_API && window.PW_ADMIN_API.build")
                ok(build_txt == "build v34", f"{sz} PW_ADMIN_API.build == 'build v34' (got {build_txt})")
                ok(not pg.evaluate(OVF_JS), f"{sz} hub no horizontal overflow")

                # 2. Chapter IX hub: ten systems, 4 Core cards (no IX.5), INTEGRATED fires on IX.1-3
                pg.goto(base + "chapters/ch9/index.html", wait_until="networkidle")
                body9 = pg.inner_text("body")
                ok("Ten rings light up" in body9 and "Ten systems online" in body9, f"{sz} ch9 hub mentions ten systems")
                ok("Eight systems" not in body9 and "Eight rings" not in body9, f"{sz} ch9 hub has no stale eight systems copy")
                ok(pg.locator(".sub").count() == 4, f"{sz} ch9 hub has 4 Core cards (no IX.5)")
                ok("The Unfinished Blueprints" not in body9, f"{sz} ch9 hub excludes IX.5")
                ok(pg.locator("#ix-done").is_hidden(), f"{sz} ch9 INTEGRATED hidden before IX.1-3 done")
                ok(not pg.evaluate(OVF_JS), f"{sz} ch9 hub no overflow")
                ok(not pg.evaluate(IMG_JS), f"{sz} ch9 hub images loaded")

                # Mark IX.1-3 done (no IX.5) -> INTEGRATED visible + IX.4 unlocked
                pg.evaluate("() => { PW_STORE.sub(9,1,true); PW_STORE.sub(9,2,true); PW_STORE.sub(9,3,true); }")
                pg.reload(wait_until="networkidle")
                ok(pg.locator("#ix-done").is_visible(), f"{sz} ch9 INTEGRATED visible on IX.1-3 without IX.5")
                ok("LOCKED" not in pg.inner_text("#subs"), f"{sz} ch9 IX.4 unlocked after IX.1-3")

                # 3. IX.1: 6 stages + 3.5/5.5 chips + 11 active breakers + 2 new failure art panels
                pg.goto(base + "chapters/ch9/f1/index.html", wait_until="networkidle")
                ok(pg.evaluate("() => PW_FLIGHT.stages.length") == 6, f"{sz} IX.1 has 6 stages")
                s1_sc = pg.evaluate("() => PW_FLIGHT.stages[0].sc")
                s2_sc = pg.evaluate("() => PW_FLIGHT.stages[1].sc")
                s4_sc = pg.evaluate("() => PW_FLIGHT.stages[3].sc")
                ok("mechcons" in s1_sc and "angmom" in s1_sc, f"{sz} IX.1 stage 1 folds in 3.5")
                ok("hooke" in s2_sc and "angmom" in s2_sc, f"{sz} IX.1 stage 2 folds in 3.5")
                ok("doppler" in s4_sc and "thinlens" in s4_sc and "capacitance" in s4_sc, f"{sz} IX.1 stage 4 folds in 5.5")

                # Switch to Kill One Law tab
                pg.click("#tab-toy")
                pg.wait_for_timeout(200)
                brks = pg.evaluate("() => PW_KOL.breakers")
                ok(len(brks) == 12 and "spin" in brks and "dopopt" in brks, f"{sz} IX.1 has 11 active + 1 dep breakers ({len(brks)})")

                # Flip ANGULAR MOMENTUM breaker -> fail-spin-tumble.jpg loads
                pg.evaluate("() => { PW_KOL.select('spin'); }")
                pg.locator(".pred .opt").filter(has_text="Reaction Wheel stalls").click()
                pg.locator(".pred button.amber").click()
                pg.wait_for_timeout(300)
                spin_img = pg.evaluate("() => { const i = document.querySelector('.failview img'); return i ? {src: i.getAttribute('src'), nw: i.naturalWidth, ok: i.complete} : null; }")
                ok(spin_img and "fail-spin-tumble.jpg" in spin_img["src"] and spin_img["ok"] and spin_img["nw"] > 0, f"{sz} IX.1 spin breaker loads fail-spin-tumble.jpg ({spin_img})")

                # Flip DOPPLER & OPTICS breaker -> fail-doppler-optics.jpg loads
                pg.evaluate("() => { PW_KOL.select('dopopt'); }")
                pg.locator(".pred .opt").filter(has_text="Zoom Visor splits").click()
                pg.locator(".pred button.amber").click()
                pg.wait_for_timeout(300)
                dop_img = pg.evaluate("() => { const i = document.querySelector('.failview img'); return i ? {src: i.getAttribute('src'), nw: i.naturalWidth, ok: i.complete} : null; }")
                ok(dop_img and "fail-doppler-optics.jpg" in dop_img["src"] and dop_img["ok"] and dop_img["nw"] > 0, f"{sz} IX.1 dopopt breaker loads fail-doppler-optics.jpg ({dop_img})")

                # Solve all 11 active breakers -> win cleanly
                won = pg.evaluate("() => PW_KOL.solveAll()")
                ok(won is True, f"{sz} IX.1 PW_KOL.solveAll() wins cleanly")
                ok("11 / 11" in pg.inner_text("#kol"), f"{sz} IX.1 displays 11 / 11 victory stamp")
                ok(not pg.evaluate(OVF_JS), f"{sz} IX.1 no overflow")

                # 4. IX.2: 8 Core rulings, 9.6 -> ch10/f2, 9.7 -> ch11/f3, zero links to ch8/f7
                pg.goto(base + "chapters/ch9/f2/index.html", wait_until="networkidle")
                pg.click("#tab-toy")
                pg.wait_for_timeout(300)
                ruls = pg.evaluate("() => window.CH9_RUL.map(r => ({v:r.v, t:r.t, href:r.href, th:r.th}))")
                ok(len(ruls) == 8, f"{sz} IX.2 has 8 rulings")
                r96 = next((r for r in ruls if r["v"] == "9.6"), None)
                r97 = next((r for r in ruls if r["v"] == "9.7"), None)
                ok(r96 and r96["t"] == "CIRCLES NEED A PULL" and "ch10/f2" in r96["href"], f"{sz} IX.2 ruling 9.6 -> ch10/f2")
                ok(r97 and r97["t"] == "THE PITCH THAT SHIFTS" and "ch11/f3" in r97["href"], f"{sz} IX.2 ruling 9.7 -> ch11/f3")
                ok(all("ch8/f7" not in r["href"] for r in ruls), f"{sz} IX.2 has zero links to ch8/f7")
                # Force eager image check on ruling thumbnails
                pg.evaluate("() => document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager')")
                pg.wait_for_timeout(400)
                ok(not pg.evaluate(IMG_JS), f"{sz} IX.2 ruling thumbnails load")
                ok(pg.evaluate("() => PW_REF.solveAll()") is True, f"{sz} IX.2 solveAll wins")
                ok(not pg.evaluate(OVF_JS), f"{sz} IX.2 no overflow")

                # 5. IX.3: loads cleanly with 3.5 & 5.5 giants in tech tree
                pg.goto(base + "chapters/ch9/f3/index.html", wait_until="networkidle")
                pg.click("#tab-toy")
                pg.wait_for_timeout(250)
                tree_txt = pg.inner_text(".tree")
                for g in ["Hooke", "du Châtelet", "Euler", "Kirchhoff", "Doppler"]:
                    ok(g in tree_txt, f"{sz} IX.3 tech tree includes {g}")
                ok(not pg.evaluate(OVF_JS), f"{sz} IX.3 no overflow")

                # 6. IX.4 ALL-UP TEST: 6 new 3.5/5.5 items, all valid SC IDs, clean load
                pg.goto(base + "chapters/ch9/vera.html", wait_until="networkidle")
                vcheck = pg.evaluate("""() => {
                    const sc = new Set((window.PW_SC || []).map(c => c.id));
                    const items = (window.PW_VERA_DATA && window.PW_VERA_DATA.items) || [];
                    const want = ['C9M6','C9M7','C9R5','C9R6','C9E7','C9E8'];
                    const found = want.filter(id => items.some(it => it.id === id));
                    const badCards = [];
                    items.forEach(it => {
                        (it.cards || []).forEach(c => { if (!sc.has(c)) badCards.push(it.id + ':' + c); });
                        (it.review || []).forEach(c => { if (!sc.has(c)) badCards.push(it.id + ':' + c); });
                    });
                    const preCount = items.filter(it => it.tier === 'preflight').length;
                    return {total: items.length, found, badCards, preCount};
                }""")
                ok(len(vcheck["found"]) == 6, f"{sz} IX.4 has all 6 new 3.5/5.5 items ({vcheck['found']})")
                ok(len(vcheck["badCards"]) == 0, f"{sz} IX.4 all card refs valid ({vcheck['badCards']})")
                ok(vcheck["preCount"] == 2, f"{sz} IX.4 preflight count stays 2 ({vcheck['preCount']})")
                ok(not pg.evaluate(OVF_JS), f"{sz} IX.4 no overflow")

                # 7. Toys index: Booster filtering with toggle
                pg.goto(base + "toys.html", wait_until="networkidle")
                pg.evaluate("() => PW_STORE.setBoosters(false)")
                pg.wait_for_timeout(150)
                t_off = pg.inner_text("#list")
                ok(pg.locator("#booster-toys-hd").count() == 0, f"{sz} toys.html hides Boosters in CORE SUIT mode")
                ok("Track Reader" not in t_off and "Mirror Test" not in t_off and "The Unfinished Blueprints" not in t_off, f"{sz} toys.html Core list excludes Booster toys")
                ok("Full-Suit Diagnostics" in t_off and "Core Integration Check" in t_off, f"{sz} toys.html shows Core VIII.7 Diagnostics")

                pg.evaluate("() => PW_STORE.setBoosters(true)")
                pg.wait_for_timeout(150)
                ok(pg.locator("#booster-toys-hd").count() == 1, f"{sz} toys.html shows Suit Boosters heading when ON")
                ok(pg.locator(".booster-card").count() == 3, f"{sz} toys.html shows 3 Booster cards when ON")
                ok(pg.locator(".booster-card .bbadge").count() == 3, f"{sz} toys.html shows amber BOOSTER badges")
                bhrefs = pg.evaluate("() => [...document.querySelectorAll('.booster-card a')].map(a => a.getAttribute('href'))")
                ok(any("boosters/b1/" in h for h in bhrefs) and any("boosters/b2/" in h for h in bhrefs) and any("boosters/b3/" in h for h in bhrefs), f"{sz} toys.html Booster links point to b1/b2/b3")
                ok(not pg.evaluate(OVF_JS), f"{sz} toys.html no overflow")

                ok(len(console_errs) == 0, f"{sz} zero console errors ({console_errs[:3]})")
                ok(len(bad_reqs) == 0, f"{sz} zero 4xx/5xx responses ({bad_reqs[:3]})")
                ctx.close()
            browser.close()
    finally:
        httpd.shutdown()

    print(f"\ntest_v34_m2.py: {passed}/{passed+failed} passed")
    if failures:
        print("FAILURES:")
        for f in failures:
            print(" -", f)
        sys.exit(1)

if __name__ == "__main__":
    run()
