'use strict';
// ================= READ IT, AND ANSWER IT =================
// Everything that means to hurt you says so first, in the same two ways every time: a mark on the ground for where, and a glint for when.
// The glint is also the moment to swing. A blow met with a blade does nothing to you, and a good deal to them
const PWIN=()=>by3(15,12,10);
// a swing only counts as an answer if you waited to give it. Three in a row is not an answer, it is a habit
{const u0=P.update;let was=null,wt=99;P.update=function(...a){const r=u0.apply(this,a);const q=this.st==='atk'||this.st==='thrust';if(this.st==='atk'&&(was!=='atk'||this.tm<wt)){this.sgap=G.t-(this.slast??-99);this.slast=G.t;this.sclean=this.combo===0&&this.sgap>=(this.lastEnd_!==undefined?26:0)}wt=this.tm;was=this.st;if(this.pfl>0)this.pfl--;return r}}
P.canParry=function(x,y){if(this.st!=='atk'||this.tm>PWIN()||!this.sclean||this.riding||G.lock>0&&!G.stage)return false;const a=Math.atan2(y-this.y,x-this.x),q=Math.abs(((a-ANG[this.dir]+PI*5)%TAU)-PI);return q<1.35||hyp(x-this.x,y-this.y)<9};
P.clash=function(e){const X=(this.x+e.x)/2,Y=(this.y+e.y)/2-10;Snd.fx('parry');Snd.fx('crit');G.stop=by3(9,8,7);G.slow=by3(26,20,16);shake(5);this.inv=Math.max(this.inv,26);this.rip=110;this.pfl=14;this.kx=sgn(this.x-e.x)*1.2;this.ky=sgn(this.y-e.y)*1;S.parries=(S.parries||0)+1;
 add(new Fx(X,Y,16,(g,x,y,k)=>{const r=5+k*20;g.globalAlpha=1-k;for(let i=0;i<8;i++){const a=i*TAU/8+.2;for(let d=r*.4;d<r;d+=1.5){g.fillStyle=i%2?'#fff':'#fce060';g.fillRect(Math.round(x+Math.cos(a)*d),Math.round(y+Math.sin(a)*d),2,2)}}g.globalAlpha=1}));
 if(worn('tin'))this.heal(1);if(!F('tip:parry')){setF('tip:parry');later(20,()=>toast('Parried! Swing just as a blow lands. Your next hit is a hard one',230))}
 if(e.parried){e.parried();return}if(!e.boss&&!e.mini){e.m='';e.c=0;e.z=0;e.cd=Math.max(e.cd||0,50);e.stun=Math.max(e.stun||0,by3(95,75,60));const a=Math.atan2(e.y-this.y,e.x-this.x),q=3/Math.sqrt(e.mass||1);e.kx=Math.cos(a)*q;e.ky=Math.sin(a)*q}};
{const h0=P.hurt;P.hurt=function(n,sx,sy,o={}){if(this.inv<=0&&sx!==undefined&&this.canParry(sx,sy)){let b=null,bd=15;for(const e of G.ents)if(e.enemy&&!e.dead&&!e.harmless&&(!G.map.theme||e.rid===undefined||e.rid===G.room.id)){const d=hyp(e.x-sx,e.y-sy);if(d<bd){bd=d;b=e}}if(b&&!b.noParry&&!(b.stun>0)){this.clash(b);return false}}return h0.call(this,n,sx,sy,o)}}
// ---------- what each of them is about to do ----------
const ease2=(k)=>clamp(k,0,1),
 TELL_=[[()=>Gloop,e=>e.m==='wind'?{n:20-e.c}:e.m==='leap'?{k:'ring',x:e.x+e.vx*(24-e.c),y:e.y+e.vy*(24-e.c),r:15,p:e.c/24,n:24-e.c}:null],
 [()=>Thistle,e=>e.m==='wind'?{k:'lane',a:e.lk??Math.atan2(P.y-e.y,P.x-e.x),l:96,w:8,p:e.c/32,n:32-e.c}:null],
 [()=>Boar,e=>e.m==='wind'?{k:'lane',a:e.lk??Math.atan2(P.y-e.y,P.x-e.x),l:150,w:11,p:e.c/38,n:38-e.c,hot:1}:null],
 [()=>Wolf,e=>!e.mini&&e.m==='wind'?{k:'lane',a:Math.atan2(P.y-e.y,P.x-e.x),l:68,w:9,p:e.c/20,n:20-e.c}:null],
 [()=>Crab,e=>e.m==='claw'?{k:'lane',a:e.sd>0?0:PI,l:70,w:8,p:e.c2/22,n:22-e.c2}:null],
 [()=>Crow,e=>e.m==='up'&&e.c>44&&!e.goHome&&!e.pk?{n:60-e.c}:null],
 [()=>Bat,e=>foeLv()&&e.wt&&e.c>=e.wt&&e.c<e.wt+12?{n:12-(e.c-e.wt)}:null],
 [()=>Wisp,e=>e.c>92&&e.see_(130)?{k:'ring',x:e.x,y:e.y,r:12+(e.c-92)*.3,p:(e.c-92)/28,n:0}:null],
 [()=>Husk,e=>e.m==='wind'?{k:'arc',a:e.a,r:e.reach+12,p:e.c/e.wt,n:e.wt+2-e.c,big:1}:e.m==='jab'&&e.c<e.wt?{k:'arc',a:e.a,r:30,p:e.c/e.wt,n:e.wt-e.c,hot:1,big:1}:null],
 [()=>Raider,e=>!e.mini&&!(e instanceof Captain)&&e.m==='wind'?{k:'arc',a:e.a,r:e.reach+10,p:e.c/e.wt,n:e.wt+2-e.c}:null]];
