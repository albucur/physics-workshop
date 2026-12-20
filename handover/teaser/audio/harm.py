
import numpy as np, wave
exec(open("bars.py").read().split("# self-similarity")[0])
names="C C# D D# E F F# G G# A A# B".split()
def chroma_win(t0,t1):
    c=C[int(t0/ft):int(t1/ft)].mean(0); return c/np.linalg.norm(c)
T=0.67675
Tin=5.519; xs=25.822; E=29.882
print("window  outgoing chroma(top3)        incoming chroma(top3)     cos")
for u in np.arange(0, E-xs, 0.5):
    a=chroma_win(xs+u, xs+u+0.5); b=chroma_win(Tin+u, Tin+u+0.5)
    print(f"{xs+u:5.2f}/{Tin+u:4.2f}  "+" ".join(names[k] for k in np.argsort(a)[::-1][:3])+"    "+" ".join(names[k] for k in np.argsort(b)[::-1][:3])+f"   {np.dot(a,b):.2f}")
