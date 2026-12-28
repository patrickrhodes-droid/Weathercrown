'use strict';
// ---------- the big pictures: a toolkit for buildings and landmarks far larger than a tile ----------
const tone=(r,v,x,y,d=.4)=>r[clamp(Math.floor(v*r.length+bay(x,y)*d),0,r.length-1)];
const ramp=(a,n=7)=>{const o=[];for(let i=0;i<n;i++){const t=i/(n-1)*(a.length-1),k=Math.min(a.length-2,fl(t));o.push(mix(a[k],a[k+1],t-k))}return o};
// surfaces: each gives a little lighter or darker than the light falling on it
const BR=(bw=12,bh=7,s=3)=>(x,y)=>{const row=fl(y/bh),bx=x+(row&1)*(bw>>1)+fl(hash2(row,s,9)*3),c=fl(bx/bw),qx=bx-c*bw,qy=y-row*bh;if(qy===bh-1||qx===bw-1)return-.26;const h=hash2(c,row,s);let v=(h-.5)*.2;if(qy===0)v+=.13;if(qx===0)v+=.05;if(qy===bh-2)v-=.06;if(h>.9&&hash2(x,y,s)>.72)v-=.12;return v};
const SHG=(rw=8,rh=5,s=5)=>(x,y)=>{const row=fl(y/rh),bx=x+(row&1)*(rw>>1),c=fl(bx/rw),qx=bx-c*rw,qy=y-row*rh;if(qy===rh-1||qy===rh-2&&(qx===0||qx===rw-1))return-.24;const h=hash2(c,row,s);let v=(h-.5)*.2;if(qy===0)v+=.12;return v};
const PLK=(pw=6,s=2,v0)=>v0?(x,y)=>{const c=fl(x/pw),q=x-c*pw;if(q===pw-1)return-.24;return(hash2(c,1,s)-.5)*.16+(q===0?.08:0)+(Math.sin(y*.35+hash2(c,3,s)*20+Math.sin(x*1.3))>.86?-.1:0)}:(x,y)=>{const r=fl(y/pw),q=y-r*pw;if(q===pw-1)return-.26;return(hash2(r,1,s)-.5)*.16+(q===0?.12:q===pw-2?-.08:0)+(Math.sin(x*.22+hash2(r,3,s)*20+Math.sin(y*1.7))>.88?-.1:0)}; // boards: across, or upright with v0
const LOG=(lh=7,s=4)=>(x,y)=>{const r=fl(y/lh),q=y-r*lh;return q===lh-1?-.34:[.1,.16,.06,-.04,-.12,-.2,-.24][Math.min(6,q)]+(Math.sin(x*.16+r*5)>.93?-.12:0)};
const ROCKY=(s=5)=>(x,y)=>(vnoise(x/9,y/7,s)-.5)*.5+(vnoise(x/3.2,y/2.6,s+1)-.5)*.3;
const FLAT_=()=>0;
// a wall: tex under a light that depends on how far across (u) and down (t) you are
function wall(p,x,y,w,h,r,tex=FLAT_,L=.56,clip){for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(clip&&!clip(x+i,y+j))continue;const l=typeof L==='function'?L(i/w,j/h):L;p.set(x+i,y+j,tone(r,l+tex(x+i,y+j),x+i,y+j))}return p}
const roundL=u=>.2+.62*Math.max(0,Math.cos((u-.28)*1.95));
function drum(p,x,y,w,h,r,tex=BR(),o={}){const cv=o.curve??3;for(let j=0;j<h+cv;j++)for(let i=0;i<w;i++){const u=(i+.5)/w,b=cv*Math.sqrt(1-(2*u-1)**2);if(j>h+b||j<b*(o.top??0))continue;p.set(x+i,y+j,tone(r,roundL(u)*(o.lit??1)+tex(x+i+Math.round((u-.5)*w*.25),Math.round(y+j-b)),x+i,y+j))}return p}
function cone(p,cx,by,w,h,r,tex=SHG(),o={}){const fl_=o.flare??1.25;for(let j=0;j<h;j++){const t=(j+1)/h,hw=w/2*Math.pow(t,fl_)+.6;for(let x=Math.ceil(cx-hw);x<cx+hw;x++){const u=(x+.5-cx+hw)/(hw*2),b=Math.sqrt(Math.max(0,1-(2*u-1)**2))*3*t;p.set(x,by-h+j,tone(r,roundL(u)+tex(Math.round((u-.5)*w*1.1+200),Math.round(j-b+100)),x,by-h+j))}}
 for(let x=Math.ceil(cx-w/2);x<cx+w/2;x++){const u=(x+.5-cx+w/2)/w,b=Math.round(Math.sqrt(Math.max(0,1-(2*u-1)**2))*3);p.set(x,by+b-1,r[0]);for(let k=0;k<b-1;k++)p.set(x,by+k,tone(r,roundL(u)-.1,x,by+k))}return p}