const tellNow=e=>{for(const[C,f]of TELL_)if(e instanceof C())return f(e);return null};
class Tells extends Ent{constructor(){super(0,0);this.always=1;this.flat=1;this.wide=1}get L(){const L=[];if(!G.map)return L;for(const e of G.ents){if(!e.enemy||e.dead||e.hidden||e.boss||e.ice>0||e.stun>0||G.map.theme&&e.rid!==undefined&&G.room&&e.rid!==G.room.id||Math.abs(e.x-P.x)>190||Math.abs(e.y-P.y)>130)continue;const q=tellNow(e);if(q)L.push([e,q])}return L}
 update(){this.t++;this.x=P.x;this.y=P.y;for(const[e,q]of this.L)if(q.n>0&&q.n<=13&&!(e.gln>G.t)){e.gln=G.t+26;e.glt=G.t;if(near(e,P,120)&&!(this.ting>G.t)){this.ting=G.t+5;Snd.fx('glint')}}}
 draw(g,cx,cy){for(const[e,q]of this.L){if(!q.k)continue;const X=(q.x??e.x)-cx,Y=(q.y??e.y)-cy,c=q.hot?'220,64,56':'252,224,96',al=.24+.34*ease2(q.p);if(q.k==='ring'){g.fillStyle='rgba('+c+','+al*.7+')';g.beginPath();g.ellipse(X,Y-2,q.r,q.r*.62,0,0,TAU);g.fill();ring_(g,X,Y-2,q.r+(1-ease2(q.p))*10,'rgba('+c+','+(al+.3)+')',1,.62,30)}
   else if(q.k==='lane'){const l=q.l*(.35+.65*ease2(q.p*1.4)),ca=Math.cos(q.a),sa=Math.sin(q.a);g.fillStyle='rgba('+c+','+(al+.12)+')';for(let d=12;d<l;d+=7){const f=(1-d/q.l)*.9+.2,o=(this.t*.5)%7;const x=X+ca*(d+o),y=Y-3+sa*(d+o);g.globalAlpha=clamp(f,0,1);for(const s of[-1,1]){g.fillRect(Math.round(x-sa*q.w*s),Math.round(y+ca*q.w*s*.8),2,2)}if(d%14<7)g.fillRect(Math.round(x),Math.round(y),2,2)}g.globalAlpha=1}
   else if(q.k==='arc'){g.fillStyle='rgba('+c+','+al*.8+')';g.beginPath();g.moveTo(X,Y-4);g.ellipse(X,Y-4,q.r*(.5+.5*ease2(q.p*1.6)),q.r*.84*(.5+.5*ease2(q.p*1.6)),0,q.a-.85,q.a+.85);g.fill()}}}
 over(g,cx,cy){for(const e of G.ents){if(!(e.glt>=0)||e.dead||e.hidden||G.map.theme&&e.rid!==undefined&&G.room&&e.rid!==G.room.id)continue;const t=G.t-e.glt;if(t<0||t>12)continue;const X=Math.round(e.x-cx),Y=Math.round(e.y-cy-(e.z||0)-(e.bh||16)*.8-(e.bh>20?6:0)),r=(e instanceof Husk?13:9)*Math.sin((t+1)/13*PI);for(let d=0;d<r;d++){g.fillStyle=d<r*.5?'#fff':'#fce060';g.fillRect(X+d,Y,1,1);g.fillRect(X-d,Y,1,1);g.fillRect(X,Y+d,1,1);g.fillRect(X,Y-d,1,1)}g.fillStyle='#fff';g.fillRect(X-1,Y-1,3,3)}}}
