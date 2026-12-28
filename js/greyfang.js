'use strict';
// Greyfang, the old wolf behind the west door. He never stands still to be hit.
// He stalks, then lunges two or three times running. He goes up where you can't see him and comes down on you.
// He howls the ceiling down, and calls his pack. Near the end he takes the light out of the room, and all you get is his eyes.
// After every one of those he has to get his breath back, and that is when you hit him
MOB.grey=f=>pix(60,44,p=>{const r=PAL.slate,m=PAL.white,ic=PAL.ice,G0=39;
 // legs: [x, foot shift, back row]
 const legs=[[[15,0,1],[20,0,0],[34,0,1],[39,0,0]],[[15,-5,1],[20,4,0],[34,5,1],[39,-4,0]],[[13,-3,1],[18,-2,0],[36,4,1],[41,5,0]],[[12,-9,1],[16,-8,0],[40,9,1],[43,10,0]],[[15,0,1],[20,0,0],[33,1,1],[38,2,0]],[[14,-2,1],[20,-1,0],[35,3,1],[41,4,0]],[[15,4,1],[20,-4,0],[34,-4,1],[39,5,0]]][f];
 const by=[24,23,29,22,23,27,24][f],air=f===3;
 for(const[x,s,b]of legs){const q=b?[r[0],r[0],r[1],r[1]]:r;p.limb(x,by+2,x+s*.45+(x<28?-2:1),(by+G0)/2,3,2.2,q);p.limb(x+s*.45+(x<28?-2:1),(by+G0)/2,x+s,air?by+9:G0-1,2.1,1.6,q);p.ell(x+s+1,air?by+9:G0-.5,2.6,1.6,b?r[1]:r[2])}
 // tail
 const ty=[by+4,by-3,by+4,by-6,by+7,by+8,by-3][f];p.limb(11,by-2,2,ty,3.4,2.2,r);p.limb(5,(by-2+ty)/2+1,1.5,ty+.5,2.4,1.2,m);
 // body, high at the shoulder
 p.ell(19,by,10.5,6.6,r);p.ell(30,by-1,12,8,r);p.ell(27,by+4,11,3.2,r[3]);
 // mane, spiked with frost
 const hx=[45,46,47,48,40,47,46][f],hy=[by-8,by-6,by-2,by-4,by-14,by+3,by-6][f];
 p.ell(35,by-4,8.5,8.4,m);p.limb(36,by-4,hx-3,hy+1,7.4,5.6,m);
 for(const[x,y,a]of[[25,by-8,-2.2],[29,by-10,-1.9],[33,by-12,-1.8],[37,by-12,-1.6]])p.poly([[x-3,y+4],[x+Math.cos(a)*6,y+Math.sin(a)*6],[x+3,y+4]],x%2?ic[3]:m[3]);
 // head
 if(f===4){p.ell(hx,hy,5.6,5.4,r);p.limb(hx+2,hy-2,hx+8,hy-10,3.4,2,r);p.limb(hx+4,hy+2,hx+9,hy-3,2,1.2,r[1]);p.poly([[hx-6,hy-1],[hx-11,hy-5],[hx-4,hy-5]],r[1]);p.set(hx+9,hy-11,INK);p.rect(hx+2,hy-2,3,1,INK);p.poly([[hx+6,hy-5],[hx+9,hy-4],[hx+8,hy-7]],m[3])}
 else{p.ell(hx,hy,6.2,5.8,r);p.ell(hx-1,hy+3,5,3.4,m);p.limb(hx+3,hy+2,hx+10,hy+3,3.4,2.2,r);p.rect(hx+10,hy+1,3,2,INK);
  p.poly([[hx-5,hy-3],[hx-6,hy-11],[hx,hy-5]],r[1]);p.poly([[hx-1,hy-4],[hx+1,hy-11],[hx+4,hy-3]],r[2]);
  const o=[0,0,1,2,0,2,0][f];if(o){p.poly([[hx+3,hy+5],[hx+11,hy+5],[hx+9,hy+6+o],[hx+4,hy+6+o]],INK);p.rect(hx+9,hy+5,1,2+(o>1?1:0),'#fff');p.rect(hx+5,hy+5,1,2,'#fff')}else{p.rect(hx+4,hy+5,8,1,INK);p.rect(hx+9,hy+5,1,2,'#fff')}
  if(f===5){p.rect(hx+6,hy+7,3,5,PAL.red[2]);p.rect(hx+1,hy-1,4,1,INK)}else{p.rect(hx+1,hy-1,3,2,'#9ce8fc');p.rect(hx+2,hy-1,1,2,'#fff');p.line(hx,hy-3,hx+4,hy-2,INK)}
  p.line(hx-1,hy-4,hx+3,hy+3,PAL.red[1])}
 p.outline(INK)});
