import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np
exec(open(os.path.join(HERE,'statlayer.py')).read())
def dilate(m,r):
    out=m.copy(); Hh,Ww=m.shape
    for dy in range(-r,r+1):
        for dx in range(-r,r+1):
            sh=np.zeros_like(m)
            ys=slice(max(0,dy),Hh+min(0,dy)); yd=slice(max(0,-dy),Hh+min(0,-dy))
            xs=slice(max(0,dx),Ww+min(0,dx)); xd=slice(max(0,-dx),Ww+min(0,-dx))
            sh[ys,xs]=m[yd,xd]; out|=sh
    return out
def fill_vh(img,mask):
    # horizontal then vertical average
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
    out2=out.copy()
    for x in range(Ww):
        col=mask[:,x]
        if not col.any(): continue
        idx=np.nonzero(~col)[0]
        if len(idx)==0: continue
        for y in np.nonzero(col)[0]:
            l=idx[idx<y]; rr=idx[idx>y]
            if len(l) and len(rr):
                a,b=l[-1],rr[0]; t=(y-a)/(b-a); out2[y,x]=out[a,x]*(1-t)+out[b,x]*t
            elif len(l): out2[y,x]=out[l[-1],x]
            else: out2[y,x]=out[rr[0],x]
    return (out+out2)/2
def replace_stat(fr, old_img, new_img):
    reg=fr[SY0:SY1,SX0:SX1].astype(float)
    al=old_img[...,3:4]/255
    bg=(reg-old_img[...,:3]*al)/np.maximum(1-al,1e-3)
    bg=np.clip(bg,0,255)
    nal=new_img[...,3]/255
    bad=dilate((al[...,0]>0.015)|(nal>0.015),3)
    bg=fill_vh(bg,bad)
    a2=new_img[...,3:4]/255
    out=bg*(1-a2)+new_img[...,:3]*a2
    fr[SY0:SY1,SX0:SX1]=np.clip(out+0.5,0,255).astype(np.uint8)
    return fr
