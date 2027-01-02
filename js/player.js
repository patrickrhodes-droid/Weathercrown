'use strict';
const ANG={right:0,down:PI/2,left:PI,up:-PI/2};
// how long the cape holds the air, in ticks: a plain jump, and off a vent. HOP2 is the whole of a double jump
const GLIDE=21,GLIDE_V=190,HOP2=36;
const P={glN:0,airN:0,isPlayer:true,x:0,y:0,z:0,vz:0,hw:5,hh:8,dir:'down',st:'idle',tm:0,inv:0,anim:0,moving:false,lvl:0,vx:0,vy:0,kx:0,ky:0,combo:0,chg:0,hitSet:new Set(),carry:null,riding:null,auto:null,pushT:0,safeT:0,hidden:false,air2:0,
 place(x,y){Object.assign(this,{x,y,z:0,vz:0,st:'idle',tm:0,kx:0,ky:0,vx:0,vy:0,carry:null,chg:0,inv:40,pushT:0,hidden:false,plat:null,buf:0});if(this.riding){this.riding.x=x;this.riding.y=y;G.later.push([1,()=>{if(this.riding&&!G.ents.includes(this.riding)){this.riding.dead=false;add(this.riding)}}])}},
 look:{get:(d,q)=>heroSpr(d,q)},
 swordDmg(){return S.sword<0?.5:SWORDS[S.sword].dmg},
 magic(){return 1+.16*S.mind},
 front(d=10){const v=DIR[this.dir];return{x:this.x+v[0]*d,y:this.y-5+v[1]*d}},
 hurt(n,sx,sy,o={}){if((this.st==='roll'&&this.tm<15||this.st==='dash')&&S.tech.riposte&&!this.rip&&!G.lock){this.rip=95;G.slow=22;Snd.fx('parry');burst(this.x,this.y-10,12,PAL.brass,{v:2,life:18})}if(this.inv>0||this.st==='dead'||this.st==='fall'||this.st==='drown'||G.lock||G.scroll||G.cheat||this.st==='get')return false;
  if(o.fire&&worn('stone'))n=Math.ceil(n/2);if(wears('plate')&&n>1)n-=1;if(wears('furs')&&frosty()||wears('oils')&&soggy())n=Math.max(1,Math.ceil(n/2));if(worn('briar')&&!this._bp){this._bp=1;strike({x:this.x-20,y:this.y-24,w:40,h:34},'ring',{dmg:1,kb:4,x:this.x,y:this.y,stun:30});this._bp=0}S.hp=Math.max(0,S.hp-Math.ceil(n));this.inv=worn('snail')?94:G.boss?[72,62,54][foeLv()]:[62,54,44][foeLv()];G.sn=0;this.bl=1;Snd.fx('hurt');shake(6);G.stop=4;this.chg=0;this.drop();
  if(this.riding){const h=this.riding;h.v=0;if(n>=2||h.shy>0){this.riding=null;h.home();h.off=0;h.goto=0;Snd.fx('neigh');toast('Knocked out of the saddle!');const a=Math.atan2(this.y-sy,this.x-sx);this.kx=Math.cos(a)*4;this.ky=Math.sin(a)*4;this.st='hurt';this.tm=-8;this.z=6;this.vz=1.6}else h.shy=240}else if(!o.still&&!['cart','kite'].includes(this.st)){const a=Math.atan2(this.y-sy,this.x-sx);this.kx=Math.cos(a)*3.4;this.ky=Math.sin(a)*3.4;if(this.st!=='hook'){this.st='hurt';this.tm=12}}
  if(S.hp<=0)this.die();return true},
 die(){if(S.red>0&&!G.noRevive){} this.st='dead';this.tm=0;this.riding=null;G.lock++;Snd.stop();later(20,()=>Snd.jingle('dead'));later(130,()=>gameOver())},
 heal(n){S.hp=Math.min(S.maxhp,S.hp+n)},
 drop(){if(this.carry){const c=this.carry;this.carry=null;add(new Thrown(this.x,this.y,c,0,0))}},
 cost(n){if(worn('candle'))n=Math.max(1,n-1);if(this.cdC>0)return false;if(S.mp<n){Snd.fx('no');G.mpFlash=20;return false}S.mp-=n;this.cdC=26;this.mpT=80;return true},
 update(){
  if(this.inv>0)this.inv--;if(this.rip>0)this.rip--;if(this.cdA>0)this.cdA--;if(this.cdC>0)this.cdC--;if(this.mpT>0)this.mpT--;this.scarfStep();if(this.edgeT>0){this.edgeT--;if(this.edgeT%6===0&&!this.hidden){const c={ember:PAL.fire,frost:PAL.ice,storm:PAL.storm,gust:PAL.wind}[this.edge],a=ANG[this.dir];part({x:this.x+Math.cos(a)*9+rnd(-4,4),y:this.y-9+Math.sin(a)*9+rnd(-4,4),vy:-.3,life:14,c:css(pick(c)),s:2})}}this.tm++;const lock=G.lock>0||this.st==='dead';
  if(this.riding)return this.ride(lock);
  // jumping
  this.glide=false;if(this.z>0)this.airN++;else this.airN=0;if(S.items.brolly&&this.glN>0&&this.z>0&&this.vz<0&&In.down('jump')&&!G.lock&&!['plunge','dash','hook','fall'].includes(this.st)&&!soaked()){this.glN--;this.vz=Math.max(this.vz,this.glN>GLIDE?-.31:-.34);this.glide=true;if(G.t%9===0)part({x:this.x+rnd(-14,14),y:this.y-this.z-30,vy:-.6,life:14,c:'#e0fcdc',s:1})}if(this.z>0||this.vz>0){this.z+=this.vz;this.vz-=this.glide?.04:worn('feather')?.165:.185;if(this.z<=0){this.z=0;this.vz=0;this.land()}}
  if(this.plat){if(this.z<=0){this.x+=this.plat.vx;this.y+=this.plat.vy}if(!this.plat.under(this)&&this.z<=0)this.plat=null}
  if(this.kx||this.ky){move(this,this.kx,this.ky);this.kx*=.82;this.ky*=.82;if(hyp(this.kx,this.ky)<.3)this.kx=this.ky=0}
  const f=this['s_'+this.st];
  if(this.st==='dead')return;
  if(f)f.call(this,lock);else this.s_walk(lock);
  if(!['fall','drown','hook','dead','get','cart','kite'].includes(this.st))this.ground();
 },
 vec(lock){if(this.auto){const a=this.auto;if(typeof a==='function'){const r=a();if(r)return r;this.auto=null;return[0,0]}if(a.t-->0)return[a.x||0,a.y||0];this.auto=null;return[0,0]}return lock?[0,0]:[In.vecx,In.vecy]},
 s_idle(l){this.s_walk(l)},
 s_walk(lock){
  let[ix,iy]=this.vec(lock);const air=this.z>0,k=tAt(this.x,this.y-3),ter=k>=0?terAt(this.x,this.y-3):0;
  if(ix||iy){if(!air||true){if(!(this.chg>0&&S.sword>=0)){const d=DIR[this.dir];if(!(ix===d[0]&&ix!==0||iy===d[1]&&iy!==0))this.dir=ix&&iy?(DIR[this.dir][0]===-ix||DIR[this.dir][1]===-iy?(ix<0?'left':'right'):this.dir):ix<0?'left':ix>0?'right':iy<0?'up':'down';
     if(ix&&!iy)this.dir=ix<0?'left':'right';else if(iy&&!ix)this.dir=iy<0?'up':'down'}}}
  let sp=1.42*(this.auto&&this.auto.sp||1)*(S.f.soles&&!G.map.theme&&!this.auto&&!G.trial&&!G.stage?1.1:1)*(worn('laces')&&!this.auto&&!G.trial&&!G.stage?1.1:1)*(wears('silks')&&!this.auto&&!G.trial&&!G.stage?1.08:1);if(ix&&iy)sp*=.76;if(this.carry)sp*=.8;if(this.chg>14)sp*=.7;if(air)sp=(ix&&iy?1.2:1.6)*(this.glide?1.12:1)*(worn('feather')?1.08:1);
  if(!air){if((ter===TR.SHALLOW||ter===TR.MUD)&&!wears('frog'))sp*=ter===TR.MUD?.62:.8;if(G.map.obj[k]===OB.TALL)sp*=.86}
  let tx=ix*sp,ty=iy*sp;
  if(ter===TR.ICE&&!air&&!lock){this.vx+=(tx*1.15-this.vx)*(wears('furs')?.2:.055);this.vy+=(ty*1.15-this.vy)*(wears('furs')?.2:.055);tx=this.vx;ty=this.vy}else{this.vx=tx;this.vy=ty}
  // teeter on the brink before going over: nobody should fall by accident
  if(!air&&!lock&&(tx||ty)&&!this.plat&&ter!==TR.PIT&&ter!==TR.ICE){const pit=(x,y)=>terAt(x,y-3)===TR.PIT&&!G.ents.some(e=>e.isPlat&&!e.dead&&e.under({x,y}));const px=tx&&pit(this.x+tx+sgn(tx)*2,this.y),py=ty&&pit(this.x,this.y+ty+sgn(ty)*2),pd=!px&&!py&&tx&&ty&&pit(this.x+tx,this.y+ty);if(px||py||pd){this.brinkT=(this.brinkT||0)+1;if(this.brinkT<20){if(px||pd)tx=0;if(py||pd)ty=0;this.teet=6;if(this.brinkT%6===1)puff(this.x+sgn(ix)*5,this.y,1)}}else this.brinkT=0}else if(!tx&&!ty)this.brinkT=0;
  this.moving=!!(ix||iy);const ox=this.x,oy=this.y;const hit=(tx||ty)?move(this,tx,ty):0;
  if(this.moving){this.anim+=air?0:.125*sp/1.3;if(!air&&fl(this.anim*2)!==this.lastStep){this.lastStep=fl(this.anim*2);if(this.lastStep%2)footfall(ter);if(ter===TR.SHALLOW)burst(this.x,this.y,3,WAT.slice(3),{up:.8,life:12});else if((ter===TR.PATH||ter===TR.SAND||ter===TR.ASH)&&this.lastStep%2)puff(this.x,this.y,1,['#e4cc9c'])}}else this.anim=0;
  if(hit&&!lock&&!air)this.bump(hit,ix,iy,ox,oy,sp);else this.pushT=0;
  if(lock)return;this.actions(air)},
 // corner help, pushing blocks, hopping off ledges
 bump(hit,ix,iy,ox,oy,sp){
  if(!!ix!==!!iy){const horiz=!!ix,moved=Math.abs(this.x-ox)+Math.abs(this.y-oy)>.05;if(!moved){for(let n=2;n<=7;n++)for(const s of[-1,1]){const nx=this.x+(horiz?ix*2:s*n),ny=this.y+(horiz?s*n:iy*2);if(!boxBlocked(this,nx,ny)&&!boxBlocked(this,this.x+(horiz?0:s),this.y+(horiz?s:0))){if(horiz)this.y+=s*Math.min(1,sp);else this.x+=s*Math.min(1,sp);return}}
    const o=this.hitS;if(o&&o.push&&!o.moving){this.pushT++;this.st='walk';this.pose='push';if(this.pushT>14){o.shove(ix,iy);this.pushT=0}return}
    if(!G.map.theme){this.pushT++;if(this.pushT>7){this.pushT=0;this.hopOff(ix,iy)}return}}}
  this.pushT=0},
 hopOff(ix,iy){const m=G.map,L=this.lvl;if(!L)return;for(let d=1;d<=5;d++){const x=this.x+ix*(8+d*16-8),y=this.y+iy*(d*16-4),k=tAt(x,y-3);if(k<0)return;if(m.face[k])continue;if(m.hgt[k]>=L)continue;const e={x,y,hw:5,hh:8,lvl:m.hgt[k],isPlayer:1,z:0};if(boxBlocked(e,x,y))continue;const x0=this.x,y0=this.y,n=16+d*3;this.st='hop';this.tm=0;this.hop={x0,y0,x1:x,y1:y,n,l:m.hgt[k]};Snd.fx('jump');return}},
 s_hop(){const h=this.hop,t=Math.min(1,this.tm/h.n);this.x=lerp(h.x0,h.x1,t);this.y=lerp(h.y0,h.y1,t);this.z=Math.sin(t*PI)*(h.zz||12)+.01;if(t>=1){this.z=0;this.vz=0;this.st='idle';this.lvl=h.l??this.lvl;Snd.fx('land');puff(this.x,this.y,4);if(h.cb)h.cb()}},
 actions(air){
  this.pose=null;
  if(In.hit('jump')&&this.jump())return;
  if(air){if((In.hit('act')||In.hit('roll'))&&S.tech.dash&&!this.dashed&&!this.carry){this.dashed=1;this.st='dash';this.tm=0;const n=hyp(In.vecx,In.vecy)||1,f=DIR[this.dir];this.rv=In.vecx||In.vecy?[In.vecx/n,In.vecy/n]:f;Snd.fx('roll');return}if(In.hit('atk')&&S.tech.slam&&S.sword>=0&&!this.carry&&this.z>4){this.st='plunge';this.tm=0;this.vz=1.4;this.hitSet.clear();Snd.fx('swing3');return}if(In.hit('i1'))this.use(S.i1);if(In.hit('i2'))this.use(S.i2);return}
  if(this.carry){if(In.hit('act')||In.hit('roll')||In.hit('atk')||(this.carry.bomb&&(In.hit('i1')||In.hit('i2')))){const v=DIR[this.dir],c=this.carry;this.carry=null;const p=this.moving||!c.bomb?2.7:1.6;add(new Thrown(this.x,this.y,c,v[0]*p,v[1]*p));Snd.fx('throw');this.st='toss';this.tm=0}return}
  if(In.hit('atk')){if(S.sword>=0)this.swing(0);return}
  if(In.down('atk')&&S.sword>=0){this.chg++;if(this.chg===34){Snd.fx('charge')}if(this.chg>34&&this.chg%5===0){const a=ANG[this.dir]+rnd(-.4,.4);part({x:this.x+Math.cos(a)*18,y:this.y-8+Math.sin(a)*18,vy:-.3,life:12,c:'#fff',s:1})}}
  else if(this.chg>34){this.chg=0;this.st='spin';this.tm=0;this.hitSet.clear();Snd.fx('spin');return}else this.chg=0;
  if(In.hit('i1')){this.use(S.i1);return}if(In.hit('i2')){this.use(S.i2);return}
  if(In.hit('roll')){this.rollGo();return}if(In.hit('act'))this.act();
  if(In.hit('hint'))hintKey()},
 jump(){if(this.z>0)return this.hop2();if(S.items.boots&&this.z<=0&&!this.carry){this.glN=GLIDE;this.airN=0;this.vz=this.plat&&this.plat.bounce?3.95:2.62;this.z=.1;this.jumpUp=1;this.air2=0;this.plat=null;Snd.fx('jump');puff(this.x,this.y,3);this.st='walk';this.chg=0;return true}return false},
 // the second hop, once you carry the wind. Pressed early or late it comes to much the same distance: three tiles with room to spare, and four if you are very good
 hop2(){if(!S.items.gust||this.air2||this.carry||!this.jumpUp||G.lock||!['idle','walk'].includes(this.st))return false;this.air2=1;const T=Math.max(1,HOP2-this.airN),gr=worn('feather')?.165:.185;this.vz=this.z>26?Math.max(this.vz,1.9):clamp((gr*T*T/2-this.z)/T,.95,3.1);this.glide=false;Snd.fx('gust');puff(this.x,this.y-this.z*.6,8,['#e0fcdc','#84e0b0','#fff']);for(let i=0;i<10;i++){const a=i/10*TAU;part({x:this.x+Math.cos(a)*5,y:this.y-this.z+Math.sin(a)*3,vx:Math.cos(a)*1.5,vy:Math.sin(a)*.8+.3,life:14,c:i%2?'#e0fcdc':'#84e0b0',s:2})}setF('dj');return true},
 s_dash(){this.vz=Math.max(this.vz,0);if(this.tm<11){move(this,this.rv[0]*3.2,this.rv[1]*3.2);this.inv=Math.max(this.inv,2);part({x:this.x,y:this.y-this.z-8,life:12,c:'#e0fcdc',r:3})}else this.st='walk'},
 land(){this.jumpUp=0;this.dashed=0;Snd.fx('land');puff(this.x,this.y,3);const m=G.map;if(m.theme)return;let k=tAt(this.x,this.y-3);if(k>=0&&m.face[k]){for(const d of[-8,-12,-16,8,12,16,20]){const q=tAt(this.x,this.y+d-3);if(q>=0&&!m.face[q]&&!boxBlocked({x:this.x,y:this.y+d,hw:5,hh:8,lvl:m.hgt[q],z:0,isPlayer:1},this.x,this.y+d)){this.y+=d;k=q;break}}}
  if(k>=0)this.lvl=m.hgt[k];if(boxBlocked(this,this.x,this.y)){for(let r=2;r<20;r+=2)for(const[dx,dy]of[[0,-r],[0,r],[-r,0],[r,0],[r,r],[-r,r],[r,-r],[-r,-r]]){const q=tAt(this.x+dx,this.y+dy-3);if(q<0)continue;this.lvl=m.hgt[q];if(!m.face[q]&&!boxBlocked(this,this.x+dx,this.y+dy)){this.x+=dx;this.y+=dy;return}}this.x=this.safe.x;this.y=this.safe.y}},
 // what is under our feet
 ground(){if(this.z>0)return;const k=tAt(this.x,this.y-3);if(k<0)return;const t=terAt(this.x,this.y-3);
  if(this.plat)return;for(const e of G.ents)if(e.isPlat&&!e.dead&&e.under(this)){this.plat=e;return}
  if(t===TR.PIT){this.pitT=(this.pitT||0)+(this.st==='roll'?2.5:1);const cx=(k%G.map.w)*T+8,cy=fl(k/G.map.w)*T+11;this.x+=clamp(cx-this.x,-.5,.5);this.y+=clamp(cy-this.y,-.5,.5);if(this.pitT>5){this.st='fall';this.tm=0;this.drop();Snd.fx('fall')}return}this.pitT=0;
  if((t===TR.WATER||t===TR.LAVA)){this.st='drown';this.tm=0;this.lava=t===TR.LAVA;this.drop();Snd.fx(this.lava?'burn':'splash');burst(this.x,this.y,10,this.lava?PAL.fire:WAT.slice(2),{up:2});return}
  if(++this.safeT>12&&this.kx===0){this.safeT=0;if(![TR.ICE,TR.PIT].includes(t)&&!G.frozen.has(k)&&!boxBlocked(this,this.x,this.y)&&!G.ents.some(e=>e.hazard&&near(e,this,22)))this.safe={x:this.x,y:this.y,l:this.lvl}}},
 s_fall(){if(this.tm===31){if(G.map.theme&&G.room.def&&G.room.def.below)dropBelow();else this.respawn()}},s_drown(){if(this.tm>34)this.respawn()},
 respawn(){const T0=G.t;this.falls=(this.falls||[]).filter(t=>T0-t<540&&t<=T0);this.falls.push(T0);const again=this.falls.length>2&&G.entry&&G.entry.map===G.map.id;if(again){this.falls=[];this.safe=Object.assign({},G.entry);toast('Mind the gap. That one is too wide for now.')}this.x=this.safe.x;this.y=this.safe.y;this.lvl=this.safe.l??this.lvl;this.st='idle';this.z=0;this.vz=0;this.vx=this.vy=0;this.inv=0;const n=again||worn('cloud')&&!this.lava?0:this.lava?(worn('stone')?1:2):1;this.lava=false;S.hp=Math.max(0,S.hp-n);this.inv=70;this.bl=1;Snd.fx('hurt');if(S.hp<=0)this.die()},
 s_hurt(){if(this.tm>12)this.st='idle'},s_toss(){if(this.tm>9)this.st='idle'},s_get(){},s_glide(){},s_cart(){},s_kite(){if(this.kite)this.kite.fly()},s_cast(){if(this.tm>14)this.st='idle'},s_burst(){if(this.tm>18)this.st='idle'},
 // --- blade work ---
 swing(c){if(this.cdA>0)return;this.st=c===2?'thrust':'atk';this.tm=0;this.combo=c;this.hitSet.clear();this.buf=0;const[ix,iy]=[In.vecx,In.vecy];if(ix&&!iy)this.dir=ix<0?'left':'right';else if(iy&&!ix)this.dir=iy<0?'up':'down';const v=DIR[this.dir];if(c<2)Snd.fx(['swing','swing2'][c]);else Snd.fx('wind');this.lx=v[0]*1.25;this.ly=v[1]*1.25;
  if((S.sword===3&&S.hp>=S.maxhp||S.tech.m_day)&&c===2)later(7,()=>{const f=this.front(16);add(new Shot(f.x,f.y+4,v[0]*3.8,v[1]*3.8,{friendly:1,kind:'sword',dmg:this.swordDmg()*.6,spr:()=>swordSprite(S.sword,ANG[this.dir]),life:S.tech.m_day?50:36,pierce:1}))})},
 swingAng(){const n=this.atkLen(),t=clamp(this.tm/(n*.58),0,1),e=1-Math.pow(1-t,2.6),b=ANG[this.dir];return this.combo===0?b-1.9+e*3:b+1.6-e*3.1},
 atkLen(){return Math.round(14/(SWORDS[S.sword].spd))},
 s_atk(lock){const n=this.atkLen();if(this.tm<7){move(this,this.lx,this.ly);this.lx*=.72;this.ly*=.72}
  if(this.tm>=2&&this.tm<=n*.62)this.slash(1,3,false);
  if(!lock&&In.hit('atk')&&this.tm>(keepPress()?1:3))this.buf=1;if(!lock&&In.hit('jump')&&this.tm>5&&this.jump())return;if(!lock&&In.hit('act')&&this.tm>7&&(In.vecx||In.vecy)){this.st='idle';this.act();return}
  if(this.tm>=n*.82&&this.buf&&this.combo<2){this.swing(this.combo+1);return}
  if(this.tm>=n+3){this.st='idle';this.chg=In.down('atk')?1:0}},
 // the finisher: draw back, a held breath, then drive the point home and pay for it
 s_thrust(){const v=DIR[this.dir],k=SWORDS[S.sword].spd,W0=Math.round(8/k),t=this.tm-W0;if(t<0){move(this,-v[0]*.45,-v[1]*.45);return}
  if(t===0){Snd.fx('swing3');shake(2);puff(this.x-v[0]*6,this.y,4)}
  if(t<9){const q=4.4*(1-t/11);move(this,v[0]*q,v[1]*q);const L=SWORDS[S.sword].len+16,f={x:this.x+v[0]*L*.55,y:this.y-6+v[1]*L*.5},w=v[0]?L:18,h=v[1]?L:18;const rp=this.rip>0?2.2:1;strike({x:f.x-w/2,y:f.y-h/2,w,h},'sword',{dmg:this.swordDmg()*1.75*rp,kb:6.5,stun:worn('pommel')?60:0,x:this.x,y:this.y-4,set:this.hitSet,heavy:1,who:this});if(this.edgeT>0)strike({x:f.x-w/2,y:f.y-h/2,w,h},this.edge,{dmg:.8,kb:3,x:this.x,y:this.y-4,vx:v[0]*3,vy:v[1]*3,set:this.edgeSet=t===0?new Set():this.edgeSet||new Set(),who:this});hitTiles(f.x-w/2+3,f.y-h/2+3,f.x+w/2-3,f.y+h/2-3,'sword')}
  if(t>=(worn('sash')?13:21)){this.st='idle';this.cdA=worn('sash')?5:11}},
 slash(mult,kb,wide){const a=this.swingAng(),L=SWORDS[S.sword].len+(wide?6:3);const v=DIR[this.dir];const box={x:this.x+v[0]*L*.75-13-(v[1]?5:0),y:this.y-6+v[1]*L*.75-12-(v[0]?5:0),w:26+(v[1]?10:0),h:24+(v[0]?10:0)};
  const rp=this.rip>0?2.2:1;if(this.edgeT>0)strike(box,this.edge,{dmg:.8,kb:this.edge==='gust'?6:2,x:this.x,y:this.y-4,vx:v[0]*3,vy:v[1]*3,set:this.edgeSet=this.tm===2?new Set():this.edgeSet||new Set(),who:this});if(this.edgeT>0&&this.edge!=='gust'&&this.edge!=='storm')hitTiles(box.x+6,box.y+6,box.x+box.w-6,box.y+box.h-6,this.edge);
  strike(box,'sword',{crit:rp>1,dmg:this.swordDmg()*mult*rp,kb,x:this.x,y:this.y-4,set:this.hitSet,heavy:wide||S.sword===2,who:this});
  hitTiles(box.x+4,box.y+4,box.x+box.w-4,box.y+box.h-4,'sword');if(this.tm===4){const tip={x:this.x+Math.cos(a)*18,y:this.y-8+Math.sin(a)*18};if(G.map.theme&&tileBlocks(tAt(tip.x,tip.y),{z:0})&&G.map.ter[tAt(tip.x,tip.y)]===TR.WALL){Snd.fx('clink');burst(tip.x,tip.y,3,PAL.brass,{life:10})}}},
 s_spin(){const n=S.tech.whirl?46:24;if(S.tech.whirl&&this.tm===24){this.hitSet.clear();Snd.fx('spin')}if(this.tm%2===0){const b={x:this.x-28,y:this.y-34,w:56,h:54};strike(b,'sword',{dmg:this.swordDmg()*1.8,kb:5,x:this.x,y:this.y-4,set:this.hitSet,heavy:1,who:this});hitTiles(this.x-22,this.y-26,this.x+22,this.y+14,'sword')}const[ix,iy]=this.vec();move(this,ix*.9,iy*.9);if(this.tm>=n)this.st='idle'},
 s_plunge(){const[ix,iy]=this.vec();if(this.tm<8){this.vz=Math.max(this.vz,.2);move(this,ix*1.2,iy*1.2)}else if(this.z>0)this.vz=-3.4;if(this.z<=0&&this.tm>8){this.st='slam';this.tm=0;shake(8);Snd.fx('slam');puff(this.x,this.y,9);const b={x:this.x-24,y:this.y-22,w:48,h:36};strike(b,'sword',{dmg:this.swordDmg()*1.7,kb:4,x:this.x,y:this.y-4,heavy:1,who:this,ground:1});hitTiles(b.x+4,b.y+4,b.x+44,b.y+32,'sword');}},
 s_slam(){if(this.tm>12)this.st='idle'},
 s_roll(){const v=this.rv;{const fx=(worn('fox')?1.25:1)*(wears('maud')?1.12:1),q=(this.tm<3?2.6:this.tm<14?4.5-this.tm*.1:Math.max(.6,2-(this.tm-14)*.26))*fx;const hq=move(this,v[0]*q,v[1]*q);if(this.tm>11&&(In.hit('act')||In.hit('roll')))this.rbuf=1;if(hq&&this.tm<15&&!G.map.theme)bashTree();if(this.st!=='roll')return;if(this.tm===4||this.tm===8||this.tm===12)puff(this.x-v[0]*7,this.y,3);if(this.tm===16){puff(this.x+v[0]*5,this.y,4);Snd.fx('land')}}if(this.tm<15)this.inv=Math.max(this.inv,2);if(In.hit('atk')&&S.sword>=0&&this.tm>4&&!G.lock){if(!S.tech.lunge){this.swing(0);return}this.st='lunge';this.tm=0;this.hitSet.clear();Snd.fx('swing3');return}if(In.hit('jump')&&this.tm>6&&this.jump())return;if(this.tm>19){this.st='idle';if(this.rbuf&&!G.lock)this.rollGo()}},
 // always rolls: where the stick points, or the way you are facing
 rollGo(){this.rbuf=0;let x=In.vecx,y=In.vecy;if(!x&&!y)[x,y]=DIR[this.dir];const n=hyp(x,y)||1;this.st='roll';this.tm=0;this.chg=0;this.rv=[x/n,y/n];Snd.fx('roll');puff(this.x,this.y,3)},
 scarfStep(){const n=6,s=this.sc||(this.sc=Array.from({length:n},()=>({x:this.x,y:this.y-14,px:this.x,py:this.y-14})));const v=DIR[this.dir],ax=this.x-v[0]*4+(v[1]<0?3:v[1]>0?-4:0),ay=this.y-12-this.z-(this.riding?27:0);if(hyp(s[0].x-ax,s[0].y-ay)>40)for(const p of s){p.x=p.px=ax;p.y=p.py=ay}s[0].x=ax;s[0].y=ay;for(let i=1;i<n;i++){const p=s[i],vx=(p.x-p.px)*.8,vy=(p.y-p.py)*.8;p.px=p.x;p.py=p.y;p.x+=vx+Math.sin(G.t*.11+i*.9)*.05*(i/n)-v[0]*.03;p.y+=vy+.13}for(let k=0;k<2;k++)for(let i=1;i<n;i++){const a=s[i-1],b=s[i],dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy)||1,q=(d-2.5)/d;b.x-=dx*q;b.y-=dy*q}const fl0=this.y-this.z-2-(this.riding?27:0);for(const p of s)if(p.y>fl0)p.y=fl0},
 scarfDraw(g,cx,cy){const s=this.sc;if(!s)return;for(let i=1;i<s.length;i++){g.fillStyle='#2a1426';const w=i<4?4:3;g.fillRect(Math.round(s[i].x-cx)-2,Math.round(s[i].y-cy)-1,w+1,w)}for(let i=0;i<s.length;i++){g.fillStyle=dyeOf()[1][i%2?0:1];g.fillRect(Math.round(s[i].x-cx)-1,Math.round(s[i].y-cy),i<4?3:2,2)}},
 s_lunge(){const v=DIR[this.dir];if(this.tm<13){move(this,v[0]*3.8,v[1]*3.8);const f=this.front(14);strike({x:f.x-11,y:f.y-9,w:22,h:20},'sword',{dmg:this.swordDmg()*1.6,kb:5,x:this.x,y:this.y-4,set:this.hitSet,heavy:1,who:this});hitTiles(f.x-7,f.y-6,f.x+7,f.y+6,'sword');if(this.tm%2)puff(this.x,this.y,1)}if(this.tm>20)this.st='idle'},
 // --- the action button ---
 act(){const f=this.front(11);let best=null,bd=99;for(const e of G.ents){if(e.dead||!e.interact||e.hidden||G.game_&&G.game_.on_&&G.room&&G.game_.rid===G.room.id)continue;const w=(e.iw||12),h=(e.ih||12);const dx=Math.abs(e.x-f.x),dy=Math.abs(e.y-6-f.y);if(dx<w&&dy<h&&dx+dy<bd){best=e;bd=dx+dy}}
  if(best){best.interact();return}
  const k=tAt(f.x,f.y+1),o=k>=0?G.map.obj[k]:0;if(o===OB.ROCK||o===OB.POT||o===OB.BUSH){G.map.obj[k]=0;const kind=o===OB.ROCK?'rock':o===OB.POT?'pot':'bush';this.carry={spr:kind==='rock'?sm('rock',G.map.pal==='desert'?'sand':G.map.pal==='volcano'?'ash':''):kind==='pot'?sm('pot',potKind(G.map,k)||(G.map.theme==='ice'?'ice':G.map.theme==='tide'?'tide':'')):sm('bush',G.map.pal==='autumn'?'autumn':G.map.pal==='swamp'?'willow':G.map.pal==='forest'?'forest':''),kind,holds:kind==='pot'?potKind(G.map,k):''};Snd.fx('lift');this.st='toss';this.tm=0;return}
  if(this.moving)this.rollGo()},
 // --- tools and powers ---
 use(id){if(!id){return}const I=ITEMS[id];if(!I)return;const v=DIR[this.dir];if(this.z>0&&!I.air)return;I.use.call(this,v)},
 learnEdge(k){if(S.tech.edge){this.edge=k;this.edgeT=240}},
 castPose(){if(this.z<=0){this.st='cast';this.tm=0}},
 s_anchor(){const v=DIR[this.dir];if(this.tm===13){const f=this.front(15);shake(10);Snd.fx('slam');puff(f.x,f.y+6,10);strike({x:f.x-17,y:f.y-13,w:34,h:30},'anchor',{dmg:3,kb:7,x:this.x,y:this.y-4,heavy:1,who:this,ground:1});hitTiles(f.x-10,f.y-6,f.x+10,f.y+10,'anchor')}if(this.tm>30)this.st='idle'},
 s_hook(){const h=this.hk;if(!h||h.dead){this.st='idle';this.z=0;return}if(h.pull){const v=h.v,lx=h.x-v[0]*12,ly=v[1]>0?h.y-9:v[1]<0?h.y+9:h.y-2,dx=lx-this.x,dy=ly-this.y,d=hyp(dx,dy);this.z=2;if(d<4.5||this.tm>90){h.dead=true;this.x=lx;this.y=ly;this.st='idle';this.z=0;this.vz=0;this.pitT=0;Snd.fx('land');puff(lx,ly,4);if(boxBlocked(this,this.x,this.y))this.land();else if(!G.map.theme)this.lvl=G.map.hgt[tAt(this.x,this.y-3)];return}this.x+=dx/d*4;this.y+=dy/d*4}},
 // --- riding ---
 ride(lock){const h=this.riding,[ix,iy]=this.vec(lock);h.spurT=Math.max(0,h.spurT-1);if(h.shy>0)h.shy--;if(h.spurs<3+(F('spurs')?2:0)+(worn('oat')?2:0)&&++h.rest>100){h.rest=0;h.spurs++}
  if(this.kx||this.ky){this.kx=this.ky=0}
  if(this.z>0||this.vz>0){this.z+=this.vz;this.vz-=.17;if(this.z<=0){this.z=0;this.vz=0;Snd.fx('land');puff(this.x,this.y,6);if(h.leap){h.leap=null}}}
  if(h.leap){const L=h.leap;L.t++;const t=L.t/L.n;this.x=lerp(L.x0,L.x1,t);this.y=lerp(L.y0,L.y1,t);this.z=Math.max(.2,Math.sin(t*PI)*(L.hi||18));this.vz=0;if(t>=1){h.leap=null;this.z=0;Snd.fx('land');puff(this.x,this.y,L.hi?14:6);if(L.hi)shake(7);if(!G.map.theme)this.lvl=G.map.hgt[tAt(this.x,this.y-3)]||0}return this.rideEnd(h)}
  const top=h.spurT>0?3.5:2.15,n=ix&&iy?.74:1;h.v+=((ix||iy?top:0)-h.v)*(ix||iy?.07:.14);
  if(ix||iy){if(ix&&!iy)this.dir=ix<0?'left':'right';else if(iy&&!ix)this.dir=iy<0?'up':'down';else this.dir=ix<0?'left':'right';h.mx=lerp(h.mx||0,ix*n,.2);h.my=lerp(h.my||0,iy*n,.2)}
  this.moving=h.v>.3;const sv=[this.hw,this.hh];this.hw=8;this.hh=9;const ox=this.x,oy=this.y;const hit=move(this,(h.mx||0)*h.v,(h.my||0)*h.v);
  if(hit&&this.moving&&!lock){if(h.v>2.3&&this.leapOver(ix,iy,h)||h.spurT>0&&this.leapOver(ix,iy,h,1)&&this.leapOver(ix,iy,h)){}else{if(G.t-(h.nag??-999)>260&&this.leapOver(ix,iy,h,1)){h.nag=G.t;Snd.fx('neigh');toast(h.spurs>0?'Too slow to leap. Spur her on!':'Biscuit needs a breather first',130)}if(hyp(this.x-ox,this.y-oy)<.3)h.v*=.7;if((!!ix!==!!iy)){for(let q=2;q<=9;q++)for(const s of[-1,1]){const nx=this.x+(ix?ix*2:s*q),ny=this.y+(ix?s*q:iy*2);if(!boxBlocked(this,nx,ny)&&!boxBlocked(this,this.x+(ix?0:s),this.y+(ix?s:0))){if(ix)this.y+=s;else this.x+=s;q=99;break}}}}}
  [this.hw,this.hh]=sv;
  if(this.moving){h.an+=h.v*.055;if(fl(h.an*2)!==h.ls){h.ls=fl(h.an*2);if(this.z<=0){Snd.fx('hoof');if(h.v>2.6)puff(this.x,this.y,2,['#e4cc9c','#c8a878'])}}hitTiles(this.x-8,this.y-8,this.x+8,this.y-1,'horse');
   if(h.v>2.3){if(!h.hs||h.hsT<=0){h.hs=new Set();h.hsT=36}h.hsT--;const n0=h.hs.size;strike({x:this.x-10,y:this.y-13,w:20,h:16},'horse',{dmg:.5,kb:6,x:this.x-(h.mx||0)*8,y:this.y-(h.my||0)*8,set:h.hs,who:this});if(h.hs.size>n0){let m=0;for(const e of h.hs)m=Math.max(m,e.mass||1);h.v*=m>=3?.15:m>=2?.5:.8;h.spurT=m>=2?0:h.spurT;shake(m*3);G.stop=m*2;if(m>=3){Snd.fx('neigh');puff(this.x,this.y,8)}}}}
  if(!lock){if(In.hit('hint'))hintKey();const sl=h.v<=.5&&this.z<=0&&!G.race&&In.hit('act')?(()=>{const f=this.front(16);return G.ents.find(e=>e.interact&&e!==h&&!e.dead&&!e.hidden&&Math.abs(e.x-f.x)<16&&Math.abs(e.y-6-f.y)<16)})():null;if(sl){sl.interact();return}if(In.hit('roll')&&h.spurs>0){if(!F('tip:spur')){setF('tip:spur');if(!G.race)toast(kn('roll')+' spurs her on. '+kn('jump')+' gets you off.',200)}h.spurs--;h.spurT=F('shoes')?115:70;h.rest=0;Snd.fx('neigh');puff(this.x,this.y,6)}
   if(In.hit('atk')&&S.sword>=0&&!(this.cdA>0)){this.swT=13;this.cdA=26;this.hitSet.clear();Snd.fx('swing3')}
   if(In.hit('i1'))this.use(S.i1==='hook'||S.i1==='anchor'||S.i1==='bomb'?null:S.i1);if(In.hit('i2'))this.use(S.i2==='hook'||S.i2==='anchor'||S.i2==='bomb'?null:S.i2);
   if(In.hit('jump')&&this.z<=0&&!G.race)return this.dismount()}
  if(this.swT>0){this.swT--;const v=DIR[this.dir],bx=this.x+v[0]*20,by=this.y-8+v[1]*18;if(this.swT<11)strike({x:bx-(v[0]?17:22),y:by-(v[1]?15:19),w:v[0]?34:44,h:v[1]?30:38},'sword',{dmg:this.swordDmg()*1.2,kb:5,x:this.x,y:this.y,set:this.hitSet,who:this});hitTiles(bx-16,by-12,bx+16,by+12,'sword')}
  this.rideEnd(h)},
 rideEnd(h){h.x=this.x;h.y=this.y;h.dir=this.dir;if(++this.safeT>20&&!h.leap){this.safeT=0;this.safe={x:this.x,y:this.y,l:this.lvl}}},
 // ask: only find out whether a gorge could be leapt from here. Rivers and fences reach six tiles, a gorge up to ten
 leapOver(ix,iy,h,ask){const m=G.map,pitAt=(a,b)=>{const k=tAt(this.x+a*14,this.y-3+b*14);return k>=0&&m.ter[k]===TR.PIT};if(ix&&iy)return pitAt(ix,0)?this.leapOver(ix,0,h,ask):pitAt(0,iy)?this.leapOver(0,iy,h,ask):false;if(ask&&!pitAt(ix,iy))return false;let ob=false,pit=true;for(let d=1;d<=10;d++){if(d>6&&!pit)return false;const x=this.x+ix*(d*16),y=this.y+iy*(d*16),k=tAt(x,y-3);if(k<0)return false;const t=m.ter[k];if(m.sol[k]===1||m.obj[k]===OB.BOULD)return false;const gap=t===TR.WATER||t===TR.PIT||t===TR.LAVA||m.sol[k]===2||m.face[k];if(gap){ob=true;if(t!==TR.PIT)pit=false;continue}if(!ob)continue;if(m.hgt[k]>this.lvl)return false;const l=this.lvl;this.lvl=m.hgt[k];const bad=boxBlocked(this,x,y);this.lvl=l;if(bad)continue;
  // never onto a scrap of ground in the middle, with no room to gallop off it again
  if(pit)for(let q=1;q<=4;q++){const j=tAt(x+ix*q*16,y+iy*q*16-3);if(j>=0&&m.ter[j]===TR.PIT)return false}if(ask)return true;h.leap={x0:this.x,y0:this.y,x1:x,y1:y,t:0,n:14+d*4,hi:pit&&d>6?30:0};if(h.leap.hi)Snd.fx('neigh');h.v=Math.max(h.v,2.4);if(h.nag&&G.toast)G.toast.t=Math.max(G.toast.t,G.toast.n-14);h.nag=0;Snd.fx('jump');return true}return false},
 mount(h){this.riding=h;h.v=0;h.mx=h.my=0;this.x=h.x;this.y=h.y;this.dir=h.dir;Snd.fx('neigh');this.st='ride';this.z=0},
 dismount(){const h=this.riding;for(const[dx,dy]of[[0,14],[18,0],[-18,0],[0,-14],[14,14],[-14,14],[0,23],[25,0],[-25,0],[0,-23]]){if(!boxBlocked(this,this.x+dx,this.y+dy)){this.riding=null;h.home();this.st='hop';this.tm=0;this.hop={x0:this.x,y0:this.y,x1:this.x+dx,y1:this.y+dy,n:12,l:this.lvl};S.horse={map:G.map.id,x:h.x,y:h.y};return}}Snd.fx('no')},
 // --- drawing ---
 draw(g,cx,cy){
  const X=this.x-cx,Y=this.y-cy;const L=this.look;
  if(this.inv<=0)this.bl=0;if(this.bl&&this.inv>0&&this.st!=='get'&&fl(this.inv/3)%2&&this.st!=='roll')return;
  if(this.riding){const h=this.riding,d=this.dir,side=d==='left'||d==='right';shadow(g,X,Y,side?30:14);const f=this.moving?1+fl(h.an*2)%3:0;const by=Y-this.z;mounted(g,X,by,d,this.z>1?1:f,this.swT>0?'seatatk':'seat',()=>this.scarfDraw(g,cx,cy));
   if(this.swT>0){const k=1-this.swT/13,a=ANG[d]-1.7+k*3.2;this.blade(g,X,by-35,a,this.swT>2,1)}return}
  if(this.st==='fall'){const k=1-this.tm/30;if(k<=0)return;const s=L.get(['down','right','up','left'][fl(this.tm/5)%4],'fall');g.drawImage(s,Math.round(X-18*k),Math.round(Y-24*k-4),36*k,41*k);return}
  if(this.st==='drown'){if(this.tm<18){const s=L.get('down','fall');g.drawImage(s,0,0,36,26,Math.round(X-18),Math.round(Y-24+this.tm*.5),36,26)}else if(this.tm%8<4){g.fillStyle='#fff';g.fillRect(X-4,Y-4,2,2);g.fillRect(X+3,Y-6,2,2)}return}
  if(this.st==='dead'){const q=['down','left','up','right'][fl(this.tm/5)%4];if(this.tm<70)spr(g,L.get(q,'hurt'),X,Y+3);else{const s=L.get('left','hurt');g.save();g.translate(Math.round(X),Math.round(Y-6));g.rotate(-PI/2);g.drawImage(s,-20,-18);g.restore()}return}
  shadow(g,X,Y,this.z>8?8:12);const by=Y-this.z+2;
  if(this.st==='cart'){const s=L.get(d_(this.dir),this.swT>0?'atk':'ride');g.drawImage(s,0,0,36,30,Math.round(X-18),Math.round(Y-41-this.z),36,30);if(this.swT>0){this.swT--;const k=1-this.swT/13;this.blade(g,X,Y-20,k*TAU+ANG[this.dir],true,1)}return}let pose=G.t%90>45?'idle2':'idle';const wk=['w1','w2','w3','w4'][fl(this.anim*2)%4],W0=8/(S.sword>=0?SWORDS[S.sword].spd:1);if(this.st==='atk')pose=this.tm<3?'atk0':'atk';else if(this.st==='thrust')pose=this.tm<W0?'thrust0':'thrust';else if(this.st==='lunge')pose='thrust';else if(this.st==='cast')pose='cast';else if(this.st==='burst')pose='burst';else if(this.st==='get')pose='hold';else if(this.st==='plunge')pose=this.tm<8?'fall':'atk';else if(this.st==='slam')pose='crouch';else if(this.carry)pose=this.moving&&fl(this.anim*2)%2?'holdw':'hold';else if(this.st==='anchor')pose=this.tm<12?'hold':'thrust';else if(this.st==='hook')pose='far'in HPOSE?'far':'cast';else if(this.st==='hurt')pose='hurt';else if(this.st==='dash')pose='thrust';else if(this.pose==='push'&&this.pushT)pose=fl(this.anim*2)%2?'push2':'push';else if(this.glide||this.st==='glide')pose='fall';else if(this.z>0)pose=this.vz>0?'jump':'fall';else if(this.moving)pose=wk;else if(this.chg>10)pose='atk0';
  let d=this.dir;if(this.st==='spin')d=['right','down','left','up'][(fl(this.tm/3)+['right','down','left','up'].indexOf(this.dir))%4];if(this.st==='get')d='down';
  if(this.st==='roll'){const t=this.tm;let q=t<3?'crouch':t>17?'crouch':'ball'+(fl((t-3)*8/14)%8);const s=L.get(d,q);if(t>3&&t<17){g.globalAlpha=.16;spr(g,s,X-this.rv[0]*19,by+1-this.rv[1]*19);g.globalAlpha=.32;spr(g,s,X-this.rv[0]*10,by+1-this.rv[1]*10);g.globalAlpha=1}this.scarfDraw(g,cx,cy);spr(g,s,X,by+1+(t>=3&&t<=17?2-Math.round(Math.sin((t-3)/14*PI)*5):0));return}
  const sw=()=>{if(this.st==='atk'){const a=this.swingAng();if(this.tm<this.atkLen()*.86)this.blade(g,X,by-11,a,this.tm<this.atkLen()*.66)}else if(this.st==='thrust'){const v=DIR[d],t=this.tm-W0,o=t<0?-3+Math.round(this.tm*.2):t<9?13:Math.max(4,13-(t-9)*1.4);const s=swordSprite(S.sword,ANG[d]);if(t>=0&&t<10){for(let i=0;i<5;i++){g.fillStyle=i%2?'#e4eef4':'#ffffff';g.globalAlpha=.8-t*.07;const u=(i-2)*4,q=14+i*5%9;if(v[0])g.fillRect(Math.round(X+v[0]*(o+8)-(v[0]>0?q+14:-14)),Math.round(by-11+u),q+8,1);else g.fillRect(Math.round(X+u),Math.round(by-11+v[1]*(o+8)-(v[1]>0?q+14:-14)),1,q+8)}g.globalAlpha=1}g.drawImage(t<0&&this.tm>4?tinted(s,'#ffffff',.55):s,Math.round(X-24+v[0]*o),Math.round(by-33+v[1]*o))}else if(this.st==='spin'){const a=ANG[this.dir]+this.tm/24*TAU*1.15;this.blade(g,X,by-10,a,true,1)}else if(this.st==='lunge')g.drawImage(swordSprite(S.sword,ANG[d]),Math.round(X-24+DIR[d][0]*7),Math.round(by-34+DIR[d][1]*7));else if(this.st==='plunge')g.drawImage(swordSprite(S.sword,PI/2),Math.round(X-24),Math.round(by-32));else if(this.chg>10){g.drawImage(this.chg>34&&this.chg%6<3?tinted(swordSprite(S.sword,ANG[d]),'#fff',.8):swordSprite(S.sword,ANG[d]),Math.round(X-24+DIR[d][0]*3),Math.round(by-34+DIR[d][1]*3))}
   else if(this.st==='anchor'){const a=this.tm<12?-PI/2:lerp(-PI/2,ANG[d]===-PI/2?-PI/2:ANG[d],Math.min(1,(this.tm-11)/2)),r=this.tm<12?20:16;const s=icon('anchor');g.save();g.translate(Math.round(X+Math.cos(a)*r),Math.round(by-14+Math.sin(a)*r+(this.tm<12?-6:4)));g.rotate(Math.round((a+PI/2)/(PI/2))*(PI/2));g.scale(1.75,1.75);g.drawImage(s,-8,-10);g.restore()}};
  if(d!=='up')this.scarfDraw(g,cx,cy);if(d==='up'||(this.st==='atk'&&Math.sin(this.swingAng())<-.5))sw();
  const cp=capeOn(),ck=this.glide||this.st==='glide'||this.z>3&&this.vz<0||this.st==='dash'?'fly':this.moving&&this.st==='walk'?'walk':'rest';if(cp&&d!=='up')capeDraw(g,X,by,d,ck);spr(g,L.get(d,pose),X,by+1);if(cp&&d==='up')capeDraw(g,X,by,d,ck);if(d==='up')this.scarfDraw(g,cx,cy);
  if(!(d==='up'||(this.st==='atk'&&Math.sin(this.swingAng())<-.5)))sw();
  if(this.carry){const s=this.carry.spr;if(this.carry.draw)this.carry.draw(g,X,by-30);else spr(g,s,X,by-27)}
  if(this.st==='get'&&this.getIcon){const s=this.getIcon,k=Math.min(1,this.tm/10);spr(g,s,X,by-31-k*3);if(this.tm%10<5){g.fillStyle='#fff';g.fillRect(Math.round(X-12+(this.tm*7)%24),Math.round(by-46+(this.tm*5)%16),1,1)}}
 },
 blade(g,X,Y,a,trail,big){if(trail){const L=SWORDS[S.sword].len+(this.combo===2||big?9:6),n=7;for(let i=0;i<n;i++){const b=a-(this.combo===1&&!big?-1:1)*i*.17;g.fillStyle=['#ffffff','#e4eef4','#c8dcf0','#a4b4c8','#8898b8','#8898b8','#8898b8'][i];g.globalAlpha=1-i*.13;for(let r=L-5+i*.7;r<L+3;r+=1)g.fillRect(Math.round(X+Math.cos(b)*r),Math.round(Y+Math.sin(b)*r),i<3?2:1,i<3?2:1)}g.globalAlpha=1}g.drawImage(swordSprite(S.sword,a),Math.round(X-24+Math.cos(a)*2),Math.round(Y-24+Math.sin(a)*2))}
};

