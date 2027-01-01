'use strict';
// ================= WHICH SAVE =================
const agoT=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'just now':m<60?m+'m ago':m<1440?fl(m/60)+'h ago':fl(m/1440)+'d ago'};
function fileOpts(i){const a=Save.auto(i),f=Save.get(i),L=a?[{n:'Autosave, '+agoT(a.t),go:()=>startGame(i,a)},{n:'Last save, '+agoT(f.t||0),go:()=>startGame(i)}]:[{n:'Ride on',go:()=>startGame(i)}];
 return L.concat([{n:'Back up',go(){G.fmode=null;Snd.fx('ok');SC.show(a||f,i)}},{n:'Erase',go(){G.fmode='del';G.fopt=0;Snd.fx('sel')}}])}
// every new room underground, and every new place above it. Not in the middle of a fight or a ride: it waits, or leaves the last one be
{const e0=enterRoom;enterRoom=function(first){const r=e0(first);G.autoT=G.holdAuto?0:26;return r};
 const bad=()=>{const r=G.room;return !r||r.def&&r.def.boss||G.ents.some(e=>!e.dead&&e.rid===r.id&&(e.boss||e.mini||e instanceof Horde&&e.holds||e instanceof Chaser&&!e.done||e.unsafe))};
 const s0=stepWorld;stepWorld=function(...a){const r=s0(...a);if(G.savT>0)G.savT--;if(G.autoT>0&&S&&!G.noSave&&G.map){if(bad())G.autoT=0;else if(!G.lock&&!G.scroll&&!G.script&&!G.warping&&!G.race&&!G.trial&&!G.stage&&P.z<=0&&!P.plat&&!P.carry&&!(G.map.theme&&P.riding)&&['idle','walk'].includes(P.st)&&--G.autoT===0)autosave()}return r}}

// ================= QUICK SWAP =================
// Keep an item button held and the world stops while you choose what belongs on it. Stick or arrows to pick, or a tap; let go and it is done.
// The first press still works at once, so whatever it set off is taken back again
const RINGT=19;
{let was=null;const mine=e=>e instanceof Hook||e instanceof Ring||e instanceof Coal||e instanceof Cloud||e.mail;
 const bag=()=>menuItems().filter(i=>i.sw===undefined&&ITEMS[i.id]&&!ITEMS[i.id].passive).map(i=>i.id);
 const open=k=>{const L=bag();if(L.length<(S[k]?2:1))return;G.ring={k,L,sel:Math.max(0,L.indexOf(S[k])),t:0,cur:S[k],hold:In.raw&&hyp(...In.raw)>.5?[...In.raw]:null};if(was&&was.k===k){for(const e of G.ents)if(!was.e.has(e)&&mine(e)){e.dead=true}if(P.carry&&P.carry.bomb&&!was.c){P.carry=null;S.bombs=was.b}if(['hook','anchor','toss','bow'].includes(P.st))P.st='idle';P.hk=null;G.ring.mp=was.mp}Snd.fx('sel')};
 const shut=ok=>{const R=G.ring;G.ring=null;In.eat();if(!ok)return;const id=R.L[R.sel],o=R.k==='i1'?'i2':'i1';if(id===R.cur)return;if(R.mp!==undefined)S.mp=Math.max(S.mp,Math.min(S.maxmp,R.mp));if(S[o]===id)S[o]=R.cur||null;S[R.k]=id;if(S.lend)delete S.lend[R.k];Snd.fx('ok')};
 const s0=stepWorld;stepWorld=function(...a){const R=G.ring;
  if(R){R.t++;const n=R.L.length,q=In.raw||[0,0],s=R.sel;const big=hyp(q[0],q[1])>.5;if(R.hold&&(!big||hyp(q[0]-R.hold[0],q[1]-R.hold[1])>.6))R.hold=null;const key=d=>{if(In.hit(d)){(R.seen=R.seen||{})[d]=1;return In.menuDir(d)}return R.seen&&R.seen[d]&&In.menuDir(d)};if(big&&!R.hold){const A=Math.atan2(q[1],q[0])+PI/2;R.sel=(Math.round(A/TAU*n)%n+n)%n}else if(!(q[0]||q[1])){if(key('right')||key('down'))R.sel=(s+1)%n;if(key('left')||key('up'))R.sel=(s+n-1)%n}if(R.sel!==s)Snd.fx('sel');if(R.tap!==undefined){R.sel=R.tap;shut(1)}else if(In.hit('atk')||In.hit('menu'))shut(0);else if(!In.down(R.k))shut(1);return}
  const free=!G.lock&&!G.scroll&&!G.script&&!G.stage&&!G.trial&&!G.race&&!P.riding&&!['dead','cart','kite','fall','hurt'].includes(P.st);
  for(const k of['i1','i2'])if(In.hit(k))was=free?{k,n:0,mp:S.mp,b:S.bombs,c:!!P.carry,e:new Set(G.ents)}:null;
  if(was){if(!In.down(was.k)||!free)was=null;else if(++was.n>=(S[was.k]==='bow'?RINGT+15:RINGT)){const k=was.k;open(k);was=null;if(G.ring)return}}
  return s0(...a)};
 const c0=clearState;clearState=function(...a){G.ring=null;was=null;return c0(...a)};
 const d0=drawHud;drawHud=function(g){d0(g);if(G.savT>0&&!G.ring){g.globalAlpha=Math.min(1,G.savT/20);Font.draw(g,'Autosaved',236,27,UI.cream,{align:'r',ol:UI.ink});g.globalAlpha=1}
  const R=G.ring;if(!R)return;const n=R.L.length,k=Math.min(1,R.t/6),e=1-(1-k)*(1-k),r=52*e,cx=120,cy=80;g.fillStyle='rgba(12,6,32,'+(.62*k)+')';g.fillRect(0,0,W,H);
  R.L.forEach((id,i)=>{const a=i/n*TAU-PI/2,x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r),on=i===R.sel,I=ITEMS[id],o=S[R.k==='i1'?'i2':'i1']===id;panel(g,x-11,y-11,22,22,{studs:0,bg:on?'#a8242e':UI.bg,edge:on?UI.hi:o?UI.gold:'#6a5490'});g.drawImage(icon(I.icon,...(I.a?[I.a]:[])),x-8,y-8);tapz(x-14,y-14,28,28,()=>{R.tap=i})});
  const I=ITEMS[R.L[R.sel]];if(k===1){const w=I.name.split(' ');w.forEach((s,i)=>Font.draw(g,s,cx,cy-3-(w.length-1)*5+i*10,UI.hi,{align:'c',ol:UI.ink}))}}}
// said once, when there is first something to swap
{const a0=autoEquip;autoEquip=function(it){const n=menuItems().filter(i=>i.sw===undefined&&ITEMS[i.id]&&!ITEMS[i.id].passive).length;a0(it);if(n>2&&!F('rg')&&!G.noSave){setF('rg');later(60,()=>toast('Hold an item button to swap what is on it',240))}}}
{const l0=loadMap;loadMap=function(...a){const r=l0(...a);if(S&&!G.noSave&&G.scene==='game'&&S.items&&!F('rg')&&menuItems().filter(i=>i.sw===undefined&&ITEMS[i.id]&&!ITEMS[i.id].passive).length>2){setF('rg');later(200,()=>toast('New: hold an item button to swap what is on it',300))}return r}}
