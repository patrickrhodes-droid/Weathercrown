'use strict';
// ---------- the big rides and moving pieces of the later dungeons ----------
const flagOn=v=>!v||evalIf(v);
// a race of shallow water that carries you off. In the Tidehall it runs the other way when the tide turns
class Flow extends Obj{constructor(s){super(s);this.flat=1;this.w=(s.w||1)*T;this.h=(s.h||1)*T;this.x0=s.x-8;this.y0=s.y-15}
 get v(){const d=DIR[this.s.dir],r=this.s.rev&&F('st:'+G.map.id)?-1:1;return[d[0]*r,d[1]*r]}
 has(x,y){return x>this.x0&&x<this.x0+this.w&&y>this.y0&&y<this.y0+this.h}
 update(){this.t++;const v=this.v,sp=(this.s.v||1.9)*(P.st==='roll'||P.st==='dash'?1.35:1);if(this.t%2===0)for(let i=0;i<Math.max(1,this.w*this.h/3000);i++){part({x:this.x0+rnd(this.w),y:this.y0+rnd(this.h),vx:v[0]*rnd(1.6,2.6),vy:v[1]*rnd(1.6,2.6),life:14,c:pick(['#fff','#c4e8fc','#8cc4f0']),s:pick([1,2])})}
  if(this.has(P.x,P.y-4)&&P.z<70&&!P.plat&&!G.lock&&!['hook','fall','drown','dead','hop'].includes(P.st)){const n=G.flowT===G.t?0:1;G.flowT=G.t;if(n)move(P,v[0]*sp,v[1]*sp);if(this.t%14===0)Snd.fx('step')}}
 draw(g,cx,cy){const v=this.v,n=v[0]?fl(this.w/16):fl(this.h/16),m=v[0]?fl(this.h/16):fl(this.w/16);g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<n;i++)for(let j=0;j<m;j++){if((i+j)%2)continue;const q=((this.t*1.2+i*16)%(n*16)),a=v[0]?(v[0]>0?q:n*16-q):j*16+8,b=v[0]?j*16+8:(v[1]>0?q:n*16-q),X=Math.round(this.x0+a-cx),Y=Math.round(this.y0+b-cy);for(let k=0;k<4;k++){if(v[0])g.fillRect(X-v[0]*k,Y-k,1,1),g.fillRect(X-v[0]*k,Y+k,1,1);else g.fillRect(X-k,Y-v[1]*k,1,1),g.fillRect(X+k,Y-v[1]*k,1,1)}}}}
