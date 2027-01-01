'use strict';
// ---------- constants & helpers ----------
let W=240,H=160;const T=16;
// ---------- how much of the country you can see ----------
// W and H are the size of the picture. While the world moves and is painted they are the size of the VIEW, which outdoors
// can be wider or narrower than the screen; for menus, hearts and writing they are always 240 by 160
const ZOOMMAX=480;let VW=240,VH=160,ZV=1,ZK=1,zmap=null;
const zoomable=()=>G.scene==='game'&&!!G.map&&!G.map.theme;
const zoomWant=()=>{if(!zoomable()||G.script&&G.camFocus)return 1;const z=clamp((Save.opts.zoom||100)/100,.5,1.5),m=G.map;return z<1?Math.min(1,Math.max(z,240/(m.w*T),160/(m.h*T))):z};
function sizeView(){if(ZV===1){VW=240;VH=160}else{VW=Math.min(ZOOMMAX,Math.round(120/ZV)*2);VH=Math.round(VW/3)*2}ZK=240/VW}
function flat(){W=240;H=160}
function view(){W=VW;H=VH}
function zoomSnap(){ZV=zoomWant();zmap=G.map;sizeView();view()}
// it glides from one size to another, holding the middle of the picture still
function stepZoom(){const t=zoomWant();if(zmap!==G.map){zoomSnap();return}if(ZV===t)return;const w=VW,h=VH;ZV+=(t-ZV)*.14;if(Math.abs(t-ZV)<.012)ZV=t;sizeView();const m=G.map;G.cam.x=clamp(G.cam.x+(w-VW)/2,0,Math.max(0,m.w*T-VW));G.cam.y=clamp(G.cam.y+(h-VH)/2,0,Math.max(0,m.h*T-VH))}
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, sgn=v=>v>0?1:v<0?-1:0;
const hyp=Math.hypot, PI=Math.PI, TAU=PI*2, fl=Math.floor;
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const rint=(a,b)=>fl(rnd(a,b+1)), pick=a=>a[fl(Math.random()*a.length)], chance=p=>Math.random()<p;
function RNG(s){s=s>>>0||1;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash2(x,y,s=0){let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(s|0,1442695041);h=Math.imul(h^h>>>13,1274126177);h=Math.imul(h^h>>>16,974711);return((h^h>>>15)>>>0)/4294967296}
function vnoise(x,y,s=0){const ix=fl(x),iy=fl(y),fx=x-ix,fy=y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
 return lerp(lerp(hash2(ix,iy,s),hash2(ix+1,iy,s),u),lerp(hash2(ix,iy+1,s),hash2(ix+1,iy+1,s),u),v)}
const DIR={down:[0,1],up:[0,-1],left:[-1,0],right:[1,0]}, OPP={down:'up',up:'down',left:'right',right:'left'};
const dirOf=(dx,dy)=>Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');
function mkCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:false});g.imageSmoothingEnabled=false;c.g=g;return c}
const ovl=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;

