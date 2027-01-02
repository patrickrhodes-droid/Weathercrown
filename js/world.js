'use strict';
// ---------- global game state ----------
const G={scene:'title',map:null,ents:[],parts:[],cam:{x:0,y:0},t:0,shake:0,stop:0,fade:0,fadeTo:0,fadeCol:'#120a1c',script:null,lock:0,sig:{},frozen:new Map(),fires:new Map(),area:null,areaT:0,slot:0,room:null,scroll:null,toast:null,boss:null,flash:0,mapCache:new Map(),race:null};
let S=null; // the save being played
const newSave=n=>({v:1,name:n||'Robin',t:0,play:0,map:'larkhill',x:0,y:0,hp:6,maxhp:6,mp:20,maxmp:20,xp:0,lv:1,vigour:0,mind:0,tech:{},coins:0,sword:-1,swords:[],items:{},bombs:0,maxbombs:10,red:0,blue:0,i1:null,i2:null,keys:{},bkeys:{},f:{},stamps:{},shards:0,visited:{},posts:{},horse:null,deaths:0,charms:{},worn:[],pins:{},sheep:0});
const F=k=>!!(S&&S.f[k]),setF=(k,v=1)=>{S.f[k]=v};
const MAPS={};
// ---------- legends ----------
const OB={NONE:0,TALL:1,BUSH:2,ROCK:3,POT:4,WEB:5,ICEW:6,CRACK:7,BOULD:8,SOLID:9,HEDGE:10,FALL:11,SPOUT:12};
const OL={'.':[1],'f':[1,0,'flower'],',':[1,0,'tall'],'b':[1,0,'bush'],':':[2],'=':[11],'s':[3],'~':[4],'-':[5],'S':[6],'i':[7],'m':[8],'a':[9],'L':[10],'F':[16],'B':[18],'H':[19],'^':[1,1],'#':[1,2,'solid'],'M':[1,3,'solid'],'/':[20,0],'T':[1,0,'tree'],'t':[1,0,'tree1'],'o':[1,0,'boulder'],'r':[1,0,'rocks'],'"':[1,1,'tall'],'*':[1,1,'tree1'],'%':[1,1,'bush'],'w':[1,0,'web'],'k':[1,0,'icew'],'u':[1,0,'hedge'],'Q':[14],'S':[6]};
const DL={'#':[15],'.':[13],' ':[0],'_':[14],'~':[4],'-':[5],'L':[10],'i':[7],',':[17],'S':[20],'B':[18],'V':[19],'o':[13,'pot'],'r':[13,'rock'],'w':[13,'web'],'k':[13,'icew'],'X':[15,'crack'],'x':[13,{t:'block'}],'I':[13,{t:'iceb'}],'t':[13,{t:'torch'}],'T':[13,{t:'torch',lit:1}],'p':[13,{t:'plate'}],'^':[13,{t:'spikes'}],'P':[13,{t:'post'}],'g':[13,'tall'],'M':[13,{t:'stake'}],'h':[13,{t:'peg',red:1}],'H':[13,{t:'peg',red:0}],'b':[13,{t:'bell'}],'v':[13,{t:'vent'}],'y':[13,{t:'pillar'}],'l':[13,{t:'barrelx'}],'e':[13],'$':[13,'fake']};
// ---------- compile a definition into tiles ----------
function compileMap(id){
 const d=lazyDef(id),late=[],m={id,name:d.name,pal:d.pal,theme:d.theme,def:d,flowers:[],props:[],spawns:[],rooms:[],swamp:d.pal==='swamp',seed:id.length*7+id.charCodeAt(1)};
 const addEnt=(x,y,o)=>m.spawns.push(Object.assign({x:x*T+8,y:y*T+15,tx:x,ty:y},o));
 const alloc=(w,h)=>{m.w=w;m.h=h;m.ter=new Uint8Array(w*h);m.hgt=new Uint8Array(w*h);m.obj=new Uint8Array(w*h);m.sol=new Uint8Array(w*h)};
 if(!d.theme){ // outdoors: one letter is a 2x2 block of tiles
  const R0=d.rows,cw=R0[0].length,ch=R0.length;alloc(cw*2,ch*2);const tk=d.tree||'oak',tr=(X,Y)=>{const s=fl(hash2(X,Y,3)*4);const kind=Array.isArray(tk)?tk[clamp(fl((vnoise(X/9,Y/7,m.seed||8)*1.5-.25)*tk.length),0,tk.length-1)]:tk;const spr=kind==='pine'?prop('pine','pine',s):kind==='snow'?prop('pine','snow',s):kind==='dead'?prop('dead','d',0):kind==='ash'?prop('dead','ash',0):kind==='palm'?prop('palm'):kind==='cactus'?prop('cactus'):prop('tree',kind,s);return spr};
  for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){let c=R0[j][i];let q=(d.L&&d.L[c])||(d.L0&&d.L0[c])||OL[c];if(!q){console.error('legend',id,c,i,j);q=OL['.']}let ex=q[2],ents=null;if(ex&&typeof ex==='object'){ents=Array.isArray(ex)?ex:[ex];ex=q[3]}
   let ter=q[0];if(d.base&&ter===1)ter=d.base;if(d.pathT&&ter===2)ter=d.pathT;
   for(let b=0;b<2;b++)for(let a=0;a<2;a++){const x=i*2+a,y=j*2+b,k=y*m.w+x;m.ter[k]=ter;m.hgt[k]=q[1]||0;const h=hash2(x,y,21);
    if(ex==='solid')m.sol[k]=1;if(ex==='tall')m.obj[k]=OB.TALL;if(ex==='bush')m.obj[k]=OB.BUSH;if(ex==='rocks')m.obj[k]=h<.6?OB.ROCK:0;if(ex==='web')m.obj[k]=OB.WEB;if(ex==='icew')m.obj[k]=OB.ICEW;if(ex==='hedge')m.obj[k]=OB.HEDGE;if(ex==='flower'&&h<.7)m.flowers.push([x,y]);
    if(ex===undefined&&ter===1&&!q[1]&&h>.985&&!d.neat)m.obj[k]=OB.BUSH;if(ex===undefined&&(ter===1)&&h<.02)m.flowers.push([x,y]);
    if(ex==='tree'||ex==='tree1')m.sol[k]=1;if(ex==='boulder')m.obj[k]=OB.BOULD}
   if(ex==='tree'||ex==='tree1'){const s=tr(i,j),off=ex==='tree'?0:0;m.props.push({s,x:i*32+16+off,y:j*32+32,tree:1})}
   if(ex==='isle')for(let b=0;b<2;b++)for(let a=0;a<2;a++)m.ter[(j*2+b)*m.w+i*2+a]=1;if(ents)for(const e of ents){if(e.P)late.push([e.P,i*2+(e.ox||0),j*2+1+(e.oy||0),e.a||{}]);else{if(e.cov)m.obj[(j*2+(e.oy||0))*m.w+i*2+(e.ox||0)]=e.cov;addEnt(i*2+(e.ox||0),j*2+(e.oy||0),e)}}}
  m.rooms=[{id:0,x:0,y:0,w:m.w*T,h:m.h*T}];
  // soften the corners of every pond, path and plateau so nothing looks cut from squares
  {const A=m.ter.slice(),H0=m.hgt.slice(),S0=m.sol.slice(),SM=new Set([TR.GRASS,TR.PATH,TR.SAND,TR.WATER,TR.SHALLOW,TR.SNOW,TR.ICE,TR.MUD,TR.ASH,TR.LAVA,TR.COBBLE]),busy=new Set(m.spawns.map(s=>s.ty*m.w+s.tx));const st=k=>A[k]===TR.STAIR;
  for(let y=1;y<m.h-1;y++)for(let x=1;x<m.w-1;x++){const k=y*m.w+x,a=k+(x&1?1:-1),b=k+(y&1?m.w:-m.w),c=b+(x&1?1:-1);if(busy.has(k))continue;const oa=k-2*(a-k),ob=k-2*(b-k);if(A[oa]!==A[k]||A[ob]!==A[k]||H0[oa]!==H0[k]||H0[ob]!==H0[k])continue;
   if(H0[a]===H0[b]&&H0[a]===H0[c]){if(H0[k]===H0[a]){const t=A[a];if(t!==A[k]&&A[b]===t&&A[c]===t&&SM.has(t)&&SM.has(A[k])&&!m.obj[k]&&S0[k]!==1){m.ter[k]=t;continue}}
    else if(H0[k]>H0[a]&&S0[k]===S0[a]&&!m.obj[k]&&A[a]===A[b]&&![TR.WATER,TR.PIT,TR.LAVA].includes(A[a])&&![k-1,k+1,k-2,k+2,k-m.w,k+m.w,k-2*m.w,k+2*m.w].some(st)){m.hgt[k]=H0[a];m.ter[k]=A[a]}}}}
  for(const p of late)placeProp(m,...p);for(const[t,x,y,o={}]of d.foes||[])addEnt(x,y,Object.assign({t},o));
  for(const[x,y,o]of d.objs||[]){const k=y*m.w+x;if(m.sol[k])console.error('obj on solid',id,x,y);m.obj[k]=o}
  for(const p of d.props||[]){const[n,x,y,a={}]=p;placeProp(m,n,x,y,a)}
 }else{ // indoors: rooms on a 15x10 grid
  let gw=0,gh=0;const ox=Math.min(...d.rooms.map(r=>r.at[0])),oy=Math.min(...d.rooms.map(r=>r.at[1]));for(const r of d.rooms){gw=Math.max(gw,(r.at[0]-ox)*15+r.m[0].length);gh=Math.max(gh,(r.at[1]-oy)*10+r.m.length)}alloc(gw,gh);
  d.rooms.forEach((r,ri)=>{const X0=(r.at[0]-ox)*15,Y0=(r.at[1]-oy)*10;const rm={id:r.id||ri,x:X0*T,y:Y0*T,w:r.m[0].length*T,h:r.m.length*T,def:r};m.rooms.push(rm);
   if(r.m.some(q=>q.length!==r.m[0].length))console.error('ragged room',id,r.id,r.m.map(q=>q.length).join());for(const[x,y,o]of r.x||[])addEnt(X0+x,Y0+y,Object.assign({room:rm.id},o));
   r.m.forEach((row,j)=>{for(let i=0;i<row.length;i++){const c=row[i],k=(Y0+j)*m.w+X0+i,cu=r.e&&r.e[c];let q=DL[c];if(d.st&&d.st[c]&&!cu){(m.st=m.st||[]).push([k,c]);if(d.st[c].some(q=>q[1]))(m.grate=m.grate||new Set()).add(k);m.ter[k]=TR.FLOOR;continue}if(c==='='||c==='%'||c==='+'||c==='&'||c==='!'){(m.rail=m.rail||new Map()).set(k,c);m.ter[k]=c==='%'||c==='!'?TR.LAVA:c==='&'?TR.PIT:TR.FLOOR;continue}
     if(cu){const list=Array.isArray(cu)?cu:[cu];m.ter[k]=list[0].ter??((list[0].t==='door'||list[0].t==='exit')?TR.FLOOR:TR.FLOOR);for(const o of list)addEnt(X0+i,Y0+j,Object.assign({room:rm.id},o));if(list[0].st)(m.st=m.st||[]).push([k,list[0].st]);if(list[0].rail)(m.rail=m.rail||new Map()).set(k,list[0].rail);if(list[0].t==='points')(m.pts=m.pts||new Map()).set(k,list[0]);continue}
     if(!q){console.error('legend',id,r.at,c);q=DL['.']}
     m.ter[k]=q[0];const e=q[1];if(e==='pot')m.obj[k]=OB.POT;else if(e==='rock')m.obj[k]=OB.ROCK;else if(e==='web')m.obj[k]=OB.WEB;else if(e==='icew')m.obj[k]=OB.ICEW;else if(e==='crack')m.obj[k]=OB.CRACK;else if(e==='tall')m.obj[k]=OB.TALL;else if(e==='fake'){if(!(S&&F('fk:'+id+':'+(X0+i)+','+(Y0+j))))(m.fake=m.fake||new Map()).set(k,(X0+i)+','+(Y0+j))}else if(e)addEnt(X0+i,Y0+j,Object.assign({room:rm.id},e))}})})}
 if(m.st)applySt(m);
 for(const e of d.ents||[]){const[x,y,o]=e;if(o.cov&&x>=0)m.obj[y*m.w+x]=o.cov;addEnt(x,y,o)}
 if(id==='longacre'){const A=GP.moor,B=GP.meadow,C2=GP.gold;m.palAt=(x,y)=>{const q=x/32+vnoise(x/90,y/90,61)*13-6;return q<62?A:q<70?(vnoise(x/11,y/11,62)>.5?A:B):q>158?C2:q>150?(vnoise(x/11,y/11,62)>.5?C2:B):B}}
 {const F0=new Set(['gloop','thistle','bat','spitter','burrow','raider','boar','crow','wolf','beetle','shroom','rattler','guard','archer','lancer','imp','wisp','shade']);if(!d.theme)m.spawns=m.spawns.filter(s=>{if(!F0.has(s.t))return true;const k=s.ty*m.w+s.tx;return !(m.sol[k]===1||[4,10,14].includes(m.ter[k])&&s.t!=='bat'&&s.t!=='crow')})}
 // cliffs: the tiles below a raised block are its face
 m.face=new Uint8Array(m.w*m.h);if(!d.theme)for(let x=0;x<m.w;x++)for(let y=1;y<m.h;y++){const h=m.hgt[y*m.w+x];if(m.ter[y*m.w+x]===TR.STAIR)continue;for(let k=1;k<=3&&y-k>=0;k++){const q=(y-k)*m.w+x;if(m.ter[q]===TR.STAIR)break;if(m.hgt[q]-h>=k){m.face[y*m.w+x]=m.hgt[q]-h;m.obj[y*m.w+x]=0;break}}}
 dressUp(m,id);
 for(const p of m.props)if(p.door){const x=fl(p.x/T),y=fl((p.y-1)/T),k=y*m.w+x;m.face[k]=0;m.hgt[k]=m.hgt[k+m.w]||0;
  // a doorstep is never blocked: anything set down on it is taken away again
  m.obj[k]=0;for(let j=1;j<3;j++){const q=k+j*m.w;if(q>=m.obj.length)break;if(m.obj[q]>=OB.BUSH)m.obj[q]=0;if(m.sol[q])for(let n=m.props.length-1;n>=0;n--){const o=m.props[n];if(!o.door&&fl(o.x/T)===x&&fl((o.y-1)/T)===y+j&&!o._){m.props.splice(n,1);m.sol[q]=0}}}}
 guardUp(m,id);taleUp(m,id);
 // pots by the great door and the mini-boss doors: always a heart in each (or poppers), and full again every time you come back
 for(const n of['hearts','bombs'])if(d[n]){m[n]=new Set();for(const[x,y]of d[n]){const k=y*m.w+x;m.obj[k]=OB.POT;m[n].add(k)}}
 // things that stay broken
 if(S)for(let k=0;k<m.obj.length;k++)if(m.obj[k]>=OB.WEB&&m.obj[k]<OB.HEDGE&&F('o:'+id+':'+k)){if(m.obj[k]===OB.CRACK)m.ter[k]=TR.FLOOR;m.obj[k]=0}
 // a blocked road between two places is one thing with two faces: open it from either side, or cross it at all, and it is open on both
 for(const l of d.links||[]){const key=roadKey(id,l.to);if(!key)continue;const far=MAPS[l.to],fl_=far.links.find(q=>q.to===id),R=mapSize(far),here=roadCells(m,l),there=roadCells(R,fl_);const open=S&&(F('road:'+key)||here.some(k=>F('o:'+id+':'+k))||there.some(k=>F('o:'+l.to+':'+k)));
  if(l.wall&&!open)for(const k of here){const x=k%m.w,y=fl(k/m.w),e=l.s==='w'?x:l.s==='e'?m.w-1-x:l.s==='n'?y:m.h-1-y;if(e<3&&!m.sol[k]&&!m.face[k])m.obj[k]=OB[l.wall]}
  for(const k of here)if(m.obj[k]>=OB.WEB&&m.obj[k]<=OB.BOULD){if(open)m.obj[k]=0;else(m.road=m.road||new Map()).set(k,key)}}
 return m}
