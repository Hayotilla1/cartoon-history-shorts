# Engine
Scenes are functions of time on a 1080x1920 canvas (any output size). Same time, same picture: no state, use `rnd(i)` instead of `Math.random()`.

## Timeline (`runner.js`)
- `shot(words|0, 'cut'|'fade'|'slow'|'whip', (t,T,D)=>{...}, punches)`: starts on those words. `t` seconds in the shot, `T` in the film, `D` length. `T0=T-t`.
- `cue('words')` / `cue('words',true)`: when they start / end; searches forward from the previous shot, so call it **just before** the `shot(...)` it belongs to.
- punches: `[[time, zoom, x, y, roll], ...]`; zoom 1 resets. `seal(tail)` ends the film.

## Time helpers (`lib.js`)
`prog(T,a,b)` 0..1 linear, `ease` smooth, `out` fast start, `back` overshoot, `pop(T,a,len)` pop-in, `spring`, `shake(T,a,amp,len)` -> [x,y], `blink(T,seed)`, `K(T,[time,x,y,zoom,roll],...)` camera keys, `lerp`, `clamp`, `rnd(i)`.

## Painting
`plate('name',cam,blur 0|1|2)` background; `actors(cam, LIGHT, ()=>{...})` people lit by `NIGHT, DUSK, HALL, RUIN, DAY` or `[left,right]` colours; `cmv(cam,fn)` anything fixed to the scene. Order: plate, actors, effects, `motes(T,n,colour)` (dust, also draws the blurred foreground), `vig(a)`.
`glow, spark, dust(x,y,secondsSince,{n,r,spread,rise,life,col}), star, tag, text(s,x,y,size,colour,{font:'Cap',stroke:INK,sw})`, `at(x,y,scale,angle,fn)`, `shape(path,fill,{shade,lw})`, `line`, `curve`, `soft` (blurred stroke), paths `P('M..'), ell, rr, poly`. Colours: `lg` / `rg` gradients.

## People (`cast.js`): `peg({...})`
`x,y` = floor point between the feet, `s` = size (1 is about 480 px tall without hat). Shoulders are at y-258*s, head centre y-382*s.
- look: `robe, rs, sash, trim, hat, beard, must, glass, sweat`. Set `id` when several share a robe.
- hands: `A:[x,y,[finger angles],length]` right, `B` left, in scene pixels; leave out for a natural hang or walk swing. `Af:1` right arm in front. Finger angle 0 is up. Reach is about 190*s from the shoulder.
- `item:{s,r,dx,dy,d:()=>spr('sword')}` is held in the right hand.
- `face:{lx,ly gaze -1..1, lid 0..1, wink, m:'smirk'|'flat'|'frown'|'talk'|'o', k mouth size, b1,b2 brow height, big eyes}`, `ang` brow anger (-1.5 worried .. 2.4 furious), `tilt`, `bob`, `dir:-1` faces left, `sx` paper turn.
- European clothes: `fit:'frock'` coat, waistcoat, breeches and stockings with `vest`, `br` (breeches), `trim`; `apron:1` for a craftsman; `wool:'#7a4526'` own hair with a ponytail (change it to age someone); `hat:'wig'|'kingwig'|'tricorn'|'bandana'`. Ready people: `example-harrison/web/people.js`.
- more faces: `face:{laugh:1}` squeezed eyes with tears, `face:{dizzy:1,m:'sick'}` with `sick:1` green skin, `red:1` furious skin.
- walking: `...go(T,from,to,x0,x1,s)` gives x, step phase and stride with planted feet; `front:1, walk:1, ph:T*1.7` marches on the spot.
Hands, gaze and tilt are smoothed over time and cloth follows by itself: just set the targets, sudden changes become natural moves. Fast shaking of a hand above 3 per second is damped.
New hats and clothes: add a branch in `peg` beside the existing ones, use `fab(path, colour, {x0,x1,y0,y1,over})` for lit cloth.

## 3D (`g3.js`)
- `g3({show,pos,look,fov,roll,ink,tint:[r,g,b],at,rot,s})` draws over the current picture. `V(T,[time,px,py,pz,lx,ly,lz,fov],...)` camera keys. `G3.project(x,y,z)` -> [x,y,pixels per unit]; `in3(x,y,z,height,(x,y,s)=>king({x,y,s}))` puts a person into the 3D scene.
- new object: `G3.prop('name',(g,tools)=>{...},(g,o)=>{...update})` in `props.js`. Tools: `T` three.js, `M(geometry,material,group)`, `mat(colour,map,{roughness})`, `metal(colour,roughness)`, `gem`, `wood`, `steel()`, `cyl(g,r0,r1,h,y,m)`, `ring(g,r,thick,y,m)`, `ext(g,shape,depth,bevel,m)`, `tex(w,h,draw)`, `weather`, `fbm`.
- ready objects: `G3.use('name',...)` in `props.js` takes them from `shelf.js`, where the first lines list all names and options: ship, a living `sea` with up to four ships and rocks, brass sea clock, pocket watch, watch works, pendulum clock, gears, a bending bar, the Earth with an arc between two places, burger, gold chest.
- as a sprite in 2D scenes: `SP.name=G3.sprite('name',{view,cy,rot})`, then `spr('name')`. Built in: sword, spear, helm, crown, jewel, shovel, lantern, castle, star, stardim, astro, alidade, brick; full models `crown, tele, wheel`; the set `obs` (tower with the buried arc: `build` 0..1, `crumble` seconds, `grass`).

## Sound (`audio.py` + `sounds.py`)
`S(sound,time,gain)`. Sounds: `w(len)` whoosh, `pop() chime(hz) thunk(hz) hit(t) heart() riser(len) rumble(len) swordring() clank() slide(a,b,len) boing() tick(hz) step() steps(a,b,n) bed(a,b,lo,hi,g) crick(a,b) fire(a,b)`; wrap harsh ones in `soft(x,hz)`. `rec('storm',2,5,fadeIn,fadeOut,level)` cuts seconds 2-5 from `audio/storm.mp3`. `at('words')` moves on to a shot, `cue('words')` finds a word after it.

## If something breaks
- `cue not found`: the words differ from `script.txt`, or the cue comes before the previous shot's words.
- hand floats away: the target is out of reach, or `s` goes to 0 while the hand target stays absolute (multiply the offset by the same factor).
- everything slow: `doctor` shows software rendering; close other programs, use `--draft`, or give it more memory: every worker is a browser of about 1.5 GB (`--workers 4`).
