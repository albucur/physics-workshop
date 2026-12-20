
import subprocess,time,sys,os,json,math
from playwright.sync_api import sync_playwright
PORT=8873;B=f'http://127.0.0.1:{PORT}/'
srv=subprocess.Popen([sys.executable,'-m','http.server',str(PORT),'--bind','127.0.0.1'],cwd='/workspace/physics-workshop',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
VD='/workspace/teaser-build/clips/raw';os.makedirs(VD,exist_ok=True)
ALL="localStorage.setItem('pw.v1',JSON.stringify({ch:{1:{built:true,stars:9,subs:{2:true,3:true,4:true}},2:{subs:{1:1,2:1,3:1,4:1}},3:{subs:{1:1,2:1,3:1,4:1,5:1,6:1}},4:{subs:{1:1,2:1,3:1,4:1,5:1}},5:{subs:{1:1,2:1,3:1,4:1,5:1}},6:{subs:{1:1,2:1,3:1,4:1}},7:{subs:{1:1,2:1,3:1,4:1,6:1,7:1}},8:{subs:{1:1,2:1,3:1,4:1,5:1,7:1}}}}));localStorage.setItem('pw.ui.v1',JSON.stringify({introSeen:true,introVer:99}))"
CURSOR=r"""(()=>{const mk=()=>{if(document.getElementById('fakecur'))return;const c=document.createElement('div');c.id='fakecur';
c.style.cssText='position:fixed;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;border:3px solid #fff;background:rgba(34,211,238,.45);box-shadow:0 0 14px #22d3ee,0 0 3px #000;z-index:2147483647;pointer-events:none;transition:transform .12s;transform:translate(-100px,-100px)';
document.documentElement.appendChild(c);let x=-100,y=-100,s=1;const u=()=>c.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';
addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;u()},true);addEventListener('mousedown',()=>{s=.7;u()},true);addEventListener('mouseup',()=>{s=1;u()},true)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mk);else mk()})()"""
SEG=[]
class R:
  def __init__(s,br,name):
    s.name=name;s.ctx=br.new_context(viewport={'width':1280,'height':720},record_video_dir=VD,record_video_size={'width':1280,'height':720},device_scale_factor=1)
    s.ctx.add_init_script(CURSOR);s.pg=s.ctx.new_page();s.t0=time.time();s.mx,s.my=640,600;s.errs=[]
    s.pg.on('pageerror',lambda e:s.errs.append(str(e)))
  def mark(s):s.start=time.time()-s.t0
  def move(s,x,y,dur=0.5):
    n=max(2,int(dur*50));x0,y0=s.mx,s.my
    for i in range(1,n+1):
      t=i/n;e=t*t*(3-2*t);s.pg.mouse.move(x0+(x-x0)*e,y0+(y-y0)*e);time.sleep(dur/n)
    s.mx,s.my=x,y
  def click(s,x,y,dur=0.5):
    s.move(x,y,dur);s.pg.mouse.down();time.sleep(0.08);s.pg.mouse.up()
  def clickel(s,sel,dur=0.5):
    b=s.pg.locator(sel).first.bounding_box();s.click(b['x']+b['width']/2,b['y']+b['height']/2,dur)
  def path(s,pts,dur):
    n=len(pts)
    for (x,y) in pts:s.pg.mouse.move(x,y);time.sleep(dur/n)
    s.mx,s.my=pts[-1]
  def slider(s,loc,v0,v1,dur=1.0):
    b=loc.bounding_box();mn=float(loc.get_attribute('min'));mx=float(loc.get_attribute('max'))
    X=lambda v:b['x']+8+(v-mn)/(mx-mn)*(b['width']-16);y=b['y']+b['height']/2
    s.move(X(v0),y,0.5);s.pg.mouse.down();n=int(dur*50)
    for i in range(1,n+1):
      t=i/n;e=t*t*(3-2*t);s.pg.mouse.move(X(v0+(v1-v0)*e),y);time.sleep(dur/n)
    s.pg.mouse.up();s.mx,s.my=X(v1),y
  def scroll(s,dy,dur=0.6):
    s.pg.evaluate(f"window.scrollBy({{top:{dy},behavior:'smooth'}})");time.sleep(dur)
  def scrollto_el(s,sel,top=70):
    s.pg.evaluate(f"(()=>{{const e=document.querySelector('{sel}');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-{top})}})()")
  def wait(s,t):time.sleep(t)
  def done(s):
    end=time.time()-s.t0;s.ctx.close();SEG.append({'name':s.name,'video':s.pg.video.path(),'start':s.start,'end':end,'errs':s.errs})
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  r=R(br,'ch3f6');r.pg.goto(B+'index.html?intro=off');r.pg.evaluate(ALL)
  r.pg.goto(B+'chapters/ch3/f6/index.html#toy');r.pg.wait_for_timeout(1300)
  # unlock round 2 before the clip starts (round 1 passes by setting gap 0.20 mm, distance 0.70 m)
  r.pg.evaluate("PW_YOUNG.set({d:0.20,L:0.70});PW_YOUNG.measure();PW_YOUNG.go(2)");r.pg.wait_for_timeout(600)
  print('round',r.pg.evaluate("PW_YOUNG.round()"))
  r.pg.evaluate("PW_YOUNG.set({d:1.00,L:1.00})");r.pg.wait_for_timeout(200)
  r.pg.evaluate('window.scrollTo(0,392)');r.pg.wait_for_timeout(400)
  r.pg.mouse.move(1000,690);r.mx,r.my=1000,690;r.pg.wait_for_timeout(300)
  r.mark()
  gap=r.pg.locator('#young-root label:has-text("Gap") input').first
  r.slider(gap,1.00,0.45,1.6);r.wait(0.25)
  r.slider(gap,0.45,1.60,1.6);r.wait(0.2)
  r.slider(gap,1.60,0.90,1.0);r.wait(0.25)
  for c in ['RED 650','GREEN 530','BLUE 470','VIOLET 420','YELLOW 580']:
    r.clickel('#young-root button:has-text("'+c+'")',0.4);r.wait(0.3)
  r.wait(1.0)
  r.done();br.close()
finally: srv.kill()
for s in SEG: s['video']=str(s['video'])
print(json.dumps(SEG,indent=1,default=str));json.dump(SEG,open('/workspace/teaser-build/clips/ch3f6-segs.json','w'),default=str)
