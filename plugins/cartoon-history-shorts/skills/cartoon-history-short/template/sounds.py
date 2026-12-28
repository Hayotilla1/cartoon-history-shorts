# Sound cues, run by audio.py. S(sound, time, gain); cue('words') = when they are spoken; at('words') = start of a shot.
# sounds: w(length) whoosh, pop(), chime(hz), soft(thunk(hz)), hit(t), heart(), riser(len), swordring(), clank(), steps(a,b,n), bed(a,b,lo,hi,g), crick(a,b)
S(w(.6),.05,.6);steps(.1,1.1,6)
t=at('Everyone waited');S(riser(.8),t,.4);hit(cue('war'),.9)
t=at('He asked');crick(t,cue('ladder'),.2);S(soft(pop()),cue('ladder')-.05,.8);S(boing(170),cue('ladder')+.1,.4)
t=at('And that is')
for i in range(14):S(chime([1047,1175,1319,1568,1760][(i*3)%5],.7),t+i*.09,.2)
