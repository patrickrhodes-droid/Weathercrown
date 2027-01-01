'use strict';
// ================= THINGS WORTH HITTING =================
// There used to be one blue crystal for everything. Now each place has its own thing to strike, and the ones that wanted a particular
// kind of blow are things that kind of blow would really work on
const TELL={hollowroot:['bud','buds','open'],cinderdeep:['gong','gongs','ringing'],rimehold:['ice lamp','ice lamps','lit'],tidehall:['ship\'s bell','ship\'s bells','ringing'],highloft:['wind chime','wind chimes','ringing'],keep:['clock bell','clock bells','ringing'],crypt:['desk bell','desk bells','ringing']};
const tellOf=s=>s.jar?'jar':s.by&&s.by[0]==='bomb'?'boulder':TELL[G.map.id]?G.map.id:null;
const TELLW={jar:['weather jar','weather jars','awake'],boulder:['chained boulder','chained boulders','blown','*Poppers* see to boulders.']};
{const A=(w,h,f)=>[0,1].map(on=>{let c;return()=>c||(c=pix(w,h,p=>{f(p,on);p.outline(INK)}).cv())});
 const gold=on=>on?R('a06c18 dca438 fce088 fffbe0'):R('5c4420 8c6c30 b89448 d8bc78');
 const bell=(p,x,y,on)=>{const c=gold(on);for(let j=0;j<10;j++){const w=j<2?2+j:j<7?3.4+j*.35:5.6+(j-7)*.9;for(let i=-Math.round(w);i<=Math.round(w);i++)p.set(x+i,y+j,c[clamp(fl(2.2-i/w*1.4-(j>7?.8:0)),0,3)])}p.ell(x,y+10.5,1.6,1.3,c[0])};
 const ART={
 hollowroot:A(22,28,(p,on)=>{const g=PAL.leaf,f=on?R('b84c18 f08c30 fcc85c fff4b8'):R('3c6c34 5c9848 88c060 b4e080');p.line(11,27,11,13,g[0]);p.line(10,27,10,14,g[2]);p.ell(6,22,4,2,g);p.ell(16,24,4,2,g);if(on){for(let i=0;i<6;i++){const a=i/6*TAU+.3;p.ell(11+Math.cos(a)*5.4,9+Math.sin(a)*4.6,3.6,3,f)}p.ell(11,9,3,2.6,f[3])}else{p.ell(11,9,4.6,7,f);p.line(11,3,11,14,f[0]);p.line(8,6,8,13,f[3]);p.ell(11,15.5,4,1.6,g)}}),
 cinderdeep:A(28,30,(p,on)=>{const w=PAL.brown,c=gold(on);p.rect(2,3,3,26,w[1]);p.rect(23,3,3,26,w[1]);p.rect(2,3,1,26,w[3]);p.rect(23,3,1,26,w[3]);p.rect(1,2,26,3,w[2]);p.rect(1,2,26,1,w[3]);p.line(9,5,10,9,c[0]);p.line(19,5,18,9,c[0]);p.ell(14,16,8,8,c);p.ell(14,16,4,4,c[on?3:1]);p.ell(14,16,2,2,c[on?2:0])}),
 rimehold:A(20,30,(p,on)=>{const s=PAL.steel,i=on?R('e08828 fcc860 fff0b0 ffffff'):R('3c68a8 6ca4d8 a8d8f4 e8faff');p.rect(9,24,3,5,s[1]);p.ell(10,28,6,1.8,s);p.rect(4,5,12,2,s[2]);p.ell(10,3.5,2.4,2,s);for(let y=7;y<23;y++)for(let x=4;x<16;x++){const d=(x-10)/6;p.set(x,y,i[clamp(fl(2.4-d*1.3-(y-7)*.05+((x*3+y*2)%9===0?1:0)),0,3)])}p.rect(4,22,12,2,s[1]);p.rect(3,6,1,17,s[2]);p.rect(16,6,1,17,s[0]);p.rect(9,7,1,15,s[1])}),
 tidehall:A(22,32,(p,on)=>{const w=PAL.brown;p.rect(3,2,3,29,w[1]);p.rect(3,2,1,29,w[3]);p.rect(3,2,15,3,w[2]);p.rect(3,2,15,1,w[3]);p.line(6,11,12,5,w[1]);p.rect(14,5,1,4,PAL.steel[2]);bell(p,14,8,on);p.line(14,20,14,25,PAL.cream[1]);p.ell(4,30,4,1.8,w)}),
 highloft:A(26,30,(p,on)=>{const c=on?['#fc8ca4','#fce088','#8cf0b4','#8cd0fc','#d4a8fc']:['#98a4bc','#a8b4cc','#98a4bc','#a8b4cc','#98a4bc'];p.rect(12,23,3,6,PAL.brown[1]);p.ell(13,28,6,1.8,PAL.brown);p.rect(1,2,24,3,PAL.brown[2]);p.rect(1,2,24,1,PAL.brown[3]);p.rect(12,5,2,19,PAL.brown[1]);[2,7,16,21].forEach((x,i)=>{const L=[16,12,11,15][i];p.rect(x+1,5,1,3,PAL.cream[1]);p.rect(x,8,3,L,c[i]);p.rect(x,8,1,L,'#ffffff')});p.ell(13,13,2.6,2.6,on?c[4]:PAL.steel)}),
 keep:A(22,30,(p,on)=>{const s=PAL.steel;p.rect(5,23,12,6,s[1]);p.rect(5,23,12,1,s[3]);p.rect(3,27,16,2,s[0]);p.rect(3,4,2,20,s[2]);p.rect(17,4,2,20,s[0]);p.rect(3,3,16,2,s[2]);bell(p,11,7,on)}),
 crypt:A(22,26,(p,on)=>{const c=gold(on),w=PAL.brown;p.rect(4,14,14,3,w[3]);p.rect(4,16,14,1,w[1]);p.rect(6,17,2,8,w[1]);p.rect(14,17,2,8,w[1]);p.rect(5,12,12,2,w[0]);p.ell(11,12,5.6,6.4,c,{clip:(x,y)=>y<12});p.rect(10,3,2,2,c[3])}),
 boulder:A(28,34,(p,on)=>{const s=R('4c3c3c 74605c 9c8478 c4ac98');if(on){for(const[x,y,a,b]of[[6,30,4,2.6],[13,31,3.4,2.2],[20,29,4.4,3.2],[24,32,2.4,1.6]])p.ell(x,y,a,b,s);return}p.ell(14,22,12,10.5,s);for(const[a,b,c,d]of[[10,13,14,20],[14,20,9,27],[14,20,21,24],[21,24,20,31]])p.line(a,b,c,d,INK);p.rect(2,20,24,3,PAL.steel[1]);p.rect(2,20,24,1,PAL.steel[3]);p.ell(14,11,2.4,2,PAL.steel)}),
 jar:A(22,32,(p,on)=>{const s=PAL.brass;p.rect(4,26,14,4,PAL.brown[1]);p.rect(4,26,14,1,PAL.brown[3]);p.rect(3,29,16,2,PAL.brown[0]);p.ell(11,2.6,2,1.8,s);for(let y=4;y<26;y++){const w=y<12?Math.sqrt(Math.max(0,1-((12-y)/8.4)**2))*7:7;for(let x=Math.round(11-w);x<=Math.round(11+w);x++)p.set(x,y,on?'#4c4878':'#2c2c4c')}p.line(6,10,6,21,'#a8b8dc');p.line(7,8,7,9,'#d4e0f8')})};
 // the weather in the jar. Asleep it is a wisp of itself
 const IN={ember(B,t,on){for(let i=0;i<(on?5:2);i++){const h=(on?10:4)+Math.sin(t*.2+i*2)*3,x=-4+i*(on?2:5);B(x,-7-h,2,h,i%2?'#fc8c24':'#fcd858')}B(-4,-8,8,2,'#d4401c')},frost(B,t,on){for(let i=0;i<(on?10:4);i++)B(-5+(i*7+fl(t*.1))%11,-24+((i*5+fl(t*(on?.25:.1)))%18),on&&i%3===0?2:1,on&&i%3===0?2:1,i%2?'#fff':'#9cd8f4');B(-5,-8,11,2,'#d4f0ff')},storm(B,t,on){B(-5,-23,11,5,'#5e4c88');B(-3,-25,7,3,'#8474b0');if(on?t%16<9:t%70<5){B(0,-18,2,4,'#fff8c0');B(-2,-14,3,2,'#fce060');B(-2,-12,2,4,'#fff8c0')}},gust(B,t,on){for(let i=0;i<(on?16:7);i++){const a=i*.5+t*(on?.28:.08),r=1+i*(on?.34:.3);B(Math.round(Math.cos(a)*r),Math.round(-15+Math.sin(a)*r*1.3),1,1,i%3?'#84e0b0':'#fff')}}};
 const d0=Crys.prototype.draw;
 Crys.prototype.draw=function(g,cx,cy){const k=tellOf(this.s);if(!k)return d0.call(this,g,cx,cy);const low=this.tm>0&&this.tm<150&&this.t%12<6,on=this.done&&!low?1:0,s=ART[k][on](),X=Math.round(this.x-cx),Y=Math.round(this.y-cy),q=this.gl>0?Math.round(Math.sin(this.gl*1.6)*this.gl*.16):0;
  if(k==='boulder'){const up=on?Math.min(60,(this.up_=(this.up_||0)+2)):0;if(!on)this.up_=0;g.fillStyle='#1d1428';if(up<60)for(let y=0;y<46-up;y+=5){const yy=Y-28-y-up;g.globalAlpha=Math.max(0,1-(y+up)/50);g.fillStyle='#1d1428';g.fillRect(X-2,yy-1,5,5);g.fillStyle=y%2?'#98a4bc':'#6c7a98';g.fillRect(X-1,yy,3,3)}g.globalAlpha=1}
  if(!(k==='boulder'&&on))shadow(g,X,Y,k==='boulder'?24:14);if(on&&k!=='boulder'){g.globalAlpha=.16+.05*Math.sin(this.t*.1);g.fillStyle='#fce088';g.beginPath();g.arc(X,Y-16,15,0,TAU);g.fill();g.globalAlpha=1}
  g.drawImage(s,X-fl(s.width/2)+q,Y-s.height+3);if(k==='jar')IN[this.s.jar]((x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(X+x+q,Y+y,w,h)},this.t,on)};
 // and it makes the sort of noise it ought to
 const c0=SPAWN.crys,NOTE={cinderdeep:43,tidehall:60,highloft:79,keep:67,crypt:84,rimehold:88};
 SPAWN.crys=s=>{const e=c0(s),k=tellOf(s),o0=e.on;e.on=(...a)=>{const was=e.done,r=o0(...a);if(r&&e.done&&NOTE[k]&&Snd.ctx)Snd.voice('bell',NOTE[k]+(s.o||0)*2,Snd.ctx.currentTime,1.1,.5,Snd.sfx);if(r&&e.done&&!was&&k==='boulder'){shake(8);puff(e.x,e.y-8,12,['#9c8478','#c4ac98','#74605c']);Snd.fx('smash')}return r};return e};
 const w0=doorWants;doorWants=function(d){const L=w0(d);for(const q of L)if(q.w===WANTS.crys){const e=G.ents.find(e=>e.kind==='crys'&&e.rid===d.rid),k=e&&tellOf(e.s),t=TELLW[k]||TELL[k];if(t)q.w=[t[0],t[1],t[2],WANTS.crys[3],t[3]||'']}return L}}

