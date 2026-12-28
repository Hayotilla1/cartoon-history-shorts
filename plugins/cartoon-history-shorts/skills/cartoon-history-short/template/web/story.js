// Every shot starts on a spoken word of script.txt. Read references/engine.md and ../example/web/story.js first.
const jaw=T=>.25+.75*abs(sin(T*13)*cos(T*5.3));
shot(0,'cut',(t,T,D)=>{const T0=T-t,cm=K(T,[T0,540,980,1.05,0],[T0+D,540,1000,1.3,.01]);plate('court',cm,0);
  const w=go(T,T0,T0+1.1,-160,540,1.42);actors(cm,HALL,()=>king({...w,y:1620,s:1.42,Af:1,face:{lx:w.walk>.3?.7:0,lid:blink(T)>.5?1:0,m:'smirk',b1:.6,b2:1}}));motes(T,14,'#ffe3a0');vig(.45)});
{const wr=cue('war');shot('Everyone waited','cut',(t,T,D)=>{const T0=T-t,cm=K(T,[T0,540,960,1.05,0],[T0+D,540,980,1.2,0]);plate('court',cm,0);
  actors(cm,HALL,()=>{for(const[x,d]of[[190,1],[890,-1]])guard(x,1560,1.1,{n:x,dir:d,A:[x+d*95,1560-290,[-.2,.2]],item:SW(1.1,d*.1+.1*sin(T*8)),face:{lx:.8,lid:.25,m:T>wr?'talk':'frown',k:jaw(T)}});king({x:540,y:1620,s:1.42,face:{lx:.6*sin(T*5),m:'flat',b1:1,b2:1}})});motes(T,14,'#ffe3a0');vig(.45)},[[wr,1.22,540,860,.02]])}
{const la=cue('ladder');shot('He asked','cut',(t,T,D)=>{const cm=[540,930,1.1+.02*t,0];plate('court',cm,0);const k=pop(T,la-.05,.24);
  actors(cm,HALL,()=>{if(k>0)at(720,1640,1,.03,()=>{for(const[w,q]of[[26,INK],[13,'#b9803f']]){for(let i=1;i<12;i++)line([[-55,-i*74],[55,-i*74]],w,q);for(const X of[-60,60])line([[X,0],[X,-900*k]],w+6,q)}});king({x:540,y:1620,s:1.42,Af:1,A:k>0?[696,1290,[1.1,1.6]]:[690,1200,[0]],face:{m:T<la+.25?'talk':'smirk',k:jaw(T),b1:1,b2:1}})});vig(.4)},[[la,1.18,590,900,-.015]])}
shot('And that is','fade',(t,T,D)=>{const T0=T-t,cm=K(T,[T0,540,900,1.3,.02],[T0+D+.3,540,960,1.04,0]);plate('roof',cm,0);cmv(cm,()=>{for(let i=0;i<40;i++)star(80+rnd(i*3)*920,120+rnd(i*5)*800,(12+rnd(i)*12)*pop(T,T0+i*.03,.2),T*.5+i,'#fff2b0',0)});
  actors(cm,NIGHT,()=>king({x:540,y:1680,s:1.3,Af:1,A:[690,1100+12*sin(T*4),[0]],face:{lx:.4,ly:-1,m:'smirk',b1:1,b2:1}}));motes(T,14,'#cfe0ff');vig(.5)});
seal(.4);
