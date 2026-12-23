import sys; sys.path.insert(0,'/workspace/teaser/src')
from segs import *
import time
for T in map(float,sys.argv[1:]):
    t0=time.time(); im=frame(T); im.resize((1250,750)).save(f'/workspace/teaser/qa/s_{T:05.1f}.jpg',quality=88); print(T,round(time.time()-t0,2))
