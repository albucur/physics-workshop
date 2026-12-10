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
   pg.locator('.slot.open').click(); pg.wait_for_url('**/chapters/ch1/**'); pg.wait_for_timeout(500)
   assert pg.locator('.sub').count()==4 and pg.locator('.sub.play').count()==4 and pg.locator('.sub.soon').count()==0
   pg.screenshot(path=f'tools/shots/ch1-picker-{name}.png',full_page=True)
   pg.click('.sub.play'); pg.wait_for_url('**/f1/**'); pg.wait_for_timeout(800)
   assert pg.locator('.panel').count()==9
   assert pg.evaluate("[...document.querySelectorAll('.panel img')].every(i=>i.complete&&i.naturalWidth>0)"), 'story image failed'
   assert pg.locator('.cap.ph').count()==0, 'placeholder left'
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
   pg.click('.tab[data-s=patch]'); pg.wait_for_timeout(100)
   assert 'ONLINE' in pg.inner_text('#part-state'); pg.screenshot(path=f'tools/shots/ch1-patch-{name}.png',full_page=True)
   pg.goto(B); pg.wait_for_timeout(300); assert pg.locator('.slot.built').count()==0, 'hub must not mark chapter I built after I.1 only'
   # ---- I.2
   pg.goto(B+'chapters/ch1/index.html'); pg.wait_for_timeout(400)
   pg.locator('a.sub').nth(1).click(); pg.wait_for_url('**/f2/**'); pg.wait_for_timeout(900)
   assert pg.locator('.panel').count()==8
   assert pg.evaluate("[...document.querySelectorAll('.panel img')].every(i=>i.complete&&i.naturalWidth>0)"), 'I.2 story image failed'
   pg.screenshot(path=f'tools/shots/i2-story-{name}.png',full_page=True)
   pg.click('#tab-toy'); pg.wait_for_timeout(300)
   pg.evaluate('PW_LEVER.setFx(PW_LEVER.XL+(PW_LEVER.XR-PW_LEVER.XL)/4)'); pg.wait_for_timeout(100)
   assert 'BALANCED' in pg.inner_text('#lv-read'); pg.screenshot(path=f'tools/shots/i2-lever-{name}.png',full_page=True)
   for n in (1,2,6):
     pg.click(f'#rigs .t2[data-n="{n}"]'); pg.evaluate(f'PW_PULLEY.setPull({n}*210)'); pg.wait_for_timeout(200)
   pg.wait_for_timeout(200); pg.screenshot(path=f'tools/shots/i2-pulley-{name}.png',full_page=True)
   assert 'LAUNCHED' in pg.inner_text('#pb-read').upper(), pg.inner_text('#pb-read')
   assert pg.evaluate("JSON.parse(localStorage.getItem('pw.v1')).ch[1].subs[2]")==True
   pg.click('.tab[data-s=patch]'); pg.wait_for_timeout(100)
   assert 'ONLINE' in pg.inner_text('#part-state'); pg.screenshot(path=f'tools/shots/i2-patch-{name}.png',full_page=True)
   # ---- I.3
   pg.goto(B+'chapters/ch1/index.html'); pg.wait_for_timeout(400)
   pg.locator('a.sub').nth(2).click(); pg.wait_for_url('**/f3/**'); pg.wait_for_timeout(1200)
   assert pg.locator('.panel').count()==11
   assert pg.evaluate("[...document.querySelectorAll('.panel img')].every(i=>i.complete&&i.naturalWidth>0)"), 'I.3 story image failed'
   pg.screenshot(path=f'tools/shots/i3-story-{name}.png',full_page=True)
   pg.click('#tab-toy'); pg.wait_for_timeout(300)
   pg.click('#cw-btns [data-d=gold]'); pg.wait_for_timeout(2300)
   pg.click('#cw-btns [data-d=silver]'); pg.wait_for_timeout(2300)
   pg.click('#cw-btns [data-d=crown]'); pg.wait_for_timeout(1500)
   pg.screenshot(path=f'tools/shots/i3-toy-mid-{name}.png',full_page=True)
   pg.wait_for_timeout(1000)
   assert pg.is_visible('#cw-verdict'), 'verdict buttons not shown'
   pg.click('#cw-verdict [data-v=gold]'); pg.wait_for_timeout(100); assert 'Not quite' in pg.inner_text('#cw-msg')
   pg.click('#cw-verdict [data-v=fraud]'); pg.wait_for_timeout(200); assert 'CASE CLOSED' in pg.inner_text('#cw-msg')
   assert pg.evaluate("JSON.parse(localStorage.getItem('pw.v1')).ch[1].subs[3]")==True
   pg.click('#cw-again'); pg.wait_for_timeout(200); pg.evaluate('PW_CROWN.instantExtra()'); pg.wait_for_timeout(200)
   assert pg.evaluate('PW_CROWN.guess(Math.round(PW_CROWN.extraX*20)*5)')==True
   pg.screenshot(path=f'tools/shots/i3-toy-{name}.png',full_page=True)
   pg.click('.tab[data-s=patch]'); pg.wait_for_timeout(100)
   assert 'ONLINE' in pg.inner_text('#part-state'); pg.screenshot(path=f'tools/shots/i3-patch-{name}.png',full_page=True)
   pg.goto(B+'chapters/ch1/preview.html?f=3'); pg.wait_for_url('**/f3/**')
   pg.goto(B+'chapters/ch1/index.html'); pg.wait_for_timeout(300); assert pg.locator('.sub.done').count()==3
   # ---- I.4
   pg.goto(B+'chapters/ch1/index.html'); pg.wait_for_timeout(400)
   pg.locator('a.sub').nth(3).click(); pg.wait_for_url('**/f4/**'); pg.wait_for_timeout(1200)
   assert pg.locator('.panel').count()==8
   assert pg.evaluate("[...document.querySelectorAll('.panel img')].every(i=>i.complete&&i.naturalWidth>0)"), 'I.4 story image failed'
   pg.screenshot(path=f'tools/shots/i4-story-{name}.png',full_page=True)
   pg.click('#tab-toy'); pg.wait_for_timeout(300)
   for a in (20,40,70):
     pg.evaluate(f'PW_REFR.setA({a})'); pg.click('#rf-log'); pg.wait_for_timeout(150)
   assert pg.is_visible('#rf-law'), 'law question not shown'
   pg.click('#rf-law [data-law=angle]'); pg.wait_for_timeout(100); assert 'Look again' in pg.inner_text('#rf-msg')
   pg.click('#rf-law [data-law=sine]'); pg.wait_for_timeout(200); assert 'LAW FOUND' in pg.inner_text('#rf-msg')
   assert pg.evaluate("JSON.parse(localStorage.getItem('pw.v1')).ch[1].subs[4]")==True
   pg.screenshot(path=f'tools/shots/i4-toy-{name}.png',full_page=True)
   pg.click('.tab[data-s=patch]'); pg.wait_for_timeout(100)
   assert 'ONLINE' in pg.inner_text('#part-state'); assert pg.is_visible('#chapter-done')
   pg.screenshot(path=f'tools/shots/i4-patch-{name}.png',full_page=True)
   pg.goto(B+'chapters/ch1/preview.html?f=4'); pg.wait_for_url('**/f4/**')
   pg.goto(B+'chapters/ch1/index.html'); pg.wait_for_timeout(300); assert pg.locator('.sub.done').count()==4
   # real drag on pulley handle (6-wheel rig already done; reset to 2)
   pg.goto(B+'archive/index.html'); pg.wait_for_timeout(300); assert pg.locator('.rec').count()>=10
   assert pg.locator('a.rec.open').count()==2, 'archive ch1 records should be open after all 4 files'
   pg.screenshot(path=f'tools/shots/archive-{name}.png',full_page=True)
   for rid,n in (('hypatia',3),('wobble',3)):
     pg.goto(B+'archive/record.html?id='+rid); pg.wait_for_timeout(900)
     assert pg.locator('.panel').count()==n and not pg.is_visible('#sealed'), 'sealed banner visible on open record'
     assert pg.evaluate("[...document.querySelectorAll('.panel img')].every(i=>i.complete&&i.naturalWidth>0)"), rid+' image failed'
     pg.screenshot(path=f'tools/shots/archive-{rid}-{name}.png',full_page=True)
   # sealed state (fresh storage)
   pg2=br.new_context(viewport={'width':w,'height':h}).new_page(); pg2.goto(B+'archive/record.html?id=hypatia'); pg2.wait_for_timeout(300)
   assert pg2.is_visible('#sealed') and pg2.locator('.panel').count()==0
   pg2.goto(B+'archive/index.html'); pg2.wait_for_timeout(300); assert pg2.locator('a.rec.open').count()==0
   pg.goto(B); pg.wait_for_timeout(300); assert pg.locator('.slot.built').count()==1
   pg.screenshot(path=f'tools/shots/hub-built-{name}.png')
   # horizontal overflow check
   assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), 'h-scroll on hub'
  br.close()
finally: srv.terminate()
print('ERRORS:',errs or 'none'); print('PASS')
