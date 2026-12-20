
import numpy as np, wave
w=wave.open("src.wav"); sr=44100
x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
mono=x.reshape(-1,2).mean(1)
n=4096;h=1024; ft=h/sr
S=np.array([np.abs(np.fft.rfft(mono[i:i+n]*np.hanning(n))) for i in range(0,len(mono)-n,h)])
fr=np.fft.rfftfreq(n,1/sr)
C=np.zeros((len(S),12))
for k in range(1,len(fr)):
    if 60<fr[k]<4000:
        C[:,int(round(12*np.log2(fr[k]/440.0)))%12]+=S[:,k]**2
C=np.log1p(C); C/=np.linalg.norm(C,axis=1,keepdims=True)+1e-9
# also band energy envelope (timbre)
bands=[(0,150),(150,500),(500,2000),(2000,6000),(6000,16000)]
B=np.stack([np.log1p(S[:,(fr>=a)&(fr<b)].sum(1)) for a,b in bands],1)
F=np.concatenate([C,0.3*B],1)
def seg(t0,t1):
    return F[int(round(t0/ft)):int(round(t1/ft))]
# For a candidate: outgoing plays ... up to E (source end used), crossfade length C, incoming starts at Tin
# compare outgoing source time [S, S+C] with incoming [Tin, Tin+C]; also check continuation: outgoing before S vs incoming before? 
# We evaluate similarity of the overlapped regions.
E=30.0
print("Tin   S(crossfade start in outgoing)  C   similarity(mean cos)  rmsdiff")
res=[]
for Tin in np.arange(3.5,9.01,0.05):
  for C in [1.5,2.0,2.5,3.0]:
    for S in np.arange(25.5,30.0-C+0.01,0.05):
        a=seg(S,S+C); b=seg(Tin,Tin+C)
        m=min(len(a),len(b)); a=a[:m]; b=b[:m]
        sim=np.mean(np.sum(a[:,:12]*b[:,:12],1))
        res.append((sim,Tin,S,C))
res.sort(reverse=True)
for r in res[:25]: print(f"{r[1]:5.2f} {r[2]:6.2f} {r[3]:4.1f} {r[0]:.3f}")
# best per Tin for C=2
print("\nbest S per Tin (C=2.0):")
for Tin in np.arange(3.5,9.01,0.25):
    c=[r for r in res if abs(r[1]-Tin)<0.01 and r[3]==2.0]
    b=max(c); print(f"Tin {Tin:4.2f} best S {b[2]:5.2f} sim {b[0]:.3f}")
