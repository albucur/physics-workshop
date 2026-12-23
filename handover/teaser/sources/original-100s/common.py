import numpy as np, math, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H,FPS=2500,1500,30
HW,HH=W//2,H//2
FD='/usr/share/fonts/truetype/sand-box/google/'
def orb(sz,wt='Bold'):
    f=ImageFont.truetype(FD+'Orbitron/Orbitron-VariableFont_wght.ttf',sz); WT={'Thin':100,'ExtraLight':200,'Light':300,'Regular':400,'Medium':500,'SemiBold':600,'Bold':700,'ExtraBold':800,'Black':900}; f.set_variation_by_axes([WT[wt]]); return f
def exo(sz,wt='SemiBold',it=False):
    f=ImageFont.truetype(FD+('Exo 2/Exo2-Italic-VariableFont_wght.ttf' if it else 'Exo 2/Exo2-VariableFont_wght.ttf'),sz); WT={'Thin':100,'ExtraLight':200,'Light':300,'Regular':400,'Medium':500,'SemiBold':600,'Bold':700,'ExtraBold':800,'Black':900}; f.set_variation_by_axes([WT[wt]]); return f
CYAN=(90,220,255); AMBER=(255,184,77); MINT=(94,240,176); NAVY=(10,18,40); WHITE=(235,246,255)
def clamp(x,a=0,b=1): return max(a,min(b,x))
def ease(x): x=clamp(x); return x*x*(3-2*x)
def lerp(a,b,t): return a+(b-a)*t

def grade(im,gamma=1.0,sat=1.0,gain=1.0,lift=0.0):
    a=np.asarray(im.convert('RGB')).astype(np.float32)/255
    a=np.power(a,gamma)*gain
    a=lift+(1-lift)*a
    l=a.mean(axis=2,keepdims=True); a=l+(a-l)*sat
    return Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8))

def holo_mask(im):
    a=np.asarray(im.convert('RGB')).astype(np.float32)
    r,g,b=a[...,0],a[...,1],a[...,2]
    m=np.clip((b-r-50)/80,0,1)*np.clip((b-120)/80,0,1)
    out=np.stack([m*0.35,m*0.85,m*1.0],-1)*255
    return Image.fromarray(out.astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))

class Cam:
    """Ken Burns over a source image (src coords). zoom 1 = full 5:3 crop."""
    def __init__(self,im,up=2):
        self.sw,self.sh=im.size; self.up=up
        self.big=im.resize((self.sw*up,self.sh*up),Image.LANCZOS)
        self.hm=holo_mask(im)
    def box(self,zoom,cx,cy):
        bh=self.sh/zoom; bw=bh*W/H
        if bw>self.sw: bw=self.sw; bh=bw*H/W
        x0=clamp(cx-bw/2,0,self.sw-bw); y0=clamp(cy-bh/2,0,self.sh-bh)
        return (x0,y0,bw,bh)
    def render(self,b):
        x0,y0,bw,bh=b; u=self.up
        return self.big.resize((W,H),Image.BILINEAR,box=(x0*u,y0*u,(x0+bw)*u,(y0+bh)*u))
    def holo(self,b):
        x0,y0,bw,bh=b
        return self.hm.resize((HW,HH),Image.BILINEAR,box=(x0,y0,x0+bw,y0+bh))
    @staticmethod
    def pt(b,x,y,s=0.5):  # src -> fx(half-res) coords
        x0,y0,bw,bh=b; return ((x-x0)/bw*W*s,(y-y0)/bh*H*s)

def add_fx(base,fx,glow=1.4,core=1.0,rad=7):
    """base: full PIL RGB; fx: half-res PIL RGB (black bg, lines). additive with glow."""
    g=fx.filter(ImageFilter.GaussianBlur(rad))
    g2=fx.filter(ImageFilter.GaussianBlur(rad*3))
    a=(np.asarray(fx,np.float32)*core+np.asarray(g,np.float32)*glow+np.asarray(g2,np.float32)*glow*0.8)
    lay=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).resize((W,H),Image.BILINEAR)
    b=np.asarray(base,np.float32); l=np.asarray(lay,np.float32)
    out=255-(255-b)*(255-l)/255  # screen blend
    return Image.fromarray(out.astype(np.uint8))

