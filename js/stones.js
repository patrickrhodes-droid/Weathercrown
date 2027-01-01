'use strict';
// ================= THE SINGING STONES =================
// The carved rocks used to be scenery, and there were far too many of them. Now there are fourteen, and a ring, and they are all one long letter.
// Each tells the next part of it whichever one you come to first. Touch one afterwards and the winds owe you a favour: half a minute of it
const STONES_={whisperwood:[[73,24],[36,51]],longacre:[[32,27],[119,11],[257,86],[382,30]],rimefell:[[31,16],[81,30]],amberdowns:[[16,17]],cindertor:[[75,22]],mirefen:[[83,20]],sunscar:[[51,21]],gannet:[[72,34]],barrow:[[60,36]]};
const RING_=[[51,43],[61,43],[53,47],[59,47]],SONGN=14;
const VERSE=[
 [["*Before there were roads, there was weather.* Nobody owned it. Nobody had thought of that yet."],["...I can *read* that. Nobody taught me to read that. Courier, why can I read that?"]],
 [["*We are the Listeners. We came over the mountain with nine goats, and one good coat between us.*","*The wind took the coat. So we asked for it back.*"],["It says the wind gave it *back*. With an apology. I have known a great many winds, and I have never had an *apology*."]],
 [["*There are four of them. The green one is young, and breaks things. The red one is kind, up close.*","*The white one never forgets. The violet one only ever wants to be asked to dance.*"],["Yes. That is *them*. That is them exactly."]],
 [["*Wherever one of them stops to talk, we put up a stone. Then we know where to stand.*"],["So that is what they are for. I had thought somebody was simply *untidy*."]],
 [["*You do not tell the weather what to do. You tell it how you are.*","*We say: the goats are thin. We say: the barley is late. Then we wait.*"],["I have pointed at weather all my life. It never crossed my mind to *talk* to it."]],
 [["*There are giants here as well. They are better at listening than we are.*","*One has been listening so long that he has grass on him. We did not like to interrupt.*"],["I believe we have *met* one or two of those. I believe you went through his *pockets*."]],
 [["*This was the year with no summer. The white wind was grieving, and would not say who for.*","*We lost the goats, and then we lost the old. After that some of us stopped listening, and started to shout.*"],["...","Let us stand here for a minute. It is only *polite*."]],
 [["*A girl called Auden has gone up the mountain. She is nineteen. She has taken the good coat, and a list of complaints.*"],["*Queen* Auden? With the statue? It does not mention a list on the *statue*."]],
 [["*Nine days. We can hear the shouting from here.*","*On the fourth day it was not shouting. On the seventh day somebody was laughing.*"],["The history books only ever say that she *argued*."]],
 [["*She has come down with a crown, and the sun has come down with her. Everybody cheered.*","*Nobody asked what it cost. It was such a nice day.*"],["Three hundred years of Crown Fairs, and nobody has ever *asked*. I was on the roof for two hundred of them. *I* never asked."]],
 [["*She told us, and only us. It is a loan. The four of them were tired, and a crown is somewhere to sit down.*","*They will stay until it cracks. Then somebody must let them up again. She promised.*"],["A *loan*. Oh dear. Oh, I do not think anybody at the castle knows that."]],
 [["*She meant to tell the ones who came after. She wrote it all down, and she gave it to the castle.*","*They have put it in a tray.*"],["A tray. It is always a *tray*."]],
 [["*We are going back over the mountain. There is nothing here to listen to now. It does as it is told.*","*It is very quiet. The goats do not like it.*"],["I remember that quiet. I thought it was *peace*."]],
 [["*If you can read this, then the wind is up again. Good.*","*Go to the four that stand in a ring, in the snow. It is where we first asked. Bring all of it with you.*"],["Four in a ring. That is *Rimefell*. Courier, I think we are *expected*."]]];