// ================= ROOMS THAT MADE YOU LIVE IN THE MENU =================
{const room=k=>{const[a,b]=k.split('.');return MAPS[a].rooms.find(r=>r.id===b)},put=(r,x,y,s)=>{const a=[...r.m[y]];[...s].forEach((c,i)=>a[x+i]=c);r.m[y]=a.join('')},at=(r,...L)=>{r.x=(r.x||[]).concat(L)},kill=(r,f)=>{r.x=(r.x||[]).filter(q=>!f(q[2],q[0],q[1]))};
 // the bollards wanted fire, ice, a hook and an anchor, in one room. Now it is the anchor, some ice and your own two feet
 {const r=room('tidehall.c7');['#M.#.....~~~~M#','#..#.....~~~~~#','##M#.....~~~~~#','#.............#','#.............#','#____.........#','#M.___........#','#P.___......M.#'].forEach((l,i)=>put(r,0,i+1,l));kill(r,o=>o.t==='way');at(r,[6,5,SIGN2('')],...[[11,7,0],[12,7,0],[13,7,0],[11,8,70],[13,8,70]].map(([x,y,ph])=>[x,y,{t:'spikes',per:140,ph}]));
  PLAIN['tidehall.c7']='*Bollards.* One is behind another. One is out in the water, so freeze it. One is over a drop: *jump, and jump again*. One has spikes round it. All of them want *the anchor*.';HUSH['tidehall.c7']='*Bollards.* They were not put where they are by accident.'}
 // Lost Property wanted six things. Now it wants matches and a thunderstorm, and leaves the poppers lying about
 {const r=room('highloft.z2');put(r,21,6,'w');put(r,21,7,'w');put(r,28,11,'.');for(const y of[12,13,14,15])put(r,8,y,'.....');put(r,10,12,'~~~');put(r,8,15,'~~~');r.e=Object.assign({},r.e,{H:SHUT_('torch')});at(r,[24,3,{t:'potr'}],[27,6,{t:'potr'}]);
  PLAIN['highloft.z2']='*Lost Property.* Mostly *matches*, one *thunderstorm*, and some powder pots nobody will own up to. Bring *Ember* and *Storm*. Throw the pots.';HUSH['highloft.z2']='*Lost Property.* Mostly *matches*, one *thunderstorm*, and some pots nobody will own up to.'}
 // the Battlements wanted five things while something ate you. Now it is fire and a line, and a good deal more running
 {const r=room('keep.b1');put(r,41,5,'w');for(let y=1;y<9;y++)put(r,52,y,'.');put(r,53,5,'P.');put(r,73,5,'.');put(r,75,3,'.');at(r,[76,2,{t:'blade',to:[0,1],per:60}],[78,2,{t:'blade',to:[0,1],per:60,ph:50}],[36,3,{t:'blade',to:[1,0],per:60,ph:30}]);
  PLAIN['keep.b1']='*The Battlements.* His storm walks up and down here all night. *It is a little slower than you are.* You will want *fire* for the thorns and the ice, and *a line* for the gap. Do not stop.';HUSH['keep.b1']='*The Battlements.* His storm walks up and down here all night. It is a *little* slower than you are. Bring *fire* and *a line*.'}
 // four powers in a row to hit four crystals. Now they are four jars of weather, any blow will do, and the puzzle is the order
 {const r=room('keep.a3');for(const k in r.e)if(r.e[k].t==='crys'){r.e[k]=Object.assign({},r.e[k],{jar:r.e[k].by[0]});delete r.e[k].by}
  PLAIN['keep.a3']='*The Weather Room.* Four jars, and a little of each weather asleep in them. Strike them in the order of the year, with *anything that will reach*: *wind* in spring, *fire* in summer, *storm* in autumn, *frost* in winter.';HUSH['keep.a3']='*The Weather Room.* The Queens kept a little of each, in jars, and woke them *in order*. A year begins with a *breeze*.'}
 const SAYS={'hollowroot.g4':0,'cinderdeep.n1':['*Powder store.* Three boulders on chains, and the door is on the other end. Lift a powder pot, or put a popper down and *blow it across*.','*Powder store.* No naked flames. The door is hung on *boulders*. Nobody asks why.']};
 for(const k in SAYS)if(SAYS[k]){PLAIN[k]=SAYS[k][0];HUSH[k]=SAYS[k][1]}
 for(const T_ of[PLAIN,HUSH])for(const k in T_){const w=TELL[k.split('.')[0]];if(w&&!/keep/.test(k))T_[k]=T_[k].replace(/crystals/g,w[1]).replace(/crystal/g,w[0])}
 const q0=getMap;const done=new Set();getMap=function(id){const m=q0(id),w=TELL[id];if(w&&!done.has(m)){done.add(m);for(const s of m.spawns)for(const k of['txt','say'])if(typeof s[k]==='string')s[k]=s[k].replace(/crystals/g,w[1]).replace(/crystal/g,w[0])}return m}}
