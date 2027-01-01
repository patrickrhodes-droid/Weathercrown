'use strict';
// ================= TRICKIER ROOMS =================
// Layouts found by a search and checked by a solver: each can be done, and none can wall you in.
// Only the middle of a room is given. Its walls, doors, signs and prizes stay where they always were
const TRICKY={
 "hollowroot.f3": [
 "###############",
 "#..........p..#",
 "##..###.......#",
 "##............#",
 "#....#.....#..#",
 "O.......#..p..#",
 "#.x.x.#.#.....#",
 "#.....#.....#.#",
 "#...#.........#",
 "#######O#######"
 ],
 "hollowroot.c1": [
 "###############",
 "######......#.#",
 "######...##x..#",
 "#####O.#.#.x..#",
 "######.#p#....#",
 "######.#......#",
 "######........O",
 "######p...###.#",
 "#######.....###",
 "#######O#######"
 ],
 "tomb.r2": [
 "#######O#######",
 "#........W....#",
 "#.#...___#....#",
 "#.#...___...#.#",
 "#..###.px..x#.#",
 "#...........#.O",
 "#.......H..####",
 "#.....#.....#.#",
 "#.....H.......#",
 "#######O#######"
 ],
 "highloft.z3": [
 "###############",
 "#.....p......W#",
 "#........#....#",
 "#.####.#.#....#",
 "###....#...x..#",
 "O..x...#.x....O",
 "#.....#..p....#",
 "#....##.......#",
 "#....##p......#",
 "###############"
 ],
 "crypt.p2": [
 "#######T#######",
 "#..#..........#",
 "#..#.##..x....#",
 "#..#.x........#",
 "#p...#........#",
 "#......x......#",
 "#..........##.#",
 "#....p..#.....#",
 "#p.#....#..#..#",
 "###############"
 ],
 "keep.o2": [
 "#######O#######",
 "#W......###...#",
 "#...p.........#",
 "#.............#",
 "#...x....x..x##",
 "#...###......##",
 "#......#...p..#",
 "#......#.######",
 "#.....p..#....#",
 "#######O#######"
 ],
 "rimehold.p1": [
 "###############",
 "#.............#",
 "#W....###.....#",
 "####..........#",
 "#.........p.#.#",
 "O.###.......#.O",
 "#...I...#...#.#",
 "#.I..##.#....##",
 "#............p#",
 "###############"
 ],
 "rimehold.s3": [
 "#######O#######",
 "#............##",
 "#.I..#.#...##p#",
 "#....#......#.#",
 "#..........##.#",
 "#..##p........#",
 "#O.....#..#...#",
 "#.I.......#..##",
 "#.........#..W#",
 "###############"
 ],
 "tidehall.g4": [
 "###############",
 "#p###....##.W.#",
 "#........#....#",
 "#..I.###p.....#",
 "#.............#",
 "O.............#",
 "#.I....#I.....#",
 "#.............#",
 "#p...#.......##",
 "#######O#######"
 ],
 "rimehold.e1": [
 "#######O#######",
 "#.W.##........#",
 "#.....W.......#",
 "#.#...........#",
 "#...I.###.#...#",
 "O...........#.O",
 "#..#..#.......#",
 "#............##",
 "#.W..###p....W#",
 "###############"
 ],
 "cinderdeep.m4": [
 "#######O#######",
 "#..L.......L..#",
 "#.pL.x.#...L..#",
 "#LLL..x#...L..#",
 "#.........xL..#",
 "O...##.....L#.O",
 "#....x.....L..#",
 "####...#...L.p#",
 "#W#....#.#.L..#",
 "###############"
 ]
 };