FX.glint=s=>{s.sw('triangle',1900,2900,.09,.07);s.sw('sine',3200,3800,.07,.05,.03)};FX.hollow=s=>{s.sw('square',190,120,.16,.12);s.nz(900,2600,.1,.18)};
// where a charge is going is settled a moment before it goes, so that stepping aside is an answer
const settle=(C,at,go)=>{const a0=C.prototype.ai;C.prototype.ai=function(){const m=this.m;if(m!=='wind')this.lk=undefined;else if(this.c>=at&&this.lk===undefined)this.lk=Math.atan2(P.y-this.y,P.x-this.x);const lk=this.lk;a0.call(this);if(m==='wind'&&this.m===go&&lk!==undefined){const v=hyp(this.vx,this.vy);this.vx=Math.cos(lk)*v;this.vy=Math.sin(lk)*v}}};
settle(Boar,29,'go');settle(Thistle,25,'roll');
// a raider draws his arm back for long enough to be seen doing it
{const a0=Raider.prototype.ai;Raider.prototype.ai=function(){const m=this.m;a0.call(this);if(this.m==='wind'&&m!=='wind'&&!this.mini)this.wt=by3(32,25,20)}}
// a crab puts its claws up, then comes. Afterwards it has to think about it
{const a0=Crab.prototype.ai;Crab.prototype.ai=function(){const on=this.see(110),al=on&&Math.abs(P.y-this.y)<13&&Math.abs(P.x-this.x)<92;if(this.m==='claw'){this.mv=0;this.sd=P.x<this.x?-1:1;if(++this.c2>=22){this.m='dart';this.c2=0;Snd.fx('swing3')}return}if(this.m==='dart'){if(this.step(2.7*this.sd,0)||++this.c2>26){this.m='huff';this.c2=0}return}if(this.m==='huff'){if(++this.c2>by3(60,44,32))this.m='';return}if(al&&!this.mini){this.m='claw';this.c2=0;return}if(on){if(this.step((this.sd=this.sd||1)*.7,clamp(P.y-this.y,-1,1)*.55))this.sd*=-1;return}a0.call(this)};
 const d0=Crab.prototype.draw;Crab.prototype.draw=function(g,cx,cy){d0.call(this,g,cx,cy);if(this.m!=='claw')return;const X=Math.round(this.x-cx),Y=Math.round(this.y-cy)-16-(this.c2>10?2:0);for(const s of[-1,1]){g.fillStyle='#1d1428';g.fillRect(X+s*10-3,Y-4,7,8);g.fillStyle='#fc8c24';g.fillRect(X+s*10-2,Y-3,5,6);g.fillStyle='#fcc890';g.fillRect(X+s*10-2,Y-3,5,1);g.fillStyle='#1d1428';g.fillRect(X+s*10,Y-4,1,4)}}}