const ROADS={'highmarket|whisperwood':1,'rimefell|whisperwood':1,'larkhill|mirefen':1},roadKey=(a,b)=>{const k=[a,b].sort().join('|');return ROADS[k]?k:''};
// the ground just inside a border, where a road can be blocked
function roadCells(m,l){const o=[];for(let v=l.a;v<=l.b;v++)for(let e=0;e<6;e++)o.push((l.s==='n'?e:l.s==='s'?m.h-1-e:v)*m.w+(l.s==='w'?e:l.s==='e'?m.w-1-e:v));return o}
function openRoad(k){const m=G.map,key=m.road&&m.road.get(k);if(!key||F('road:'+key))return;setF('road:'+key);for(const[q,z]of m.road)if(z===key)later(70,()=>{if(G.map===m&&m.obj[q])breakTile(q)})}
// a whole building with two moods: every marked tile belongs to one or the other
function applySt(m){const s=S&&S.f['st:'+m.id]?1:0;for(const[k,c]of m.st){const[t,o]=m.def.st[c][s];m.ter[k]=t;m.obj[k]=o||0}return s}
function flipSt(){const m=G.map;if(!m.st)return;const f='st:'+m.id;S.f[f]=S.f[f]?0:1;G.frozen.clear();const s=applySt(m);repaint();sinkEnts();G.flash=6;shake(16);G.stT=70;toast(m.def.stTxt[s])}
function sinkEnts(){const m=G.map;if(!m.st)return;const s=S.f['st:'+m.id]?1:0;for(const e of G.ents)if(e.s&&e.s.dry!==undefined){const w=e.s.dry!==s;if(w!==!!e.sunk){e.sunk=w;if(w){e._h=e.hidden;e._o=e.off;e.hidden=e.off=true}else{e.hidden=e._h;e.off=e._o}}}}
const DOORS=['house','gate','bigtree','castle','tower','crypt','light','mill','tent'],isDoor=n=>DOORS.includes(n)||BIGP[n]&&BIGP[n].door;
function placeProp(m,n,x,y,a={}){ // x,y = left tile and bottom tile row of the footprint
 const Z={house:()=>({w:a.w||5,h:4,s:prop('house',a)}),tree:()=>({w:2,h:2,s:prop('tree',a.k||'oak',x%4)}),pine:()=>({w:2,h:2,s:prop('pine',a.k||'pine',x%4)}),well:()=>({w:2,h:2,s:prop('well')}),fence:()=>({w:1,h:1,s:prop('fence'),low:1}),lamp:()=>a.to?({w:1,h:1,s:prop('lamp'),light:46,lit:()=>lampLit(a.to,x),low:1}):({w:1,h:1,s:prop('lamp'),light:44}),tower:()=>({w:5,h:5,s:prop('tower')}),crypt:()=>({w:5,h:4,s:prop('crypt')}),light:()=>({w:3,h:7,s:prop('light')}),ribs:()=>({w:7,h:1,s:prop('ribs')}),obelisk:()=>({w:2,h:1,s:prop('obelisk')}),balloon:()=>({w:4,h:2,s:prop('balloon')}),bigoak:()=>({w:4,h:2,s:prop('bigoak')}),arch:()=>({w:6,h:1,s:prop('arch',a.k||''),arch:1}),cart:()=>({w:3,h:1,s:prop('cart')}),hedge:()=>({w:1,h:1,s:prop('hedge'),low:1}),barrel:()=>({w:1,h:1,s:prop('barrel')}),crate:()=>({w:1,h:1,s:prop('crate')}),grave:()=>({w:1,h:1,s:prop('grave',a.k||0)}),statue:()=>({w:2,h:1,s:prop('statue')}),stall:()=>({w:3,h:2,s:prop('stall',a.c||'red')}),tent:()=>({w:3,h:2,s:prop('tent',a.c||'red')}),stump:()=>({w:1,h:1,s:prop('stump')}),boat:()=>({w:4,h:1,s:prop('boat')}),pillar:()=>({w:1,h:1,s:prop('pillar',a.k||'')}),mill:()=>({w:3,h:5,s:prop('mill')}),gate:()=>({w:7,h:5,s:prop('gate',a.k||'')}),bigtree:()=>({w:11,h:4,s:prop('bigtree')}),castle:()=>({w:15,h:8,s:prop('castle')}),palm:()=>({w:1,h:1,s:prop('palm')}),cactus:()=>({w:1,h:1,s:prop('cactus')}),dead:()=>({w:2,h:1,s:prop('dead',a.k||'d',0)})}[n];
 const bn=bigName(m,n,a),B=BIGP[bn];if(B)x-=(B.w-(B.ow||B.w))>>1;const q=B?Object.assign({s:B.s?B.s(a,m):prop(bn)},B,B.s?{s:B.s(a,m)}:{}):Z();if(B)for(let i=m.props.length-1;i>=0;i--){const o=m.props[i];if(o.tree&&o.x>x*T-14&&o.x<(x+q.w)*T+14&&o.y>(y-q.h)*T&&o.y<=y*T+T+(isDoor(n)?40:2)&&(o.y<=y*T+T||Math.abs(o.x-(x+q.w/2)*T)<40)){m.props.splice(i,1);for(let j=0;j<2;j++)for(let k=0;k<2;k++){const c=(fl(o.y/T)-1-j)*m.w+fl((o.x-1)/T)+k;if(m.sol[c]===1)m.sol[c]=0}}}const reps=a.n||1,vert=a.v;for(let r=0;r<reps;r++){const X=x+(vert?0:r*q.w),Y=y+(vert?r:0);
  m.props.push({s:q.s,x:X*T+q.w*8,y:Y*T+T,fw:q.w,fh:q.h,light:q.light,lit:q.lit,n,a,over:q.over,air:q.air,door:isDoor(n)&&(a.to||n==='gate')&&true||false,_:n==='house'||n==='gate'||n==='bigtree'||n==='castle'});
  if(!q.free)for(let j=0;j<q.h;j++)for(let i=0;i<q.w;i++){const tx=X+i,ty=Y-j;if(tx<0||ty<0||tx>=m.w||ty>=m.h)continue;const mid=fl(q.w/2);if(isDoor(n)&&a.to&&j===0&&i===mid)continue;if(q.gap&&q.gap(i,j))continue;if(q.arch&&i>0&&i<q.w-1)continue;m.sol[ty*m.w+tx]=q.low?2:1;m.obj[ty*m.w+tx]=0}
  if(typeof a.to==='string')m.spawns.push({t:'exit',x:(X+fl(q.w/2))*T+8,y:Y*T+15,tx:X+fl(q.w/2),ty:Y,to:a.to,at:a.at,need:a.need,why:a.why,hurl:a.hurl,up:1})}}
