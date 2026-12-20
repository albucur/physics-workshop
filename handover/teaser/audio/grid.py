
import numpy as np, wave
w=wave.open("src.wav"); sr=44100
x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
mono=x.reshape(-1,2).mean(1)
n=2048;h=128; fps=sr/h
S=np.array([np.abs(np.fft.rfft(mono[i:i+n]*np.hanning(n))) for i in range(0,len(mono)-n,h)])
fr=np.fft.rfftfreq(n,1/sr)
def bf(lo,hi):
    b=np.log1p(10*S[:,(fr>=lo)&(fr<hi)]); return np.maximum(0,np.diff(b,axis=0)).sum(1)
full=bf(0,20000); low=bf(30,150); high=bf(3000,16000)
def at(sig,t): 
    i=int(round(t*fps)); return sig[max(0,i-4):i+5].max()
best=None
for T in np.arange(0.665,0.685,0.00025):
  for p in np.arange(0,T,0.0025):
    ts=np.arange(p,29.95,T)
    for sig,nm in [(full,1)]:
        s8=np.mean([at(sig,t) for t in ts if t>8]); s0=np.mean([at(sig,t) for t in ts])
        if best is None or s8>best[0]: best=(s8,T,p,s0)
print("best",best)
_,T,p,_=best
ts=np.arange(p,29.98,T)
print(" i   t     full   low   high")
for i,t in enumerate(ts):
    print(f"{i:2d} {t:6.3f} {at(full,t):6.1f} {at(low,t):6.1f} {at(high,t):6.1f}")
# also check offbeat positions (half beat) strength
print("offbeats:")
for i,t in enumerate(ts+T/2):
    if t<30: print(f"{i:2d} {t:6.3f} {at(full,t):6.1f} {at(low,t):6.1f} {at(high,t):6.1f}")
np.save("grid.npy", np.array([T,p]))
