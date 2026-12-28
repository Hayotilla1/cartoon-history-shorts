"""pace.py raw.mp3 audio/voice.mp3 [words] - shortens long pauses and lifts the tempo by up to 8% towards 3.5 words a second"""
import sys,subprocess,wave,numpy as np
SR=44100;x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True).stdout,'<f4').astype(float)
b=441;r=np.sqrt(np.mean(x[:len(x)//b*b].reshape(-1,b)**2,1));q=r<max(.006,np.percentile(r,95)*.035);out=[];i=0
while i<len(q):
    j=i
    while j<len(q) and q[j]==q[i]:j+=1
    s=x[i*b:j*b]
    if q[i] and j-i>26:
        n=(j-i)/100;k=.02 if i==0 else min(.5,.26+(n-.26)*.22);h=int(k*SR/2);f=min(h,int(.008*SR));a=s[:h].copy();c=s[-h:].copy();a[-f:]*=np.linspace(1,0,f);c[:f]*=np.linspace(0,1,f);s=np.concatenate([a,c])
    out.append(s);i=j
y=np.concatenate(out);n=len(open('script.txt',encoding='utf8').read().split());t=min(1.08,max(1,3.55/(n/(len(y)/SR))))
p=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={t:.3f}','-b:a','192k',sys.argv[2]],input=y.astype('<f4').tobytes());print(f'{len(x)/SR:.1f}s -> {len(y)/SR/t:.1f}s, tempo x{t:.3f}, {n/(len(y)/SR/t):.2f} words/s')
