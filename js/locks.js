'use strict';
// ================= EACH DUNGEON ITS OWN KIND OF LOCK, AND TWO OR THREE FIGHTS THAT SHUT YOU IN =================
// Hollowroot: knots, and nothing else. Cinderdeep: real keys, and nothing else. Rimehold: bells. Tidehall: any three valves of four.
// The High Loft: machines. The Crown Keep: all of it. One round is a fight. The Last Watch is five
Object.assign(KNOTAT,{hr0:'just *west* of the way in',hr5:'*east* of here, past the floor that falls',rh0:'*east*, past the plate and the torches',td0:'*west*, over the long drop'});
const LR=k=>{const[a,b]=k.split('.');return MAPS[a].rooms.find(r=>r.id===b)};
// every thing in a room, wherever it was written down
const allOf=r=>{const L=[];r.m.forEach((l,y)=>[...l].forEach((c,x)=>{const e=(r.e||{})[c];if(e)L.push([x,y,e])}));return L.concat(r.x||[])};
// start a room again: new floor, and only what is worth keeping
const remake=(k,plan,keep,add)=>{const r=LR(k),old=allOf(r).filter(q=>['tale','portal','stairs','exit','torch',...(keep||[])].includes(q[2].t));r.m=plan;r.e={};r.brawl=0;r.x=old.filter(q=>plan[q[1]]&&!'#_~l'.includes(plan[q[1]][q[0]])&&!add.some(a=>a[0]===q[0]&&a[1]===q[1])).concat(add);return r};
const drop_=(k,...ts)=>{const r=LR(k);for(const c in r.e)if(ts.includes(r.e[c].t)){r.m=r.m.map(l=>l.split(c).join('.'));delete r.e[c]}r.x=(r.x||[]).filter(q=>!ts.includes(q[2].t));r.brawl=0;return r};
const more=(k,...L)=>{const r=LR(k);r.x=(r.x||[]).concat(L);return r},swap=(k,f)=>{const r=LR(k);for(const c in r.e){const q=f(r.e[c]);if(q)r.e[c]=q}r.x=(r.x||[]).map(q=>{const e=f(q[2]);return e?[q[0],q[1],e]:q});return r};
const waves=(k,...w)=>swap(k,e=>e.t==='horde'?{t:'horde',w}:null),W_O=k=>'f:wo:'+k.replace('.',':'),DR=(x,y,on)=>[x,y,{t:'door',k:'shut',on}],FOE=(x,y,t,o)=>[x,y,Object.assign({t},o)];
const KN=(x,y,f,on,wait)=>[x,y,Object.assign({t:'knot',f},on?{on}:{},wait?{wait}:{})];
const BARE=['#.............#','#.............#','#.............#','#.............#','#.............#','#.............#','#.............#','#.............#'];
const WALL='###############';

// ---------- the Hollowroot: cut the knots ----------
swap('hollowroot.a2',e=>e.t==='chest'&&e.it==='key'?{t:'knot',f:'hr0',on:'clear'}:null);swap('hollowroot.a1',e=>e.t==='door'&&e.k==='lock'?{t:'door',k:'shut',on:['f:hr0'],nu:1}:null);
swap('hollowroot.b5',e=>e.t==='chest'&&e.it==='key'?{t:'knot',f:'hr5'}:null);swap('hollowroot.b2',e=>e.t==='door'&&e.k==='lock'?{t:'door',k:'shut',on:['f:hr5'],nu:1}:null);
swap('hollowroot.a4',e=>e.t==='chest'?{t:'chest',it:'coin100'}:null);swap('hollowroot.c2',e=>e.t==='door'&&e.k==='boss'?{t:'door',k:'shut',on:['f:hr3','f:hr4'],nu:1}:null);
drop_('hollowroot.c3','door');drop_('hollowroot.f1','horde','door');more('hollowroot.f1',FOE(5,4,'gloop'),FOE(9,4,'gloop'),FOE(7,7,'bat'));
drop_('hollowroot.g2','horde','door');more('hollowroot.g2',FOE(5,2,'thistle'),FOE(9,2,'thistle'),FOE(7,6,'spitter'));
drop_('hollowroot.h5','horde');more('hollowroot.h5',FOE(12,4,'shroom'),FOE(15,6,'thistle'),FOE(20,3,'shroom'));
waves('hollowroot.g6',['thistle','gloop','gloop','bat']);
remake('hollowroot.f3',[WALL,'#oo.........oo#','#.............#','#.............#','#.............#','..............#','#.............#','#.............#','#o...........o#','#######.#######'],[],[[3,2,{t:'once',at:[3,2],g:['xxxx..xx','xx.x.xxx','xx.xxx.x','xx.....x','xx....xx']}],DR(7,9,W_O('hollowroot.f3'))]);
remake('hollowroot.f5',[WALL,...BARE.slice(0,4),'#..............',...BARE.slice(0,3),WALL],[],[[7,5,{t:'conga',stumps:[[4,3],[10,3],[4,7],[10,7]],out:[7,3],was:['hd:hollowroot:f5','hr1']}],...[[4,3],[10,3],[4,7],[10,7]].map(([x,y])=>[x,y,{t:'pillar'}]),KN(7,1,'hr1',W_O('hollowroot.f5'),'It is too sad to let go. It misses its grubs')]);
remake('hollowroot.i3',[WALL,...BARE.slice(0,4),'..............#',...BARE.slice(0,3),WALL],[],[[2,5,{t:'darkf',at:[4,1],w:7,h:8,was:['hrch2','hr4']}],KN(12,5,'hr4',W_O('hollowroot.i3'),'Not from that side')]);
MAPS.hollowroot.knots={sets:[['hr0'],['hr5'],['hr1','hr2'],['hr3','hr4']],one:'One knot lets go.',all:'The roots let go of something, not far off.'};

