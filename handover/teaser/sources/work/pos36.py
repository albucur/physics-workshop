import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,'-m','http.server','8876','--bind','127.0.0.1'],cwd='/workspace/physics-workshop',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  pg=br.new_page(viewport={'width':1280,'height':720})
  pg.goto('http://127.0.0.1:8876/chapters/ch3/f6/index.html#toy');pg.wait_for_timeout(1200)
  pg.evaluate("PW_YOUNG.set({d:0.20,L:0.70});PW_YOUNG.measure()");pg.wait_for_timeout(1300)
  pg.evaluate("window.scrollTo(0,0)")
  print(pg.evaluate("""(()=>{const q=s=>{const e=document.querySelector(s);const r=e.getBoundingClientRect();return [s,Math.round(r.top+scrollY),Math.round(r.bottom+scrollY)]};
   return [q('nav.tabs'),q('#young-root .mtabs'),q('#young-root canvas'),[...document.querySelectorAll('#young-root .row')].map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.top+scrollY),Math.round(r.bottom+scrollY)]}), document.body.scrollHeight]})()"""))
finally: srv.kill()
