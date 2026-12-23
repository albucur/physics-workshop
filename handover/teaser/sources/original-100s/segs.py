from common import *
from hub import *
import functools
ART='/workspace/teaser/art/'; CH1='/workspace/suit/physics-workshop/assets/art/ch1/'
VO={'v1':5.60,'a1':1.60,'v2':4.20,'a2':1.38,'v3':2.67,'a3':1.53,'v4':2.41,'a4':1.33,'v5':4.28,'v6':2.01}
TXT={'v1':("VERA","Your suit has no ears, no aim, no engine. It's a very expensive mannequin."),
'a1':("AVRAM","It's a minimalist design choice."),
'v2':("VERA","One of eight. Statistically, you're the weakest component of this lab."),
'a2':("AVRAM","So I just aim where it isn't yet."),
'v3':("VERA","That's called prediction. Try it sometime."),
'a3':("AVRAM","Wait. The Moon is falling?"),
'v4':("VERA","Constantly. It just keeps missing."),
'a4':("AVRAM","Time is... stretchy?"),
'v5':("VERA","Annoyingly, yes. A patent clerk worked it out in 1905."),
'v6':("VERA","Fine. Let's build the rest.")}
VSTART={'v1':0.9,'a1':7.0,'v2':34.8,'a2':51.2,'v3':53.1,'a3':66.7,'v4':68.7,'a4':83.2,'v5':85.1,'v6':97.6}
CAPS=[(TXT[k][0],TXT[k][1],VSTART[k],VSTART[k]+VO[k]+0.25) for k in VSTART]
SEGS=[('lab',0,11),('ch1',11,28),('hub',28,34),('labA',34,40.5),('gal',40.5,50.5),('labB',50.5,57),('new',57,66),('labC',66,72.5),('ein',72.5,82.5),('labD',82.5,90.5),('mont',90.5,97),('close',97,109)]
TOTAL=109
CH1P=[(4,'ACOUSTIC SENSORS: ONLINE','Pythagoras · c. 570–495 BC'),(15,'SERVO ARMS: ONLINE','Archimedes · c. 287–212 BC'),
      (21,'BALLAST SYSTEM: ONLINE','Archimedes · the crown case'),
      (24,None,'Archimedes · defending Syracuse'),(31,'OPTICS HUD: ONLINE','Ptolemy · c. 100–170 AD')]
CHIMES=[]  # filled below for audio
PD=17/5
for k,(n,lab,_) in enumerate(CH1P):
    if lab: CHIMES.append(11+k*PD+0.8)
CHIMES += [28.6]+[90.5+0.6+k*1.35 for k in range(4)]+[100.8,102.4,104.0]

@functools.lru_cache(None)
def cam(name):
    src={'lab':'/workspace/teaser/bright/lab-bright.jpg','suit':'/workspace/teaser/bright/suit-lift-75.jpg'}.get(name,ART+name+'.jpg')
    im=Image.open(src).convert('RGB')
    g={'lab':dict(gamma=0.92,sat=1.03,gain=1.0),'gal':dict(gamma=0.8,sat=1.05,gain=1.05),'new':dict(gamma=1.04,sat=1.0,gain=0.98),
       'ein':dict(gamma=0.82,sat=1.05,gain=1.04),'suit':dict(gamma=0.95,sat=1.03,gain=1.0)}[name]
    return Cam(grade(im,**g))
