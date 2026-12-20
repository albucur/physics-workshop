
import subprocess,time,sys,os,json
from playwright.sync_api import sync_playwright
PORT=8874;B=f'http://127.0.0.1:{PORT}/'
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],cwd='/workspace/physics-workshop',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
OUT='/workspace/teaser-build/work/scout';
ALL=open('/workspace/teaser-build/work/rec.py').read().split('ALL="',1)[1].split('"\n',1)[0]
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  ctx=br.new_context(viewport={'width':1280,'height':720});pg=ctx.new_page()
  pg.goto(B+'index.html?intro=off');pg.evaluate(ALL)
  for u,root in [('chapters/ch3/f2/index.html#toy','#mount-root'),('chapters/ch4/f4/index.html#toy','#demon-root'),('chapters/ch8/f1/index.html#toy','#dice-root')]:
   pg.goto(B+u);pg.wait_for_timeout(1500)
   pg.evaluate("(()=>{const e=document.querySelector('%s canvas');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-60)})()"%root);pg.wait_for_timeout(500)
   n=u.split('/')[1]+u.split('/')[2]
   pg.screenshot(path=f'{OUT}/new_{n}.png')
   bb=pg.locator(root+' canvas').first.bounding_box()
   btns=pg.evaluate("[...document.querySelectorAll('%s button')].map(b=>{const r=b.getBoundingClientRect();return b.textContent.trim().slice(0,30)+'@'+Math.round(r.x)+','+Math.round(r.y)+','+Math.round(r.width)})"%root)
   print(n,bb,btns)
finally: srv.kill()
