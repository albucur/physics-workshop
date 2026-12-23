import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np
from PIL import Image, ImageDraw, ImageFont
def dilate(m,r):
    out=m.copy()
    for dy in range(-r,r+1):
        for dx in range(-r,r+1):
            out|=np.roll(np.roll(m,dy,0),dx,1)
    return out
def fillv(img,mask):
    out=img.copy(); Hh,Ww=mask.shape
    for x in range(Ww):
        col=mask[:,x]
        if not col.any(): continue
        idx=np.nonzero(~col)[0]
        if len(idx)==0: continue
        for y in np.nonzero(col)[0]:
            up=idx[idx<y]; dn=idx[idx>y]
            if len(up) and len(dn):
                a,b=up[-1],dn[0]; t=(y-a)/(b-a); out[y,x]=img[a,x]*(1-t)+img[b,x]*t
            elif len(up): out[y,x]=img[up[-1],x]
            else: out[y,x]=img[dn[0],x]
    return out
FE='/usr/share/fonts/truetype/sand-box/google/Exo 2/Exo2-VariableFont_wght.ttf'
TF=ImageFont.truetype(FE,58); TF.set_variation_by_axes([500])
Y0,Y1,X0,X1=950,1030,480,2080
OLD_T='8 systems. 26 giants of physics. Stand on their shoulders.'
NEW_T='10 systems. 47 giants of physics. Stand on their shoulders.'
def tmask(txt):
    im=Image.new('L',(X1-X0,Y1-Y0),0); d=ImageDraw.Draw(im)
    d.text(((X1-X0)/2,0),txt,font=TF,fill=255,anchor='ma')
    return np.asarray(im).astype(float)/255
TM_OLD=tmask(OLD_T); TM_NEW=tmask(NEW_T)
COL=np.array([235,242,255.])
def title_op(n):
    t=n/30
    return 1.0 if t<4.3 else max(0.0,1-(t-4.3)/0.7)
def replace_title(fr,op):
    if op<=0.01: return fr
    reg=fr[Y0:Y1,X0:X1].astype(float)
    A=TM_OLD*op
    bg=(reg-COL*A[...,None])/np.maximum(1-A[...,None],1e-3)
    bg=np.clip(bg,0,255)
    bad=dilate((TM_OLD>0.02)|(TM_NEW>0.02),3)
    bg=fillv(bg,bad)
    An=TM_NEW*op
    out=bg*(1-An[...,None])+COL*An[...,None]
    fr[Y0:Y1,X0:X1]=np.clip(out+0.5,0,255).astype(np.uint8)
    return fr