const CH=128;
function getMap(id){const m=compileMap(id);if(id==='amberdowns'){const w=m.spawns.find(s=>s.t==='wheel');if(w)MILLK=w.tx+','+w.ty}m.chunks=new Map();m.buckets=new Map();for(const p of m.props){const k=fl(p.y/256)*4096+fl(p.x/256);let b=m.buckets.get(k);if(!b)m.buckets.set(k,b=[]);b.push(p)}return m}
function chunk(m,i,j,make){const k=j*4096+i;let c=m.chunks.get(k);if(!c&&make){const w=Math.min(CH,m.w*T-i*CH),h=Math.min(CH,m.h*T-j*CH);if(w<=0||h<=0)return null;if(m.fake)for(const k of m.fake.keys())m.ter[k]=TR.WALL;c=buildGround(m,i*CH,j*CH,w,h);drawDecals(m,c,i,j);if(m.def.home)c.g.drawImage(homeBG(m.id),-i*CH,-j*CH);else if(m.theme==='tent')c.g.drawImage(prop('tentbg',(+m.id.replace(/\D/g,'')||0)),-i*CH,-j*CH);if(m.fake)for(const k of m.fake.keys())m.ter[k]=TR.FLOOR;c.u=G.t;m.chunks.set(k,c);if(m.chunks.size>110){let o=null,ot=1e12;for(const[q,v]of m.chunks)if(v.u<ot){ot=v.u;o=q}m.chunks.delete(o)}}if(c)c.u=G.t;return c}
// paint one tile of ground ahead of the camera each frame, so nothing hitches at a gallop
function prefetch(){const m=G.map,vx=G.cam.x-(G.lcx??G.cam.x),vy=G.cam.y-(G.lcy??G.cam.y);G.lcx=G.cam.x;G.lcy=G.cam.y;const cx=G.cam.x+W/2+sgn(Math.abs(vx)>.3?vx:0)*110,cy=G.cam.y+H/2+sgn(Math.abs(vy)>.3?vy:0)*90;const i0=fl((cx-W/2-90)/CH),i1=fl((cx+W/2+90)/CH),j0=fl((cy-H/2-80)/CH),j1=fl((cy+H/2+80)/CH);let best=null,bd=1e9;for(let j=Math.max(0,j0);j<=j1&&j*CH<m.h*T;j++)for(let i=Math.max(0,i0);i<=i1&&i*CH<m.w*T;i++)if(!m.chunks.has(j*4096+i)){const d=hyp(i*CH+64-cx,j*CH+64-cy);if(d<bd){bd=d;best=[i,j]}}if(best)chunk(m,best[0],best[1],true)}
// ---------- tile queries ----------
const tAt=(px,py)=>{const m=G.map,x=fl(px/T),y=fl(py/T);return x<0||y<0||x>=m.w||y>=m.h?-1:y*m.w+x};
const isFrozen=k=>G.frozen.has(k);
function terAt(px,py){const k=tAt(px,py);if(k<0)return 0;const t=G.map.ter[k];return t===TR.WATER&&isFrozen(k)?TR.ICE:t}
function tileBlocks(k,e){if(k<0)return !(e.isPlayer&&!G.map.theme);const m=G.map,t=m.ter[k],air=e.fly||e.z>3;if(t===TR.WALL||t===TR.VOID)return true;
 if(m.sol[k]===1)return true;if(m.sol[k]===2&&!(e.z>5||e.fly))return true;const o=m.obj[k];if(o===OB.HEDGE)return !(e.z>5||e.fly);if(o>=OB.BUSH&&!(e.fly&&o<OB.WEB))return true;if(o===OB.CRACK)return true;
 if((t===TR.WATER||t===TR.LAVA)&&!isFrozen(k)&&!air&&!(e.swim&&t===TR.WATER)&&!e.kbz&&!(e.isPlayer&&(P.plat&&P.plat.raft||onCloud(k))))return !(e.isPlayer&&(e.st==='drown'||e.st==='cart'));
 if(e.swim&&t!==TR.WATER&&t!==TR.SHALLOW)return true;if(t===TR.PIT&&(!e.isPlayer||e.riding)&&!air&&!e.kbz)return true;
 if(!m.theme&&t!==TR.STAIR&&!e.fly){const L=e.lvl||0;if(m.face[k]){if(!(air&&e.jumpUp&&m.face[k]===1))return true}else if(m.hgt[k]>L){if(!(e.onStair||(air&&e.jumpUp&&m.hgt[k]===L+1)))return true}else if(m.hgt[k]<L&&!e.onStair&&!air&&!e.kbz)return true}
 return false}
