import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np
from PIL import Image, ImageFont, ImageDraw
exec(open(os.path.join(HERE,'captions.py')).read())
W,H=2560,1440
FO='/usr/share/fonts/truetype/sand-box/google/Orbitron/Orbitron-VariableFont_wght.ttf'
def chip_img(cw,label):
    chip=Image.new('RGBA',(cw,44),(0,0,0,0)); d=ImageDraw.Draw(chip)
    d.rounded_rectangle([0,0,cw-1,43],radius=8,fill=(245,158,11,255))
    fc=ImageFont.truetype(FO,26); fc.set_variation_by_axes([800])
    d.text((cw/2,22),label,font=fc,fill=(4,10,24,255),anchor='mm')
    return np.asarray(chip).astype(float)
def chip_box(sp,txt,mw,band):
    im,_,cw=caption(sp,txt,mw)
    x,y=pos(im,band)
    return x+18,y+18,cw
def pos(im,band):
    x=(1440 if band else W//2)-im.width//2
    y=(1361 if band else 1372)-im.height//2 if band else 1372-im.height
    if band: x=max(x,780)
    if band and x+im.width>W-40: x=W-40-im.width
    return x,y
def relabel(fr,sp,txt,mw,band,op,new='BUILDER'):
    cx,cy,cw=chip_box(sp,txt,mw,band)
    old=chip_img(cw,'AVRAM'); newc=chip_img(cw,new)
    reg=fr[cy:cy+44,cx:cx+cw].astype(float)
    A=old[...,3:4]/255*op
    bg=(reg-old[...,:3]*A)/np.maximum(1-A,1e-3)
    bg=np.clip(bg,0,255)
    # where A~1 background unrecoverable; keep chip: new chip covers it fully if new alpha=1
    An=newc[...,3:4]/255*op
    out=bg*(1-An)+newc[...,:3]*An
    full=(A[...,0]>0.999)
    # for fully opaque old pixels, background unknown; new chip opaque there too if same shape
    same=(np.abs(newc[...,3]-old[...,3])<1)
    out[full&same]=newc[...,:3][full&same]*op + reg[full&same]*(1-op) if op<1 else newc[...,:3][full&same]
    fr[cy:cy+44,cx:cx+cw]=np.clip(out+0.5,0,255).astype(np.uint8)
    return fr
