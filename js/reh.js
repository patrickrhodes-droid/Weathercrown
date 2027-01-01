'use strict';
// ---------- rehearsals: any boss, with whatever you like in your pockets ----------
// Played on a made-up save in slot 9, so nothing that happens here can reach a real journey.
// h hearts, s sword, t moves, p potions: about what most couriers have by then. got: what is newly in the bag. use: what belongs on the two item buttons
const REH=[
 {t:'king',n:'Bogbelly',at:'The Hollowroot',m:'hollowroot',rm:'b3',h:3,s:0,mv:0,p:0,got:[],use:[]},
 {t:'jaw',n:'Bramblejaw',at:'The Hollowroot',m:'hollowroot',rm:'rb',h:4,s:0,mv:1,p:1,got:['boots'],use:[],tip:'Roll from the bite, then strike.'},
 {t:'captain',n:'Foreman Grole',at:'Cinderdeep',m:'cinderdeep',rm:'r5',h:5,s:0,mv:1,p:1,got:['gust','whistle'],use:['gust'],tip:'A few hits, then get clear.'},
 {t:'kiln',n:'Kilnback',at:'Cinderdeep',m:'cinderdeep',rm:'rb',h:5,s:1,mv:2,p:1,got:['bomb'],use:['bomb','gust'],need:['bomb'],tip:'A popper turns him over.'},
 {t:'alpha',n:'Greyfang',at:'Rimehold',m:'rimehold',rm:'w2',h:6,s:1,mv:2,p:1,got:['ember'],use:['ember','bomb'],tip:'Dodge, then hit him while he pants.'},
 {t:'yeti',n:'Grumbold',at:'Rimehold',m:'rimehold',rm:'rb',h:7,s:1,mv:3,p:1,got:['hook'],use:['hook','ember'],need:['hook'],tip:'The hook takes his helmet off.'},
 {t:'captain',n:'Bosun Harrow',at:'The Tidehall',m:'tidehall',rm:'ne',h:8,s:2,mv:4,p:2,got:['frost'],use:['frost','ember'],tip:'Let him run into a wall.'},
 {t:'baron',n:'Baron Clawdius',at:'The Tidehall',m:'tidehall',rm:'rb',h:8,s:2,mv:4,p:2,got:['anchor'],use:['anchor','frost'],need:['anchor'],tip:'The anchor breaks his shell.'},
 {t:'ewe',n:'Woolgather',at:'The High Loft',m:'highloft',rm:'rb',h:10,s:2,mv:5,p:2,got:['storm','brolly','seed'],use:['gust','bomb'],need:['gust'],tip:'Gust her wool off.'},
 {t:'corvane',n:'Corvane',at:'Crown Keep, both forms',m:'keep',rm:'rb',h:11,s:3,mv:6,p:3,got:[],use:['ember','gust'],need:['gust']},
 {t:'raven',n:'The Storm Itself',at:'Corvane, second form',m:'keep',rm:'rb',h:11,s:3,mv:6,p:3,got:[],use:['gust','bomb'],need:['gust'],tip:'Knock his orbs back at him.'}];
const RSW=['Letter Opener','Reed Sabre','Oathblade','Dawnforged'],RALL=['seed','brolly','boots','whistle','bomb','hook','anchor','ring','gust','ember','frost','storm'];
const rehOn=()=>!!(G.reh&&G.reh.on);
// how far through the story each fight falls, counted in shards
const rehShards=i=>i<2?0:i<4?1:i<6?2:i<8?3:4;
const rehSaves=()=>[0,1,2].filter(i=>Save.get(i)&&Save.get(i).sword>=0);
const KITS=()=>['story','under','full',...rehSaves().map(i=>'s'+i)];
const kitName=c=>({story:'As in the story',under:'Under-prepared',full:'Everything',own:'My own mix'})[c.kit]||'Same as '+((Save.get(+c.kit[1])||{}).name||'save');
function rehKit(c){const B=REH[c.b];if(c.kit==='story')Object.assign(c,{h:B.h,s:B.s,mv:B.mv,p:B.p,it:0});else if(c.kit==='under')Object.assign(c,{h:Math.max(3,B.h-3),s:Math.max(0,B.s-1),mv:B.mv>>1,p:0,it:2});else if(c.kit==='full')Object.assign(c,{h:16,s:3,mv:6,p:5,it:1});
 else if(c.kit[0]==='s'){const d=Save.get(+c.kit[1]);if(!d){c.kit='story';return rehKit(c)}Object.assign(c,{h:clamp(d.maxhp>>1,1,16),s:clamp(d.sword,0,3),mv:TECH.filter(t=>d.tech[t.id]).length,p:clamp(d.red||0,0,5),it:3,sv:+c.kit[1]})}return c}
