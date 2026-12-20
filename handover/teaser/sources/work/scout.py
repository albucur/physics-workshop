
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
PORT=8871;B=f'http://127.0.0.1:{PORT}/'
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],cwd='/workspace/physics-workshop',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
OUT='/workspace/teaser-build/work/scout';os.makedirs(OUT,exist_ok=True)
pages=sys.argv[1:]
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  ctx=br.new_context(viewport={'width':1280,'height':720});pg=ctx.new_page()
  errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  for u in pages:
   pg.goto(B+u);pg.wait_for_timeout(1500)
   n=u.replace('/','_').replace('#','_').replace('?','_')
   pg.screenshot(path=f'{OUT}/{n}.png',full_page=True)
   print(n, pg.evaluate('document.body.scrollHeight'))
  print('errs',errs[:5])
finally: srv.kill()