function SHUT_(on){return{t:'door',k:'shut',on,nu:1}}

// ================= THE RIGHT THING IN YOUR HAND =================
// some rooms in the keep are about one power, and say so over the door. Walking in with it beats opening the menu to fetch it.
// What you were holding comes back when you leave
const LEND={'keep.wind':['gust'],'keep.fire':['ember'],'keep.frost':['frost'],'keep.storm':['storm'],'keep.b1':['ember','hook']};
function lendBack(){const L=S.lend;if(!L)return;delete S.lend;for(const k of['i1','i2'])if(L[k]&&S[k]===L[k][1]&&(!L[k][0]||S[k==='i1'?'i2':'i1']!==L[k][0]))S[k]=L[k][0]}
function lendKit(){if(!S||!G.room||G.trial||G.stage)return;const k=G.map.id+'.'+G.room.id,W_=LEND[k];if(S.lend&&S.lend.at!==k)lendBack();if(!W_||S.lend||SEALED[k]&&F(SEALED[k]))return;const miss=W_.filter(i=>S.items[i]&&S.i1!==i&&S.i2!==i);if(!miss.length)return;const L={at:k};
 for(const i of [...miss].reverse()){const sl=W_.includes(S.i2)||L.i2?'i1':'i2';L[sl]=[S[sl]||null,i];S[sl]=i}S.lend=L;later(20,()=>{if(S.lend===L)toast(miss.map(i=>ITEMS[i].name).join(' and ')+(miss.length>1?' come':' comes')+' to hand',150)})}
