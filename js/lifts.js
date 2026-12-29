'use strict';
// ================= GOING UP: anything that takes you to another floor is GOLD, tall, has arrows on it and says where it goes =================
// (a plain black grate with a puff of air is only ever a bounce)
const LFT={d:'#7c3c10',m:'#e08c20',l:'#fcd048',w:'#fff6c0'};
const liftRing=dn=>CA('liftring'+dn,()=>pix(46,30,p=>{const B=PAL.brass;for(let y=0;y<30;y++)for(let x=0;x<46;x++){const dx=(x-22.5)/21.5,dy=(y-14.5)/13,r=hyp(dx,dy);if(r>1)continue;if(r>.72){const a=Math.atan2(dy,dx),lit=.55-dy*.35-dx*.2+(r>.94?-.3:r<.79?-.25:.1),st=Math.abs(((a/(PI/4))%1+1)%1-.5)>.42;p.set(x,y,st?C(LFT.w):tone(B,clamp(lit,.05,.98),x,y))}else if(!dn)p.set(x,y,mix(C('#2c1444'),C('#a85c18'),clamp(1-r*1.5,0,1)))}p.outline(INK)}).cv());
const chev=(g,x,y,up,a)=>{g.globalAlpha=a;for(const[o,c,w]of[[1,'#4a1c08',9],[0,LFT.w,7]])for(let i=0;i<=w;i++){const v=up?i*.62:-i*.62;for(const e of[-1,1])g.fillRect!==0&&(g.fillStyle=c,g.fillRect(Math.round(x+e*i)-(o?1:0),Math.round(y+v)-(o?1:0),2+(o?1:0),o?6:4))}g.globalAlpha=1};
// where it goes, in words
function liftName(s){if(MAPS[s.to]&&!G.map.theme)return MAPS[s.to].name.replace(/^The /,'the ');const F1=FLOORS[G.map.id],to=floorOf(G.map.id,s.to),me=floorOf(G.map.id,s.room);if(!F1||to===me)return'';return F1.names[to].replace(/^The /,'the ')}
class LiftCol extends Obj{constructor(o,dn){super({x:o.x,y:o.y,tx:o.s.tx,ty:o.s.ty,t:'liftcol',room:o.s.room});this.o=o;this.dn=dn;this.sortY=o.y-3;this.t=o.s.tx*7;this.rid=o.rid}
 update(){this.t++;this.hidden=!!this.o.hidden;this.dead=this.o.dead}get light(){return this.dn?34:58}
 draw(g,cx,cy){const X=Math.round(this.x-cx),Y=Math.round(this.y-cy-7),H_=this.dn?46:104,t=this.t;
  for(let h=0;h<H_;h+=2){const k=1-h/H_,w=Math.round((this.dn?13:14)+h*.05+Math.sin(t*.09+h*.11)*1.2);g.globalAlpha=.36*k;g.fillStyle=LFT.l;g.fillRect(X-w,Y-h,w*2,2);g.globalAlpha=.75*k;g.fillStyle=LFT.w;g.fillRect(X-w,Y-h,1,2);g.fillRect(X+w-1,Y-h,1,2);g.fillStyle=LFT.m;g.fillRect(X-w-1,Y-h,1,2);g.fillRect(X+w,Y-h,1,2)}
  const n=this.dn?2:3,L=H_-8;for(let i=0;i<n;i++){const q=((t*.8+i*L/n)%L),h=this.dn?L-q:q;chev(g,X,Y-6-h,!this.dn,clamp(Math.min(q/12,(L-q)/(this.dn?14:26)),0,1))}g.globalAlpha=1}
 // drawn last of all, over everybody's heads
 over(g,cx,cy){if(this.hidden||G.dlg||G.lock||G.script||hyp(P.x-this.x,P.y-this.y)>58)return;const nm=liftName(this.o.s),s=nm?(this.dn?'Down to ':'Up to ')+nm:'Further up',w=Font.width(s)+10,X=clamp(Math.round(this.x-cx),fl(w/2)+4,W-fl(w/2)-4);let y=Math.round(this.y-cy)-64;if(y<30)y=Math.round(this.y-cy)+20;g.globalAlpha=.86;g.fillStyle=UI.ink;g.fillRect(X-fl(w/2),y,w,13);g.globalAlpha=1;g.fillStyle=LFT.l;g.fillRect(X-fl(w/2),y+13,w,1);Font.draw(g,s,X,y+3,LFT.l,{align:'c'})}}
const swirl=(g,X,Y,t)=>{for(let a=0;a<3;a++)for(let i=0;i<9;i++){const r=2+i*1.45,q=t*.1+a*TAU/3-i*.3;g.fillStyle=i<3?LFT.w:i<6?LFT.l:LFT.m;g.fillRect(Math.round(X+Math.cos(q)*r),Math.round(Y+Math.sin(q)*r*.6),2,1)}};
{const col=(o,dn)=>{if(!o.col_)o.col_=add(new LiftCol(o,dn))};
 // up a floor, on foot or on the wing: step on and press the button, or just jump into it
 const u0=Shaft.prototype.update;Shaft.prototype.update=function(){col(this,0);this.verb='Ride up';this.iw=17;this.ih=15;u0.call(this)};
 Shaft.prototype.interact=function(){if(this.up||P.z>0||G.lock||G.warping||P.carry||hyp(P.x-this.x,P.y-this.y)>30)return;P.z=.5;P.vz=4.1;P.vented=20;P.air2=0;P.jumpUp=1;this.up=1;Snd.fx('gust')};
 Shaft.prototype.draw=function(g,cx,cy){const X=Math.round(this.x-cx),Y=Math.round(this.y-cy-7);g.drawImage(liftRing(0),X-24,Y-16);swirl(g,X,Y,this.t)};
 const d0=Drop.prototype.update;Drop.prototype.update=function(){col(this,1);d0.call(this)};
 Drop.prototype.draw=function(g,cx,cy){const m=G.map,k=this.s.ty*m.w+this.s.tx;if([1,-1,m.w,-m.w].some(q=>m.ter[k+q]===TR.PIT))return;g.drawImage(liftRing(1),Math.round(this.x-cx)-24,Math.round(this.y-cy)-23)};
 const v0=Updraft.prototype.update;Updraft.prototype.update=function(){col(this,this.s.down?1:0);v0.call(this)};
 Updraft.prototype.draw=function(g,cx,cy){const X=Math.round(this.x-cx),Y=Math.round(this.y-cy-7);g.drawImage(liftRing(0),X-24,Y-16);swirl(g,X,Y,this.t)}}
