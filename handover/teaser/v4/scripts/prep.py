import os
HERE=os.path.dirname(os.path.abspath(__file__))  # handover/teaser/v4/scripts
TEASER=os.path.dirname(os.path.dirname(HERE))  # handover/teaser
VO=os.environ.get('V4_VO_DIR', os.path.join(TEASER,'v4','work','vo'))  # leveled original voice WAVs (make with prep.py)
NEWDIR=os.path.join(TEASER,'v4','audio')  # leveled v4 voice takes

import json,subprocess
D=VO+'/' 
L=[k[:-4] for k in __import__('os').listdir(D) if k.endswith('.mp3')]
out={}
for k in L:
  tmp=f'{D}/{k}_t.wav'
  subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'{D}/{k}.mp3','-af','silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05,areverse','-ar','48000','-ac','1',tmp])
  r=subprocess.run(['ffmpeg','-hide_banner','-i',tmp,'-af','loudnorm=I=-16:TP=-2:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
  j=json.loads(r[r.rindex('{'):r.rindex('}')+1])
  subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp,'-af',f"loudnorm=I=-16:TP=-2:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000",'-ar','48000','-ac','1',f'{D}/{k}.wav'])
  d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/{k}.wav'],capture_output=True,text=True).stdout)
  out[k]=round(d,3)
print(sorted(out.items()))
print('dur.json',json.load(open(D+'dur.json')))