// ---------- input ----------
const In={
 now:{},prev:{},latch:{},vecx:0,vecy:0,touch:{},touchVec:[0,0],keys:{},anyHit:false,lastDevice:'keys',padIndex:-1,script:null,
 map:{ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',
  KeyZ:'atk',KeyJ:'atk',KeyX:'i1',KeyK:'i1',KeyC:'i2',KeyL:'i2',Space:'act',KeyE:'act',ShiftLeft:'jump',ShiftRight:'jump',KeyV:'jump',KeyI:'jump',
  Enter:'menu',Escape:'menu',KeyM:'map',Tab:'map',KeyQ:'hint',KeyH:'hint',BracketLeft:'tabL',BracketRight:'tabR',PageUp:'tabL',PageDown:'tabR'},
 all:['up','down','left','right','atk','i1','i2','act','roll','jump','menu','map','hint','tabL','tabR'],
 pads:[[12,'up'],[13,'down'],[14,'left'],[15,'right'],[0,'A'],[2,'atk'],[1,'i1'],[3,'i2'],[4,'LB'],[6,'L'],[5,'RB'],[7,'R'],[9,'menu'],[8,'map'],[11,'hint'],[10,'hint'],[4,'tabL'],[5,'tabR'],[6,'tabL'],[7,'tabR']],
 // A talks, opens, lifts and throws when there is something to do that to, and jumps when there is not. The right shoulder rolls and the left one swings.
 // Either answer holds until the button is let go. Options can put jump back on the shoulder
 padA(){if(!jumpOnA()||G.scene!=='game'||!G.map||G.dlg||G.menu||G.level||G.arc||G.cine||G.over||G.script||G.lock>0)return'act';if(P.riding)return promptText()||P.riding.v<.4&&!In.vecx&&!In.vecy?'act':'jump';return!S.items.boots||P.st==='cart'||P.carry||promptText()?'act':'jump'},
 poll(){
  this.prev=this.now;const n={};let vx=0,vy=0;
  for(const k in this.keys)if(this.keys[k])n[k]=true;
  for(const k in this.touch)if(this.touch[k])n[k]=true;for(const k in this.latch)if(!this.prev[k])n[k]=true;this.latch={};
  const tv=this.touchVec; if(tv[0]||tv[1]){vx=tv[0];vy=tv[1]}
  let gps=[];try{gps=navigator.getGamepads?navigator.getGamepads():[]}catch(e){}
  for(const gp of gps){if(!gp||!gp.connected)continue;
   for(const[b,k0]of this.pads){const on=gp.buttons[b]&&gp.buttons[b].pressed;let k=k0;if(k0==='A'){const q=this.aIs=this.aIs||{};if(on)k=q[gp.index]=q[gp.index]||this.padA();else q[gp.index]=null}else if(k0==='LB')k=jumpOnA()?'atk':'jump';else if(k0==='RB')k=jumpOnA()?'roll':'atk';else if(k0==='L')k=jumpOnA()?'roll':'jump';else if(k0==='R')k=jumpOnA()?'roll':'act';if(on){n[k]=true;this.lastDevice='pad'}}
   const ax=gp.axes[0]||0,ay=gp.axes[1]||0;if(hyp(ax,ay)>.35){vx=ax;vy=ay;this.lastDevice='pad'}}
  if(this.script){const s=this.script();for(const k in s)n[k]=s[k]}
  this.raw=[vx,vy];if(vx||vy){const a=Math.round(Math.atan2(vy,vx)/(PI/4));const dx=[1,1,0,-1,-1,-1,0,1][(a+8)%8],dy=[0,1,1,1,0,-1,-1,-1][(a+8)%8];
   if(dx>0)n.right=true;if(dx<0)n.left=true;if(dy>0)n.down=true;if(dy<0)n.up=true}
  this.now=n;this.anyHit=this.all.some(k=>n[k]&&!this.prev[k]);
  this.vecx=(n.right?1:0)-(n.left?1:0);this.vecy=(n.down?1:0)-(n.up?1:0);
 },
 down(k){return!!this.now[k]},hit(k){return!!this.now[k]&&!this.prev[k]},rel(k){return!this.now[k]&&!!this.prev[k]},
 eat(){this.prev=Object.assign({},this.now);for(const k of this.all)this.prev[k]=true},
 // menu direction with auto-repeat
 rep:{},menuDir(k){if(this.hit(k)){this.rep[k]=0;return true}if(this.down(k)){this.rep[k]=(this.rep[k]||0)+1;return this.rep[k]>18&&this.rep[k]%5===0}return false},
 init(){
  addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&!e.ctrlKey&&!e.metaKey){View.full();e.preventDefault();return}const k=this.map[e.code];if(k){if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.keys[k])this.latch[k]=true;this.keys[k]=true;this.lastDevice='keys';e.preventDefault();Snd.unlock()}});
  addEventListener('keyup',e=>{const k=this.map[e.code];if(k){this.keys[k]=false;e.preventDefault()}});
  addEventListener('blur',()=>{this.keys={};this.touch={};this.touchVec=[0,0]});
  for(const e of['pointerdown','pointerup','touchend','click'])addEventListener(e,()=>Snd.unlock(),true);
 }};
