
import subprocess,sys,time,os
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,'tools/rangeserver.py','8992']);time.sleep(1)
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for n,(w,h) in {'hub-1024x768':(1024,768),'hub-portrait-768x1024':(768,1024),'hub-1440x900':(1440,900)}.items():
   pg=br.new_context(viewport={'width':w,'height':h},service_workers='block').new_page()
   pg.goto('http://localhost:8992/?intro=off');pg.wait_for_timeout(900)
   bb=pg.evaluate("(()=>{const b=document.querySelector('#watchintro').getBoundingClientRect();return [b.width,b.height]})()")
   print(n,bb)
   pg.screenshot(path=f'/workspace/teaser-build/intro-verify/{n}-replay-button.png',clip={'x':0,'y':0,'width':w,'height':min(h,260)})
  # portrait gate + theater
  pg=br.new_context(viewport={'width':768,'height':1024},has_touch=True,service_workers='block').new_page()
  pg.goto('http://localhost:8992/');pg.wait_for_timeout(1000);pg.screenshot(path='/workspace/teaser-build/intro-verify/gate-portrait-768x1024.png')
  pg.click('#iengage');pg.wait_for_function("document.querySelector('#tvid').currentTime>3");pg.screenshot(path='/workspace/teaser-build/intro-verify/playing-portrait-768x1024.png')
finally: srv.terminate()
