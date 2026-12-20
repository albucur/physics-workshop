
import subprocess,time,sys,os,json,math
from playwright.sync_api import sync_playwright
PORT=8874;B=f'http://127.0.0.1:{PORT}/'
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
def prep(br):
  c=br.new_context();p=c.new_page();p.goto(B+'index.html?intro=off');p.evaluate(ALL);st=c.storage_state();c.close();return st
which=sys.argv[1]
try:
 with sync_playwright() as p:
  br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  def ctxinit(r):
    r.pg.goto(B+'index.html?intro=off');r.pg.evaluate(ALL)
  if which=='act3':
    # S1 billiard
    r=R(br,'billiard');ctxinit(r);r.pg.goto(B+'chapters/ch6/f5/index.html#toy');r.pg.wait_for_timeout(1200)
    r.scrollto_el('#geo-root canvas',60);r.pg.wait_for_timeout(400);r.mark()
    sp=r.pg.locator('#geo-root label:has-text("Speed") input');r.wait(0.3)
    r.slider(sp,3.0,2.0,1.1);r.wait(0.3)
    r.clickel('#geo-root button:has-text("ROLL")',0.5);r.wait(2.6)
    r.done()
    # S2 electron stairs
    r=R(br,'stairs');ctxinit(r);r.pg.goto(B+'chapters/ch7/f5/index.html#toy');r.pg.wait_for_timeout(1200)
    r.pg.evaluate("PW_STAIRS.solve(1);PW_STAIRS.solve(2);PW_STAIRS.go(0)");r.pg.wait_for_timeout(300)
    r.scrollto_el('#stairs-root canvas',40);r.pg.wait_for_timeout(400);r.mark()
    r.clickel('#stairs-root button:has-text("FIRE")',0.6);r.wait(1.0)
    r.clickel('#stairs-root button:has-text("STEP BY STEP")',0.5);r.wait(1.4)
    r.clickel('#stairs-root button:has-text("FIRE")',0.5);r.wait(0.9)
    r.clickel('#stairs-root button:has-text("DIRECT")',0.5);r.wait(1.2)
    r.scroll(260,0.6);r.clickel('#stairs-root button:has-text("CHECK")',0.5);r.wait(0.6)
    r.pg.evaluate("(()=>{const b=[...document.querySelectorAll('#stairs-root .box')].pop();b.scrollIntoView({behavior:'smooth',block:'center'})})()");r.wait(2.0)
    r.done()
    # S3 magnetic bottle hold it
    r=R(br,'bottle');ctxinit(r);r.pg.goto(B+'chapters/ch8/f6/index.html#toy');r.pg.wait_for_timeout(1200)
    r.pg.evaluate("PW_BOTTLE.go(2)");r.pg.wait_for_timeout(300)
    r.scrollto_el('#bottle-root canvas',40);r.pg.wait_for_timeout(500);r.mark()
    coil=r.pg.locator('#bottle-root label:has-text("Coil") input');tw=r.pg.locator('#bottle-root label:has-text("Twist") input')
    r.slider(coil,1.0,2.6,1.2);r.wait(0.3);r.slider(tw,0,0.45,0.7);r.slider(tw,0.45,-0.3,0.8);r.slider(tw,-0.3,0.1,0.6);r.wait(0.8)
    r.done()
    # S4 field test
    r=R(br,'field');ctxinit(r);r.pg.goto(B+'chapters/ch8/f6/index.html#field');r.pg.wait_for_timeout(1200)
    r.pg.evaluate("(()=>{const n=PW_FT86.state().pass.length;for(let i=1;i<n;i++)PW_FT86.solve(i);PW_FT86.go(0)})()");r.pg.wait_for_timeout(300)
    r.scrollto_el('#ft-root .mtabs',70);r.pg.wait_for_timeout(400);r.mark()
    sels=r.pg.locator('#ft-root .box select');ans=['proton chain','proton chain','carbon cycle']
    for i in range(sels.count()):
      b=sels.nth(i).bounding_box();r.click(b['x']+b['width']/2,b['y']+b['height']/2,0.45);sels.nth(i).select_option(ans[i]);r.wait(0.25)
    inp=r.pg.locator('#ft-root .box input[type=text]').first;b=inp.bounding_box();r.click(b['x']+b['width']/2,b['y']+b['height']/2,0.45)
    inp.press_sequentially('18',delay=180);r.wait(0.3)
    r.clickel('#ft-root .box button:has-text("FILE IT")',0.5);r.wait(0.7)
    r.pg.evaluate("(()=>{const b=[...document.querySelectorAll('#ft-root > .box')].pop();if(b)b.scrollIntoView({behavior:'smooth',block:'center'})})()");r.wait(2.2)
    r.done()
  else:
    # ellipse
    r=R(br,'ellipse');ctxinit(r);r.pg.goto(B+'chapters/ch2/f1/index.html#code');r.pg.wait_for_timeout(1500);r.mark()
    r.wait(0.4);r.clickel('#code-cards [data-id=kepler1]',0.7);r.wait(0.9)
    r.clickel('#sc-detail .chip.tool[data-tool=ellipse]',0.6);r.wait(0.8)
    bb=r.pg.locator('#sc-tool svg').bounding_box();k=bb['width']/320
    S=lambda x,y:(bb['x']+x*k,bb['y']+y*k)
    def gst():return r.pg.evaluate("document.getElementById('sc-tool')._get()")
    def planet(e,t):b=125*math.sqrt(1-e*e);return S(160+125*math.cos(t),115-b*math.sin(t))
    g=gst();px,py=planet(g['e'],g['t']);r.move(px,py,0.5);r.pg.mouse.down()
    pts=[planet(g['e'],g['t']+2*math.pi*i/150) for i in range(1,151)];r.path(pts,3.0);r.pg.mouse.up();r.wait(0.3)
    g=gst();fx,fy=S(160-125*g['e'],115);r.move(fx,fy,0.5);r.pg.mouse.down()
    for e1,d in [(0.85,1.0),(0.12,1.3),(0.6,0.8)]:
      g0=gst()['e'];n=int(d*50)
      for i in range(1,n+1):
        t=i/n;ee=g0+(e1-g0)*t*t*(3-2*t);r.pg.mouse.move(*S(160-125*ee,115));time.sleep(d/n)
    r.mx,r.my=S(160-125*0.6,115);r.pg.mouse.up();r.wait(0.3)
    g=gst();px,py=planet(g['e'],g['t']);r.move(px,py,0.4);r.pg.mouse.down()
    pts=[planet(g['e'],g['t']-math.pi*1.2*i/80) for i in range(1,81)];r.path(pts,1.8);r.pg.mouse.up();r.wait(0.5)
    r.done()
    # ln
    r=R(br,'ln');ctxinit(r);r.pg.goto(B+'chapters/ch3/f1/index.html#code');r.pg.wait_for_timeout(1500)
    r.pg.evaluate("document.querySelector('#code-cards [data-id=rocket]').scrollIntoView({block:'center'})");r.pg.wait_for_timeout(300);r.mark()
    r.wait(0.3);r.clickel('#code-cards [data-id=rocket]',0.7);r.wait(0.9)
    r.clickel('#sc-detail .chip.tool[data-tool=ln]',0.6);r.wait(0.8)
    bb=r.pg.locator('#sc-tool svg').bounding_box();k=bb['width']/300
    S=lambda x,y:(bb['x']+x*k,bb['y']+y*k);P=lambda X:S(105+38*X,195-38*math.log(X))
    r.move(*P(2.0),0.5);r.pg.mouse.down()
    def sweep(a,b_,d):
      n=int(d*50)
      for i in range(1,n+1):
        t=i/n;e=t*t*(3-2*t);X=a*math.pow(b_/a,e);r.pg.mouse.move(*P(X));time.sleep(d/n)
      r.mx,r.my=P(b_)
    sweep(2.0,4.4,1.1);sweep(4.4,0.2,2.0);sweep(0.2,2.718,1.4);r.pg.mouse.up();r.wait(0.6)
    sl=r.pg.locator('#sc-tool input[type=range]')
    if sl.bounding_box() and sl.bounding_box()['y']<700:
      cur=float(sl.input_value());r.slider(sl,cur,100,1.0);r.slider(sl,100,40,1.0)
    r.wait(0.6);r.done()
  br.close()
finally:
  srv.kill()
json.dump(SEG,open(f'/workspace/teaser-build/clips/{which}-segs.json','w'),indent=1,default=str);print(json.dumps(SEG,indent=1,default=str))
