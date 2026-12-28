import numpy as np, wave, os, subprocess
MG=float(os.environ.get('MG',.14));SG=float(os.environ.get('SG',.2));OUT=os.environ.get('OUT','work/mix.wav')
SR=44100;import json,re as _r;WORDS=json.loads(_r.search(r'=(\[.*\]);',open('web/words.js').read()).group(1));DUR=WORDS[-1][2]+.42;N=int(DUR*SR);rng=np.random.default_rng(7);sfx=np.zeros(N+SR*3)
def put(b,x,t,g=1.):
    i=int(t*SR);x=np.asarray(x)[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
def env(n,a=.004,r=.05):
    e=np.ones(n);A=max(1,int(a*SR));R=min(n,int(r*SR));e[:A]=np.linspace(0,1,A);e[-R:]*=np.linspace(1,0,R);return e
def T(d):return np.arange(int(d*SR))/SR
def bp(x,lo,hi):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X*((1/(1+(f/hi)**6))*(1-1/(1+(f/max(lo,1))**6))),len(x))
def noise(d):return rng.standard_normal(int(d*SR))
def pluck(f,d,bright=.5,damp=.996):
    p=int(SR/f);n=int(d*SR);b=rng.uniform(-1,1,p);b=bright*b+(1-bright)*np.convolve(b,np.ones(9)/9,'same');o=np.empty(n);
    k=0
    while k<n:
        m=min(p,n-k);o[k:k+m]=b[:m];b=damp*.5*(b+np.roll(b,1));k+=m
    return o*env(n,.001,.06)
hz=lambda m:440*2**((m-69)/12)
def clar(f,d):
    t=T(d);v=1+.006*np.sin(2*np.pi*5.2*t)*np.clip(t*4,0,1);ph=2*np.pi*f*np.cumsum(v)/SR
    return (np.sin(ph)+.36*np.sin(3*ph)+.16*np.sin(5*ph)+.06*np.sin(7*ph))*env(len(t),.025,.06)
def whoosh(d=.35,lo=300,hi=3500):
    x=noise(d);n=len(x);return bp(x,lo,hi)*np.sin(np.pi*np.arange(n)/n)**2*.8
def thunk(f=95):
    t=T(.28);return np.sin(2*np.pi*(f*t+16*(1-np.exp(-t*40))/6))*np.exp(-t*17)+bp(noise(.28),600,3500)*np.exp(-t*70)*.8
def clank():
    t=T(.5);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*d) for f,a,d in[(523,.35,14),(1187,.4,17),(1893,.3,22),(2790,.22,30)])+thunk(130)[:len(t)].sum()*0
def lever():x=np.zeros(int(.55*SR));a=clank();x[:len(a)]+=a*.7;b=thunk();x[:len(b)]+=b;return x
def pop():t=T(.12);return np.sin(2*np.pi*(320*t+1800*t*t))*np.exp(-t*28)*env(len(t),.002,.02)
def ding(f=1568):t=T(.9);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*8))*np.exp(-t*5.5)*.5
def coin():return np.concatenate([ding(2093)[:int(.07*SR)],ding(2793)])*.8
def steam(d):x=bp(noise(d),1200,9000);return x*env(len(x),.04,.25)*.35
def whistle(d,g=1):
    t=T(d);p=1-.09*np.exp(-t*9)-.05*np.clip((t-d+.25)/.25,0,1);o=0
    for f,a in[(466,.5),(587,.45),(698,.4),(880,.22)]:o=o+a*np.sin(2*np.pi*f*np.cumsum(p)/SR+.4*np.sin(2*np.pi*6*t))
    return (o*.55+bp(noise(d),800,5000)*.16)*env(len(t),.05,.2)*g
def peep(d):
    t=T(d);return np.sin(2*np.pi*2350*t+5*np.sin(2*np.pi*27*t))*env(len(t),.01,.05)*(.7+.3*np.sin(2*np.pi*27*t))+bp(noise(d),2000,6000)*.1*env(len(t))
def chug(d,rate=7,g=1):
    o=np.zeros(int(d*SR));k=0
    while k/rate<d-.12:
        x=bp(noise(.11),150,1600)*np.exp(-T(.11)*32);i=int(k/rate*SR);o[i:i+len(x)]+=x*(1 if k%4==0 else .55);k+=1
    return o*env(len(o),.2,.4)*g
def slide(a,b,d):t=T(d);f=a*(b/a)**(t/d);return np.sin(2*np.pi*np.cumsum(f)/SR)*env(len(t),.02,.05)*.6
def chalk(d=.09):x=bp(noise(d),1800,6500);return x*env(len(x),.01,.03)*.5
def step(f=80):t=T(.14);return (np.sin(2*np.pi*f*t)+bp(noise(.14),200,1200)*.5)*np.exp(-t*30)
def bird():t=T(.13);return np.sin(2*np.pi*(2900*t+500*np.sin(2*np.pi*11*t)/11))*env(len(t),.02,.04)*.3
def squeak():t=T(.16);return np.sin(2*np.pi*(900*t+900*t*t))*env(len(t),.03,.05)*.35

