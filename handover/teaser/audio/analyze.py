
import wave, numpy as np
w = wave.open("src.wav"); sr = w.getframerate(); ch = w.getnchannels()
x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64)/32768
x = x.reshape(-1, ch); mono = x.mean(1)
print("sr", sr, "ch", ch, "dur", len(mono)/sr, "first sample peak", np.abs(mono[:100]).max())
hop = int(0.25*sr)
print("\nRMS per 0.25s:")
for i in range(0, len(mono), hop):
    seg = mono[i:i+hop]
    r = np.sqrt(np.mean(seg**2))+1e-12; p = np.abs(x[i:i+hop]).max()+1e-12
    t=i/sr
    print(f"{t:6.2f} {20*np.log10(r):7.1f} pk {20*np.log10(p):6.1f} {'#'*int(max(0,60+20*np.log10(r)))}")
# onset envelope via spectral flux
n=2048; h=512
win = np.hanning(n)
frames = [np.abs(np.fft.rfft(mono[i:i+n]*win)) for i in range(0, len(mono)-n, h)]
S = np.log1p(10*np.array(frames))
flux = np.maximum(0, np.diff(S, axis=0)).sum(1)
flux -= flux.mean(); flux = np.maximum(flux, 0)
fps = sr/h
ac = np.correlate(flux, flux, 'full')[len(flux)-1:]
lags = np.arange(len(ac))/fps
m = (lags>0.25)&(lags<1.2)
best = lags[m][np.argmax(ac[m])]
print("\nbeat period", best, "BPM", 60/best)
for lag in [0.4,0.5,0.6,0.75,1.0]:
    k=int(round(lag*fps)); print(f"ac@{lag}s ({60/lag:.1f}bpm) = {ac[k]/ac[0]:.3f}")
mb = (lags>1.0)&(lags<4.0)
print("bar candidates:")
for k in np.argsort(ac[mb])[::-1][:8]:
    idx=np.where(mb)[0][k]; print(f"  lag {lags[idx]:.3f}s ac {ac[idx]/ac[0]:.3f}")
# beat tracking: find phase
T = best*fps
phases = np.arange(0, T)
score=[sum(flux[int(round(p+k*T))] for k in range(int((len(flux)-p)/T))) for p in phases]
ph = phases[np.argmax(score)]
beats = [ (ph+k*T)/fps for k in range(int((len(flux)-ph)/T))]
print("beats:", " ".join(f"{b:.2f}" for b in beats))
np.save("flux.npy", flux)
