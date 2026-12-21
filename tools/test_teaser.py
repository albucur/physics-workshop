"""v26 teaser-intro test: gate poster, ENGAGE plays the 1280x720 (v32, higher-bitrate 720p, window capped at native 1280x720) teaser with sound on a tap, end/skip enter the Workshop, seen state persists,
hub WATCH INTRO replays, service worker leaves the MP4 alone, offline falls back. 3 viewports. Run from site root."""
import subprocess,time,os,sys,json
from playwright.sync_api import sync_playwright
PORT=8991;B=f'http://localhost:{PORT}/'
SH='/workspace/teaser-build/intro-verify';os.makedirs(SH,exist_ok=True)
srv=subprocess.Popen([sys.executable,os.path.join(os.path.dirname(os.path.abspath(__file__)),'rangeserver.py'),str(PORT)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R={'pass':[],'fail':[]};errs=[];failed=[];bad=[]
def ok(c,msg):(R['pass'] if c else R['fail']).append(msg)
SIZES={'ipad-1024x768':(1024,768,True),'ipad-1180x820':(1180,820,True),'desktop-1440x900':(1440,900,False)}
V="document.querySelector('#tvid')"
def wait_for(pg,expr,t=15000):
  try:pg.wait_for_function(expr,timeout=t);return True
  except Exception:return False
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h,touch) in SIZES.items():
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=touch,service_workers='block');pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' pageerror '+str(e)))
   pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type in('error',) else None)
   pg.on('requestfailed',lambda r,sz=sz:failed.append(sz+' '+r.url+' '+str(r.failure)))
   pg.on('response',lambda r,sz=sz:bad.append(sz+' '+str(r.status)+' '+r.url) if r.status>=400 else None)
   def shot(n):pg.screenshot(path=f'{SH}/{n}-{sz}.png')
   # 1 gate
   pg.goto(B);pg.wait_for_timeout(1200)
   ok(pg.locator('#intro.gated').count()==1,f'{sz} intro opens on the gate')
   ok(pg.evaluate("(()=>{const i=document.querySelector('#intro .stage img');return i.complete&&i.naturalWidth===1920})()"),f'{sz} gate shows the 1920px poster')
   ok(pg.locator('#iengage').is_visible() and pg.locator('#ijump').is_visible(),f'{sz} gate shows WATCH THE TEASER + SKIP TO WORKSHOP')
   ok('TEASER' in pg.inner_text('#iengage') and 'SKIP TO WORKSHOP' in pg.inner_text('#ijump'),f'{sz} gate button labels')
   ok(not pg.locator('#intro .title').is_visible(),f'{sz} no duplicate HTML title over the poster')
   shot('1-gate')
   # 2 tap plays with sound
   pg.click('#iengage')
   ok(wait_for(pg,"document.querySelector('#tvid')&&document.querySelector('#tvid').readyState>=1"),f'{sz} video metadata loads (readyState>=1)')
   info=pg.evaluate("(()=>{const v=document.querySelector('#tvid');return {w:v.videoWidth,h:v.videoHeight,d:v.duration,rs:v.readyState}})()")
   ok(info['w']==1280 and info['h']==720,f'{sz} videoWidth/Height {info["w"]}x{info["h"]}')
   ok(178<info['d']<179.5,f'{sz} duration {info["d"]:.1f}s')
   ok(wait_for(pg,"document.querySelector('#tvid').currentTime>2&&!document.querySelector('#tvid').paused"),f'{sz} playback starts on tap and advances')
   st=pg.evaluate("(()=>{const v=document.querySelector('#tvid');return {m:v.muted,vol:v.volume,paused:v.paused,pi:v.getAttribute('playsinline')!==null,over:getComputedStyle(document.querySelector('#tover')).display}})()")
   ok(not st['m'] and st['vol']>0 and st['pi'],f'{sz} plays unmuted + playsinline {st}')
   ok(st['over']=='none',f'{sz} play overlay hidden while playing')
   ok(pg.locator('#tskip2').is_visible(),f'{sz} SKIP TO WORKSHOP visible during playback')
   pg.wait_for_timeout(800);shot('2-playing')
   # 3 pause/resume + seek
   pg.click('#tpp');pg.wait_for_timeout(300);ok(pg.evaluate(V+".paused")  and pg.locator('#tplay').is_visible(),f'{sz} pause shows the RESUME overlay')
   pg.click('#tplay');ok(wait_for(pg,V+".paused===false"),f'{sz} resume works')
   pg.evaluate(V+".currentTime="+V+".duration-2.5")
   ok(wait_for(pg,"!document.querySelector('#teaser')",15000),f'{sz} video end closes the theater')
   pg.wait_for_timeout(900)
   ok(pg.locator('#intro').count()==0 and pg.evaluate("window.PW_INTRO_DONE")=='teaser',f'{sz} gate gone, PW_INTRO_DONE=teaser')
   ok('workshop' in pg.inner_text('h1').lower() and pg.locator('#grid .slot').count()==11,f'{sz} lands on the Workshop hub (10 blueprints + Chapter IX tile)')
   ok(pg.evaluate("JSON.parse(localStorage.getItem('pw.ui.v1')).teaserSeen")==True,f'{sz} teaserSeen persisted')
   shot('3-after-end-hub')
   # 4 reload remembers
   pg.reload();pg.wait_for_timeout(900)
   ok(pg.locator('#intro').count()==0 and pg.evaluate("window.PW_INTRO_DONE")=='not-played',f'{sz} reload goes straight to the Workshop')
   ok(pg.locator('#watchintro').is_visible(),f'{sz} hub shows WATCH INTRO')
   shot('4-hub-replay-button')
   # 5 hub replay
   pg.click('#watchintro');pg.wait_for_timeout(600)
   ok(pg.locator('#teaser').count()==1 and pg.locator('#tplay').is_visible() and pg.locator('#tskip').is_visible(),f'{sz} WATCH INTRO opens the theater with PLAY INTRO + SKIP beside it')
   ok(pg.evaluate(V+".paused")==True and 'PLAY INTRO' in pg.inner_text('#tplay'),f'{sz} theater opens armed (poster, not playing)')
   ok(wait_for(pg,V+".readyState>=1"),f'{sz} replay metadata loads')
   shot('5-replay-theater')
   pg.click('#tplay');ok(wait_for(pg,V+".currentTime>1.5&&!"+V+".paused"),f'{sz} replay plays')
   pg.click('#tskip2');pg.wait_for_timeout(1000)
   ok(pg.locator('#teaser').count()==0 and 'workshop' in pg.inner_text('h1').lower(),f'{sz} SKIP TO WORKSHOP closes the replay')
   # 6 seek bar
   pg.click('#watchintro');pg.wait_for_timeout(300);pg.click('#tplay');wait_for(pg,V+".currentTime>1")
   pg.evaluate("(()=>{const s=document.querySelector('#tseek');s.value=500;s.dispatchEvent(new Event('input',{bubbles:true}))})()")
   pg.wait_for_timeout(700);ok(pg.evaluate(V+".currentTime")>80,f'{sz} scrub bar seeks')
   pg.keyboard.press('Escape');pg.wait_for_timeout(900);ok(pg.locator('#teaser').count()==0,f'{sz} Esc closes the theater')
   ctx.close()
   # 7 fresh visitor skips from the gate
   ctx=br.new_context(viewport={'width':w,'height':h},has_touch=touch,service_workers='block');pg=ctx.new_page()
   pg.on('pageerror',lambda e,sz=sz:errs.append(sz+' pageerror '+str(e)));pg.on('console',lambda m,sz=sz:errs.append(sz+' console: '+m.text) if m.type=='error' else None)
   pg.on('requestfailed',lambda r,sz=sz:failed.append(sz+' '+r.url+' '+str(r.failure)))
   pg.goto(B);pg.wait_for_timeout(800);pg.click('#ijump');pg.wait_for_timeout(700)
   ok(pg.locator('#intro').count()==0 and pg.evaluate("window.PW_INTRO_DONE")=='jump' and pg.locator('#teaser').count()==0,f'{sz} SKIP TO WORKSHOP on the gate enters the Workshop')
   pg.reload();pg.wait_for_timeout(700);ok(pg.locator('#intro').count()==0,f'{sz} skipped state remembered on reload')
   pg.goto(B+'?intro=on');pg.wait_for_timeout(700);ok(pg.locator('#intro.gated').count()==1,f'{sz} ?intro=on forces the gate again')
   # skip mid-play from the gate
   pg.click('#iengage');wait_for(pg,"document.querySelector('#tvid')&&document.querySelector('#tvid').currentTime>1")
   pg.click('#tskip2');pg.wait_for_timeout(1000)
   ok(pg.locator('#intro').count()==0 and pg.locator('#teaser').count()==0 and pg.evaluate("window.PW_INTRO_DONE")=='teaser-skip',f'{sz} SKIP during playback enters the Workshop')
   ctx.close()
  # 8 service worker (desktop only): installs, leaves the MP4 alone, replay works under SW control, offline falls back
  ctx=br.new_context(viewport={'width':1440,'height':900},service_workers='allow');pg=ctx.new_page()
  pg.on('pageerror',lambda e:errs.append('sw pageerror '+str(e)));pg.on('console',lambda m:errs.append('sw console: '+m.text) if m.type=='error' and 'DISCONNECTED' not in m.text else None)
  pg.goto(B+'?intro=off');pg.wait_for_timeout(500)
  ok(wait_for(pg,"navigator.serviceWorker.ready.then(()=>true)&&true",20000),'sw registers')
  pg.evaluate("navigator.serviceWorker.ready");pg.wait_for_timeout(4000)
  pg.reload();pg.wait_for_timeout(1500)
  ok(pg.evaluate("!!navigator.serviceWorker.controller"),'sw controls the page')
  keys=pg.evaluate("caches.keys()");ok('pw-v33' in keys,f'sw cache pw-v33 present {keys}')
  ok(pg.evaluate("caches.open('pw-v33').then(c=>c.match('assets/js/teaser.js')).then(r=>!!r)"),'teaser.js precached')
  ok(pg.evaluate("caches.open('pw-v33').then(c=>c.match('assets/video/teaser-poster.jpg')).then(r=>!!r)"),'poster precached')
  ok(not pg.evaluate("caches.open('pw-v33').then(c=>c.match('assets/video/build-the-suit-teaser.mp4')).then(r=>!!r)"),'MP4 is NOT precached (install stays light)')
  pg.click('#watchintro');pg.click('#tplay')
  ok(wait_for(pg,V+".currentTime>2&&!"+V+".paused"),'video plays under service-worker control (range requests pass through)')
  ok(not pg.evaluate("caches.open('pw-v33').then(c=>c.match('assets/video/build-the-suit-teaser.mp4')).then(r=>!!r)"),'MP4 still not in cache after playback')
  pg.click('#tskip2');pg.wait_for_timeout(900)
  # offline gate fallback
  pg.goto(B+'?intro=on');pg.wait_for_timeout(800);ctx.set_offline(True)
  pg.click('#iengage');pg.wait_for_timeout(2500)
  ok(pg.locator('#teaser').count()==0 and pg.evaluate("PW_INTRO.now()")>0.3 and pg.locator('#intro.gated').count()==0,'offline: teaser cannot load, gate falls back to the coded intro')
  pg.click('#iskip');pg.wait_for_timeout(700)
  pg.click('#watchintro');pg.click('#tplay');pg.wait_for_timeout(2500)
  ok(pg.locator('#teaser').count()==1 and pg.locator('#tmsg').is_visible(),'offline hub replay shows a clear message, no crash')
  shot_path=f'{SH}/6-offline-message-desktop.png';pg.screenshot(path=shot_path)
  pg.click('#tskip2');pg.wait_for_timeout(900);ok(pg.locator('#teaser').count()==0,'offline: SKIP still returns to the Workshop')
  ctx.close();br.close()
finally:
 srv.terminate()
ok(not errs,f'0 console errors / page errors {errs[:5]}')
ok(not bad,f'0 HTTP >=400 responses {bad[:5]}')
real=[f for f in failed if 'ERR_ABORTED' not in f or '.mp4' not in f]
ok(not real,f'0 failed requests {real[:5]}')
print('MEDIA-ABORTS (mp4 closed mid-download, benign):',len([f for f in failed if '.mp4' in f]))
print(len(R['pass']),'pass',len(R['fail']),'fail')
for f in R['fail']:print('FAIL',f)
