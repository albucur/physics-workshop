from common import *
TILES=[('I','SENSOR SUITE','Pythagoras · Archimedes · Ptolemy'),('II','TARGETING & TRAJECTORY','Galileo · Kepler'),
('III','THRUST & FLIGHT','Newton · Huygens'),('IV','HEAT MANAGEMENT','Rumford · Joule · Kelvin · Boltzmann'),
('V','REPULSORS','Faraday · Maxwell'),('VI','CLOCKS & NAVIGATION','Einstein'),('VII','QUANTUM CHIPS','Planck · Bohr · Heisenberg'),
('VIII','CHEST REACTOR','Rutherford · Fermi')]
GX0,GY0,GW,GH=70,250,2360,1010
TW,TH=548,455
def tile_xy(i):
    c,r=i%4,i//4
    gapx=(GW-60-4*TW)/3
    return (GX0+30+c*(TW+gapx), GY0+35+r*(TH+40))

def icon(d,i,cx,cy,col,w=9):
    s=1.0
    if i==0:
        d.ellipse([cx-60-16,cy-16,cx-60+16,cy+16],fill=col)
        for k,r in enumerate([45,80,115]):
            d.arc([cx-60-r,cy-r,cx-60+r,cy+r],-50,50,fill=col,width=w)
    elif i==1:
        d.ellipse([cx-62,cy-62,cx+62,cy+62],outline=col,width=w); d.ellipse([cx-18,cy-18,cx+18,cy+18],fill=col)
        for a,b in [((cx-95,cy),(cx-62,cy)),((cx+62,cy),(cx+95,cy)),((cx,cy-95),(cx,cy-62)),((cx,cy+62),(cx,cy+95))]: d.line([a,b],fill=col,width=w)
    elif i==2:
        d.polygon([(cx,cy-95),(cx+28,cy-40),(cx+28,cy+40),(cx-28,cy+40),(cx-28,cy-40)],outline=col,width=w)
        d.ellipse([cx-13,cy-40,cx+13,cy-14],outline=col,width=6)
        d.line([(cx-28,cy+20),(cx-55,cy+60),(cx-28,cy+45)],fill=col,width=w); d.line([(cx+28,cy+20),(cx+55,cy+60),(cx+28,cy+45)],fill=col,width=w)
        d.line([(cx,cy+48),(cx,cy+90)],fill=col,width=w)
    elif i==3:
        d.rounded_rectangle([cx-20,cy-95,cx+20,cy+40],20,outline=col,width=w); d.ellipse([cx-42,cy+20,cx+42,cy+100],outline=col,width=w)
        d.ellipse([cx-24,cy+38,cx+24,cy+84],fill=col); d.line([(cx,cy-40),(cx,cy+50)],fill=col,width=w)
    elif i==4:
        for k in range(24):
            if k%2==0: d.arc([cx-90,cy-90,cx+90,cy+90],k*15,k*15+11,fill=col,width=w)
        d.ellipse([cx-55,cy-55,cx+55,cy+55],outline=col,width=w); d.ellipse([cx-28,cy-28,cx+28,cy+28],fill=col)
    elif i==5:
        d.ellipse([cx-85,cy-85,cx+85,cy+85],outline=col,width=w); d.line([(cx,cy),(cx,cy-55)],fill=col,width=w); d.line([(cx,cy),(cx+40,cy+30)],fill=col,width=w)
    elif i==6:
        d.rounded_rectangle([cx-60,cy-60,cx+60,cy+60],10,outline=col,width=w); d.rectangle([cx-28,cy-28,cx+28,cy+28],fill=col)
        for k in (-36,-12,12,36):
            d.line([(cx+k,cy-60),(cx+k,cy-90)],fill=col,width=7); d.line([(cx+k,cy+60),(cx+k,cy+90)],fill=col,width=7)
            d.line([(cx-60,cy+k),(cx-90,cy+k)],fill=col,width=7); d.line([(cx+60,cy+k),(cx+90,cy+k)],fill=col,width=7)
    elif i==7:
        for ang in (0,60,120):
            pts=[]
            for k in range(73):
                a=k/72*2*math.pi; x,y=95*math.cos(a),36*math.sin(a); r=math.radians(ang)
                pts.append((cx+x*math.cos(r)-y*math.sin(r),cy+x*math.sin(r)+y*math.cos(r)))
            d.line(pts,fill=col,width=7)
        d.ellipse([cx-18,cy-18,cx+18,cy+18],fill=col)

