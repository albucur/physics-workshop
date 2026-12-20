from faster_whisper import WhisperModel
import numpy as np,subprocess
m=WhisperModel('base.en',compute_type='int8')
b=subprocess.run(['ffmpeg','-loglevel','error','-i','/workspace/teaser-build/vo/final/V8.wav','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
seg,_=m.transcribe(np.frombuffer(b,np.float32),language='en',beam_size=5,word_timestamps=True)
for s in seg:
  print(s.text)
  for w in s.words: print('  ',round(w.start,2),round(w.end,2),w.word)