function boxBlocked(e,x,y){const hw=e.hw,hh=e.hh;for(let py=y-hh;;py+=Math.min(12,Math.max(1,y-.01-py))){for(let px=x-hw;;px+=Math.min(12,Math.max(1,x+hw-.01-px))){if(tileBlocks(tAt(px,py),e))return true;if(px>=x+hw-.02)break}if(py>=y-.02)break}
 if(!e.ghost)for(const s of G.solids){if(s===e||s.dead||s.off||(s.lowTop&&e.z>6)||s.rider===e)continue;const w=s.sw||8,h=s.sh||16;if(x-hw<s.x+w&&x+hw>s.x-w&&y-hh<s.y&&y>s.y-h){const cw=e.x-hw<s.x+w&&e.x+hw>s.x-w&&e.y-hh<s.y&&e.y>s.y-h;if(!cw)return s}}
 return false}
// move with sliding; returns what was hit on each axis
function move(e,dx,dy){let hit=0;const st=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/3));const m=G.map;
 for(let i=0;i<st;i++){const sx=dx/st,sy=dy/st;
  if(sx){const b=boxBlocked(e,e.x+sx,e.y);if(!b)e.x+=sx;else{hit|=1;e.hitS=b}}
  if(sy){const b=boxBlocked(e,e.x,e.y+sy);if(!b)e.y+=sy;else{hit|=2;e.hitS=b}}}
 if(!m.theme){const k=tAt(e.x,e.y-3);if(k>=0){e.onStair=m.ter[k]===TR.STAIR||m.ter[tAt(e.x,e.y+3)]===TR.STAIR||m.ter[tAt(e.x,e.y-e.hh-3)]===TR.STAIR;if(!(e.z>0)&&!m.face[k])e.lvl=m.hgt[k]}}
 return hit}
// ---------- spatial helpers ----------
const inRoom=(e,r=G.room)=>!r||(e.x>=r.x&&e.x<r.x+r.w&&e.y>r.y&&e.y<=r.y+r.h+2);
const near=(a,b,d)=>Math.abs(a.x-b.x)<d&&Math.abs(a.y-b.y)<d&&hyp(a.x-b.x,a.y-b.y)<d;
const roomKey=(s,r=G.room)=>(r?r.id:0)+':'+s;
const sig1=(s,r)=>s[0]==='n'&&s[2]===':'?s.slice(3).split(',').filter(q=>F(q)).length>=+s[1]:s[0]==='f'&&s[1]===':'?F(s.slice(2)):!!G.sig[roomKey(s,r)];
const sigOn=(s,r)=>Array.isArray(s)?s.every(q=>sig1(q,r)):sig1(s,r);
const shake=n=>{if(Save.opts.shake)G.shake=Math.max(G.shake,n)};
// while a boss is up, the room is all there is: a jump or a hard knock will not carry you over the shut door
function holdIn(){const r=G.room;if(!r||P.st==='dead'||G.warping||!G.ents.some(e=>(e.boss||e.mini)&&!e.dead&&e.rid===r.id&&e.m!=='wait'))return false;const x0=r.x+21,x1=r.x+r.w-21,y0=r.y+27,y1=r.y+r.h-18;if(P.x>=x0&&P.x<=x1&&P.y>=y0&&P.y<=y1)return true;
 P.x=clamp(P.x,r.x+6,r.x+r.w-6);P.y=clamp(P.y,r.y+10,r.y+r.h-3);const n=G.script||G.lock?0:2.4;P.x+=clamp(clamp(P.x,x0,x1)-P.x,-n,n);P.y+=clamp(clamp(P.y,y0,y1)-P.y,-n,n);return true}
// ---------- breaking tiles ----------
// what a pot is painted with is what it holds. Bomb pots are plain ones until you own poppers
const potKind=(m,k)=>m.hearts&&m.hearts.has(k)?'heart':m.bombs&&m.bombs.has(k)&&S&&S.items.bomb?'bomb':'';
// poppers turn up once you own them and have room for more: often in pots, now and then elsewhere, twice as often when you are nearly out
function dropAt(x,y,tbl,pot){const r=Math.random()*(worn('clover')?.62:1)*(wears('harvest')&&pot!==undefined?.7:1);if(tbl==='none')return;const low=S.hp<=4;if(r<.13+(low?.15:0))add(new Pickup(x,y,'heart'));else if(S.items.bomb&&S.bombs<S.maxbombs&&chance((pot?.4:.18)*(S.bombs<3?2:1)))add(new Pickup(x,y,'bomb'));else if(r<.36)add(new Pickup(x,y,'coin',1));else if(r<.4)add(new Pickup(x,y,'coin',5));else if(r<.5&&S.maxmp&&(S.items.gust||S.items.ember))add(new Pickup(x,y,'mp'))}
function breakTile(k,how){const m=G.map,o=m.obj[k];if(!o)return;const tx=k%m.w,ty=fl(k/m.w),x=tx*T+8,y=ty*T+14;m.obj[k]=0;
 if(o===OB.TALL){Snd.fx('cut');burst(x,y-4,5,GP[m.pal]?GP[m.pal].g:GP.meadow.g,{up:1.2,life:26,leaf:1});if(chance(.16))dropAt(x,y)}
 else if(o===OB.BUSH){Snd.fx('cut');burst(x,y-5,9,TREEC.oak,{up:1.6,life:30,leaf:1});if(chance(.4))dropAt(x,y)}
 else if(o===OB.ROCK||o===OB.POT){Snd.fx('smash');burst(x,y-5,9,o===OB.POT?PAL.orange:PAL.slate,{up:1.8,life:28});const pk=o===OB.POT?potKind(m,k):'';if(pk)add(new Pickup(x,y,pk));else if(chance(.55))dropAt(x,y,null,1)}
 else{setF('o:'+m.id+':'+k);openRoad(k);burst(x,y-5,8,o===OB.ICEW?PAL.ice:o===OB.WEB?PAL.leaf:PAL.slate,{up:1.8,life:30});if(o===OB.CRACK){m.ter[k]=TR.FLOOR;repaint(tx,ty)}}
 const near4=[k+1,k-1,k+m.w,k-m.w];if(o===OB.CRACK||o===OB.BOULD||o===OB.ICEW)for(const q of near4)if(m.obj[q]===o)G.later.push([4,()=>breakTile(q,how)]);
 if((o===OB.CRACK||o===OB.BOULD)&&!G.secT){G.secT=60;Snd.jingle('secret')}}
function repaint(tx,ty){const m=G.map;if(tx===undefined){m.chunks.clear();return}for(const k of[...m.chunks.keys()]){const i=k%4096,j=fl(k/4096);if(i*CH<tx*T+24&&(i+1)*CH>tx*T-8&&j*CH<ty*T+100&&(j+1)*CH>ty*T-8)m.chunks.delete(k)}}
// what each kind of force does to the little breakable things on tiles
function hitTiles(x0,y0,x1,y1,kind,dir){const m=G.map;let n=0;for(let ty=fl(y0/T);ty<=fl(y1/T);ty++)for(let tx=fl(x0/T);tx<=fl(x1/T);tx++){if(tx<0||ty<0||tx>=m.w||ty>=m.h)continue;const k=ty*m.w+tx,o=m.obj[k];if(!o||o===OB.HEDGE||o===OB.FALL||o===OB.SPOUT)continue;let b=false;
  if(kind==='sword'||kind==='ring')b=o===OB.TALL||o===OB.BUSH||(o===OB.POT&&kind==='sword');else if(kind==='bomb')b=o!==OB.WEB||true;else if(kind==='anchor')b=o!==OB.CRACK&&o!==OB.BOULD&&o!==OB.WEB;else if(kind==='horse')b=o===OB.TALL||o===OB.BUSH;else if(kind==='storm')b=false;
  if(kind==='bomb'&&o===OB.WEB)ignite(k);
  if(kind==='ember'){if(o===OB.TALL||o===OB.BUSH||o===OB.WEB){ignite(k);n++}else if(o===OB.ICEW){Snd.fx('burn');breakTile(k,kind);n++}continue}
  if(b){breakTile(k,kind);n++}}return n}
