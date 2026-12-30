// ---------- dressing the valley: landmarks, clutter and flat ground details, laid over the finished maps ----------
// Nothing here may ever close a path: small things need clear ground all the way round, and big ones are checked by the reach test.
const DLOG=[],FOES=new Set(['gloop','thistle','bat','spitter','burrow','raider','boar','crow','wolf','beetle','shroom','rattler','guard','archer','lancer','imp','wisp','shade','jelly','crab','puffer','golem','drone']);
PROP.dec=n=>DEC[n]();const decS=n=>prop('dec',n);
class Dresser{
 constructor(m,id){this.m=m;this.id=id;this.n=0;this.taken=new Set();for(const s of m.spawns)if(!FOES.has(s.t)){const[a,b,c]=s.t==='exit'?[2,1,3]:['postbox','npc','chest','sign','way','hole'].includes(s.t)?[1,1,1]:[0,0,0];for(let j=-b;j<=c;j++)for(let i=-a;i<=a;i++){const k=this.k(s.tx+i,s.ty+j);if(k>=0)this.taken.add(k)}}}
 // would this picture sit on top of another one, or hide somebody?
 clear(s,X,Y){const m=this.m,w=s.width/2-3,h=s.height-5,x0=X-w,x1=X+w,y0=Y-h,y1=Y;for(const p of m.props){if(p.air||Math.abs(p.x-X)>300||Math.abs(p.y-Y)>280)continue;const q=p.tree?9:3,pw=p.s.width/2-q,ph=p.s.height-(p.tree?16:5);if(p.x+pw>x0&&p.x-pw<x1&&p.y>y0+(p.tree?6:0)&&p.y-ph<y1-(p.tree?4:0))return false}for(const q of m.spawns)if(!FOES.has(q.t)&&q.x>x0-7&&q.x<x1+7&&q.y>y0&&q.y-20<y1)return false;return true}
 k(x,y){return x<0||y<0||x>=this.m.w||y>=this.m.h?-1:y*this.m.w+x}
 // bare, level, walkable and with nobody standing on it
 free(x,y,h){const m=this.m,k=this.k(x,y);return k>=0&&!m.sol[k]&&!m.face[k]&&(m.obj[k]===0||m.obj[k]===OB.TALL)&&!this.taken.has(k)&&![TR.WATER,TR.SHALLOW,TR.PIT,TR.LAVA,TR.STAIR,TR.BRIDGE,TR.BRIDGEV,TR.VOID].includes(m.ter[k])&&(h===undefined||m.hgt[k]===h)}
 // a landmark, put exactly here
 big(n,x,y,a={}){const m=this.m,bn=bigName(m,n,a),B=BIGP[bn]||{w:1,h:1},X=x-((B.w-(B.ow||B.w))>>1);
  for(let j=0;j<B.h;j++)for(let i=0;i<B.w;i++){if(B.arch&&i&&i<B.w-1||B.gap&&B.gap(i,j))continue;const k=this.k(X+i,y-j);if(k<0)continue;m.obj[k]=0;if(this.taken.has(k)&&!B.free)DLOG.push(this.id+' '+n+' covers something at '+(X+i)+','+(y-j))}
  if(!B.free)for(let i=m.spawns.length-1;i>=0;i--){const s=m.spawns[i];if(FOES.has(s.t)&&s.tx>=X-1&&s.tx<=X+B.w&&s.ty>=y-B.h&&s.ty<=y+1)m.spawns.splice(i,1)}
  placeProp(m,n,x,y,a);if(!B.free&&!B.arch)for(let j=1;j<4;j++)for(let i=0;i<B.w;i++)this.taken.add(this.k(X+i,y+j));if(a.look&&!a.lx)this.fell(X,y+.5,B.w,2.6);if(a.look)this.look(a.lx??X+(B.w-1)/2,a.ly??y,a.look,a.lx?14:B.w*8,a.got);return m.props[m.props.length-1]}
 // flowers come up in drifts, not one at a time
 drift(n,x0,y0,w,h){const m=this.m,L=[],cx=(x0+w/2)*T,cy=(y0+h/2)*T,rx=w*T/2+6,ry=h*T/2+6,N=Math.max(3,Math.round(rx*ry/72));for(let i=0;i<N;i++){const a=i*2.39996+x0,r=Math.sqrt((i+.5)/N)*(.86+.28*hash2(i,x0+y0*5,51)),X=fl(cx+Math.cos(a)*r*rx),Y=fl(cy+Math.sin(a)*r*ry),bad=[-9,0,9].some(d=>[-5,5].some(e=>{const z=this.k(fl((X+d)/T),fl((Y+e)/T));return z<0||m.ter[z]!==TR.GRASS||m.sol[z]||m.obj[z]||m.face[z]}));if(!bad)L.push([n,X,Y])}L.sort((a,b)=>a[2]-b[2]);m.decals.push(...L)}
 // something small: only where there is plenty of room
 bit(n,x,y,a={}){const B=BIGP[n]||{w:1,h:1},h=this.m.hgt[this.k(x,y)];if(a.sown){delete a.sown;const Q=this.m.paved;if(n!=='scare'&&n!=='hay')for(let j=0;j<=B.h;j++)for(let i=0;i<B.w;i++)if(this.m.ter[this.k(x+i,y-j)]===TR.FARM)return false;if(Q)for(let j=0;j<=B.h;j++)for(let i=0;i<B.w;i++)if(Q.has(this.k(x+i,y-j)))return false}for(let j=-1;j<=B.h;j++)for(let i=-1;i<=B.w;i++)if(!this.free(x+i,y-j,h)||this.m.obj[this.k(x+i,y-j)])return false;const q=this.m;for(let j=-1;j<=B.h;j++)for(let i=-1;i<=B.w;i++)if([TR.PATH].includes(q.ter[this.k(x+i,y-j)])&&!a.road)return false;
  {const im=B.s?B.s(a,q):prop(n);if(!this.clear(im,x*T+B.w*8,y*T+T))return false}
  for(let i=q.spawns.length-1;i>=0;i--){const s=q.spawns[i];if(FOES.has(s.t)&&s.tx>=x&&s.tx<x+B.w&&s.ty>y-B.h&&s.ty<=y)q.spawns.splice(i,1)}
  for(let j=0;j<B.h;j++)for(let i=0;i<B.w;i++)q.obj[this.k(x+i,y-j)]=0;placeProp(q,n,x,y,a);this.n++;return true}
 bits(L){for(const[n,x,y,a]of L)if(!this.bit(n,x,y,a||{}))DLOG.push(this.id+' no room for '+n+' at '+x+','+y)}
 // scatter a handful through a box
 sow(names,n,box,seed=1,gap=5){const[x0,y0,w,h]=box,put=[];for(let i=0;put.length<n&&i<n*40;i++){const x=x0+fl(hash2(i,seed,this.id.length)*w),y=y0+fl(hash2(i,seed+50,this.id.length)*h);if(put.some(q=>hyp(q[0]-x,q[1]-y)<gap))continue;if(this.bit(names[fl(hash2(i,seed+90)*names.length)],x,y,{sown:1}))put.push([x,y])}return put.length}
 look(x,y,txt,iw,got){this.m.spawns.push({t:'gaze',x:x*T+8,y:y*T+17,tx:Math.round(x),ty:y+1,txt,iw,got});for(let i=-2;i<3;i++)this.taken.add(this.k(Math.round(x)+i,y+1))}
 mv(t,x0,y0,x1,y1){const s=this.m.spawns.find(s=>s.t===t&&s.tx===x0&&s.ty===y0);if(!s){DLOG.push(this.id+' nothing to move at '+x0+','+y0);return}this.taken.delete(this.k(x0,y0));s.tx=x1;s.ty=y1;s.x=x1*T+8;s.y=y1*T+15;this.taken.add(this.k(x1,y1))}
 npc(id,x,y,o={}){this.m.spawns.push(Object.assign({t:'npc',id,x:x*T+8,y:y*T+15,tx:x,ty:y},o));this.taken.add(this.k(x,y));this.m.obj[this.k(x,y)]=0}
 drop(n,x,y){const m=this.m;for(let i=m.props.length-1;i>=0;i--){const p=m.props[i];if(p.n===n&&Math.abs(p.x/T-x)<1.6&&Math.abs(p.y/T-1-y)<1.6){m.props.splice(i,1);for(let b=0;b<(p.fh||1);b++)for(let a=0;a<(p.fw||1);a++){const k=this.k(Math.round(p.x/T-(p.fw||1)/2)+a,Math.round(p.y/T)-1-b);if(k>=0)m.sol[k]=0}return}}DLOG.push(this.id+' no '+n+' to take away at '+x+','+y)}
 fell(x0,y0,w,h){const m=this.m;for(let i=m.props.length-1;i>=0;i--){const p=m.props[i];if(p.tree&&p.x/T>=x0&&p.x/T<=x0+w&&p.y/T-1>=y0&&p.y/T-1<=y0+h){m.props.splice(i,1);const X=Math.round(p.x/T)-1,Y=Math.round(p.y/T)-1;for(let b=0;b<2;b++)for(let a=0;a<2;a++){const k=this.k(X+a,Y-b);if(k>=0)m.sol[k]=0}}}}
 // a paved circle is swept clean first
 lay(n,x,y){this.m.decals.push([n,Math.round(x*T),Math.round(y*T)]);if(/plaza|runering|sundial/.test(n)){const s=decS(n),a=s.width/32,b=s.height/32,P_=this.m.paved=this.m.paved||new Set();for(let j=-Math.ceil(b);j<=b;j++)for(let i=-Math.ceil(a);i<=a;i++)if((i/a)**2+(j/b)**2<1.05){const k=this.k(fl(x)+i,fl(y)+j);if(k<0)continue;P_.add(k);if(this.m.obj[k]===OB.BUSH||this.m.obj[k]===OB.TALL)this.m.obj[k]=0}}}}
