import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np, math
from PIL import Image, ImageFont, ImageDraw, ImageFilter
FO='/usr/share/fonts/truetype/sand-box/google/Orbitron/Orbitron-VariableFont_wght.ttf'
CY=(34,211,238)
W,H=2560,1440
def font(p,s,w=None):
  f=ImageFont.truetype(p,s)
  if w:
    try:f.set_variation_by_axes([w])
    except Exception:pass
  return f
def glowtext(im,xy,text,f,col,glow,blur=18,anchor='mm'):
  g=Image.new('RGBA',im.size);ImageDraw.Draw(g).text(xy,text,font=f,fill=glow+(255,),anchor=anchor);g=g.filter(ImageFilter.GaussianBlur(blur))
  im.alpha_composite(g);im.alpha_composite(g);ImageDraw.Draw(im).text(xy,text,font=f,fill=col,anchor=anchor)
SX0,SY0,SX1,SY1=1560,20,2260,230;SW_,SH_=SX1-SX0,SY1-SY0;SCX=(SX0+SX1)/2
def stat_layer(STATS,i,lt,f,dur):
  num,lab,lsz=STATS[i]
  if lt<0.28:
    a=lt/0.28; a*= 0.45+0.55*(((f*7919)%7)/6.0) if lt<0.2 else 1
  elif lt>dur-0.22: a=max(0,(dur-lt)/0.22)*(0.6+0.4*(((f*31)%5)/4.0))
  else: a=1.0
  a*=0.94+0.06*math.sin(lt*21)*math.sin(lt*6.7)
  if a<=0.01:return None
  sc=1.0+0.10*max(0,1-lt/0.3)**2
  im=Image.new('RGBA',(W,H));d=ImageDraw.Draw(im)
  fn=font(FO,int(86*sc),800);fl=font(FO,int(lsz*sc),700)
  glowtext(im,(SCX,SY0+62),num,fn,(214,250,255,255),CY,20)
  glowtext(im,(SCX,SY0+152),lab,fl,(150,240,255,255),CY,12)
  lw=d.textlength(lab,font=fl)
  bx0=SCX-lw/2-46;bx1=SCX+lw/2+46;yy=SY0+152
  for bx,sg in ((bx0,1),(bx1,-1)):
    d.line([bx,yy-18,bx,yy+18],fill=CY+(220,),width=4);d.line([bx,yy-18,bx+sg*18,yy-18],fill=CY+(220,),width=4);d.line([bx,yy+18,bx+sg*18,yy+18],fill=CY+(220,),width=4)
  arr=np.asarray(im.crop((SX0,SY0,SX1,SY1))).astype(np.float32)
  rows=np.arange(SH_,dtype=np.float32)
  sl=0.78+0.22*(0.5+0.5*np.sin((rows-f*1.4)*2*math.pi/7.0))
  rgb=arr[...,:3];al=arr[...,3]/255*sl[:,None]*a
  sh=3;rc=np.roll(al,sh,axis=1);rm=np.roll(al,-sh,axis=1)
  out_a=np.clip(al+0.35*rc+0.3*rm,0,1)
  col=rgb*al[...,None]+np.array([0,235,255],np.float32)*(0.35*rc)[...,None]+np.array([255,60,210],np.float32)*(0.3*rm)[...,None]
  out_rgb=col/np.maximum(out_a[...,None],1e-3)
  return np.concatenate([np.clip(out_rgb,0,255),np.clip(out_a*255,0,255)[...,None]],axis=-1)
