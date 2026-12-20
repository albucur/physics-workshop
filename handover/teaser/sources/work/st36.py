import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,'-m','http.server','8877','--bind','127.0.0.1'],cwd='/workspace/physics-workshop',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  pg=br.new_page(viewport={'width':1280,'height':720})
  pg.goto('http://127.0.0.1:8877/chapters/ch3/f6/index.html#toy');pg.wait_for_timeout(1200)
  pg.evaluate("PW_YOUNG.set({d:0.20,L:0.70});PW_YOUNG.measure()");pg.wait_for_timeout(1300)
  print(pg.evaluate("PW_YOUNG.round()"), pg.evaluate("[...document.querySelectorAll('#young-root .row')].map(r=>r.textContent).join(' | ')"))
  pg.evaluate("PW_YOUNG.set({d:1.00,L:1.00})");pg.wait_for_timeout(300)
  pg.evaluate("window.scrollTo(0,392)");pg.wait_for_timeout(300)
  pg.screenshot(path='/workspace/teaser-build/work/scout/c36-r2.png')
finally: srv.kill()