// what grows, falls and washes up on each kind of ground
const LITTER={meadow:['tuft0','tuft1','tuft2','daisy','daisy','butter','mixfl','clover','clover','pebs','toads','pinks','twig','poppy'],town:['tuft0','tuft1','daisy','tulips','tulips','pinks','clover','petals','butter'],forest:['fern','ferns','fern','ftuft0','ftuft1','ftuft2','toads','browncap','glowcap','twig','pebs','clover','blueb','mossc','stones'],autumn:['leafpile','leaves','leaves','leaves','atuft0','atuft1','atuft2','acorns','conkers','browncap','stub','twig','poppy','pebs'],swamp:['stuft0','stuft1','stuft2','reeds','skunk','mudpud','purpcap','glowcap','bones','fern','twig','ftuft1'],grave:['gtuft0','gtuft1','gtuft2','ghostf','ghostf','skull','bones','cob','candles','crack','pebs','purpcap'],coast:['tuft0','tuft1','tuft2','daisy','lav','lav','pebs','butter','clover','stones'],sky:['skyfl','skyfl','puff','puff','stard','snowdrop'],moor:['lav','lav','lav','gtuft1','ftuft0','stones','crack','twig','gtuft0','ghostf'],gold:['atuft0','atuft1','stub','butter','butter','poppy','pebs','twig','stones','leaves'],volcano:['obsid','cinder','crack'],snow:['snowdrop'],desert:['crock']};
const BYTER={[TR.SAND]:{coast:['shells','shells','star','weed','drift','crabh','pebs','rope'],'':['rip','rip','rip','rip','crock','cactb','scor','bones','skull','pebs']},[TR.SNOW]:{'':['driftS','driftS','snowb','ftwig','icech','snowdrop','snowdrop','prints','paws','pebs']},[TR.ASH]:{'':['ember','ember','ember','cinder','cinder','obsid','bones','crack','pebs']},[TR.COBBLE]:{'':['mossc','mossc','drain','straw','petals','puddle']},[TR.PATH]:{desert:['pebs','pebs','ruts','skull'],snow:['pebs','prints','ruts','snowb'],grave:['pebs','crack','bones','gtuft0'],volcano:['pebs','cinder','crack'],sky:['petals','stard'],autumn:['leaves','leaves','pebs','ruts','puddle'],swamp:['mudpud','pebs','mossc','puddle'],forest:['fern','leaves','pebs','puddle','mossc'],'':['pebs','pebs','ruts','puddle','daisy','mossc']},[TR.WATER]:{coast:['foam','foam','fishs','kelp','kelp'],swamp:['lily','lily','lily2','lily2','fishs'],'':['lily','lily2','lily2','fishs','fishs']},[TR.MUD]:{'':['mudpud','mudpud','stuft1','bones','skunk']},[TR.ICE]:{'':['crack']}};
const HOWMANY={[TR.GRASS]:.185,[TR.SAND]:.1,[TR.SNOW]:.12,[TR.ASH]:.13,[TR.COBBLE]:.035,[TR.PATH]:.05,[TR.WATER]:.05,[TR.MUD]:.2,[TR.ICE]:.02};
function litter(m,D){const skip=new Set();for(let y=1;y<m.h-1;y++)for(let x=1;x<m.w-1;x++){const k=y*m.w+x,t=m.ter[k];if(!HOWMANY[t]||m.paved&&m.paved.has(k)||m.face[k]||m.sol[k]||m.obj[k]>1||skip.has(k))continue;const clump=vnoise(x/5,y/5,m.seed+9),h=hash2(x,y,m.seed+70);if(m.def.tidy&&t===TR.WATER&&h>.035)continue;if(m.def.tidy&&(t===TR.SAND?h>.045:t!==TR.WATER&&(t!==TR.GRASS||clump<.66||h>.3)))continue;if(!m.def.tidy&&h>HOWMANY[t]*(t===TR.GRASS?clump<.45?.1:.2+clump*1.2:.2+clump))continue;
  // the shapes are wider than a tile, so what is next door matters
  const same=(a,b)=>{const q=D.k(x+a,y+b);return q>=0&&m.ter[q]===t&&!m.face[q]&&m.hgt[q]===m.hgt[k]&&m.sol[q]!==1};if(!same(1,0)||!same(-1,0)||!same(0,-1))continue;if(t===TR.WATER&&!same(0,1))continue;
  let pal=m.pal;if(m.palAt){const p=m.palAt(x,y);pal=p===GP.moor?'moor':p===GP.gold?'gold':'meadow'}const B=BYTER[t],L=B?B[pal]||B['']:LITTER[pal]||LITTER.meadow;let n=L[fl(hash2(x,y,m.seed+71)*L.length)];if(m.def.tidy&&t===TR.GRASS)n=['daisy','tuft0','daisy','clover','tuft1'][fl(hash2(x,y,m.seed+71)*5)];
  // flowers grow with their own kind
  if(!B&&clump>.6&&hash2(x,y,5)<.6){const fl2=L.filter(q=>['daisy','poppy','blueb','butter','pinks','mixfl','lav','ghostf','skyfl','tulips'].includes(q));if(fl2.length)n=fl2[fl(vnoise(x/9,y/9,m.seed+33)*fl2.length*.999)]}
  m.decals.push([n,x*T+8+fl(hash2(x,y,72)*8-4),y*T+8+fl(hash2(x,y,73)*8-4)]);skip.add(k+1);skip.add(k+m.w)}}
