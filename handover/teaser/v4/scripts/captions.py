import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np
from PIL import Image, ImageFont, ImageDraw
FE='/usr/share/fonts/truetype/sand-box/google/Exo 2/Exo2-VariableFont_wght.ttf'
FO='/usr/share/fonts/truetype/sand-box/google/Orbitron/Orbitron-VariableFont_wght.ttf'
def caption(sp,text,maxw,chip=None):
  f=ImageFont.truetype(FE,46); f.set_variation_by_axes([600])
  fc=ImageFont.truetype(FO,26); fc.set_variation_by_axes([800])
  chip=chip or ('VERA' if sp=='V' else 'AVRAM');col=(34,211,238) if sp=='V' else (245,158,11)
  d0=ImageDraw.Draw(Image.new('RGBA',(10,10)));cw=int(d0.textlength(chip,font=fc)+36)
  words=text.split();lines=[];cur=''
  for w_ in words:
    t=(cur+' '+w_).strip()
    if d0.textlength(t,font=f)<=maxw-cw-80:cur=t
    else:lines.append(cur);cur=w_
  lines.append(cur);lh=58;tw=max(d0.textlength(l,font=f) for l in lines)
  w=int(cw+tw+80);h=int(lh*len(lines)+36);im=Image.new('RGBA',(w,h));d=ImageDraw.Draw(im)
  d.rounded_rectangle([0,0,w-1,h-1],radius=18,fill=(4,10,24,196))
  d.rounded_rectangle([18,18,18+cw,18+44],radius=8,fill=col+(255,));d.text((18+cw/2,40),chip,font=fc,fill=(4,10,24,255),anchor='mm')
  for i,l in enumerate(lines):d.text((cw+46,18+i*lh+lh/2),l,font=f,fill=(255,255,255,255),anchor='lm')
  return im,lines,cw