function crenel(p,x,y,w,r,o={}){const s=o.s||8,h=o.h||6;for(let i=0;i<w;i++){const up=(i%s)<s*.58;const c=tone(r,.62+((i%s)===0?.12:0),x+i,y);if(up)for(let j=0;j<h;j++)p.set(x+i,y-h+j,j===0?r[r.length-1]:c);p.set(x+i,y,r[r.length-2]);p.set(x+i,y+1,r[2]);p.set(x+i,y+2,r[1])}return p}
const GLOW=R('c8641c f0a030 fcd060 fff4b0'),NIGHT=R('1c2448 2c3c6c 48649c 88b0d8');
function win(p,x,y,w,h,o={}){const g=o.g||GLOW,f=o.f||PAL.slate[0],arch=o.arch??1,cx=x+w/2-.5,rr=w/2;const inn=(X,Y)=>{if(X<x||X>=x+w||Y<y||Y>=y+h)return false;if(!arch)return true;if(Y>=y+rr*arch)return true;const dx=(X-cx)/rr,dy=(Y-(y+rr*arch))/(rr*arch);return dx*dx+dy*dy<=1.08};
 for(let Y=y-1;Y<=y+h;Y++)for(let X=x-1;X<=x+w;X++){if(inn(X,Y))p.set(X,Y,tone(g,.95-(Y-y)/h*.7,X,Y));else if(inn(X-1,Y)||inn(X+1,Y)||inn(X,Y+1)||inn(X,Y-1))p.set(X,Y,f)}
 if(o.bars!==0){if(w>4)for(let Y=y;Y<y+h;Y++)if(inn(fl(cx+.5),Y))p.set(fl(cx+.5),Y,f);for(let Y=y+(o.bar||5);Y<y+h-1;Y+=(o.bar||5))for(let X=x;X<x+w;X++)if(inn(X,Y))p.set(X,Y,f)}if(o.sill){p.rect(x-2,y+h,w+4,2,o.sill);p.rect(x-2,y+h,w+4,1,mix(o.sill,'#ffffff',.3))}return p}