const RITEMS=['What you had by then','Everything','Only what it takes','From that save'];
const RROWS=[
 {n:'Kit',v:kitName,ch(c,d){const K=KITS(),i=K.indexOf(c.kit);c.kit=K[i<0?(d>0?0:K.length-1):cyc(i,d,K.length)];rehKit(c)},d:c=>({story:'About what most couriers have by then.',under:'Behind on hearts, sword and moves.',full:'The lot. Good for learning his moves.',own:'Set by hand.'})[c.kit]||'A copy. Your real save is not touched.'},
 {n:'Hearts',v:c=>c.h,ch(c,d){c.h=cyc(c.h-1,d,16)+1},d:()=>'Everyone starts out with three.'},
 {n:'Sword',v:c=>RSW[c.s],ch(c,d){c.s=cyc(c.s,d,4)},d:()=>'Bosses toughen up a bit for better swords.'},
 {n:'Moves',v:c=>c.mv+' of '+TECH.length,ch(c,d){c.mv=cyc(c.mv,d,TECH.length+1)},d:c=>c.mv?'Up to '+TECH[c.mv-1].n+'.':'Just the basics.'},
 {n:'Potions',v:c=>c.p,ch(c,d){c.p=cyc(c.p,d,6)},d:()=>'Drink them from Gear.'},
 {n:'Items',v:c=>['By then','Everything','Bare minimum','From save'][c.it],ch(c,d){const n=c.sv!==undefined&&Save.get(c.sv)?4:3;c.it=cyc(Math.min(c.it,n-1),d,n)},d:c=>RITEMS[c.it]+'.'},
 {n:'Foes',keep:1,v:c=>['Gentle','Keen','Fierce'][c.foe],ch(c,d){c.foe=cyc(c.foe,d,3)},d:()=>'Only for this fight, not your real game.'}];
function rehCfg(){const o=Save.opts.reh||{},c={b:clamp(o.b|0,0,REH.length-1),kit:o.kit||'story',foe:o.foe??Save.opts.foe??1,sv:o.sv};if(c.b===0&&o.b===undefined)c.b=1;if(c.kit==='own')Object.assign(c,{h:clamp(o.h|0,1,16),s:clamp(o.s|0,0,3),mv:clamp(o.mv|0,0,TECH.length),p:clamp(o.p|0,0,5),it:clamp(o.it|0,0,3)});else rehKit(c);return c}
function openReh(from){clearState();G.reh=G.reh||{};const R=G.reh;R.on=0;if(from)R.from=from;R.c=R.c||rehCfg();if(R.c.kit!=='own')rehKit(R.c);R.sel=0;R.t=0;G.scene='reh';G.boss=null;G.title=null;G.warping=0;G.onDark=null;G.later=[];G.flash=G.shake=0;G.fade=1;G.fadeTo=0;G.fadeSpd=.08;Snd.play(R.from==='yard'?'field':'title');In.eat()}
function rehBoss(d){const c=G.reh.c;c.b=cyc(c.b,d,REH.length);if(c.kit!=='own')rehKit(c);G.reh.tries=G.reh.wins=0;Snd.fx('sel')}
function rehTurn(d){const c=G.reh.c,r=RROWS[G.reh.sel];r.ch(c,d);if(r.n!=='Kit'&&!r.keep)c.kit='own';G.reh.tries=G.reh.wins=0;Snd.fx('sel')}
function rehLeave(){const R=G.reh;R.on=0;R.tries=R.wins=0;Snd.fx('no');if(R.from==='yard')startYard();else{toTitle();G.scene='files';G.fsel=4;G.fmode=null;G.t=60}}
function stepReh(){const R=G.reh;R.t++;G.t++;if(In.menuDir('down')){R.sel=(R.sel+1)%RROWS.length;Snd.fx('sel')}if(In.menuDir('up')){R.sel=(R.sel+RROWS.length-1)%RROWS.length;Snd.fx('sel')}
 if(In.hit('tabL')){rehBoss(-1);return}if(In.hit('tabR')){rehBoss(1);return}if(In.menuDir('left'))rehTurn(-1);if(In.menuDir('right'))rehTurn(1);
 if(In.hit('i1')||In.hit('menu')){rehLeave();return}if(In.hit('act')||In.hit('atk')){Snd.fx('ok');rehStart()}}