SPK=Sparkles(70,3)
@functools.lru_cache(None)
def panel(n):
    im=grade(Image.open(f'{CH1}p{n}.jpg').convert('RGB'),gamma=0.9,sat=1.05)
    bg=im.resize((W,int(W*im.size[1]/im.size[0])),Image.BILINEAR)
    bg=bg.crop((0,(bg.size[1]-H)//2,W,(bg.size[1]-H)//2+H)).filter(ImageFilter.GaussianBlur(30))
    bg=Image.fromarray((np.asarray(bg,np.float32)*0.42+np.array([6,12,30])).clip(0,255).astype(np.uint8))
    fh=1340; fw=int(fh*im.size[0]/im.size[1])
    fg=im.resize((int(fw*1.12),int(fh*1.12)),Image.LANCZOS)
    return bg,fg,fw,fh,holo_mask(im)
@functools.lru_cache(None)
def hubstatic():
    return hub_bg()
@functools.lru_cache(None)
def tile(i,st): return tile_img(i,st)
@functools.lru_cache(None)
def pill(txt,col=MINT,sz=52): return pill_img(txt,col,sz)
@functools.lru_cache(None)
def tl(txt,sz,col,font='orb'):
    if font=='mich':
        f=ImageFont.truetype('/usr/share/fonts/truetype/sand-box/google/Michroma/Michroma-Regular.ttf',sz)
        return text_layer(txt,f,col+(255,),glow_col=CYAN,pad=50,gk=0.7,gr=6)
    f=orb(sz,'Bold') if font=='orb' else exo(sz,'SemiBold')
    return text_layer(txt,f,col+(255,),glow_col=CYAN,pad=50)

def fxcanvas(): 
    im=Image.new('RGB',(HW,HH)); return im,ImageDraw.Draw(im)

def sweep_band(d,t,dur=0.9,col=CYAN):
    if 0<=t<=dur:
        y=ease(t/dur)*HH*1.1-20
        d.rectangle([0,y-3,HW,y+3],fill=col)
        return y
    return None

def finish(img,t,fxim,glow=1.2):
    return add_fx(img,fxim,glow=glow)

def add_holo(fx,hl,k):
    if k<=0: return fx
    a=np.asarray(fx,np.float32)+np.asarray(hl,np.float32)*k
    return Image.fromarray(np.clip(a,0,255).astype(np.uint8))

def reveal_dark(img,t,dur=0.9):
    """area below sweep line is darkened (pre-reveal)"""
    if t>=dur: return img
    y=int((ease(t/dur)*1.1*HH-20)*2)
    if y<=0: return Image.new('RGB',(W,H),NAVY)
    a=np.asarray(img).copy(); 
    if y<H: a[y:]=(a[y:]*0.08+np.array(NAVY)*0.9).astype(np.uint8)
    return Image.fromarray(a)

# ---------------- segments ----------------
def s_lab(t,T):
    c=cam('lab'); b=c.box(lerp(1.10,1.0,ease(t/11)),640,lerp(380,360,t/11))
    img=c.render(b); fx,d=fxcanvas()
    # holograms flicker on
    hk=0 if t<0.4 else (flicker(t-0.4,1.2,3)*1.0)
    hk*= 0.8+0.25*math.sin(t*3.1)
    img=art_holo(img,c.holo(b),hk*0.45); d=ImageDraw.Draw(fx)
    SPK.draw(d,t,0.8)
    img=add_fx(img,fx)
    cv=img.convert('RGBA')
    if t>8.7:
        tt=t-8.8
        # scrim
        a=clamp(tt/0.4)*0.22
        sc=Image.new('RGBA',(W,H),(6,12,30,int(255*a))); cv.alpha_composite(sc)
        holo_text(cv,tl('BUILD THE SUIT',150,WHITE,'mich'),W/2,H*0.80,tt,0.6,11)
        if tt>0.7:
            ln=ease((tt-0.7)/0.5); dd=ImageDraw.Draw(cv)
            dd.line([(W/2-700*ln,H*0.80+110),(W/2+700*ln,H*0.80+110)],fill=CYAN+(220,),width=4)
    draw_captions(cv,T,CAPS)
    return cv

def s_ch1(t,T):
    k=min(4,int(t/PD)); lt=t-k*PD
    n,lab,who=CH1P[k]
    bg,fg,fw,fh,hm=panel(n)
    img=bg.copy()
    # ken burns inside frame
    z=lerp(1.0,1.08,lt/PD); sw,sh=fg.size
    cw,chh=sw/1.12/z*1.0,sh/1.12/z
    dirx=[1,-1,1,-1,1,-1][k]
    cx=sw/2+dirx*lerp(-1,1,lt/PD)*(sw-cw)/2*0.6; cy=sh/2
    crop=fg.resize((fw,fh),Image.BILINEAR,box=(cx-cw/2,cy-chh/2,cx+cw/2,cy+chh/2))
    x0,y0=(W-fw)//2,(H-fh)//2
    img.paste(crop,(x0,y0))
    fx,d=fxcanvas()
    # holo mask glow from panel
    hb=hm.resize((fw//2,fh//2),Image.BILINEAR,box=((cx-cw/2)/sw*576*1,(cy-chh/2)/sh*hm.size[1],(cx+cw/2)/sw*576,(cy+chh/2)/sh*hm.size[1]))
    hcan=Image.new('RGB',(HW,HH)); hcan.paste(hb,(x0//2,y0//2))
    img=art_holo(img,hcan,(0.7+0.3*math.sin(lt*5))*0.45); d=ImageDraw.Draw(fx)
    # frame
    d.rectangle([x0//2-3,y0//2-3,(x0+fw)//2+3,(y0+fh)//2+3],outline=tuple(int(v*0.8) for v in CYAN),width=2)
    if k==0:
        # sound pulses from origin
        ox,oy=135,205
        for j in range(4):
            ph=((lt*0.9+j/4)%1.0)
            r=20+ph*300
            px=x0/2+(ox/576*fw)/2; py=y0/2+(oy/428*fh)/2
            rr=r*fw/576/2; a=(1-ph)**1.5
            col=tuple(int(v*a) for v in CYAN)
            d.arc([px-rr,py-rr,px+rr,py+rr],-40,40,fill=col,width=4)
    SPK.draw(d,T,0.6)
    img=add_fx(img,fx)
    # cut flash
    if False:
        img=Image.blend(img,Image.new('RGB',(W,H),(170,235,255)),0.5*(1-lt/0.12))
    if T<11.2: img=mulimg(img,1) 
    cv=img.convert('RGBA')
    draw_tag(cv,T,'I | SENSOR SUITE','Chapter I · the ancients',11.4)
    # who tag bottom-left in frame
    wl=tl(who,40,AMBER,'exo'); paste_alpha(cv,wl,(x0+10,y0+fh-wl.size[1]-5),clamp((lt-0.2)/0.3))
    if lab and lt>0.8:
        p=pill(lab); 
        holo_text(cv,p,W/2,y0+fh-150,lt-0.8,0.35,k)
        if lt-0.8<0.25:
            fx2,d2=fxcanvas(); a=1-(lt-0.8)/0.25
            d2.rounded_rectangle([x0//2,y0//2,(x0+fw)//2,(y0+fh)//2],10,outline=tuple(int(v*a) for v in MINT),width=6)
            cv=add_fx(cv.convert('RGB'),fx2).convert('RGBA')
    return cv

def hub_frame(t,T,mode):
    cv=hubstatic().copy()
    # states
    states=['online']+['locked']*7
    flashes=[]
    if mode=='mont':
        for i in (1,2,5): states[i]='incoming'
        for j,i in enumerate((3,4,6,7)):
            ft=t-(0.6+j*1.35)
            if ft>=0: states[i]='incoming'; flashes.append((i,ft))
    for i in range(8):
        x,y=tile_xy(i); timg=tile(i,states[i])
        a=1.0
        if states[i]=='locked':
            r=random.Random(int(T*FPS)*7+i)
            a=0.82+0.18*math.sin(T*2.3+i*1.7)
            # glitch
            if r.random()<0.035:
                timg=timg.copy(); arr=np.asarray(timg).copy()
                for _ in range(4):
                    yy=r.randint(0,arr.shape[0]-30); hh=r.randint(8,40); sh=r.randint(-30,30)
                    arr[yy:yy+hh]=np.roll(arr[yy:yy+hh],sh,axis=1)
                arr[...,2]=np.clip(arr[...,2].astype(int)+60,0,255); arr[...,1]=np.clip(arr[...,1].astype(int)+30,0,255)
                timg=Image.fromarray(arr); a=1.0
        paste_alpha(cv,timg,(x-40,y-40),a)
    n=1+sum(1 for s in states[1:] if s=='incoming')
    if mode=='hub': draw_status(cv,1,clamp((t-0.6)/0.8))
    else: draw_status(cv,n)
    img=cv.convert('RGB')
    fx,d=fxcanvas()
    # bloom tile I
    x,y=tile_xy(0); bp=0.55+0.45*math.sin(T*3.0)
    if mode=='hub': bp*=clamp((t-0.3)/0.6)*1.0+ (1.2*(1-clamp((t-0.6)/0.5)) if t>0.6 else 0)
    col=tuple(int(v*bp) for v in MINT)
    d.rounded_rectangle([x/2,y/2,(x+TW)/2,(y+TH)/2],11,outline=col,width=5)
    for i,ft in flashes:
        if ft<1.0:
            x,y=tile_xy(i); a=(1-ft)**2
            d.rounded_rectangle([x/2-4,y/2-4,(x+TW)/2+4,(y+TH)/2+4],11,fill=tuple(int(v*a*0.6) for v in CYAN),outline=tuple(int(v*a) for v in WHITE),width=6)
    SPK.draw(d,T,0.5)
    img=add_fx(img,fx)
    # slow zoom
    z=1+0.035*(t/10) if mode=='hub' else 1.03+0.03*(t/7)
    bw,bh=W/z,H/z
    img=img.resize((W,H),Image.BILINEAR,box=((W-bw)/2,(H-bh)/2,(W+bw)/2,(H+bh)/2))
    cv=img.convert('RGBA')
    if mode=='hub': draw_hub_caption(cv,T)
    else: draw_captions(cv,T,CAPS)
    return cv

_hubcap=None
def hub_caption_img():
    global _hubcap
    if _hubcap is not None: return _hubcap
    f=exo(46,'SemiBold'); ft=orb(28,'Bold')
    lines=["One of eight. Statistically, you're","the weakest component of this lab."]
    d0=ImageDraw.Draw(Image.new('RGBA',(1,1)))
    tw=max(d0.textlength(l,font=f) for l in lines)
    w=int(tw+150); h=190
    im=Image.new('RGBA',(w+40,h+40),(0,0,0,0)); d=ImageDraw.Draw(im)
    g=Image.new('RGBA',im.size,(0,0,0,0)); gd=ImageDraw.Draw(g)
    gd.rounded_rectangle([20,20,20+w,20+h],28,outline=CYAN+(160,),width=6); g=g.filter(ImageFilter.GaussianBlur(10)); im.alpha_composite(g)
    d.rounded_rectangle([20,20,20+w,20+h],28,fill=(8,16,38,215),outline=CYAN+(220,),width=3)
    d.text((56,36),'VERA',font=ft,fill=CYAN)
    for i,l in enumerate(lines): d.text((56,84+i*56),l,font=f,fill=WHITE)
    _hubcap=im; return im

def draw_hub_caption(cv,T):
    for (spk,txt,s,e) in CAPS:
        if spk=='VERA' and txt.startswith('One of eight') and s-0.15<=T<=e+0.2:
            a=clamp((T-s+0.15)/0.15)*clamp((e+0.2-T)/0.2)
            im=hub_caption_img()
            paste_alpha(cv,im,(W-im.size[0]-30,16),a)

def s_hub(t,T): return hub_frame(t,T,'hub')
def s_mont(t,T): return hub_frame(t,T,'mont')

GAL_ARC=[(915,240),(912,205),(900,140),(880,100),(860,75),(820,48),(780,31),(760,29),(720,32),(680,45),(660,55),(640,67),(620,81),(600,97),(580,116),(560,151),(545,163)]
def polyline_at(pts,u):
    L=[0]
    for a,b in zip(pts,pts[1:]): L.append(L[-1]+math.dist(a,b))
    s=u*L[-1]
    for i in range(len(pts)-1):
        if L[i+1]>=s:
            f=(s-L[i])/max(1e-6,L[i+1]-L[i]); return (lerp(pts[i][0],pts[i+1][0],f),lerp(pts[i][1],pts[i+1][1],f)),i
    return pts[-1],len(pts)-2

def generic_open(img,t):
    return img
    if t<0.25: img=Image.blend(img,Image.new('RGB',(W,H),(170,235,255)),0.45*(1-t/0.25))
    return img

def s_gal(t,T):
    c=cam('gal'); u=ease(t/10)
    b=c.box(lerp(1.0,1.1,u),lerp(640,720,u),lerp(360,330,u))
    img=c.render(b); fx=Image.new('RGB',(HW,HH)); img=art_holo(img,c.holo(b),(0.5+0.2*math.sin(t*2))*0.45); d=ImageDraw.Draw(fx)
    S=1.25
    P=lambda x,y: Cam.pt(b,x*S,y*S)
    # arc draw: loops; first from 1.5 to 4.5
    for cyc,(st,du) in enumerate([(0.9,2.4),(5.8,2.0)]):
        uu=(t-st)/du
        if 0<uu<1.6:
            uh=clamp(uu)
            # dotted trail
            nd=40
            for j in range(int(nd*uh)+1):
                (x,y),_=polyline_at(GAL_ARC,j/nd)
                fade=1.0 if uu<1 else clamp(1.6-uu)/0.6
                px,py=P(x,y); d.ellipse([px-3,py-3,px+3,py+3],fill=tuple(int(v*fade) for v in WHITE))
            if uu<1:
                (x,y),_=polyline_at(GAL_ARC,uh); px,py=P(x,y)
                d.ellipse([px-9,py-9,px+9,py+9],fill=AMBER)
    # reticle lock on at end
    rx,ry=P(540,165)
    for st in (3.3,7.8):
        rt=t-st
        if 0<rt<4:
            r=lerp(110,26,ease(rt/0.5)); a=1.0 if rt<3 else (4-rt)
            col=tuple(int(v*a) for v in CYAN)
            d.ellipse([rx-r,ry-r,rx+r,ry+r],outline=col,width=3)
            for ang in range(0,360,90):
                aa=math.radians(ang+45*(1-ease(rt/0.5)))
                d.line([(rx+math.cos(aa)*(r+6),ry+math.sin(aa)*(r+6)),(rx+math.cos(aa)*(r+30),ry+math.sin(aa)*(r+30))],fill=col,width=3)
            if rt>0.5:
                pr=(rt-0.5)%1.0; rr=26+pr*70
                d.ellipse([rx-rr,ry-rr,rx+rr,ry+rr],outline=tuple(int(v*a*(1-pr)) for v in AMBER),width=3)
            if 0.5<rt<0.7: d.ellipse([rx-30,ry-30,rx+30,ry+30],fill=tuple(int(v*0.6) for v in WHITE))
    SPK.draw(d,T,0.6)
    img=add_fx(img,fx); img=generic_open(img,t)
    cv=img.convert('RGBA')
    draw_tag(cv,T,'II | TARGETING & TRAJECTORY','Galileo Galilei · 1564–1642',T-t+0.5)
    if 3.7<t<6.8:
        lk=tl('TARGET LOCKED',40,AMBER); x,y=Cam.pt(b,540*S,165*S,1.0)
        holo_text(cv,lk,x,y+150,t-3.7,0.3,5)
    draw_captions(cv,T,CAPS)
    return cv

def s_new(t,T):
    c=cam('new'); u=ease(t/9)
    b=c.box(lerp(1.12,1.0,u),lerp(520,640,u),lerp(330,360,u))
    img=c.render(b); fx=Image.new('RGB',(HW,HH)); img=art_holo(img,c.holo(b),0.25*0.45); d=ImageDraw.Draw(fx)
    S=1.25; A=(385,500); M=(940,45)
    # traveling pulses apple->moon
    for j in range(3):
        ph=((t*0.35)+j/3)%1.0
        x=lerp(A[0],M[0],ph); y=lerp(A[1],M[1],ph); px,py=Cam.pt(b,x*S,y*S)
        d.ellipse([px-8,py-8,px+8,py+8],fill=WHITE)
    mx,my=Cam.pt(b,M[0]*S,M[1]*S); pr=(t*0.8)%1.0; rr=20+pr*60
    d.ellipse([mx-rr,my-rr,mx+rr,my+rr],outline=tuple(int(v*(1-pr)) for v in CYAN),width=3)
    # orbit hint arc around moon (falling, missing)
    if t>3.5:
        a=clamp((t-3.5)/1.0)
        orr=110; st=(t*40)%360
        d.arc([mx-orr,my-orr*0.45,mx+orr,my+orr*0.45],st,st+250,fill=tuple(int(v*a*0.8) for v in CYAN),width=2)
    ax,ay=Cam.pt(b,A[0]*S,A[1]*S); pr=(t*0.6)%1.0; rr=18+pr*50
    d.ellipse([ax-rr,ay-rr,ax+rr,ay+rr],outline=tuple(int(v*(1-pr)) for v in AMBER),width=3)
    SPK.draw(d,T,0.35)
    img=add_fx(img,fx,glow=1.0); img=generic_open(img,t)
    cv=img.convert('RGBA')
    draw_tag(cv,T,'III | THRUST & FLIGHT','Isaac Newton · 1643–1727',T-t+0.5)
    if t>1.8:
        lb=tl('SAME FORCE: APPLE TO MOON',38,WHITE)
        x,y=Cam.pt(b,700*S,300*S,1.0); holo_text(cv,lb,x+150,y-30,t-1.8,0.4,9)
    draw_captions(cv,T,CAPS,cx=1780)
    return cv

CLOCKS=[(128,117,57,78,0.3),(501,129,44,52,3.0),(925,88,48,62,1.2),(192,358,50,100,0.15),(933,248,50,42,2.2),(945,412,50,62,0.6)]
def s_ein(t,T):
    c=cam('ein'); u=ease(t/10)
    b=c.box(lerp(1.0,1.08,u),lerp(640,700,u),lerp(360,330,u))
    img=c.render(b); fx=Image.new('RGB',(HW,HH)); img=art_holo(img,c.holo(b),(0.45+0.25*math.sin(t*2.5))*0.45); d=ImageDraw.Draw(fx)
    S=1.25
    for i,(cx,cy,rx,ry,sp) in enumerate(CLOCKS):
        # minute hand speed sp rev/s ; time dilation: different rates
        a=clamp((t-0.5-i*0.15)/0.4)
        col=tuple(int(v*a) for v in (WHITE if i%2 else CYAN))
        px,py=Cam.pt(b,cx*S,cy*S); sx=Cam.pt(b,(cx+rx)*S,cy*S)[0]-px; sy=Cam.pt(b,cx*S,(cy+ry)*S)[1]-py
        ang=t*sp*2*math.pi+i
        d.line([(px,py),(px+math.sin(ang)*sx*0.75,py-math.cos(ang)*sy*0.75)],fill=col,width=3)
        ang2=ang/12+i*2
        d.line([(px,py),(px+math.sin(ang2)*sx*0.5,py-math.cos(ang2)*sy*0.5)],fill=col,width=4)
        d.ellipse([px-4,py-4,px+4,py+4],fill=col)
    # bent starlight pulses
    P0,P1,P2=(300,365),(420,300),(545,285)
    for j in range(3):
        ph=((t*0.5)+j/3)%1.0
        x=(1-ph)**2*P0[0]+2*(1-ph)*ph*P1[0]+ph*ph*P2[0]; y=(1-ph)**2*P0[1]+2*(1-ph)*ph*P1[1]+ph*ph*P2[1]
        px,py=Cam.pt(b,x*S,y*S); d.ellipse([px-6,py-6,px+6,py+6],fill=WHITE)
    SPK.draw(d,T,0.5)
    img=add_fx(img,fx); img=generic_open(img,t)
    cv=img.convert('RGBA')
    draw_tag(cv,T,'VI | CLOCKS & NAVIGATION','Albert Einstein · 1879–1955',T-t+0.5)
    draw_captions(cv,T,CAPS)
    return cv

def s_close(t,T):
    c=cam('suit'); u=ease(min(t,10)/10)
    b=c.box(lerp(1.0,1.07,u),lerp(640,700,u),lerp(360,350,u))
    img=c.render(b)
    hl=np.asarray(c.holo(b),np.float32)
    # reveal from bottom
    rv=ease((t-0.2)/3.0); yline=int(HH*(1-rv*1.05))
    m=np.zeros((HH,1,1),np.float32); 
    if yline<HH: m[max(0,yline):]=1
    k=1.25 if t<3.5 else 0.9+0.2*math.sin(t*3)
    img=art_holo(img,Image.fromarray(np.clip(hl*m,0,255).astype(np.uint8)),k*0.45); fx=Image.new('RGB',(HW,HH)); d=ImageDraw.Draw(fx)
    if 0.2<t<3.4:
        sx0,_=Cam.pt(b,620*1.25-260,0); sx1,_=Cam.pt(b,620*1.25+300,0)
        d.line([(sx0,yline),(sx1,yline)],fill=WHITE,width=3)
    SPK.draw(d,T,0.9)
    img=add_fx(img,fx)
    img=generic_open(img,t)
    cv=img.convert('RGBA')
    # left scrim for text
    if t>3.4:
        a=clamp((t-3.4)/0.6)
        g=np.zeros((H,W,4),np.uint8); g[...,:3]=(6,12,30)
        ramp=np.clip(1-np.arange(W)/1150,0,1)**1.5*0.32*a
        g[...,3]=(ramp*255).astype(np.uint8)[None,:]
        cv.alpha_composite(Image.fromarray(g))
    lines=[('Enter the workshop.',78,WHITE,3.8),('Build the Suit.',96,AMBER,5.4),('The physics is just the fabric.',70,CYAN,7.0)]
    ys=[470,640,820]
    for (s,sz,col,st),y in zip(lines,ys):
        if t>st:
            lay=tl(s,sz,col if col!=CYAN else (170,235,255),'exo' if col==CYAN else ('mich' if s.startswith('Build') else 'orb'))
            holo_text(cv,lay,110+lay.size[0]/2,y,t-st,0.55,int(st*10))
    draw_captions(cv,T,CAPS)
    if t>11.0:
        cv=Image.blend(cv.convert('RGB'),Image.new('RGB',(W,H),(0,0,0)),ease((t-11.0)/1.0)).convert('RGBA')
    return cv

# lab returns: (zoom0,cx0,cy0)->(zoom1,cx1,cy1) in src coords (1280x720)
LABRET={'labA':((1.0,640,360),(1.07,600,350)),'labB':((1.32,470,330),(1.38,500,320)),
        'labC':((1.28,560,320),(1.16,560,340)),'labD':((1.22,520,340),(1.36,470,320))}
def s_labret(t,T,name,dur):
    c=cam('lab'); (z0,x0,y0),(z1,x1,y1)=LABRET[name]; u=ease(t/dur)
    b=c.box(lerp(z0,z1,u),lerp(x0,x1,u),lerp(y0,y1,u))
    img=c.render(b); fx,d=fxcanvas()
    img=art_holo(img,c.holo(b),(0.95+0.2*math.sin(t*3.1))*0.45)
    SPK.draw(d,T,0.7)
    img=add_fx(img,fx)
    cv=img.convert('RGBA'); draw_captions(cv,T,CAPS); return cv

FUN={'lab':s_lab,'ch1':s_ch1,'hub':s_hub,'gal':s_gal,'new':s_new,'ein':s_ein,'mont':s_mont,'close':s_close}
def raw(T):
    if T<2/FPS-1e-6: return s_lab(10.3,10.3).convert('RGB')  # first frames = title card (thumbnail)
    for name,s,e in SEGS:
        if s<=T<e or (name=='close' and T>=s):
            if name.startswith('labA') or name in LABRET: return s_labret(T-s,T,name,e-s).convert('RGB')
            return FUN[name](T-s,T).convert('RGB')
CUTS=[s for _,s,_ in SEGS[1:]]+[11+k*PD for k in range(1,5)]+[2/FPS]
TR=0.42
@functools.lru_cache(maxsize=64)
def raw_cached(fi): return raw(fi/FPS)
def frame(T):
    for c in CUTS:
        if 0<=T-c<TR:
            u=ease((T-c)/TR); new=np.asarray(raw(T)).copy(); old=np.asarray(raw_cached(int(round(c*FPS))-1))
            y=int(u*H)
            out=old.copy(); out[:y]=new[:y]
            # feed-switch jitter just above the line
            j0=max(0,y-40)
            if y>0: out[j0:y]=np.roll(new[j0:y],8,axis=1)
            o=out.astype(np.float32)
            yy=np.arange(H)[:,None]
            band=np.exp(-((yy-y)/14.0)**2)*0.8+np.exp(-((yy-y)/2.0)**2)
            o=255-(255-o)*(1-np.clip(band[...,None]*np.array([0.45,0.85,1.0])[None,None,:],0,1))
            return Image.fromarray(np.clip(o,0,255).astype(np.uint8))
    return raw(T)