// an open arch with stone round it. returns nothing; the way in is dark
function arch(p,cx,by,w,h,r,o={}){const R1=w/2,th=o.th||5;for(let Y=by-h-th;Y<by;Y++)for(let X=Math.ceil(cx-R1-th);X<cx+R1+th;X++){const dy=Y-(by-h+R1),dx=X+.5-cx,ins=(q)=>dy>0?Math.abs(dx)<q:hyp(dx,dy)<q;if(ins(R1))p.set(X,Y,o.in?(typeof o.in==='function'?o.in(X,Y):o.in):INK);else if(ins(R1+th)){const a=dy>0?Y*.9:(Math.atan2(dy,dx)+PI)*(R1+th)*.62,k=((a%7)+7)%7;p.set(X,Y,k<1?r[0]:tone(r,.6-(dx/(R1+th))*.18+(ins(R1+1)?-.3:0)+(k<2?.12:0),X,Y))}}if(o.key){p.poly([[cx-4,by-h-th-2],[cx+4,by-h-th-2],[cx+3,by-h+2],[cx-3,by-h+2]],r[r.length-2]);p.rect(cx-3,by-h-th-2,7,1,r[r.length-1])}return p}
function gable(p,x,y,w,h,r,tex,L=.56,over=5,trim){for(let j=0;j<h;j++){const hw=(j+1)/h*(w/2+over);for(let X=Math.ceil(x+w/2-hw);X<x+w/2+hw;X++){const e=Math.abs(X+.5-(x+w/2))>hw-3.2;p.set(X,y+j,e&&trim?trim[X<x+w/2?2:1]:tone(r,L+tex(X,y+j),X,y+j))}}return p}
// a slab of roof seen from the front, with a ridge
function roof(p,x,y,w,h,r,tex=SHG(),o={}){const in_=o.in_??8,ov=o.ov??5;for(let j=0;j<h;j++){const t=j/h,a=x+in_*(1-t)-ov*t,b=x+w-in_*(1-t)+ov*t;for(let X=Math.round(a);X<b;X++){const u=(X-a)/(b-a);p.set(X,y+j,tone(r,(o.L??.6)-u*.2-(j<2?-.25:0)-(1-t)*.04+tex(X,y+j+100),X,y+j))}}for(let X=Math.round(x+in_);X<x+w-in_;X++){p.set(X,y-1,r[r.length-1]);p.set(X,y,r[r.length-2]);p.set(X,y+1,r[2])}p.rect(x-ov,y+h,w+ov*2,2,r[0]);return p}
const banner=(p,x,y,w,h,r,f)=>{p.rect(x-1,y-1,w+2,2,PAL.brass[2]);for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(j>h-1-Math.abs(i+.5-w/2)*0-(Math.abs(i+.5-w/2)<w*.25?(w*.25-Math.abs(i+.5-w/2))*1.6:0))continue;const q=Math.sin(i*.9+j*.12);p.set(x+i,y+j+1,i===0||i===w-1?PAL.brass[2]:r[q>.5?3:q>-.6?2:1])}if(f)f(p,x+w/2,y+h*.42)};
const crownMark=(p,x,y,c=PAL.brass)=>{x=Math.round(x)-4;y=Math.round(y)-3;p.art(x,y,['a...a...a','aa.aaa.aa','aabaaabaa','aaaaaaaaa','bbbbbbbbb','ccccccccc'],{a:c[3],b:c[2],c:c[1]})};
const post2x=(p,x,y,h,c)=>{p.rect(x,y,3,h,c[1]);p.rect(x,y,1,h,c[3]);p.rect(x+2,y,1,h,c[0])};
// clumps of leaves lit as one crown
function crown(p,cx,cy,rx,ry,c,n,s=3,q=[9,15]){const rr=RNG(s),L=[];for(let i=0;i<n;i++){const a=rr()*TAU,k=Math.sqrt(rr())*.9;L.push([cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k,q[0]+rr()*(q[1]-q[0])])}L.sort((a,b)=>(a[1]+a[0]*.2)-(b[1]+b[0]*.2));const C6=ramp(c,6);
 for(let i=L.length-1;i>=0;i--){}for(const[x,y,z]of L.reverse()){const u=(x-cx)/rx,v=(y-cy)/ry,g=.5-u*.2-v*.32;for(let Y=fl(y-z*.85);Y<=y+z*.85;Y++)for(let X=fl(x-z);X<=x+z;X++){const dx=(X+.5-x)/z,dy=(Y+.5-y)/(z*.85),d=dx*dx+dy*dy;if(d>1||d>.72&&hash2(X>>1,Y>>1,s)>.62)continue;const l=g-dx*.2-dy*.34+(hash2(X>>1,Y>>1,s+3)-.5)*.2;p.set(X,Y,C6[clamp(fl(l*6),0,5)])}}return p}
