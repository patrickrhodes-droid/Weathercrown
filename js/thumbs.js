'use strict';
// ================= WHAT THE BUTTONS DO, RIGHT NOW =================
// The round buttons under your thumbs say what they will do if you press them this moment. '' means nothing, and it goes faint
const ARCV={bop:'Hit',shy:'Throw',cart:'Hop',sled:'Faster',pairs:'Turn',cups:'Pick',dive:'Flap'};
const FISHV={aim:'Cast',wait:'Pull in',bite:'Strike',reel:'Reel',got:'OK'};
function thumbWords(){const sc=G.scene,w={act:'Choose',atk:'Choose',jump:'',i1:1,i2:1,hint:'Call'};
 if(sc==='title')return Object.assign(w,{act:'Start',atk:'Start'});
 if(sc!=='game'||!S||!G.map)return w;
 if(G.cine||G.credits)return Object.assign(w,{act:'Next',atk:'Next'});
 if(G.over||G.level||G.menu)return w;
 if(G.deco)return Object.assign(w,{act:'Choose',atk:'Choose'});
 if(G.arc){const a=G.arc,v=a.ph==='intro'?'Start':a.ph==='end'?'Choose':a.ph==='count'?'':a.id==='fish'?FISHV[a.g&&a.g.ph]||'':a.id==='cups'&&a.g&&a.g.ph!=='pick'?'':ARCV[a.id]||'';return Object.assign(w,{act:v,atk:a.id==='sled'&&a.ph==='play'?'':v,jump:a.ph==='play'&&(a.id==='cart'||a.id==='dive')?v:''})}
 if(G.dlg){const d=G.dlg,last=d.p>=d.pages.length-1;const all=d.pages[d.p].reduce((n,l)=>n+plain(l).length,0),v=d.n<all?'Skip':last&&d.opts?'Choose':last?'OK':'Next';return Object.assign(w,{act:v,atk:v})}
 const armed=S.sword>=0?'Sword':'';
 const ready=(k,ride)=>{const id=S[k],I=ITEMS[id];if(!I)return 0;if(ride&&['hook','anchor','bomb'].includes(id))return 0;if(id==='bomb')return S.bombs>0;if(id==='red')return S.red>0&&S.hp<S.maxhp;if(id==='blue')return S.blue>0&&S.mp<S.maxmp;return !I.mp||S.mp>=I.mp};
 w.i1=ready('i1',P.riding);w.i2=ready('i2',P.riding);
 const shut=G.map.theme&&G.ents.some(e=>e instanceof Door&&e.k==='shut'&&!e.open&&Array.isArray(e.s.on)&&Math.abs(e.x-P.x)<30&&Math.abs(e.y-P.y)<40);
 w.hint=shut?'Hint':S.items.whistle&&!P.riding&&G.map.def.ride?'Horse':'Vane';
 if(P.st==='dead')return Object.assign(w,{act:'',atk:'',jump:''});
 if(P.st==='cart')return Object.assign(w,{act:'',atk:armed,jump:'Hop'});
 if(P.st==='kite')return Object.assign(w,{act:'',atk:armed,jump:''});
 if(P.riding){const t=P.z>0?'':promptText();return Object.assign(w,{act:t||(P.riding.spurs>0?'Spur':''),atk:armed,jump:G.race||P.z>0?'':'Get off'})}
 if(P.carry)return Object.assign(w,{act:'Throw',atk:'Throw',jump:''});
 const J=S.items.boots?'Jump':'';
 if(P.z>0||P.st==='dash')return Object.assign(w,{act:S.tech.dash&&!P.dashed?'Dash':'',atk:S.tech.slam&&armed?'Slam':'',jump:S.items.gust&&!P.air2&&P.jumpUp?'Hop':S.items.brolly&&P.glN>0&&!soaked()?'Glide':''});
 w.jump=J;w.act=promptText()||'Roll';
 w.atk=!armed?'':P.chg>34?'Spin':P.st==='roll'&&S.tech.lunge?'Lunge':armed;return w}
