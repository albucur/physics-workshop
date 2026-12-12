
import subprocess,sys,time
from playwright.sync_api import sync_playwright
PORT=8861;B=f'http://localhost:{PORT}/';SH='/workspace/v23-shots'
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
DONE="localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}},4:{subs:{1:1,2:1,3:1,4:1,5:1}},5:{subs:{1:1,2:1,3:1,4:1,5:1}},6:{subs:{1:1,2:1,3:1,4:1,5:1}}}}))"
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  for sz,(w,h) in {'land':(1366,1024),'port':(768,1024)}.items():
   pg=br.new_context(viewport={'width':w,'height':h},has_touch=True).new_page()
   pg.goto(B);pg.evaluate("sessionStorage.setItem('pw.intro.seen','1')");pg.evaluate(DONE)
   pg.goto(B+'chapters/ch6/vera.html');pg.wait_for_timeout(500)
   for iid in ['C6J1','C6J2','C6J3','C6J4','C6J5','C6J6']:
    pg.evaluate(f"PW_VERA.start('jupiter',11,['{iid}'])");pg.wait_for_timeout(300)
    st=pg.evaluate("PW_VERA.stages(PW_VERA.state().items[0].it)")
    print(sz,iid,st)
    if 'deck' in st:
     for k in range(st.index('deck')):pg.evaluate("PW_VERA.autoPart(true)");pg.wait_for_timeout(5200)
     txt=pg.inner_text('body');print(sz,iid,st,'PICK YOUR TOOLS' in txt.upper())
     pg.screenshot(path=f'{SH}/ch6-jupiter-tools-{sz}.png',full_page=True);break
  br.close()
finally:srv.terminate()