// where to stand: bosses have their own spot; for the others, as far off as the room allows
function rehSpot(B){const m=compileMap(B.m),R=m.rooms.find(r=>r.id===B.rm);if(B.rm==='rb')return[R.x+fl(R.w/2),R.y+R.h-30];const s=m.spawns.find(q=>q.t===B.t&&q.room===B.rm),w=R.w/T,h=R.h/T,X=R.x/T,Y=R.y/T,ok=(x,y)=>{if(x<1||y<1||x>w-2||y>h-2)return false;const k=(Y+y)*m.w+X+x;return m.ter[k]===TR.FLOOR&&!m.sol[k]&&!m.obj[k]};
 const x0=fl(s.x/T)-X,y0=fl((s.y-3)/T)-Y,D=new Map([[y0*w+x0,0]]),Q=[[x0,y0]];let best=[x0,y0];for(let i=0;i<Q.length;i++){const[x,y]=Q[i],n=D.get(y*w+x);if(ok(x,y)&&n<=8&&(n>D.get(best[1]*w+best[0])||n===D.get(best[1]*w+best[0])&&y>best[1]))best=[x,y];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(y+b)*w+x+a;if(!D.has(k)&&ok(x+a,y+b)){D.set(k,n+1);Q.push([x+a,y+b])}}}return[(X+best[0])*T+8,(Y+best[1])*T+13]}
function rehStart(){const R=G.reh,c=R.c,B=REH[c.b];Save.opts.reh=Object.assign({},c);Save.saveOpts();clearState();G.slot=9;G.noSave=1;R.on=0;
 const src=c.it===3&&Save.get(c.sv);S=src?Object.assign(newSave(),JSON.parse(JSON.stringify(src))):newSave('Practice');
 const n=rehShards(c.b);S.f=Object.assign({},src?S.f:{},{letter:1,fair:1,crownfall:1});for(let i=0;i<4;i++)if(i<n)S.f['shard'+i]=1;else delete S.f['shard'+i];for(const k of['m_bog','m_grole','m_grey','m_harrow','m_cock','m_nob','hd:highloft:z5','lf3','hd:keep:d3','kp1','b_jaw','b_kiln','b_yeti','b_baron','b_ewe','b_corv','won'])delete S.f[k];if(c.b>9)S.f.loft=1;
 S.maxhp=S.hp=c.h*2;S.sword=c.s;S.swords=[0,1,2,3].filter(i=>i<=c.s);S.red=c.p;S.keys={};S.bkeys={};S.horse=null;S.xp=0;
 if(!src||TECH.filter(t=>S.tech[t.id]).length!==c.mv){S.tech={};TECH.slice(0,c.mv).forEach(t=>S.tech[t.id]=1)}
 if(!src){S.lv=1+c.mv+Math.max(0,c.h-3);S.maxmp=S.mp=c.it===1?40:Math.min(40,20+c.b*2);S.blue=c.p?1:0;const by=[];REH.slice(0,c.b+1).forEach(q=>by.push(...q.got));S.items={};for(const i of c.it===1?RALL:c.it===2?['boots','whistle'].filter(q=>by.includes(q)):by)S.items[i]=1}
 for(const i of B.need||[])S.items[i]=1;S.mp=S.maxmp;S.maxbombs=Math.max(20,S.maxbombs);S.bombs=S.items.bomb?S.maxbombs:0;const use=B.use.filter(i=>S.items[i]);S.i1=use[0]||null;S.i2=use[1]||null;
 R.on=1;R.tries=(R.tries||0)+1;R.time=0;R.lost=0;R.last=S.hp;R.seen=0;R.gone=0;R.left=1;G.scene='game';G.boss=null;G.title=null;G.lvPending=0;G.sn=G.st=0;G.warping=0;G.onDark=null;G.later=[];G.mpFlash=0;
 Object.assign(P,{st:'idle',tm:0,z:0,vz:0,inv:0,riding:null,carry:null,kx:0,ky:0,plat:null,auto:null,hidden:false});const at=rehSpot(B);loadMap(B.m,at[0],at[1],{dir:'up',quiet:1});G.area=null;G.toast=null;G.fade=1;G.fadeTo=0;G.fadeSpd=.07;In.eat()}
