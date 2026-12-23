import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np
from PIL import Image, ImageDraw, ImageFont
FO='/usr/share/fonts/truetype/sand-box/google/Orbitron/Orbitron-VariableFont_wght.ttf'
AM=(245,158,11)
def font(p,s,w=None):
  f=ImageFont.truetype(p,s)
  if w: f.set_variation_by_axes([w])
  return f
def pill(text,col=AM,size=28,dot='ONLINE'):
  text=text.replace('·','•')
  f=font(FO,size,700);d0=ImageDraw.Draw(Image.new('RGBA',(10,10)));tw=d0.textlength(text,font=f)
  extra=0
  if dot:fd=font(FO,int(size*0.8),800);extra=d0.textlength(dot,font=fd)+60
  w=int(tw+64+extra);h=int(size*2.1);im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
  d.rounded_rectangle([0,0,w-1,h-1],radius=12,fill=(4,10,24,200),outline=col+(255,),width=3)
  d.rectangle([0,0,8,h-1],fill=col+(255,))
  d.text((32,h/2),text,font=f,fill=(235,245,255,255),anchor='lm')
  if dot:
    x=32+tw+30;d.ellipse([x,h/2-9,x+18,h/2+9],fill=(93,255,176,255));d.text((x+30,h/2),dot,font=fd,fill=(93,255,176,255),anchor='lm')
  return np.asarray(im).astype(float)
POLD=pill('FEED 02 · 8 SYSTEMS'); PNEW=pill('FEED 02 · 10 SYSTEMS')
PX,PY=60,150
def dilate(m,r):
    out=m.copy(); Hh,Ww=m.shape
    for dy in range(-r,r+1):
        for dx in range(-r,r+1):
            sh=np.zeros_like(m)
            ys=slice(max(0,dy),Hh+min(0,dy)); yd=slice(max(0,-dy),Hh+min(0,-dy))
            xs=slice(max(0,dx),Ww+min(0,dx)); xd=slice(max(0,-dx),Ww+min(0,-dx))
            sh[ys,xs]=m[yd,xd]; out|=sh
    return out
def fill_h(img,mask):
    out=img.copy(); Hh,Ww=mask.shape
    for y in range(Hh):
        row=mask[y]
        if not row.any(): continue
        idx=np.nonzero(~row)[0]
        if len(idx)==0: continue
        for x in np.nonzero(row)[0]:
            l=idx[idx<x]; rr=idx[idx>x]
            if len(l) and len(rr):
                a,b=l[-1],rr[0]; t=(x-a)/(b-a); out[y,x]=img[y,a]*(1-t)+img[y,b]*t
            elif len(l): out[y,x]=img[y,l[-1]]
            else: out[y,x]=img[y,rr[0]]
    return out
def replace_pill(fr,op):
    if op<=0.01: return fr
    pad=6
    X0,Y0=PX-pad,PY-pad
    hh=max(POLD.shape[0],PNEW.shape[0])+2*pad
    ww=max(POLD.shape[1],PNEW.shape[1])+2*pad
    reg=fr[Y0:Y0+hh,X0:X0+ww].astype(float)
    A=np.zeros(reg.shape[:2]); C=np.zeros(reg.shape[:2]+(3,))
    h,w=POLD.shape[:2]
    A[pad:pad+h,pad:pad+w]=POLD[...,3]/255*op
    C[pad:pad+h,pad:pad+w]=POLD[...,:3]
    bg=(reg-C*A[...,None])/np.maximum(1-A[...,None],1e-3)
    bg=np.clip(bg,0,255)
    # foreground details: outline, text, dot: where pill alpha high and color not fill
    rend=np.zeros(reg.shape[:2]+(3,)); rend[pad:pad+h,pad:pad+w]=POLD[...,:3]
    fg=(np.abs(rend-np.array([4,10,24.])).sum(2)>40)&(A>0.3)
    fg=dilate(fg,3)
    bg=fill_h(bg,fg)
    # also opaque outline can't recover bg; filled
    hn,wn=PNEW.shape[:2]
    An=np.zeros(reg.shape[:2]); Cn=np.zeros(reg.shape[:2]+(3,))
    An[pad:pad+hn,pad:pad+wn]=PNEW[...,3]/255*op
    Cn[pad:pad+hn,pad:pad+wn]=PNEW[...,:3]
    out=bg*(1-An[...,None])+Cn*An[...,None]
    fr[Y0:Y0+hh,X0:X0+ww]=np.clip(out+0.5,0,255).astype(np.uint8)
    return fr
