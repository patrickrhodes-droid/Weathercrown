'use strict';
// ---------- what stands between you and the good finds out of doors ----------
// One line for each find, by the tile it sits on. Early areas use things a sword can deal with; the rest are worth coming back for.
//  ring: shut in by boulders (blow them up), brambles (burn them) or ice (melt it)     torch: comes out when four torches burn
//  trap: rattles, seals itself and calls its friends     pile: buried, blow it clear (soft: a sword will do)     thief: somebody has it, go and get it back
const GUARDS={
 larkhill:{'72,4':{pile:1,soft:1},'74,50':{trap:['gloop','gloop']}},
 whisperwood:{'78,6':{pile:1,soft:1},'10,8':{ring:'WEB'},'8,26':{thief:'crow'},'50,44':{trap:['gloop','thistle','gloop']},'76,46':{ring:'WEB'}},
 cindertor:{'46,12':{thief:'imp'},'16,36':{ring:'BOULD'},'12,50':{trap:['beetle','rattler','rattler']},'20,54':{pile:1}},
 amberdowns:{'80,4':{pile:1},'10,6':{trap:['raider','boar','raider']},'38,36':{ring:'BOULD'}},
 rimefell:{'12,6':{ring:'ICEW'},'66,12':{thief:'wolf'},'56,22':{trap:['gloop:ice','wisp','gloop:ice']},'14,30':{torch:1},'16,48':{ring:'BOULD'}},
 mirefen:{'44,32':{trap:['gloop','shroom','gloop']},'70,54':{ring:'WEB'}},
 sunscar:{'80,10':{trap:['raider:sand','crow','raider:sand']},'14,36':{pile:1},'28,52':{ring:'BOULD'},'24,56':{torch:1}},
 barrow:{'58,8':{ring:'WEB'},'8,22':{thief:'bat'},'70,32':{trap:['shade','rattler','shade']}},
 gullhaven:{'34,40':{thief:'crab'}},
 gannet:{'12,4':{ring:'BOULD'},'8,22':{thief:'crow'},'46,34':{trap:['crab','crab','crab']}},
 longacre:{'407,65':{trap:['boar','raider','archer']},'361,34':{ring:'WEB'},'394,13':{ring:'BOULD'},'300,47':{ring:'BOULD'},'394,47':{trap:['raider','archer','raider']},'208,107':{trap:['gloop','boar','gloop']},'337,100':{ring:'WEB'},'95,52':{trap:['rattler','rattler','rattler']}}};
function guardUp(m,id){const g=GUARDS[id];if(!g)return;const more=[],W=m.w;for(const s of m.spawns){const q=g[s.tx+','+s.ty];if(!q||s.t!=='chest'&&s.t!=='item')continue;const done=S&&F('e:'+id+':'+s.tx+','+s.ty);s.guard=1;
  if(q.ring&&!done)for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const x=s.tx+i,y=s.ty+j,k=y*W+x;if(!i&&!j||x<0||y<0||x>=W||y>=m.h||m.sol[k]||m.face[k]||[TR.WALL,TR.VOID,TR.WATER,TR.PIT,TR.LAVA,TR.STAIR].includes(m.ter[k])||m.spawns.some(e=>e!==s&&e.tx===x&&e.ty===y))continue;m.obj[k]=OB[q.ring];if(q.ring==='BOULD')(m.crag=m.crag||new Set()).add(k)}
  if(q.trap)s.trap=q.trap;
  if(q.torch&&!s.onE){s.onE='torch';const put=[];for(const[i,j]of[[-3,-1],[3,-1],[-3,3],[3,3]]){let b=null,bd=99;for(let y=s.ty-4;y<=s.ty+4;y++)for(let x=s.tx-5;x<=s.tx+5;x++){const k=y*W+x,d=hyp(x-s.tx-i,y-s.ty-j);if(d>=bd||x<1||y<1||x>=W-1||y>=m.h-1||hyp(x-s.tx,y-s.ty)<2||m.sol[k]||m.face[k]||m.obj[k]>OB.TALL||(m.hgt[k]||0)!==(m.hgt[s.ty*W+s.tx]||0)||[TR.WALL,TR.VOID,TR.WATER,TR.PIT,TR.LAVA,TR.STAIR].includes(m.ter[k])||m.sol[k+W]||put.some(e=>hyp(e.tx-x,e.ty-y)<2)||m.spawns.some(e=>e.tx===x&&e.ty===y))continue;b=[x,y];bd=d}if(!b)continue;m.obj[b[1]*W+b[0]]=0;put.push({t:'torch',tx:b[0],ty:b[1],x:b[0]*T+8,y:b[1]*T+15,lv:s.lv})}more.push(...put)}
  if(q.pile){s.t='leaves';s.soft=q.soft}if(q.thief){s.t='thief';s.foe=q.thief}}
 m.spawns.push(...more)}
