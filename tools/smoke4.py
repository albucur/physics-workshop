import subprocess,sys,time,json
from playwright.sync_api import sync_playwright
PORT=8813;srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
K=sys.argv[1:] or ['1']
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=br.new_page(viewport={'width':1366,'height':1024});errs=[]
  pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
  for k in K:
   pg.goto(f'http://localhost:{PORT}/chapters/ch4/f{k}/index.html#toy');pg.wait_for_timeout(600)
   print(k,pg.evaluate(open(f'tools/smoke4-{k}.js').read()));print('idle',pg.evaluate(open('/tmp/t44.js').read())) if k=='4' else None
   pg.screenshot(path=f'/tmp/smoke4-{k}.png')
  print('ERRS',errs)
finally: srv.terminate()