// keeps the score while the fight is on, and notices when it is over
function rehStep(){if(!rehOn()||G.over||!G.map)return;const R=G.reh;G.lvPending=0;const L=G.ents.filter(e=>(e.boss||e.mini)&&!e.dead&&e.rid===REH[R.c.b].rm);if(S.hp<R.last)R.lost+=R.last-Math.max(0,S.hp);R.last=S.hp;
 if(L.length){const b=L[0];R.seen=1;R.gone=0;R.left=clamp(b.hp/b.maxhp,0,1);if(!G.script&&b.m!=='wait'&&b.m!=='dying'&&P.st!=='dead')R.time++}else if(R.seen&&!G.script&&P.st!=='dead'&&++R.gone>40)rehEnd(true)}
function rehEnd(win){const R=G.reh;if(win){R.wins=(R.wins||0)+1;}G.over={t:0,sel:0,reh:1,win}}
const ROPT=['Fight again','Change the set-up','Leave'];
function stepRehOver(){const o=G.over;o.t++;if(o.t<36)return;if(In.menuDir('up')){o.sel=(o.sel+2)%3;Snd.fx('sel')}if(In.menuDir('down')){o.sel=(o.sel+1)%3;Snd.fx('sel')}if(In.hit('i1')){openReh();return}if(In.hit('act')||In.hit('atk')||In.hit('menu')){Snd.fx('ok');if(o.sel===0)rehStart();else if(o.sel===1)openReh();else rehLeave()}}
function drawRehOver(g){const o=G.over,R=G.reh,B=REH[R.c.b],a=Math.min(1,o.t/26);g.fillStyle='rgba(18,8,28,'+a*.92+')';g.fillRect(0,0,W,H);if(o.t<16)return;big(g,o.win?'Delivered!':'Return to sender',120,16,o.win?UI.hi:'#f47a56');
 const s=Math.floor(R.time/60),tm=fl(s/60)+':'+String(s%60).padStart(2,'0'),L=R.lost,ln=[o.win?B.n+' beaten in '+tm:B.n+' had '+Math.max(1,Math.round(R.left*100))+'% left after '+tm,'Lost '+(L===0?'nothing at all':L===1?'half a heart':(L%2?(L>>1)+' and a half':L>>1)+(L===2?' heart':' hearts'))+', with '+R.c.h+' to start','Try '+R.tries+', won '+(R.wins||0)];if(!o.win&&B.tip)ln.push(B.tip);ln.forEach((t,i)=>Font.draw(g,t,120,42+i*12,i===3?UI.hi:i?UI.dim:UI.cream,{align:'c'}));
 if(o.t>36)ROPT.forEach((t,i)=>{tapz(50,94+i*16,140,16,()=>{o.sel=i;In.latch.act=true});Font.draw(g,t,120,98+i*16,i===o.sel?UI.hi:UI.cream,{align:'c'});if(i===o.sel)Font.draw(g,'>',66,98+i*16,UI.gold)})}
