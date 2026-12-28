// Timeline: every shot starts on a spoken word, so a new voice take re-times the whole film by itself.
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');let CUR0=0;
// cue('giant ruler') -> start of the next place where these words are spoken; opts: from (search start index), end (time of the end)
function find(q,from=0){const w=q.split(' ').map(norm);for(let i=from;i<=WORDS.length-w.length;i++)if(w.every((x,k)=>norm(WORDS[i+k][0])===x))return i;throw new Error('cue not found: '+q)}
function cue(q,end){const i=find(q,CUR0);return end?WORDS[i+q.split(' ').length-1][2]:WORDS[i][1]}
const SHOTS=[],INS=[],PUN=[],TR={};
// shot(cue, transition 'cut'|'fade'|'whip', fn(t,T,D), punches [[time,zoom,x,y,roll],...])
function shot(q,tr,fn,pu=[]){const i=q===0?0:find(q,CUR0);CUR0=i;const t=q===0?0:max(0,WORDS[i][1]-.07);if(SHOTS.length)SHOTS[SHOTS.length-1][1]=t;TR[SHOTS.length]=tr;PUN.push([[t,1,540,800],...(typeof pu==='function'?pu():pu)]);SHOTS.push([t,1e9,(a,b)=>fn(a,b,(SHOTS_END(t))-t)])}
const SHOTS_END=t0=>{const s=SHOTS.find(s=>s[0]===t0);return s?min(s[1],END):END};
let END=0;function seal(tail=.35){END=WORDS[WORDS.length-1][2]+tail;SHOTS[SHOTS.length-1][1]=END+.1}
function punch(g,T,si){const PU=PUN[si];let i=PU.length-1;while(i>0&&T<PU[i][0])i--;const b=PU[i],a=PU[max(0,i-1)];if(i===0)return;const u=b[1]>1?min(1.12,back(T,b[0],b[0]+.16)):ss(prog(T,b[0],b[0]+.12)),v=clamp(u);let z=lerp(a[1],b[1],u)*(b[1]>1?1+.05*(T-b[0]):1);const r=lerp(a[4]||0,b[4]||0,v);z=max(z,1+abs(r)*1.9);const k=r?1/(1+abs(r)*1.85):1,fx=lerp(a[2],b[2],v),fy=lerp(a[3],b[3],v);
  const hx=540/z/k,ty=clamp(fy+(960-800)/z,960/z/k,1920-960/z/k),tx=clamp(fx,hx,1080-hx);g.translate(540,960);g.rotate(r);g.scale(z,z);g.translate(-tx,-ty)}
let prevC,ghostC,ghost;
function drawShot(i,T,g,raw){setCtx(g);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none';g.save();if(!raw)punch(g,T,i);runShot('s'+i,SHOTS[i][0],SHOTS[i][2],T);g.restore()}
function renderFrame(f){const g=document.getElementById('c').getContext('2d'),T=min(END,f/FPS+1e-4);if(!PREP)prepare();TT=T;if(!FG.ready){setCtx(g);fgMake()}lastPl=null;let i=SHOTS.findIndex(s=>T<s[1]);if(i<0)i=SHOTS.length-1;const t=T-SHOTS[i][0],D=TR[i]==='slow'?.5:.24;drawShot(i,T,g);
  if(i>0&&t<D&&TR[i]!=='cut'){prevC||(prevC=mk());const p=prevC.getContext('2d');drawShot(i-1,T,p,1);const u=ss(t/D);g.setTransform(1,0,0,1,0,0);if(TR[i]!=='whip'){g.globalAlpha=1-u;g.drawImage(prevC,0,0);g.globalAlpha=1}
   else{const cur=ghostC||(ghostC=mk()),k=cur.getContext('2d');k.drawImage(g.canvas,0,0);const n=7,v=W*.055*sin(u*Math.PI);for(let j=0;j<n;j++){g.globalAlpha=1/(j+1);const o=(j-(n-1)/2)*v/3;g.drawImage(prevC,-u*W+o,0);g.drawImage(cur,(1-u)*W+o,0)}g.globalAlpha=1}}
  lens(g,T);setCtx(g);captions(g,T)}
// captions: one or two words, white with a heavy outline, popping on the word
let CAPS=null;function makeCaps(){CAPS=[];let q=[];WORDS.forEach((w,i)=>{q.push(w);const s=q.map(x=>x[0]).join(' '),n=WORDS[i+1];if(/[.,?!]$/.test(w[0])||q.length===2||!n||(s+' '+n[0]).length>13){CAPS.push([s,q[0][1],w[2]]);q=[]}});CAPS.forEach((k,i)=>{const n=i+1<CAPS.length?CAPS[i+1][1]:END+1;k[2]=n-k[2]<.45?n:k[2]+.35})}
function captions(g,T){if(!CAPS)makeCaps();g.setTransform(1,0,0,1,0,0);const k=CAPS.find(k=>T>=k[1]&&T<k[2]);if(!k)return;const q=T-k[1],p=1+.16*Math.exp(-q*15)*cos(q*30)-.12*Math.exp(-q*40);g.save();g.translate(540,typeof CAPY==='undefined'?1352:CAPY);g.scale(p,p);let z=88;g.font=z+'px Cap';const w=g.measureText(k[0]).width;if(w>930){z*=930/w;g.font=z+'px Cap'}g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=14;g.shadowOffsetY=7;g.strokeStyle='#0d0713';g.lineWidth=20;g.strokeText(k[0],0,0);g.shadowColor='transparent';g.fillStyle='#fff';g.fillText(k[0],0,0);g.restore()}
