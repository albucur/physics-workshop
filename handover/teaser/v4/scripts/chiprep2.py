import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np
from PIL import Image, ImageFont, ImageDraw, ImageFilter
exec(open(os.path.join(HERE,'chiprep.py')).read())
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
def label_mask(cw,label):
    im=Image.new('L',(cw,44),0); d=ImageDraw.Draw(im)
    fc=ImageFont.truetype(FO,26); fc.set_variation_by_axes([800])
    d.text((cw/2,22),label,font=fc,fill=255,anchor='mm')
    return np.asarray(im)>20
def relabel2(fr,sp,txt,mw,band,op,new='BUILDER'):
    cx,cy,cw=chip_box(sp,txt,mw,band)
    reg=fr[cy:cy+44,cx:cx+cw].astype(float)
    old=chip_img(cw,'AVRAM')
    inside=old[...,3]>128
    lm=dilate(label_mask(cw,'AVRAM'),3)&inside
    # also nothing outside
    filled=fill_h(reg,lm)
    # new label layer: dark text with alpha = glyph alpha * op, drawn over filled
    lab=Image.new('L',(cw,44),0); d=ImageDraw.Draw(lab)
    fc=ImageFont.truetype(FO,26); fc.set_variation_by_axes([800])
    d.text((cw/2,22),new,font=fc,fill=255,anchor='mm')
    la=np.asarray(lab).astype(float)/255*op
    dark=np.array([4,10,24.])
    out=filled*(1-la[...,None])+dark*la[...,None]
    fr[cy:cy+44,cx:cx+cw]=np.clip(out+0.5,0,255).astype(np.uint8)
    return fr
