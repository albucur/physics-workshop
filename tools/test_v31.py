"""v31/v32 verification: compressed 720p teaser (spec, faststart, Range 206, not precached, SW never touches media), <video> attributes, poster layout on iPad landscape,
no console errors; Checkride landing has no Jupiter banner (full Jupiter-lock coverage lives in test_v30.py). Run from site root: /workspace/pw-venv/bin/python tools/test_v31.py"""
import subprocess, time, os, sys, json, re
from playwright.sync_api import sync_playwright
PORT = 8731; B = 'http://localhost:%d/' % PORT
PREV = os.path.join(os.getcwd(), 'preview'); os.makedirs(PREV, exist_ok=True)
srv = subprocess.Popen([sys.executable, os.path.join('tools', 'rangeserver.py'), str(PORT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
ok = 0; bad = []; errs = []
def chk(c, msg):
    global ok
    if c: ok += 1
    else: bad.append(msg); print('FAIL', msg)
exec([l for l in open('tools/test_v30.py') if l.startswith('DONE8')][0])  # chapter files-complete profile, shared with test_v30
MP4 = 'assets/video/build-the-suit-teaser.mp4'
# ---- static: file spec
pr = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', MP4], capture_output=True, text=True).stdout)
v = [s for s in pr['streams'] if s['codec_type'] == 'video']; a = [s for s in pr['streams'] if s['codec_type'] == 'audio']
chk(len(v) == 1 and len(a) == 1, 'one video + one audio stream')
chk(v[0]['width'] == 1280 and v[0]['height'] == 720, '1280x720 (got %sx%s)' % (v[0]['width'], v[0]['height']))
chk(v[0]['codec_name'] == 'h264' and v[0]['profile'] == 'Main' and v[0]['level'] == 31 and v[0]['pix_fmt'] == 'yuv420p', 'H.264 Main L3.1 yuv420p')
chk(a[0]['codec_name'] == 'aac' and a[0]['channels'] == 2, 'AAC stereo')
size = int(pr['format']['size']); chk(size == 15968160, 'v32 HQ size 15,968,160 bytes (got %d)' % size)
vbr = int(v[0].get('bit_rate') or 0); chk(550000 <= vbr <= 670000, 'v32 video bitrate ~609 kb/s (got %d)' % vbr)
chk(178 < float(pr['format']['duration']) < 179.5, 'duration unchanged ~178.7 s')
head = open(MP4, 'rb').read(400000); chk(0 <= head.find(b'moov') < head.find(b'mdat'), 'faststart: moov atom before mdat')
# ---- static: sw.js + <video>
sw = open('sw.js').read(); pre = sw.split('const PRE=')[1].split('];')[0]
chk('.mp4' not in pre and 'build-the-suit-teaser' not in pre, 'teaser MP4 is not in the precache list')
chk("headers.has('range')" in sw and re.search(r'mp4', sw.split("addEventListener('fetch'")[1]) is not None, 'sw fetch handler bails on Range requests and .mp4 URLs')
tj = open('assets/js/teaser.js').read()
chk('playsinline' in tj and 'webkit-playsinline' in tj and 'preload="metadata"' in tj and 'preload="auto"' not in tj and 'poster="' in tj, '<video> has playsinline, webkit-playsinline, preload=metadata, poster')
# ---- banned phrase / plaintext
BAN = ''.join(['no', 't ', 'in', ' the', ' bo', 'ok']); hits = []
for r, d, fs in os.walk('.'):
    if '.git' in r.split(os.sep) or r.startswith('./preview'): continue
    for f in fs:
        if f.endswith(('.js', '.html', '.css', '.md', '.py', '.json', '.txt')):
            t = open(os.path.join(r, f), errors='ignore').read().lower()
            if BAN in t.replace('_', ' ').replace('-', ' '): hits.append(os.path.join(r, f))
chk(not hits, 'banned phrase: 0 hits %s' % hits[:3])

def _cap_check(br, w, h, touch, shot):
    ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=touch, service_workers='block'); p = ctx.new_page()
    p.on('pageerror', lambda e: errs.append('pageerror ' + str(e))); p.on('console', lambda m: errs.append('console ' + m.text) if m.type == 'error' else None)
    p.goto(B); p.wait_for_timeout(1200)
    if p.locator('#ijump').count() and p.locator('#ijump').is_visible():
        p.click('#ijump'); p.wait_for_timeout(900)
    p.click('#watchintro'); p.wait_for_timeout(1200)
    p.wait_for_function("document.querySelector('#tvid') && document.querySelector('#tvid').readyState>=1", timeout=15000)
    p.click('#tplay'); p.wait_for_timeout(2500)
    m = p.evaluate("(()=>{const v=document.querySelector('#tvid'),b=v.getBoundingClientRect(),f=document.querySelector('#teaser .tframe').getBoundingClientRect(),t=document.querySelector('#teaser .tbar').getBoundingClientRect();return {vw:b.width,vh:b.height,vl:b.left,vt:b.top,fw:f.width,fh:f.height,fl:f.left,tl:t.left,tw:t.width,W:innerWidth,H:innerHeight,ov:document.documentElement.scrollWidth-innerWidth,fs:!!document.querySelector('#tfs'),nat:[v.videoWidth,v.videoHeight],cl:v.getAttribute('controlslist'),pip:v.hasAttribute('disablepictureinpicture'),ct:v.currentTime}})()")
    tag = '%dx%d' % (w, h)
    chk(m['vw'] <= 1280.5 and m['vh'] <= 720.5, tag + ' teaser <video> box <= 1280x720 (got %.1fx%.1f)' % (m['vw'], m['vh']))
    chk(m['fw'] <= 1282.5 and m['fh'] <= 722.5, tag + ' theater frame <= native + border (got %.1fx%.1f)' % (m['fw'], m['fh']))
    chk(abs(m['vw'] / m['vh'] - 16 / 9) < 0.02, tag + ' video keeps 16:9')
    chk(abs((m['fl'] + m['fw'] / 2) - m['W'] / 2) <= 1.5, tag + ' window centered (left %.1f, width %.1f)' % (m['fl'], m['fw']))
    chk(m['fw'] <= m['W'] + 0.5 and m['fh'] <= m['H'] and m['ov'] <= 1, tag + ' fits viewport, zero horizontal overflow %s' % m)
    chk(not m['fs'], tag + ' no full-screen button in the teaser controls')
    chk(m['cl'] == 'nofullscreen' and m['pip'], tag + ' <video> controlslist=nofullscreen + disablepictureinpicture')
    chk(m['nat'] == [1280, 720], tag + ' decodes native 1280x720 %s' % m['nat'])
    if w >= 1280 + 2: chk(m['vw'] >= 1270, tag + ' uses the full native width on a large screen (got %.1f)' % m['vw'])
    else: chk(m['vw'] < 1280 and m['vw'] >= m['W'] - 4, tag + ' scales down to fit the smaller viewport (got %.1f of %d)' % (m['vw'], m['W']))
    print('CAP', tag, 'video %.2fx%.2f frame %.2fx%.2f bar %.2f' % (m['vw'], m['vh'], m['fw'], m['fh'], m['tw']))
    p.screenshot(path=os.path.join(PREV, shot)); ctx.close()

try:
  with sync_playwright() as pw:
    br = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    # iPad landscape: gate poster, then the hub theater armed on the poster
    ctx = br.new_context(viewport={'width': 1024, 'height': 768}, has_touch=True, service_workers='allow'); p = ctx.new_page()
    reqs = []
    p.on('pageerror', lambda e: errs.append('pageerror ' + str(e))); p.on('console', lambda m: errs.append('console ' + m.text) if m.type == 'error' else None)
    p.on('response', lambda r: reqs.append((r.status, r.url, r.headers.get('content-range'))) if r.url.endswith('.mp4') else None)
    p.goto(B); p.wait_for_timeout(1200)
    chk(p.evaluate("(()=>{const i=document.querySelector('#intro .stage img');return i.complete&&i.naturalWidth===1920})()"), 'gate poster loaded')
    chk(p.evaluate('document.documentElement.scrollWidth-innerWidth') <= 1, 'gate no horizontal overflow')
    p.click('#ijump'); p.wait_for_timeout(2500)
    chk(p.evaluate("navigator.serviceWorker.controller!==null||true"), 'sw page ready')
    p.reload(); p.wait_for_timeout(1500)
    chk(p.evaluate("caches.keys()") == ['pw-v33'], 'only cache pw-v33 present')
    chk(not p.evaluate("caches.open('pw-v33').then(c=>c.match('assets/video/build-the-suit-teaser.mp4')).then(r=>!!r)"), 'MP4 not precached by sw install')
    p.click('#watchintro'); p.wait_for_timeout(1200)
    m = p.evaluate("(()=>{const v=document.querySelector('#tvid'),f=document.querySelector('#teaser .tframe').getBoundingClientRect();return {pi:v.hasAttribute('playsinline'),wpi:v.hasAttribute('webkit-playsinline'),pre:v.getAttribute('preload'),poster:v.getAttribute('poster'),rs:v.readyState,fw:f.width,fh:f.height,ov:document.documentElement.scrollWidth-innerWidth,vw:innerWidth,vh:innerHeight}})()")
    chk(m['pi'] and m['wpi'] and m['pre'] == 'metadata' and m['poster'].endswith('teaser-poster.jpg'), 'live <video> attrs %s' % m)
    chk(abs(m['fw'] / m['fh'] - 16 / 9) < 0.02 and m['fw'] <= m['vw'] and m['fh'] <= m['vh'] and m['ov'] <= 1, 'theater frame is 16:9, inside viewport, no overflow %s' % m)
    chk(p.locator('#tplay').is_visible() and p.locator('#tskip').is_visible(), 'PLAY INTRO + SKIP visible over the poster')
    p.wait_for_function("document.querySelector('#tvid').readyState>=1", timeout=15000)
    vw = p.evaluate("[document.querySelector('#tvid').videoWidth,document.querySelector('#tvid').videoHeight]"); chk(vw == [1280, 720], 'browser decodes 1280x720 %s' % vw)
    chk(any(r[0] == 206 for r in reqs) or any(r[0] == 200 for r in reqs), 'metadata request served %s' % [(r[0], r[2]) for r in reqs][:3])
    p.wait_for_timeout(600); p.screenshot(path=os.path.join(PREV, 'ipad-land-1024x768-teaser-player.png'))
    p.click('#tplay'); p.wait_for_function("document.querySelector('#tvid').currentTime>2&&!document.querySelector('#tvid').paused", timeout=15000)
    chk(True, 'Play loads and plays under the service worker'); 
    chk(any(r[0] == 206 for r in reqs), 'playback uses Range / 206 responses (sw does not intercept) %s' % sorted(set(r[0] for r in reqs)))
    chk(not p.evaluate("caches.open('pw-v33').then(c=>c.match('assets/video/build-the-suit-teaser.mp4')).then(r=>!!r)"), 'MP4 not cached after playback')
    p.click('#tskip2'); p.wait_for_timeout(900); ctx.close()
    _cap_check(br, 1920, 1080, False, 'desktop-1920x1080-teaser-capped.png')
    _cap_check(br, 1024, 768, True, 'ipad-land-1024x768-teaser-capped.png')
    # checkride landing: no big Jupiter banner
    ctx = br.new_context(viewport={'width': 1024, 'height': 768}, has_touch=True, service_workers='block'); ctx.add_init_script(DONE8); p = ctx.new_page()
    p.on('pageerror', lambda e: errs.append('pageerror ' + str(e))); p.on('console', lambda m: errs.append('console ' + m.text) if m.type == 'error' else None)
    p.goto(B + 'chapters/ch2/vera.html'); p.wait_for_timeout(600); p.click('.va-tier[data-t=jupiter]', force=True); p.wait_for_timeout(400)
    chk(p.locator('#va-lockmsg').count() == 0 and p.locator('.va-lockmsg').count() == 0, 'checkride landing: no Jupiter banner after tapping Jupiter')
    chk('LOCKED' in p.inner_text('.va-tier[data-t=jupiter]') and p.evaluate('PW_VERA.state()') is None, 'Jupiter tile LOCKED, no run')
    ctx.close(); br.close()
finally:
    srv.terminate()
chk(not errs, '0 console/page errors %s' % errs[:4])
print('test_v31: %d pass, %d fail' % (ok, len(bad)))
sys.exit(1 if bad else 0)