// ================= THE NOBODIES =================
// Suits of armour that stood guard for three hundred years. There is nobody in them. Your sword finds nothing to hit, and every blow rings
// the thing like a bell and wakes it up further. What they cannot bear is to be *answered*: parry one and it falls open
FOEL.husk={skin:0,hair:'black',coat:'steel',legs:'slate',hat:'helm',hatc:'steel',plume:'red',cape:'plum',trim:'brass',tall:4,fat:1,eye:C('#1d1428')};
class Husk extends Foe{constructor(s){super(s,{hp:6,xp:22,dmg:2,bh:30,hw:7,mass:4,kbm:0,noIce:1,noBurn:1,patch:150,ink:PAL.steel,big:1});this.hp=this.maxhp=6*Math.max(1,P.swordDmg())**.95;this.L=humanSet('foe:husk',FOEL.husk);this.reach=21;this.cd=40;this.mad_=0;this.sd=pick([-1,1]);this.pr=0;this.a=PI/2}
 get open(){return this.m==='open'}
 // closed: everything rings off it. Keep ringing and it answers
 guard(k,o){if(this.open)return false;if(k==='ember'||k==='storm'||k==='frost'){Snd.fx('clink');return true}this.inv=10;Snd.fx('hollow');Snd.fx('clink');G.stop=3;burst(this.x+sgn(P.x-this.x)*7,this.y-14,5,PAL.steel,{life:12});if(k==='gust'||k==='bomb'||k==='anchor'){this.kx=sgn(this.x-o.x)*2;return true}if(k==='sword'&&!(o&&o.shot)){const a=Math.atan2(P.y-this.y,P.x-this.x);P.kx=Math.cos(a)*3.2;P.ky=Math.sin(a)*2.6;this.rung=G.t;this.mad_++;this.rt_=140;if(this.mad_>=2&&this.m!=='wind'&&this.m!=='jab'){this.mad_=0;this.m='jab';this.c=0;this.wt=by3(30,22,17);this.a=a+PI;this.a=Math.atan2(P.y-this.y,P.x-this.x);Snd.fx('charge')}if(!F('tip:nob')&&this.hits_++>1){setF('tip:nob');toast('It only rings. Wait for its blow, and swing as it lands',200)}}return true}
 parried(){this.tk=0;this.m='open';this.c=0;this.pr++;this.op=by3(190,150,120);this.mad_=0;this.ex=0;Snd.fx('hollow');burst(this.x,this.y-22,12,['#9cf0e4','#fff','#58c8f0'],{up:1.4});puff(this.x,this.y-4,6)}
 hit(d,o,k){const q=Math.min(d*(k==='sword'?1:.5),this.maxhp*.3);this.tk=(this.tk||0)+q;super.hit(q,o,k);if(this.tk>=this.maxhp*.5&&this.hp>0&&this.open){this.tk=0;this.m='';this.cd=36;Snd.fx('hollow');const a=Math.atan2(P.y-this.y,P.x-this.x);P.kx=Math.cos(a)*3.4;P.ky=Math.sin(a)*3;puff(this.x,this.y-10,8)}}
 die(){if(!this.dying){for(let i=0;i<9;i++){const a=rnd(TAU);part({x:this.x,y:this.y-14,vx:Math.cos(a)*rnd(.6,2),vy:-rnd(1,2.6),g:.14,life:44,c:pick(PAL.steel),s:pick([2,3,4])})}for(let i=0;i<14;i++)part({x:this.x+rnd(-5,5),y:this.y-rnd(6,26),vy:-rnd(.5,1.6),life:54,c:pick(['#9cf0e4','#fff']),s:pick([1,2])});Snd.fx('smash');gainCoins(20);S.nobs=(S.nobs||0)+1;if(!S.charms.tin&&!this.s.nochr){const x=this.x,y=this.y;later(50,()=>{const e=new Static({x,y,t:'item',it:'charm:tin',tx:'tin',ty:0});e.sp=e.s;if(!S.charms.tin)add(e)})}}super.die()}
 touch(){if(this.m==='open')return}
 ai(){const d=hyp(P.x-this.x,P.y-this.y),m=this.m;this.c++;if(this.rt_>0&&--this.rt_===0)this.mad_=0;
  if(m==='open'){this.mv=0;if(this.t%4===0)part({x:this.x+rnd(-4,4),y:this.y-rnd(14,26),vy:-.5,life:22,c:pick(['#9cf0e4','#fff']),s:1});if(this.c>this.op){this.m='';this.cd=40;Snd.fx('clink')}return}
  if(m==='wind'||m==='jab'){this.mv=0;if(this.c<this.wt-by3(18,15,12)){this.a=Math.atan2(P.y-this.y,P.x-this.x);this.dir=dirOf(Math.cos(this.a),Math.sin(this.a))}if(this.c>=this.wt){this.m='swing';this.c=0;this.jb=m==='jab';Snd.fx('swing3')}return}
  if(m==='swing'){if(this.c<6)this.step(Math.cos(this.a)*3.2,Math.sin(this.a)*3.2);if(this.c>1&&this.c<9&&!this.hitP){const hx=this.x+Math.cos(this.a)*this.reach*.8,hy=this.y-4+Math.sin(this.a)*this.reach*.8;if(Math.abs(P.x-hx)<17&&Math.abs(P.y-4-hy)<16&&P.z<13){const q=P.hurt(this.jb?1:this.dmg,this.x,this.y);if(this.m==='open')return;if(q!==false)this.hitP=1}}if(this.c>24){this.hitP=0;if(!this.jb&&foeLv()&&chance(by3(0,.3,.5))&&d<60&&!this.two){this.two=1;this.m='wind';this.c=0;this.wt=by3(40,34,28)}else{this.two=0;this.m='rest';this.c=0}}return}
  if(m==='rest'){if(this.c>by3(60,46,36)){this.m='';this.cd=rint(20,50)}return}
  // stands like furniture until you are close
  if(!this.awake){this.mv=0;if(this.see(74)){this.awake=1;this.m='wake';this.c=0;Snd.fx('hollow')}return}
  if(m==='wake'){if(this.c>46)this.m='';return}
  if(!this.see(170)){if(this.goHome&&this.homeward(.6))return;this.mv=0;if(!(this.agg>0)&&d>190)this.awake=0;return}
  this.mv=1;if(d>32)this.toward(by3(.5,.62,.72));else if(d<20)this.toward(-.5);else this.toward(.35,PI/2*this.sd);this.dir=dirOf(P.x-this.x,P.y-this.y);
  if(--this.cd<0&&d<44){this.m='wind';this.c=0;this.a=Math.atan2(P.y-this.y,P.x-this.x);this.wt=by3(56,46,38)+(foeLv()>1&&chance(.35)?18:0);Snd.fx('charge')}}
 img(){const m=this.m;return this.L.get(this.dir,m==='wind'||m==='jab'?'hold':m==='swing'?'atk':m==='open'?'crouch':this.mv?['idle','w1','idle','w2'][fl(this.t/10)%4]:'idle')}
 extra(g,X,Y){const m=this.m,up=this.dir==='up',dx=this.dir==='left'?-4:this.dir==='right'?4:0,hy=Y-27+(m==='open'?6:0),sh=m==='wake'?this.t%4<2?1:-1:0;
  if(!up&&!(this.fl>3)){g.fillStyle='#0c0818';g.fillRect(Math.round(X-5+dx+sh),Math.round(hy),10-Math.abs(dx),8);if(this.awake){const c=m==='open'?'#9cf0e4':m==='jab'?'#f43c34':'#58c8f0';g.fillStyle=c;g.fillRect(Math.round(X-3+dx+sh),Math.round(hy+3),2,2);if(!dx)g.fillRect(Math.round(X+2+sh),Math.round(hy+3),2,2)}}
  const S0=2,a=m==='wind'||m==='jab'?(m==='jab'?this.a:this.a-2.2):m==='swing'?(this.jb?this.a:this.a-2.2+Math.min(1,this.c/7)*3.3):m==='open'?PI/2+.5:this.awake?ANG[this.dir]+(this.dir==='left'?-.6:.6):PI/2;
  if(m==='swing'&&this.c<9&&!this.jb)for(let i=0;i<6;i++){const q=a-i*.19;g.fillStyle=i<2?'#fff':'#a4d8f4';for(let z=13;z<26;z++)g.fillRect(Math.round(X+Math.cos(q)*z),Math.round(Y-12+Math.sin(q)*z),1,1)}
  const fl_=(m==='wind'||m==='jab')&&this.wt-this.c<13&&this.c%4<2,sp=fl_?tinted(swordSprite(S0,a),'#fff',.9):swordSprite(S0,a);g.drawImage(sp,Math.round(X-24+(m==='jab'?Math.cos(this.a)*-4:m==='swing'&&this.jb?Math.cos(this.a)*9:6)),Math.round(Y-(m==='open'?24:36)+(m==='jab'?Math.sin(this.a)*-4:m==='swing'&&this.jb?Math.sin(this.a)*9:0)));
  if(m==='open'){g.globalCompositeOperation='lighter';g.fillStyle='rgba(120,240,224,'+(.25+.15*Math.sin(this.t*.3))+')';g.beginPath();g.ellipse(X,Y-20,9,11,0,0,TAU);g.fill();g.globalCompositeOperation='source-over';const k=1-this.c/this.op;g.fillStyle='#1d1428';g.fillRect(Math.round(X-11),Math.round(Y-44),22,4);g.fillStyle='#9cf0e4';g.fillRect(Math.round(X-10),Math.round(Y-43),Math.round(20*k),2)}
  else if(this.awake&&this.hp<this.maxhp){g.fillStyle='#1d1428';g.fillRect(Math.round(X-11),Math.round(Y-44),22,4);g.fillStyle='#dc4038';g.fillRect(Math.round(X-10),Math.round(Y-43),Math.round(20*this.hp/this.maxhp),2)}}}
