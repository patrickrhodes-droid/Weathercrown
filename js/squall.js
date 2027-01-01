'use strict';
// ================= WEATHER THAT WILL NOT HOLD A CLOUD =================
// A few rooms have their own way across. In those the air is doing something you can see, and a cloud does not last in it.
// wind: clouds are torn off. rain: they wash out, and it soaks the cape as well
const SQUALL={'highloft.l2':'wind','highloft.l6':'wind','highloft.t1':'wind','highloft.t2':'wind','highloft.z4':'wind','keep.wind':'wind','keep.frost':'wind','keep.storm':'wind','keep.b1':'rain'};
const squall=()=>G.room&&G.map&&G.map.theme&&!(G.room.id==='b1'&&F('vet:keep'))?SQUALL[G.map.id+'.'+G.room.id]||0:0;
const soaked=()=>squall()==='rain';
// what is left of a cloud: it swells, and goes wherever the weather is going
class Tatter extends Ent{constructor(x,y,k){super(x,y);this.k=k;this.flat=1;this.always=1;this.z=0}
 update(){this.t++;const k=this.k;if(k==='wind'){this.x+=1+this.t*.16;this.y-=.3}if(this.t%2===0)part({x:this.x+rnd(-15,15),y:this.y+rnd(-9,9),vx:k==='wind'?rnd(2,4):rnd(-.4,.4),vy:k==='rain'?rnd(.6,1.4):rnd(-.3,.3),life:18,c:pick(['#fff','#d4e8fa','#9cb8dc']),r:rnd(1.5,4)});if(this.t>26)this.dead=true}
 draw(g,cx,cy){const k=Math.min(1,this.t/8)*(1-Math.max(0,this.t-10)/18),s=cloudSpr();if(k<=0)return;g.globalAlpha=Math.min(1,k+.2);g.drawImage(s,Math.round(this.x-cx-s.width*k/2),Math.round(this.y-cy-s.height*k/2),s.width*k,s.height*k);g.globalAlpha=1}}
{const u0=ITEMS.seed.use,SAY={wind:'The wind tears the cloud to rags',rain:'The rain washes the cloud away'};
 ITEMS.seed.use=function(v){const k=squall();if(!k)return u0.call(this,v);if(this.cdC>0)return;this.cdC=26;const a=this.z>0;add(new Tatter(this.x+(a?0:v[0]*25),this.y-3+(a?4:v[1]*24),k));Snd.fx('gust');if(!a)this.castPose();toast(SAY[k])};
 // say so at the door, once for each kind, to anybody it matters to
 const e0=enterRoom;enterRoom=function(first){e0(first);const k=squall();if(k&&!F('sq:'+k)&&(k==='rain'?S.items.brolly:S.items.seed)){setF('sq:'+k);later(40,()=>{if(squall()===k)toast({wind:'It is blowing hard in here. A cloud would not last',rain:'Pouring. Clouds wash out, and the cape is too wet to fill'}[k],230)})}}}
// what it looks like
function drawSquall(g){const k=squall();if(!k)return;const t=G.t,cx=G.cam.x,cy=G.cam.y;
 if(k==='rain'){rainOn(g,t,0,0,W,H,70,'rgba(176,196,236,.55)');for(let i=0;i<9;i++){const q=(t+i*7)%21,n=fl((t+i*7)/21);if(q>7)continue;const x=fl(hash2(i,n,5)*W),y=fl(24+hash2(i,n,6)*(H-30));g.fillStyle='rgba(212,228,255,'+(.7-q*.09)+')';g.fillRect(x-q,y,2,1);g.fillRect(x+q,y,2,1);if(q<4)g.fillRect(x,y-3+q,1,2)}}
 else if(k==='wind')for(let i=0;i<13;i++){const v=3+hash2(i,2)*2.4,L=14+fl(hash2(i,4)*26),x=((hash2(i,1)*400+t*v-cx*.6)%(W+80)+W+80)%(W+80)-60,y=fl(hash2(i,3)*H+Math.sin(t*.03+i)*5);g.fillStyle='rgba(255,255,255,'+(.24+.26*hash2(i,7))+')';for(let j=0;j<L;j+=3)g.fillRect(fl(x+j),y+Math.round(Math.sin((x+j)*.05+i)*2),3,1)}}
{const d0=drawWeather;drawWeather=function(g){d0(g);drawSquall(g)}}
// old saves: the umbrella was the balloonist's all along, and she has had second thoughts about it
{const e0=loadMap;loadMap=function(...a){const r=e0(...a);if(S&&S.sword>=0&&!G.noSave&&G.scene==='game'){if(S.items.brolly&&!F('cape')){setF('cape');later(120,()=>toast('Your umbrella is a Wind Cape now. Hop twice, then hold to glide',320))}else if(S.items.gust&&!F('dj')&&!F('djs')){setF('djs');later(150,()=>toast(subKeys('Press {jump} again in mid-air: the wind gives you a second hop').replace(/\*/g,''),300))}}return r}}

// ================= NOBODY LEAVES BY THE DOOR =================
// archers back away from you, and used to back right out of the room. Whatever pushes it, a foe stays inside its own four walls
function keepIn(){const r=G.room;if(!G.map||!G.map.theme||!r||G.scroll)return;for(const e of G.ents){if(!e.enemy||e.boss||e.dead||e.hidden||e.rid!==r.id)continue;const x=clamp(e.x,r.x+22,r.x+r.w-22),y=clamp(e.y,r.y+26,r.y+r.h-18);if(x===e.x&&y===e.y)continue;
  // only where there is a way out: along a solid wall the wall does the job
  const k=tAt(e.x,e.y-3),t=k<0?TR.VOID:G.map.ter[k];if(t===TR.WALL)continue;e.x=x;e.y=y;e.kx=e.ky=0;e.sd=-(e.sd||1);e.side=34}}
{const a0=Archer.prototype.ai;Archer.prototype.ai=function(){// with its back to the door it goes sideways instead
  if(this.side>0&&this.m!=='draw'){this.side--;if(this.see(170)){this.mv=1;this.toward(1.1,PI/2*this.sd);this.dir=dirOf(P.x-this.x,P.y-this.y);if(--this.cd<0){this.m='draw';this.c=0;Snd.fx('charge')}return}}a0.call(this)}}
{const s0_=stepWorld;stepWorld=function(...a){const r=s0_(...a);keepIn();return r}}