{const room=(k)=>{const[a,b]=k.split('.');return MAPS[a].rooms.find(r=>r.id===b)},drop=(r,f)=>{if(r.x)r.x=r.x.filter(q=>!f(q[2],q[0],q[1]))},at=(r,...L)=>{r.x=(r.x||[]).concat(L)},row=(r,y,x,s)=>{const a=[...r.m[y]];[...s].forEach((c,i)=>a[x+i]=c);r.m[y]=a.join('')};
 for(const k in TRICKY){const r=room(k),G_=TRICKY[k],old=r.m.map(s=>[...s]);r.m=old.map((o,y)=>y<1||y>8?o.join(''):o.map((c,x)=>{if(x<1||x>13)return c;const n=G_[y][x];
   // whatever was written into the old plan, apart from walls, blocks, plates and pots, is kept
   if(r.e&&r.e[c]&&!'xIpH'.includes(c)&&!['plate','block','iceb','fblock','pillar'].includes(r.e[c].t))return c;if(k==='hollowroot.c1'&&x<6&&y<6)return c;return n==='W'||n==='O'?'.':n}).join(''))}
 // the coal sign would be bricked up where it was
 {const r=room('tomb.r2');for(const q of r.x)if(q[2].t==='way'){q[0]=13;q[1]=1}}
 {const r=room('cinderdeep.m4');for(const q of r.x)if(q[2].t==='way'){q[0]=3;q[1]=8}}
 {const r=room('rimehold.e1');drop(r,o=>o.t==='plate');const px=TRICKY['rimehold.e1'].map((l,y)=>[l.indexOf('p'),y]).find(q=>q[0]>0);r.m=r.m.map((l,y)=>y===px[1]?l.slice(0,px[0])+'.'+l.slice(px[0]+1):l);at(r,[px[0],px[1],{t:'plate',latch:1}]);for(const k in r.e)if(r.e[k].t==='torch')r.e[k].time=900;for(const q of r.x||[])if(q[2].t==='torch')q[2].time=900}
 // ---- light: seven plates, three eyes, one answer ----
 {const r=room('tomb.t2');drop(r,o=>['mirror','lens'].includes(o.t));const P_=[[3,4,1],[3,7,1],[3,1,1],[12,4,1],[10,4,1],[10,1,1],[12,7,0]];P_.forEach(([x,y,k],i)=>at(r,[x,y,{t:'mirror',k:[0,1,2,4,6].includes(i)?1-k:k}]));for(const[x,y]of[[1,4],[8,1],[5,1]])at(r,[x,y,{t:'lens'}]);r.m=r.m.map((s,y)=>y===1||y===8?s.replace(/o/g,'.'):s)}
 // ---- crystals that want striking in order. Somebody has kept a tally on the floor beside each ----
 {const r=room('hollowroot.g4');r.m=r.m.map(s=>s.replace(/K/g,'.'));at(r,[2,2,{t:'crys',o:2,ter:13}],[2,8,{t:'crys',o:0,ter:13}],[12,8,{t:'crys',o:1,ter:13}],[10,1,{t:'order'}],[6,1,{t:'tally',n:3}],[6,8,{t:'tally',n:1}],[9,8,{t:'tally',n:2}])}
 // ---- the year has an order: wind in spring, sun in summer, storms in autumn, frost in winter ----
 {const r=room('keep.a3'),O={gust:0,ember:1,storm:2,frost:3};for(const k in r.e)if(r.e[k].t==='crys')r.e[k].o=O[r.e[k].by[0]];for(const q of r.x||[])if(q[2].t==='crys')q[2].o=O[q[2].by[0]];at(r,[7,8,{t:'order'}])}
 // ---- the old Queen's day, which was not in the order you would expect ----
 {const r=room('keep.c4'),set=(x,y,o)=>{const c=r.m[y][x],e=r.e[c]&&r.e[c].t==='crys'?r.e[c]:(r.x.find(q=>q[0]===x&&q[1]===y&&q[2].t==='crys')||[])[2];e.o=o};set(15,2,0);set(15,18,1);set(24,10,2);set(6,10,3)}
 // ---- lamps with friends ----
 {const r=room('keep.o3');r.m=r.m.map((s,y)=>y===1?s.replace('#oo','#o.'):s);drop(r,()=>false);r.m=r.m.map((s,y)=>y===3||y===6?s.replace(/y/g,'.'):y===4?s.replace('N','.'):s);at(r,[11,2,{t:'knot',f:'kp2',on:'f:lm:keep:o3',wait:'Not while a single lamp is out'}]);const st=[0,1,1,1,1,1,1,1,0];st.forEach((v,i)=>at(r,[2+i%3*2,2+fl(i/3)*2,{t:'glow',i,v,n:[i-3,i+3,i%3?i-1:-1,i%3<2?i+1:-1]}]));at(r,[9,2,{t:'way',txt:'*The night watch.* Strike a lamp and it turns over, and so do its *neighbours*. The winch wants *all nine* alight.'}])}
 {const r=room('highloft.l3'),J=r.e.J;r.e=Object.assign({},r.e,{J:Object.assign({},J,{on:['coil','f:lm:highloft:l3']})});[0,1,1,1,0].forEach((v,i)=>at(r,[3+i*2,3,{t:'glow',i,v,n:[i-1,i+1]}]))}
 // ---- the works, with teeth that reach the walls ----
 {const r=room('keep.c1');drop(r,o=>o.t==='blade');for(const[x,y,to,ph]of[[5,2,[1,0],0],[5,4,[1,0],60],[5,3,[1,0],50],[5,6,[1,0],25],[3,1,[0,1],0],[10,1,[0,1],45]])at(r,[x,y,{t:'blade',to,per:12,ph}])}
 {const r=room('keep.r7');r.m=r.m.map((s,y)=>y===4||y===6?'#.............#':s);drop(r,o=>o.t==='blade'||o.t==='spikes');for(const k in r.e)if(['blade','spikes'].includes(r.e[k].t))r.m=r.m.map(s=>s.split(k).join('.'));for(let x=1;x<14;x++)at(r,[x,4,{t:'spikes',per:140,ph:x%2?0:45}],[x,6,{t:'spikes',per:140,ph:x%2?45:0}]);at(r,[2,3,{t:'blade',to:[1,0],per:12}],[2,7,{t:'blade',to:[1,0],per:12,ph:40}]);r.x=r.x.filter(q=>!(q[2].t==='spikes'&&r.x.some(z=>z[2].t==='way'&&z[0]===q[0]&&z[1]===q[1])))}
 {const r=room('cinderdeep.r7');at(r,[9,1,{t:'jet',dir:'down',len:6,per:170,dur:80,ph:85}],[13,1,{t:'jet',dir:'down',len:6,per:170,dur:80,ph:85}])}
}
// ---------- scratches on the floor ----------
class Tally extends Obj{constructor(s){super(s);this.flat=1}draw(g,cx,cy){const X=Math.round(this.x-cx),Y=Math.round(this.y-cy)-12,n=this.s.n;for(let i=0;i<n;i++){const x=X-n*2+i*5;g.fillStyle='rgba(20,12,30,.55)';g.fillRect(x+1,Y+1,2,9);g.fillStyle='#e8dcc0';g.fillRect(x,Y,2,9);g.fillRect(x+(i%2),Y+3,2,3)}}}
SPAWN.tally=s=>new Tally(s);
// ---------- a lamp that minds what its neighbours are doing ----------
class Glow extends Obj{constructor(s){super(s);this.solid=1;this.sh=8;this.sw=6;this.iw=14;this.verb='Strike';this.cd=0;this.gl=0;this.done=s.v?1:0;this.on=k=>{if(k==='foot'||k==='horse'||k==='frost')return false;this.hit();return true}}
 get fkey(){return'lm:'+G.map.id+':'+this.rid}get all(){return G.ents.filter(e=>e instanceof Glow&&e.rid===this.rid)}get light(){return this.done?34:10}
 interact(){this.hit()}hit(){if(this.cd>0||F(this.fkey))return;const A=this.all;for(const e of A)if(e===this||this.s.n.includes(e.s.i)){e.done=e.done?0:1;e.gl=14;e.cd=14;burst(e.x,e.y-14,6,e.done?PAL.brass:PAL.slate,{up:1})}Snd.fx(this.done?'switch':'no');if(A.every(e=>e.done)){setF(this.fkey);Snd.jingle('secret');shake(6);for(const e of A)puff(e.x,e.y-10,5)}}
 // walk out and they go back to how they were
 roomIn(){if(!F(this.fkey)){this.done=this.s.v?1:0;this.cd=0}}
 update(){this.t++;if(F(this.fkey))this.done=1;if(this.cd>0)this.cd--;if(this.gl>0)this.gl--}
 draw(g,cx,cy){const X=Math.round(this.x-cx),Y=Math.round(this.y-cy),B=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(X+x,Y+y,w,h)},d=this.done;shadow(g,X,Y,14);B(-5,-5,10,6,'#1d1428');B(-4,-4,8,4,'#6c7a98');B(-4,-4,8,1,'#b8c8e0');B(-2,-9,4,5,'#1d1428');B(-1,-9,2,5,'#a87c28');B(-7,-22,14,14,'#1d1428');B(-6,-21,12,12,d?'#c08418':'#2c3450');B(-5,-20,10,10,d?'#fce878':'#44506e');B(-4,-19,4,5,d?'#fffbe0':'#6c7a98');B(-7,-23,14,2,'#a87c28');B(-4,-25,8,2,'#dca438');if(d){const f=Math.sin(this.t*.16+this.s.i)*1;B(-1,-17+Math.round(f),3,5,'#fc8c24');B(0,-16+Math.round(f),1,3,'#fff')}if(this.gl>8)B(-7,-23,14,15,'rgba(255,255,255,.5)')}}