// names shown in prompts for the device in use
const jumpOnA=()=>(Save.opts.padA??1)===1;
const KEYNAME={keys:{tabL:'[',tabR:']',roll:'Space',act:'Space',atk:'Z',i1:'X',i2:'C',jump:'Shift',menu:'Enter',map:'M',hint:'Q'},pad:{tabL:'LB',tabR:'RB',act:'A',atk:'X',i1:'B',i2:'Y',get jump(){return jumpOnA()?'A':'LB'},get roll(){return jumpOnA()&&S&&S.items.boots?'RB':'A'},menu:'Start',map:'Select',hint:'L3'},touch:{roll:'A',act:'A',atk:'Sword',i1:'1',i2:'2',jump:'Jump',menu:'Menu',map:'Map',hint:'Call'}};
const kn=k=>KEYNAME[In.lastDevice][k]||k;

// ---------- saving (this browser + the owner's private cloud copy when offered) ----------
const Save={
 key:'weathercrown.save.v1.',cloud:null,uid:null,cloudState:'off',
 local(i){try{return JSON.parse(localStorage.getItem(this.key+i)||'null')}catch(e){return null}},
 mem:{},
 get(i){return this.mem[i]!==undefined?this.mem[i]:(this.mem[i]=this.local(i))},
 put(i,d){this.mem[i]=d;this.keep();try{if(d)localStorage.setItem(this.key+i,JSON.stringify(d));else localStorage.removeItem(this.key+i)}catch(e){}this.push(i,d)},
 // ask the browser not to clear saves when it tidies up (Firefox would pop up a question, so not there)
 keep(){if(this.kept)return;this.kept=1;try{if(!View.framed&&navigator.storage&&navigator.storage.persist&&!/Firefox/.test(navigator.userAgent))navigator.storage.persist().catch(()=>{})}catch(e){}},
 busy:{},queue:{},
 async push(i,d){if(!this.cloud)return;if(this.busy[i]){this.queue[i]={d};return}this.busy[i]=true;
  try{const doc=this.cloud.doc('data/users/'+this.uid+'/slot'+i);await doc.set({json:JSON.stringify(d),t:d?d.t:Date.now()});this.cloudState='on'}catch(e){this.cloudState='err'}
  this.busy[i]=false;if(this.queue[i]){const q=this.queue[i];this.queue[i]=null;this.push(i,q.d)}},
 async connect(){try{if(!window.claude||!claude.use){this.tried=1;return}const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;this.uid=id;
   for(let i=0;i<3;i++){const s=await db.doc('data/users/'+id+'/slot'+i).get();const c=s.exists?s.data():null;const l=this.get(i);
    const cd=c&&c.json?JSON.parse(c.json):null;
    if(c&&(!l||(c.t||0)>(l.t||0))){if(G.slot!==i||G.scene==='title'||G.scene==='files'){this.mem[i]=cd;try{cd?localStorage.setItem(this.key+i,JSON.stringify(cd)):localStorage.removeItem(this.key+i)}catch(e){}}}
    else if(l&&(!c||(l.t||0)>(c.t||0))){this.cloud=db;this.push(i,l)}}
   await db.doc('data/users/'+id+'/probe').set({t:Date.now()});this.cloud=db;this.cloudState='on'}catch(e){this.cloud=null;this.cloudState='err'}finally{this.tried=1}},
 // the automatic copy, if it is further on than the one you made yourself
 auto(i){const a=this.get('a'+i),f=this.get(i);return a&&f&&(a.t||0)>(f.t||0)?a:null},
 opts:{music:7,sfx:8,shake:1,speed:1,pad:0},
 loadOpts(){try{Object.assign(this.opts,JSON.parse(localStorage.getItem('weathercrown.opts')||'{}'))}catch(e){}},
 saveOpts(){try{localStorage.setItem('weathercrown.opts',JSON.stringify(this.opts))}catch(e){}}
};
