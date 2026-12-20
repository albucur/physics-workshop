
import numpy as np, wave
from search import *
def curve(t, kind):
    if kind=="eqp": return np.cos(t*np.pi/2), np.sin(t*np.pi/2)
    if kind=="lin": return 1-t, t
    if kind=="hold":  # outgoing holds, drops late; incoming rises early-ish
        return np.cos(t**1.6*np.pi/2), np.sin(t**0.8*np.pi/2)
def make2(Tin, xs, E, kind):
    inc=src[int(round(Tin*sr)):]
    pos=int(round(xs*sr)); Cn=int(round(E*sr))-pos
    t=np.linspace(0,1,Cn,endpoint=True)[:,None]
    fo,fi=curve(t,kind)
    seg=src[pos:pos+Cn]*fo + inc[:Cn]*fi
    return np.concatenate([src[:pos], seg, inc[Cn:]])
cands=[(5.519,25.822,29.882,"eqp"),(5.519,25.822,29.882,"hold"),(4.842,25.822,29.882,"eqp"),(4.842,25.145,29.882,"eqp"),
       (5.519,26.498,29.882,"hold"),(6.196,26.498,29.882,"eqp"),(6.872,26.498,29.882,"eqp"),(7.549,27.175,29.882,"eqp"),(5.519,25.822,29.882,"lin")]
for Tin,xs,E,kind in cands:
    y=make2(Tin,xs,E,kind)
    mo=y.mean(1)
    print(f"\nTin={Tin} xfade {xs:.3f}->{E} ({E-xs:.2f}s) {kind}")
    line=[]
    for t in np.arange(xs-2,E+6,0.25):
        seg=mo[int(t*sr):int((t+0.25)*sr)]
        line.append(f"{t:.2f}:{rms(seg):.1f}")
    print(" ".join(line))
