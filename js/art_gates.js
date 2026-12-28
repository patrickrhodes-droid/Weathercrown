'use strict';
// ================= THE WAYS DOWN: every great door in the valley, and no two alike =================
const shard=(p,x,by,w,h,tilt,r)=>{const tx=x+tilt,ty=by-h,R6=ramp(r,6);p.poly([[x-w/2,by],[x-w/2+tilt*.55,ty+h*.28],[tx,ty],[x+w*.12+tilt*.5,ty+h*.36],[x+w*.05,by]],(X,Y)=>tone(R6,.74+(Y-ty)/h*-.2+((X+Y)%9===0?.12:0),X,Y));p.poly([[x+w*.05,by],[x+w*.12+tilt*.5,ty+h*.36],[tx,ty],[x+w/2+tilt*.6,ty+h*.34],[x+w/2,by]],(X,Y)=>tone(R6,.42-(Y-ty)/h*.14,X,Y));p.line(tx,ty,x+w*.12+tilt*.5,ty+h*.36,r[3]);p.line(x+w*.12+tilt*.5,ty+h*.36,x+w*.05,by,r[3])};
const shield=(p,x,y,q,c,d)=>{p.ell(x,y,q+1.2,q+1.2,INK);p.ell(x,y,q,q,PAL.steel);for(let Y=-q;Y<=q;Y++)for(let X=-q;X<=q;X++)if(X*X+Y*Y<(q-1.2)**2)p.set(x+X,y+Y,(d?(X*Y>0):Math.abs(X)<1.5||Math.abs(Y)<1.5)?PAL.cream[2]:c[X+Y<0?2:1]);p.ell(x,y,1.8,1.8,PAL.brass)};
// a carved beam's head: a beast with its mouth open. dir 1 looks right
const prow=(p,x,y,s,dir,r)=>{const q=(a,b)=>[x+a*dir*s,y+b*s];p.poly([q(-3,16),q(-3,6),q(0,-2),q(6,-6),q(13,-5),q(18,-1),q(12,0),q(17,4),q(10,5),q(5,4),q(3,9),q(3,16)],(X,Y)=>tone(r,.62-(Y-y)*.014/s+((X*2+Y)%7<1?-.2:0),X,Y));p.poly([q(1,-3),q(-4,-9),q(5,-6)],r[2]);p.poly([q(5,-6),q(3,-12),q(9,-6)],r[3]);p.rect(q(9,-3)[0],q(9,-3)[1],Math.max(1,s*1.6),Math.max(1,s*1.4),PAL.fire[3]);p.line(...q(11,1),...q(16,1),INK);for(let i=0;i<3;i++)p.set(...q(12+i*1.8,1),PAL.white[3])};
const TIM=R('2a1410 4a2618 6c3c22 90582e b88048 dcae74'),NST=R('1c2848 304470 4a6698 7090c0 a0c0e4 d4e8f8');
const sm3=PAL.white;
Object.assign(PROP,{gate_ice:()=>pix(244,190,p=>{const by=186,cx=122;
 for(const[x,w,h,t]of[[26,26,120,-14],[54,24,92,-6],[218,26,128,14],[190,24,96,7],[8,16,60,-8],[238,14,66,6],[78,20,132,-8],[166,20,138,10]])shard(p,x,by,w,h,t,PAL.ice);
 // stone feet, buried in ice
 for(const s of[-1,1]){const x=cx+s*62-27;wall(p,x,96,54,90,NST,BR(14,9,4),u=>.62-u*.16);snowCap(p,x-2,95,58,5,s);for(let i=0;i<54;i++){const h=10+hash2((x+i)>>2,3,s+4)*14;for(let j=0;j<h;j++)p.set(x+i,by-1-j,tone(PAL.ice,.9-j/h*.5,x+i,by-j))}}
 // three roofs, one on top of another
 const tier=(y,w,h,b)=>{wall(p,cx-w/2+10,y+h-2,w-20,b,TIM,PLK(6,y,1),.5);for(let j=0;j<h;j++){const t=j/h,hw=w*.5*(.34+.66*Math.pow(t,1.25))+2;for(let X=Math.ceil(cx-hw);X<cx+hw;X++){const u=(X-cx+hw)/hw/2;p.set(X,y+j,tone(TIM,.62-u*.22+SHG(8,5,y)(X,y+j),X,y+j))}}
  // snow that has slid as far as it means to
  for(let j=0;j<h*.62;j++){const t=j/h,hw=w*.5*(.34+.66*Math.pow(t,1.25))+1;for(let X=Math.ceil(cx-hw);X<cx+hw;X++){const lim=h*(.42+.16*Math.sin(X*.21+y)+.1*hash2(X>>1,y,3));if(j<lim)p.set(X,y+j,tone(sm3,.95-(X-cx+hw)/hw*.22-(j>lim-2?.3:0),X,y+j))}}p.rect(cx-w/2-2,y+h-2,w+4,3,TIM[1]);p.rect(cx-w/2-2,y+h-2,w+4,1,TIM[4]);icicles(p,cx-w/2,y+h+1,w,y)};
 tier(84,150,34,20);tier(48,104,34,12);tier(14,62,34,8);
 for(const[y,w]of[[84,150],[48,104],[14,62]])for(const s of[-1,1])prow(p,cx+s*(w/2-3),y+22,.8,s,TIM);
 p.rect(cx-1,2,3,16,TIM[2]);p.line(cx-6,8,cx+7,8,PAL.steel[2]);p.line(cx-4,4,cx+5,12,PAL.steel[2]);p.line(cx+5,4,cx-4,12,PAL.steel[2]);
 for(const[x,y]of[[cx,66],[cx-22,70],[cx+22,70],[cx,36]])win(p,x-3,y,7,9,{f:TIM[0],bars:0});
 // the front wall: logs, shields, and a door for giants
 wall(p,cx-50,118,100,68,TIM,LOG(8,3),u=>.62-u*.12);for(const x of[cx-52,cx+42]){for(let y=112;y<by;y++)for(let i=0;i<11;i++){const u=i/10;p.set(x+i,y,tone(TIM,roundL(u)+(Math.abs(Math.sin(y*.16)*4.2-(i-5))<1.1?.28:Math.abs(Math.sin(y*.16+PI)*4.2-(i-5))<1.1?-.22:0),x+i,y))}}
 arch(p,cx,by,42,56,TIM.slice(1),{th:7,in:(X,Y)=>{const d=hyp((X-cx)/21,(Y-by+20)/40);return d<.5?C('#0c1430'):d<.8?C('#0a1028'):INK}});
 for(let i=0;i<7;i++){const a=-PI+i/6*PI;p.rect(cx+Math.cos(a)*25-1,by-35+Math.sin(a)*25-1,3,3,PAL.brass[2]);p.set(cx+Math.cos(a)*25-1,by-35+Math.sin(a)*25-1,PAL.brass[3])}
 [[cx-39,130,PAL.red],[cx+39,130,PAL.blue],[cx-39,146,PAL.mustard],[cx+39,146,PAL.red],[cx-39,162,PAL.blue],[cx+39,162,PAL.mustard]].forEach((q,i)=>shield(p,q[0],q[1],6.4,q[2],i%2));
 // two great beasts of ice-crusted timber hold the way open
 for(const s of[-1,1]){for(let i=0;i<=60;i++){const t=i/60,x=cx+s*(94+Math.sin(t*2.6)*13),y=by-t*104,w=9-t*3.4;for(let k=-w;k<=w;k++){const u=(k+w)/w/2;p.set(x+k,y,tone(TIM,(s<0?roundL(u):roundL(u)*.9)+(i%9===0?-.24:i%9===1?.16:0),x+k,y));p.set(x+k,y-1,tone(TIM,(s<0?roundL(u):roundL(u)*.9)+(i%9===0?-.24:0),x+k,y))}}prow(p,cx+s*98,by-112,1.75,-s,TIM)}
 // blue fire, which is colder than no fire
 for(const x of[cx-60,cx+60]){p.rect(x-2,by-14,4,14,PAL.slate[0]);p.rect(x-6,by-18,12,5,PAL.slate[1]);p.rect(x-6,by-18,12,1,PAL.slate[3]);flameP(p,x,by-18,1.3,PAL.ice)}
 snowCap(p,cx-120,by-2,240,4,5);p.outline(INK,{noBottom:1})}),
gate_mine:()=>pix(248,158,p=>{const by=154,cx=124,ro=R('140a14 2a1822 442836 624050 86606a b08c8c'),LV=LAVR;
 // the head: a hill of black rock that somebody, a long time ago, gave a face
 p.poly([[2,by],[10,96],[22,70],[34,44],[58,26],[88,16],[124,12],[162,17],[192,28],[214,46],[228,72],[240,100],[246,by]],(X,Y)=>{const u=(X-cx)/122,v=(Y-12)/142;return tone(ro,.6-u*.26-v*.16+ROCKY(6)(X,Y)*.9,X,Y)});
 // pillars of basalt for a beard
 for(let i=0;i<22;i++){const x=20+i*9.6,mid=Math.abs(x+4-cx);if(mid<27)continue;const top=96+Math.sin(i*1.7)*6-Math.max(0,60-mid)*.16,h=by-top;for(let y=0;y<h;y++)for(let k=0;k<9;k++)p.set(x+k,top+y,tone(ro,(k<3?.62:k<6?.44:.24)+(y<3?.25:0)+(hash2(i,fl((y+i*5)/13),3)-.5)*.16+((y+i*5)%13===0?-.25:0),x+k,top+y));}
 // brow, nose, moustache
 p.poly([[42,58],[60,44],[96,46],[118,60],[116,70],[92,60],[62,58],[46,68]],(X,Y)=>tone(ro,1.02-(Y-44)*.017+ROCKY(2)(X,Y)*.5,X,Y));p.poly([[206,58],[188,44],[152,46],[130,60],[132,70],[156,60],[186,58],[202,68]],(X,Y)=>tone(ro,.94-(Y-44)*.017+ROCKY(3)(X,Y)*.5,X,Y));
 p.poly([[114,58],[134,58],[142,84],[124,92],[106,84]],(X,Y)=>tone(ro,1.04-(X-106)*.02+ROCKY(4)(X,Y)*.4,X,Y));p.ell(115,86,4,2.6,INK);p.ell(133,86,4,2.6,INK);
 // eyes: the fire is a long way back
 for(const[x,s]of[[84,1],[164,-1]]){p.ell(x,71,23,15,ro[1]);p.ell(x,72,18,11,ro[0]);p.ell(x,73,15,8.6,LV[0]);p.ell(x,73.6,12,6.4,LV[1]);p.ell(x+s*2,74,7.4,4.6,LV[2]);p.ell(x+s*2,74,3.8,2.6,LV[4]);
  // it has been weeping for some time
  for(let y=80;y<by;y++){const w=4.6+Math.sin(y*.12+x)*1.4+(y-80)*.03,X=x-s*8+Math.sin(y*.09+x)*3;for(let k=-w;k<=w;k++)p.set(X+k,y,tone(LV,.92-Math.abs(k)/w*.62+Math.sin(y*.5+k)*.08,X+k,y))}p.ell(x-s*8,by-2,19,6,LV[1]);p.ell(x-s*8,by-2,15,4.4,LV[2]);p.ell(x-s*9,by-3,8,2.4,LV[4])}
 // the mouth, shored up with timber, with rails coming out like a tongue
 p.poly([[92,by],[94,112],[104,99],[124,95],[144,99],[154,112],[156,by]],ro[0]);p.poly([[99,by],[101,114],[109,104],[124,101],[139,104],[147,114],[149,by]],(X,Y)=>{const d=Math.abs(X-cx)/25+(by-Y)/90;return d<.36?C('#30100c'):INK});
 for(const x of[95,146]){wall(p,x,102,8,52,TIM,PLK(8,x,1),x<cx?.66:.5);p.rect(x-1,118,10,3,PAL.steel[1]);p.rect(x-1,140,10,3,PAL.steel[1])}wall(p,90,95,68,9,TIM,PLK(9,3),.62);for(const x of[96,124,152]){p.ell(x,99.5,2,2,PAL.steel);}
 for(const x of[104,118,130,144])p.poly([[x-3,104],[x+3,104],[x,112]],PAL.white[x%4?3:2]);
 for(let y=132;y<by;y+=5)p.rect(cx-11,y,23,2,TIM[1]);p.rect(cx-9,126,2,by-126,PAL.steel[2]);p.rect(cx+8,126,2,by-126,PAL.steel[2]);
 // the winding gear, bolted to his forehead
 for(const[a,b]of[[92,112],[156,136]])p.line(a,46,b,6,TIM[3],4);p.line(100,34,148,34,TIM[2],3);p.line(104,26,144,26,TIM[2],2);for(let i=0;i<40;i++){const a=i/40*TAU;p.rect(cx+Math.cos(a)*12-1,14+Math.sin(a)*12-1,3,3,PAL.steel[a>PI?2:1])}for(let i=0;i<6;i++){const a=i/6*PI;p.line(cx-Math.cos(a)*11,14-Math.sin(a)*11,cx+Math.cos(a)*11,14+Math.sin(a)*11,PAL.steel[1])}p.ell(cx,14,3,3,PAL.brass);p.line(cx+12,14,cx+30,44,PAL.steel[3]);
 for(const x of[88,160]){p.rect(x,104,1,7,PAL.steel[1]);p.rect(x-3,111,7,9,INK);p.rect(x-2,112,5,7,GLOW[2]);p.rect(x-1,113,3,4,GLOW[3])}
 // cracks with light in them
 for(const[x,y,a]of[[36,86,1.2],[212,84,1.9],[62,30,.6],[190,36,2.4]]){let X=x,Y=y;for(let i=0;i<20;i++){p.set(X,Y,LV[i%5?2:3]);if(i<12)p.set(X+1,Y,LV[1]);X+=Math.cos(a+Math.sin(i*1.4))*1.2;Y+=Math.sin(a+Math.sin(i*1.4))*1.2}}
 p.outline(INK,{noBottom:1})}),
gate_tide:()=>pix(252,214,p=>{const by=210,cx=126,tl=ramp(PAL.teal,7),cr=R('7c2c44 b84c5c e47c74 f8b498 ffe0c4'),pe=R('5c4c7c 8c78ac c4b0d4 ecdcf0 ffffff'),sd=SANDR;
 // back wall, drowned to the shoulders and green with it
 wall(p,34,92,184,118,tl,BR(16,9,5),u=>.56-u*.14);for(const[x,h]of[[34,8],[60,20],[86,12],[150,10],[176,22],[202,6]])p.poly([[x,92],[x+4,92-h],[x+14,92-h-4],[x+24,92-h+3],[x+26,92]],(X,Y)=>tone(tl,.62+BR(16,9,5)(X,Y),X,Y));
 // the shell over the door, ribbed, pearl on the inside of the lip
 for(let Y=6;Y<126;Y++)for(let X=30;X<222;X++){const dx=X+.5-cx,dy=Y-126,a=Math.atan2(dy,dx),d=hyp(dx*.98,dy*.84);const n=11,ph=(a+PI)/PI*n,k=ph-fl(ph),lip=96+Math.abs(Math.sin(ph*PI))*8;if(dy>0||d>lip||d<26)continue;const l=.42+Math.sin(k*PI)*.42-(k>.5?.12:0)+(d>lip-5?.2:0)-(fl(d/9)%2?.08:0)-(dx/96)*.12;p.set(X,Y,tone(cr,l,X,Y))}
 for(let i=0;i<=11;i++){const a=-PI+i/11*PI,x=cx+Math.cos(a)*97,y=126+Math.sin(a)*113;p.ell(x,y,3.4,3.4,pe)}
 // columns wound with a sea serpent that never quite lets go
 for(const s of[-1,1]){const x=cx+s*66-12;drum(p,x,104,24,106,pe,(X,Y)=>((X%6)===0?-.18:0)+((Y%34)===0?-.2:0),{curve:3});p.rect(x-4,100,32,6,pe[3]);p.rect(x-4,100,32,1,pe[4]);p.rect(x-4,105,32,2,pe[0]);p.rect(x-4,by-8,32,8,pe[2]);p.rect(x-4,by-8,32,1,pe[4]);
  const g=R('0c4038 1c7058 34a878 84e0a0 dcfcc4');for(let i=0;i<=150;i++){const t=i/150,q=t*TAU*2.4+(s>0?PI:0),X=cx+s*66+Math.sin(q)*16,Y=by-8-t*96,f=Math.cos(q);if(f<-.15)continue;for(let k=-4.6;k<=4.6;k++)p.set(X,Y+k,tone(g,.8-Math.abs(k+1)*.12+((i>>2)%3===0?-.12:0),X,Y+k))}}
 // its head comes out over the arch on one side and its tail on the other
 {const g=R('0c4038 1c7058 34a878 84e0a0 dcfcc4');p.limb(cx-60,112,cx-40,92,6,6.5,g);p.ell(cx-34,88,11,8.4,g);p.limb(cx-30,90,cx-18,94,5.4,3.6,g);p.poly([[cx-40,82],[cx-50,70],[cx-34,79]],g[3]);p.poly([[cx-34,80],[cx-38,66],[cx-27,79]],g[3]);p.ell(cx-31,85,2.4,2.4,PAL.fire[3]);p.rect(cx-31,84,1,3,INK);p.line(cx-28,95,cx-17,96,INK);p.line(cx-17,95,cx-11,99,PAL.red[2]);p.line(cx-11,99,cx-8,97,PAL.red[2]);p.line(cx-11,99,cx-8,101,PAL.red[2]);p.limb(cx+58,110,cx+38,96,5,2.4,g);p.poly([[cx+40,98],[cx+26,88],[cx+31,97],[cx+24,104]],g[3])}
 // the door: an arch of pearl, and still water standing in it
 arch(p,cx,by,46,68,pe,{th:9,in:(X,Y)=>{const v=(by-Y)/68;return tone(R('08101c 0a1c30 10304c 184c68'),.18+Math.sin(Y*.5+X*.16)*.12+(1-v)*.22,X,Y)}});for(let i=0;i<9;i++){const a=-PI+i/8*PI;p.ell(cx+Math.cos(a)*27.5,by-45+Math.sin(a)*27.5,2.6,2.6,i%2?cr:PAL.brass)}
 p.ell(cx,by-82,8,8,PAL.brass);p.ell(cx,by-82,6,6,R('3c8cb4 74c8dc c4f0f4 ffffff'));
 // stone fish spitting the sea back out
 for(const s of[-1,1]){const x=cx+s*100,g=tl;p.ell(x,124,17,12,g);p.poly([[x+s*13,124],[x+s*26,112],[x+s*23,124],[x+s*26,137]],g[4]);p.poly([[x-4,114],[x+s*6,102],[x+9,115]],g[5]);p.ell(x-s*9,120,3.4,3.4,pe[4]);p.ell(x-s*9,120,1.6,1.6,INK);p.ell(x-s*17,127,4,5,INK);
  for(let i=0;i<9;i++)for(let j=0;j<2;j++)p.set(x-6+i*2+j,122+((i+j)%3)*3,g[2]);for(let y=127;y<by;y++){const X=x-s*(18+Math.sqrt(y-126)*.9),w=2.6+(y-127)*.035;for(let k=-w;k<=w;k++)p.set(X+k,y,tone(WAT,.86-Math.abs(k)/w*.35+Math.sin(y*.7+k*2)*.16,X+k,y))}p.ell(x-s*27,by-3,17,5.4,WAT[2]);p.ell(x-s*27,by-4,12,3.4,WAT[3]);for(let i=0;i<6;i++)p.set(x-s*27-10+i*4,by-6-i%2,WAT[4])}
 // coral, weed, barnacles
 const cor=(x,y,s,c)=>{const rr=RNG(x);const br=(X,Y,a,l,w)=>{if(l<3)return;const X2=X+Math.cos(a)*l,Y2=Y+Math.sin(a)*l;p.limb(X,Y,X2,Y2,w,w*.8,c);br(X2,Y2,a-.5-rr()*.3,l*.7,w*.8);br(X2,Y2,a+.5+rr()*.3,l*.7,w*.8)};br(x,y,-PI/2,9*s,2.4*s)};cor(24,by,1.2,PAL.pink);cor(10,by,.9,PAL.orange);cor(228,by,1.2,PAL.orange);cor(243,by,.9,PAL.purple);cor(82,by,.7,PAL.pink);cor(172,by,.7,PAL.purple);
 for(let i=0;i<70;i++){const x=36+hash2(i,1,2)*180,y=130+hash2(i,2,2)*78;if(Math.abs(x-cx)<34)continue;if(p.get(Math.round(x),Math.round(y))){p.ell(x,y,1.8,1.6,i%4?PAL.cream:PAL.leaf);if(i%4)p.set(x,y,INK)}}
 for(let i=0;i<26;i++){const x=38+hash2(i,5)*176;if(Math.abs(x-cx)<32)continue;const h=10+hash2(i,6)*22;for(let j=0;j<h;j++)p.rect(x+Math.sin(j*.3+i)*2,96+j,2,1,PAL.leaf[j>h-4?1:j%3?2:3])}
 for(let x=0;x<252;x++){const h=3+Math.sin(x*.09)*2+hash2(x>>1,3)*2;if(Math.abs(x-cx)>25)for(let j=0;j<h;j++)p.set(x,by-j,sd[j>h-2?3:2])}
 p.outline(INK,{noBottom:1})})
});
Object.assign(PROP,{gate_tomb:()=>pix(256,158,p=>{const by=154,cx=128,sn=R('4a2418 7c4428 b07440 d8a05c f0c884 fce8b8'),gd=R('6e3808 a86414 dc9c2c f8d058 fff4b4'),lp=R('10306c 1c58a0 3c90d0 90d4f4');
 // the cliff, cut flat
 p.poly([[0,by],[4,30],[14,10],[50,4],[206,2],[242,12],[252,34],[256,by]],(X,Y)=>tone(sn,.42-(X-cx)/900+ROCKY(8)(X,Y)*.7+((Y+fl(vnoise(X/24,3,2)*8))%17<2?-.14:0),X,Y));
 wall(p,18,22,220,132,sn,BR(20,11,4),u=>.6-u*.12);p.rect(12,16,232,8,sn[4]);p.rect(12,16,232,1,sn[5]);p.rect(12,23,232,2,sn[1]);
 // a frieze: she runs all the way round the top, over and over, with a bag
 p.rect(18,27,220,17,sn[1]);p.rect(18,27,220,1,sn[0]);p.rect(18,43,220,1,sn[4]);for(let i=0;i<13;i++){const x=24+i*17,c=i%3===1?lp[2]:i%3?gd[3]:PAL.red[2];if(i===6)continue;p.ell(x+5,31.5,2,2,c);p.rect(x+3,33,4,5,c);p.line(x+4,38,x+1,42,c);p.line(x+6,38,x+9,41,c);p.line(x+7,34,x+10,36,c);p.rect(x+1,34,2,3,gd[2]);p.set(x+13,35,sn[3]);p.set(x+13,38,sn[3])}
 // the sun, with an open eye in it, over the door
 for(let i=0;i<24;i++){const a=i/24*TAU,l=i%2?25:19;p.line(cx+Math.cos(a)*13,36+Math.sin(a)*13,cx+Math.cos(a)*l,36+Math.sin(a)*l*.9,gd[i%2?3:2],2)}p.ell(cx,36,15,14,gd);p.ell(cx,36,11,10.4,lp[1]);p.ell(cx,36,8.4,5.4,gd[4]);p.ell(cx,36,3.6,3.6,lp[0]);p.set(cx-1,35,'#ffffff');
 // the two of her, sitting either side, each as tall as a house
 for(const s of[-1,1]){const x=cx+s*70,L=(b)=>(X,Y)=>tone(sn,b-(X-x)*.011+((Y%13)===0?-.12:0)+(vnoise(X/5,Y/5,s+3)-.5)*.16,X,Y);
  p.rect(x-32,92,64,62,sn[1]);wall(p,x-30,84,60,70,sn,BR(15,10,6),u=>.5-u*.12);
  // robe and knees
  p.poly([[x-22,by],[x-24,104],[x-18,94],[x+18,94],[x+24,104],[x+22,by]],L(.62));for(const q of[-11,11]){p.ell(x+q,102,11,8,[sn[1],sn[2],sn[3],sn[4],sn[5]]);p.rect(x+q-9,102,18,40,L(.66)(x+q,103));for(let Y=102;Y<144;Y++)for(let k=-9;k<9;k++)p.set(x+q+k,Y,tone(sn,roundL((k+9)/18)*.95+((k+9)%5===0?-.12:0),x+q+k,Y));p.rect(x+q-9,140,18,3,gd[2]);p.ell(x+q,by-4,10,5,sn)}
  // body, arms down on the knees, bag across it
  p.poly([[x-19,96],[x-23,66],[x-13,60],[x+13,60],[x+23,66],[x+19,96]],L(.66));p.limb(x-20,68,x-21,92,5.4,4.6,sn);p.limb(x+20,68,x+21,92,5.4,4.6,sn.slice(0,5));p.ell(x-17,98,6,4,sn);p.ell(x+17,98,6,4,sn);
  p.line(x-12,61,x+13,86,lp[1],3);p.rect(x+6,84,16,12,lp[1]);p.rect(x+6,84,16,4,lp[2]);p.rect(x+12,88,4,3,gd[3]);
  for(let i=-10;i<=10;i++)p.rect(x+i,62+Math.abs(i)*-.1,1,4,i%4<2?gd[3]:lp[2]);
  // head: a courier's cap with a feather, and goggles pushed up
  for(const q of[-1,1])p.poly([[x+q*10,40],[x+q*18,44],[x+q*17,62],[x+q*11,60]],L(q<0?.6:.36));p.poly([[x-12,38],[x+12,38],[x+13,50],[x+8,60],[x+3,64],[x-3,64],[x-8,60],[x-13,50]],(X,Y)=>tone(sn,.84-(X-x+13)*.017-(Y>58?.1:0),X,Y));p.poly([[x-14,42],[x-11,32],[x,28],[x+11,32],[x+14,42]],L(.7));p.rect(x-15,41,30,3,gd[2]);p.rect(x-15,41,30,1,gd[4]);p.ell(x-5,37,4,3.2,lp);p.ell(x+5,37,4,3.2,lp);p.poly([[x+11,33],[x+19,22],[x+17,35]],gd[3]);
  for(const q of[-6,5]){p.rect(x+q-4,45,8,1,sn[1]);p.rect(x+q-3,47,6,4,sn[5]);p.rect(x+q-3,46,7,1,sn[0]);p.rect(x+q-1,47,3,3,lp[0]);p.set(x+q,48,lp[3]);p.set(x+q+4,48,sn[0]);p.set(x+q-3,51,sn[1]);p.set(x+q+2,51,sn[1])}p.poly([[x-1,47],[x+1,47],[x+3,55],[x-3,55]],sn[5]);p.rect(x+1,48,1,7,sn[2]);p.rect(x-3,55,6,1,sn[1]);p.rect(x-4,58,8,1,sn[0]);p.rect(x-3,59,6,2,sn[3]);p.rect(x-3,59,6,1,sn[4]);p.set(x+4,57,sn[0]);
  // three hundred years of weather
  p.line(x-6,30,x-3,40,sn[0]);p.line(x-3,40,x-7,47,sn[0]);if(s>0){p.line(x+14,70,x+9,80,sn[0]);p.line(x+9,80,x+15,90,sn[0])}}
 // the way in
 for(const[w,h,q]of[[52,76,3],[46,71,4],[40,66,2]])p.poly([[cx-w/2,by],[cx-w/2+4,by-h],[cx+w/2-4,by-h],[cx+w/2,by]],(X,Y)=>tone(sn,q/6+.06-(X-cx)/200,X,Y));p.poly([[cx-17,by],[cx-14,by-61],[cx+14,by-61],[cx+17,by]],(X,Y)=>(Y-by+61)<4?C('#3c1c14'):INK);
 for(let i=0;i<7;i++){p.rect(cx-24+(i%2),by-70+i*10,4,6,i%2?lp[2]:gd[2]);p.rect(cx+20-(i%2),by-70+i*10,4,6,i%2?lp[2]:gd[2])}
 for(const x of[cx-36,cx+36]){p.poly([[x-7,by-26],[x+7,by-26],[x+4,by-18],[x-4,by-18]],gd[2]);p.rect(x-7,by-27,14,2,gd[4]);p.rect(x-2,by-18,4,18,sn[1]);p.rect(x-2,by-18,1,18,sn[4]);flameP(p,x,by-26,1.4)}
 // and sand, which is patient
 for(let x=0;x<256;x++){const h=(Math.abs(x-cx)<22?1:4)+Math.max(0,Math.abs(x-cx)-60)*.16+Math.sin(x*.13)*2;for(let j=0;j<h;j++)p.set(x,by-j,SANDR[j>h-2?3:j%4===0?1:2])}
 p.outline(INK,{noBottom:1})}),
gate_sky:()=>pix(252,158,p=>{const by=154,cx=126,mb=R('4c5c9c 7088c4 98b0dc c0d4f0 e4effc ffffff'),gd=R('8c5814 c48824 ecc04c fce890 fffbd8'),bl=R('244a9c 3c78cc 68acec a8dcfc e4f8ff'),pk=R('b070b0 d8a0d0 f4ccec fff0fc');
 // organ pipes: the wind plays the building
 for(let i=0;i<15;i++){const q=i-7,x=cx+q*13-4,h=112-Math.abs(q)*8-(Math.abs(q)<3?28-Math.abs(q)*6:0)*0,top=by-30-h*.86;for(let y=top;y<by-30;y++)for(let k=0;k<9;k++)p.set(x+k,y,tone(gd,roundL(k/9)+(y<top+3?.2:0)-(Math.round(y-top)%26===0?.25:0),x+k,y));p.ell(x+4,top,4.6,2,gd[4]);p.ell(x+4,top,2.8,1.1,gd[0]);p.poly([[x+2,by-52],[x+7,by-52],[x+4.5,by-44]],INK)}
 // wings, folded round the front like a hen
 for(const s of[-1,1])for(let r=0;r<3;r++)for(let i=0;i<8-r;i++){const a=-.15+i*.21,l=78-r*20,x0=cx+s*(34+r*4),y0=by-14-r*8,x1=x0+s*Math.cos(a)*l,y1=y0-Math.sin(a)*l*1.05;for(let q=0;q<=l;q++){const t=q/l,w=5.2*Math.sin(Math.min(1,t*1.25)*PI*.72)+1;for(let k=-w;k<=w;k++)p.set(lerp(x0,x1,t)+Math.sin(a)*k*s,lerp(y0,y1,t)+Math.cos(a)*k,tone(mb,.86-r*.02-(k+w)/w*.3-(t<.35?.22*(1-t/.35):0)+(Math.abs(k)<.7?-.16:0)-(i%2)*.05,q,k))}}
 // steps up
 for(let i=0;i<4;i++)wall(p,cx-46+i*4,by-6-i*6,92-i*8,7,mb,FLAT_,(u,t)=>t<.3?.96:.62-u*.2);
 // the round temple in the middle
 drum(p,cx-34,by-78,68,54,mb,BR(15,9,3),{curve:5,lit:.92});for(const x of[-32,-20,14,26]){drum(p,cx+x,by-78,7,54,mb,FLAT_,{curve:1,lit:1.12});p.rect(cx+x-1,by-80,9,4,gd[2]);p.rect(cx+x-1,by-27,9,3,gd[1])}
 p.rect(cx-39,by-84,78,6,mb[4]);p.rect(cx-39,by-84,78,1,mb[5]);p.rect(cx-39,by-79,78,2,gd[2]);
 for(let Y=0;Y<30;Y++)for(let X=-33;X<=33;X++){const q=(X/33)**2+((30-Y)/30)**2;if(q>1)continue;const u=(X/Math.sqrt(1-((30-Y)/30)**2+.001)/33+1)/2;p.set(cx+X,by-114+Y,tone(bl,roundL(u)*1.05+(Math.abs(((u*8)%1)-.5)>.42?.25:0),X+60,Y))}
 p.rect(cx-6,by-118,12,5,gd[2]);p.rect(cx-6,by-118,12,1,gd[4]);
 // the vane on top: a swallow, for once, and four arms
 p.rect(cx-1,by-148,2,31,gd[1]);p.line(cx-16,by-128,cx+16,by-128,gd[3]);p.ell(cx-17,by-128,2,2,gd);p.ell(cx+17,by-128,2,2,gd);p.poly([[cx-14,by-146],[cx-3,by-143],[cx+2,by-150],[cx+6,by-143],[cx+15,by-141],[cx+6,by-138],[cx-3,by-138],[cx-15,by-134],[cx-7,by-141]],gd[3]);p.line(cx-3,by-143,cx+6,by-143,gd[4]);p.set(cx+11,by-141,INK);
 // the door, and sky inside it
 arch(p,cx,by-24,30,40,gd,{th:4,in:(X,Y)=>{const n=vnoise(X/6,Y/4,3);return tone(bl,.2+n*.6+(Y-by+60)*.006,X,Y)}});p.ell(cx,by-74,6,6,gd);p.ell(cx,by-74,4,4,pk);
 // ribbons, and clouds it all sits on
 for(const s of[-1,1])for(let i=0;i<40;i++){const x=cx+s*(38+i),y=by-80+Math.sin(i*.22)*5+i*.5;p.rect(x,y,1,4,pk[(i>>2)%2?2:1]);p.set(x,y,pk[3])}
 const rr=RNG(5);for(let i=0;i<34;i++){const x=i/33*250,q=8+rr()*9;p.ell(x,by-2+rr()*3-Math.abs(x-cx)*.05,q*1.2,q*.8,mb,{bi:.02,di:.06})}for(let x=cx-15;x<cx+15;x++)for(let y=by-24;y<by;y++){const k=fl((y-by+24)/6);p.set(x,y,tone(mb,(y-by+24)%6===0?.98:.7-(x-cx+15)/30*.18,x,y))}
 p.outline(C('#3c4c84'),{noBottom:1})}),
gate_crypt:()=>pix(196,176,p=>{const by=172,cx=98,st=R('10142a 222a46 3a4666 5a6a8a 8898b0 c0ccd8'),gl=R('1c5c5c 38a08c 84e4c0 e0fff0'),b2=BR(13,8,7);
 // two dead trees behind, because of course there are
 for(const s of[-1,1]){const x=cx+s*82,b=R('0c0c1c 1c1c30 303048 4c4c64');p.limb(x,by,x-s*4,96,6,3.4,b);p.limb(x-s*4,98,x+s*8,60,3,1.4,b);p.limb(x-s*3,104,x-s*18,72,2.6,1,b);p.limb(x+s*4,78,x+s*14,66,1.6,.8,b);p.limb(x-s*12,84,x-s*8,64,1.4,.6,b);p.limb(x-s*4,120,x+s*12,102,2,.8,b)}
 // the body: half chapel, half post office
 wall(p,cx-58,86,116,86,st,b2,u=>.58-u*.18);for(const s of[-1,1]){wall(p,cx+s*58-9,70,18,102,st,BR(9,8,3),u=>.68-u*.3);p.poly([[cx+s*58-12,71],[cx+s*58+12,71],[cx+s*58,42]],(X,Y)=>tone(st,X<cx+s*58?.66:.34,X,Y));p.rect(cx+s*58-1,34,2,9,st[4]);p.rect(cx+s*58-4,37,8,2,st[4])}
 gable(p,cx-62,34,124,54,st,SHG(9,5,3),.4,4,[st[1],st[4],st[5]]);gable(p,cx-46,48,92,42,st,b2,.6,3);
 // the slot. It is a very big slot. Two green lamps for eyes, and nobody has ever said so out loud
 p.rect(cx-27,69,54,15,st[0]);p.rect(cx-29,66,58,4,PAL.brass[2]);p.rect(cx-29,66,58,1,PAL.brass[3]);p.rect(cx-25,72,50,9,INK);p.poly([[cx-25,72],[cx+25,72],[cx+20,77],[cx-20,77]],PAL.brass[1]);for(let i=0;i<3;i++){p.rect(cx-14+i*11,76+i%2,9,6,PAL.cream[3]);p.line(cx-14+i*11,76+i%2,cx-10+i*11,79+i%2,PAL.cream[1]);p.line(cx-6+i*11,76+i%2,cx-10+i*11,79+i%2,PAL.cream[1])}
 for(const s of[-1,1]){p.ell(cx+s*17,57,6.4,6.4,st[0]);p.ell(cx+s*17,57,4.8,4.8,gl);p.ell(cx+s*17,57,1.8,2.6,INK)}
 p.rect(cx-20,30,40,9,st[1]);p.rect(cx-20,30,40,1,st[4]);p.rect(cx-20,38,40,1,st[0]);for(const[i,l]of[[0,'P'],[1,'O'],[2,'S'],[3,'T']]){const G={P:['11.','1.1','11.','1..','1..'],O:['.1.','1.1','1.1','1.1','.1.'],S:['.11','1..','.1.','..1','11.'],T:['111','.1.','.1.','.1.','.1.']}[l];G.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='1')p.rect(cx-17+i*9+x*2,31+y*1.5,2,2,gl[2])}))}
 p.poly([[cx-5,29],[cx+5,29],[cx,8]],(X,Y)=>st[X<cx?4:2]);p.rect(cx-1,0,2,10,st[4]);p.rect(cx-5,4,10,2,st[4]);
 // the door
 arch(p,cx,by,36,58,st.slice(1),{th:7,key:1,in:(X,Y)=>{const d=hyp((X-cx)/18,(Y-by+16)/46);return d<.45?C('#0c3038'):d<.75?C('#0a1c28'):INK}});for(const x of[cx-10,cx,cx+10])p.rect(x,by-57,1,14,st[2]);
 for(const s of[-1,1]){win(p,cx+s*39-6,100,12,30,{f:st[0],g:gl,bar:6});p.rect(cx+s*39-9,131,18,3,st[4])}
 // two stone owls with letters in their beaks
 for(const s of[-1,1]){const x=cx+s*36,y=by-22;p.rect(x-9,y+8,18,14,st[2]);p.rect(x-9,y+8,18,2,st[4]);p.ell(x,y-2,8.4,11,st);p.ell(x,y-11,8,7,st);p.poly([[x-8,y-14],[x-6,y-21],[x-2,y-16]],st[3]);p.poly([[x+8,y-14],[x+6,y-21],[x+2,y-16]],st[2]);for(const q of[-3.4,3.4]){p.ell(x+q,y-11,2.8,2.8,st[5]);p.ell(x+q,y-11,1.3,1.3,INK)}p.poly([[x-2,y-9],[x+2,y-9],[x,y-5]],PAL.brass[2]);p.rect(x-5,y-6,10,6,PAL.cream[2]);p.line(x-5,y-6,x,y-3,PAL.cream[0]);p.line(x+4,y-6,x,y-3,PAL.cream[0]);for(let i=0;i<8;i++)p.rect(x-5+(i%4)*3,y+1+fl(i/4)*4,2,1,st[1])}
 // a fence with a gap in it
 for(let x=2;x<194;x+=7){if(Math.abs(x-cx)<46)continue;const h=22+Math.sin(x)*2;p.rect(x,by-h,2,h,st[1]);p.rect(x,by-h,1,h,st[3]);p.poly([[x-1,by-h],[x+3,by-h],[x+1,by-h-5]],st[3])}for(const[a,b]of[[2,52],[144,194]]){p.rect(a,by-16,b-a,2,st[2]);p.rect(a,by-6,b-a,2,st[2])}
 ivy(p,cx-58,88,24,50,3,R('0c2c2c 1c4c40 34705c 58987c'));ivy(p,cx+30,60,26,40,8,R('0c2c2c 1c4c40 34705c 58987c'));p.outline(INK)}),
