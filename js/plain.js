'use strict';
// ---------- the Long Acre: one great open plain, laid out once from a fixed seed ----------
// Rules it follows: a clear road with lamps for the quest; big landmarks that catch the eye from the road;
// something worth a detour every few seconds of riding; the best finds well off the road and never marked on the map.
const ACRE={W:220,H:60};
const acreRoad=x=>30+Math.round(5*Math.sin(x/21)+2.4*Math.sin(x/8+1));
let tentN=0;
function buildAcre(){tentN=0;
 const{W:AW,H:AH}=ACRE,R0=RNG(90210),g=Array.from({length:AH},()=>Array(AW).fill('.')),L={},ents=[],props=[],lock=Array.from({length:AH},()=>new Uint8Array(AW));
 const inb=(x,y)=>x>=0&&y>=0&&x<AW&&y<AH,set=(x,y,c)=>{if(inb(x,y))g[y][x]=c},n2=(x,y,s,k)=>vnoise(x/s,y/(s*.8),k);
 const gates=[{to:'whisperwood',s:'n',x:22},{to:'highmarket',s:'n',x:108,w:4},{to:'amberdowns',s:'n',x:186},{to:'mirefen',s:'s',x:34},{to:'larkhill',s:'s',x:108,w:4},{to:'sunscar',s:'s',x:190}];
 const zone=x=>x+n2(x,3,14,9)*8<66?0:x+n2(x,5,14,8)*8>156?2:1;
 // 1. broad shapes: woods, hills, meadows
 for(let y=0;y<AH;y++)for(let x=0;x<AW;x++){const z=zone(x),a=n2(x,y,8.5,41)+n2(x,y,3,42)*.22,h=n2(x+60,y,9.5,43)+n2(x,y,3.5,44)*.15,t=n2(x,y+80,6,45);
  let c='.';if(t>.7)c=',';else if(t<.2)c='f';if(a>(z===0?.86:z===2?.9:.83))c='T';if(h>.92)c='^';if(z===2&&n2(x,y,5,47)>.86)c='r';g[y][x]=c}
 // 2. water: one river with bends, two lakes with islands
 const river=y=>142+Math.round(7*Math.sin(y/8)+3*Math.sin(y/3.4));
 for(let y=0;y<AH;y++){const c=river(y);for(let i=-1;i<=2;i++)set(c+i,y,'~')}
 const lake=(cx,cy,rx,ry,isle)=>{for(let y=cy-ry-1;y<=cy+ry+1;y++)for(let x=cx-rx-1;x<=cx+rx+1;x++){const d=hyp((x-cx)/rx,(y-cy)/ry)+(n2(x,y,3,50)-.5)*.3;if(d<1)set(x,y,d<isle?'.':d>.86?'-':'~')}};
 lake(62,46,11,6,.3);lake(166,13,9,5,.34);lake(92,12,6,4,0);
 // 3. the rim
 for(let y=0;y<AH;y++)for(let x=0;x<AW;x++){const d=Math.min(x,y,AW-1-x,AH-1-y),k=1.6+n2(x,y,6,51)*2.6;if(d<k)g[y][x]=zone(x)===1?'T':n2(x,y,9,52)>.5?'#':'T'}
 // 4. roads: the spine, then a branch to every gate. Lamps know which gates they lead to
 const road=(x,y)=>{for(let j=-1;j<=2;j++)for(let i=-1;i<=2;i++)if(inb(x+i,y+j)&&!(g[y+j][x+i]===':')){const c=g[y+j][x+i];if('T^#r'.includes(c))g[y+j][x+i]='.';lock[y+j][x+i]=1}for(let j=0;j<2;j++){const c=inb(x,y+j)&&g[y+j][x];if(c)g[y+j][x]=c==='~'||c==='-'||c==='B'?'B':':'}};
 const lamp=(x,y,to)=>props.push(['lamp',x*2,y*2+1,{to}]);
 for(let x=20;x<200;x++){road(x,acreRoad(x));if(x%9===4){const t=[];for(const q of gates){const gx=q.x;if((x<108&&gx<x)||(x>112&&gx>x))t.push(q.to)}t.push(x<109?'>':'<');lamp(x,acreRoad(x)-1,t)}}
 const vroad=(q)=>{const w=q.w||2,y0=acreRoad(q.x),y1=q.s==='n'?0:AH-1,st=q.s==='n'?-1:1;for(let y=y0;y!==y1+st;y+=st){const wob=Math.abs(y-y1)<4||w>2?0:Math.round(2.2*Math.sin(y/4+q.x)*Math.min(1,(Math.abs(y-y1)-3)/4)*Math.min(1,Math.abs(y-y0)/4));const X=q.x+wob+(w>2?1:0);for(let i=-1;i<=2;i++)if(inb(X+i,y)){if('T^#r~-'.includes(g[y][X+i]))g[y][X+i]='~-'.includes(g[y][X+i])&&(i===0||i===1)?'H':'.';lock[y][X+i]=1}for(let i=0;i<2;i++)g[y][X+i]=g[y][X+i]==='H'?'H':':';if(Math.abs(y-y1)%8===5)lamp(X-1,y,[q.to])}
  for(let i=-1;i<=w;i++)for(const y of q.s==='n'?[0,1,2]:[AH-1,AH-2,AH-3])if(inb(q.x+i,y)&&g[y][q.x+i]!==':')g[y][q.x+i]='.'};
 gates.forEach(vroad);
 // 5. hills get a stair on the south side, and no lonely crumbs of cliff
 {const seen=new Set();for(let y=1;y<AH-1;y++)for(let x=1;x<AW-1;x++){if(g[y][x]!=='^'||seen.has(y*AW+x))continue;const q=[[x,y]],c=[];seen.add(y*AW+x);while(q.length){const[a,b]=q.pop();c.push([a,b]);for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(b+j)*AW+a+i;if(inb(a+i,b+j)&&g[b+j][a+i]==='^'&&!seen.has(k)){seen.add(k);q.push([a+i,b+j])}}}
   if(c.length<14){for(const[a,b]of c)g[b][a]='.';continue}const bot=c.filter(([a,b])=>inb(a,b+2)&&'.,:f'.includes(g[b+1][a])&&'.,:f'.includes(g[b+2][a])&&g[b-1]&&g[b-1][a]==='^').sort((a,b)=>b[1]-a[1]);if(bot.length){const[a,b]=bot[fl(bot.length*.3)];g[b][a]='/';g[b+1][a]=':'}
   const top=c.filter(([a,b])=>g[b][a]==='^'&&g[b-1][a]==='^'&&g[b+1]&&g[b+1][a]==='^');for(let i=0;i<top.length/9;i++){const[a,b]=top[fl(R0()*top.length)];g[b][a]=pick2(R0,['*','"','"','%'])}(buildAcre.hills=buildAcre.hills||[]).push(top)}}
 // 6. finds. Rewards come from one shuffled bag, so every trip off the road pays differently
 const bag=[];const put=(n,v)=>{for(let i=0;i<n;i++)bag.push(v)};put(3,'pie');put(2,'crumb');for(const c of['pommel','bell'])bag.push('charm:'+c);for(let i=25;i<36;i++)bag.push('stamp:'+i);put(4,'coin100');put(8,'coin50');put(4,'red');put(2,'blue');for(let i=bag.length-1;i>0;i--){const j=fl(R0()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
 const prize=()=>bag.length?bag.pop():pick2(R0,['coin20','coin50']);const chest=(o={})=>{const it=prize();return Object.assign({t:'chest',it},o)};const small=()=>({t:'leaves',v:pick2(R0,[10,20,20,50])});
 const E=(x,y,o)=>ents.push([Math.round(x),Math.round(y),o]),Pr=(n,x,y,a={})=>props.push([n,Math.round(x),Math.round(y),a]);
 const clear=(x,y,w,h)=>{for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++)if(inb(x+i,y+j)&&!lock[y+j][x+i]&&g[y+j][x+i]!==':')g[y+j][x+i]='.'};
 const stamp_=(x,y,rows)=>rows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!==' ')set(x+i,y+j,c)}));
 const lv=x=>Math.abs(x-110)/70; // tougher towards the ends
 const gang=(x,y,n,ks,o)=>{for(let i=0;i<n;i++)E(x+rr(-3,3),y+rr(-2,2),Object.assign({t:pick2(R0,ks)},o||{},o&&o.at0!==undefined?{at0:undefined,ht:i?Math.min(1,o.at0+.04+(i-1)*.15+hash2(x+i,y,31)*.6):o.at0}:null))},rr=(a,b)=>a+R0()*(b-a);
 const early=['gloop','gloop','bat','thistle'],KIT=[
  {w:7,h:5,f(x,y){Pr('tent',x*2+1,y*2+4,{c:pick2(R0,['red','purple','orange']),to:tentRoom(tentN++)});Pr('tent',x*2+9,y*2+4,{c:pick2(R0,['red','blue','teal']),to:tentRoom(tentN++)});E(x*2+7,y*2+7,{t:'campfire'});for(let i=0;i<2+(lv(x)>.6);i++)E(x*2+4+i*4,y*2+8,{t:'raider',if:'crownfall',grp:'c'+x});E(x*2+7,y*2+3,chest({on2:'c'+x}))}},
  {w:6,h:6,f(x,y){for(let i=0;i<8;i++){const a=i*PI/4;Pr('pillar',x*2+5+Math.round(Math.cos(a)*5),y*2+6+Math.round(Math.sin(a)*4.4))}const k=pick2(R0,['wheel','torch','coil']);E(x*2+5,y*2+7,{t:k});E(x*2+5,y*2+4,chest({onE:k}))}},
  {w:4,h:4,f(x,y){stamp_(x,y,['bbbb','b..b','b..b','bbbb']);E(x*2+3,y*2+4,R0()<.5?chest():small())}},
  {w:7,h:6,f(x,y){for(let i=0;i<5;i++){Pr('crate',x*2+1+i*2,y*2+2);if(i!==2)Pr('barrel',x*2+1+i*2,y*2+10)}for(let i=1;i<4;i++){Pr('crate',x*2+1,y*2+2+i*2);Pr('crate',x*2+9,y*2+2+i*2)}E(x*2+4,y*2+6,{t:'rattler',if:'crownfall'});E(x*2+7,y*2+7,{t:'rattler',if:'crownfall'});E(x*2+5,y*2+4,chest())}},
  {w:7,h:5,f(x,y){stamp_(x,y,[' ~~~~~ ','~~~~~~~','~~~.~~~','~~~~~~~',' ~~~~~ ']);E(x*2+6,y*2+5,chest())}},
  {w:6,h:4,f(x,y){Pr('cart',x*2+2,y*2+4);gang(x*2+8,y*2+5,2,['raider'],{if:'crownfall',grp:'w'+x});E(x*2+6,y*2+6,{t:'npc',id:'carter',gone:'w'+x});E(x*2+9,y*2+3,small())}},
  {w:4,h:3,f(x,y){E(x*2+3,y*2+4,{t:'spring'})}},
  {w:6,h:5,f(x,y){stamp_(x,y,[' mmmm ','mmmmmm','mmmmmm','mmmmmm',' mmmm ']);for(let i=0;i<3;i++)E(x*2+2+i*3,y*2+3+i*2,{t:'burrow',if:'crownfall'});E(x*2+6,y*2+5,chest())}},
  {w:7,h:4,f(x,y){for(let i=0;i<3;i++)Pr('fence',x*2+2+i*5,y*2+2,{n:3,v:1});for(let i=0;i<5;i++)E(x*2+1+i*3,y*2+3,{t:'coinpick',v:i===4?20:5});E(x*2,y*2+5,{t:'leap',dir:'right'})}},
  {w:6,h:5,f(x,y){const hx=x*2+9,hy=y*2+3;for(let i=0;i<6;i++)E(x*2+i*1.6,y*2+9-i*1.1,{t:'coinpick',v:1});g[y+1][x+4]='.';hole(hx,hy,{cov:2})}},
  {w:6,h:5,f(x,y){for(const[a,b]of[[0,0],[2,0],[4,0],[0,2],[2,2],[4,2]])set(x+a,y+b,'t');E(x*2+3,y*2+9,{t:'way',txt:'*Shaken, not picked.* Run at a tree and roll into it. The orchard keeper asks only that you do not tell the owner.'})}},
  {w:4,h:4,f(x,y){stamp_(x,y,['.oo.','oooo','.oo.']);hole(x*2+3,y*2+3)}},
  {w:6,h:4,f(x,y){for(let i=0;i<7;i++){const a=i*TAU/7;E(x*2+5+Math.cos(a)*4,y*2+5+Math.sin(a)*3,{t:'shroom'})}E(x*2+5,y*2+5,chest())}},
  {w:5,h:4,f(x,y){gang(x*2+5,y*2+4,2,['boar'],{if:'crownfall'});stamp_(x,y,['r...r','.....','r...r']);E(x*2+5,y*2+4,small())}},
  {w:4,h:3,f(x,y){E(x*2+3,y*2+3,{t:'way',txt:WISE[wi++%WISE.length]});E(x*2+6,y*2+5,small())}},
  {w:5,h:4,f(x,y){E(x*2+4,y*2+5,{t:'sheep'});E(x*2+7,y*2+4,{t:'sheep'});stamp_(x,y+3,['f.f.f'])}},
  {w:5,h:5,f(x,y){for(const[a,b]of[[0,1],[8,1],[0,8],[8,8]])E(x*2+a+1,y*2+b+1,{t:'torch'});E(x*2+5,y*2+5,chest({onE:'torch'}))}},
  {w:5,h:4,f(x,y){for(let i=0;i<5;i++){E(x*2+1+i*2,y*2+1,{t:'stake'});E(x*2+1+i*2,y*2+7,{t:'stake'})}for(let i=1;i<3;i++){E(x*2+1,y*2+1+i*2,{t:'stake'});E(x*2+9,y*2+1+i*2,{t:'stake'})}for(let i=0;i<4;i++){Pr('barrel',x*2+2+i*2,y*2+1);Pr('barrel',x*2+2+i*2,y*2+7)}for(let i=0;i<3;i++){Pr('barrel',x*2+1,y*2+2+i*2);Pr('barrel',x*2+9,y*2+2+i*2)}E(x*2+5,y*2+4,chest())}},
  {w:7,h:6,f(x,y){stamp_(x,y,[' QQQQQ ','QQQQQQQ','QQQ..QQ','QQQQQQQ','QQQQQQQ',' QQQQQ ']);E(x*2+7,y*2+5,{t:'post'});E(x*2+9,y*2+4,chest())}},
  {w:6,h:4,f(x,y){Pr('statue',x*2+5,y*2+3);gang(x*2+5,y*2+6,3,['guard0','raider'].slice(1),{if:'shard1',grp:'s'+x});E(x*2+5,y*2+6,chest({on2:'s'+x,alt:'shard1'}))}}];
 const HOLES=['gr_jump','gr_duel','gr_bell','gr_moss','gr_rush','gr_mirror','gr_slide','gr_dark','gr_hay','gr_vent'];let wi=0,hi=0;const hole=(x,y,o={})=>{const h=HOLES[hi++];E(x,y,h?Object.assign({t:'hole',to:h},o):{t:'leaves',v:50})};
 const WISE=['Two riders are arguing here about the shortest road. *They have been arguing for eighty years.*','A shield covers the *front*. Most problems have a back.','The lamps on this road light for whoever carries the post. *They always know where it is going.*','Milestone. *Highmarket: some way. Lunch: further.*','If you can see a hill, someone once thought it was worth hiding something on top of it.','Never race a goose for money.','*Lost horse. Answers to Biscuit.* The rest of the notice has been eaten.','Rain follows the river, the river follows the road, and the road follows whoever got here first.','The weathercock points where you *ought* to go. Nobody has ever made him point where you *want* to.','Wide water, *full gallop*. Narrow water, wet boots.'];
 // landmarks first: big, singular, visible from the road
 const LM=[];const mark=(n,x,y,w,h,f)=>{clear(x,y,w,h);for(let j=-2;j<=h+1;j++)for(let i=-2;i<=w+1;i++)if(inb(x+i,y+j))lock[y+j][x+i]=2;LM.push({n,x:x*2+w,y:y*2+h});f(x,y)};
 const yR=x=>acreRoad(x);
 mark('Crossways',98,yR(100)+3,9,8,(x,y)=>{Pr('house',x*2,y*2+7,{w:7,roof:'blue',sign:'inn',to:'int_cross'});Pr('house',x*2+11,y*2+7,{w:5,roof:'orange',to:'int_farrier'});Pr('well',x*2+8,y*2+10);E(x*2+9,y*2+13,{t:'postbox',id:'longacre'});E(x*2+4,y*2+10,{t:'npc',id:'kit',wander:2});E(x*2+14,y*2+11,{t:'npc',id:'shep',wander:1});E(x*2+18,y*2+13,{t:'npc',id:'ladyt'});E(x*2+1,y*2+12,{t:'sign',txt:'*Crossways.* North: Highmarket. South: Larkhill. West: Whisperwood and the fen. East: Amber Downs and the desert. *Lamps lit for the post.*'})});
 mark('The Bone King',40,yR(44)-13,8,5,(x,y)=>{Pr('ribs',x*2+2,y*2+7);E(x*2+15,y*2+8,chest());gang(x*2+8,y*2+9,2,['rattler'],{if:'shard0'})});
 mark('The Great Oak',82,yR(84)-12,7,6,(x,y)=>{Pr('bigoak',x*2+3,y*2+9);E(x*2+4,y*2+11,{t:'npc',id:'oaken'});E(x*2+12,y*2+10,chest())});
 mark('The Watchtower',126,yR(127)-14,6,6,(x,y)=>{Pr('tower',x*2+3,y*2+8,{to:'int_tower'});E(x*2+10,y*2+9,{t:'scope',i:0});gang(x*2+6,y*2+11,2,['raider'],{if:'crownfall'})});
 mark('The Fallen Balloon',172,yR(174)+6,8,6,(x,y)=>{Pr('balloon',x*2+3,y*2+10);E(x*2+11,y*2+10,{t:'npc',id:'aero'});for(let i=0;i<5;i++)E(x*2+rr(0,15),y*2+rr(2,12),{t:'coinpick',v:5})});
 mark('The Needle',24,yR(26)+8,7,7,(x,y)=>{Pr('obelisk',x*2+6,y*2+7);for(let i=0;i<6;i++){const a=i*PI/3+.3;Pr('pillar',x*2+7+Math.round(Math.cos(a)*6),y*2+7+Math.round(Math.sin(a)*5))}E(x*2+7,y*2+10,{t:'scope',i:1})});
 mark('Old Arch',202,yR(199)-3,5,5,(x,y)=>{Pr('arch',x*2,y*2+7,{k:'sand'});E(x*2+3,y*2+9,chest())});
 mark('Heron Isle',62,45,1,1,(x,y)=>{E(x*2,y*2+1,{t:'chest',it:'charm:heron',big:1})});mark('Mere Isle',166,12,1,1,(x,y)=>{E(x*2,y*2+1,{t:'chest',it:'pie'});E(x*2+2,y*2+2,{t:'scope',i:2})});
 E(92*2+7,17*2+2,{t:'fish'});E(62*2,53*2,{t:'fish'});E(166*2-22,14*2,{t:'fish'});
 E(38*2,yR(38)*2-1,{t:'postbox',id:'moorend'});E(182*2,yR(182)*2-1,{t:'postbox',id:'goldend'});
 {const y=yR(150);E(150*2,y*2-8,{t:'bounty',id:'toll'});E(114*2,26,{t:'bounty',id:'squint'})}
 // scattered finds, spaced so the next one is always just coming into view
 const spots=[];let tries=0;while(spots.length<96&&tries++<9000){const k=KIT[(spots.length*7+fl(R0()*3))%KIT.length],x=fl(rr(5,AW-14)),y=fl(rr(4,AH-11));let ok=true;for(const s of spots)if(hyp(s.x-x,(s.y-y)*1.15)<8.6||(s.k===k&&hyp(s.x-x,s.y-y)<24)){ok=false;break}if(!ok)continue;for(let j=-1;j<=k.h&&ok;j++)for(let i=-1;i<=k.w;i++){if(!inb(x+i,y+j)||lock[y+j][x+i]||'~-B:H#^/*"%Q'.includes(g[y+j][x+i])){ok=false;break}}if(!ok)continue;clear(x,y,k.w,k.h);for(let j=0;j<k.h;j++)for(let i=0;i<k.w;i++)lock[y+j][x+i]=2;spots.push({x,y,k});k.f(x,y)}
 // footpaths: a trodden line from the road to things just out of sight, so curiosity has something to follow
 {const near_=spots.map(s=>({s,d:s.y+s.k.h/2-acreRoad(clamp(s.x,20,199))})).filter(q=>s_ok(q.s.x)&&Math.abs(q.d)>5&&Math.abs(q.d)<19).sort((a,b)=>a.s.x-b.s.x);function s_ok(x){return x>22&&x<196}let last=[-99,-99];
  for(const q of near_){const s=q.s,up=q.d<0?0:1;if(s.x-last[up]<8)continue;const x0=s.x+fl(s.k.w/2),y1=up?s.y-1:s.y+s.k.h;let x=x0,pts=[],ok=true;const ry=acreRoad(clamp(x0,20,199))+(up?2:-1);for(let y=y1;up?y>=ry:y<=ry;y+=up?-1:1){if((y-y1)%3===2){const dx=pick2(R0,[-1,0,0,1]);if(inb(x+dx,y)&&free2(x+dx,y)&&free2(x,y)){pts.push([x,y]);x+=dx}}if(g[y]&&g[y][x]===':')break;if(!free2(x,y)){ok=false;break}pts.push([x,y])}if(!ok||pts.length<3)continue;last[up]=s.x;for(const[a,b]of pts){set(a,b,':');lock[b][a]=2}}
  function free2(x,y){return inb(x,y)&&lock[y][x]<2&&'.,fbtr'.includes(g[y][x])||inb(x,y)&&g[y][x]===':'}}
 // life along the road itself
 for(let x=26;x<196;x+=5+fl(R0()*4)){const s=R0()<.5?-3:3,y=yR(x)+s,Y=y*2+(s<0?1:0);if(!inb(x,y)||lock[y][x]||'~-HB:'.includes(g[y][x])||!'.,f'.includes(g[y][x]))continue;const r=R0();lock[y][x]=2;if(r<.24){set(x,y,'f');set(x+1,y,'f')}else if(r<.42)Pr('fence',x*2,Y,{n:3});else if(r<.54)Pr('barrel',x*2,Y);else if(r<.64)Pr('crate',x*2,Y);else if(r<.74)E(x*2+1,Y,{t:'coinpick',v:5});else if(r<.84)Pr('stump',x*2,Y);else set(x,y,'b')}
 [['wander1',22,100,1],['wander2',60,140,-1],['wander3',90,190,1],['wander4',120,198,-1]].forEach(([k,a,b,v],i)=>{const x=fl((a+b)/2);E(x*2,yR(x)*2+1,{t:'walker',id:'f_'+k,a,b,v,off:i%2?9:-5,if:'crownfall'})});
 // hedgerows, ploughed fields and lone trees: things to ride round, or jump
 const free=(x,y)=>inb(x,y)&&!lock[y][x]&&'.,f'.includes(g[y][x]);
 for(let i=0,n=0;n<8&&i<9000;i++){const x=fl(rr(74,AW-14)),y=fl(rr(5,AH-10));let ok=true;for(let b=-1;b<=4&&ok;b++)for(let a=-1;a<=6;a++)if(!free(x+a,y+b))ok=false;if(!ok)continue;n++;for(let b=0;b<4;b++)for(let a=0;a<6;a++){set(x+a,y+b,'F');lock[y+b][x+a]=2}E(x*2+6,y*2+4,{t:'prop',spr:scareSpr,sw:5,sh:6,txt:pick2(R0,['A scarecrow. It is wearing a better coat than you.','A scarecrow. A crow is asleep on it.','A scarecrow. Someone has given it a name badge: *Gerald*.'])});if(R0()<.6)E(x*2+2,y*2+6,{t:'crow'})}
 for(let i=0,n=0;n<46&&i<900;i++){const x=fl(rr(6,AW-14)),y=fl(rr(5,AH-8)),v=R0()<.42,len=4+fl(R0()*6);if(zone(x)===0&&R0()<.6)continue;let ok=true;for(let k=-1;k<=len&&ok;k++)for(let q=-1;q<=1;q++)if(!free(x+(v?q:k),y+(v?k:q)))ok=false;if(!ok)continue;n++;const gap=1+fl(R0()*(len-2));for(let k=0;k<len;k++)if(k!==gap){set(x+(v?0:k),y+(v?k:0),'u');lock[y+(v?k:0)][x+(v?0:k)]=2}}
 for(let i=0,n=0;n<190&&i<2400;i++){const x=fl(rr(4,AW-5)),y=fl(rr(4,AH-5));if(!free(x,y)||!free(x,y-1)||!free(x+1,y)||!free(x-1,y))continue;n++;set(x,y,'t');lock[y][x]=2}
 for(let i=0;hi<HOLES.length&&i<3000;i++){const x=fl(rr(6,AW-8)),y=fl(rr(5,AH-7));if(free(x,y)&&free(x+1,y)&&free(x,y+1)&&Math.abs(y-acreRoad(x))>5){hole(x*2,y*2,{cov:3});lock[y][x]=2}}
 for(let i=0,n=ents.filter(e=>e[2].t==='sheep').length;n<12&&i<3000;i++){const x=fl(rr(8,AW-10)),y=fl(rr(6,AH-8));if(free(x,y)&&free(x+1,y)&&free(x-1,y)&&free(x,y+1)&&Math.abs(y-acreRoad(x))>3){E(x*2+1,y*2+1,{t:'sheep'});g[y][x]='f';lock[y][x]=2;n++}}
 // hilltops always hold something
 for(const top of buildAcre.hills||[]){const f=top.filter(([a,b])=>g[b][a]==='^');if(f.length){const[a,b]=f[fl(f.length/2)];E(a*2,b*2+1,R0()<.7?chest():small())}}
 // wildlife between the finds, thin near the road, thicker and nastier towards the ends
 for(let i=0,n=0;n<64&&i<2600;i++){const x=fl(rr(5,AW-6)),y=fl(rr(4,AH-5));if(lock[y][x]||'~-B:H#T^'.includes(g[y][x])||Math.abs(y-acreRoad(x))<3)continue;if(hyp(x-108,(y-52)*1.5)<12)continue;n++;const far=lv(x),z=zone(x);const a=z===0?['gloop','crow','thistle','bat']:z===2?['thistle','crow','beetle','gloop']:early;const q0=hash2(x,y,30),at0=q0<.7?0:.04+(q0-.7)*2.6;gang(x*2,y*2,1+fl(R0()*2.4),a,{at0});if(R0()<.35+far*.3)gang(x*2+3,y*2+2,1+fl(R0()*(1+far*1.6)),z===0?['wolf','raider']:z===2?['raider','boar']:['raider','boar'],{if:R0()<.5?'shard0':'shard1',grp:0,at0:q0*.7});if(R0()<.3*far)gang(x*2,y*2+3,1,['guard','archer','lancer'],{if:'shard2'})}
 for(let i=0;i<70;i++){const x=fl(rr(4,AW-5)),y=fl(rr(4,AH-5));if('.f,'.includes(g[y][x])&&!lock[y][x])g[y][x]=pick2(R0,['b','r','t','t','f'])}
 return{rows:g.map(r=>r.join('')),ents,props,LM}}