SPAWN.glow=s=>new Glow(s);

// ================= TRAPS REACH THE WALLS =================
// A spiked ball runs as far as there is floor, whatever its plan said. It stops short of a doorway, so nobody is hit for walking in
{const stop=new Set(['pillar','door','chest','way','torch','crys','coil','wheel','stairs','post','stake','sign','npc','knot','seal','tube']);
 const track=s=>{const m=G.map,r=m.rooms.find(q=>q.id===s.room);if(!r)return null;const dx=Math.sign(s.to[0]),dy=Math.sign(s.to[1]),X0=r.x/16,Y0=r.y/16,X1=X0+r.w/16-1,Y1=Y0+r.h/16-1,L=m.spawns.filter(e=>e.room===s.room&&stop.has(e.t));
  const mouth=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>{const u=x+i,v=y+j;if(u>X0&&u<X1&&v>Y0&&v<Y1)return false;const t=m.ter[v*m.w+u];return t!==TR.WALL&&t!==TR.VOID&&!m.sol[v*m.w+u]});
  const ok=(x,y)=>{if(x<=X0||y<=Y0||x>=X1||y>=Y1)return false;const k=y*m.w+x,t=m.ter[k];return t!==TR.WALL&&t!==TR.VOID&&!m.sol[k]&&!L.some(e=>e.tx===x&&e.ty===y||e.t==='stairs'&&Math.abs(e.tx-x)+Math.abs(e.ty-y)<2)&&!mouth(x,y)};
  const go=(a,b)=>{let x=s.tx,y=s.ty;while(ok(x+a,y+b)){x+=a;y+=b}return[x,y]};return[go(-dx,-dy),go(dx,dy)]};
 BladeT.prototype.lane=function(){const q=track(this.s);if(!q)return null;const[a,b]=q,n=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]));return n<2?null:{x:a[0]*16+8,y:a[1]*16+15,dx:(b[0]-a[0])*16,dy:(b[1]-a[1])*16,n}};
 const u0=BladeT.prototype.update;BladeT.prototype.update=function(){const s=this.s;if(!s.to)return u0.call(this);if(this.ln===undefined)this.ln=this.lane();const l=this.ln;if(!l)return u0.call(this);this.t++;
  // about a tile every eighth of a second, and no slowing down in the middle
  const d=Math.max(26,l.n*by3(11.5,7.8,6.4)),q=(G.t+(s.ph||0)/100*d*2)%(d*2),t=q<d?q/d:2-q/d,e=lerp(t,t*t*(3-2*t),.45);this.x=l.x+l.dx*e;this.y=l.y+l.dy*e;
  if(Math.abs(P.x-this.x)<11&&Math.abs(P.y-4-(this.y-7))<11&&P.z<9)P.hurt(2,this.x,this.y)};
 // spikes: quicker, and up for longer than they are down
 Object.defineProperty(Spikes.prototype,'up',{configurable:true,get(){const s=this.s;if(s.on)return!sigOn(s.on);const k=by3(1.05,.82,.7),p=(s.per||120)*k;return(G.t+(s.ph||0)*k)%p>=p*by3(.52,.42,.36)}});
 // fire and ice jets: all the way across, with less of a gap
 const j0=Jet.prototype.update;Jet.prototype.update=function(){if(!this.far){this.far=1;let n=0,x=this.s.tx,y=this.s.ty;for(let i=0;i<24;i++){x+=this.d[0];y+=this.d[1];const k=y*G.map.w+x,t=G.map.ter[k];if(t===undefined||t===TR.WALL||t===TR.VOID||G.map.sol[k])break;n++}this.len=Math.max(this.len,n)}j0.call(this)};
 Object.defineProperty(Jet.prototype,'up',{configurable:true,get(){const s=this.s,k=by3(1.1,.84,.72),p=(s.per||150)*k;return(G.t+(s.ph||0)*k)%p<(s.dur||70)*by3(1,1.02,1)}})}