function ignite(k,wind){if(G.fires.has(k)||k<0)return;G.fires.set(k,{t:0,wind});Snd.fx('burn')}
function stepFires(){const m=G.map;for(const[k,f]of G.fires){f.t++;const tx=k%m.w,ty=fl(k/m.w),x=tx*T+8,y=ty*T+14;if(f.t%5===0)part({x:x+rnd(-6,6),y:y-4,vx:rnd(-.2,.2),vy:-rnd(.4,.9),life:22,c:pick(['#fcd858','#fc8c24','#d4401c']),s:2});
  if(f.t===16)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=tx+dx,ny=ty+dy;if(nx<0||ny<0||nx>=m.w||ny>=m.h)continue;const q=ny*m.w+nx,o=m.obj[q];if((o===OB.TALL||o===OB.BUSH||o===OB.WEB)&&!G.fires.has(q)&&(m.theme||o===OB.WEB||chance(.75)))ignite(q)}
  if(f.t%12===0)for(const e of G.ents)if(!e.dead&&e.on&&Math.abs(e.x-x)<13&&Math.abs(e.y-y)<13&&e.enemy)e.on('ember',{dmg:.5,x,y});
  if(f.t%20===10&&Math.abs(P.x-x)<9&&Math.abs(P.y-y)<9&&P.z<4)P.hurt(1,x,y);
  if(f.t>42){const o=m.obj[k];if(o){m.obj[k]=0;if(o===OB.WEB){setF('o:'+m.id+':'+k);openRoad(k)}if(chance(.2))dropAt(x,y)}G.fires.delete(k)}}}
function freezeTile(k){if(G.room&&G.room.def&&G.room.def.fast&&G.map.ter[k]===TR.WATER){if(!G.fastT||G.t-G.fastT>300){G.fastT=G.t;toast('Rushing water will not freeze')}return false}if(k<0||G.map.ter[k]!==TR.WATER&&G.map.ter[k]!==TR.SHALLOW)return false;if(G.map.ter[k]===TR.SHALLOW)return true;G.frozen.set(k,G.map.theme?720:600);return true}
function stepFrozen(){for(const[k,t]of G.frozen){if(t<=0){G.frozen.delete(k);const m=G.map,x=(k%m.w)*T+8,y=fl(k/m.w)*T+8;burst(x,y,4,PAL.ice,{up:.8,life:18})}else G.frozen.set(k,t-1)}}
// ---------- particles ----------
function part(o){if(G.parts.length<260)G.parts.push(Object.assign({vx:0,vy:0,g:0,life:20,t:0,s:1,c:'#fff',z:0},o))}
function burst(x,y,n,r,o={}){for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(.4,o.v||1.5);part({x:x+rnd(-4,4),y:y+rnd(-3,3),vx:Math.cos(a)*v,vy:Math.sin(a)*v*.6-(o.up||0)*rnd(.5,1),g:o.g??.09,life:(o.life||24)*rnd(.7,1.2),c:css(r[fl(rnd(r.length))]),s:o.leaf?2:pick([1,2,2]),leaf:o.leaf})}}
function puff(x,y,n=5,c=['#fff','#e4dcec','#bcb4cc']){for(let i=0;i<n;i++)part({x:x+rnd(-5,5),y:y+rnd(-3,2),vx:rnd(-.6,.6),vy:-rnd(.1,.5),life:rnd(12,22),c:pick(c),r:rnd(1.5,3.2)})}
const later=(t,f)=>G.later.push([t,f]);G.later=[];
const add=e=>{G.ents.push(e);return e};
// ---------- entering places ----------
const SPAWN={};
function loadMap(id,px,py,o={}){
 for(const e of G.ents)if(e.leave)e.leave();
 const m=getMap(id);G.map=m;G.ents=[];G.parts=[];G.solids=[];G.later=[];G.sig={};G.frozen.clear();G.fires.clear();G.boss=null;G.scroll=null;G.room=null;G.race=null;G.trial=null;G.bell=false;G.geese=0;G.camFocus=null;G.stage=null;G.scope=0;vaneT=0;VN=null;G.bub=[];G.dark=0;G.vis=G.vis&&G.visMap===id?G.vis:{};G.visMap=id;
 S.map=id;S.visited[id]=1;
 // come in by the front door and the mine carts are back where they started, so none is ever stranded on the far side
 if(m.def.dungeon&&hyp(px-m.def.in[0]*T-8,py-m.def.in[1]*T-13)<26)for(const k of Object.keys(S.f))if(k.startsWith('ct:'+id+':'))delete S.f[k];
 for(const s of m.spawns){if(s.if&&!evalIf(s.if)||s.ht>unrest())continue;const f=SPAWN[s.t];if(!f){console.error('no spawn',s.t);continue}const e=f(s);if(e){e.sp=s;if(id==='longacre'&&e.enemy&&e.xp)e.xp=Math.round(e.xp*(1.45-.45*unrest())+.1);if(s.room!==undefined)e.rid=s.room;add(e);if(e.enemy&&e.harden&&!e.boss&&!e.mini&&!e.big&&e.counts!==false&&!s.flag&&S.sword>=0&&foeLv()&&chance(foeLv()>1?.17:.1))e.harden()}}
 sinkEnts();
 P.place(px,py);if(o.dir)P.dir=o.dir;P.lvl=m.theme?0:(m.hgt[tAt(px,py-3)]||0);P.onStair=0;
 if(P.riding&&!m.def.ride){P.riding=null;S.horse=null;if(!m.theme)later(30,()=>toast('Biscuit waits at the edge of the open country'))}
 G.room=roomAt(P.x,P.y-2)||m.rooms[0];enterRoom(true);camSnap();
 const music=m.def.music&&(typeof m.def.music==='function'?m.def.music():m.def.music);if(music)Snd.play(music);
 const an=m.def.area||m.name;if(an&&G.area!==an&&!o.quiet){G.areaT=150;G.areaName=an;G.areaSub=(typeof m.def.sub==='function'?m.def.sub():m.def.sub)||''}G.area=an;
 // back at the great door after a boss: the guards you already got past stay down
 if(o.calm)for(const e of G.ents)if(e.enemy&&!e.boss&&!e.mini&&hyp(e.x-P.x,e.y-P.y)<250)e.dead=true;
 unstick();P.safe={x:P.x,y:P.y,l:P.lvl};if(m.def.enter)m.def.enter();if(id==='highmarket'||id==='larkhill')rich();if(!m.theme||m.def.save)autosave()}