function binDecals(m){m.dbin=new Map();m.decals.forEach((d,i)=>{const s=decS(d[0]),x0=d[1]-(s.width>>1),y0=d[2]-(s.height>>1);for(let j=fl(y0/CH);j<=fl((y0+s.height)/CH);j++)for(let i2=fl(x0/CH);i2<=fl((x0+s.width)/CH);i2++){const k=j*4096+i2;let b=m.dbin.get(k);if(!b)m.dbin.set(k,b=[]);b.push([s,x0,y0,d[4]])}})}
function drawDecals(m,c,i,j){if(!m.dbin)return;const b=m.dbin.get(j*4096+i);if(b)for(const[s,x,y,w]of b){if(m.theme&&w!==1){let ok=true;for(const[a,q]of[[.5,.5],[.1,.5],[.9,.5],[.5,.12],[.5,.88]]){const k=fl((y+s.height*q)/T)*m.w+fl((x+s.width*a)/T);if(m.ter[k]!==TR.FLOOR){ok=false;break}}if(!ok)continue}if(w===2)c.g.globalAlpha=.62;if(w===3)c.g.globalAlpha=.3;c.g.drawImage(s,x-i*CH,y-j*CH);c.g.globalAlpha=1}}
// look at a thing: a few words, and something for your trouble the first time
class Gaze extends Obj{constructor(s){super(s);this.flat=1;this.verb='Look';this.iw=s.iw||14;this.ih=14;this.key='gz:'+G.map.id+':'+s.tx+','+s.ty}interact(){const me=this,s=this.s;if(s.txt==='.'){run(wish);return}Snd.fx('open');run(function*(){const t=typeof s.txt==='function'?s.txt():s.txt;yield*talk(null,Array.isArray(t)?t:[t]);if(s.got&&!F(me.key)){setF(me.key);later(1,()=>getItem(s.got))}})}draw(){}}
SPAWN.gaze=s=>new Gaze(s);
const m0=(D,t,x,y,o)=>{D.m.spawns.push(Object.assign({t,x:x*T+8,y:y*T+15,tx:x,ty:y},o||{}));D.taken.add(D.k(x,y));D.m.obj[D.k(x,y)]=0};
const DRESS={
rimefell(D){
 D.big('longship',57,28,{look:['A longship, frozen fast. *Forty years* in the ice, and somebody still polishes the shields.','There is a loaf under one of the oars. You could not eat it, but you could build with it. There was *change* under it, too.'],got:'coin50'});
 D.big('hrim',51,12,{look:()=>healed(2)?['The hill is smiling. *Was* it smiling before?','Something rolls out of his beard and lands at your feet.']:['It is a very round hill. It is snoring.','Something rolls out of the beard and lands at your feet.'],got:'crumb'});
 D.big('icefall',22,6);D.big('house',56,38,{to:'int_furs',w:7});
 D.lay('runering',56.6,43.4);D.bits([['rune',51,43],['rune',62,42],['rune',53,47],['rune',59,47],['totem',35,14],['totem',43,14],['rack',68,33],['snowman',63,40],['snowman',79,37],['logs',70,38]]);
 D.sow(['icecrys','icecrys','rune','totem','logs'],9,[8,8,22,12],1,4);D.sow(['icecrys','rune','snowman'],8,[42,8,40,24],2,6);D.sow(['icecrys','logs','snowman'],8,[8,34,34,20],3,5);D.sow(['icecrys','rune'],8,[44,32,36,24],4,5)},
cindertor(D){
 D.big('house',56,30,{to:'int_armour',w:5});D.big('digger',22,30,{look:["*Old Marjorie.* She dug the whole east shaft by herself, then sat down and would not get up again.",'You check the glovebox. *Somebody* has to.'],got:'coin50'});
 D.big('lavafall',55,6);D.big('crane',22,14);D.big('crane',36,53);D.bits([['orecart',12,14],['orecart',34,28],['crys',38,28],['crys',72,30],['crys',30,52],['orecart',62,33]]);
 D.sow(['crys','orecart','crys'],12,[6,6,78,10],1,6);D.sow(['crys','orecart'],12,[8,22,74,16],2,6);D.sow(['crys','crys','orecart'],12,[8,44,74,12],3,6)},
cloudtops(D){
 D.mv('postbox',38,9,39,14);D.big('skybow',13,22);D.big('skybow',47,23);D.big('cherry',43,7);D.big('cherry',22,7);
 D.bits([['col',31,13],['col',40,12],['colb',31,17],['col',8,17],['colb',15,17]]);
 D.sow(['col','colb','whirl','flowerbed'],5,[4,16,16,10],1,4);D.sow(['col','colb','whirl'],6,[38,22,16,12],2,4);D.sow(['col','colb','whirl','flowerbed'],10,[58,4,26,34],3,4);D.sow(['col','colb','whirl'],8,[8,28,52,18],4,4)},
whisperwood(D){
 D.big('guardian',59,30,{look:()=>F('shard0')?["The old stone knight has his eyes shut. If you listen, he is *humming*."]:["A knight, made of the same rock as the hill. The moss has got him to the elbows.","One of his eyes just moved. *Probably* a beetle."],got:'coin50'});
 D.big('biglog',49,53,{look:['Somebody lives in this log. There is a very small doormat. It says *GO AWAY*.','There is a coin on it. For the milkman, you suppose. ...You are a sort of milkman.'],got:'coin20'});
 D.big('shrine',40,31,{look:["A wayside bell for lost travellers. Ring it, and you are not lost, because now *somebody* knows where you are.","You feel a good deal better."],got:'heal'});
 D.big('house',54,19,{to:'int_fenn',w:5});D.big('biglog',8,13);
 D.sow(['mush','mush2','mush','lantree','logs'],16,[4,4,36,26],1,5);D.sow(['mush','mush2','rune','lantree'],14,[48,4,38,30],2,5);D.sow(['mush','mush2','logs','lantree'],16,[4,32,80,24],3,5)},
highmarket(D){
 D.lay('plazaS',45,25.6);D.big('fountain',41,26,{look:'.',act:1});
 D.mv('leaves',66,12,71,15);D.big('museum',62,13,{to:'int_museum'});D.drop('statue',64,18);D.big('queenstat',63,18,{look:["*QUEEN AUDEN THE FIRST.* She climbed the mountain, argued with the weather for nine days, and came down with a crown.",'The weather is said to have *enjoyed* it.']});
 D.big('ttower',34,57);D.big('ttower',54,57);D.big('cherry',22,12);
 // everything in pairs, either side of the great avenue: this is a city that likes a parade
 for(const y of[17,37,45])for(const x of[41,48])D.big('lampp',x,y);for(const x of[30,60])D.big('lampp',x,27);
 for(const x of[36,51])for(const y of[14,17])D.bit('flowerbed',x,y,{road:1});for(const x of[39,50,33,56])D.bit('topiary',x,15,{road:1});
 for(const x of[21,30,56,66])D.bit('bench',x,31,{road:1});for(const x of[31,35,52,56])D.bit('bench',x,47);
 for(const x of[29,52,60,68])D.bit('flowerbed',x,51);for(const[x,y]of[[13,38],[13,44],[77,38],[77,44],[14,50],[76,50],[79,23],[12,33]])D.big('tree',x,y,{k:'oak'});for(const[x,y]of[[18,14],[23,14],[41,48],[48,48]])D.bit('topiary',x,y,{road:1});D.bit('barrow1',52,29,{road:1});D.bit('bench',26,13);
 for(const[x,y]of[[29,49],[53,49],[41,33],[41,38]])D.big('bunting',x,y);
 for(const[n,x,y,w,h]of[['tulips',21,27.4,3,1],['tulips',50.5,24.4,2.5,1],['tulips',70,24.4,2,1],['tulips',20.5,43,9,1],['daisy',30,43,7,1],['tulips',51,43,3,1],['tulips',63,43,7,1],['mixfl',29,46.6,9,1],['mixfl',53,46.4,8,1],['daisy',16,24,2,4],['daisy',77,26,2,4],['pinks',19,10,8,2],['mixfl',62,13.6,9,1],['daisy',14,40,3,3],['daisy',76,40,3,3]])D.drift(n,x,y,w,h)},
amberdowns(D){
 D.big('strawking',28,21,{look:["The *Straw King*. He is put up every harvest and burned every winter, and every spring he is *back*.","His pockets are full of offerings. One for the road?"],got:'coin50'});
 D.big('bigoak',23,11,{c:'autumn'});D.big('applecart',7,31);D.big('applecart',61,28);D.big('wagon',44,21);
 D.bits([['hayrick',60,14],['hayrick',81,9],['hayrick',44,18],['scare',35,40],['scare',44,36],['hive',30,8],['hive',28,10],['wash',14,35],['hay',63,30],['hay',47,28]]);
 D.sow(['hay','hayrick','logs','hay'],10,[6,14,40,14],1,6);D.sow(['hay','hayrick','logs','barrow1'],12,[44,10,40,44],2,7);D.sow(['hay','logs','hayrick'],10,[8,40,40,16],3,6)},
mirefen(D){
 D.big('frogidol',8,27,{look:["*THE GRANDMOTHER OF ALL FROGS.* The candles are fresh. Nobody has ever been seen lighting them.","Something in her mouth is winking at you. You put your hand in. This is a *normal* thing to do."],got:'coin50'});
 D.big('leantower',69,16,{look:['A watchtower, on its way down. It has been on its way down since before the *Queen* was born.','The bottom step is loose.'],got:'coin20'});D.big('biglog',55,55);D.big('biglog',24,23);
 D.bits([['net',36,31],['lantree',62,12],['lantree',56,31],['lantree',26,31],['mush2',16,35],['mush',5,41]]);
 D.sow(['mush','mush2','lantree','mush'],11,[6,4,24,40],1,5);D.sow(['mush2','lantree','mush','mush'],13,[56,4,28,50],2,5);D.sow(['mush','lantree','mush2'],12,[20,28,38,28],3,5)},
larkhill(D){
 D.drop('lamp',38,13);D.big('house',48,16,{to:'int_home',w:5,need:'home',why:'It is locked. *FOR SALE*, says the sign. Ask Aunt Maud, next door.'});m0(D,'forsale',46,18);D.big('cherry',49,42,{look:['A swing, on a cherry tree. The rope is worn exactly where *your* hands go.','There is a coin in the grass that fell out of your pocket when you were *seven*.'],got:'coin20'});
 // one of everything a village needs, near whoever needs it
 D.bits([['signpost3',41,31],['wagon',25,20],['hayrick',26,14]]);D.bits([['scare',17,9],['hive',28,6],['hive',28,10]]);
 // the orchard, which is what the bees are for
 for(const[x,y]of[[31,7],[31,11],[69,7],[73,8],[77,7],[71,11],[75,12],[57,6],[61,5]])D.big('tree',x,y,{k:x<50?'oak':'blossom'});
 for(const[x,y]of[[41,13],[47,20],[41,26],[49,32],[41,42],[48,47]])D.bit('lampp',x,y,{road:1});
 // the green: a well, seats round it, and the flowers everybody pretends not to pick
 for(const[x,y]of[[51,20],[55,20],[36,24],[57,31],[68,31],[72,41]])D.bit('bench',x,y);for(const[x,y]of[[35,19],[49,26],[57,26],[57,45]])D.bit('flowerbed',x,y);
 // Tobit's corner, and Wilmot's
 D.bits([['hay',18,18],['logs',20,38],['barrow1',25,8]]);for(let x=10;x<24;x++)D.big('fence',x,5);
 for(const[n,x,y,w,h]of[['daisy',35,16.4,6,.6],['mixfl',49,21,9,2],['mixfl',49,25,3,2],['pinks',30,24.4,6,1],['daisy',55,44.4,14,1],['blueb',54,31.6,14,.8],['butter',28,15.5,3,3],['pinks',47,44,7,1.4],['mixfl',64,17.4,7,1],['daisy',17,32,4,3],['poppy',9,14.4,14,1],['daisy',36,48,4,3],['blueb',60,9,8,2],['butter',27,50,4,2]])D.drift(n,x,y,w,h)},
sunscar(D){
 D.big('colossus',12,14,{look:["An enormous face, up to its chin in sand. One eye is shut. He looks as though he is *listening*.","A small brass plate: *I TOLD YOU IT WOULD BE HOT.*"],got:'coin50'});
 D.big('tent',61,37,{to:'int_silk',c:'teal'});D.lay('sundial',68.5,44.5);D.bits([['col',63,42],['col',63,47],['colb',74,47],['camel',74,38],['rugs',66,35],['jars',69,38],['jars',61,44]]);
 D.sow(['col','colb','jars'],6,[4,6,40,16],1,9);D.sow(['col','colb','jars','rugs'],6,[32,24,30,24],2,8);D.sow(['col','jars','camel'],7,[52,10,34,40],3,8)},
barrow(D){
 D.big('chapel',4,43,{look:["*St. Crumb's.* The roof left in a storm. The congregation, being mostly buried here, did not mind.","Somebody still puts a coin in the plate."],got:'coin50'});D.big('house',44,37,{to:'int_mort',w:5});D.big('hearse',49,39);
 D.big('angel',41,25,{look:["*TO THE UNDELIVERED.* A stone angel, holding a letter to her chest. She looks very sorry about it."]});D.big('angel',20,14);
 D.bits([['lantree',30,28],['lantree',22,15],['lampp',22,12],['lampp',28,20]]);D.sow(['lantree','mush','col','colb'],12,[4,4,40,24],1,6);D.sow(['lantree','colb','mush'],12,[46,10,38,34],2,6);D.sow(['colb','lantree','mush'],9,[4,34,60,20],3,6)},
gullhaven(D){
 D.mv('leaves',20,2,24,4);D.big('tallship',18,45,{lx:34,ly:37,look:['The *Second Class*, flagship of the royal post. She has *never* been late. She has also never left.'],got:'coin50'});D.big('crane',45,37);D.big('whalearch',39,8);
 // the front: lamps along the road, seats that look at the sea, and the working end kept to itself
 for(const x of[22,38,50,63])D.bit('lampp',x,14);D.bit('lampp',38,28,{road:1});
 D.bits([['stallfish',50,24],['net',18,24],['net',26,24],['anch',22,25],['logs',30,26]]);
 for(const[x,y]of[[8,22],[33,21],[60,20],[72,21],[78,21]])D.bit('bench',x,y);for(const[x,y]of[[18,14],[53,14],[73,12],[11,12]])D.bit('flowerbed',x,y);
 for(const[n,x,y,w,h]of[['daisy',5,14,7,1.4],['mixfl',17,19,8,1.4],['pinks',33,18.6,6,1],['daisy',47,18.6,5,1],['mixfl',59,18.8,7,1],['pinks',72,14,6,1.6],['daisy',71,19,8,1.2],['blueb',72,6,6,2],['butter',8,8,6,2]])D.drift(n,x,y,w,h)},
gannet(D){
 D.big('wreck',33,38,{lx:32,ly:36,look:["The *Third Class*. She was late *once*.",'A few coins are still wedged between the boards.'],got:'coin50'});D.big('stonehand',73,9,{look:['A stone hand, waving at the sea. Or *stopping* it. A gull has moved in.']});
 D.bits([['net',22,33],['anch',57,34],['net',66,33],['lampp',52,16],['bench',58,20],['gossip0',30,21],['gossip1',27,20],['gossip2',33,23]]);
 D.sow(['anch','net','logs'],7,[12,30,60,8],1,7);D.sow(['bench','logs','col','colb'],10,[4,4,84,24],2,8)},
longacre(D){D.drop('lamp',368,61);
 const m=D.m,l=m.def.links.find(q=>q.to==='highmarket'),c=(l.a+l.b)>>1;D.fell(c-34,0,68,13);
 D.big('gatehouse',c-9,10);for(let i=0;i<6;i++){D.big(i%3===2?'ttower':'twall',c-14-i*4,10);D.big(i%3===2?'ttower':'twall',c+11+i*4,10)}D.lay('plaza',c+.5,16);
 for(const[x,y]of[[c-5,14],[c+7,14],[c-5,20],[c+7,20]])D.bit('lampp',x,y,{road:1});for(const[x,y]of[[c-9,15],[c+9,15],[c-9,19],[c+9,19]])D.bit('flowerbed',x,y,{road:1});for(const[x,y]of[[c-6,17],[c+8,17]])D.bit('topiary',x,y,{road:1});
 D.big('aqueduct',319,62);D.big('stonehand',394,72,{look:["A stone hand, palm up, as big as a barn. There are *eggs* in it.","You leave the eggs. You take the *rent*."],got:'coin50'});
 D.big('leantower',22,58,{look:['An old signal tower, still trying to point at something.'],got:'coin20'});D.big('strawking',411,100);D.big('guardian',30,84);D.big('biglog',140,70);D.big('hearse',56,72);
 const g=(q,x,y,t)=>{D.big('gossip'+q,x,y,{look:t})};g(0,158,66,["*\"Have you heard?\"* says the first stone. It says nothing else. It is a stone."]);g(1,161,68,["*\"No,\"* says the second stone."]);g(2,164,66,["*\"GO ON!\"* says the third stone.","You wait. That seems to be the whole conversation. It has been going on for nine thousand years."]);
 D.sow(['hay','hayrick','logs','bench','flowerbed','hive'],38,[214,8,96,100],1,9);D.sow(['rune','col','colb','lantree','gossip1','logs'],44,[8,8,118,100],2,9);D.sow(['hay','hayrick','logs','hive','bench','applecart','scare'],54,[300,8,130,100],3,10);D.sow(['wagon'],3,[300,20,120,80],8,30);D.sow(['bench','logs','hay','flowerbed','hive'],36,[130,8,84,100],4,9)}};
