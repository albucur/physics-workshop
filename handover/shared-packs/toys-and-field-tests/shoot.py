
import sys,time,json
from playwright.sync_api import sync_playwright
OUT='/workspace/shared/toys-and-field-tests/samples/'
B='http://localhost:8765/'
INIT="Object.defineProperty(window,'PW_ADMIN',{get(){return {on:true}},set(v){},configurable:true});"
AUTOTAP="window.__at=setInterval(()=>{const s=PW_MOTOR.state;if(!s.run||s.stalled)return;const t=PW_MOTOR.nextFlipIn();let j=s.flip;while(90+180*j<=s.phi)j++;if(s.pend!=null&&!s.tapped[s.pend])PW_MOTOR.tap();else if(t<25&&!s.tapped[j])PW_MOTOR.tap()},2)"
STROKES="""(()=>{const I=PW_INDUCT;let t=performance.now();I.drag(0,t);I.flip(false);for(let c=0;c<3;c++){for(let k=1;k<=16;k++){t+=16.7;I.drag(k*0.5,t)}I.flip(true);for(let k=15;k>=0;k--){t+=16.7;I.drag(k*0.5,t)}I.flip(false)}return I.charge()})()"""
only=sys.argv[1:] 
def run(name,url,setup):
    if only and name not in only: return
    with sync_playwright() as p:
        br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        ctx=br.new_context(viewport={'width':1180,'height':820},device_scale_factor=2,has_touch=True)
        ctx.add_init_script(INIT)
        pg=ctx.new_page(); errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto(B+url); pg.wait_for_timeout(900)
        setup(pg)
        pg.screenshot(path=OUT+name+'.png')
        print(name,'ok',errs)
        br.close()

def lever(pg):
    pg.evaluate("document.getElementById('lever-root').scrollIntoView({block:'center'})"); pg.wait_for_timeout(300)
    b=pg.locator('#lv').bounding_box()
    x0=b['x']+b['width']*0.5; y=b['y']+b['height']*0.5
    pg.mouse.move(x0,y); pg.mouse.down()
    for i in range(1,12): pg.mouse.move(x0+(b['width']*0.36-b['width']*0.5)*-0 - i*b['width']*0.012, y); pg.wait_for_timeout(20)
    pg.mouse.up(); pg.wait_for_timeout(300)
def mount(pg):
    pg.locator('.mtabs button').nth(1).click(); pg.wait_for_timeout(300)
    print(pg.locator('#mount-root button').all_inner_texts())
    pg.evaluate("const r=document.querySelector('#mount-root input[type=range]');r.value=8.9;r.dispatchEvent(new Event('input'))")
    pg.locator('#mount-root button',has_text='FIRE').first.click(); pg.wait_for_timeout(5200)
    pg.evaluate("document.querySelector('#mount-root canvas').scrollIntoView({block:'start'});window.scrollBy(0,-70)"); pg.wait_for_timeout(200)
def ghost(pg):
    pg.evaluate("PW_FT32.extend(0);PW_FT32.extend(1);const t=PW_FT32.truth;PW_FT32.place(t.x+200,t.y-150);PW_FT32.mass(2e19);PW_FT32.predict(1.1)"); pg.wait_for_timeout(300)
    pg.evaluate("document.getElementById('ft-root').scrollIntoView({block:'start'})"); pg.wait_for_timeout(200)
def motor(pg):
    pg.evaluate("PW_MOTOR.go(0);PW_MOTOR.start(0)"); pg.evaluate(AUTOTAP); pg.wait_for_timeout(6000)
    pg.evaluate("document.getElementById('motor-root').scrollIntoView({block:'start'})"); pg.wait_for_timeout(200)
def induct(pg):
    pg.locator('#induct-root button',has_text='START').first.click(); pg.wait_for_timeout(200)
    r=pg.evaluate("""(()=>{const I=PW_INDUCT;let t=performance.now();I.drag(0,t);
      for(let c=0;c<14;c++){I.flip(false);for(let k=1;k<=8;k++){t+=16.7;I.drag(k,t)}I.flip(true);for(let k=7;k>=0;k--){t+=16.7;I.drag(k,t)}}
      I.flip(false);for(let k=1;k<=4;k++){t+=16.7;I.drag(k,t)}I.flip(true);for(let k=3;k>=2;k--){t+=16.7;I.drag(k+1.5,t)}return I.charge()})()""")
    print('charge',r); pg.wait_for_timeout(300)
    pg.evaluate("document.getElementById('induct-root').scrollIntoView({block:'start'});window.scrollBy(0,-70)"); pg.wait_for_timeout(300)
def audit(pg):
    pg.locator('.btn',has_text='DAM').first.click(); pg.locator('.btn',has_text='STATION').first.click()
    pg.evaluate("const r=document.querySelector('#ft-root input[type=range]');r.value=25;r.dispatchEvent(new Event('input'))"); pg.wait_for_timeout(300)
    pg.evaluate("document.getElementById('ft-root').scrollIntoView({block:'start'})"); pg.wait_for_timeout(200)
run('01-lever-I2','chapters/ch1/f2/index.html#toy',lever)
run('02-newtons-mountain-III2','chapters/ch3/f2/index.html#toy',mount)
run('03-ghost-mass-FT-III2','chapters/ch3/f2/index.html#field',ghost)
run('04-motor-rhythm-V3','chapters/ch5/f3/index.html#toy',motor)
run('05-shake-magnet-V4','chapters/ch5/f4/index.html#toy',induct)
run('06-pitch-audit-FT-IV3','chapters/ch4/f3/index.html#field',audit)
