import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import numpy as np, subprocess, sys
exec(open(os.path.join(HERE,'render_v4.py')).read())
out=sys.argv[1]
dec=subprocess.Popen(['ffmpeg','-v','error','-i',M,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','2560x1440','-r','30','-i','-','-i',os.path.join(TEASER,'v4','work','v4_audio_clean.wav'),'-map','0:v','-map','1:a','-c:v','libx264','-preset','slow','-crf','12','-pix_fmt','yuv420p','-c:a','pcm_s16le',out],stdin=subprocess.PIPE)
n=0
while True:
    b=dec.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    fr=np.frombuffer(b,np.uint8).reshape(H,W,3).copy()
    process(fr,n)
    enc.stdin.write(fr.tobytes())
    n+=1
    if n%300==0: print(n,flush=True)
enc.stdin.close(); enc.wait(); dec.wait()
print('done',n)