const ivy=(p,x,y,w,h,s=2,c=PAL.leaf)=>{const rr=RNG(s);for(let i=0;i<w*h*.14;i++){const t=rr(),X=x+rr()*w,Y=y+t*t*h;if(!p.get(Math.round(X),Math.round(Y)))continue;p.rect(X,Y,2,2,c[rr()>.75?3:rr()>.4?2:1]);p.set(X+1,Y+1,c[0])}};
const icicles=(p,x,y,w,s=1,c=PAL.ice)=>{for(let i=0;i<w;i+=3){const h=3+fl(hash2(x+i,y,s)*8);for(let j=0;j<h;j++){p.set(x+i,y+j,c[3]);if(j<h*.6)p.set(x+i+1,y+j,c[2])}}};
const snowCap=(p,x,y,w,h=4,s=1)=>{for(let i=0;i<w;i++){const k=h+Math.sin(i*.5+s)*1.3+hash2((x+i)>>1,y,s)*1.6;for(let j=0;j<k;j++)p.set(x+i,y+j-1,j<1?C('#ffffff'):j>k-1.6?C('#9cb8dc'):C('#e8f2fc'))}};
const flameP=(p,x,y,s=1,c=PAL.fire)=>{p.poly([[x-3*s,y],[x-3.6*s,y-3*s],[x-1.6*s,y-5*s],[x-.4*s,y-9*s],[x+1.2*s,y-5*s],[x+3.4*s,y-4*s],[x+3*s,y]],c[2]);p.poly([[x-1.6*s,y],[x-1.8*s,y-2.6*s],[x,y-5*s],[x+1.6*s,y-2*s],[x+1.4*s,y]],c[3])};
// what the big props stand on: w,h in tiles, and what is drawn over them every frame
const BIGP={castle:{w:29,h:8,ow:15},bigtree:{w:17,h:5,ow:11},gate_ice:{w:15,h:5,ow:7},gate_mine:{w:15,h:4,ow:7},gate_tide:{w:15,h:4,ow:7},gate_tomb:{w:15,h:4,ow:7},gate_sky:{w:13,h:3,ow:7},gate_crypt:{w:9,h:4,ow:5}};
// which big picture a small word on the map really means
const bigName=(m,n,a)=>n==='gate'?'gate_'+(m.id==='cloudtops'?'sky':m.id==='cindertor'?'mine':m.id==='sunscar'?'tomb':m.id==='rimefell'?'ice':m.id==='gullhaven'?'tide':a.k||''):n==='crypt'?'gate_crypt':n==='house'&&a.to&&BIGP['home:'+a.to]?'home:'+a.to:n;
// ================= THE CASTLE =================
const CST=R('241f3c 3a3458 544d78 716a98 928bb4 b8b2d0 dedaea'),CRF=R('141c4c 20307c 2f4ca4 4a72cc 78a4ec b0d0fc'),CTR=R('5a3408 8c5814 c48824 ecc04c fff0a0');
PROP.castle=()=>pix(464,222,p=>{const by=218,B=BR(13,7,3),B2=BR(11,6,8),dk=CST.slice(0,6);
 const tw=(cx,w,top,h,rh,o={})=>{drum(p,cx-w/2,top,w,h,o.r||CST,o.t||B,{curve:3,lit:o.lit});const y=top;p.rect(cx-w/2-3,y-3,w+6,3,CST[1]);for(let i=0;i<w+6;i+=5)p.rect(cx-w/2-3+i,y,3,3,CST[1]);wall(p,cx-w/2-3,y-9,w+6,7,CST,FLAT_,u=>roundL(u)+.04);crenel(p,cx-w/2-3,y-9,w+6,CST,{s:7,h:5});cone(p,cx,y-10,w+8,rh,CRF,SHG(7,5,o.s||4),{flare:1.12});p.rect(cx-1,y-10-rh-12,2,13,CTR[2]);p.ell(cx,y-11-rh,2.6,2.6,CTR);};
 // furthest back: the high keep, with the great gold vane on it
 tw(150,30,84,60,40,{lit:.84,s:2});tw(314,30,84,60,40,{lit:.84,s:3});
 wall(p,170,70,124,90,CST,B2,u=>.46-u*.08);crenel(p,170,70,124,CST);
 for(let i=0;i<5;i++)win(p,182+i*24,84,8,16,{f:CST[0],sill:CST[4]});
 drum(p,204,66,56,70,CST,B,{curve:4});p.rect(199,63,66,4,CST[1]);wall(p,199,55,66,9,CST,FLAT_,u=>roundL(u));crenel(p,199,55,66,CST,{s:8,h:6});cone(p,232,54,66,46,CRF,SHG(8,5,6),{flare:1.1});
 for(let k=0;k<4;k++){const q=(k-1.5)*13;p.poly([[232+q-3,46],[232+q+3,46],[232+q,38]],CRF[1]);p.rect(232+q-2,44,4,4,GLOW[2])}
 // the great gold cock on the very top, who has never once been wrong
 p.rect(231,1,2,12,CTR[2]);p.line(224,8,240,8,CTR[3]);p.poly([[225,2],[229,6],[234,5],[237,0],[239,3],[236,8],[229,9],[226,7]],(x,y)=>CTR[y<4?4:3]);p.set(237,1,INK);p.rect(238,2,2,1,PAL.red[2]);p.poly([[236,0],[238,0],[237,-2]],PAL.red[2]);
 // the clock
 p.ell(232,84,14,14,CTR);p.ell(232,84,11.5,11.5,PAL.cream[3]);p.ell(232,84,11.5,11.5,[PAL.cream[1],PAL.cream[2],PAL.cream[3],PAL.cream[3]]);for(let i=0;i<12;i++){const a=i*PI/6;p.rect(231.5+Math.cos(a)*9.4,83.5+Math.sin(a)*9.4,i%3?1:2,i%3?1:2,INK)}p.line(232,84,232,77,INK,2);p.line(232,84,238,86,INK,2);p.rect(231,83,3,3,PAL.red[2]);
 // the great hall across the middle
 wall(p,96,122,272,80,CST,B,u=>.6-u*.12);roof(p,96,98,272,26,CRF,SHG(8,5,6),{in_:6,ov:3});for(let x=108;x<360;x+=18){p.rect(x,97,2,27,CRF[1]);p.rect(x,97,1,27,CRF[4])}
 for(const x of[112,140,324,352]){p.rect(x-5,124,3,70,CST[1]);wall(p,x-9,128,8,74,CST,B2,.72);p.poly([[x-9,128],[x-1,128],[x-5,119]],CST[5]);}
 for(const x of[120,132,332,344])win(p,x-3,136,8,26,{f:CST[0],sill:CTR[2],bar:6});
 // the gable over the gate with the rose window
 gable(p,182,100,100,38,CST,B,.62,6,CTR.slice(1));wall(p,186,137,92,70,CST,B,.62);
 for(let r=0;r<TAU;r+=.02)for(let q=0;q<16;q+=.6){const x=232+Math.cos(r)*q,y=133+Math.sin(r)*q,s=fl(r/TAU*12),k=q<4?CTR[4]:q>14.6?CTR[2]:Math.abs(((r/TAU*12)%1)-.5)>.44||Math.abs(q-9)<.7?CTR[1]:[PAL.red,PAL.blue,PAL.mustard,PAL.teal][(s+(q>9?2:0))%4][q>9?2:3];p.set(x,y,k)}
 // the gate itself, between two round towers
 arch(p,232,by,40,54,CST.slice(1),{th:7,key:1,in:(x,y)=>{const q=(x-212)%8;return y<by-46&&(q===0||(y%7)===0)?PAL.steel[1]:q===7?PAL.brown[0]:q===0?PAL.brown[2]:PAL.brown[1]}});for(const y of[by-34,by-12]){p.rect(212,y,41,3,PAL.steel[1]);p.rect(212,y,41,1,PAL.steel[2]);for(let x=214;x<252;x+=6)p.set(x,y+1,PAL.steel[3])}p.rect(231,by-40,2,40,INK);p.ell(227,by-22,2,2.6,CTR);p.ell(237,by-22,2,2.6,CTR);
 tw(190,36,128,88,46,{s:7});tw(274,36,128,88,46,{s:8});
 for(const x of[190,274]){banner(p,x-8,138,16,40,PAL.red,(q,a,b)=>crownMark(q,a,b));win(p,x-3,186,7,13,{f:CST[0]})}
 // the curtain wall and the four corner towers
 for(const[x,w]of[[40,134],[290,134]]){wall(p,x,164,w,54,CST,B,u=>.62-u*.06);crenel(p,x,164,w,CST,{s:9,h:7});for(let i=0;i<w-20;i+=26){win(p,x+16+i,180,5,14,{f:CST[0],g:NIGHT,bars:0});p.rect(x+14+i,195,9,1,CST[5])}p.rect(x,204,w,2,CST[1]);p.rect(x,206,w,1,CST[5])}
 tw(26,40,128,88,50,{s:11});tw(438,40,128,88,50,{s:12});tw(98,32,146,70,42,{s:13});tw(366,32,146,70,42,{s:14});
 for(const x of[26,438]){for(const y of[142,166])win(p,x-3,y,7,14,{f:CST[0],sill:CST[5]});}for(const x of[98,366])banner(p,x-6,156,12,30,PAL.blue,(q,a,b)=>q.ell(a,b,3,3,CTR));
 // green things that have had three hundred years to climb
 ivy(p,44,168,40,44,4);ivy(p,392,166,34,48,9);ivy(p,10,150,14,60,6);ivy(p,150,150,14,50,7);
 for(let x=2;x<462;x++){const k=hash2(x>>2,1,3);p.set(x,by,CST[0]);if(k>.4)p.set(x,by-1,CST[1])}
 // braziers either side of the door
 for(const x of[164,300]){p.rect(x-1,by-16,3,16,PAL.slate[0]);p.rect(x-5,by-19,11,4,PAL.slate[1]);p.rect(x-5,by-19,11,1,PAL.slate[3]);flameP(p,x,by-19,1)}
 p.outline(INK)});
