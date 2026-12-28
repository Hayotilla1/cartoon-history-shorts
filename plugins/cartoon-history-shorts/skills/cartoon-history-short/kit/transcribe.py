import sys,subprocess,json,numpy as np
from faster_whisper import WhisperModel
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.float32)
m=WhisperModel('small.en',compute_type='int8')
s,_=m.transcribe(a,word_timestamps=True,beam_size=5)
w=[[x.word.strip(),round(float(x.start),2),round(float(x.end),2)] for g in s for x in g.words]
json.dump(w,open(sys.argv[2],'w'));print(len(a)/16000);print(' '.join(f"{i}:{x[0]}@{x[1]}" for i,x in enumerate(w)))