const REST={act:'Roll',atk:'Sword',jump:'Jump'};
{const s0=View.sync;let n=0;const was={},el={};const q=k=>el[k]||(el[k]=document.querySelector('[data-k='+k+']'));
 // the words go in their own span, so the corner badge and the item pictures are left alone
 const put=(k,t)=>{if(was[k]===t)return;was[k]=t;const b=q(k);let s=b.querySelector('span');if(!s){b.textContent='';s=document.createElement('span');b.append(s)}{const t0=t||REST[k];s.textContent=t0;const L=Math.max(...t0.split(' ').map(x=>x.length));s.style.fontSize='calc(var(--s)*'+(L<5?.29:L<6?.255:L<7?.225:.19)+')';b.setAttribute('aria-label',t0)}b.classList.toggle('dim',!t)};
 View.words=function(){if(!this.touch)return;const w=thumbWords();put('act',w.act);put('atk',w.atk);put('jump',w.jump);for(const k of['i1','i2']){const v=!w[k]&&!!S&&!!S[k]&&G.scene==='game';if(was[k]!==v){was[k]=v;q(k).classList.toggle('dim',v)}}if(was.hint!==w.hint){was.hint=w.hint;q('hint').textContent=w.hint}};
 View.sync=function(){s0.call(this);this.words()};
 const r0=render;render=function(){r0();if(++n%4===0)View.words()}}

// ---------- the eye ----------
// only for this sitting: nobody should come back tomorrow and wonder where the buttons went
{const b=document.body.classList,e=document.getElementById('peek'),set=v=>{View.hid=v;b.toggle('nopad',v);e.setAttribute('aria-label',v?'Show the buttons':'Hide the buttons');e.setAttribute('aria-pressed',v);if(v){for(const k in In.touch)In.touch[k]=false;In.touchVec=[0,0];document.getElementById('nub').style.transform=''}};
 e.addEventListener('click',()=>{set(!View.hid);Snd.unlock();Snd.fx('sel');e.blur()});
 const pads=()=>{try{return View.padded||[...navigator.getGamepads()].some(p=>p&&p.connected)}catch(x){return !!View.padded}};
 const s1=View.sync;let had=null;View.sync=function(){s1.call(this);const h=pads();if(h!==had){had=h;b.toggle('haspad',h)}if(this.hid&&(h||!this.touch))set(false)}}

// ================= A WORD ABOUT WHAT TO WEAR =================
// three people who would mention it, once each, if you have not already bought it
const owns=o=>!!(S.outfits||{})[o],way8=(dx,dy)=>{const a=Math.atan2(dy,dx),L=['east','south-east','south','south-west','west','north-west','north','north-east'];return L[(Math.round(a/(PI/4))+8)%8]};
const WEAR={
 cindertor:{o:'plate',f:'tip:plate',to:'int_armour',say:d=>["Do you see a house shaped like a *helmet*? No? It is "+d+" of here. You cannot miss it. It is a *helmet*.","That is *Ingle's*. She makes *armour*. In her plate every blow lands *half a heart* softer, wherever you are.",S.coins>=OUTF.plate.p?"It is *fourteen hundred* shillings, and you have it. I have heard it *jingling*.":"It is *fourteen hundred* shillings. Worth *saving* for. I only mention it because you keep getting *hit*."]},
 rimefell:{o:'furs',f:'tip:furs',to:'int_furs',say:d=>["My *beak* has gone numb. I did not know it *could*.","There is a furrier up here, *Hilda*. Her cabin is "+d+" of us.","In her *furs* you will not skid on ice, and in the snow every blow lands *half* as hard.","*"+OUTF.furs.p+" shillings.* Ask her if she does them in *my* size."]}};
{let calm=0;const sw=stepWorld;stepWorld=function(){sw();const W_=G.map&&WEAR[G.map.id];if(!W_||G.noSave||!S||S.f[W_.f]||owns(W_.o)||!F('crownfall')){calm=0;return}
 // not in the middle of anything: nothing after you, both feet down, and not at a gallop
 const busy=G.lock||G.script||G.dlg||G.menu||G.boss||G.race||G.stage||G.express||G.areaT>0||G.toast||G.level||G.fade>0||P.z>0||P.carry||P.st!=='idle'&&P.st!=='walk'||G.ents.some(e=>e.enemy&&!e.dead&&near(e,P,70));
 if(busy){calm=0;return}if(++calm<50)return;calm=0;const d=G.map.spawns.find(s=>s.to===W_.to);setF(W_.f);if(P.riding)P.riding.v=0;Snd.fx('squawk');const at=d?way8(d.tx*T+8-P.x,d.ty*T-P.y):'up the hill';run(function*(){yield*talk('Vane',W_.say(at))})}}
