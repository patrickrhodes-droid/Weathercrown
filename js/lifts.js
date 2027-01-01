'use strict';
// ================= GOING UP: the airs that take you to another floor are a warm, slow gold. The little white ones are only ever a bounce =================
const LFT={d:'#7c3c10',m:'#c88c40',l:'#f0cc78',w:'#fff2cc'};
const liftRing=dn=>CA('liftring'+dn,()=>pix(38,26,p=>{const B=PAL.brass,K=PAL.slate;for(let y=0;y<26;y++)for(let x=0;x<38;x++){const dx=(x-18.5)/17.5,dy=(y-12.5)/11,r=hyp(dx,dy);if(r>1)continue;const lit=clamp(.5-dy*.32-dx*.18,.05,.95);if(r>.88)p.set(x,y,tone(K,lit,x,y));else if(r>.77)p.set(x,y,tone(B,lit*.8,x,y));else p.set(x,y,mix(C(dn?'#120a1c':'#1e1230'),C(dn?'#2a1a34':'#6c4428'),clamp(1-r*1.5,0,1)))}p.outline(INK)}).cv());
class LiftCol extends Obj{constructor(o,dn){super({x:o.x,y:o.y,tx:o.s.tx,ty:o.s.ty,t:'liftcol',room:o.s.room});this.o=o;this.dn=dn;this.sortY=o.y-3;this.t=o.s.tx*7;this.rid=o.rid}
 update(){this.t++;this.hidden=!!this.o.hidden;this.dead=this.o.dead}get light(){return this.dn?20:40}
 draw(g,cx,cy){const X=Math.round(this.x-cx),Y=Math.round(this.y-cy-7),H_=this.dn?34:78,t=this.t;
  for(let h=0;h<H_;h+=2){const k=1-h/H_,w=Math.round((this.dn?10:11)+h*.05+Math.sin(t*.05+h*.09)*1.3);g.globalAlpha=(this.dn?.1:.17)*k;g.fillStyle=LFT.l;g.fillRect(X-w,Y-h,w*2,2);g.fillRect(X-w+3,Y-h,w*2-6,2)}
  // a few slow motes, going the way you would
  for(let i=0;i<(this.dn?6:9);i++){const q=((t*(.3+i%3*.09)+i*37)%H_),h=this.dn?H_-q:q,k=clamp(Math.min(q/14,(H_-q)/22),0,1);g.globalAlpha=.75*k;g.fillStyle=i%3?LFT.l:LFT.w;const s=i%4?1:2;g.fillRect(Math.round(X+Math.sin(t*.03+i*2.1)*(8+h*.04)),Y-Math.round(h),s,s)}g.globalAlpha=1}}
const swirl=(g,X,Y,t)=>{for(let a=0;a<3;a++)for(let i=0;i<9;i++){const r=2+i*1.15,q=t*.05+a*TAU/3-i*.3;g.fillStyle=i<2?LFT.l:LFT.m;g.fillRect(Math.round(X+Math.cos(q)*r),Math.round(Y+Math.sin(q)*r*.6),2,1)}};
{const col=(o,dn)=>{if(!o.col_)o.col_=add(new LiftCol(o,dn))};
 // up a floor, on foot or on the wing: step on and press the button, or just jump into it
 const u0=Shaft.prototype.update;Shaft.prototype.update=function(){col(this,0);this.quiet=1;this.iw=17;this.ih=15;u0.call(this)};
 Shaft.prototype.interact=function(){if(this.up||P.z>0||G.lock||G.warping||P.carry||hyp(P.x-this.x,P.y-this.y)>30)return;P.z=.5;P.vz=4.1;P.vented=20;P.air2=0;P.glN=GLIDE_V;P.jumpUp=1;this.up=1;Snd.fx('gust')};
 Shaft.prototype.draw=function(g,cx,cy){const X=Math.round(this.x-cx),Y=Math.round(this.y-cy-7);g.drawImage(liftRing(0),X-20,Y-14);swirl(g,X,Y,this.t)};
 const d0=Drop.prototype.update;Drop.prototype.update=function(){col(this,1);d0.call(this)};
 Drop.prototype.draw=function(g,cx,cy){const m=G.map,k=this.s.ty*m.w+this.s.tx;if([1,-1,m.w,-m.w].some(q=>m.ter[k+q]===TR.PIT))return;g.drawImage(liftRing(1),Math.round(this.x-cx)-20,Math.round(this.y-cy)-21)};
 const v0=Updraft.prototype.update;Updraft.prototype.update=function(){col(this,this.s.down?1:0);v0.call(this)};
 Updraft.prototype.draw=function(g,cx,cy){const X=Math.round(this.x-cx),Y=Math.round(this.y-cy-7);g.drawImage(liftRing(0),X-20,Y-14);swirl(g,X,Y,this.t)}}
