
import numpy as np, wave
w=wave.open("src.wav"); sr=44100
x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
mono=x.reshape(-1,2).mean(1)
n=2048;h=256
S=np.array([np.abs(np.fft.rfft(mono[i:i+n]*np.hanning(n))) for i in range(0,len(mono)-n,h)])
fr=np.fft.rfftfreq(n,1/sr); fps=sr/h
def bf(lo,hi):
    b=np.log1p(10*S[:,(fr>=lo)&(fr<hi)]); return np.maximum(0,np.diff(b,axis=0)).sum(1)
kick=bf(30,120); snare=bf(1500,5000)
# refine tempo: grid fit over kick peaks in 8..30s
def score_grid(T,p,sig,t0=8,t1=30):
    ts=np.arange(p,len(kick)/fps-0.05,T); ts=ts[(ts>t0)&(ts<t1)]
    return sum(sig[max(0,int(t*fps)-3):int(t*fps)+4].max() for t in ts)/len(ts)
best=max(((score_grid(T,p,kick),T,p) for T in np.arange(0.66,0.69,0.0005) for p in np.arange(0,0.69,0.005)))
print("best grid", best)
_,T,p=best
beats=np.arange(p,len(kick)/fps-0.05,T)
print("beat onset strengths (kick / snare):")
for i,b in enumerate(beats):
    k=kick[max(0,int(b*fps)-3):int(b*fps)+4].max(); s=snare[max(0,int(b*fps)-3):int(b*fps)+4].max()
    print(f"{i:2d} {b:6.3f} kick {k:6.2f} snare {s:6.2f}")
# check end: last samples
print("tail samples abs max last 50ms", np.abs(mono[-int(0.05*sr):]).max(), "last sample", mono[-1])
print("head first 5ms max", np.abs(mono[:int(0.005*sr)]).max())