// ================= LONGER TUNES =================
{const len=Object.getOwnPropertyDescriptor(Choir.prototype,'len').get,HARD={'hollowroot.g1':[4,5,6],'hollowroot.i3':[5,6,7],'highloft.l4':[5,6,7]};
 Object.defineProperty(Choir.prototype,'len',{configurable:true,get(){const h=HARD[G.map.id+'.'+this.rid];return h&&foeLv()?h[Math.min(this.r,h.length-1)]:len.call(this)}});
 // three verses for everybody, where there used to be two
 for(const k of['hollowroot.g1','hollowroot.i3']){const[a,b]=k.split('.'),r=MAPS[a].rooms.find(q=>q.id===b);for(const o of[...Object.values(r.e||{}),...(r.x||[]).map(q=>q[2])])if(o.t==='choir')o.n=o.n.concat(o.n.at(-1)+1)}}

// ================= SIGNS THAT KEEP IT TO THEMSELVES =================
// On Gentle they say what they always said. Otherwise you get the name of the room and a raised eyebrow
const HUSH={'tomb.t2':'*Three eyes.* All of them want waking, and she only left them *one window*.','tomb.t3':'*Two windows. Four eyes.* All at once. The builder never got it to work twice.','tomb.r2':'*She is through here.* She did not want to be disturbed by anybody who was not in good shape.',
 'hollowroot.f2':'*It only knows the one joke.*','hollowroot.g4':'*Somebody has been keeping count.*','hollowroot.g1':'*It hums. You hum it back.*','hollowroot.h1':'*What goes up.*',
 'cinderdeep.m3':'*Bellows.*','cinderdeep.m4':'*Some blocks are for keeping. Some are for losing.* Step outside and they all go back.','cinderdeep.n1':'*Powder store.* No naked flames. *No shy ones, either.*',
 'rimehold.p1':'*Nothing stops until something stops it.* If it is badly stuck, *melt it*, and start again.','rimehold.s3':'*No brakes.* If it is badly stuck, *melt it*, and start again.','rimehold.p3':'*Four fires.* The cold will not wait long, and nor will the wolves.','rimehold.q3':'*The old wardens believed in a well rounded education.*','rimehold.n1':'*You can not be on both sides of a bell.*','rimehold.p4':'*The winter garden.* Mind the plants.',
 'tidehall.c2':'*The Cold Table.*','tidehall.c4':'*The Races.* You go where the water goes.','tidehall.c7':'*Four bollards.* One of everything, please.','tidehall.g3':'*Both at once.*','tidehall.g4':'*Three blocks, no brakes.* If one is badly stuck, *melt it*, and start again.','tidehall.g6':'*The overflow.* Nobody walks up that.','tidehall.g7':'*The Tide Clock.* *Count.*','tidehall.c6':'*A float.* It goes where the tide goes.',
 'highloft.l2':'*Washing day.*','highloft.l3':'*The engine that keeps the lofts up.* Mostly asleep. The *pilot lights* are fussy about the company they keep.','highloft.l4':'*The Lamb Choir.* They know one hymn.','highloft.l6':'*The Wind Organ.* Three pipes, one breath.','highloft.t1':'*Rivers of wind.* Stairs down to the *kite shed*.','highloft.z3':'*They only go as far as you push them.* Walk out if you have made a mess.','highloft.z4':'*Four Winds.* Do not stop to read signs.',
 'keep.o1':'*Mind the weir.*','keep.o2':'*The coal hole.* Mind your back. Walk out if you have made a mess.','keep.o3':'*The night watch.* No lamp here does anything *by itself*.','keep.a2':'*The Long Gallery.* Six of them are watching you.','keep.a3':'*The Weather Room.* The Queens kept one of each, and they kept them *in order*. A year begins with a *breeze*.','keep.c1':'*The works.* Mind the teeth.','keep.c4':'*The old Queen kept her own hours.* She lunched at *twelve*, like anybody. But she took tea *before* breakfast, and she went to bed before *either*.',
 'crypt.p2':'*Parcels.* They are heavy, and they only go *forwards*. If you make a mess of it, *leave and come back*. So say we all.'};