// never arrive inside a wall: step to the nearest clear spot
function unstick(){G.solids=G.ents.filter(e=>e.solid&&!e.dead);const ok=(x,y)=>{const k=tAt(x,y-3);if(k<0||[TR.WATER,TR.PIT,TR.LAVA].includes(G.map.ter[k])||G.map.face[k])return false;const l=P.lvl;if(!G.map.theme)P.lvl=G.map.hgt[k];const b=boxBlocked(P,x,y);if(b)P.lvl=l;return !b};if(ok(P.x,P.y))return;for(let r=4;r<120;r+=4)for(let a=0;a<16;a++){const x=P.x+Math.cos(a*PI/8)*r,y=P.y+Math.sin(a*PI/8)*r;if(ok(x,y)){P.x=x;P.y=y;return}}}
let MILLK='';
const evalIf=c=>typeof c==='function'?c():(Array.isArray(c)?c:[c]).every(k=>k[0]==='!'?!F(k.slice(1)):F(k));
const roomAt=(x,y)=>G.map.rooms.find(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h);
function enterRoom(first){floorName();G.entry={map:G.map.id,x:P.x,y:P.y,l:P.lvl,rid:G.room&&G.room.id};const r=G.room;G.vis[r.id]=1;if(G.map.def.dungeon){S.vis=S.vis||{};(S.vis[G.map.id]=S.vis[G.map.id]||{})[r.id]=1}for(const e of G.ents)if(e.roomIn&&e.rid===r.id)e.roomIn(first);if(r.def&&r.def.enter)r.def.enter(r);G.clearT=0;P.safe={x:P.x,y:P.y}}
function camTarget(){const r=G.room||{x:0,y:0,w:G.map.w*T,h:G.map.h*T};if(P.st==='kite'&&P.kite)return P.kite.cam(r);const q=P.riding;if(q){G.lkx=lerp(G.lkx||0,clamp((q.mx||0)*q.v*15,-46,46),.045);G.lky=lerp(G.lky||0,clamp((q.my||0)*q.v*10,-26,26),.045)}else if(P.st==='cart'&&P.cart&&P.cart.nx){const n=P.cart.nx;G.lkx=lerp(G.lkx||0,n[2]*52,.07);G.lky=lerp(G.lky||0,n[3]*34,.07)}else{G.lkx=lerp(G.lkx||0,0,.08);G.lky=lerp(G.lky||0,0,.08)}let x=P.x-W/2+G.lkx,y=P.y-H/2-6+G.lky;if(G.camFocus){x=G.camFocus.x-W/2;y=G.camFocus.y-H/2}return{x:r.w<=W?r.x+(r.w-W)/2:clamp(x,r.x,r.x+r.w-W),y:r.h<=H?r.y+(r.h-H)/2:clamp(y,r.y,r.y+r.h-H)}}
function camSnap(){zoomSnap();const c=camTarget();G.cam.x=c.x;G.cam.y=c.y}
// step across a border: come out at the matching gap on the other side
function linkSpot(from,L){const d=MAPS[L.to],q=d.links.find(l=>l.to===from&&(!L.k||l.k===L.k)),R0=mapSize(d);return{q,R0}}
const mapSize=d=>d.size||(d.size={w:Math.max(...d.rows.map(r=>r.length))*2,h:d.rows.length*2});
function goLink(from,L,c){const{q,R0}=linkSpot(from,L),t=clamp((c-L.a)/Math.max(1,L.b-L.a),0,1);const v=clamp(q.a+t*(q.b-q.a),q.a+.5,q.b+.5)*T;let nx=v,ny=v;if(q.s==='s')ny=R0.h*T-7;if(q.s==='n')ny=22;if(q.s==='w')nx=13;if(q.s==='e')nx=R0.w*T-13;const rk=roadKey(from,L.to);if(rk)setF('road:'+rk);warpTo(L.to,nx,ny,{dir:P.dir})}
// go somewhere with a fade; cb runs while the screen is dark
function warpTo(id,px,py,o={}){if(G.warping)return;G.warping=1;P.auto=o.auto||null;G.lock++;if(G.fade>=1)G.fade=.99;G.fadeTo=1;G.fadeSpd=o.slow?.03:.085;G.iris=1;if(o.sfx)Snd.fx(o.sfx);
 G.onDark=()=>{loadMap(id,px,py,o);if(o.cb)o.cb();G.fadeTo=0;G.lock--;G.warping=0;P.auto=o.after||null}}
// Two copies for each rider. The save proper is the one you make: a post box, a night's sleep, Save now. The other is kept for you as you go,
// and neither ever writes over the other (real: you asked for it)
function autosave(real){if(!S||G.noSave||G.slot>2||!real&&G.holdAuto)return;const q=real===true||!Save.get(G.slot);S.t=Date.now();S.x=P.x;S.y=P.y;S.dir=P.dir;S.hp=Math.max(2,S.hp);Save.put(q?G.slot:'a'+G.slot,JSON.parse(JSON.stringify(S)));if(!q)G.savT=70}
// ---------- one frame of the world ----------
function stepWorld(){
 const m=G.map;G.t++;if(G.secT)G.secT--;
 if(G.scroll){const s=G.scroll;s.t++;const k=s.t/s.n,e=k*k*(3-2*k);G.cam.x=lerp(s.x0,s.x1,e);G.cam.y=lerp(s.y0,s.y1,e);P.x+=s.px;P.y+=s.py;P.anim+=.18;if(s.t>=s.n){G.scroll=null;enterRoom()}return}
 for(let i=G.later.length-1;i>=0;i--){const l=G.later[i];if(--l[0]<=0){G.later.splice(i,1);l[1]()}}
 const big=m.w>120,sw=Math.max(300,W/2+180),sh_=Math.max(240,H/2+160);G.solids=G.ents.filter(e=>e.solid&&!e.dead&&(!big||Math.abs(e.x-P.x)<sw&&Math.abs(e.y-P.y)<sh_));if(G.t%2===0)prefetch();
 P.update();if(G.map!==m)return;
 const aw=Math.max(230,W/2+110),ah=Math.max(180,H/2+100),act=e=>m.theme?(e.rid===undefined||e.rid===G.room.id||e.always):(Math.abs(e.x-P.x)<aw&&Math.abs(e.y-P.y)<ah)||e.always;
 for(const e of G.ents){if(e.dead||e.sunk||!act(e))continue;try{e.update()}catch(x){e.oops=(e.oops||0)+1;console.error(x);if(e.oops>2){e.dead=true;e.off=true}}if(G.map!==m)return}
 if(G.ents.some(e=>e.dead))G.ents=G.ents.filter(e=>!e.dead);
 stepFires();stepFrozen();
 for(const p of G.parts){p.t++;p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;if(p.leaf)p.vx+=Math.sin(p.t*.3+p.x)*.05}G.parts=G.parts.filter(p=>p.t<p.life);
 // signals
 const foes=G.ents.filter(e=>(e.enemy||e.holds)&&e.counts!==false&&(e.rid===undefined||e.rid===G.room.id));const ck=roomKey('clear');
 if(foes.length)G.hadFoes=G.room.id;G.sig[ck]=foes.length===0;
 for(const[t,k,on]of[['torch','torch',e=>e.lit],['plate','plate',e=>e.down],['wheel','wheel',e=>e.done],['coil','coil',e=>e.done],['stake','stake',e=>e.done],['eye','eye',e=>e.done],['crys','crys',e=>e.done],['lens','lens',e=>e.done]]){const L=G.ents.filter(e=>e.kind===t&&e.rid===(m.theme?G.room.id:undefined));if(L.length)G.sig[roomKey(k)]=L.every(on)}
 // rooms and map edges
 if(m.theme&&holdIn()){}else if(m.theme){const r=G.room;if(!inRoom({x:P.x,y:P.y-3},r)){const n=roomAt(P.x,P.y-3);if(n&&n!==r)startScroll(n);else if(!n){P.x=clamp(P.x,r.x+4,r.x+r.w-4);P.y=clamp(P.y,r.y+6,r.y+r.h-1)}}}
 else if(!G.warping){const w=m.w*T,h=m.h*T,E=m.def.edges||{};let s=null;if(P.y<7)s='n';else if(P.y>h+2)s='s';else if(P.x<3)s='w';else if(P.x>w-3)s='e';
  if(s){const c=(s==='n'||s==='s')?P.x/T:P.y/T,L=(m.def.links||[]).filter(l=>l.s===s).map(l=>[l,c<l.a?l.a-c:c>l.b+1?c-l.b-1:0]).filter(q=>q[1]<9).sort((p,q)=>p[1]-q[1]).map(q=>q[0])[0];if(!L){P.y=clamp(P.y,8,h);P.x=clamp(P.x,6,w-6)}else goLink(m.id,L,c)}}
 const c=camTarget();G.cam.x+=(c.x-G.cam.x)*.16;G.cam.y+=(c.y-G.cam.y)*.16;if(Math.abs(c.x-G.cam.x)<.4)G.cam.x=c.x;if(Math.abs(c.y-G.cam.y)<.4)G.cam.y=c.y;
 if(S.mp<S.maxmp&&!(P.mpT>0)&&G.t%Math.round((worn('moth')?17:34)*(wears('mourn')?.72:1))===0)S.mp++;charmStep();
 stepWeather();stepCritters();fakeStep();if(G.st>0&&--G.st===0)G.sn=0;
}
function startScroll(n){const o=G.room;G.room=n;const c=camTarget();const dx=n.x>=o.x+o.w?1:n.x+n.w<=o.x?-1:0,dy=dx?0:n.y>=o.y+o.h?1:-1;const N=26;G.scroll={x0:G.cam.x,y0:G.cam.y,x1:0,y1:0,t:0,n:N,px:dx*19/N,py:dy*(dy>0?26:21)/N};P.x+=dx*19;P.y+=dy*(dy>0?26:21);const c2=camTarget();P.x-=dx*19;P.y-=dy*(dy>0?26:21);G.scroll.x1=c2.x;G.scroll.y1=c2.y;P.st='walk';P.z=0;P.vz=0;G.ents=G.ents.filter(e=>!e.shot)}
// ---------- weather ----------
G.wx=[];
function weatherKind(){const w=G.map.def.weather;return typeof w==='function'?w():w}
function stepWeather(){const k=weatherKind(),w=G.wx;if(G.wxw!==W){G.wxw=W;w.length=0}const n=(W*H/38400)*{leaves:14,petals:12,snow:60,blizzard:110,ash:34,rain:90,dust:40,spores:26,flies:14,storm:110}[k]||0;if(G.wxk!==k){w.length=0;G.wxk=k}
 while(w.length<n)w.push({x:rnd(W),y:rnd(H),s:rnd(.5,1.4),p:rnd(TAU)});
 const cx=G.cam.x-(G.pcx??G.cam.x),cy=G.cam.y-(G.pcy??G.cam.y);G.pcx=G.cam.x;G.pcy=G.cam.y;
 for(const p of w){p.p+=.04;let vx=0,vy=0;if(k==='leaves'||k==='petals'){vx=.6*p.s;vy=.35*p.s+Math.sin(p.p*2)*.3}else if(k==='snow'){vx=Math.sin(p.p)*.25;vy=.5*p.s}else if(k==='blizzard'){vx=-2.6*p.s;vy=1.1*p.s}else if(k==='ash'){vx=Math.sin(p.p)*.2;vy=-.35*p.s}else if(k==='rain'||k==='storm'){vx=-1.2;vy=5*p.s}else if(k==='dust'){vx=2.2*p.s;vy=Math.sin(p.p)*.2}else{vx=Math.sin(p.p)*.25;vy=Math.cos(p.p*.7)*.2}
  p.x=((p.x+vx-cx)%W+W)%W;p.y=((p.y+vy-cy)%H+H)%H}
 if(k==='storm'&&chance(.004)){G.flash=8;Snd.fx('thunder')}}
