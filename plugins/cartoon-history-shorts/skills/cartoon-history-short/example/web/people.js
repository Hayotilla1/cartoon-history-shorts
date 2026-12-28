// the cast of this film: presets for peg()
function soldier(x,y,s,T,i,o={}){peg({id:'sol'+(o.n??i),x,y,s,robe:o.robe||'#8b3040',rs:o.rs||'#5a1f35',sash:'#d79a3c',trim:'#5a3a35',hat:'helm',ang:1.6,dir:o.dir||1,front:1,walk:o.march??1,ph:T*1.75+i*.06,A:[x+(o.dir||1)*66*s,y-250*s-9*s*abs(sin(TAU*(T*1.75+i*.06))),[-.2,.2]],item:{s:s*.95,r:.04,d:()=>spr('spear')},tilt:.02*sin(T*3+i),face:{lx:.3,lid:.3,m:'frown'},...o.over})}
const king=(o)=>peg({s:1.35,robe:'#2458b8',rs:'#17337e',sash:'#e8b04a',hat:'turban',beard:'#3a2430',ang:0,...o});
const lord=(o)=>peg({s:1.75,robe:'#7a2530',rs:'#451628',sash:'#3c2a33',trim:'#c98a3a',hat:'helm',beard:'#4a2a26',must:'#4a2a26',ang:2.4,...o});
const son=(o)=>peg({s:1.3,robe:'#a1263a',rs:'#611430',sash:'#2c2036',hat:'dark',must:'#221620',ang:2.2,...o});
const digger=(o)=>peg({s:1.3,robe:'#c9a875',rs:'#93754d',sash:'#7a4a35',trim:'#efe0bd',hat:'sun',must:'#6b4030',ang:-.5,...o});
const vizier=(o)=>peg({s:1.1,robe:'#7d3a63',rs:'#4d2148',sash:'#e0a03e',hat:'cap',ang:-1,...o});
const SW=(s,r)=>({s,r,dy:-8,d:()=>spr('sword')});
