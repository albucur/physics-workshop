import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes

import numpy as np,subprocess,json,sys
T=json.load(open(os.path.join(TEASER,'sources','work','timeline.json')))
CUES=T['CUES'];END=T['END'];ACT_CHIMES=T['ACT_CHIMES'];FC_TIME=T['FC_TIME'];CLOSE_CHIMES=T['CLOSE_CHIMES']
SR=48000;N=int(round(END*SR));VO=VO+'/' 
NEW={'A5':os.path.join(NEWDIR,'new_A5_leveled.wav'),'A6':os.path.join(NEWDIR,'new_A6_leveled.wav'),'V8':os.path.join(NEWDIR,'new_V8_leveled.wav')}
mode=sys.argv[1]  # 'orig' or 'new'
def load(path,ch):
  b=subprocess.run(['ffmpeg','-loglevel','error','-i',path,'-f','f32le','-ac',str(ch),'-ar',str(SR),'-'],capture_output=True).stdout
  return np.frombuffer(b,np.float32).reshape(-1,ch).copy()
mus=load(os.path.join(TEASER,'v4','work','loop_9.wav'),2)[:N]
F=int(3.0*SR);t=np.linspace(0,1,F)[:,None];mus[-F:]*=(0.5+0.5*np.cos(np.pi*t))
voice=np.zeros((N,2),np.float32);iv=[]
for k,s in CUES.items():
  p = NEW[k] if (mode=='new' and k in NEW) else VO+k+'.wav'
  v=load(p,1)[:,0];i=int(s*SR);n=min(len(v),N-i);voice[i:i+n]+=v[:n,None];iv.append((k,s,s+len(v)/SR))
for x in iv: print(x)
CR=1000;M=int(END*CR)+1;tgt=np.ones(M)
for _,a,b in iv: tgt[max(0,int((a-0.15)*CR)):int((b+0.12)*CR)]=10**(-11/20)
env=np.ones(M);g=1.0;aa=1-np.exp(-1/(0.15*CR/3));ar=1-np.exp(-1/(0.35*CR/3))
for i in range(M):
  g+=(tgt[i]-g)*(aa if tgt[i]<g else ar);env[i]=g
envs=np.interp(np.arange(N)/SR,np.arange(M)/CR,env).astype(np.float32)
musd=mus*0.5*envs[:,None]
fx=np.zeros((N,2),np.float32)
n=int(4.4*SR);tt=np.arange(n)/SR;h=(np.sin(2*np.pi*110*tt)+0.35*np.sin(2*np.pi*220*tt))*0.09
h*=np.clip(tt/0.05,0,1)*np.clip((4.4-tt)/1.4,0,1);fx[:n]+=h[:,None]
def chime(f,t0,amp=0.16):
  n=int(2.2*SR);tt=np.arange(n)/SR;w=(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt)+0.08*np.sin(2*np.pi*3*f*tt))*np.exp(-tt/0.55)*np.clip(tt/0.004,0,1)*amp
  i=int(t0*SR);m=min(n,N-i);fx[i:i+m]+=w[:m,None]
C6,G6,C7=1046.5,1568.0,2093.0
for t0 in ACT_CHIMES: chime(C6,t0);chime(G6,t0+0.12,0.12)
chime(C6,FC_TIME,0.18);chime(G6,FC_TIME,0.14)
for f,t0 in zip([C6,G6,C7],CLOSE_CHIMES): chime(f,t0,0.17)
for j,t0 in enumerate(T.get('STAT_TIMES',[])):
  n=int(0.7*SR);tt=np.arange(n)/SR;fq=1760.0*(1+0.06*j)
  w=(np.sin(2*np.pi*fq*tt)+0.35*np.sin(2*np.pi*1.5*fq*tt))*np.exp(-tt/0.16)*np.clip(tt/0.003,0,1)*0.075
  i=int(t0*SR);m=min(n,N-i);fx[i:i+m]+=w[:m,None]
bed=musd+fx
out=bed+voice*0.9
np.save(f'{mode}_bed_raw.npy',bed); np.save(f'{mode}_voice_raw.npy',voice*0.9)
out.astype(np.float32).tofile(f'{mode}_raw.f32')
raw=['-f','f32le','-ar',str(SR),'-ac','2','-i',f'{mode}_raw.f32']
r=subprocess.run(['ffmpeg','-hide_banner']+raw+['-af','loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j=json.loads(r[r.rindex('{'):r.rindex('}')+1]);print('pass1',j['input_i'],j['input_tp'])
af=f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,alimiter=limit=0.84:attack=2:release=60:level=false,aresample=48000"
subprocess.run(['ffmpeg','-loglevel','error','-y']+raw+['-af',af,'-ar','48000','-c:a','pcm_f32le',f'{mode}_final.wav'],check=True)