const raftArt=(g,X,Y,w,h,t)=>{g.fillStyle='rgba(12,16,48,.35)';g.fillRect(X-w-1,Y-h+4,w*2+2,h*2+1);g.fillStyle='#1d1428';g.fillRect(X-w-1,Y-h-1,w*2+2,h*2+4);const n=fl(h*2/8);for(let i=0;i<n;i++){const y=Y-h+i*8;g.fillStyle=i%2?'#a87444':'#b8844c';g.fillRect(X-w,y,w*2,8);g.fillStyle='#d4a468';g.fillRect(X-w,y,w*2,2);g.fillStyle='#7c5030';g.fillRect(X-w,y+7,w*2,1);g.fillStyle='#e8c890';g.fillRect(X-w,y+2,3,4);g.fillRect(X+w-3,y+2,3,4)}g.fillStyle='#7c5030';g.fillRect(X-w,Y+h,w*2,2);for(const x of[-w+8,w-11]){g.fillStyle='#e4d8c0';g.fillRect(X+x,Y-h,3,h*2)}};
// a float that rises and falls a whole storey with the tide. Stand on it and turn the valve
class Float extends Plat{constructor(s){super(Object.assign({w:3,h:3,to:[0,0]},s));this.raft=0;this.chk()}
 get here(){return(F('st:'+G.map.id)?1:0)===this.s.st&&flagOn(this.s.need)}chk(){this.hidden=!this.here;this.isPlat=this.here?1:0}
 update(){this.t++;this.vx=this.vy=0;this.chk()}under(e){return this.here&&super.under(e)}
 draw(g,cx,cy){raftArt(g,Math.round(this.x-cx),Math.round(this.y-cy+Math.sin(this.t*.05)),this.w,this.h);const X=Math.round(this.x-cx),Y=Math.round(this.y-cy);g.fillStyle='#dca438';for(let i=0;i<18;i++){const a=i/18*TAU;g.fillRect(Math.round(X+Math.cos(a)*11),Math.round(Y+Math.sin(a)*11),2,2)}const up=this.s.st===1;for(let i=0;i<6;i++){g.fillStyle='#fce088';g.fillRect(X-i,Y+(up?-5+i:5-i),i*2+1,1)}g.fillRect(X-1,Y+(up?0:-4),3,5)}}
{const old=flipSt;flipSt=function(){const f=P.plat instanceof Float&&P.plat.here&&P.z<=0?P.plat:null;old();if(!f)return;const s=f.s,n=G.map.rooms.find(r=>r.id===s.to2),dx=P.x-f.x,dy=P.y-f.y;G.lock++;G.warping=1;P.plat=null;P.z=0;P.st='idle';P.inv=60;G.fadeTo=1;G.fadeSpd=.07;Snd.fx('splash');G.onDark=()=>{P.place(n.x+s.at[0]*T+8+dx,n.y+s.at[1]*T+8+dy);P.dir='down';G.room=n;enterRoom();camSnap();for(const e of G.ents)if(e instanceof Float){e.chk();if(e.rid===n.id&&e.under(P))P.plat=e}G.fadeTo=0;G.lock--;G.warping=0;toast(s.st?'Up with the tide':'Down with the tide')}}}
// ---- the raft. It goes where the water goes. Stay on, jump the beams, and deal with whoever climbs aboard ----
class Raft extends Plat{constructor(s){super(Object.assign({w:3,h:2.4,to:[0,0]},s));this.raft=1;this.always=1;const b=[s.x-s.path[0][0]*T,s.y-7-s.path[0][1]*T];this.pts=s.path.map(([x,y])=>[x*T+b[0],y*T+b[1]]);this.len=0;this.seg=[0];for(let i=1;i<this.pts.length;i++){this.len+=hyp(this.pts[i][0]-this.pts[i-1][0],this.pts[i][1]-this.pts[i-1][1]);this.seg.push(this.len)}this.d=0;this.go=0;this.on_=0;this.off_=0;this.sp=0;this.sit()}
 at(d){for(let i=1;i<this.pts.length;i++)if(d<=this.seg[i]||i===this.pts.length-1){const k=clamp((d-this.seg[i-1])/(this.seg[i]-this.seg[i-1]),0,1);return[lerp(this.pts[i-1][0],this.pts[i][0],k),lerp(this.pts[i-1][1],this.pts[i][1],k)]}}
 sit(){[this.x,this.y]=this.at(this.d);this.vx=this.vy=0}
 dock(){const a=this.pts[0],b=this.pts.at(-1);this.d=hyp(P.x-a[0],P.y-a[1])<=hyp(P.x-b[0],P.y-b[1])?0:this.len;this.go=0;this.sp=0;this.rider=0;this.on_=0;for(const e of G.ents)if(e instanceof Boarder)e.dead=true;this.sit()}
 roomIn(){this.dock()}
 update(){this.t++;this.keep();this.vx=this.vy=0;if(!G.room||G.room.id!==this.rid)return;const on=P.plat===this&&P.z<=0;if(on)this.rider=1;else if(P.z<=0)this.rider=0;
  if(!this.go){this.on_=on&&!G.lock?this.on_+1:0;if(!on&&this.t%30===0&&!this.under(P)&&P.z<=0&&!['fall','drown'].includes(P.st)){const o=this.d;this.dock();if(o!==this.d)puff(this.x,this.y,8,['#fff','#c4e8fc'])}if(this.on_>34){this.go=this.d<=1?1:-1;this.gone=new Set();this.off_=0;this.stall=0;Snd.fx('unlock');Snd.fx('splash');toast(this.s.say||'Off we go')}return}
  if(!this.rider){if(++this.off_>60){this.dock();return}}else this.off_=0;
  // a gate across the water holds the raft until it is open
  const a=this.at(clamp(this.d+this.go*(this.w+10),0,this.len)),g=G.ents.find(e=>e instanceof WGate&&!e.open&&e.rid===this.rid&&e.hit(a[0],a[1]));if(g){this.sp*=.8;g.near=30}else this.sp=Math.min(this.s.v||1.15,this.sp+.03);
  this.d=clamp(this.d+this.go*this.sp,0,this.len);const[x,y]=this.at(this.d);this.vx=x-this.x;this.vy=y-this.y;this.x=x;this.y=y;if(this.rider&&P.z>0){P.x+=this.vx;P.y+=this.vy}
  if(this.t%5===0)part({x:this.x-Math.sign(this.vx)*this.w+rnd(-3,3),y:this.y+rnd(-this.h,this.h),vx:-this.vx*.5,vy:-.3,life:16,c:'#dff2ff',s:2});if(this.t%40===0)Snd.fx('step');
  (this.s.ev||[]).forEach(([d,k,o],i)=>{if(this.gone.has(i)||(this.go>0?this.d<d*T:this.d>this.len-d*T))return;this.gone.add(i);if(k==='say')toast(o);else for(let n=0;n<by3(1,o||1,(o||1)+1);n++)later(1+n*34,()=>{if(this.go&&this.rider)add(new Boarder(this,k,n))})});
  if(this.go>0?this.d>=this.len:this.d<=0){this.go=0;this.sp=0;this.on_=-60;Snd.fx('land');shake(3)}}
 // a near miss still counts: hands on the edge and up
 under(e){const m=this.go?9:2;return Math.abs(e.x-this.x)<this.w+m&&Math.abs(e.y-3-this.y)<this.h+m}
 // keep the rider's feet on the logs
 keep(){if(this.go&&this.rider&&(P.z<=0||P.st==='hurt'||P.kx||P.ky)){P.x=clamp(P.x,this.x-this.w+5,this.x+this.w-5);P.y=clamp(P.y,this.y-this.h+8,this.y+this.h+2)}}
 draw(g,cx,cy){raftArt(g,Math.round(this.x-cx),Math.round(this.y-cy+Math.sin(this.t*.07)),this.w,this.h)}}
