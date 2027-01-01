'use strict';
// ================= BIRDS, UP TREES, WHERE THEY BELONG =================
// where the top of a picture is, column by column, so a bird can stand on it
const PTOPS=new WeakMap();
function topOf(s,dx){let a=PTOPS.get(s);if(!a){a=new Int16Array(s.width).fill(-1);const d=s.getContext('2d').getImageData(0,0,s.width,s.height).data;for(let x=0;x<s.width;x++)for(let y=0;y<s.height;y++)if(d[(y*s.width+x)*4+3]>120){a[x]=y;break}PTOPS.set(s,a)}return a[clamp(Math.round(s.width/2+dx),0,s.width-1)]}
const SITS=/^(scare|col|colb|lamp|lampp|bigoak|cherry|statue|strawking|ttower|lantree|house|well|fence|tower|light|crane|net|chapel|mill|stonehand|guardian|angel|hayrick|pillar|obelisk|signpost3|queenstat)$/;
const perchable=p=>p.s&&!p.air&&!p.far&&!p.when&&!p.if&&(p.tree||SITS.test(p.n||''));
function perchOn(p,dx=0){const t=topOf(p.s,dx);if(t<0)return null;const z=p.s.height-t-1;return z<12?null:{p,x:p.x+dx,y:p.y+.4,z:z-(p.tree?4:0)}}
function perches(x,y,r,f){const L=[];for(const p of G.map.props){if(Math.abs(p.x-x)>r||Math.abs(p.y-y)>r+60||!perchable(p))continue;if(f&&!f(p))continue;L.push(p)}return L}
// crows: up out of the way, and down on your head
{const A0=Crow.prototype.ai,D0=Crow.prototype.draw;
 Crow.prototype.find=function(){this.pk=1;if(G.map.theme||this.mine||G.stage)return;const used=new Set(G.ents.filter(e=>e instanceof Crow&&e.pt).map(e=>e.pt.p)),L=perches(this.x,this.y,200,p=>!used.has(p)&&hyp(p.x-this.x,p.y-this.y)<200).sort((a,b)=>hyp(a.x-this.x,a.y-this.y)-hyp(b.x-this.x,b.y-this.y));for(const p of L.slice(0,8)){const q=perchOn(p,0);if(q&&q.z>18){this.pt=q;this.x=this.hx=q.x;this.y=this.hy=q.y;this.z=q.z;return}}};
 Crow.prototype.ai=function(){if(!this.pk&&this.m==='sit')this.find();const q=this.pt;if(!q){A0.call(this);return}
  if(this.m==='sit'){this.c++;this.x=q.x;this.y=q.y;this.z=q.z;if(this.see(88)){this.m='up';this.c=0;Snd.fx('caw');for(let i=0;i<5;i++)part({x:q.x+rnd(-8,8),y:q.y-q.z+rnd(0,6),vx:rnd(-.5,.5),vy:rnd(.1,.5),g:.02,life:40,c:pick(q.p.tree?PAL.leaf:PAL.slate),s:2})}return}
  const z0=this.z;A0.call(this);if(this.m==='sit'){this.m='land';this.c=0;this.lz=[this.x,this.y,z0]}else if(this.m==='up'&&z0>27)this.z=Math.max(26,z0-1.3);
  if(this.m==='land'){const k=Math.min(1,++this.c/34);this.x=lerp(this.lz[0],q.x,k);this.y=lerp(this.lz[1],q.y,k);this.z=lerp(this.lz[2],q.z,k)+Math.sin(k*PI)*8;this.mv=1;if(k>=1){this.m='sit';this.z=q.z}}};
 // while it is landing the old code must not think it is diving
 const A1=Crow.prototype.ai;Crow.prototype.ai=function(){if(this.m==='land'){const q=this.pt,k=Math.min(1,++this.c/34);this.x=lerp(this.lz[0],q.x,k);this.y=lerp(this.lz[1],q.y,k);this.z=lerp(this.lz[2],q.z,k)+Math.sin(k*PI)*8;if(k>=1){this.m='sit';this.z=q.z}return}A1.call(this)};
 Crow.prototype.draw=function(g,cx,cy){if(this.pt&&this.m==='sit'){let s=mob('crow',2);const look=fl(this.t/70)%3===0;if(look!==P.x<this.x)s=flipped(s);if(this.fl>3)s=tinted(s,'#fff',.9);spr(g,s,this.x-cx,this.y-cy+2-this.z);return}D0.call(this,g,cx,cy)}}