// indoors a spell travels down the middle of the tile lane you are standing in, so puzzles answer the same way every time
function lane(p,v,d=0){let x=p.x+v[0]*d,y=p.y+v[1]*d;if(G.map.theme){if(v[0])y=fl((p.y-4)/T)*T+13;else x=fl(p.x/T)*T+8}return{x,y}}
// strike everything in a box with a kind of force
function strike(box,kind,o){let n=0;for(const e of G.ents){if(e.dead||!e.on||e.hidden||(o.set&&o.set.has(e)))continue;const hw=(e.bw||e.hw||8),h=(e.bh||16);if(e.x-hw<box.x+box.w&&e.x+hw>box.x&&e.y-h-(e.z||0)*.5<box.y+box.h&&e.y>box.y){if(G.map.theme&&e.rid!==undefined&&e.rid!==G.room.id)continue;if(e.on(kind,o)){n++;if(o.set)o.set.add(e)}}}return n}
// ---------- what you can carry in the two item slots ----------
const ITEMS={
 seed:{name:'Cloudseed',icon:'seed',mp:3,desc:'Swells into a small cloud. Stands over anything, and springs you up when you jump from it. Works in mid-air.',air:1,use(v){if(!P.cost(3))return;const L=G.ents.filter(e=>e instanceof Cloud&&!e.dead);if(L.length>1)L[0].t=9999;const a=this.z>0;add(new Cloud(this.x+(a?0:v[0]*25),this.y-3+(a?4:v[1]*24)));Snd.fx('gust');if(!a)this.castPose()}},
 brolly:{name:'Wind Cape',icon:'brolly',passive:1,desc:'Hold {jump} in the air to glide. Vents and updraughts will carry you.'},
 boots:{name:'Springheel Boots',icon:'boots',passive:1,desc:'Press {jump} to leap. Clears pits two tiles wide and low ledges. Attack in the air to slam.'},
 whistle:{name:'Post Whistle',icon:'whistle',passive:1,desc:'Press {hint} outdoors to call Biscuit, your horse.'},
 bomb:{name:'Popper Pots',icon:'bomb',desc:'Lift, throw, run. Breaks cracked walls and boulders.',use(v){if(this.riding)return;if(S.bombs<=0){Snd.fx('no');return}S.bombs--;const b=new Bomb(this.x,this.y);this.carry={bomb:b,spr:icon('bomb'),draw:(g,x,y)=>b.drawAt(g,x,y+4)};Snd.fx('lift');this.st='toss';this.tm=0}},
 hook:{name:'Grapple Line',icon:'hook',desc:'Pulls you to brass posts, and light things to you.',use(v){const h=new Hook(this.x,this.y-1,v);add(h);this.hk=h;this.st='hook';this.tm=0;Snd.fx('hook')}},
 anchor:{name:'Old Anchor',icon:'anchor',desc:'Slow and enormous. Drives stakes, cracks shells and armour.',use(v){this.st='anchor';this.tm=0;Snd.fx('charge')}},
 ring:{name:'Whirl Ring',icon:'ring',desc:'Comes back when thrown. Steer it, or pass it through fire.',use(v){if(G.ents.some(e=>e instanceof Ring&&!e.dead))return;add(new Ring(this.x,this.y-4,v));this.castPose();Snd.fx('throw')},air:1},
 gust:{get name(){return S.items.brolly?'Wind Cape':'Gust'},get icon(){return S.items.brolly?'brolly':'gust'},mp:4,get desc(){return'A wide fan of wind. Shoves foes, bombs and pinwheels. '+(S.items.brolly?'Worn as a cape: {jump} twice for a second hop, and *hold* it to glide.':'Tap {jump} again in mid-air for a second hop, free.')},air:1,use(v){if(this.z>0){this.hop2();return}if(!P.cost(4))return;add(new Fan(this.x,this.y,v));this.learnEdge('gust');this.castPose()}},
 ember:{name:'Ember',icon:'ember',mp:5,desc:'Lobs a coal that bursts where it lands. Flies over gaps. Throw on the run to send it further.',use(v){if(!P.cost(5))return;const q=lane(this,v,4);add(new Coal(q.x,q.y,v,this.moving?84:56));this.learnEdge('ember');this.castPose();Snd.fx('throw')}},
 frost:{name:'Frost',icon:'frost',mp:6,desc:'A ring of cold all around you. Water sets hard, small foes freeze solid, big ones slow down.',use(v){if(!P.cost(6))return;add(new Nova(this.x,this.y));this.learnEdge('frost');this.st='burst';this.tm=0}},
 storm:{name:'Storm',icon:'storm',mp:10,desc:'Lightning finds the nearest foe and leaps to the next. Fierce in water. Wakes old machines.',use(v){if(!P.cost(10))return;castStorm(v);this.learnEdge('storm');this.castPose()}},
 red:{name:'Rosehip Tonic',icon:'potion',a:'red',desc:'Restores six hearts.',count:()=>S.red,use(){if(S.red<=0||S.hp>=S.maxhp){Snd.fx('no');return}S.red--;P.heal(12);Snd.fx('heart');burst(P.x,P.y-10,14,PAL.red,{up:1.5})}},
 blue:{name:'Bilberry Tonic',icon:'potion',a:'blue',desc:'Restores all your magic.',count:()=>S.blue,use(){if(S.blue<=0||S.mp>=S.maxmp){Snd.fx('no');return}S.blue--;S.mp=S.maxmp;Snd.fx('heart');burst(P.x,P.y-10,14,PAL.blue,{up:1.5})}}
};
const ITEM_ORDER=['ring','seed','bomb','hook','anchor','gust','ember','frost','storm','red','blue'];
const itemOwned=i=>i==='red'?S.red>0:i==='blue'?S.blue>0:!!S.items[i];
let _fs=null;const frostSpr=()=>_fs||(_fs=pix(12,12,p=>{for(let i=0;i<4;i++){const a=i*PI/4;p.line(6-Math.cos(a)*5,6-Math.sin(a)*5,6+Math.cos(a)*5,6+Math.sin(a)*5,PAL.ice[i%2?2:3])}p.ell(6,6,2,2,PAL.white[3])}).cv());