function drawWeather(g){const k=G.wxk;for(const p of G.wx){const x=p.x|0,y=p.y|0;
  if(k==='leaves'){g.fillStyle=p.s>1?'#8cc850':'#4a9a50';g.fillRect(x,y,2+(p.p%2|0),1);g.fillRect(x+1,y+1,1,1)}else if(k==='petals'){g.fillStyle=p.s>1?'#fcb43c':'#e06a28';g.fillRect(x,y,2,1);g.fillRect(x+1,y+1,1,1)}
  else if(k==='snow'||k==='blizzard'){g.fillStyle=p.s>1?'#fff':'#c8dcf0';const q=p.s>1.1?2:1;g.fillRect(x,y,k==='blizzard'?q+2:q,q)}else if(k==='ash'){g.fillStyle=p.s>1?'#fc9c30':'#705458';g.fillRect(x,y,1,p.s>1?1:2)}
  else if(k==='rain'||k==='storm'){g.fillStyle='rgba(180,214,248,.55)';g.fillRect(x,y,1,4);g.fillRect(x-1,y+4,1,3)}else if(k==='dust'){g.fillStyle='rgba(250,222,160,.5)';g.fillRect(x,y,3+(p.s*3|0),1)}
  else if(k==='spores'){g.fillStyle=Math.sin(p.p*3)>0?'#b884d8':'#7e5aa8';g.fillRect(x,y,2,2)}else if(k==='flies'){const a=Math.sin(p.p*2+p.s*9);if(a>0){g.fillStyle='#fcf49c';g.fillRect(x,y,1,1);if(a>.6){g.fillStyle='rgba(252,244,156,.4)';g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}}}}}
