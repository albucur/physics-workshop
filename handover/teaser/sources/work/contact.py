from PIL import Image,ImageDraw,ImageFont,ImageFilter
A='/workspace/physics-workshop/assets/art/'
F2='/usr/share/fonts/truetype/sand-box/google/Exo 2/Exo2-VariableFont_wght.ttf'
FO='/usr/share/fonts/truetype/sand-box/google/Orbitron/Orbitron-VariableFont_wght.ttf'
FM='/usr/share/fonts/truetype/sand-box/google/Michroma/Michroma-Regular.ttf'
def font(p,s,w=None):
  f=ImageFont.truetype(p,s)
  try:
    if w: f.set_variation_by_axes([w])
  except Exception: pass
  return f
fo=font(FO,17,700);fe=font(F2,16,500);fs=font(F2,14,400);ft=font(FM,34);fh=font(FO,20,800)
groups=[
 ('INTRO · RECYCLED TEASER ART',[(A+'intro/lab.jpg','INTRO · lab.jpg','Title card + Act 1'),(A+'intro/galileo.jpg','INTRO · galileo.jpg','Act 2 · Galileo'),(A+'intro/newton.jpg','INTRO · newton.jpg','Act 2 · Newton'),(A+'intro/einstein.jpg','INTRO · einstein.jpg','Act 2 · Einstein'),(A+'intro/suit.jpg','INTRO · suit.jpg','Act 1 / 6 · suit in bay')]),
 ('CHAPTERS I–IV',[(A+'ch1/p24.jpg','CH I · p24','Archimedes’ claw lifts a ship'),(A+'ch1/p31.jpg','CH I · p31','Sighting tube + constellations'),(A+'ch2/p17.jpg','CH II · p17','Pisa: two balls dropped'),(A+'ch2/p31.jpg','CH II · p31','Galileo’s telescope Moon'),(A+'ch3/p13.jpg','CH III · p13','Newton’s cannon orbit'),(A+'ch3/p34.jpg','CH III · p34','Prism splits sunlight'),(A+'ch4/p11.jpg','CH IV · p11','Cannon boring: heat + steam'),(A+'ch4/p37.jpg','CH IV · p37','Foundry: glowing molten iron')]),
 ('CHAPTERS V–VIII + FINALE',[(A+'ch5/p23.jpg','CH V · p23','Ampère’s wires attract'),(A+'ch5/p39.jpg','CH V · p39','Maxwell sketches waves'),(A+'ch6/p40.jpg','CH VI · p40','Curved-cloth billiards'),(A+'ch6/p37.jpg','CH VI · p37','1919 eclipse expedition'),(A+'ch7/k2.jpg','CH VII · k2','GEO hologram: kayak cameo'),(A+'ch7/p23.jpg','CH VII · p23','Suit radar dome fires'),(A+'ch8/p38.jpg','CH VIII · p38','Sun hologram over table'),(A+'ch8/p43.jpg','CH VIII · p43','Fusion plasma bottle'),(A+'ch8/p53.jpg','FINALE · ch8/p53','Finished suit, spine glowing')]),
 ('NEW LAB SCENES (generated before the stop) + SOURCE CODE CARDS',[('art/lab-extra-1.png','NEW · lab-extra-1.png','Avram tunes the cyan coil'),('art/lab-extra-2.png','NEW · lab-extra-2.png','Suit gauntlet powers up'),('work/scout/code-card.png','CARD · kepler1 (II.1)','r₁ + r₂ = 2a → ELLIPSE tool'),('preview/keyframes/act4-math-popups_10.70.png','CARD · rocket (III.1)','v = u ln(M₀/M₁) → ln tool'),('clips/frames/stairs_12.png','CARD · Bohr’s staircase (VII.5)','LAW DECRYPTED in Act 3'),(None,'CARD · entropy (IV.4)','LITE → DEEP CODE: S = k_B ln W')]),
]
cols=6;tw,th=300,200;lh=46;pad=12;W=cols*(tw+pad)+pad
rows=sum((len(g)+cols-1)//cols for _,g in groups)
H=90+len(groups)*36+rows*(th+lh+pad)+20
S=Image.new('RGB',(W,H),(6,11,24));d=ImageDraw.Draw(S)
d.text((pad,18),'BUILD THE SUIT · TEASER v2 · ART + CARD PICKS',font=ft,fill='white');d.line([pad,70,pad+880,70],fill=(34,211,238),width=3)
y=86
for title,items in groups:
  d.text((pad,y+6),title.replace(' · ',' | ').replace('–','-'),font=fh,fill=(34,211,238));y+=36
  for k,(p,lab,cap) in enumerate(items):
    if k and k%cols==0:y+=th+lh+pad
    x=pad+(k%cols)*(tw+pad)
    if p:
      im=Image.open(p).convert('RGB');bg=im.resize((tw,th)).filter(ImageFilter.GaussianBlur(10)).point(lambda v:v*0.45);t=im.copy();t.thumbnail((tw,th));bg.paste(t,((tw-t.width)//2,(th-t.height)//2));S.paste(bg,(x,y))
    else:
      d.rectangle([x,y,x+tw,y+th],fill=(12,22,44),outline=(34,211,238));d.text((x+20,y+70),'S = k_B ln W',font=font(F2,30,600),fill='white');d.text((x+20,y+120),'LITE to DEEP CODE flip',font=fe,fill=(245,158,11))
    d.rectangle([x,y,x+tw,y+th],outline=(40,70,110))
    col=(245,158,11) if lab.startswith(('NEW','CARD')) else (34,211,238)
    d.text((x+2,y+th+4),lab.replace(' · ',' | '),font=fo,fill=col);d.text((x+2,y+th+25),cap.replace('→','›').replace('⇄','to'),font=fs,fill=(220,228,240))
  y+=th+lh+pad
S=S.crop((0,0,W,y+10));S.save('preview/art-and-cards-selection.png');print(S.size)