def art_holo(base,hl,k):
    """reduced bloom for the art's own hologram mask (hl: half-res PIL RGB)"""
    if k<=0: return base
    a=Image.fromarray(np.clip(np.asarray(hl,np.float32)*k,0,255).astype(np.uint8))
    return add_fx(base,a,glow=0.45,rad=4)

def mulimg(im,k):
    return Image.fromarray(np.clip(np.asarray(im,np.float32)*k,0,255).astype(np.uint8))

class Sparkles:
    def __init__(self,n=70,seed=1):
        r=random.Random(seed)
        self.p=[(r.random()*HW,r.random()*HH,r.uniform(4,14),r.uniform(0,6.28),r.uniform(1,3),r.random()<0.25,r.uniform(1.2,2.6)) for _ in range(n)]
    def draw(self,d,t,k=1.0):
        for x,y,vy,ph,sz,amb,fr in self.p:
            yy=(y-vy*t)%HH; xx=x+6*math.sin(t*0.7+ph)
            a=k*(0.5+0.5*math.sin(t*fr+ph))**3
            c=AMBER if amb else CYAN
            c=tuple(int(v*a) for v in c)
            d.ellipse([xx-sz,yy-sz,xx+sz,yy+sz],fill=c)

def flicker(t,dur=0.5,seed=0):
    """alpha for hologram flicker-on starting at t=0"""
    if t<0: return 0.0
    if t>dur: return 1.0
    r=random.Random(int(t*FPS)*31+seed)
    return clamp(t/dur)*(0.3+0.7*r.random()) if r.random()<0.75 else 0.05

def scanlines(img,alpha=0.18,step=4):
    a=np.asarray(img).copy()
    if a.shape[2]==4: a[::step,:,3]=(a[::step,:,3]*(1-alpha)).astype(np.uint8)
    return Image.fromarray(a)

def text_layer(txt,font,fill,glow_col=None,pad=40,stroke=0,spacing=0,gk=1.6,gr=3):
    d0=ImageDraw.Draw(Image.new('RGBA',(1,1)))
    bb=d0.textbbox((0,0),txt,font=font,stroke_width=stroke)
    w,h=bb[2]-bb[0]+2*pad,bb[3]-bb[1]+2*pad
    im=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.text((pad-bb[0],pad-bb[1]),txt,font=font,fill=fill,stroke_width=stroke)
    if glow_col:
        gl=Image.new('RGBA',(w,h),glow_col+(0,)); al=im.split()[3].filter(ImageFilter.GaussianBlur(pad/gr))
        gl.putalpha(al.point(lambda v:min(255,int(v*gk))))
        gl.alpha_composite(im); im=gl
    return im

def paste_alpha(base,lay,xy,alpha=1.0):
    if alpha<=0.003: return
    if alpha<1:
        a=lay.split()[3].point(lambda v:int(v*alpha)); lay=lay.copy(); lay.putalpha(a)
    base.alpha_composite(lay,(int(xy[0]),int(xy[1])))

def holo_text(base,lay,cx,cy,t,dur_in=0.6,seed=0,sweep=True):
    """hologram reveal: flicker + vertical scan reveal"""
    if t<0: return
    a=flicker(t,dur_in,seed)
    lay=scanlines(lay,0.25,5)
    w,h=lay.size
    if sweep and t<dur_in:
        k=ease(t/dur_in); hh=max(1,int(h*k)); lay=lay.crop((0,0,w,hh))
    paste_alpha(base,lay,(cx-w/2,cy-h/2),a)