class Boarder extends Foe{constructor(r,k,n){super({x:r.x,y:r.y,t:'boarder',tx:-1,ty:n},{hp:k==='crab'?3.2:2.2,xp:4,fly:1,ghost:1,ink:PAL.orange,dmg:1});this.r=r;this.k0=k;this.rid=r.rid;this.sd=pick([-1,1]);this.lx=rnd(-10,10);this.ly=this.sd*(r.h+26);this.ty_=this.sd*(r.h-8);this.c=0;this.nodrop=1;this.pos();Snd.fx('splash');burst(this.x,this.y,8,WAT.slice(2),{up:1.6})}
 pos(){this.x=this.r.x+this.lx;this.y=this.r.y+this.ly+4}
 update(){if(this.kx||this.ky){this.lx+=this.kx;this.ly+=this.ky;this.kx*=.8;this.ky*=.8;if(hyp(this.kx,this.ky)<.3)this.kx=this.ky=0}this.pos();super.update();if(this.dead)return;if(this.c>24&&(Math.abs(this.lx)>this.r.w+6||Math.abs(this.ly)>this.r.h+7)){Snd.fx('splash');burst(this.x,this.y,10,WAT.slice(2),{up:2});this.dead=true;this.die()}this.pos()}
 step(){return 0}ai(){this.c++;if(this.c<22){this.ly=lerp(this.sd*(this.r.h+26),this.ty_,this.c/22);this.z=Math.sin(this.c/22*PI)*16;this.harmless=1;return}this.harmless=0;this.z=0;const dx=P.x-this.x,dy=P.y-this.y,d=hyp(dx,dy)||1,v=by3(.35,.5,.62);if(this.stun<=0){this.lx=clamp(this.lx+dx/d*v,-this.r.w-3,this.r.w+3);this.ly=clamp(this.ly+dy/d*v,-this.r.h-3,this.r.h+3)}}
 img(){return this.k0==='jelly'?mob('jelly',fl(this.t/12)%2):mob('crab',fl(this.t/6)%2)}}