// nobody should be mugged for opening their post
function calmPost(m){const B=m.spawns.filter(s=>s.t==='postbox');if(B.length)m.spawns=m.spawns.filter(s=>!FOES.has(s.t)||s.grp||s.on||B.every(b=>hyp(b.tx-s.tx,(b.ty-s.ty)*1.15)>8.5))}
// nor just inside a region's gates: you should be able to look about before anything looks at you
function calmGate(m,id){if(id==='longacre')return;const G_=[],ok=(x,y)=>{const k=y*m.w+x;if(!m.sol[k]&&[TR.PATH,TR.COBBLE].includes(m.ter[k]))G_.push([x,y])};for(let x=0;x<m.w;x++){ok(x,0);ok(x,m.h-1)}for(let y=0;y<m.h;y++){ok(0,y);ok(m.w-1,y)}if(G_.length)m.spawns=m.spawns.filter(s=>!FOES.has(s.t)||s.grp||s.on||G_.every(([x,y])=>hyp(x-s.tx,y-s.ty)>(s.t==='bat'||s.t==='crow'?14:9.5)))}
// long grass grows in clumps, so take the square corners off it
function ragged(m){const off=[],is=(x,y)=>x>=0&&y>=0&&x<m.w&&y<m.h&&m.obj[y*m.w+x]===OB.TALL;for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(is(x,y)){const l=is(x-1,y),r=is(x+1,y),u=is(x,y-1),d=is(x,y+1),n=l+r+u+d;if(n===2&&l!==r&&u!==d&&hash2(x,y,61)<.8||n===3&&hash2(x,y,62)<.2)off.push(y*m.w+x)}for(const k of off)m.obj[k]=0}
function dressUp(m,id){m.decals=[];if(m.theme){dressDeep(m,id);binDecals(m);return}ragged(m);const D=new Dresser(m,id);if(DRESS[id])DRESS[id](D);calmPost(m);calmGate(m,id);litter(m,D);groundShade(m);binDecals(m)}
// ---------- everything that stands up throws a shadow, down and to the right, and it is painted into the ground ----------
const SHC='#141c48';
DEC.shade=()=>pix(1,1,p=>p.set(0,0,SHC));
const shDec=(k,w,h)=>{const n='sh'+k+w+'x'+h;if(!DEC[n])DEC[n]=k==='e'?()=>pix(w,h,p=>p.ell(w/2,h/2,w/2,h/2,SHC)):k==='b'?()=>pix(w,h,p=>{const wd=w-9;p.poly([[0,h-5],[wd,h-5],[wd,0],[wd+3,4],[wd+8,12],[wd+8,h-4],[wd+4,h],[4,h],[0,h-3]],SHC)}):()=>pix(w,h,p=>{p.rect(0,0,w,h,SHC);if(w>4&&h>4){p.set(w-1,h-1,0)}});return n};
function groundShade(m){if(m.def.sky)return;const L=[],put=(n,x,y)=>L.push([n,Math.round(x),Math.round(y),0,3]);const isHouse=p=>/house|museum|crypt|tower|mill|castle|tent|guild|chapel/.test(p.n||'')||(p.fw||1)>=4&&!p.tree&&!/cherry|wagon|cart|straw|oak|tree|idol|statue|coloss|hand|log|hearse|angel|fountain/.test(p.n||'');
 for(const p of m.props){if(p.air||p.far||!p.s||p.if||p.when)continue;const w=p.s.width,h=p.s.height;if(p.tree)put(shDec('e',Math.min(46,fl(w*.7)),12),p.x+6,p.y-3);else if(/bunting|plaza|bridge|arch|gate|puddle|fall|ship|wreck|boat|bones|flowerline/.test(p.n||''))continue;else if(isHouse(p)){const W_=fl(w*.84),H_=fl(Math.min(h*.5,64));put(shDec('b',W_+9,H_),p.x+5,p.y+3-H_/2)}else if(w>90)put(shDec('e',fl(w*.42),18),p.x+8,p.y-4);else put(shDec('e',Math.max(10,fl(w*.92)),Math.max(5,Math.min(11,fl(w*.3)))),p.x+3,p.y-2)}
 for(const s of m.spawns)if(['postbox','way','sign'].includes(s.t))put(shDec('e',22,7),s.x+3,s.y-1);
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const k=y*m.w+x;if(m.obj[k]===OB.HEDGE){const r=x<m.w-1&&m.obj[k+1]===OB.HEDGE,b=y<m.h-1&&m.obj[k+m.w]===OB.HEDGE;if(!r)put(shDec('r',6,16),x*T+19,y*T+10);if(!b)put(shDec('r',r?16:20,5),x*T+(r?10:12),y*T+18)}}
 m.decals.push(...L)}