# ---------- captions ----------
_capcache={}
def caption_img(spk,txt):
    key=(spk,txt)
    if key in _capcache: return _capcache[key]
    f=exo(56,'SemiBold'); ft=orb(30,'Bold')
    d0=ImageDraw.Draw(Image.new('RGBA',(1,1)))
    bb=d0.textbbox((0,0),txt,font=f)
    tw=bb[2]-bb[0]; padx=56
    w=max(tw+2*padx,520); h=170
    im=Image.new('RGBA',(w+40,h+40),(0,0,0,0)); d=ImageDraw.Draw(im)
    col=CYAN if spk=='VERA' else AMBER
    # glow
    g=Image.new('RGBA',im.size,(0,0,0,0)); gd=ImageDraw.Draw(g)
    gd.rounded_rectangle([20,20,20+w,20+h],28,outline=col+(160,),width=6)
    g=g.filter(ImageFilter.GaussianBlur(10)); im.alpha_composite(g)
    d.rounded_rectangle([20,20,20+w,20+h],28,fill=(8,16,38,205),outline=col+(220,),width=3)
    d.text((20+padx,20+20),spk,font=ft,fill=col)
    d.line([20+padx,20+62,20+padx+60,20+62],fill=col+(200,),width=3)
    d.text((20+padx-bb[0],20+82-bb[1]),txt,font=f,fill=WHITE)
    _capcache[key]=im; return im

def draw_captions(canvas,t,caps,cx=W/2):
    for (spk,txt,s,e) in caps:
        if s-0.15<=t<=e+0.2:
            a=clamp((t-s+0.15)/0.15)*clamp((e+0.2-t)/0.2)
            im=caption_img(spk,txt)
            paste_alpha(canvas,im,(min(W-im.size[0]-30,cx-im.size[0]/2),H-im.size[1]-50),a)

# ---------- chapter tag ----------
_tagcache={}
def tag_img(title,sub):
    k=(title,sub)
    if k in _tagcache: return _tagcache[k]
    f=orb(46,'Bold'); fs=exo(38,'Medium',it=True)
    d0=ImageDraw.Draw(Image.new('RGBA',(1,1)))
    b1=d0.textbbox((0,0),title,font=f); b2=d0.textbbox((0,0),sub,font=fs)
    w=max(b1[2],b2[2])+90; h=170
    im=Image.new('RGBA',(w+40,h+40),(0,0,0,0)); d=ImageDraw.Draw(im)
    g=Image.new('RGBA',im.size,(0,0,0,0)); gd=ImageDraw.Draw(g)
    gd.rectangle([20,20,26,20+h],fill=CYAN+(255,)); g=g.filter(ImageFilter.GaussianBlur(8)); im.alpha_composite(g)
    d.rectangle([20,20,20+w,20+h],fill=(8,16,38,170))
    d.rectangle([20,20,27,20+h],fill=CYAN)
    d.text((62-b1[0],46-b1[1]),title,font=f,fill=CYAN)
    d.text((62-b2[0],118-b2[1]),sub,font=fs,fill=AMBER)
    _tagcache[k]=im; return im
def draw_tag(canvas,t,title,sub,t0=0.6):
    tt=t-t0
    if tt<0: return
    im=tag_img(title,sub); w,h=im.size
    k=ease(tt/0.45); im2=im.crop((0,0,max(1,int(w*k)),h))
    paste_alpha(canvas,scanlines(im2,0.15,4),(50,50),flicker(tt,0.45,7))

def pill_img(txt,col=MINT,sz=52):
    f=orb(sz,'Bold')
    d0=ImageDraw.Draw(Image.new('RGBA',(1,1))); b=d0.textbbox((0,0),txt,font=f)
    w=b[2]-b[0]+110; h=b[3]-b[1]+60
    im=Image.new('RGBA',(w+60,h+60),(0,0,0,0)); d=ImageDraw.Draw(im)
    g=Image.new('RGBA',im.size,(0,0,0,0)); gd=ImageDraw.Draw(g)
    gd.rounded_rectangle([30,30,30+w,30+h],h//2,outline=col+(255,),width=8); g=g.filter(ImageFilter.GaussianBlur(14)); im.alpha_composite(g)
    d.rounded_rectangle([30,30,30+w,30+h],h//2,fill=(6,22,30,215),outline=col,width=4)
    d.text((30+55-b[0],30+30-b[1]),txt,font=f,fill=col)
    return im