const SEALED={'keep.wind':'keep0','keep.fire':'keep1','keep.frost':'keep2','keep.storm':'keep3','keep.b1':'vet:keep'};
{const e0=enterRoom;enterRoom=function(first){const r=e0(first);lendKit();return r};const l0=loadMap;loadMap=function(...a){const r=l0(...a);if(S&&S.lend&&(!G.room||S.lend.at!==G.map.id+'.'+G.room.id))lendBack();return r}}
// at the door of a dungeon that is mostly about one thing, Vane asks whether you would like it to hand
const MAINLY={cinderdeep:['gust','It is a *mine*. Pinwheels, and bad air. I would have *Gust* to hand.','shard1'],rimehold:['ember','Ice, all the way up. I would have *Ember* to hand. I would have it in my *socks*, if I had socks.','shard2'],tidehall:['frost','A drowned hall. I would have *Frost* to hand, and a *towel*.','shard3'],highloft:['gust','Nothing up here but *sky*, and most of it is moving. I would have your *wind* to hand.','loft']};
{const l0=loadMap;loadMap=function(id,...a){const r=l0(id,...a),M=MAINLY[id];if(M&&S&&!G.noSave&&G.scene==='game'&&S.items[M[0]]&&S.i1!==M[0]&&S.i2!==M[0]&&!F(M[2])&&!F('kit:'+id)){const go=()=>{if(G.map.id!==id||S.i1===M[0]||S.i2===M[0])return;if(G.script||G.dlg||G.lock||G.warping||P.z>0){later(30,go);return}setF('kit:'+id);run(function*(){const q=yield*ask('Vane',M[1],['Swap it in','I am fine'],1);if(q===0){S.i2=S.i1;S.i1=M[0];Snd.fx('ok')}})};later(70,go)}return r}}

