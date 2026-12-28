// Tiny 2D cartoon engine: everything is a pure function of time.
const W=1080,H=1920,INK='#2b1826';
let c; const setCtx=x=>{c=x};
const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max;
const clamp=(x,a=0,b=1)=>max(a,min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const prog=(t,a,b)=>clamp((t-a)/(b-a));
const ss=x=>x*x*(3-2*x);
const ease=(t,a,b)=>ss(prog(t,a,b));
const out=(t,a,b)=>1-Math.pow(1-prog(t,a,b),3);
const back=(t,a,b)=>{const x=prog(t,a,b)-1,s=2.2;return prog(t,a,b)<=0?0:x*x*((s+1)*x+s)+1};
const spring=(t,a,f=3,d=5)=>t<a?0:1-Math.exp(-d*(t-a))*cos(TAU*f*(t-a));
const rnd=i=>{const x=sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const blink=(t,s=0)=>{const p=(t+s*1.37)%3.1;return p<.13?sin(p/.13*Math.PI):0};
const shake=(t,a,amp,d=.35)=>t<a||t>a+d?[0,0]:[amp*(1-(t-a)/d)*sin((t-a)*95),amp*(1-(t-a)/d)*cos((t-a)*77)];
function P(d){return new Path2D(d)}
function ell(x,y,rx,ry=rx,r=0){const p=new Path2D();p.ellipse(x,y,max(.1,rx),max(.1,ry),r,0,TAU);return p}
function rr(x,y,w,h,r=10){const p=new Path2D();p.roundRect(x,y,w,h,r);return p}
function poly(a){const p=new Path2D();a.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p}
// fill + soft two-tone shade (light from upper left) + ink line
function line(pts,w,col,cap='round'){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=w;c.lineCap=cap;c.lineJoin='round';c.stroke()}
function curve(d,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(P(d))}
function at(x,y,s,r,fn,sy){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,sy??s);fn();c.restore()}
function text(s,x,y,size,col,o={}){c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);c.font=`${size}px ${o.font||'Cap'}`;c.textAlign=o.align||'center';c.textBaseline='middle';if(o.stroke){c.strokeStyle=o.stroke;c.lineWidth=o.sw||10;c.lineJoin='round';c.strokeText(s,0,0)}c.fillStyle=col;c.fillText(s,0,0);c.restore()}
function cam(x=540,y=960,z=1,r=0){c.translate(540,960);c.rotate(r);c.scale(z,z);c.translate(-x,-y)}
function layer(cm,par,fn){c.save();c.translate(540,960);c.rotate(cm.r||0);const z=1+(cm.z-1)*lerp(.55,1,par);c.scale(z,z);c.translate(-(540+(cm.x-540)*par),-(960+(cm.y-960)*par));fn();c.restore()}
function limb(ax,ay,bx,by,cx,cy,w,col,lw=7){const d=`M${ax} ${ay}Q${bx} ${by} ${cx} ${cy}`;curve(d,w+lw*2,INK);curve(d,w,col)}
function ik(ax,ay,bx,by,l1,l2,f=1){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||1;const m=(l1+l2)*.995;if(d>m){dx*=m/d;dy*=m/d;d=m}
  const a=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),b=Math.atan2(dy,dx)+a*f;
  // control point pushed past the elbow so the quadratic reads as a bent arm
  const ex=ax+cos(b)*l1,ey=ay+sin(b)*l1,mx=ax+dx/2,my=ay+dy/2;return{ex:mx+(ex-mx)*1.7,ey:my+(ey-my)*1.7,hx:ax+dx,hy:ay+dy}}
const rot=(x,y,a,ox=0,oy=0)=>{const s=sin(a),k=cos(a);x-=ox;y-=oy;return[ox+x*k-y*s,oy+x*s+y*k]};

function clouds(t,y=380,col='#fff8ea',a=.85){c.globalAlpha=a;c.fillStyle=col;const q=new Path2D();for(let i=0;i<4;i++){const x=((i*470+t*16)%1900)-350,Y=y+rnd(i)*280,s=.7+rnd(i+9)*.7;for(const[dx,dy,r]of[[0,0,60],[70,-26,75],[150,-8,62],[215,14,42],[-60,16,40]])q.addPath(ell(x+dx*s,Y+dy*s,r*s,r*s*.72))}c.fill(q);c.globalAlpha=1}