class Alpha extends Wolf{
 constructor(s){super(s,{hp:19,xp:30,dmg:1,big:1,ink:PAL.slate,kbm:0,hw:11,bw:14,bh:30,noIce:1});this.name='Greyfang';this.mini=1;this.hp=this.maxhp=this.maxhp*Math.pow(Math.max(1,P.swordDmg()),1.15);this.cd=50;this.took=this.tookT=this.brace=this.more=0;this.pack=[];this.calls=0;this.last=''}
 roomIn(){if(!this.dead){Snd.play('mini');G.boss=this}}
 after(){if(this.sn)this.sn.dead=true;for(const e of this.pack)if(!e.dead){e.dead=true;puff(e.x,e.y-6,10,['#fff','#c8dcf0'])}miniWon(this)}
 get low(){return this.hp<this.maxhp*.5}get open(){return this.m==='pant'||this.m==='dig'||this.m==='crash'}
 to(m){this.m=m;this.c=0;this.mv=0;this.z=0}
 aim(){this.a=lead(this,by3(0,4,7));this.flip=Math.cos(this.a)<0}
 touch(){if(this.lull>0){this.lull--;return}if(this.m===''&&!this.hidden){const z=this.z;this.z=0;super.touch();this.z=z}}
 // in the air or in the dark there is nothing to hit
 guard(k,o){return this.hidden||this.z>20||this.m==='back'||this.m==='dash'}
 on(k,o){const s0=this.stun,r=super.on(k,o);if(this.stun>s0){if(this.m||this.brace>0)this.stun=s0;else{this.stun=Math.min(this.stun,by3(45,30,22));this.brace=this.stun+by3(90,150,190)}}return r}
 hit(d,o,k){if(this.open)d*=1.5;else d*=by3(.8,.45,.4);if(!this.open&&k==='sword'){Snd.fx('clink');burst(this.x,this.y-18,4,PAL.ice,{life:10})}super.hit(d,o,k)}
 onHit(){this.took++;this.tookT=100}
 update(){if(this.brace>0)this.brace--;if(this.tookT>0&&--this.tookT===0)this.took=0;super.update()}
 bite(r=17,dmg=2){if(Math.abs(P.x-this.x)<r&&P.y-8<this.y+4&&P.y>this.y-20&&P.z<13&&P.hurt(dmg,this.x,this.y)!==false)this.hitP=1}
 back(){this.took=0;this.to('back');this.a=Math.atan2(this.y-P.y,this.x-P.x);const c=roomC();if(this.x+Math.cos(this.a)*50<c.l||this.x+Math.cos(this.a)*50>c.r)this.a=Math.atan2(this.y-P.y,c.x-this.x);Snd.fx('jump')}
 lunge(n,wt){this.more=n;this.to('wind');this.wt=wt;this.lk=0;this.aim()}
 // somewhere on the edge of the room, not beside you
 edge(){const c=roomC();let b=null;for(let i=0;i<20;i++){const q=rint(0,2),x=q===0?c.l+4:q===1?c.r-4:clamp(P.x+rnd(-70,70),c.l+20,c.r-20),y=q===2?c.t:clamp(P.y+rnd(-30,30),c.t+10,c.b);if(hyp(x-P.x,y-P.y)>70){b=[x,y];break}}b=b||[P.x<c.x?c.r-4:c.l+4,c.y];this.x=b[0];this.y=b[1]}
 free(){const c=roomC();for(let i=0;i<40&&boxBlocked(this,this.x,this.y);i++){const a=Math.atan2(c.y-this.y,c.x-this.x);this.x+=Math.cos(a)*2;this.y+=Math.sin(a)*2}}
 snow(n){const me=this,R=G.room;const f=new Fx(R.x+R.w/2,R.y+R.h+60,n,(g,X,Y,k,t)=>{if(me.dead||!me.dark)return;const a=Math.min(1,t/20,(n-t)/14)*Math.min(1,me.dark/14)*.62;g.fillStyle='rgba(14,16,44,'+Math.max(0,a)+')';g.fillRect(0,0,W,H);g.fillStyle='rgba(220,236,255,'+Math.max(0,a)+')';for(let i=0;i<46;i++){const x=((i*53+t*(3.2+i%3))%(W+30))-15,y=((i*37+t*(1.1+i%2*.5))%(H+20))-10;g.fillRect(Math.round(x),Math.round(y),3+i%3,1)}
   if(me.m==='eyes'&&me.c>me.wt*.25){const x=Math.round(me.x-G.cam.x),y=Math.round(me.y-G.cam.y-17),b=me.lk&&t%4<2?'#fff':'#9ce8fc',o=me.c<me.wt*.35?1:2;g.fillStyle='#0c0616';g.fillRect(x-7,y-1,15,o+2);g.fillStyle=b;g.fillRect(x-6,y,4,o);g.fillRect(x+3,y,4,o);if(me.lk){g.fillStyle='#dc4038';for(let i=1;i<9;i++)g.fillRect(Math.round(x+Math.cos(me.a)*i*14+t%7),Math.round(y+15+Math.sin(me.a)*i*14),4,2)}}});f.always=1;this.sn=add(f)}
 ai(){const m=this.m,d=hyp(P.x-this.x,P.y-this.y);this.c++;const c=this.c;
  if(m==='wind'){if(c<this.wt-by3(20,15,13))this.aim();else if(!this.lk){this.lk=1;lockOn(this)}if(c>this.wt){this.to('leap');this.hitP=0;Snd.fx('swing3');puff(this.x,this.y,4)}return}
  if(m==='leap'){const v=by3(3.3,3.9,4.4);this.z=Math.sin(Math.min(1,c/24)*PI)*9;const b=this.step(Math.cos(this.a)*v,Math.sin(this.a)*v);if(!this.hitP)this.bite();if(c>=24||b&&c>6){this.z=0;Snd.fx('land');puff(this.x,this.y,4);if(this.more-->0)this.lunge(this.more,by3(32,24,18));else this.to('pant')}return}
  if(m==='pant'||m==='dig'||m==='crash'){if(m!=='dig'&&c%16===8)part({x:this.x+(this.flip?-18:18),y:this.y-14,vx:this.flip?-.4:.4,vy:-.2,life:18,c:'#e8f4ff',s:2});if(c>(m==='crash'?by3(160,130,104):m==='dig'?by3(90,70,54):by3(100,78,58))||this.took>=(m==='crash'?by3(10,9,8):by3(9,6,5))&&c>18)this.back();return}
  if(m==='back'){this.z=Math.sin(Math.min(1,c/16)*PI)*12;this.step(Math.cos(this.a)*3.4,Math.sin(this.a)*3.4);this.flip=P.x<this.x;if(c>=16){Snd.fx('land');if(this.cross&&foeLv()){this.cross=0;this.last='lunge';this.lunge(this.low?1:0,by3(40,26,20))}else{this.to('');this.lull=20;this.cd=rint(6,by3(50,30,18))}}return}
  // straight up, out of sight. The shadow finds you, stops, and then so does he
  // stand there swinging and the frost in his mane goes off in your face
  if(m==='bristle'){if(c===this.wt){Snd.fx('shatter');shake(9);burst(this.x,this.y-14,26,PAL.ice,{up:1.8,v:3});if(hyp(P.x-this.x,(P.y-this.y)*1.2)<40&&P.z<15)P.hurt(2,this.x,this.y)}if(c>this.wt+16){this.cross=chance(.5)?1:0;this.back()}return}
  if(m==='coil'){this.flip=P.x<this.x;if(c>this.wt){this.to('up');Snd.fx('jump');shake(4);puff(this.x,this.y,10)}return}
  if(m==='up'){this.z=Math.min(150,c*7);if(c>20){const n=by3(80,64,54);if(c<20+n){const v=by3(1.25,1.65,2.05),a=Math.atan2(P.y-this.y,P.x-this.x);if(d>3){this.x+=Math.cos(a)*Math.min(v,d);this.y+=Math.sin(a)*Math.min(v,d)}}if(c===20+n){Snd.fx('alert');this.lk=1}const k=c-20-n-by3(20,14,10);if(k>0)this.z=Math.max(0,150-k*17);if(k>8){this.z=0;this.free();this.lk=0;this.bite(20,2);Snd.fx('slam');shake(14);puff(this.x,this.y,14);const w=new Wave(this.x,this.y,Infinity,1,1.7);w.rid=this.rid;add(w);if(this.twice){this.twice=0;this.to('coil');this.wt=by3(30,22,16)}else this.to('dig')}}return}
  // the howl: ice off the ceiling, and sometimes company
  if(m==='howl'){if(c===12){Snd.fx('roar');shake(12);add(new Fx(this.x,this.y-34,36,(g,X,Y,k)=>{g.fillStyle='#c8e4fc';const r=6+k*40;for(let i=0;i<26;i++){const a=i/26*TAU;g.fillRect(Math.round(X+Math.cos(a)*r),Math.round(Y+Math.sin(a)*r*.7),2,1)}}))}
   if(c===20&&this.call){this.call=0;const R=roomC();for(let i=0;i<by3(1,2,3);i++){const e=new Wolf({x:clamp(this.x+(i%2?-56:56),R.l+8,R.r-8),y:clamp(this.y+(i>1?34:0),R.t+14,R.b-4)});e.rid=this.rid;e.nodrop=i?1:0;if(boxBlocked(e,e.x,e.y)){e.x=R.x;e.y=R.y}add(e);this.pack.push(e);puff(e.x,e.y-6,10,['#fff','#c8dcf0'])}}
   const N=by3(3,5,8)+(this.low?2:0),q=(c-22)/by3(16,12,9);if(q>=0&&q<N&&q===fl(q)){const R=roomC();icicle(q%2?clamp(P.x+rnd(-54,54),R.l,R.r):P.x,q%2?clamp(P.y+rnd(-34,34),R.t+14,R.b):P.y)}if(c>22+N*by3(16,12,9)+16){this.to('');this.lull=10;this.cd=rint(10,30)}return}
  // lights out
  if(m==='hush'){if(c===1){Snd.fx('roar');this.dark=1;this.snow(9999)}this.dark=Math.min(40,this.dark+1);if(c>30){this.hidden=true;this.left=by3(2,3,4);this.to('eyes');this.wt=by3(66,50,40);this.lk=0;this.edge()}return}
  if(m==='eyes'){this.hidden=true;if(c<this.wt-by3(18,13,10))this.a=lead(this,by3(0,3,6));else if(!this.lk){this.lk=1;Snd.fx('alert')}if(c>this.wt){this.hidden=false;this.to('dash');this.hitP=0;this.flip=Math.cos(this.a)<0;Snd.fx('swing3')}return}
  if(m==='dash'){const v=by3(4.6,5.6,6.4),R=roomC();this.x+=Math.cos(this.a)*v;this.y+=Math.sin(this.a)*v;if(c%2===0)puff(this.x,this.y,1,['#fff','#c8dcf0']);if(!this.hitP)this.bite(18,2);if(c>6&&(this.x<R.l||this.x>R.r||this.y<R.t||this.y>R.b)||c>70){this.x=clamp(this.x,R.l,R.r);this.y=clamp(this.y,R.t,R.b);if(--this.left>0){this.to('eyes');this.wt=by3(60,42,32);this.lk=0;this.hidden=true;puff(this.x,this.y-8,8,['#fff','#c8dcf0']);this.edge()}else{this.dark=0;if(this.sn)this.sn.dead=true;this.free();Snd.fx('slam');shake(14);puff(this.x,this.y-8,14);this.took=0;this.to('crash')}}return}
  this.hidden=false;if(!this.see(260)){this.roam(.5);return}
  // his own time: round and round you, just out of reach
  this.pack=this.pack.filter(e=>!e.dead);if(this.took>=by3(5,3,2)&&d<64){this.took=0;this.to('bristle');this.wt=by3(44,30,23);Snd.fx('charge');this.fl=7;return}
  this.mv=1;this.toward(by3(1,1.2,1.35),this.sd*(d>86?.4:d<52?2.2:1.5));if(chance(.01))this.sd*=-1;this.flip=P.x<this.x;if(--this.cd>0)return;
  const share=this.hp/this.maxhp;if(this.calls<by3(1,1,2)&&share<[.6,.3][this.calls]){this.calls++;this.call=1;this.last='howl';this.to('howl');return}
  const o=['lunge','lunge','up'];if(this.pack.length<2)o.push('howl');if(this.low)o.push('hush','hush','up');let k=pick(o);for(let i=0;i<9&&k===this.last;i++)k=pick(o);this.last=k;
  if(k==='lunge')this.lunge(by3(0,1,2)+(this.low?1:0),by3(42,32,27));else if(k==='up'){this.to('coil');this.wt=by3(38,28,22);this.twice=this.low&&foeLv()?1:0;Snd.fx('charge')}else this.to(k)}
 img(){const m=this.m;return mob('grey',m==='wind'||m==='coil'||m==='dig'||m==='bristle'?2:m==='leap'||m==='dash'||m==='back'||m==='up'?3:m==='howl'||m==='hush'?4:m==='pant'||m==='crash'?5:this.mv?[0,1,0,6][fl(this.t/6)%4]:0)}
 draw(g,cx,cy){if(this.m==='up'&&this.c>14){const X=Math.round(this.x-cx),Y=Math.round(this.y-cy),k=this.lk&&this.c%4<2,w=Math.round(10+(1-Math.min(1,this.z/150))*8+8);g.fillStyle=k?'rgba(220,64,56,.75)':'rgba(12,6,22,.5)';g.beginPath();g.ellipse(X,Y-2,w,w*.42,0,0,TAU);g.fill();if(this.z>=150)return}super.draw(g,cx,cy)}
 extra(g,X,Y){if(this.m==='bristle'){const k=this.c/this.wt,on=this.c>=this.wt,r=40,q=this.c%6<3;if(!on){for(let i=0;i<44;i++){const a=i/44*TAU;g.fillStyle=q?'#fff':'#5cb4f0';g.fillRect(Math.round(X+Math.cos(a)*r),Math.round(Y+Math.sin(a)*r/1.2),2,1)}for(let i=0;i<9;i++){const a=-PI*.12-i/8*PI*.76,L=5+k*9;g.fillStyle=q?'#fff':'#9ce8fc';for(let z=9;z<9+L;z++)g.fillRect(Math.round(X+Math.cos(a)*z*1.3),Math.round(Y-16+Math.sin(a)*z),2,2)}}else{const z=Math.min(1,(this.c-this.wt)/7);if(z<1)for(let i=0;i<14;i++){const a=i/14*TAU;for(let j=0;j<4;j++){g.fillStyle=j<2?'#fff':'#9ce8fc';g.fillRect(Math.round(X+Math.cos(a)*(r*z-j*3)),Math.round(Y-8+Math.sin(a)*(r*z-j*3)/1.2),3,3)}}}}
  if((this.m==='wind')&&this.c>4){for(let i=0;i<5;i++){const r=20+i*12+(this.c*1.3%12);g.fillStyle=this.lk?(this.c%4<2?'#fff':'#dc4038'):'#9ce8fc';g.fillRect(Math.round(X+Math.cos(this.a)*r)-1,Math.round(Y-3+Math.sin(this.a)*r)-1,3,2)}}}
}
