// The cast. Give every person a fixed look: robe (light), rs (shadow), sash, trim, hat, beard, must.
// hats: turban, cap, helm, king, dark, sun, hood, or null. New hats are drawn in cast.js next to the others.
const king=o=>peg({s:1.35,robe:'#2458b8',rs:'#17337e',sash:'#e8b04a',hat:'turban',beard:'#3a2430',ang:0,...o});
const guard=(x,y,s,o)=>peg({id:'g'+(o.n||0),x,y,s,robe:'#8b3040',rs:'#5a1f35',sash:'#d79a3c',trim:'#5a3a35',hat:'helm',...o});
const SW=(s,r)=>({s,r,dy:-8,d:()=>spr('sword')});
