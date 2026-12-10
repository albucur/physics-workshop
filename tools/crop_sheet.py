#!/usr/bin/env python3
"""Crop a 2x2 GenerateImage sheet into 4 JPEGs and downscale for the iPad.
Usage: python3 tools/crop_sheet.py SHEET.(png|jpg) OUTDIR NAME1 NAME2 NAME3 NAME4 [--w 640]
Order of names: top-left, top-right, bottom-left, bottom-right. Trims a few px of the gutter between quadrants.
Writes OUTDIR/NAME.jpg (q80, width --w, default 640). Target size on screen is small: 480-720 px wide is plenty."""
import sys
from PIL import Image
a=sys.argv[1:]; w=640
if '--w' in a: i=a.index('--w'); w=int(a[i+1]); del a[i:i+2]
src,out,names=a[0],a[1],a[2:6]
im=Image.open(src).convert('RGB'); W,H=im.size; hw,hh=W//2,H//2; g=max(6,W//170)
import os; os.makedirs(out,exist_ok=True)
for k,n in enumerate(names):
    x,y=(k%2)*hw,(k//2)*hh
    c=im.crop((x+g,y+g,x+hw-g,y+hh-g)); c=c.resize((w,int(c.height*w/c.width)),Image.LANCZOS)
    c.save(f'{out}/{n}.jpg',quality=80,optimize=True); print(n,c.size)
