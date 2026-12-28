// John Harrison ages through the film: pass wool (hair colour)
const john=o=>peg({id:'john',s:1.35,fit:'frock',robe:'#9a5b2e',rs:'#5f331c',trim:'#c98d4a',vest:'#e9dcc0',br:'#6b5a48',apron:1,wool:'#7a4526',hat:null,ang:-.5,...o});
const LORD=[{robe:'#7a1f33',trim:'#e0b04a',vest:'#f0e2c0',br:'#3a2a36'},{robe:'#2e3d6b',trim:'#d8c48a',vest:'#d9c6a0',br:'#c9bda0'},{robe:'#3c5a45',trim:'#e0b04a',vest:'#e8d8b0',br:'#4a3a30'},{robe:'#54365f',trim:'#d9b96a',vest:'#efe0c4',br:'#33283a'}];
const lord=(i,o)=>peg({id:'lord'+i,s:1.25,fit:'frock',rs:'#2b1826',hat:'wig',...LORD[i%4],...o});
const captain=o=>peg({id:'cap',s:1.35,fit:'frock',robe:'#22356e',rs:'#131f45',trim:'#e6b445',vest:'#f3ead6',br:'#f0e8d8',hat:'tricorn',wool:'#8a5a34',ang:-.3,...o});
const officer=(i,o)=>peg({id:'off'+i,s:1.2,fit:'frock',robe:'#2b4a86',rs:'#1a2c55',trim:'#d9c07a',vest:'#efe6d0',br:'#e6dcc8',hat:'tricorn',wool:['#3a2a26','#c98d4a'][i%2],...o});
const sailor=(i,o)=>peg({id:'sail'+i,s:1.1,robe:'#e9e1d2',rs:'#a99c88',sash:'#2f4c86',trim:'#2f4c86',hat:'bandana',...o});
const royal=o=>peg({id:'king',s:1.5,fit:'frock',robe:'#b3202f',rs:'#6b1020',trim:'#f2c14e',vest:'#fff3d6',br:'#f4ead2',hat:'kingwig',ang:-.2,...o});