LTXT.fenn.push("Oh, and see my brother *Bracken*, in the tree house behind me. He makes the *greens* we wear. Things take longer to *notice* you in them.");
{const c=NPCS.fenn,t0=c.talk;c.talk=function*(n){if(letterFor('fenn')){setF('tip:greens');yield*t0.call(this,n);return}if(F('del:fenn')&&!F('tip:greens')&&!owns('ranger')){setF('tip:greens');yield*talk(n.name,["You are going about in *that*? They can see you coming from Gullhaven.","My brother *Bracken* is in the tree house behind me. He makes the *greens* we wear. Things take longer to *notice* you in them."]);return}yield*t0.call(this,n)}}

// ================= "PUT THEM BACK" =================
// blocks go home when you leave the room. The one time you cannot leave is when you have walled yourself in, and then they go home anyway
{const mine=()=>G.ents.filter(e=>e.push&&e.roomIn&&!e.dead&&G.room&&e.rid===G.room.id);let n=0;
 // can you get to any way out, if you could walk on absolutely anything that is not a wall or a block?
 const boxed=()=>{const m=G.map,r=G.room,B=mine();if(!B.some(b=>Math.hypot(b.x-b.x0,b.y-b.y0)>4)||B.some(b=>b.moving))return false;const a=fl(r.x/T),b=fl(r.y/T),w=fl(r.w/T),h=fl(r.h/T),no=new Set(),out=new Set(),K=(x,y)=>(fl(y/T)-b)*w+fl(x/T)-a;for(const e of G.ents){if(e.dead||e.rid!==r.id)continue;if(e.push&&!e.sunk||e.kind==='door'&&!e.open)no.add(K(e.x,e.y-6));if(['stairs','exit','tube','portal','drop'].includes(e.kind))out.add(K(e.x,e.y-6))}
  const s=K(P.x,P.y-4),see=new Set([s]),Q=[s];for(const q of Q){const x=q%w,y=fl(q/w);if(out.has(q)||x===0||y===0||x===w-1||y===h-1)return false;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=x+i,v=y+j,z=v*w+u,k=(v+b)*m.w+u+a;if(see.has(z)||no.has(z)||m.sol[k]||m.ter[k]===TR.WALL||m.ter[k]===TR.VOID)continue;see.add(z);Q.push(z)}}return true};
 const w0=stepWorld;stepWorld=function(...a){const r=w0(...a);if(!G.map||!G.map.theme||!G.room||G.t%20||G.lock||G.script||G.dlg||P.z>0){return r}n=boxed()?n+1:0;if(n<6)return r;n=0;run(function*(){yield*talk('Vane',['We appear to have *walled ourselves in*, courier. Shut your eyes a moment.']);yield*fade(1,.08);for(const b of mine()){b.moving=null;b.keepPos=0;b.roomIn()}const e=G.entry;if(e&&e.map===G.map.id&&e.rid===G.room.id){P.x=e.x;P.y=e.y;P.lvl=e.l;P.st='idle';unstick()}Snd.fx('push');yield 8;yield*fade(0,.08)});return r}}
