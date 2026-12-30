// ---------- what the ground remembers: footprints in the soft stuff, and everything upside down in the ponds ----------
const STEPS=[];let stepAt=null;
{const SOFT={[TR.SNOW]:'52,72,132',[TR.SAND]:'132,80,36',[TR.MUD]:'24,20,24',[TR.ASH]:'16,8,14'};
const BYPAL={snow:'52,72,132',desert:'132,80,36',volcano:'16,8,14',sky:'112,140,200'};
const wetK=k=>{const t=G.map.ter[k];return(t===TR.WATER||t===TR.SHALLOW)&&!G.frozen.has(k)};
// clip to the water cells under a thing standing on the bank, or say there are none
const clipWet=(g,x,y,w,h,cx,cy)=>{const m=G.map,x0=fl((x-w/2)/T),x1=fl((x+w/2)/T),y0=fl((y+1)/T),y1=fl((y+h)/T);let any=0;g.beginPath();for(let ty=Math.max(0,y0);ty<=Math.min(m.h-1,y1);ty++)for(let tx=Math.max(0,x0);tx<=Math.min(m.w-1,x1);tx++)if(wetK(ty*m.w+tx)){any=1;const up=ty>0&&!wetK((ty-1)*m.w+tx)?5:0;g.rect(tx*T-cx,ty*T-cy+up,T,T-up)}return any};
let tmp=null;
const flip=(g,s,x,y,w,h,cx,cy,a)=>{g.save();if(clipWet(g,x,y,w,Math.min(h,70),cx,cy)){g.clip();g.globalAlpha=a;for(let j=0;j<Math.min(h,70);j+=3){const o=Math.round(Math.sin(G.t*.07+j*.5+x)*1.1*(j/24));g.drawImage(s,0,h-j-3,w,3,Math.round(x-cx-w/2)+o,Math.round(y-cy)+j,w,3)}}g.restore()};
const near1=(x,y)=>{const m=G.map;for(const d of[8,20]){const k=fl((y+d)/T)*m.w+fl(x/T);if(k>=0&&k<m.w*m.h&&wetK(k))return true}return false};
globalThis.groundFx=function(g,cx,cy,near_){const m=G.map;
 // steps
 const st=!P.hidden&&P.z<2&&(P.riding||P.st==='walk'||P.moving);if(STEPS.map_!==m){STEPS.length=0;STEPS.map_=m;stepAt=null}
 if(st){const k=tAt(P.x,P.y-1),c=k>=0&&(SOFT[m.ter[k]]||[TR.GRASS,TR.PATH].includes(m.ter[k])&&BYPAL[m.pal]);if(!stepAt)stepAt=[P.x,P.y,0];if(hyp(P.x-stepAt[0],P.y-stepAt[1])>(P.riding?13:8)){const a=Math.atan2(P.y-stepAt[1],P.x-stepAt[0]),s=(stepAt[2]^=1)?1:-1;if(c&&!m.obj[k])STEPS.push([P.x-Math.sin(a)*s*(P.riding?3:2.2),P.y+Math.cos(a)*s*1.4,G.t,c,P.riding?1:0,Math.abs(Math.cos(a))>.7]);stepAt[0]=P.x;stepAt[1]=P.y;if(STEPS.length>90)STEPS.shift()}}
 for(const[x,y,t,c,h,hz]of STEPS){const age=G.t-t;if(age>900||x<cx-4||x>cx+W+4||y<cy-4||y>cy+H+4)continue;g.fillStyle=`rgba(${c},${(.42*(1-age/900)).toFixed(3)})`;const X=Math.round(x-cx),Y=Math.round(y-cy);if(h){g.fillRect(X-2,Y-1,4,3);g.fillStyle=`rgba(255,255,255,${(.12*(1-age/900)).toFixed(3)})`;g.fillRect(X-1,Y,2,1)}else g.fillRect(X-(hz?2:1),Y-1,hz?4:3,hz?2:3)}
 // the pond's opinion of everybody on the bank
 let n=0;for(const p of near_){if(p.air||p.y<cy-60||p.y>cy+H||p.x<cx-60||p.x>cx+W+60||!p.s||!p.s.width)continue;if(!near1(p.x,p.y)&&!near1(p.x-p.s.width*.3,p.y)&&!near1(p.x+p.s.width*.3,p.y))continue;if(++n>14)break;flip(g,p.s,p.x,p.y-1,p.s.width,p.s.height,cx,cy,.26)}
 const who=[];if(!P.hidden&&P.z<20&&!(P.plat&&P.plat.raft)&&near1(P.x,P.y))who.push(P);for(const e of G.ents)if(who.length<7&&!e.dead&&!e.hidden&&!e.flat&&(e.kind==='npc'||e.enemy||e.horse||/Goose|Horse|Crane|Sheep/.test(e.constructor.name))&&near1(e.x,e.y))who.push(e);
 if(who.length){if(!tmp)tmp=mkCanvas(80,80);for(const e of who){const z=e.z||0,t0=e.t;tmp.g.clearRect(0,0,80,80);const mk=e.n&&e.n.mark;const lx=G.bub;e.draw(tmp.g,Math.round(e.x)-40,Math.round(e.y)-70);e.t=t0;flip(g,tmp,Math.round(e.x),Math.round(e.y)-1+0*z,80,71,cx,cy,.3)}}}}
// ---------- standing about: you look round, and Vane gets bored first ----------
{let still=0,lx=0,ly=0;const BORED=()=>[...(G.map.theme&&G.map.def.dungeon?['Are we *stuck*, or are we *admiring* it?','I would have gone *left*. I always say *left*.','If you are thinking, think *louder*.','Has that wall *moved*? No. Carry on.']:['Are we lost, or are we *admiring*?','I spy, with my little eye... *weather*.','Is this a *picnic*? Nobody packed a picnic.','That cloud looks like a *goose*. They all do.','Wind is from the *west*. In case you wondered.']),'I can wait. I once waited *two hundred years*.','You have gone very *quiet*.','*Tick. Tock.* That is a clock. I am a different sort of thing.'];
const s0=stepCritters;stepCritters=function(){s0();const busy=G.lock||G.script||G.dlg||G.menu||G.boss||P.riding||P.st!=='idle'||P.z>0||Math.abs(P.x-lx)+Math.abs(P.y-ly)>.4||In.down('atk')||In.down('act')||G.stage||G.race||G.express||G.ents.some(e=>e.enemy&&!e.dead&&e.agg>0&&near(e,P,120));lx=P.x;ly=P.y;if(busy){still=0;return}still++;if(G.noArr&&!G.testArr)return;
 if(still===260||still===420){P.dir=P.dir==='left'?'right':'left'}else if(still===330||still===500)P.dir='down';if(still>=800&&(still-800)%2700===0&&F('crownfall')&&!VN&&!(G.toast)&&!G.warping&&typeof vanePop==='function'){vanePop();VN.hi=pick(BORED())}}}
