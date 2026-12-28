// Smooth acting. Every character's targets are recorded for the whole shot first, then eased:
// hands, gaze, brows and tilt pass through a symmetric filter (no lag, no jumps); cloth, plume and fingers follow on springs.
let DRY=0,SID='',CNT={},PREP=0;const TRK={},HZ=60;
const NO=new Proxy({},{get:(t,k)=>k==='createLinearGradient'||k==='createRadialGradient'?()=>({addColorStop(){}}):k==='createPattern'?()=>({setTransform(){}}):k==='measureText'?()=>({width:1}):k==='getTransform'?()=>new DOMMatrix():k==='globalAlpha'?1:()=>{},set:()=>true});
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
// walk from x0 to x1: feet stay planted because the step phase comes from the distance covered. u = screen px per design unit
function go(T,a,b,x0,x1,u=1){const p=prog(T,a,b),e=.35*p+.65*ss(p),D=abs(x1-x0),n=max(.5,Math.round(D/(u*172)*2)/2),v=clamp((T-a)/.12)*clamp((b-T)/.2);return{x:lerp(x0,x1,e),ph:n*e,walk:T<a||T>b?0:ss(v),st:D/(n*4*u)}}
function resolve(o){const{x,y,s=1,dir=1}=o,w=o.walk||0,sn=sin(TAU*(o.ph||0))*w,fr=o.front,L=p=>[(p[0]-x)/s*dir,(p[1]-y)/s];
  const fa=(o.A&&o.A[2])||(o.A?[-.6,0,.6]:[-2.6,-3.1,-3.6]),fb=(o.B&&o.B[2])||(o.B?[-.6,0,.6]:[2.6,3.1,3.6]);
  const a=o.A?L(o.A):fr?[88,-126-24*sn]:[lerp(94,62,w)-54*sn,-122-9*abs(sn)],b=o.B?L(o.B):fr?[-92,-124+24*sn]:[lerp(-97,-58,w)+54*sn,-120-9*abs(sn)];
  const f=o.face||{};return{v:[a[0],a[1],mean(fa),b[0],b[1],mean(fb),f.lx||0,f.ly||0,f.b1||0,f.b2||0,o.ang||0,o.tilt||0,(o.item&&o.item.r||0)*dir],fa,fb}}
const tkey=o=>{const k=SID+'|'+(o.id??o.robe),i=CNT[k]=(CNT[k]||0)+1;return k+'#'+i};
function track(o,R){const k=tkey(o),n=Math.round((TT-SID_T0)*HZ),t=TRK[k]||(TRK[k]={sg:o.sg||.085,r:[]});t.r.push({n,v:R.v,x:o.x,y:o.y,s:max(.35,o.s||1),d:o.dir||1})}
let SID_T0=0;
function finish(){for(const k in TRK){const t=TRK[k],r=t.r,N=r.length;t.n0=r[0].n;t.at=new Map();let i=0;while(i<N){let j=i;while(j+1<N&&r[j+1].n===r[j].n+1)j++;
    for(let q=i+1;q<=j;q++)for(const m of[2,5,12]){while(r[q].v[m]-r[q-1].v[m]>Math.PI)r[q].v[m]-=TAU;while(r[q].v[m]-r[q-1].v[m]<-Math.PI)r[q].v[m]+=TAU}
    const sg=t.sg*HZ,W2=Math.ceil(sg*2.6),wt=[];for(let q=-W2;q<=W2;q++)wt.push(Math.exp(-q*q/(2*sg*sg)));
    let P=0,F=0,V=0,Y=0,G=0,U=0,ha=r[i].v[0],hv=0,hb=r[i].v[3],hw=0;const dt=1/HZ;
    for(let q=i;q<=j;q++){const o=new Array(13).fill(0);let S=0;for(let m=-W2;m<=W2;m++){const e=min(j,max(i,q+m)),g=wt[m+W2];S+=g;const v=r[e].v;for(let z=0;z<13;z++)o[z]+=v[z]*g}for(let z=0;z<13;z++)o[z]/=S;
      if(q>i){P+=clamp((r[q].x-r[q-1].x)/r[q].s*r[q].d,-60,60);Y+=clamp((r[q].y-r[q-1].y)/r[q].s,-60,60)}
      V+=(130*(P-F)-7.2*V)*dt;F+=V*dt;U+=(190*(Y-G)-11*U)*dt;G+=U*dt;hv+=(210*(o[0]-ha)-13*hv)*dt;ha+=hv*dt;hw+=(210*(o[3]-hb)-13*hw)*dt;hb+=hw*dt;
      t.at.set(r[q].n,{v:o,sw:clamp(F-P,-46,46),sq:clamp((G-Y)*.0011,-.09,.09),la:clamp((ha-o[0])*.014,-.75,.75),lb:clamp((hb-o[3])*.014,-.75,.75),seg:i})}
    i=j+1}t.r=null}}
function smooth(o,R){const t=TRK[tkey(o)];if(!t)return{v:R.v,sw:0,sq:0,la:0,lb:0};const f=(TT-SID_T0)*HZ,a=t.at.get(Math.floor(f+1e-3)),b=t.at.get(Math.ceil(f-1e-3)),A=a||b;if(!A)return{v:R.v,sw:0,sq:0,la:0,lb:0};if(!a||!b||a.seg!==b.seg||a===b)return A;const u=f-Math.floor(f+1e-3),l=(p,q)=>p+(q-p)*u;return{v:a.v.map((p,i)=>l(p,b.v[i])),sw:l(a.sw,b.sw),sq:l(a.sq,b.sq),la:l(a.la,b.la),lb:l(a.lb,b.lb)}}
function runShot(id,t0,fn,T){SID=id;SID_T0=t0;CNT={};fn(T-t0,T)}
function prepare(){const o=c,t=TT;DRY=1;setCtx(NO);const run=(id,a,b,fn)=>{for(let n=0;a+n/HZ<=b;n++){TT=a+n/HZ;runShot(id,a,fn,TT)}};SHOTS.forEach((s,i)=>run('s'+i,s[0],s[1]+.32,s[2]));INS.forEach((s,i)=>run('i'+i,s[0],s[1]+.03,s[2]));finish();DRY=0;PREP=1;TT=t;setCtx(o);lastPl=null}
