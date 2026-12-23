import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np, subprocess
from PIL import Image
exec(open(os.path.join(HERE,'captions.py')).read())
W,H=2560,1440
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
def pos(im,band):
    x=(1440 if band else W//2)-im.width//2; y=(1361 if band else 1372)-im.height//2 if band else 1372-im.height
    if band: x=max(x,780)
    if band and x+im.width>W-40: x=W-40-im.width
    return x,y
def composite(fr,im,x,y,op=1.0):
    r=np.asarray(im).astype(float)
    h,w=r.shape[:2]
    reg=fr[y:y+h,x:x+w].astype(float)
    al=r[...,3:4]/255*op
    fr[y:y+h,x:x+w]=np.clip(reg*(1-al)+r[...,:3]*al+0.5,0,255).astype(np.uint8)
def remove_caption(fr,sp,txt,mw,band,chip=None):
    im,lines,cw=caption(sp,txt,mw,chip)
    x,y=pos(im,band)
    pad=6
    X0,Y0=x-pad,y-pad
    r=np.asarray(im).astype(float)
    h,w=r.shape[:2]
    # region including pad
    reg=fr[Y0:Y0+h+2*pad, X0:X0+w+2*pad].astype(float)
    A=np.zeros(reg.shape[:2]); C=np.zeros(reg.shape[:2]+(3,))
    A[pad:pad+h,pad:pad+w]=r[...,3]/255
    C[pad:pad+h,pad:pad+w]=r[...,:3]
    bg=(reg-C*A[...,None])/np.maximum(1-A[...,None],1e-3)
    # foreground (text/chip) pixels: where rendered caption differs from pure box blend... detect by rendered image: pixels whose color is not the box fill
    rend=np.zeros(reg.shape[:2]+(3,)); rend[pad:pad+h,pad:pad+w]=r[...,:3]
    boxcol=np.array([4,10,24.])
    fg=(np.abs(rend-boxcol).sum(2)>30)&(A>0.5)
    fg=dilate(fg,3)
    bg=np.clip(bg,0,255)
    bg=fill_h(bg,fg)
    fr[Y0:Y0+h+2*pad, X0:X0+w+2*pad]=np.clip(bg+0.5,0,255).astype(np.uint8)
    return fr