// ---------- drawing ----------
const LIGHTS={};
function lightSprite(r){r=fl(r);if(LIGHTS[r])return LIGHTS[r];const c=mkCanvas(r*2,r*2),im=c.g.createImageData(r*2,r*2);for(let y=0;y<r*2;y++)for(let x=0;x<r*2;x++){const d=hyp(x-r+.5,y-r+.5)/r;let a=d<.5?1:d<.74?.72:d<1?.36:0;const q=d+bay(x,y)*.12;a=q<.5?1:q<.74?.7:q<.96?.34:0;im.data[(y*r*2+x)*4+3]=a*255}c.g.putImageData(im,0,0);return LIGHTS[r]=c}
const darkCv=mkCanvas(480,320);
const spr=(g,s,x,y)=>g.drawImage(s,Math.round(x-s.width/2),Math.round(y-s.height));
function shadow(g,x,y,w=10){g.fillStyle='rgba(24,12,40,.32)';x=Math.round(x);y=Math.round(y);g.fillRect(x-w/2+1,y-2,w-2,1);g.fillRect(x-w/2,y-1,w,2);g.fillRect(x-w/2+1,y+1,w-2,1)}
let iceTile=null;
// is the hero mostly covered by this piece of scenery? Six points on him against the picture itself
const SOLIDPX=new WeakMap(),pxOf=s=>{let a=SOLIDPX.get(s);if(!a){const c=mkCanvas(s.width,s.height);c.g.drawImage(s,0,0);a=c.g.getImageData(0,0,s.width,s.height).data;SOLIDPX.set(s,a)}return a};
function buriedIn(p){const s=p.s,w=s.width,h=s.height,L=P.x-p.x+w/2,U=P.y-P.z-p.y+h;if(L<-6||L>w+6||U<4||U>h+20)return false;const a=pxOf(s);let c=0;for(const dy of[4,12,20])for(const dx of[-4,4]){const x=Math.round(L+dx),y=Math.round(U-dy);if(x>=0&&y>=0&&x<w&&y<h&&a[(y*w+x)*4+3]>40)c++}return c>3}
const HEDGEK={forest:'forest',autumn:'autumn',swamp:'willow',grave:'willow'},hedgeN=(m,k,x,y)=>(y>0&&m.obj[k-m.w]===OB.HEDGE?1:0)|(x<m.w-1&&m.obj[k+1]===OB.HEDGE?2:0)|(y<m.h-1&&m.obj[k+m.w]===OB.HEDGE?4:0)|(x>0&&m.obj[k-1]===OB.HEDGE?8:0);
function drawWorld(g){
 const m=G.map;let sx=0,sy=0;if(G.shake>0){sx=rint(-1,1)*Math.min(3,G.shake/4);sy=rint(-1,1)*Math.min(3,G.shake/4)}
 const cx=Math.round(G.cam.x+sx),cy=Math.round(G.cam.y+sy);g.fillStyle=m.theme?css(TH[m.theme].top[0]):'#1c1428';g.fillRect(0,0,W,H);for(let j=Math.max(0,fl(cy/CH));j*CH<cy+H&&j*CH<m.h*T;j++)for(let i=Math.max(0,fl(cx/CH));i*CH<cx+W&&i*CH<m.w*T;i++){const c=chunk(m,i,j,true);if(c)g.drawImage(c,i*CH-cx,j*CH-cy)}
 const x0=Math.max(0,fl(cx/T)-1),x1=Math.min(m.w-1,fl((cx+W)/T)+1),y0=Math.max(0,fl(cy/T)-1),y1=Math.min(m.h-1,fl((cy+H)/T)+2);
 const list=[],gp=GP[m.pal]||GP[CVG[m.theme]]||GP.meadow;
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){const k=ty*m.w+tx,t=m.ter[k],o=m.obj[k],X=tx*T-cx,Y=ty*T-cy;
  if(t===TR.WATER||t===TR.LAVA||t===TR.SHALLOW){if(G.frozen.has(k)){if(!iceTile)iceTile=pix(16,16,p=>{for(let y=0;y<16;y++)for(let x=0;x<16;x++)p.set(x,y,x===0||y===0?ICER[3]:x===15||y===15?ICER[0]:groundCol(TR.ICE,x*2,y*2,gp,m))}).cv();const q=G.frozen.get(k);if(q>90||fl(q/6)%2)g.drawImage(iceTile,X,Y)}
   else{const h=hash2(tx,ty,31),ph=(G.t*.012+h*7)%3;if(h<.5&&ph<1){const w=2+fl(Math.sin(ph*PI)*6);g.fillStyle=t===TR.LAVA?'#fcd858':m.swamp?'#94c49c':'#8cd8f8';g.fillRect(X+3+fl(h*8),Y+3+fl(h*18),w,1);g.fillRect(X+5+fl(h*8),Y+4+fl(h*18),Math.max(1,w-3),1)}}}
  if(m.rail&&m.rail.has(k))drawRail(g,m,k,tx,ty,X,Y);
  if(G.fires.has(k))list.push([ty*T+15,()=>spr(g,sm('flame',fl(G.t/5)%4),X+8,Y+15)]);
  if(!o&&m.grate&&m.grate.has(k))g.drawImage(sm('grate'),X,Y);
  if(o){const by=ty*T+15;
   if(o===OB.TALL)list.push([by-3,()=>{const st=P.z<2&&Math.abs(P.x-tx*T-8)<12&&Math.abs(P.y-by)<9;g.drawImage(sm('tall',fl(hash2(tx,ty,12)*4),gp.g),X-2+fl(hash2(tx,ty,13)*3)-1+(st&&P.moving?(fl(G.t/4)%2)*2-1:0),Y-4+fl(hash2(tx,ty,14)*3))}]);
   else if(o===OB.BUSH)list.push([by,()=>{g.globalAlpha=.3;g.fillStyle='#141c48';g.fillRect(X+5,Y+14,16,2);g.fillRect(X+7,Y+16,12,1);g.globalAlpha=1;spr(g,sm('bush',m.pal==='autumn'?'autumn':m.pal==='swamp'?'willow':m.pal==='forest'?'forest':''),X+8,Y+17)}]);
   else if(o===OB.ROCK)list.push([by,()=>spr(g,sm('rock',m.pal==='desert'?'sand':m.pal==='volcano'?'ash':''),X+8,Y+17)]);
   else if(o===OB.POT)list.push([by,()=>spr(g,sm('pot',potKind(m,k)||(m.theme==='ice'?'ice':m.theme==='tide'?'tide':'')),X+8,Y+16)]);
   else if(o===OB.WEB)list.push([by,()=>g.drawImage(sm('web'),X,Y)]);else if(o===OB.ICEW)list.push([by,()=>g.drawImage(sm('icewall'),X,Y-8)]);
   else if(o===OB.FALL)list.push([by,()=>g.drawImage(sm('icefall'),X,Y-14)]);else if(o===OB.SPOUT)list.push([by,()=>g.drawImage(sm('spout',fl(G.t/6+(k%7)*3)%4),X-1,Y-9)]);else if(o===OB.HEDGE)list.push([by,()=>g.drawImage(prop('hedge',hedgeN(m,k,tx,ty),fl(hash2(tx,ty,9)*4),HEDGEK[m.pal]||'oak'),X,Y-8)]);else if(o===OB.CRACK)g.drawImage(sm('crackwall',m.theme||''),X,Y);
   else if(o===OB.BOULD&&m.crag&&m.crag.has(k))list.push([by,()=>spr(g,sm('crag',m.pal==='desert'?'sand':m.pal==='volcano'?'ash':''),X+8,Y+18)]);else if(o===OB.BOULD){const lx=tx%2===0&&ty%2===0;if(lx)list.push([by+16,()=>spr(g,sm('boulder',m.pal==='desert'?'sand':m.pal==='volcano'?'ash':''),X+16,Y+33)])}}}
 const near_=[];for(let bj=fl((cy-20)/256);bj<=fl((cy+H+270)/256);bj++)for(let bi=fl((cx-250)/256);bi<=fl((cx+W+250)/256);bi++){const b=m.buckets.get(bj*4096+bi);if(b)near_.push(...b)}
 for(const p of near_){const s=p.s;if(p.x+s.width/2<cx||p.x-s.width/2>cx+W||p.y<cy||p.y-s.height>cy+H)continue;const inDoor=p.door&&P.y<p.y&&P.y>p.y-18&&Math.abs(P.x-p.x)<10,bur=!p.tree&&!inDoor&&P.y<p.y-1&&buriedIn(p);p.fa=(p.fa??1)+((bur?.5:1)-(p.fa??1))*.2;
  list.push([p.air?p.y+260:inDoor?Math.min(p.y-1,P.y-.5):p.y-1,()=>{if(p.tree)shadow(g,p.x-cx,p.y-cy-3,24);
   const hide=p.tree&&P.y<p.y-10&&P.y>p.y-s.height+6&&Math.abs(P.x-p.x)<s.width/2-8;if(hide)g.globalAlpha=.55;else if(p.fa<.98)g.globalAlpha=p.fa;spr(g,s,p.x-cx,p.y-cy+1);g.globalAlpha=1;if(p.over)p.over(g,Math.round(p.x-cx),Math.round(p.y-cy),p);if(p.n==='mill')spr(g,prop('sails',F('e:amberdowns:'+MILLK)?fl(G.t/6)%8:2),p.x-cx,p.y-cy-54);if(p.lit&&p.lit()){const q=.24+Math.sin(G.t*.08+p.x)*.05;g.globalAlpha=q;g.fillStyle='#fcd468';for(const[r,h]of[[13,7],[10,11],[6,14]])g.fillRect(Math.round(p.x-cx-r),Math.round(p.y-cy-28-h/2),r*2,h);g.globalAlpha=1}else if(p.lit){g.globalAlpha=.55;g.fillStyle='#3c3450';g.fillRect(Math.round(p.x-cx-3),Math.round(p.y-cy-34),6,9);g.globalAlpha=1}}])}
 const vis=e=>e.wide&&G.room&&e.rid===G.room.id?true:e instanceof Flow||e instanceof Stream?e.x0+e.w>cx&&e.x0<cx+W&&e.y0+e.h>cy&&e.y0<cy+H:e.x>cx-60&&e.x<cx+W+60&&e.y>cy-20&&e.y<cy+H+90;
 for(const e of G.ents){if(e.dead||e.hidden||!vis(e))continue;if(e.flat)e.draw(g,cx,cy);else list.push([(e.sortY??e.y),()=>e.draw(g,cx,cy)])}
 if(!P.hidden)list.push([P.y+(P.z>10?14:0),()=>P.draw(g,cx,cy)]);
 for(const p of G.parts){const f=()=>{g.fillStyle=p.c;if(p.r){const r=Math.max(1,Math.round(p.r*(1-p.t/p.life*.6)));g.fillRect(Math.round(p.x-cx)-r,Math.round(p.y-cy)-r+1,r*2,r*2-2);g.fillRect(Math.round(p.x-cx)-r+1,Math.round(p.y-cy)-r,r*2-2,r*2)}else{const q=p.t>p.life*.7?1:p.s;g.fillRect(Math.round(p.x-cx),Math.round(p.y-cy),q,q)}};list.push([p.y+12,f])}
 for(const c of G.crit)list.push([c.y+(c.fly?20:0),()=>drawCritter(g,c,cx,cy)]);
 if(!m.theme)groundFx(g,cx,cy,near_);
 list.sort((a,b)=>a[0]-b[0]);for(const l of list)l[1]();
 for(const e of G.ents)if(!e.dead&&e.over)e.over(g,cx,cy);
 if(!m.theme){drawClouds(g,cx,cy)}
 // colour mood and darkness
 const tint=typeof m.def.tint==='function'?m.def.tint():m.def.tint;if(tint){g.globalCompositeOperation='multiply';g.fillStyle=tint;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
 if(!tint)drawHour(g,cx,cy,near_);const base=G.room&&G.room.def&&G.room.def.dark!==undefined?G.room.def.dark:m.theme?TH[m.theme].dark:(typeof m.def.dark==='function'?m.def.dark():m.def.dark||0);G.dark+=(base-G.dark)*.08;
 if(G.dark>.02){const d=darkCv.g;d.globalCompositeOperation='source-over';d.clearRect(0,0,W,H);d.fillStyle='rgba(12,6,32,'+G.dark.toFixed(3)+')';d.fillRect(0,0,W,H);d.globalCompositeOperation='destination-out';const L=(x,y,r)=>{r+=Math.sin(G.t*.15+x)*1.2;if(x>cx-r&&x<cx+W+r&&y>cy-r&&y<cy+H+r)d.drawImage(lightSprite(r),Math.round(x-cx-fl(r)),Math.round(y-cy-fl(r)))};
  L(P.x,P.y-8,G.dark>.7?34:52);for(const e of G.ents)if(!e.dead&&!e.hidden&&e.light)L(e.x,e.y-8,e.light);for(const p of near_)if(p.light&&!(p.lit&&!p.lit()))L(p.x,p.y-24,p.light);for(const k of G.fires.keys())L((k%m.w)*T+8,fl(k/m.w)*T+8,26);g.drawImage(darkCv,0,0)}
 drawWeather(g);if(G.flash>0){g.fillStyle='rgba(255,255,255,'+Math.min(.8,G.flash/10)+')';g.fillRect(0,0,W,H);G.flash--}
}

// quiet effects of whatever charms you wear
let stillT=0,twigT=0;
function charmStep(){if(P.moving||P.st!=='idle'&&P.st!=='walk')stillT=0;else stillT++;if(worn('heron')&&stillT>150&&stillT%50===0&&S.hp<S.maxhp){P.heal(1);Snd.fx('heart');burst(P.x,P.y-8,4,PAL.blue,{up:1})}
 if(worn('twig')&&--twigT<=0){twigT=40;const e=G.ents.find(e=>!e.dead&&((e instanceof Chest&&!e.opened&&e.shown)||(e instanceof Leaves)||(e instanceof Hole&&e.hidden)||(e instanceof Static&&!e.hidden&&/stamp|pie|charm/.test(e.s.it)))&&near(e,P,120)&&(!G.map.theme||e.rid===G.room.id));if(e){const d=hyp(e.x-P.x,e.y-P.y);twigT=Math.round(14+d*.45);Snd.sw&&Snd.ctx&&Snd.sw('sine',1500-d*5,1700-d*5,.05,.07);for(let i=0;i<3;i++)part({x:P.x+rnd(-3,3),y:P.y-34,vx:(e.x-P.x)/d*rnd(.5,1.4),vy:(e.y-P.y)/d*rnd(.5,1.4)-.2,life:20,c:'#fce088',s:2})}}}