def tile_img(i,state):
    """state: locked, online, incoming. returns RGBA (TW+80,TH+80) incl glow margin"""
    num,name,who=TILES[i]
    M=40; im=Image.new('RGBA',(TW+2*M,TH+2*M),(0,0,0,0)); d=ImageDraw.Draw(im)
    if state=='locked':
        col=(70,88,128); txt=(92,108,145); fill=(14,22,46,255)
    elif state=='online':
        col=MINT; txt=WHITE; fill=(16,44,110,255)
    else:
        col=CYAN; txt=WHITE; fill=(14,40,80,255)
    if state!='locked':
        g=Image.new('RGBA',im.size,(0,0,0,0)); gd=ImageDraw.Draw(g)
        gd.rounded_rectangle([M,M,M+TW,M+TH],22,outline=col+(255,),width=14); g=g.filter(ImageFilter.GaussianBlur(16)); im.alpha_composite(g)
    d.rounded_rectangle([M,M,M+TW,M+TH],22,fill=fill)
    if state!='locked':
        for x in range(M,M+TW,34): d.line([(x,M),(x,M+TH)],fill=col+(28,),width=2)
        for y in range(M,M+TH,34): d.line([(M,y),(M+TW,y)],fill=col+(28,),width=2)
        d.rounded_rectangle([M,M,M+TW,M+TH],22,outline=col,width=5)
    else:
        # dashed border
        per=2*(TW+TH); 
        for x in range(M+20,M+TW-20,30): d.line([(x,M),(x+16,M)],fill=col,width=4); d.line([(x,M+TH),(x+16,M+TH)],fill=col,width=4)
        for y in range(M+20,M+TH-20,30): d.line([(M,y),(M,y+16)],fill=col,width=4); d.line([(M+TW,y),(M+TW,y+16)],fill=col,width=4)
    cx=M+TW/2
    fn=orb(64,'Black'); b=d.textbbox((0,0),num,font=fn); d.text((cx-(b[2]-b[0])/2-b[0],M+30-b[1]),num,font=fn,fill=txt if state=='locked' else WHITE)
    icon(d,i,cx,M+205,(col if state!='locked' else (66,82,120)))
    fname=orb(34 if len(name)<20 else 29,'Bold'); b=d.textbbox((0,0),name,font=fname)
    d.text((cx-(b[2]-b[0])/2-b[0],M+325-b[1]),name,font=fname,fill=txt)
    fw=exo(27,'Medium'); b=d.textbbox((0,0),who,font=fw); d.text((cx-(b[2]-b[0])/2-b[0],M+370-b[1]),who,font=fw,fill=(150,170,205) if state!='locked' else (80,96,130))
    if state!='locked':
        lab='ONLINE' if state=='online' else 'INCOMING'
        fp=orb(26,'Bold'); b=d.textbbox((0,0),lab,font=fp); pw=b[2]-b[0]+44
        pc=MINT if state=='online' else AMBER
        d.rounded_rectangle([cx-pw/2,M+405,cx+pw/2,M+447],10,fill=pc)
        d.text((cx-(b[2]-b[0])/2-b[0],M+426-(b[3]-b[1])/2-b[1]),lab,font=fp,fill=(8,20,30))
    return im

def hub_bg():
    a=np.zeros((H,W,3),np.float32)
    yy,xx=np.mgrid[0:H,0:W]
    a[:]=np.array([9,16,36],np.float32)
    glow=np.exp(-(((xx-1250)/700)**2+((yy-60)/260)**2))
    a+=glow[...,None]*np.array([90,60,20])
    im=Image.fromarray(np.clip(a,0,255).astype(np.uint8)).convert('RGBA'); d=ImageDraw.Draw(im)
    f=orb(118,'Black'); d.text((70,40),'THE ',font=f,fill=WHITE)
    w=d.textlength('THE ',font=f); d.text((70+w,40),'WORKSHOP',font=f,fill=AMBER)
    d.text((72,185),'Eight systems. Eight giants of physics. Build the suit from the ground up.',font=exo(40,'Regular'),fill=(150,170,210))
    d.rounded_rectangle([GX0,GY0,GX0+GW,GY0+GH],30,fill=(7,13,30),outline=(44,60,100),width=4)
    d.rounded_rectangle([1130,GY0-6,1370,GY0+22],14,fill=AMBER)
    # status
    d.rounded_rectangle([GX0,1290,GX0+GW,1460],30,fill=(28,22,10),outline=(120,90,30),width=4)
    # mini suit
    c=(70,200,230); x=170
    d.ellipse([x-26,1312,x+26,1364],outline=c,width=5); d.rounded_rectangle([x-36,1370,x+36,1440],8,outline=c,width=5)
    d.rounded_rectangle([x-66,1372,x-44,1430],6,outline=c,width=5); d.rounded_rectangle([x+44,1372,x+66,1430],6,outline=c,width=5)
    d.text((300,1318),'SUIT STATUS',font=orb(38,'Bold'),fill=AMBER)
    return im
SEG_X0,SEG_Y,SEG_W,SEG_GAP=300,1380,200,14
def draw_status(im,n,frac_last=1.0,label=True):
    d=ImageDraw.Draw(im)
    for k in range(8):
        x=SEG_X0+k*(SEG_W+SEG_GAP)
        on = k<n-1 or (k==n-1)
        d.rounded_rectangle([x,SEG_Y,x+SEG_W,SEG_Y+30],8,fill=(20,30,52))
        if k<n:
            fr=1.0 if k<n-1 else frac_last
            if fr>0: d.rounded_rectangle([x,SEG_Y,x+SEG_W*fr,SEG_Y+30],8,fill=(70,220,250))
    # count text
    d.rectangle([SEG_X0+8*(SEG_W+SEG_GAP)+10,1318,GX0+GW-20,1450],fill=(28,22,10))
    txt=f'{n} OF 8 SYSTEMS'
    d.text((SEG_X0+8*(SEG_W+SEG_GAP)+30,1370),txt,font=orb(30,'Bold'),fill=(220,200,150))
