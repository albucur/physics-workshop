import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np
exec(open(os.path.join(HERE,'caprep.py')).read())
def replace_caption(fr,sp,old,new,mw,band,op,newchip=None):
    if op<=0.01: return fr
    im,lines,cw=caption(sp,old,mw)
    x,y=pos(im,band)
    pad=6
    X0,Y0=x-pad,y-pad
    r=np.asarray(im).astype(float)
    h,w=r.shape[:2]
    reg=fr[Y0:Y0+h+2*pad, X0:X0+w+2*pad].astype(float)
    A=np.zeros(reg.shape[:2]); C=np.zeros(reg.shape[:2]+(3,))
    A[pad:pad+h,pad:pad+w]=r[...,3]/255*op
    C[pad:pad+h,pad:pad+w]=r[...,:3]
    bg=(reg-C*A[...,None])/np.maximum(1-A[...,None],1e-3)
    rend=np.zeros(reg.shape[:2]+(3,)); rend[pad:pad+h,pad:pad+w]=r[...,:3]
    boxcol=np.array([4,10,24.])
    fg=(np.abs(rend-boxcol).sum(2)>30)&(A>0.25*op)
    fg=dilate(fg,3)
    bg=np.clip(bg,0,255)
    bg=fill_h(bg,fg)
    im2,_,_=caption(sp,new,mw,newchip)
    x2,y2=pos(im2,band)
    r2=np.asarray(im2).astype(float)
    h2,w2=r2.shape[:2]
    # composite new onto bg; bg region may not cover new caption if new is larger
    # expand canvas if needed
    NX0=min(X0,x2-pad); NY0=min(Y0,y2-pad)
    NX1=max(X0+w+2*pad, x2+w2+pad); NY1=max(Y0+h+2*pad, y2+h2+pad)
    canvas=fr[NY0:NY1, NX0:NX1].astype(float).copy()
    canvas[Y0-NY0:Y0-NY0+bg.shape[0], X0-NX0:X0-NX0+bg.shape[1]]=bg
    al=r2[...,3:4]/255*op
    yy=y2-NY0; xx=x2-NX0
    sub=canvas[yy:yy+h2, xx:xx+w2]
    canvas[yy:yy+h2, xx:xx+w2]=sub*(1-al)+r2[...,:3]*al
    fr[NY0:NY1, NX0:NX1]=np.clip(canvas+0.5,0,255).astype(np.uint8)
    return fr
