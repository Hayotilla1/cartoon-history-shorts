# sound cues of the Harrison film; run by audio.py, which provides S(), cue(), at() and the synths
# recordings it asks for: audio/storm.mp3 (storm, thunder, a ship breaking), audio/laugh.mp3 (a room laughing), audio/sea.mp3 (calm sea, gulls, creaking ship)
def bell(f=410,g=1.):
    t=T(1.4);return g*sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for m,a,k in[(1,.5,4),(2.13,.4,5),(3.15,.3,7),(4.85,.2,9)])
def tk(a,b,step=.25,g=.35):
    for i,q in enumerate(np.arange(a,b,step)):S(tick(1500 if i%2 else 1150),q,g)
def seq(fs,t,gap=.06,d=1.6,g=.38):
    for i,f in enumerate(fs):S(chime(f,d),t+i*gap,g)
# 1 storm, crash
rk=cue('rocks');S(rec('storm',2.2,2.2+3.6,.03,.4,.075),0);S(rec('storm',25.3,27.3,.01,.9,.26),rk-.1);hit(rk,1.3);S(soft(clank(),1800),rk+.1,.4);S(soft(pop()),.13,.6)
for i in range(6):S(soft(thunk(120+i*23),2200),rk+.05+i*.07,.5)
t=at('because nobody');bed(t,at('So Britain'),90,600,1.6);CUR=0;at('because nobody');S(soft(squeak(),1800),t+.3,.3)
for d in(0,.08,.16):S(soft(pop()),cue('were')-.1+d,.6)
# 2 fortune, moon, carpenter
t=at('So Britain');f=cue('fortune');S(w(.4),t-.15,.8);S(soft(slide(900,240,.25),1600),f-.25,.4);hit(f,1.2)
for i in range(14):S(coin(),f+.02+i*.05,.16)
t=at('The greatest');S(w(.5),t-.1,.4);seq([659,988,1319],cue('moon')-.05,.12,2.2,.3);crick(t,cue('A carpenter'),.12)
t=at('A carpenter');c=cue('a clock');steps(t,c-.05,5,.6,90);hit(c,.9);S(bell(520),c+.03,.35);S(soft(squeak(),1500),t+.4,.25)
# 3 laughter
la=at('The whole');S(rec('laugh',.25,3.6,.02,1.2,.17),la+.25);S(soft(slide(700,180,.35),1400),cue('laughed')+.05,.4);hit(cue('laughed')+.42,.8)
at('A clock On');S(soft(pop()),cue('On a')-.06,.5);S(boing(200),cue('ship'),.35)
# 4 waves, heat, salt, Newton
t=at('Waves throw');S(w(.4),t-.12,.9);S(rec('storm',10.0,11.9,.05,.4,.11),t)
for i in range(5):S(soft(thunk(100+i*17),1300),t+.12+i*.3,.6)
S(boing(160),cue('pendulums'),.4);S(boing(130),cue('around'),.35)
t=at('Heat bends');S(steam(1.1),t,.8);fire(t,t+1.2);S(soft(slide(420,150,.9),1200),t+.2,.35)
t=at('Salt eats');S(soft(chalk(.6),3000),t+.1,.9)
for i in range(10):S(tick(2200+i*90),t+.1+i*.06,.25)
S(soft(bp(noise(.5),300,2500)*np.exp(-T(.5)*6)),t+.7,.5)
t=at('Even Isaac');n=cue('doubted');S(soft(slide(1300,500,.3),2200),n-.32,.35);S(soft(pop()),n-.02,.9);S(soft(thunk(170),2200),n-.02,.9);S(boing(280),n+.03,.45)
# 5 H1
t=at('So John');wi=cue('with no')
for q in np.arange(t+.15,wi-.05,.37):S(soft(clank(),4600),q,.42)
S(riser(.4),wi-.4,.4);S(bell(392),wi,.6);seq([523,659,784,1047],wi+.03,.06,2,.35);tk(wi+.3,cue('It weighed'),.25,.3);p=cue('pendulum at');S(soft(pop()),p-.08,.5);S(soft(thunk(140),1600),p+.2,.9)
t=at('It weighed');te=cue('ten-year-old');S(soft(squeak(),1600),t+.05,.35);S(soft(pop()),te-.1,.7);S(boing(210),te+.02,.4);S(soft(thunk(80),900),te+.1,.8)
t=at('and it looked');mo=cue('monster');tk(t,mo,.25,.35);S(riser(.6),mo-.55,.5);hit(mo,1.3)
g=T(.8);S(np.tanh(3*np.sin(2*np.pi*(62*g+2.5*np.sin(2*np.pi*17*g))))*env(len(g),.04,.4)*.5,mo);seq([784,988],mo+.45,.1,.8,.25)
# 6 at sea
t=at('They sent');S(w(.4),t-.12,.8);S(rec('sea',.5,2.1,.08,.35,.12),t)
t=at('Harrison got');s0=cue('seasick');S(rec('storm',10.5,13.2,.1,.4,.05),t);S(soft(slide(260,130,.5),700),s0,.7);S(boing(120),s0+.25,.4)
t=at('So did');S(boing(330),t+.1,.4);S(boing(260),t+.4,.4);tk(t,t+.95,.07,.35)
# 7 sixty miles
t=at('But on');sp=cue('spotted');ld=cue('land');S(w(.4),t-.12,.8);S(rec('sea',3.,6.2,.15,.6,.075),t);steps(t,sp-.1,5,.55,85);S(soft(clank(),3500),sp-.2,.35);S(bell(784),ld-.03,.45);S(soft(pop()),ld-.05,.6)
at('Relax');S(soft(squeak(),1500),cue('exactly'),.25);S(chime(1568,.8),cue('exactly')+.05,.3)
t=at('Harrison checked');tk(t,cue('No'),.25,.6);S(riser(.8),cue('No')-.85,.35)
t=at('No');si=cue('sixty');hit(t+.07,.8);S(w(.3),si-.12,.7);S(soft(chalk(.4),2600),si,.8);S(soft(pop()),si+.15,.7)
t=at('And he');he=cue('He had');S(heart(),t+.1,1.1);S(heart(),t+.7,1.1);S(rec('storm',13.2,15.9,.05,.7,.17),he-.08);S(soft(squeak(),900),he+.4,.6);S(soft(slide(120,70,.9),500),he+.3,.7);seq([523,659,784],cue('saved')+.1,.07,1.6,.32)
# 8 years, watch, burger, crossing
t=at('Then he spent');be=cue('better')
for i,q in enumerate(np.arange(t+.15,be+.1,.285)):S(soft(clank(),4600),q,.4)
tk(t,be,.09,.2)
t=at('until the');wt=cue('a watch');sz=cue('size');hb=cue('hamburger');S(soft(slide(260,1400,max(.4,wt-t-.4)),2600),t+.4,.3);S(riser(.6),wt-.6,.5);S(bell(1047),wt,.5);seq([1047,1319,1568,2093],wt+.02,.06,1.8,.32);S(w(.3),sz-.18,.6);S(soft(pop()),sz-.02,.7);S(soft(chalk(.18),2400),hb+.3,1.2);S(soft(thunk(210),2600),hb+.3,.6)
t=at('81 days');S(w(.4),t-.12,.8);S(rec('sea',7.,9.,.08,.4,.12),t);tk(t+.05,cue('Atlantic')+.2,.06,.28)
t=at('Five seconds');o=cue('off.');tk(t,o,.125,.55);S(bell(880),o,.55);seq([784,988,1175,1568],o+.03,.06,1.6,.34)
t=at('Luck');S(chime(2093,.9),t+.02,.4);S(soft(slide(300,170,.3),900),t+.55,.6)
# 9 the king
t=at('So the old');k=cue('king');S(w(.4),t-.1,.4)
for q in np.arange(t+.05,k+.1,.36):S(soft(step(85),1300),q,.55);S(soft(thunk(230),2600),q+.16,.45)
seq([523,659,784],k,.02,1.6,.25)
t=at('The king tested');tk(t,cue('and he was'),.25,.55);S(soft(pop()),t+.05,.5)
t=at('and he was');fu=cue('furious');S(riser(fu-t),t,.7);hit(fu,1.3);S(whistle(1.0),fu+.02,.4);S(steam(1.1),fu,.8)
t=at('Not at');al=cue('At everyone');S(chime(880,.8),t+.1,.3);S(w(.35),al-.12,.9);hit(al+.2,.7)
for i in range(9):S(tick(1000+(i%3)*120),al+.25+i*.07,.35)
# 10 the secret
t=at("Here's the");se=cue('secret');S(riser(se-t),t,.55);hit(se-.1,.8);tk(se,cue('The Earth')-.05,.1,.45);S(chime(392,2.2),se,.4)
t=at('The Earth');on=cue('one degree');S(w(.8),t,.45);seq([392,523],t+.05,.15,2.6,.22);S(soft(pop()),on-.02,.6);S(chime(1175),on,.35)
t=at('So if');tk(t,cue('the sun'),.25,.4)
for q in('still knows','at home','the sun'):S(soft(pop()),cue(q)-.08,.6)
su=cue('the sun');S(chime(784,2),su,.4);S(chime(1175,2),su+.06,.3);S(soft(pop()),su+.36,.5);fa=cue('how far');S(soft(slide(300,900,.6),2000),su+.3,.25);hit(fa,.5);seq([659,784,988,1319],fa,.06,1.8,.32)
t=at('The best map');ne=cue('never a map');S(w(.4),t-.1,.4);fire(ne-.1,ne+1.);S(steam(1.),ne,.55);S(rumble(.9),ne,.6)
t=at('It was');S(bell(523),t+.05,.7);seq([523,659,784,1047,1319],t+.05,.05,2.4,.38);tk(t+.3,cue('Harrison got'),.25,.45)
# 11 eighty, loop
t=at('Harrison got his');m=cue('money');S(soft(slide(900,240,.25),1600),m-.26,.4);hit(m,1.)
for i in range(12):S(coin(),m+.02+i*.05,.15)
seq([784,988,1175,1568],cue('80')-.04,.06,1.6,.36);S(soft(pop()),cue('80')-.05,.6)
t=at('Just too');S(rec('storm',19.5,22.7,.8,.05,.07),t);S(rumble(1.6),cue('ships'),1.1);S(chime(294,2.6),t+.1,.3);S(riser(.6),DUR-.62,.35)