// three signs whose full version had to change along with the room
const PLAIN={'hollowroot.g4':'*Pick it up. Throw it at something.* Do it in the right order, too: *count the scratches* on the floor beside each one. One, then two, then three.','tomb.t2':'*Hit the plates to turn them.* Light goes in one side and comes out of the other. All *three eyes* want waking, and you will need *every plate*.','cinderdeep.m4':'*Four blocks.* Two of them fill the ditch, and the other two go on the plates. Step outside and it all goes back, if you have made a mess of it.','keep.a3':'*The Weather Room.* *Red for fire. White for frost. Violet for storm. Green for wind.* Strike them in the order of the year: *wind* in spring, *fire* in summer, *storm* in autumn, *frost* in winter.','keep.c4':'*Lunch at twelve. Bed at six. Tea at three. Breakfast at nine.* The old Queen kept her own hours, and she kept them in *that order*. *Jump the hands.*','keep.o2':'*The coal hole.* Three blocks, three plates. Walk out if you have made a mess.','highloft.l3':"*The engine that keeps the lofts up.* *Storm* wakes the coils. The *pilot lights* each turn over their *neighbours* as well, and all five want lighting."};
{const w0=Way.prototype.interact;Way.prototype.interact=function(){const k=G.map.id+'.'+this.rid,t=foeLv()?HUSH[k]||PLAIN[k]:PLAIN[k];if(!t)return w0.call(this);Snd.fx('open');say('Waystone',t)};
 // the portraits stop telling on themselves, and you have to look at them
 const p0=Portrait.prototype.interact;Portrait.prototype.interact=function(){if(!foeLv())return p0.call(this);Snd.fx('open');say(this.s.n,this.s.txt.replace(/ (His|Her) eyes follow you.*$/,'').replace(/ He is looking .*$/,''))}}

