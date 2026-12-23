import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes
import subprocess, numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('small.en',device='cpu',compute_type='int8')
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','full_clean.wav','-f','f32le','-'],capture_output=True).stdout,np.float32)
segs,_=m.transcribe(a,language='en',beam_size=5,word_timestamps=False)
for s in segs: print('%7.2f-%7.2f %s'%(s.start,s.end,s.text.strip()))