// ---------- Cinderdeep: find the keys ----------
{const I0=itemIcon;itemIcon=it=>it.startsWith('sig:')?icon('key'):I0(it);const G0=getItem;getItem=function(it,s){if(!it.startsWith('sig:'))return G0(it,s);const f=it.slice(4);setF(f);Snd.jingle('item');P.st='get';P.tm=0;P.getIcon=icon('key');G.lock++;const n=['cd1','cd2'].filter(q=>F(q)).length;toast(n>1?'Both gate keys. The great gate will open now':'A gate key. There is one more',200);later(56,()=>{G.lock--;P.st='idle'})};
 // somebody who had the key already does not get it twice
 const c0=SPAWN.chest;SPAWN.chest=s=>s.it&&s.it.startsWith('sig:')&&F(s.it.slice(4))||s.it==='bkey'&&s.nk&&S.bkeys[G.map.id]?c0(Object.assign({},s,{it:'coin50'})):c0(s)}
swap('cinderdeep.m6',e=>e.t==='knot'?{t:'chest',it:'sig:cd1',big:1,on:e.on}:null);
swap('cinderdeep.n5',e=>e.t==='knot'?{t:'chest',it:'bkey',big:1,on:'clear',nk:1}:null);waves('cinderdeep.n5',['imp','rattler','beetle','bat:red','imp']);
swap('cinderdeep.r7',e=>e.t==='chest'?{t:'chest',it:'coin100'}:null);
drop_('cinderdeep.n2','horde','door');more('cinderdeep.n2',FOE(5,5,'beetle'),FOE(9,3,'rattler'),FOE(10,7,'rattler'));
remake('cinderdeep.m1',[WALL,...BARE.slice(0,4),'#..............',...BARE.slice(0,3),WALL],[],[[3,5,{t:'slagw',was:['hd:cinderdeep:m1']}],DR(14,5,W_O('cinderdeep.m1'))]);
remake('cinderdeep.m8',[WALL,...BARE.slice(0,4),'#..............',...BARE.slice(0,3),WALL],[],[[7,6,{t:'slag',out:[7,4],was:['hd:cinderdeep:m8','cd2']}],[7,2,{t:'chest',it:'sig:cd2',big:1,on:W_O('cinderdeep.m8')}],[11,2,{t:'chest',it:'crumb',on:W_O('cinderdeep.m8')}]]);

// ---------- Rimehold: ring the bells ----------
swap('rimehold.e1',e=>e.t==='chest'&&e.it==='key'?{t:'knot',f:'rh0',on:'plate',wait:'It is frozen stiff. Something in here wants weight on it'}:null);swap('rimehold.w1',e=>e.t==='door'&&e.k==='lock'?{t:'door',k:'shut',on:['f:rh0'],nu:1}:null);
swap('rimehold.n2',e=>e.t==='chest'?{t:'chest',it:'coin200'}:null);swap('rimehold.n1',e=>e.t==='door'&&e.k==='boss'?{t:'door',k:'shut',on:['f:rh3','f:rh4'],nu:1}:null);
drop_('rimehold.q1','horde','door');more('rimehold.q1',FOE(9,2,'wolf'),FOE(11,7,'wolf'),FOE(5,7,'gloop',{v:'ice'}));
drop_('rimehold.p3','horde');swap('rimehold.p3',e=>e.t==='door'?{t:'door',k:'shut',on:'torch'}:null);more('rimehold.p3',FOE(5,3,'wolf'),FOE(9,7,'wolf'),FOE(7,2,'wisp'));
waves('rimehold.q4',['wolf','wolf','raider','wisp']);
drop_('rimehold.s4','wolf','raider','gloop','wisp');swap('rimehold.s4',e=>e.t==='knot'?{t:'knot',f:'rh4',on:W_O('rimehold.s4'),wait:'You have not come down the slide'}:null);more('rimehold.s4',[8,4,{t:'slide',out:[24,5],was:['rh4']}]);
remake('rimehold.p1',[WALL,...BARE.slice(0,4),'...............',...BARE.slice(0,3),WALL],[],[[7,8,{t:'panes'}],...[2,4,7].flatMap(y=>[4,6,8,10].map(x=>[x,y,{t:'pane'}])),DR(14,5,W_O('rimehold.p1'))]);
MAPS.rimehold.knots={sets:[['rh0'],['rh1','rh2'],['rh3','rh4']],one:'A frost bell rings.',all:'The ringing carries.'};