// ---------- the set-up page ----------
const _rp={};function rehPic(i){if(_rp[i])return _rp[i];const B=REH[i],keep=S,km=G.map,o=mkCanvas(130,110);S=newSave('x');S.sword=0;if(!G.map)G.map={def:{},id:'',w:0,h:0,hgt:[],ter:[],obj:[],sol:[],face:[],spawns:[]};try{const e=SPAWN[B.t]({x:65,y:100,t:B.t,name:B.n,tx:1,ty:1,flag:'none'});e.z=0;e.t=1;e.dir='down';if(B.t==='jaw'){e.m='aim';e.y=100;e.y0=60}e.draw(o.g,0,0)}catch(x){console.error(x)}S=keep;G.map=km;const d=o.g.getImageData(0,0,130,110).data;let x0=130,y0=110,x1=0,y1=0;for(let y=0;y<110;y++)for(let x=0;x<130;x++)if(d[(y*130+x)*4+3]>40){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}if(x1<x0)return _rp[i]=mkCanvas(1,1);const c=mkCanvas(x1-x0+1,y1-y0+1);c.g.drawImage(o,-x0,-y0);return _rp[i]=c}
function drawReh(g){const R=G.reh,c=R.c,B=REH[c.b],tp=touching();drawTitleScene(g);g.fillStyle='rgba(18,10,34,.72)';g.fillRect(0,0,W,H);big(g,'Boss fights',120,1,UI.hi);
 panel(g,6,24,88,98,{edge:UI.gold,bg:'#231738'});const s=rehPic(c.b),mx=74,my=60,k=Math.min(1,mx/s.width,my/s.height);g.save();g.beginPath();g.rect(10,28,80,66);g.clip();g.fillStyle='#35264e';g.beginPath();g.ellipse(50,88,34,6,0,0,TAU);g.fill();const bob=Math.round(Math.sin(R.t*.07));g.drawImage(s,Math.round(50-s.width*k/2),Math.round(90-s.height*k)+bob,Math.round(s.width*k),Math.round(s.height*k));g.restore();
 Font.draw(g,B.n,50,97,UI.hi,{align:'c'});Font.draw(g,(c.b+1)+' of '+REH.length,50,109,UI.dim,{align:'c'});const ar=(x,t,f)=>{panel(g,x,54,15,18,{studs:0,bg:'#8c3e78',edge:UI.hi});Font.draw(g,t,x+8,59,UI.cream,{align:'c'});tapz(x-6,40,30,46,f)};ar(1,'<',()=>rehBoss(-1));ar(84,'>',()=>rehBoss(1));if(!tp){Font.draw(g,kn('tabL'),9,43,UI.dim,{align:'c'});Font.draw(g,kn('tabR'),91,43,UI.dim,{align:'c'})}
 panel(g,102,24,134,98);RROWS.forEach((r,i)=>{const y=29+i*13,on=i===R.sel;if(on){g.fillStyle='#5e2658';g.fillRect(106,y-3,126,13)}Font.draw(g,r.n,110,y,on?UI.hi:UI.dim);const v=String(r.v(c));if(on){Font.draw(g,'>',230,y,UI.gold,{align:'r'});Font.draw(g,'<',220-Font.width(v)-3,y,UI.gold,{align:'r'})}Font.draw(g,v,221,y,on?UI.cream:'#cdbfe0',{align:'r'});tapz(104,y-3,130,13,x=>{R.sel=i;rehTurn(x<165?-1:1)})});
 Font.draw(g,RROWS[R.sel].d(c),120,126,UI.cream,{align:'c'});const bt=(x,w,t,on,f)=>{panel(g,x,139,w,17,{studs:0,bg:on?'#a8242e':UI.bg,edge:on?UI.hi:'#6a5490'});Font.draw(g,t,x+w/2,144,on?UI.hi:UI.cream,{align:'c'});tapz(x,135,w,25,f)};bt(6,60,(tp?'':kn('i1')+'  ')+'Back',0,()=>{In.latch.i1=true});bt(130,106,(tp?'':kn('act')+'  ')+'Fight!',1,()=>{In.latch.act=true})}
// a bell in the practice yard that rings for something bigger
class BossBell extends Obj{constructor(s){super(s);this.solid=1;this.sh=8;this.kind='prop'}interact(){run(function*(){const r=yield*ask('The Big Bell','This one calls a *boss*. You choose which, and what you bring.',['Set up a fight','Leave it']);if(r===0)G.rehAsk=1})}draw(g,cx,cy){const s=sm('bell',1);spr(g,tinted(s,'#dc4038',.35),this.x-cx,this.y-cy);if(G.t%80<40)Font.draw(g,'!',this.x-cx,this.y-cy-s.height-9,'#f47a56',{align:'c',ol:UI.ink})}}
SPAWN.bossbell=s=>new BossBell(s);
