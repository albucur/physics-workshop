import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np, subprocess, json, sys
from PIL import Image
exec(open(os.path.join(HERE,'chiprep2.py')).read())
exec(open(os.path.join(HERE,'capop.py')).read())
exec(open(os.path.join(HERE,'statrep.py')).read())
exec(open(os.path.join(HERE,'titlerep.py')).read())
exec(open(os.path.join(HERE,'pillrep.py')).read())
W,H=2560,1440
M=os.path.join(TEASER,'video','build-the-suit-teaser-final-2560x1440.mp4')
T=json.load(open(os.path.join(TEASER,'sources','work','timeline.json')))
D=json.load(open(os.path.join(TEASER,'sources','vo','dur.json')))
C=T['CUES']
def op_of(n,t0,t1,fade=0.12):
    t=n/30
    if not (t0<=t<t1): return 0.0
    return max(0.0,min(1.0,(t-t0)/fade,(t1-t)/fade))
# amber chips: label only
CHIPS=[
 ('A1',"Minimalist design choice. Let\u2019s wire it up.",2050,False),
 ('A2',"Plus a ghost in a kayak\u2014escaping Communism to write physics textbooks. How\u2019s that for freeing minds?",2050,False),
 ('A3',"Um\u2014are there any cool toys to play with in this workshop?",2050,False),
 ('A4',"Wait\u2014what if some of the math is too hard?",1560,True),
]
CAPS=[
 ('A5',"Pack your toolbelt across all 8 chapters, lock in your prediction, and let the sim decide.","Pack your toolbelt across all 10 chapters, lock in your prediction, and let the sim decide.",1560,True,'A'),
 ('A6',"All 8 systems green. Still look like a mannequin?","All 10 systems green. Still look like a mannequin?",2050,False,'A'),
]
V8S=C['V8']
OLD_B1="Not anymore. 8 systems. 364 stories of discovery. 83 experiments."
OLD_B2="135 laws decrypted. 26 giants of physics. Stand on their shoulders to build the suit."
NEW_B1="Not anymore. 10 systems. 439 stories of discovery. 103 experiments."
NEW_B2="169 laws decrypted. 47 giants of physics. Stand on their shoulders to build the suit."
OLD_SPLIT=V8S+7.46-0.05
NEW_SPLIT=V8S+7.627396-0.05
V8_T0=V8S-0.12
OLD_V8_END=V8S+D['V8']+0.35
NEW_V8_END=V8S+14.920792+0.35
OLD_STATS=[('8','SYSTEMS',40),('364','STORIES OF DISCOVERY',36),('83','EXPERIMENTS',40),('135','LAWS DECRYPTED',40),('26','GIANTS OF PHYSICS',40)]
NEW_STATS=[('10','SYSTEMS',40),('439','STORIES OF DISCOVERY',36),('103','EXPERIMENTS',40),('169','LAWS DECRYPTED',40),('47','GIANTS OF PHYSICS',40)]
OS=[V8S+p-0.04 for p in (1.385,2.677,5.664,7.46,9.998)]
OE=OS[1:]+[V8S+12.169+0.25]
NS=[V8S+p-0.04 for p in (1.363021,2.760625,5.638167,7.627396,10.295979)]
NE=NS[1:]+[V8S+12.673229+0.25]
def which(t,S,E):
    for j in range(5):
        if S[j]<=t<E[j]: return j
    return None
def stat_bg_replace(fr, old_img, new_img, thr=0.75):
    reg=fr[SY0:SY1,SX0:SX1].astype(float)
    if old_img is not None:
        al=old_img[...,3:4]/255
        bg=(reg-old_img[...,:3]*al)/np.maximum(1-al,1e-3)
        bg=np.clip(bg,0,255)
        bad=dilate(al[...,0]>thr,2)
        bg=fill_vh(bg,bad)
    else:
        bg=reg
    if new_img is not None:
        a2=new_img[...,3:4]/255
        bg=bg*(1-a2)+new_img[...,:3]*a2
    fr[SY0:SY1,SX0:SX1]=np.clip(bg+0.5,0,255).astype(np.uint8)
    return fr
