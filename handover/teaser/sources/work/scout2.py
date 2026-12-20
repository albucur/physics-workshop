
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
PORT=8872;B=f'http://127.0.0.1:{PORT}/'
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],cwd='/workspace/physics-workshop',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
OUT='/workspace/teaser-build/work/scout';os.makedirs(OUT,exist_ok=True)
ALL="localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,stars:9,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}},4:{subs:{1:1,2:1,3:1,4:1,5:1}},5:{subs:{1:1,2:1,3:1,4:1,5:1}},6:{subs:{1:1,2:1,3:1,4:1,5:1}},7:{subs:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}},8:{subs:{1:1,2:1,3:1,4:1,5:1,6:1,7:1}}}}));localStorage.setItem('pw.ui.v1',JSON.stringify({introSeen:true,introVer:99}))"
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  ctx=br.new_context(viewport={'width':1280,'height':720});pg=ctx.new_page()
  errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto(B+'index.html?intro=off');pg.evaluate(ALL)
  pg.goto(B+'chapters/ch2/f1/index.html#code');pg.wait_for_timeout(1500)
  print(pg.evaluate("document.querySelector('#code-cards').innerHTML.slice(0,800)"))
  pg.screenshot(path=OUT+'/code-ch2f1.png')
  pg.locator('#code-cards > *').first.click();pg.wait_for_timeout(800)
  pg.screenshot(path=OUT+'/code-card.png')
  print('tools',pg.evaluate("[...document.querySelectorAll('#sc-detail .chip.tool')].map(b=>b.dataset.tool)"))
  pg.locator('#sc-detail .chip.tool[data-tool=ellipse]').first.click();pg.wait_for_timeout(800)
  pg.screenshot(path=OUT+'/tool-ellipse.png')
  print(pg.evaluate("(()=>{const r=document.querySelector('#sc-tool svg').getBoundingClientRect();const i=document.querySelector('#sc-tool input').getBoundingClientRect();return [r.x,r.y,r.width,r.height,i.x,i.y,i.width,i.height, document.querySelector('#sc-tool .box').scrollHeight]})()"))
  pg.goto(B+'chapters/ch3/f1/index.html#code');pg.wait_for_timeout(1500)
  print(pg.evaluate("[...document.querySelectorAll('#code-cards > *')].map(c=>c.textContent.slice(0,40))"))
  print('errs',errs[:5])
finally: srv.kill()