def S(x,t,g=1.):put(sfx,x,t,g)
def soft(x,hi=2600):return bp(np.asarray(x),40,hi)
def chime(f,d=1.3):t=T(d);return (np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*f*2.01*t)*np.exp(-t*5)+.12*np.sin(2*np.pi*f*3.02*t)*np.exp(-t*9))*np.exp(-t*3.6)*env(len(t),.006,.2)*.4
def rumble(d):x=bp(noise(d),35,240);n=len(x);return x*np.sin(np.pi*np.linspace(0,1,n)**.55)*3
def swordring():t=T(.7);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in[(820,.4,8),(1630,.3,9),(2410,.2,12),(3150,.12,15)])*.6
def march(d):
    o=np.zeros(int(d*SR));k=0
    while k*.27<d-.2:x=soft(thunk(62),700);i=int(k*.27*SR);o[i:i+len(x)]+=x[:len(o)-i]*(1 if k%2==0 else .7);k+=1
    return o

# ---- every sound is placed on a spoken word ----
nz=lambda s:_r.sub(r'[^a-z0-9]','',s.lower());CUR=0
def cue(q,end=0,frm=None):
    """start (or end) of the next place where the words are spoken, searching from the last at()"""
    w=[nz(x) for x in q.split()]
    for i in range(CUR if frm is None else frm,len(WORDS)-len(w)+1):
        if all(nz(WORDS[i+k][0])==x for k,x in enumerate(w)):return WORDS[i+len(w)-1][2] if end else WORDS[i][1]
    raise SystemExit('cue not found: '+q)
def at(q):
    global CUR
    t=cue(q);CUR=next(i for i,x in enumerate(WORDS) if x[1]==t);return max(0,t-.07)
w=lambda d=.4:whoosh(d,200,1700)
def tick(f=1500):t=T(.05);return np.sin(2*np.pi*f*t)*np.exp(-t*110)
def boing(f=190):t=T(.42);return np.sin(2*np.pi*(f*t+26*np.sin(2*np.pi*7*t)/7))*np.exp(-t*7)*env(len(t),.005,.1)
def heart():a=soft(thunk(52),500);o=np.zeros(int(.4*SR));o[:len(a)]+=a;i=int(.17*SR);n=min(len(a),len(o)-i);o[i:i+n]+=a[:n]*.7;return o
def riser(d):t=T(d);x=bp(noise(d),500,3200)*(t/d)**2.4;return x*.6
def hit(t,g=1.):S(soft(thunk(58),800),t,g);S(rumble(.7),t,.35*g)
def bed(a,b,lo,hi,g):
    d=b-a;x=bp(noise(d),lo,hi);x/=np.sqrt(np.mean(x**2));x*=1+.35*np.sin(2*np.pi*.23*T(d)+a);S(x*env(len(x),.25,.3)*.02*g,a)
def crick(a,b,g=.13):
    while a<b:
        for j in range(3):S(tick(3900)*.5,a+j*.05,g)
        a+=.62
def fire(a,b):
    for q in np.arange(a,b,.11):S(tick(700+rng.random()*900),q+rng.random()*.09,.1*rng.random())
def steps(a,b,n,g=.5,f=95):
    for i in range(n):S(soft(step(f+(i%2)*9),1500),a+(b-a)*i/n,g)
def rec(f,a,b,fi=.08,fo=.25,rms=.1):
    """seconds a..b of your own recording audio/<f>.mp3; without the file a quiet noise takes its place"""
    p=f'audio/{f}.mp3'
    if os.path.exists(p):x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',p,'-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True).stdout,'<f4').astype(float)
    else:print('no',p,'- using noise');x=bp(noise(b-a),90,900);rms*=.5
    return x/np.sqrt(np.mean(x**2)+1e-12)*rms*env(len(x),fi,fo)
exec(compile(open(os.environ.get("CUES","sounds.py")).read(),"sounds.py","exec"))
# ---- mix ----
dec=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True).stdout,'<f4').astype(float)
def grms(x):
    b=int(.05*SR);r=np.sqrt(np.mean(x[:len(x)//b*b].reshape(-1,b)**2,1));return np.sqrt(np.mean(r[r>r.max()*.1]**2))
VO=os.environ.get('VO','audio/voice.mp3')
if not os.path.exists(VO):
    print('no voice yet: cues ok,',round(DUR,2),'s');raise SystemExit
v=dec(VO);v=np.pad(v,(0,max(0,N-len(v))))[:N];V=grms(v);s=sfx[:N];s=s*(SG*V/grms(s));pk=.45*np.abs(v).max();s=pk*np.tanh(s/pk);print('sfx %.1f dB vs voice'%(20*np.log10(grms(s)/V)))
x=v+s;x=x/np.abs(x).max()*.9;k=wave.open(OUT,'wb');k.setparams((1,2,SR,0,'NONE',''));k.writeframes((x*32767).astype('<i2').tobytes())
