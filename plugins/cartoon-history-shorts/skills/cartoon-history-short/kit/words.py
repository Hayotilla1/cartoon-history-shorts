"""words.py [voice.mp3]  -> web/words.js
With a voice file: whisper times laid over script.txt. Without: estimated times for previews."""
import sys,json,re,difflib,os,subprocess
W=open('script.txt',encoding='utf8').read().split();n=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
if len(sys.argv)>1:
    os.makedirs('work',exist_ok=True);subprocess.run([sys.executable,'transcribe.py',sys.argv[1],'work/heard.json'],check=True,stdout=subprocess.DEVNULL)
    H=json.load(open('work/heard.json'));h=[]
    for w,a,b in H:
        if w.startswith('-') and h:h[-1][0]+=w;h[-1][2]=b
        else:h.append([w,a,b])
    T=[None]*len(W);bad=[]
    for tag,i,j,k,l in difflib.SequenceMatcher(None,[n(x) for x in W],[n(x[0]) for x in h],autojunk=False).get_opcodes():
        if tag=='equal':
            for d in range(j-i):T[i+d]=h[k+d][1:]
        elif tag!='insert':
            a=h[k][1] if l>k else (h[k-1][2] if k else 0);b=h[l-1][2] if l>k else (h[k][1] if k<len(h) else a+.3)
            tot=sum(len(x)+1 for x in W[i:j]);p=a
            for d in range(i,j):q=(len(W[d])+1)/tot*max(.05,b-a);T[d]=[p,p+q];p+=q
            bad.append((' '.join(W[i:j]),' '.join(x[0] for x in h[k:l])))
        else:bad.append(('',' '.join(x[0] for x in h[k:l])))
    print('differences script/heard:',bad)
else:
    T=[];t=.05
    for w in W:
        d=.1+.043*len(w);T.append([t,t+d]);t+=d+(.26 if w[-1] in '.!?' else .1 if w[-1]==',' else .0)
open('web/words.js','w').write('const WORDS='+json.dumps([[w,round(a,3),round(b,3)] for w,(a,b) in zip(W,T)])+';\n');print(len(W),'words',round(T[-1][1],2),'s')