// songbirds and gulls: in the branches, on the chimney, on the lamp. Come too near and they find another one
{const mine=c=>c.k==='bird'||c.k==='gull',s0=stepCritters,d0=drawCritter;let M0=null;
 const taken=()=>new Set(G.crit.filter(c=>c.pt).map(c=>c.pt.p)),spot=(x0,y0,x1,y1,away)=>{const u=taken(),cx=(x0+x1)/2,cy=(y0+y1)/2,L=perches(cx,cy,Math.max(x1-x0,y1-y0)/2+20,p=>p.x>x0&&p.x<x1&&p.y-p.s.height>y0&&p.y-p.s.height<y1&&!u.has(p)&&hyp(p.x-P.x,p.y-P.y)>(away||44));for(let i=0;i<8&&L.length;i++){const p=pick(L),q=perchOn(p,p.tree?rint(-7,7):rint(-fl(p.s.width*.28),fl(p.s.width*.28)));if(q)return q}return null},
 view=k=>{const a=G.cam.x,b=G.cam.y;return[a-k,b-k*.5,a+VW+k,b+VH+k]},
 go=(c,q)=>{c.pt=q;c.m='fly';c.f0=[c.x,c.y,c.z];c.n=Math.max(16,Math.round(hyp(q.x-c.x,(q.y-q.z)-(c.y-c.z))/2));c.i=0;c.a=q.x<c.x?PI:0};
 stepCritters=function(){const old=G.critM===G.map?G.crit.filter(c=>c.pt||c.off):[];G.crit=G.crit.filter(c=>!c.pt&&!c.off);s0();const fresh=G.crit.filter(mine);G.crit=G.crit.filter(c=>!mine(c)).concat(old);const m=G.map;if(!m||m.theme||m.def.sky||YARDS[m.id])return;const ks=CRIT[m.pal]||[],has=ks.some(k=>k==='bird'||k==='gull');
  const mk=q=>({k:pick(ks.filter(k=>k==='bird'||k==='gull')),x:q.x,y:q.y,z:q.z,t:rint(0,99),a:chance(.5)?0:PI,c:pick(['#a87444','#5c78b4','#c85040','#d8a840']),pt:q,m:'sit',w:rint(240,900)});
  if(has&&M0!==m){M0=m;for(let i=0;i<4;i++){const q=spot(...view(30));if(q)G.crit.push(mk(q))}}
  if(has&&fresh.length&&!isNight()&&G.crit.filter(mine).length<5){const q=spot(...view(0));if(q){const c=mk(q),l=chance(.5);c.x=l?G.cam.x-12:G.cam.x+VW+12;c.y=q.y;c.z=q.z+rnd(10,40);go(c,q);G.crit.push(c)}}
  for(const c of G.crit){if(!mine(c))continue;c.t++;if(c.off){c.z+=1.1;c.x+=c.vx;c.y+=c.vy;continue}
   if(c.m==='fly'){const k=Math.min(1,++c.i/c.n),q=c.pt,e=k*k*(3-2*k);c.x=lerp(c.f0[0],q.x,e);c.y=lerp(c.f0[1],q.y,e);c.z=lerp(c.f0[2],q.z,e)+Math.sin(k*PI)*16;if(k>=1){c.m='sit';c.w=rint(300,1000)}continue}
   const d=hyp(P.x-c.pt.x,(P.y-c.pt.y)*1.2),scare=d<(P.riding?60:30)&&(P.moving||P.riding||P.swT>0);if(c.t%40===0&&chance(.4))c.a=c.a?0:PI;if(scare||--c.w<0&&!isNight()){const q=spot(...view(scare?40:10),scare?80:40);if(c.k==='bird'&&chance(.4)&&onView(c))Snd.fx('tweet');if(q)go(c,q);else if(scare){c.off=1;const a=Math.atan2(c.y-P.y,c.x-P.x);c.vx=Math.cos(a)*2;c.vy=-.4;c.a=c.vx<0?PI:0}else c.w=300}}
  G.crit=G.crit.filter(c=>!mine(c)||c.x>G.cam.x-90&&c.x<G.cam.x+VW+90&&c.y-c.z>G.cam.y-90&&c.y-c.z<G.cam.y+VH+90)};
 const onView=c=>c.x>G.cam.x&&c.x<G.cam.x+VW&&c.y-c.z>G.cam.y&&c.y-c.z<G.cam.y+VH;
 drawCritter=function(g,c,cx,cy){if(!mine(c)||!c.pt&&!c.off){d0(g,c,cx,cy);return}const X=Math.round(c.x-cx),Y=Math.round(c.y-cy-c.z),l=c.a>1,B=(x,y,w,h,q)=>{g.fillStyle=q;g.fillRect(X+(l?-x-w:x),Y+y,w,h)},q=c.k==='gull'?'#f4f4fc':c.c,I='#1d1428';
  if(c.m==='fly'||c.off){const f=c.t%8<4;B(-4,-4,8,3,I);B(-3,-4,6,2,q);B(4,-4,2,1,'#fcb43c');if(f){B(-2,-8,4,5,I);B(-1,-7,2,4,q)}else{B(-2,-2,4,4,I);B(-1,-2,2,3,q)}return}
  const p=c.t%90<8?1:0,br=c.k==='gull'?'#c0c8d8':'#f0d8b0';B(-6,-3,3,2,I);B(-4,-5,7,6,I);B(-3,-4,5,4,q);B(-1,-2,3,2,br);B(0,-8+p,5,5,I);B(1,-7+p,3,3,q);B(3,-6+p,1,1,I);B(5,-6+p,2,1,'#fcb43c')}}