// ---------- the Tidehall: any three will do ----------
remake('tidehall.s1',['#######.#######','#.............#','#_____________#','#_____________#','#_____________#','#_____________#','#_____________#','#_____________#','#.............#',WALL],[],[[7,8,{t:'knot',f:'td0'}],...[[2,2,8,150,0],[5,2,8,150,0],[12,3,-9,170,20],[9,3,-9,170,20],[2,4,9,130,60],[12,5,-9,150,10],[8,5,-7,150,10],[2,6,9,120,40],[12,7,-9,170,70],[9,7,-7,170,70]].map(([x,y,d,per,ph])=>[x,y,{t:'plat',to:[d,0],per,ph}])]);
swap('tidehall.can',e=>e.t==='door'&&e.k==='lock'?{t:'door',k:'shut',on:['f:td0'],nu:1}:e.t==='door'?{t:'door',k:'shut',on:['n1:td1,td2'],nu:1}:null);
swap('tidehall.nw',e=>e.t==='chest'&&e.it==='bkey'?{t:'chest',it:'coin200'}:null);swap('tidehall.n',e=>e.t==='door'&&e.k==='boss'?{t:'door',k:'shut',on:['n3:td1,td2,td3,td4'],nu:1}:null);
remake('tidehall.g5',[WALL,...BARE.slice(0,4),'...............',...BARE.slice(0,3),WALL],[],[[7,6,{t:'keeper',out:[7,3],was:['hd:tidehall:g5','td2']}],KN(7,1,'td2',W_O('tidehall.g5'),'The crab will not have it until he has had his game')]);
waves('tidehall.c8',['crab','cowl','crab','raider','jelly']);
MAPS.tidehall.knots={need:3,sets:[['td0'],['td1','td2','td3','td4']],one:'The valve turns, and something large drains.',all:'That is enough of them. The great door has stopped holding back the sea.'};

// ---------- the High Loft ----------
remake('highloft.l4',[WALL,...BARE.slice(0,4),'#..............',...BARE.slice(0,3),'#######.#######'],[],[[7,5,{t:'starl',was:['lc1']}],DR(14,5,W_O('highloft.l4'))]);
remake('highloft.z3',[WALL,...BARE.slice(0,4),'...............',...BARE.slice(0,3),WALL],[],[[9,5,{t:'flap',out:[3,5]}],DR(0,5,W_O('highloft.z3'))]);

// ---------- the Crown Keep ----------
drop_('keep.r1','door');
remake('keep.o2',['#######.#######','#.............#','#.##.#.#.#.##.#','#.#..#...#..#.#','#...##.#.##...#','#.#....#....#.#','#.#.##.#.##.#.#','#......#......#','#.##.#...#.##.#','#######.#######'],[],[[7,1,{t:'night'}],DR(7,9,W_O('keep.o2'))]);
drop_('keep.r6','guard','cowl');more('keep.r6',[7,5,{t:'horde',w:[['guard','guard'],['cowl','cowl','rattler'],['lancer','lancer','bat'],['guard','cowl','cowl','lancer'],['lancer','guard','guard','cowl','cowl']]}]);

// ---------- what Vane says, in the rooms that are not what they were ----------
for(const k of['hollowroot.f5','cinderdeep.m1','cinderdeep.m8','tidehall.g5','highloft.l4','highloft.z3','keep.o2','rimehold.s4','tidehall.s1'])delete(NUDGE[k.split('.')[0]]||{})[k.split('.')[1]];
Object.assign(NUDGE.hollowroot,{f3:'Every leaf lights up *once*. So: all of them, in one go, and never the same one *twice*. Start at a *dead end*.',i3:'It shows you the way when you stand in front of it. Walk *off* and come back, and it shows you again.'});
Object.assign(NUDGE.rimehold,{p1:'They come in *pairs*. Look at two at a time, and remember where you saw it.',p3:'Four fires, and the cold blows them out. Look for the quickest way *round*.'});
Object.assign(NUDGE.tidehall,{can:'There are four valves. The great door only wants *three*. So you may leave out the one you like least.'});
NUDGE.cinderdeep.cav='Two keys open that gate, and both of them are *underneath* us.';NUDGE.keep.o3=NUDGE.keep.o3;

// ================= RAIDERS AND BOARS: a third less of them, and a bit more about them =================
for(const t of['raider','boar']){const s0=SPAWN[t];SPAWN[t]=s=>{const e=s0(s);if(!e||s.t==='bounty'||s.t==='named')return e;e.hp*=.66;e.maxhp=e.hp;const a0=e.ai;e.ai=function(){if(this.cd>0&&G.t%3===0)this.cd--;return a0.call(this)};return e}}