const songKey=s=>G.map.id+':'+s.i,songCount=()=>Object.keys(S.f).filter(k=>k.slice(0,3)==='sg:').length;
class Song extends Obj{constructor(s){super(s);this.solid=1;this.sh=7;this.sw=8;this.iw=16;this.ih=17;this.verb='Listen';this.g=0;this.cd=0;this.near=0;this.rest=0}
 get lit(){return this.s.ring?F('sgring'):F('sg:'+songKey(this.s))}get light(){return this.lit||this.g>0?26+Math.sin(this.t*.05)*4:0}
 update(){this.t++;if(this.g>0&&!this.hold)this.g--;if(this.rest>0)this.rest--;const d=hyp(P.x-this.x,P.y-this.y);if(G.lock||G.script||!F('crownfall'))return;
  // you hear them before you find them
  if(!this.lit&&d<130){if(this.t%110===0)Snd.fx('whisper');if(this.t%9===0)part({x:this.x+rnd(-9,9),y:this.y-rnd(4,40),vy:-.35,life:36,c:pick(['#8cd8f8','#d4f4fc']),s:1});if(d<84&&!F('tip:song')&&!G.dlg&&!VN&&P.z<=0&&!P.riding&&!G.boss&&!G.ents.some(e=>e.enemy&&!e.dead&&e.agg>0&&near(e,P,110))){setF('tip:song');vanePop(()=>say('Vane',"Is it me, or is that rock *humming*?"))}}
  if(this.lit&&d<19&&P.z<=0&&!P.riding&&!(this.rest>0)&&!(G.songT>600))this.bless()}
 bless(){this.rest=60*75;G.songT=1800;S.mp=S.maxmp;this.g=60;Snd.fx('chimeA');Snd.fx('gust');for(let i=0;i<22;i++){const a=i/22*TAU;part({x:P.x+Math.cos(a)*16,y:P.y-4+Math.sin(a)*9,vx:-Math.sin(a)*.8,vy:-rnd(.5,1.6),life:40,c:pick(WINDS4),s:2})}toast(F('tip:bless')?'Free powers, for half a minute':'The winds are with you: your powers are free for half a minute',F('tip:bless')?90:210);setF('tip:bless')}
 glow(n){this.g=n;Snd.fx('chimeA')}
 interact(){const me=this;if(this.s.ring){run(()=>ringTalk(me));return}const k='sg:'+songKey(this.s);
  if(!F('crownfall')){Snd.fx('open');say(null,'Carved letters, in no writing you have ever delivered. The stone is *warm*.');return}
  const had=S.f[k],n=(had||songCount()+1)-1,V=VERSE[Math.min(n,VERSE.length-1)];run(function*(){P.dir=dirOf(me.x-P.x,me.y-P.y);if(!had){me.hold=1;for(let i=1;i<=3;i++){me.g=i*20;Snd.fx('chimeA');for(let j=0;j<8;j++)part({x:me.x+rnd(-8,8),y:me.y-8-i*9,vx:rnd(-.6,.6),vy:-rnd(.2,1),life:30,c:'#8cd8f8',s:2});yield 20}S.f[k]=n+1;me.hold=0;Snd.jingle('secret')}yield*talk('Singing Stone',V[0]);yield*talk('Vane',V[1]);if(!had){toast('Singing stones: '+songCount()+' of '+SONGN,170);autosave()}})}
 draw(g,cx,cy){const X=this.x-cx,Y=this.y-cy;shadow(g,X,Y,22);spr(g,mob('song',this.lit?1:0),X,Y+3);const k=this.lit?.5+Math.sin(this.t*.05)*.35:Math.min(1,this.g/60)*.9+(F('crownfall')&&this.t%110<30?Math.sin(this.t%110/30*PI)*.5:0);if(k>.02){g.globalAlpha=clamp(k,0,1);spr(g,mob('song',2),X,Y+3);g.globalAlpha=1}}}
const WINDS4=['#a4e080','#fc8c48','#d4f4fc','#c8a0fc'];
SPAWN.song=s=>new Song(s);
// 0 asleep, 1 awake, 2 only the letters, to lay over the top
MOB.song=k=>pix(30,50,p=>{const on=['#8cd8f8','#e4fcff'],off=['#1c2444','#7c94c0'],c=k?on:off;if(k<2){p.poly([[5,48],[3,17],[9,5],[17,2],[24,11],[25,48]],(x,y)=>tone(NST,.62-(x-4)/52+ROCKY(4)(x,y)*.5,x,y));p.line(9,5,4,17,NST[4]);p.line(9,5,17,2,NST[4])}
 const L=(x0,y0,x1,y1)=>{if(!k)p.line(x0+1,y0+1,x1+1,y1+1,c[1]);p.line(x0,y0,x1,y1,c[0]);if(k)p.set(x0,y0,c[1])};for(const[x,y,s]of[[10,13,0],[10,24,1],[10,35,2]]){L(x,y,x,y+7);L(x,y+(s===1?3:0),x+5,y+(s?0:3));L(x+5,y+(s?7:3),x,y+(s===2?3:6));L(x+9,y+(s?1:0),x+9,y+6);L(x+9,y+3,x+12,y+(s===1?6:0))}
 if(k<2){for(const[x,y]of[[5,46],[8,47],[21,46],[24,47],[16,47]])p.ell(x,y,2.6,1.8,PAL.leaf);p.outline(INK)}});
