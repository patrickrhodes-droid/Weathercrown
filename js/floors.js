'use strict';
// ---------- storeys: which floor each room is on, what it is called, and a page of the map for each ----------
const FLOORS={},addFloors=(id,L)=>{const of={},names={};for(const[n,name,rooms]of L){names[n]=name;for(const r of rooms.split(' ')){if(!MAPS[id].rooms.some(q=>q.id===r))console.error('floors: no room',id,r);of[r]=n}}for(const r of MAPS[id].rooms)if(of[r.id]===undefined)console.error('floors: room on no floor',id,r.id);FLOORS[id]={names,of,list:L.map(q=>q[0]).sort((a,b)=>a-b)}};
const floorOf=(id,r)=>FLOORS[id]&&FLOORS[id].of[r]||0,floorTag=n=>n<0?'B'+-n:n===0?'G':''+n;
// the name of the storey comes up when you arrive on a new one
function floorName(){const m=G.map,F1=FLOORS[m.id];if(!F1||!G.room)return;const n=floorOf(m.id,G.room.id);if(G.flAt&&G.flAt[0]===m.id&&G.flAt[1]!==n&&!(G.reh&&G.reh.on)){G.areaName=F1.names[n];G.areaSub=n<0?'Basement'+(n<-1?' '+-n:''):n===0?'Ground floor':['','First','Second','Third','Fourth','Fifth'][n]+' floor';G.areaT=100}G.flAt=[m.id,n]}
function floorTabs(g,M,F1,v,here){const L=F1.list,n=L.length,Y0=74-n*6;L.forEach((f,i)=>{const y=Y0+(n-1-i)*13,on=f===M.fl,seen=G.map.rooms.some(r=>floorOf(G.map.id,r.id)===f&&v[r.id]);g.fillStyle=on?UI.hi:'#5a3c86';g.fillRect(74,y,15,11);g.fillStyle=on?'#5e2658':'#2b1c42';g.fillRect(75,y+1,13,9);Font.draw(g,seen||f===here?floorTag(f):'?',82,y+2,on?UI.hi:seen?UI.cream:UI.dim,{align:'c'});if(f===here&&M.t%30<20){g.fillStyle='#dc4038';g.fillRect(71,y+4,2,3)}tapz(70,y-1,22,13,()=>{M.fl=f;M.px=M.py=0;Snd.fx('sel')})});Font.draw(g,F1.names[M.fl],160,140,UI.hi,{align:'c',ol:UI.ink})}
// ---------- secrets ----------
// a wall that is only pretending. Walk into it. A little dust falls from it now and then, if you are watching
function fakeStep(){const m=G.map;if(!m.fake||!m.fake.size||!G.room)return;const r=G.room;if(G.t%50===0)for(const k of m.fake.keys()){const x=(k%m.w)*T+8,y=fl(k/m.w)*T+8;if(x>r.x-4&&x<r.x+r.w+4&&y>r.y&&y<r.y+r.h&&hyp(x-P.x,y-P.y)<120)for(let i=0;i<2;i++)part({x:x+rnd(-7,7),y:y+rnd(-2,6),vy:.25,vx:rnd(-.1,.1),life:26,c:'#e4d8c0',s:1})}
 const k=tAt(P.x,P.y-5);if(!m.fake.has(k))return;Snd.jingle('secret');const go=[k],seen=new Set();while(go.length){const q=go.pop();if(seen.has(q)||!m.fake.has(q))continue;seen.add(q);setF('fk:'+m.id+':'+m.fake.get(q));m.fake.delete(q);puff((q%m.w)*T+8,fl(q/m.w)*T+8,8);go.push(q+1,q-1,q+m.w,q-m.w)}repaint();toast('That was never a wall')}