Husk.prototype.hits_=0;SPAWN.husk=s=>new Husk(s);
CHARMS.tin={n:'Tin Heart',d:'Parry a blow, and get half a heart back.',c:PAL.steel};
// where they stand. Never anywhere you have to go through one
const NOBS={barrow:[[30,14],[52,26],[66,12]],longacre:[[118,60],[246,40],[330,70],[398,58]],highmarket:[],gannet:[[24,30]],keep:{r1:[[4,3],[10,3]],hall:[[6,4],[23,4]],a1:[[11,4]],c1:[[7,4]]},tomb:{t1:[[4,5]],t4:[[7,5]]},crypt:{p3:[[7,5]]}};
{const g0=getMap,done=new WeakSet();getMap=function(id){const m=g0(id),N=NOBS[id];if(!N||done.has(m))return m;done.add(m);const taken=new Set(m.spawns.map(s=>s.tx+','+s.ty)),free=(x,y,r)=>{const k=y*m.w+x;if(x<2||y<2||x>=m.w-2||y>=m.h-2||r&&(x*T<r.x+T||x*T>=r.x+r.w-T||y*T<r.y+T||y*T>=r.y+r.h-T))return false;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,-1],[0,1]]){const q=k+a+b*m.w;if(m.sol[q]||m.obj[q]>1||m.face[q]||taken.has(x+a+','+(y+b))||[TR.WATER,TR.PIT,TR.LAVA,TR.WALL,TR.VOID,TR.SHALLOW,TR.STAIR].includes(m.ter[q]))return false}return true};
  const put=(x,y,r)=>{for(let d=0;d<9;d++)for(let j=-d;j<=d;j++)for(let i=-d;i<=d;i++)if(Math.max(Math.abs(i),Math.abs(j))===d&&free(x+i,y+j,r)){const s={x:(x+i)*T+8,y:(y+j)*T+15,tx:x+i,ty:y+j,t:'husk'};if(r)s.room=r.id;taken.add(s.tx+','+s.ty);m.spawns.push(s);return}};
  if(Array.isArray(N))N.forEach(([x,y])=>put(x,y));else for(const k in N){const r=m.rooms.find(r=>r.id===k);if(r)N[k].forEach(([x,y])=>put(fl(r.x/T)+x,fl(r.y/T)+y,r))}return m};
 const L0=loadMap;loadMap=function(...a){const r=L0(...a);if(!G.ents.some(e=>e instanceof Tells))add(new Tells());return r};
 const s0=stepWorld;stepWorld=function(...a){const r=s0(...a);if(G.t%20===0&&!F('tip:nobv')&&F('crownfall')&&!VN&&!G.lock&&!G.script&&!G.dlg){const e=G.ents.find(e=>e instanceof Husk&&!e.dead&&near(e,P,112)&&(!G.map.theme||e.rid===G.room.id));if(e){setF('tip:nobv');vanePop(()=>say('Vane','That is a *Husk*. There is nobody *in* it, so there is nothing to hit. Wait for *it* to hit *you*, and swing just as the blade *glints*.'))}}return r}}