// ---------- the ring in the snow ----------
function*ringTalk(me){const n=songCount();P.dir=dirOf(me.x-P.x,me.y-P.y);if(!F('crownfall')){yield*talk(null,['Four stones, leaning in, the way people do when somebody is telling a story.']);return}
 if(F('sgring')){yield*talk('Singing Stone',['*Tell it how you are.*']);return}
 if(n<SONGN){yield*talk('Vane',[n?"These four all say the same thing. They say *wait*. I think they want to hear the rest of it first.":"Four of them, in a ring. They say *wait*. I can read that. Why can I *read* that?",'We have heard *'+n+'* of the *'+SONGN+'*. The others are all over the valley. They *hum*.']);return}
 const R_=G.ents.filter(e=>e instanceof Song&&e.s.ring),cx=56.5*T,cy=45*T;Snd.play('');yield*talk('Vane',['That is all fourteen. Courier... they have stopped saying *wait*.']);yield*walkP(56,45,1);P.dir='down';yield 20;
 for(let i=0;i<R_.length;i++){const e=R_[i];e.hold=1;e.g=60;Snd.fx('chimeA');Snd.fx(['gust','ember','frost','zap'][i]);burst(e.x,e.y-20,18,[WINDS4[i],'#fff'],{v:2,up:1});shake(4);yield 34}
 yield*talk('Singing Stone',['*Do not be angry with the weather. It was lent, and it was kind, and it wants to go home.*','*When the crown breaks, do not tell it anything.*']);yield 20;yield*talk('Vane',["...I think it is asking, courier. *Tell it how you are.*"]);
 const r=yield*ask(null,'The stones are listening.',['A bit tired','Quite well, thank you','I miss the quiet'],1);yield 16;
 for(let i=0;i<70;i++){const a=i*.22,q=52-i*.5;for(let j=0;j<4;j++){const b=a+j*PI/2;part({x:P.x+Math.cos(b)*q,y:P.y-8+Math.sin(b)*q*.6,vy:-.4,life:30,c:WINDS4[j],s:2})}if(i%24===0)Snd.fx('gust');yield 1}G.flash=8;Snd.jingle('item');P.heal(S.maxhp);
 yield*talk('Vane',[["It is *warm*. Just here. Just where we are standing. ...It is letting you have a sit down.","It is *pleased*. Do not ask me how I know. My tail is pointing in all four directions at once.","It has gone still. Not the old sort of still. It is being quiet *with* you."][r]||'It is *pleased*.',"They came when they were *asked*. All four. Nobody has done that in three hundred years."]);
 setF('sgring');for(const e of R_)e.hold=0;S.maxmp+=10;S.mp=S.maxmp;G.songT=1800;yield*giveNow('charm:chip');toast('Your magic has grown',150);const q=G.map.def.music;Snd.play(typeof q==='function'?q():q);autosave()}
Object.assign(CHARMS,{chip:{n:"Listener's Chip",d:'The winds like you. Gust, Ember, Frost and Storm hit a quarter harder.',c:PAL.ice}});
CHG.chip=p=>{p.poly([[4,14],[3,6],[7,2],[12,4],[13,14]],NST[2]);p.poly([[4,13],[4,6],[7,3],[8,13]],NST[4]);p.line(8,5,8,11,'#8cd8f8');p.line(8,5,11,7,'#e4fcff');p.line(8,9,11,7,'#8cd8f8')};
{const s0=strike;strike=function(b,k,o){if(o&&o.dmg&&!o.shot&&worn('chip')&&['gust','ember','frost','storm'].includes(k))o=Object.assign({},o,{dmg:o.dmg*1.25});return s0(b,k,o)};
 const c0=P.cost;P.cost=function(n){return c0.call(this,G.songT>0?0:n)};
 const w0=stepWorld;stepWorld=function(...a){const r=w0(...a);if(G.songT>0&&!G.lock&&!G.dlg){if(G.map&&G.map.theme)G.songT=0;else{G.songT--;if(S.mp<S.maxmp&&G.t%3===0)S.mp++;if(G.t%7===0){const q=G.t*.13;part({x:P.x+Math.cos(q)*11,y:P.y-8-(P.z||0)+Math.sin(q)*6,vy:-.5,life:24,c:WINDS4[fl(G.t/7)%4],s:G.songT<300&&G.t%20<10?1:2})}if(G.songT===0){Snd.fx('leaf');toast('The winds have wandered off')}}}return r}}
// the scenery version is no more, and the real ones stand in the open
{const b0=Dresser.prototype.bit;Dresser.prototype.bit=function(n,...a){return n==='rune'?true:b0.call(this,n,...a)};
 const g0=getMap,did=new WeakSet();getMap=function(id){const m=g0(id);if(m&&!did.has(m)){did.add(m);const put=(x,y,o)=>{for(let i=m.spawns.length-1;i>=0;i--){const s=m.spawns[i];if(FOES.has(s.t)&&Math.abs(s.tx-x)<4&&Math.abs(s.ty-y)<4)m.spawns.splice(i,1)}m.spawns.push(Object.assign({t:'song',tx:x,ty:y,x:x*T+8,y:y*T+13},o))};(STONES_[id]||[]).forEach(([x,y],i)=>put(x,y,{i}));if(id==='rimefell')RING_.forEach(([x,y],i)=>put(x,y,{i:'r'+i,ring:1}))}return m}}