bigtree:()=>pix(330,250,p=>{const by=246,cx=165,b=R('1c1018 38201e 5a3626 82542e ac7a42 d4a868'),c=R('0c2c30 143c38 1e5c40 34804a 64ac58 a4d878');
 const bark=(X,Y)=>{const w=Math.sin(X*.42+Math.sin(Y*.07)*2.4)+Math.sin(X*.13+Y*.03)*.8+Math.sin(X*.9+Y*.11)*.4;return w*.14};
 // the crown at the back
 crown(p,cx,74,158,66,c.slice(0,5),70,4,[16,27]);
 // trunk: it has been getting wider for longer than there has been a valley
 p.poly([[58,by],[84,214],[98,168],[92,120],[70,84],[92,78],[116,96],[132,66],[150,58],[176,56],[196,64],[210,98],[236,74],[258,84],[238,118],[232,166],[246,214],[272,by]],(X,Y)=>tone(b,.66-(X-90)/330-(Y<100?(100-Y)*.006:0)+bark(X,Y),X,Y));
 // roots like a hand laid flat on the ground
 for(const[x,y,X,Y,w,q]of[[92,196,14,by-3,13,4],[100,214,54,by-2,11,4],[238,196,318,by-3,13,4],[230,214,278,by-2,11,4],[84,176,34,214,8,3],[246,176,300,212,8,3],[34,214,4,by-6,4,2],[300,212,326,by-8,4,2]]){for(let i=0;i<=190;i++){const t=i/190,xx=lerp(x,X,t),yy=lerp(y,Y,t)+Math.sin(t*PI)*-7,r=lerp(w,q,t);for(let k=-r;k<=r;k++)p.set(xx,yy+k,tone(b,.72-(k+r)/r*.24+(xx>cx?-.1:0)+Math.sin(i*.18+k)*.06,xx,yy+k))}}
 // the face: brow, eyes with a light a long way in, a nose where a branch came off
 p.poly([[108,120],[134,106],[156,120],[152,128],[132,118],[112,130]],b[4]);p.poly([[222,120],[196,106],[174,120],[178,128],[198,118],[218,130]],b[3]);
 for(const s of[-1,1]){const x=cx+s*32;p.ell(x,134,15,13,b[0]);p.ell(x,135,11.4,9.6,INK);p.ell(x+s*-2,137,5,4.6,PAL.mustard);p.ell(x+s*-2,137,2.2,2.4,'#fffbd8')}
 p.poly([[158,128],[172,128],[180,158],[165,164],[150,158]],(X,Y)=>tone(b,.86-(X-150)*.02+bark(X,Y),X,Y));p.ell(158,158,3,2,INK);p.ell(172,158,3,2,INK);
 // the mouth, which is the door
 p.poly([[126,by],[126,196],[136,178],[150,170],[165,176],[180,170],[194,178],[204,196],[204,by]],b[0]);p.poly([[134,by],[134,199],[142,186],[152,179],[165,184],[178,179],[188,186],[196,199],[196,by]],(X,Y)=>{const d=hyp((X-cx)/31,(Y-by+20)/60);return d<.4?C('#1c3024'):d<.7?C('#141c20'):INK});
 for(const x of[142,152,178,188])p.poly([[x-3,x<cx?188-(x-142)*.8:180+(x-178)*.6],[x+3,x<cx?186-(x-142)*.8:182+(x-178)*.6],[x,196]],b[4]);
 // shelves of mushrooms, moss, lanterns the squirrels keep lit
 for(const[x,y,w]of[[98,150,9],[94,163,7],[232,146,10],[236,160,7],[102,186,6],[228,190,7]]){p.ell(x,y,w,3.6,PAL.orange);p.ell(x,y+2,w*.8,2,PAL.cream[2]);for(let i=0;i<3;i++)p.set(x-w*.5+i*w*.5,y-1,PAL.cream[3])}
 for(let i=0;i<260;i++){const x=60+hash2(i,1,4)*210,y=90+hash2(i,2,4)*150;if(p.get(Math.round(x),Math.round(y))&&(Math.abs(x-cx)>42||y<104)){const k=c[2+fl(hash2(i,3)*3)];p.rect(x,y,2,2,k)}}
 for(let i=0;i<22;i++){const x=20+i*14,h=14+hash2(i,7)*34,y=104+Math.sin(i)*8;if(Math.abs(x-cx)<52)continue;for(let j=0;j<h;j++){p.set(x+Math.sin(j*.2+i)*1.6,y+j,c[j%4?2:4]);if(j%5===0)p.set(x+1+Math.sin(j*.2+i)*1.6,y+j,c[3])}}
 for(const[x,h]of[[74,34],[256,38],[110,16],[222,18]]){const y=92;p.rect(x,y,1,h,b[0]);p.rect(x-4,y+h,9,11,INK);p.rect(x-3,y+h+1,7,9,GLOW[2]);p.rect(x-2,y+h+3,5,5,GLOW[3]);p.rect(x-5,y+h-1,11,2,PAL.brass[1])}
 // the crown at the front, hanging over the brow
 for(const[x,y,rx,ry,n,s]of[[70,58,70,38,26,7],[262,58,70,38,26,8],[cx,38,96,34,34,9],[cx,70,60,18,13,10]])crown(p,x,y,rx,ry,c,n,s,[11,19]);
 for(let i=0;i<26;i++){const x=20+hash2(i,8)*290,y=16+hash2(i,9)*80;if(p.get(Math.round(x),Math.round(y))){p.rect(x,y,2,2,PAL.cream[3]);p.set(x+1,y+2,PAL.pink[3])}}
 // stones and ferns about its feet
 for(const[x,q]of[[24,8],[306,9],[118,5],[214,5]])p.ell(x,by-q*.5,q,q*.7,PAL.slate);for(const x of[40,74,262,292])for(let i=0;i<7;i++){const a=-PI/2+(i-3)*.38;p.line(x,by,x+Math.cos(a)*14,by+Math.sin(a)*13,c[i%2?4:3])}
 p.outline(C('#0a1c24'))})
});
