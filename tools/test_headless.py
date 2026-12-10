"""Headless iPad-ish test + screenshots. Run from repo root:  python3 tools/test_headless.py
Serves the repo on localhost:8765, drives Chromium (playwright), writes PNGs to tools/shots/ (git-ignored)."""
import subprocess, time, os, sys
from playwright.sync_api import sync_playwright
os.makedirs('tools/shots',exist_ok=True)
srv=subprocess.Popen([sys.executable,'-m','http.server','8765'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
B='http://localhost:8765/'
errs=[]
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
  for name,(w,h) in {'land':(1024,768),'port':(768,1024)}.items():
   pg=br.new_context(viewport={'width':w,'height':h},has_touch=True).new_page()
   pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
   pg.goto(B); pg.evaluate('localStorage.clear()'); pg.reload(); pg.wait_for_timeout(400)
   pg.screenshot(path=f'tools/shots/hub-{name}.png')
   assert pg.locator('.slot').count()==8 and pg.locator('.slot.open').count()==1 and pg.locator('.slot.locked').count()==7
   pg.locator('.slot.open').click(); pg.wait_for_url('**/chapters/ch1/**'); pg.wait_for_timeout(300)
   pg.screenshot(path=f'tools/shots/ch1-story-{name}.png',full_page=True)
   pg.click('#tab-toy'); pg.wait_for_timeout(200)
   # explore: octave snap
   pg.evaluate('PW_TOY.setR(0.5)'); pg.wait_for_timeout(100)
   assert '2:1' in pg.inner_text('#read'), pg.inner_text('#read')
   pg.screenshot(path=f'tools/shots/ch1-toy-{name}.png',full_page=True)
   # drag with real pointer
   box=pg.locator('#board').bounding_box()
   x1=box['x']+box['width']*(830-0.667*760)/900; y=box['y']+box['height']*0.5
   pg.mouse.move(box['x']+100,y); pg.mouse.down(); pg.mouse.move(x1,y,steps=8); pg.mouse.up(); pg.wait_for_timeout(200)
   assert 'FIFTH' in pg.inner_text('#read'), pg.inner_text('#read')
   # challenge
   pg.click('.t2[data-m=challenge]')
   for r in (0.5,2/3,0.75):
     pg.evaluate(f'PW_TOY.setR({r+0.002})'); pg.click('#b-lock'); pg.wait_for_timeout(2000)
     if r==0.5: pg.evaluate('scrollTo(0,0)'); pg.screenshot(path=f'tools/shots/ch1-challenge-{name}.png',full_page=True)
   pg.wait_for_timeout(1800)
   assert 'CALIBRATED' in pg.inner_text('#mission').upper(), pg.inner_text('#mission')
   assert pg.evaluate("JSON.parse(localStorage.getItem('pw.v1')).ch[1].built")==True
   pg.click('.tab[data-s=bonus]'); pg.evaluate('PW_LEVER.setFx(PW_LEVER.XL+(PW_LEVER.XR-PW_LEVER.XL)/4)'); pg.wait_for_timeout(100)
   assert 'BALANCED' in pg.inner_text('#lv-read'); pg.screenshot(path=f'tools/shots/ch1-bonus-{name}.png',full_page=True)
   pg.click('.tab[data-s=patch]'); pg.wait_for_timeout(100)
   assert 'ONLINE' in pg.inner_text('#part-state'); pg.screenshot(path=f'tools/shots/ch1-patch-{name}.png',full_page=True)
   pg.goto(B); pg.wait_for_timeout(300); assert pg.locator('.slot.built').count()==1
   pg.screenshot(path=f'tools/shots/hub-built-{name}.png')
   # horizontal overflow check
   assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), 'h-scroll on hub'
  br.close()
finally: srv.terminate()
print('ERRORS:',errs or 'none'); print('PASS')