let _sc=null;const scareSpr=()=>_sc||(_sc=pix(30,38,p=>{p.rect(14,14,3,23,PAL.brown[1]);p.rect(2,17,26,3,PAL.brown[2]);p.poly([[7,15],[23,15],[21,30],[9,30]],PAL.red);p.rect(3,15,5,6,PAL.red[1]);p.rect(23,15,5,6,PAL.red[2]);p.ell(15,9,5.6,5.6,PAL.tan);p.rect(12,8,2,2,INK);p.rect(17,8,2,2,INK);p.rect(12,12,6,1,INK);p.ell(15,4.6,8.5,2,PAL.mustard);p.rect(11,0,9,5,PAL.mustard[2]);p.outline(INK)}).cv());
const pick2=(R,a)=>a[fl(R()*a.length)];
MAPS.longacre={ride:1,name:'The Long Acre',sub:'Good riding country',pal:'meadow',tree:['oak','oak','forest'],music:()=>F('crownfall')?'field':'field',weather:()=>healed(0)?'leaves':'',size:{w:440,h:120},
 links:[{s:'n',a:42,b:47,to:'whisperwood'},{s:'n',a:214,b:225,to:'highmarket'},{s:'n',a:370,b:375,to:'amberdowns'},{s:'s',a:66,b:71,to:'mirefen'},{s:'s',a:214,b:225,to:'larkhill'},{s:'s',a:378,b:383,to:'sunscar'}],lazy:buildAcre};