// a beam slung across the water at chest height. Jump it, or roll under it
class Beam extends Obj{constructor(s){super(s);this.L=(s.len||4)*T;this.v=s.v===0?0:1;this.hazard=1}
 update(){const a=this.v?Math.abs(P.x-this.x)<8&&P.y>this.y-14&&P.y<this.y+this.L:Math.abs(P.y-6-this.y)<8&&P.x>this.x-8&&P.x<this.x+this.L;if(a&&P.z<9&&P.st!=='roll'&&!G.lock)P.hurt(1,P.x-(P.plat?P.plat.vx*9:0),P.y,{still:1})}
 get sortY(){return this.v?this.y+this.L:this.y+6}
 draw(g,cx,cy){const X=Math.round(this.x-cx),Y=Math.round(this.y-cy-14);if(this.v){g.fillStyle='rgba(12,16,48,.3)';g.fillRect(X-2,Y+12,6,this.L);g.fillStyle='#1d1428';g.fillRect(X-5,Y-9,10,this.L+3);g.fillStyle='#8c5c34';g.fillRect(X-4,Y-8,8,this.L+1);g.fillStyle='#c08850';g.fillRect(X-4,Y-8,3,this.L+1);for(let y=6;y<this.L;y+=16){g.fillStyle=(y/16|0)%2?'#fce060':'#dc4038';g.fillRect(X-4,Y-8+y,8,4)}}else{g.fillStyle='rgba(12,16,48,.3)';g.fillRect(X-8,Y+12,this.L,5);g.fillStyle='#1d1428';g.fillRect(X-9,Y-2,this.L+2,9);g.fillStyle='#8c5c34';g.fillRect(X-8,Y-1,this.L,7);g.fillStyle='#c08850';g.fillRect(X-8,Y-1,this.L,2);for(let x=6;x<this.L;x+=16){g.fillStyle=(x/16|0)%2?'#fce060':'#dc4038';g.fillRect(X-8+x,Y-1,4,7)}}}}
// a gate across the water: its own crystals lift it
class WGate extends Obj{constructor(s){super(s);this.L=(s.len||4)*T;this.v=s.v===0?0:1;this.k=0;this.near=0}
 get open(){const L=G.ents.filter(e=>e instanceof Crys&&e.rid===this.rid&&e.s.g===this.s.g);return L.length>0&&L.every(e=>e.done)}
 hit(x,y){return this.v?Math.abs(x-this.x)<10&&y>this.y-24&&y<this.y+this.L:Math.abs(y-this.y)<10&&x>this.x-16&&x<this.x+this.L}
 update(){this.t++;const o=this.open;if(o&&!this.was&&this.t>5){Snd.fx('door');Snd.jingle('secret');shake(6)}this.was=o;this.k+=((o?1:0)-this.k)*.08;if(this.near>0&&!o){this.near--;if(!this.said){this.said=1;toast(this.s.say||'Shut. Hit the crystal')}}}
 get sortY(){return this.v?this.y+this.L-8:this.y}
 draw(g,cx,cy){if(this.k>.95)return;const X=Math.round(this.x-cx),Y=Math.round(this.y-cy-14),u=Math.round(this.k*20);g.globalAlpha=1-this.k*.8;if(this.v)for(let y=0;y<this.L;y+=8){g.fillStyle='#1d1428';g.fillRect(X-7,Y+y-14-u,14,22);g.fillStyle=y%16?'#6c7a98':'#98a4bc';g.fillRect(X-6,Y+y-13-u,12,20);g.fillStyle='#d4dcec';g.fillRect(X-6,Y+y-13-u,2,20);g.fillStyle='#3c4866';g.fillRect(X-1,Y+y-13-u,3,20);if(!(y%16)){g.fillStyle='#dca438';g.fillRect(X-6,Y+y-8-u,12,3)}}else for(let x=0;x<this.L;x+=8){g.fillStyle='#1d1428';g.fillRect(X-8+x,Y-14-u,7,28);g.fillStyle='#98a4bc';g.fillRect(X-7+x,Y-13-u,5,26);g.fillStyle='#d4dcec';g.fillRect(X-7+x,Y-13-u,2,26)}g.globalAlpha=1}}
Object.assign(SPAWN,{flow:s=>new Flow(s),float:s=>new Float(s),raft:s=>new Raft(s),beam:s=>new Beam(s),wgate:s=>new WGate(s)});