def pill_op(fr):
    a=fr.astype(float)
    bar=a[170:190,61:67].mean((0,1)); bg=a[170:190,50:57].mean((0,1))
    return float((bar[0]-bg[0])/(240-bg[0]))
def process(fr,n):
    t=n/30
    # title
    if n<=150:
        replace_title(fr,title_op(n))
    # pill
    if 351<=n<=969:
        op=pill_op(fr)
        if op>0.03:
            replace_pill(fr,min(1.0,op))
    # chips
    for k,txt,mw,band in CHIPS:
        t0=C[k]-0.12; t1=C[k]+D[k]+0.35
        op=op_of(n,t0,t1)
        if op>0: relabel2(fr,'A',txt,mw,band,op)
    # A5 A6 captions
    for k,old,new,mw,band,sp in CAPS:
        t0=C[k]-0.12; t1=C[k]+D[k]+0.35
        op=op_of(n,t0,t1)
        if op>0: replace_caption(fr,sp,old,new,mw,band,op,'BUILDER')
    # V8 captions
    if V8_T0<=t<max(OLD_V8_END,NEW_V8_END):
        old=None; new=None
        if V8_T0<=t<OLD_V8_END:
            old=OLD_B1 if t<OLD_SPLIT else OLD_B2
            # opacity of old
            if t<OLD_SPLIT:
                o0,o1=V8_T0,OLD_SPLIT
            else:
                o0,o1=OLD_SPLIT,OLD_V8_END
            oop=max(0.0,min(1.0,(t-o0)/0.12,(o1-t)/0.12))
        if V8_T0<=t<NEW_V8_END:
            new=NEW_B1 if t<NEW_SPLIT else NEW_B2
            if t<NEW_SPLIT:
                n0,n1=V8_T0,NEW_SPLIT
            else:
                n0,n1=NEW_SPLIT,NEW_V8_END
            nop=max(0.0,min(1.0,(t-n0)/0.12,(n1-t)/0.12))
        if old is not None and new is not None and old== (OLD_B1 if new==NEW_B1 else OLD_B2) and abs(oop-nop)<1e-6:
            replace_caption(fr,'V',old,new,2050,False,oop,None)
        else:
            if old is not None and oop>0:
                remove_caption_op(fr,'V',old,2050,False,oop)
            if new is not None and nop>0:
                im,_,_=caption('V',new,2050)
                x,y=pos(im,False)
                composite(fr,im,x,y,nop)
    # stats
    oi=which(t,OS,OE); ni=which(t,NS,NE)
    if oi is not None or ni is not None:
        old_img=stat_layer(OLD_STATS,oi,t-OS[oi],n,OE[oi]-OS[oi]) if oi is not None else None
        new_img=stat_layer(NEW_STATS,ni,t-NS[ni],n,NE[ni]-NS[ni]) if ni is not None else None
        if old_img is None and new_img is None:
            return fr
        stat_bg_replace(fr, old_img, new_img)
    return fr

def remove_caption_op(fr,sp,txt,mw,band,op):
    im,lines,cw=caption(sp,txt,mw)
    x,y=pos(im,band)
    pad=6
    X0,Y0=x-pad,y-pad
    r=np.asarray(im).astype(float)
    h,w=r.shape[:2]
    reg=fr[Y0:Y0+h+2*pad, X0:X0+w+2*pad].astype(float)
    A=np.zeros(reg.shape[:2]); Cc=np.zeros(reg.shape[:2]+(3,))
    A[pad:pad+h,pad:pad+w]=r[...,3]/255*op
    Cc[pad:pad+h,pad:pad+w]=r[...,:3]
    bg=(reg-Cc*A[...,None])/np.maximum(1-A[...,None],1e-3)
    rend=np.zeros(reg.shape[:2]+(3,)); rend[pad:pad+h,pad:pad+w]=r[...,:3]
    fg=(np.abs(rend-np.array([4,10,24.])).sum(2)>30)&(A>0.25*op)
    fg=dilate(fg,3)
    bg=np.clip(bg,0,255)
    bg=fill_h(bg,fg)
    fr[Y0:Y0+h+2*pad, X0:X0+w+2*pad]=np.clip(bg+0.5,0,255).astype(np.uint8)
    return fr
