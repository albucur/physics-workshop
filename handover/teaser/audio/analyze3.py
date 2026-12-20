
import numpy as np, wave
w=wave.open("src.wav"); sr=44100
x=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(float)/32768
mono=x.reshape(-1,2).mean(1)
n=4096; h=2048
S=np.array([np.abs(np.fft.rfft(mono[i:i+n]*np.hanning(n))) for i in range(0,len(mono)-n,h)])
fr=np.fft.rfftfreq(n,1/sr)
C=np.zeros((len(S),12))
for k in range(1,len(fr)):
    if 60<fr[k]<4000:
        p=int(round(12*np.log2(fr[k]/440.0)))%12
        C[:,p]+=S[:,k]**2
C=np.sqrt(C); C/=np.linalg.norm(C,axis=1,keepdims=True)+1e-9
ft=h/sr
# novelty via checkerboard
print("chroma novelty:")
L=8
nov=[]
for i in range(L,len(C)-L):
    a=C[i-L:i].mean(0); b=C[i:i+L].mean(0)
    nov.append((i*ft, 1-np.dot(a,b)/np.linalg.norm(a)/np.linalg.norm(b)))
print(" ".join(f"{t:.1f}:{v:.2f}" for t,v in nov))
# dominant pitch class per second
print("dominant chroma per 0.5s:")
for s in np.arange(0,30,0.5):
    i=int(s/ft); j=int((s+0.5)/ft)
    c=C[i:j].mean(0); o=np.argsort(c)[::-1][:3]
    names="C C# D D# E F F# G G# A A# B".split()
    print(f"{s:5.1f} "+" ".join(names[k] for k in o))
# match: for each candidate trim start s in 3..8, compare chroma of tail end vs ... 