// a door bolted on one side. Open it from there and it is a short cut for good
class BoltDoor extends Obj{constructor(s){super(s);this.solid=1;this.sw=8;this.sh=16;this.key='d:'+G.map.id+':'+s.tx+','+s.ty;this.open=F(this.key);this.a=this.open?1:0;this.off=this.open;this.verb='Unbolt'}
 get iw(){return 14}get ih(){return 18}get near_(){const d=DIR[this.s.side];return(P.x-this.x)*d[0]+(P.y-5-(this.y-7))*d[1]>0}
 interact(){if(this.open)return;if(!this.near_){Snd.fx('no');say(null,'It is bolted on the other side.');return}this.open=true;setF(this.key);Snd.fx('unlock');Snd.jingle('secret');shake(4);toast('A short cut')}
 update(){this.t++;this.a+=((this.open?1:0)-this.a)*.2;this.off=this.open}
 draw(g,cx,cy){if(this.a>.95)return;const h=Math.round(16*(1-this.a)),X=Math.round(this.x-cx-8),Y=Math.round(this.y-cy-15);g.drawImage(sm('door','shut',G.map.theme),0,16-h,16,h,X,Y,16,h);if(this.a<.1){g.fillStyle='#1d1428';g.fillRect(X+1,Y+6,14,5);g.fillStyle='#b8c8e0';g.fillRect(X+2,Y+7,12,3);g.fillStyle='#fce088';g.fillRect(X+7,Y+7,3,3)}}}
SPAWN.bolt=s=>new BoltDoor(s);
// ---------- the first three dungeons, sorted into storeys. Two wings that were on the level now have stairs to them ----------
{const cut=(id,r,x,y,c='#')=>{const q=MAPS[id].rooms.find(z=>z.id===r);q.m=q.m.map((s,j)=>j===y?s.slice(0,x)+c+s.slice(x+1):s)},st=(id,r,x,y,to,X,Y,down)=>{const q=MAPS[id].rooms.find(z=>z.id===r);q.x=[...(q.x||[]),[x,y,STEP(to,X,Y,'down',down?{down:1}:{})]]};
 // the powder works are up a flight, the kennels under the hall, the long gallery over it
 cut('cinderdeep','s3',7,0);cut('cinderdeep','n1',7,9);st('cinderdeep','s3',7,1,'n1',7,7);st('cinderdeep','n1',7,8,'s3',7,3,1);
 cut('rimehold','r1',14,5);cut('rimehold','q1',0,5);st('rimehold','r1',13,3,'q1',2,5,1);st('rimehold','q1',1,3,'r1',12,2);
 cut('rimehold','n1',14,6);cut('rimehold','s3',0,6);st('rimehold','n1',13,6,'s3',2,6);st('rimehold','s3',1,6,'n1',12,6,1);
 cut('rimehold','n2',0,2);cut('rimehold','s1',14,2);st('rimehold','n2',1,2,'s1',12,2);st('rimehold','s1',13,3,'n2',2,3,1)}
addFloors('hollowroot',[[-1,'The Cellar','f1 f2 f3 f4 f5'],[0,'The Roots','a1 a2 a3 a4 g1 g2'],[1,'The Trunk','b2 b3 b4 b5 g3 g4 g5 g6 h5'],[2,'The Canopy','c1 c2 c3 h1 h2 h3 i2 i3 rb']]);
addFloors('cinderdeep',[[-1,'Lower Workings','m1 m2 m3 m4 m5 m6 m7 m8'],[0,'The Mine','r1 s1 s2 cav r3 r4 r5 r6 s3 r7 rb'],[1,'Powder Works','n1 n2 n3 n4 n5']]);
addFloors('rimehold',[[-1,'The Kennels','q1 q2 q3 q4'],[0,'The Great Hall','r1 hub w1 w2 e1 e2 n1 n2 rb p1 p2 p3 p4 p5'],[1,'The Long Gallery','s1 s2 s3 s4']]);
// saves from before the later dungeons grew: anything already beaten, or more than half done, keeps its new gates open
{const old=vets;vets=function(){old();if(F('dv3'))return;setF('dv3');for(const[id,...L]of[['tidehall','b_baron','shard3','m_harrow'],['highloft','b_ewe','loft'],['keep','b_corv','won'],['crypt','crypt3'],['tomb','tombdone']])if(L.some(F)||id==='tomb'&&S.items.ring)setF('vet:'+id)}}