// a buried stamp stays where it was uncovered until you pick it up
{const f=SPAWN.leaves;SPAWN.leaves=s=>{if(s.guard&&F('e:'+G.map.id+':'+s.tx+','+s.ty)){const n=/^stamp:(\d+)/.exec(s.it||'');return n&&!S.stamps[n[1]]?new Static({t:'item',it:s.it,x:s.x,y:s.y,tx:'lf'+s.tx,ty:s.ty}):null}return f(s)}}
const guardFoe=(k,s)=>{const[t,v]=k.split(':');return SPAWN[t](Object.assign({t,lv:s.lv||G.map.def.lv||0,tx:s.tx,ty:s.ty,x:s.x,y:s.y},v?t==='raider'?{k:v}:{v}:{}))};
// the thing a thief is carrying: bobs over its head, and drops where it can be reached
class Loot extends Obj{constructor(s,f){super(s);this.f=f;this.flat=0;this.hx=s.x;this.hy=s.y}
 update(){this.t++;const f=this.f;if(!f.dead){this.x=f.x;this.y=f.y+1;const k=tAt(f.x,f.y-3),m=G.map;if(k>=0&&!m.sol[k]&&!m.face[k]&&!(m.obj[k]>=OB.BUSH)&&[TR.WALL,TR.VOID,TR.WATER,TR.PIT,TR.LAVA].indexOf(m.ter[k])<0){this.hx=f.x;this.hy=f.y}return}
  this.dead=true;const s=this.s,q={t:'item',it:s.it,tx:s.tx,ty:s.ty,x:this.hx,y:this.hy},e=new Static(q);e.sp=q;add(e);puff(q.x,q.y-6,8);Snd.jingle('secret')}
 draw(g,cx,cy){const f=this.f;if(f.dead||f.hidden)return;const y=f.y-cy-(f.z||0)-(f.bh||18)-6+Math.sin(this.t*.12)*1.5;spr(g,itemIcon(this.s.it),f.x-cx,y);if(this.t%40<4){g.fillStyle='#fff';g.fillRect(Math.round(f.x-cx+5),Math.round(y-9),2,2)}}}
SPAWN.thief=s=>{const f=guardFoe(s.foe,s);if(!f)return new Static(Object.assign({},s,{t:'item'}));f.sp=s;if(F('e:'+G.map.id+':'+s.tx+','+s.ty))return f;f.hp=f.maxhp=f.maxhp*1.5;add(f);return new Loot(s,f)};
// a chest with friends. It shivers now and then, for anyone paying attention
class TrapChest extends Chest{constructor(s){super(s);this.tk='tr:'+G.map.id+':'+s.tx+','+s.ty;this.safe=F(this.tk)}
 get armed(){return !this.opened&&!this.safe&&this.shown}
 update(){super.update();this.t++;if(this.gang&&this.gang.every(e=>e.dead)){this.gang=null;this.safe=1;setF(this.tk);puff(this.x,this.y-6,12);Snd.jingle('secret')}}
 interact(){if(!this.armed)return super.interact();if(this.gang){Snd.fx('no');toast('Sealed shut. See them off first.');return}
  if(S.sword<0||!F('crownfall')){Snd.fx('no');toast('It growls. Best come back with a sword.');return}
  Snd.fx('alert');shake(8);puff(this.x,this.y-6,10);toast('It was a trap!');const L=this.s.trap,n=Math.max(1,L.length-(foeLv()?0:1));this.gang=[];for(let i=0;i<n;i++){let spot=null;for(let q=0;q<24&&!spot;q++){const a=(i/n+q/24)*TAU+.6,r=52-(q%4)*7,x=this.x+Math.cos(a)*r,y=this.y+Math.sin(a)*r*.8,k=tAt(x,y-3);if(k<0||[TR.WATER,TR.PIT,TR.LAVA].includes(G.map.ter[k])||G.map.face[k]||(G.map.hgt[k]||0)!==(P.lvl||0)||hyp(x-P.x,y-P.y)<26||boxBlocked({x,y,hw:7,hh:8,z:0,lvl:P.lvl,ghost:1},x,y))continue;spot=[x,y]}
   if(!spot)spot=[this.x+(i-1)*18,this.y+24];const e=guardFoe(L[i],Object.assign({},this.s,{x:spot[0],y:spot[1],tx:-1,ty:i}));if(!e)continue;puff(spot[0],spot[1]-6,10);this.gang.push(add(e))}}
 draw(g,cx,cy){const sh=this.armed&&!this.gang&&this.t%150<16?(this.t%4<2?1:-1):0;cx-=sh;super.draw(g,cx,cy);if(!this.gang)return;const X=Math.round(this.x-cx),Y=Math.round(this.y-cy),c=this.t%24<12?'#dc4038':'#fc8c5c';g.fillStyle=UI.ink;g.fillRect(X-10,Y-9,20,4);g.fillRect(X-2,Y-14,4,14);g.fillStyle=c;g.fillRect(X-9,Y-8,18,2);g.fillRect(X-1,Y-13,2,12)}}
{const f=SPAWN.chest;SPAWN.chest=s=>s.trap?new TrapChest(s):f(s)}