// ================= FIGHTS WITH SOMETHING IN THEM =================
// a dozen of the bells and knots were won the same way: a bare room and three waves. Now each of those rooms has something dangerous in it,
// and it is every bit as dangerous to them as it is to you
{const room=k=>{const[a,b]=k.split('.');return MAPS[a].rooms.find(r=>r.id===b)},at=(k,...L)=>{const r=room(k);r.x=(r.x||[]).concat(L);r.brawl=1},ball=(x,y,dx,dy,ph=0)=>[x,y,{t:'blade',to:[dx,dy],per:60,ph}],spk=(ph,...L)=>L.map(([x,y])=>[x,y,{t:'spikes',per:170,ph}]),pots=(...L)=>L.map(([x,y])=>[x,y,{t:'potr'}]),jet=(x,y,dir,len,ph)=>[x,y,{t:'jet',dir,len,per:170,dur:70,ph}];
 at('hollowroot.g2',...spk(0,[5,3],[9,3],[5,7],[9,7]),...spk(85,[7,3],[7,7]));
 at('hollowroot.f5',ball(3,2,1,0),ball(8,3,0,1,50));
 at('hollowroot.g6',...spk(0,[5,3],[6,3],[8,3],[9,3]),...spk(85,[5,7],[6,7],[8,7],[9,7]));
 at('cinderdeep.m1',[7,3,{t:'barrelx'}],[7,7,{t:'barrelx'}],...pots([6,5],[8,5]));
 at('cinderdeep.m6',jet(2,1,'down',7,0),jet(12,1,'down',7,85));
 at('cinderdeep.m8',...pots([3,7],[11,7],[7,4]));
 at('cinderdeep.n5',jet(3,1,'down',7,0),jet(11,1,'down',7,85),...pots([5,4],[9,6]));
 at('rimehold.q4',ball(5,3,1,0),ball(5,7,1,0,50));
 at('rimehold.q1',ball(7,3,0,1));
 at('tidehall.c8',ball(5,4,1,0),ball(9,7,1,0,50));
 at('tidehall.g8',ball(2,3,0,1),ball(12,3,0,1,50));
 at('tidehall.g5',...spk(0,[4,3],[10,3],[4,6],[10,6]));
 at('highloft.z5',ball(3,2,0,1),ball(11,2,0,1,50));
 at('keep.d3',...spk(0,[5,4],[6,4],[8,4],[9,4]),...spk(85,[5,6],[6,6],[8,6],[9,6]),ball(5,2,1,0));
 at('keep.a4',ball(5,3,1,0),ball(5,7,1,0,50));
 const brawl=()=>G.map&&G.map.theme&&G.room&&G.room.def&&G.room.def.brawl||G.map&&G.map.theme&&G.room&&(MAPS[G.map.id].rooms||[]).some(r=>r.id===G.room.id&&r.brawl);
 const v0=Horde.prototype.wave;Horde.prototype.wave=function(){v0.call(this);if(brawl()&&!F('brawl')){setF('brawl');toast('Mind the room. Then make them mind it',200)}};
 let was=null,is=0;const s1=stepWorld;stepWorld=function(...a){const r=s1(...a);if(was!==G.room){was=G.room;is=brawl()?1:0}if(!is||G.scroll||G.t%3)return r;
  const H=G.ents.filter(h=>h.hazard&&h.rid===G.room.id&&!h.dead&&(h instanceof BladeT||h.up));for(const e of G.ents){if(!e.enemy||e.dead||e.boss||e.hidden||e.rid!==G.room.id||e.z>12||e.hzT>G.t&&e.hzT<G.t+80)continue;for(const h of H){let hit=0;if(h instanceof Jet){const dx=e.x-h.x,dy=e.y-h.y,al=dx*h.d[0]+dy*h.d[1],ac=Math.abs(dx*h.d[1])+Math.abs(dy*h.d[0]);hit=al>0&&al<h.len*16&&ac<10}else hit=Math.abs(e.x-h.x)<12&&Math.abs(e.y-h.y)<12;if(hit){e.hzT=G.t+50;e.on(h instanceof Jet&&!h.s.ice?'ember':'ring',{dmg:1.5,kb:2.6,x:h.x,y:h.y,stun:16,set:null});break}}}return r}}
