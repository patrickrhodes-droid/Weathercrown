'use strict';
// ================= WHOSE HOUSE IS THAT: nobody in the valley lives in the same house as anybody else =================
const WD=R('2c1810 4c2c1a 744426 9c6436 c48a50 e8b87c'),STN=R('28304a 3e4866 5a6684 7c8aa8 a4b2c8 ccd6e2'),PLS=R('a08a6c c8b088 e4d0a4 f4e8c4 fffadc'),THA=R('6a4414 94641c bc8c2c dcb04c f4d480 fff0b8');
const ROOFS={red:R('4c1020 7c1c2c a83034 d04c40 ec7c60 fcb090'),teal:R('0c3440 185864 2c8084 4caca0 84d4bc c4f4dc'),purple:R('2c1650 482878 6c449c 9468c0 bc98e0 e4ccfc'),mustard:R('5c3008 8c5010 bc7c1c e0a838 f8d06c fff0b0'),blue:R('162458 243c84 385cb0 5884d4 8cb4f0 c4dcfc'),plum:R('300c30 541c50 7c3470 a85494 d084bc f0bce0'),slate:R('1c2440 303c5c 4c5a7c 6c7ca0 98a8c8 c8d4e4'),black:R('100c18 201a2c 342c44 4c4460 6c6484 9c94b0'),orange:R('5c1c0c 8c3410 bc5418 e47c2c fcac58 fcdca0'),green:R('0c3020 1c5030 307444 509c54 84c46c c4e8a0')};
const doorP=(p,cx,by,w,h,r,o={})=>{const x=Math.round(cx-w/2);if(o.arch){arch(p,cx,by,w,h,o.fr||STN.slice(1),{th:o.th??3,in:(X,Y)=>{const q=(X-x)%5;return tone(r,.52+(q===0?.2:q===4?-.24:0)-(X-x)/w*.16,X,Y)}})}else{p.rect(x-3,by-h-3,w+6,h+3,(o.fr||WD)[1]);p.rect(x-3,by-h-3,w+6,1,(o.fr||WD)[4]);for(let Y=by-h;Y<by;Y++)for(let X=x;X<x+w;X++){const q=(X-x)%5;p.set(X,Y,tone(r,.52+(q===0?.2:q===4?-.24:0)-(X-x)/w*.16,X,Y))}}
 if(o.pane){win(p,cx-w*.26,by-h+(o.arch?4:3),Math.round(w*.52),o.pane,{f:r[0],arch:o.arch?1:0})}p.rect(x+w-4,by-h*.46,2,3,PAL.brass[2]);p.set(x+w-4,by-h*.46,PAL.brass[3]);p.rect(x-5,by-2,w+10,2,STN[3]);p.rect(x-5,by-2,w+10,1,STN[5])};
// timber frame with plaster between. L gives the beams that lean
const timb=(p,x,y,w,h,pl=PLS,fr=WD,o={})=>{wall(p,x,y,w,h,pl,(X,Y)=>(vnoise(X/7,Y/6,o.s||3)-.5)*.16,u=>.78-u*.2);const n=o.n||Math.max(2,Math.round(w/18)),c=(X,Y,W_,H_)=>{p.rect(X,Y,W_,H_,fr[2]);p.rect(X,Y,W_,1,fr[4]);if(H_>3)p.rect(X,Y,1,H_,fr[3]);};for(let i=0;i<=n;i++){const X=Math.round(x+i*(w-3)/n);p.rect(X,y,3,h,fr[2]);p.rect(X,y,1,h,fr[4]);p.rect(X+2,y,1,h,fr[1]);if(o.diag&&i<n){const X2=Math.round(x+(i+1)*(w-3)/n);if((i+(o.odd||0))%2)p.line(X+2,y+h-3,X2,y+3,fr[2],2);else p.line(X+2,y+3,X2,y+h-3,fr[2],2)}}c(x,y,w,3);c(x,y+h-3,w,3);if(o.mid)c(x,y+fl(h*o.mid),w,2)};
const chim=(p,x,y,w,h,r=STN,o={})=>{wall(p,x,y,w,h,r,BR(6,4,3),u=>.72-u*.36);p.rect(x-1,y-2,w+2,3,r[r.length-3]);p.rect(x-1,y-2,w+2,1,r[r.length-1]);if(o.pot)for(let i=0;i<o.pot;i++){p.rect(x+1+i*5,y-6,3,4,PAL.orange[1]);p.rect(x+1+i*5,y-6,1,4,PAL.orange[2])}};
const flow=(p,x,y,w,c)=>{p.rect(x,y,w,4,WD[2]);p.rect(x,y,w,1,WD[4]);for(let i=0;i<w;i+=2){p.rect(x+i,y-2-(i%4?1:0),2,3,PAL.leaf[(i>>1)%3+1]);if(hash2(i,x,y)>.35)p.rect(x+i,y-3-(i%4?1:0),2,2,(c||[PAL.pink[2],PAL.red[2],PAL.mustard[3],PAL.white[3]])[fl(hash2(i,y,x)*4)%(c?c.length:4)])}};
const hang=(p,x,y,s,f,o={})=>{p.rect(x,y,s*13,2,STN[1]);p.rect(x+(s<0?-13:0),y,14,2,STN[1]);const X=x+s*8-7;p.rect(X+1,y+2,1,3,STN[2]);p.rect(X+12,y+2,1,3,STN[2]);p.rect(X-1,y+5,16,13,INK);p.rect(X,y+6,14,11,o.c||PLS[2]);p.rect(X,y+6,14,1,PLS[4]);f(p,X+2,y+6)};
const rose=(p,x,y,h,s,c=PAL.red)=>{const rr=RNG(s);for(let i=0;i<h*1.7;i++){const Y=y+rr()*h,X=x+Math.sin(Y*.2+s)*4+rr()*7-3;p.rect(X,Y,2,2,PAL.leaf[1+fl(rr()*3)]);if(rr()>.76){p.rect(X,Y,2,2,c[2]);p.set(X,Y,c[3])}}};
const barl=(p,x,by,r=WD)=>{drum(p,x,by-14,12,12,r,(X,Y)=>(X%4===0?-.12:0),{curve:2});p.rect(x,by-11,12,2,STN[2]);p.rect(x,by-5,12,2,STN[2]);p.ell(x+6,by-13.5,5.6,2,r[4])};
const crat=(p,x,by,w=12,h=11)=>{wall(p,x,by-h,w,h,WD,PLK(4,x),.66);p.rect(x,by-h,w,1,WD[5]);p.line(x,by-h,x+w-1,by-1,WD[1]);p.rect(x,by-h,1,h,WD[4]);p.rect(x+w-1,by-h,1,h,WD[1])};
const sack=(p,x,by,c=PLS)=>{p.ell(x,by-6,6,6,c);p.ell(x,by-12,2.6,2.4,c);p.rect(x-2,by-11,5,1,WD[2])};
const found=(p,x,by,w,h,r=STN)=>wall(p,x,by-h,w,h,r,BR(9,5,6),u=>.62-u*.18);
const HOMES={
// Larkhill: thatch, roses, and a lot of letters
int_post:{w:5,smoke:[[27,-106]],s:()=>pix(116,122,p=>{const by=118,cx=58;found(p,14,by,88,12);timb(p,14,64,88,44,PLS,WD,{n:4,diag:1});p.rect(12,63,92,3,WD[1]);chim(p,80,14,11,46,STN,{pot:1});roof(p,10,26,96,40,ROOFS.red,SHG(9,5,3),{in_:10,ov:7,L:.66});
 gable(p,38,20,40,28,PLS,FLAT_,.8,6,[WD[1],WD[3],WD[5]]);wall(p,42,48,32,16,PLS,FLAT_,.76);p.ell(58,43,8.6,8.6,WD[1]);p.ell(58,43,7,7,GLOW[2]);p.line(58,36,58,50,WD[1]);p.line(51,43,65,43,WD[1]);
 // the letter over the door is bigger than the door
 p.rect(41,58,34,21,INK);p.rect(42,59,32,19,PLS[3]);p.rect(42,59,32,1,PLS[4]);p.line(42,59,58,70,PLS[0]);p.line(73,59,58,70,PLS[0]);p.line(42,77,52,67,PLS[1]);p.line(73,77,63,67,PLS[1]);p.ell(58,70,4.4,4.4,PAL.red);p.set(57,69,PAL.red[3]);
 doorP(p,cx,by,17,30,ROOFS.red,{arch:1,pane:9});for(const x of[20,82]){win(p,x,78,13,17,{f:WD[1],arch:0,bar:6});p.rect(x-5,78,4,17,ROOFS.red[2]);p.rect(x+14,78,4,17,ROOFS.red[2]);flow(p,x-3,97,19)}
 rose(p,14,62,50,3);rose(p,98,58,56,8,PAL.pink);sack(p,38,by-1);sack(p,32,by);p.rect(29,by-13,7,5,PLS[4]);p.outline(INK,{noBottom:1})})},
// Tobit has never thrown anything away. It is all on the roof
int_farm:{w:5,smoke:[[-30,-94]],s:()=>pix(122,112,p=>{const by=108,cx=61;found(p,18,by,84,10);wall(p,18,58,84,41,WD,PLK(7,3,1),u=>.7-u*.2);p.rect(17,56,86,3,WD[1]);chim(p,26,14,12,40,PAL.tan.concat([PAL.cream[2]]));
 // thatch, thick as a mattress
 for(let j=0;j<46;j++){const t=j/46,a=22-t*16+Math.sin(j*.7)*.8,b=100+t*16;for(let X=Math.round(a);X<b;X++){const u=(X-a)/(b-a),e=j>38?Math.sin(X*1.7)*2.4:0;if(j>42+e)continue;p.set(X,16+j,tone(THA,.8-u*.26-(j>36?.3:0)+(j<5?-.12:0)+(hash2(X,fl(j/6),3)-.5)*.3+((j+fl(Math.sin(X*.2)*2))%12===0?-.2:0),X,j))}}
 for(let X=22;X<102;X+=3)p.line(X,18,X+3,22,WD[3]);p.rect(20,14,82,4,THA[4]);p.rect(20,17,82,1,WD[2]);
 p.poly([[50,40],[61,24],[72,40],[72,52],[50,52]],THA[1]);p.poly([[52,52],[52,40],[61,28],[70,40],[70,52]],PLS[2]);win(p,56,39,10,11,{f:WD[1],arch:0});
 doorP(p,cx,by,18,30,ROOFS.mustard,{pane:0});p.rect(52,by-16,18,2,WD[1]);for(const x of[24,82]){win(p,x,68,13,14,{f:WD[1],arch:0,bar:7});flow(p,x-2,84,17,[PAL.mustard[3],PAL.orange[2]])}
 // rakes, a scarecrow's spare arm, a bird who has moved in
 p.line(108,by,112,60,WD[4],2);for(let i=0;i<5;i++)p.rect(106+i*3,57,1,5,STN[4]);p.rect(106,57,13,1,STN[3]);p.line(8,by,12,66,WD[3],2);p.poly([[6,66],[18,64],[14,54]],STN[4]);p.ell(74,14,4,3,PAL.white);p.ell(78,11,2.6,2.4,PAL.white);p.rect(80,11,3,1,PAL.orange[2]);p.set(78,10,INK);
 sack(p,42,by-1,THA);p.ell(84,by-4,5,4.4,PAL.orange);p.ell(93,by-4,6,5,PAL.orange);p.rect(92,by-10,2,2,PAL.green[1]);p.ell(101,by-3,4,3.6,PAL.orange);p.outline(INK,{noBottom:1})})},
int_stable:{w:7,s:()=>pix(154,118,p=>{const by=114,cx=77;found(p,20,by,114,8);wall(p,20,56,114,51,ROOFS.teal.map(c=>mix(c,'#7c5c3c',.35)),PLK(8,4,1),u=>.62-u*.18);for(const x of[20,46,104,130]){p.rect(x,56,4,51,PLS[3]);p.rect(x+3,56,1,51,PLS[1])}
 // a barn roof, bent in the middle
 for(let j=0;j<52;j++){const hw=j<20?26+j*1.7:60+(j-20)*.42;for(let X=Math.ceil(cx-hw);X<cx+hw;X++){const u=(X-cx+hw)/hw/2,e=hw-Math.abs(X+.5-cx)<3.5;p.set(X,6+j,e?PLS[X<cx?4:2]:tone(ROOFS.teal,.62-u*.22+SHG(9,5,2)(X,j+100)+(j===20?-.2:0),X,j))}}p.rect(cx-28,4,56,3,PLS[4]);p.rect(cx-74,57,148,3,PLS[3]);p.rect(cx-74,60,148,1,WD[0]);
 // the hay door, and the horse who watches you out of it
 p.rect(cx-15,20,30,28,PLS[4]);p.rect(cx-13,22,26,24,INK);for(let i=0;i<26;i++){const h=6+hash2(i,2)*5;for(let j=0;j<h;j++)p.set(cx-13+i,45-j,THA[2+fl(hash2(i,j)*3)])}p.rect(cx-1,8,3,7,WD[2]);p.line(cx,14,cx,24,STN[4]);p.ell(cx,26,2,2,STN);
 // horseshoe the size of a gate
 for(let i=0;i<=40;i++){const a=.6+i/40*(TAU-1.2)+PI/2;p.rect(cx+Math.cos(a)*11-1,72+Math.sin(a)*11-1,4,4,i%5===2?INK:STN[a>PI*1.4?3:5])}
 p.rect(cx-14,by-34,28,34,WD[1]);wall(p,cx-12,by-32,24,32,WD,PLK(6,6,1),.66);p.line(cx-12,by-31,cx+11,by-2,PLS[3],2);p.line(cx+11,by-31,cx-12,by-2,PLS[3],2);p.rect(cx-12,by-32,24,2,PLS[4]);p.rect(cx-1,by-32,2,32,WD[0]);
 for(const x of[28,112]){p.rect(x-2,70,18,18,PLS[4]);p.rect(x,72,14,14,INK)}
 // left stall: a grey nose
 p.limb(35,86,35,77,5,4,PAL.slate);p.ell(35,85,4.4,3.6,PAL.white);p.set(33,86,INK);p.set(37,86,INK);p.poly([[31,75],[30,69],[34,73]],PAL.slate[2]);p.poly([[39,75],[40,69],[36,73]],PAL.slate[2]);p.set(32,79,INK);p.set(38,79,INK);p.rect(26,86,18,2,PLS[4]);
 for(let i=0;i<12;i++)p.rect(114+i,80+hash2(i,4)*4,1,8,THA[3]);p.rect(110,86,18,2,PLS[4]);
 // hay outside, a trough, a wheel somebody means to fix
 wall(p,2,by-16,20,16,THA,(X,Y)=>(hash2(X,Y>>1,3)-.5)*.34,.7);p.rect(7,by-16,1,16,WD[2]);p.rect(16,by-16,1,16,WD[2]);p.rect(130,by-10,20,8,WD[2]);p.rect(131,by-9,18,3,WAT[3]);p.rect(130,by-10,20,1,WD[4]);for(let i=0;i<30;i++){const a=i/30*TAU;p.rect(126+Math.cos(a)*9,by-22+Math.sin(a)*9,2,2,WD[2])}for(let i=0;i<4;i++){const a=i*PI/4;p.line(126-Math.cos(a)*8,by-22-Math.sin(a)*8,126+Math.cos(a)*8,by-22+Math.sin(a)*8,WD[3])}p.outline(INK,{noBottom:1})})},
// Highmarket: everybody builds upward, because sideways is taken
int_shop:{w:5,smoke:[[30,-136]],s:()=>pix(120,146,p=>{const by=142,cx=60;found(p,18,by,84,42);p.rect(16,98,88,3,WD[1]);timb(p,16,66,88,33,PLS,WD,{n:5,diag:1});p.rect(13,64,94,3,WD[2]);p.rect(13,64,94,1,WD[4]);chim(p,86,6,10,34,STN,{pot:1});roof(p,14,24,92,42,ROOFS.teal,SHG(8,5,4),{in_:12,ov:6,L:.64});
 for(const x of[28,72]){gable(p,x,26,22,16,ROOFS.teal,SHG(6,4,3),.7,3,ROOFS.teal.slice(3));wall(p,x+1,42,20,14,PLS,FLAT_,.8);win(p,x+6,42,10,12,{f:WD[1],arch:0})}
 for(const x of[24,48,72])win(p,x+3,73,14,16,{f:WD[1],arch:0,bar:5});
 // the shop front: glass, brass and far too many jars
 for(const x of[20,74]){p.rect(x-1,106,28,24,ROOFS.teal[1]);p.rect(x,107,26,22,GLOW[1]);wall(p,x+1,108,24,20,GLOW,FLAT_,(u,t)=>.9-t*.5);for(let r=0;r<2;r++){p.rect(x+1,116+r*9,24,1,WD[1]);for(let i=0;i<5;i++){const c=[PAL.red,PAL.green,PAL.blue,PAL.purple,PAL.orange][(i+r*2+x)%5];p.rect(x+3+i*5,111+r*9,3,5,c[2]);p.rect(x+3+i*5,110+r*9,3,1,PLS[3]);p.set(x+3+i*5,112+r*9,c[3])}}p.rect(x-2,130,30,4,ROOFS.teal[2]);p.rect(x-2,130,30,1,ROOFS.teal[4])}
 for(let X=14;X<106;X++){const s=fl((X-14)/8)%2,h=9+(((X-14)%8)>0&&((X-14)%8)<7?1:0);for(let j=0;j<h;j++)p.set(X+(X<60?-j*.3:j*.3),97+j,s?tone(ROOFS.teal,.7-j*.03,X,j):PLS[j>7?2:4])}
 doorP(p,cx,by,18,31,ROOFS.teal,{pane:12});hang(p,100,72,1,SIGN.shop);barl(p,8,by);crat(p,98,by);p.ell(104,by-13,3,3,PAL.red);p.ell(109,by-13,3,3,PAL.green);p.outline(INK,{noBottom:1})})},
int_smith:{w:5,smoke:[[32,-128],[32,-128]],s:()=>pix(132,138,p=>{const by=134,cx=66;wall(p,22,72,88,62,STN.map(c=>mix(c,'#5c3c34',.3)),BR(12,7,5),u=>.62-u*.2);roof(p,18,34,96,40,ROOFS.red.map(c=>mix(c,'#241420',.28)),SHG(9,6,3),{in_:10,ov:6,L:.62});
 // the chimney is the important part of the house
 for(let j=0;j<78;j++){const w=22-(j<40?6:0)+(j>60?4:0);wall(p,98-w/2,14+j,w,1,STN.map(c=>mix(c,'#5c3c34',.3)),BR(8,5,5),u=>.74-u*.42)}p.rect(86,11,24,5,STN[2]);p.rect(86,11,24,1,STN[5]);for(let i=0;i<20;i++)p.set(88+i,10-hash2(i,4)*2,PAL.fire[1+(i%2)]);
 // open forge on the right, under its own little roof
 p.poly([[82,86],[128,92],[128,98],[82,93]],WD[2]);p.line(82,86,128,92,WD[4]);p.rect(124,96,4,38,WD[2]);p.rect(84,94,38,40,INK);p.ell(103,128,14,10,PAL.fire[0]);p.ell(103,129,10,7,PAL.fire[1]);p.ell(103,130,6,4,PAL.fire[3]);p.rect(86,126,34,8,STN[1]);p.rect(86,126,34,1,STN[3]);flameP(p,100,126,1.1);flameP(p,107,126,.8);for(let i=0;i<5;i++){p.line(88+i*7,96,88+i*7,103+i%2*3,STN[4]);p.rect(87+i*7,103+i%2*3,3,3,STN[3])}
 doorP(p,cx,by,18,32,ROOFS.red.map(c=>mix(c,'#241420',.3)),{arch:1,th:4});win(p,28,90,14,16,{f:STN[0],arch:0,bar:6});p.rect(26,107,18,2,STN[5]);
 // crossed swords, as advertised
 p.ell(cx,62,15,15,WD[1]);p.ell(cx,62,13,13,WD[3]);p.line(cx-9,71,cx+8,53,STN[5],2);p.line(cx+9,71,cx-8,53,STN[4],2);p.line(cx-10,66,cx-5,71,PAL.brass[2],2);p.line(cx+10,66,cx+5,71,PAL.brass[2],2);
 // anvil, barrel of failures
 p.rect(8,by-9,12,3,STN[2]);p.rect(11,by-6,6,6,STN[1]);p.rect(5,by-12,17,4,STN[3]);p.rect(5,by-12,17,1,STN[5]);p.poly([[5,by-12],[0,by-11],[5,by-9]],STN[4]);barl(p,30,by);p.line(33,by-13,31,by-27,STN[5],2);p.line(37,by-13,39,by-25,STN[4],2);p.rect(29,by-22,5,1,PAL.brass[2]);p.outline(INK,{noBottom:1})})},
int_stamps:{w:5,smoke:[],s:()=>pix(116,158,p=>{const by=154,cx=58,rf=ROOFS.purple;found(p,16,by,84,34);timb(p,14,84,88,37,PLS,WD,{n:4,diag:1,odd:1});p.rect(12,119,92,3,WD[1]);timb(p,18,58,80,26,PLS,WD,{n:4});p.rect(15,82,86,3,WD[2]);
 // stepped gable, like a row of perforations
 for(let i=0;i<9;i++){const hw=8+i*5,y=14+i*5;wall(p,cx-hw,y,hw*2,6,rf,BR(8,5,3),u=>.66-u*.22);for(let k=0;k<2;k++){p.rect(cx+(k?hw-4:-hw),y-3,4,4,rf[4]);p.rect(cx+(k?hw-4:-hw),y-3,4,1,rf[5])}}
 p.ell(cx,42,11,11,rf[0]);p.ell(cx,42,9,9,PLS[3]);p.rect(cx-5,36,10,12,PAL.red[2]);p.rect(cx-5,36,10,1,PAL.red[3]);crownMark(p,cx,41,PAL.cream);for(let i=0;i<10;i++){p.set(cx-6,36+i*1.2,PLS[0]);p.set(cx+5,36+i*1.2,PLS[0])}
 for(let i=0;i<4;i++){win(p,23+i*18,63,12,15,{f:WD[1],bar:6});win(p,22+i*19,91,13,20,{f:WD[1],arch:0,bar:6})}flow(p,20,113,36);flow(p,62,113,36);
 // a stamp taller than a man in the window. Nobody has ever found an envelope for it
 for(const[x,c]of[[21,PAL.green],[75,PAL.blue]]){p.rect(x-1,125,23,23,WD[1]);p.rect(x,126,21,21,GLOW[2]);p.rect(x+3,128,15,18,PLS[4]);for(let i=0;i<8;i++){p.set(x+3,128+i*2+1,GLOW[2]);p.set(x+17,128+i*2+1,GLOW[2])}p.rect(x+5,130,11,14,c[2]);p.ell(x+10.5,136,3.6,3.6,c[3]);p.rect(x+5,141,11,3,c[1])}
 doorP(p,cx,by,17,29,rf,{arch:1,pane:9});hang(p,14,90,-1,(q,x,y)=>{SIGN.star(q,x,y)});p.outline(INK,{noBottom:1})})},
int_nib:{w:5,smoke:[[33,-128]],s:()=>pix(128,136,p=>{const by=132,cx=64,lt=R('4c200c 7c3c14 ac5c20 d8883c f4b468 fce0a0');
 // the house, and beside it the other house, which is a boot
 found(p,22,by,64,10);timb(p,22,78,62,46,PLS,WD,{n:3,diag:1});roof(p,18,44,70,36,ROOFS.mustard,SHG(8,5,6),{in_:12,ov:5,L:.68});
 for(let y=22;y<by;y++){const t=(y-22)/(by-22),a=78+(y>92?0:(92-y)*.05),b=y<86?112+Math.sin(t*5)*1.4:y<104?112+(y-86)*.45:120+Math.sqrt(Math.max(0,1-((y-118)/15)**2))*4;for(let X=Math.round(a);X<b;X++){const u=(X-a)/(b-a);p.set(X,y,tone(lt,roundL(u)*1.02+(y>by-6?-.4:0)+(vnoise(X/6,y/8,4)-.5)*.14,X,y))}}
 p.ell(95,22,18,5,lt[4]);p.ell(95,22,15,3.4,lt[0]);p.rect(78,28,34,3,lt[1]);p.rect(78,28,34,1,lt[4]);for(let i=0;i<6;i++){p.line(103,40+i*8,112,44+i*8,PLS[3]);p.line(112,40+i*8,103,44+i*8,PLS[3]);p.set(102,40+i*8,PAL.brass[3]);p.set(113,40+i*8,PAL.brass[3])}
 win(p,84,40,12,15,{f:lt[0],bar:6});win(p,84,68,12,15,{f:lt[0],bar:6});win(p,90,100,14,13,{f:lt[0],bar:6});p.rect(76,by-6,48,2,WD[0]);chim(p,99,4,8,18,STN,{pot:1});
 win(p,28,52,0,0);gable(p,36,46,26,18,ROOFS.mustard,SHG(6,4,2),.72,3,ROOFS.mustard.slice(3));wall(p,38,64,22,12,PLS,FLAT_,.8);win(p,43,63,12,12,{f:WD[1],arch:0});
 win(p,27,92,13,16,{f:WD[1],arch:0,bar:6});flow(p,25,110,18);doorP(p,cx,by,18,30,ROOFS.mustard,{pane:9});
 for(let i=0;i<4;i++){const x=24+i*5;p.rect(x,by-8,4,6,[PAL.red,PAL.blue,PAL.green,PAL.purple][i][2]);p.rect(x,by-4,6,3,[PAL.red,PAL.blue,PAL.green,PAL.purple][i][1])}p.rect(20,by-2,26,2,WD[3]);hang(p,20,84,-1,SIGN.boot);p.outline(INK,{noBottom:1})})},
int_inn:{w:7,smoke:[[-48,-132],[42,-126]],s:()=>pix(164,152,p=>{const by=148,cx=82;found(p,24,by,116,36);p.rect(20,111,124,3,WD[1]);timb(p,20,78,124,34,PLS,WD,{n:6,diag:1});p.rect(17,76,130,3,WD[2]);chim(p,28,12,12,52,STN,{pot:2});chim(p,118,18,11,44,STN,{pot:1});roof(p,18,38,128,40,ROOFS.blue,SHG(9,5,3),{in_:12,ov:7,L:.64});
 for(const x of[24,64,104]){gable(p,x,28,36,26,ROOFS.blue,SHG(7,5,x),.7,4,[WD[1],WD[3],WD[5]]);timb(p,x+2,54,32,22,PLS,WD,{n:2,diag:0});win(p,x+11,56,14,16,{f:WD[1],arch:0,bar:6})}
 // the balcony, and somebody's sheets
 for(let i=0;i<5;i++)win(p,30+i*23,84,13,18,{f:WD[1],arch:0,bar:6});p.rect(18,104,128,3,WD[3]);p.rect(18,104,128,1,WD[5]);for(let x=20;x<146;x+=6)p.rect(x,106,2,10,WD[3]);p.rect(18,115,128,3,WD[2]);p.rect(18,115,128,1,WD[4]);
 for(const[x,c]of[[24,PAL.white],[38,PAL.pink],[106,PAL.white],[122,PAL.blue]])for(let j=0;j<13;j++)for(let i=0;i<11;i++)p.set(x+i,104+j+(i%4===0?1:0),c[i%4<2?3:2]);
 for(const x of[28,112]){win(p,x,124,22,14,{f:WD[1],arch:0,bar:8});p.rect(x-2,139,26,2,WD[4])}doorP(p,cx,by,22,28,ROOFS.blue,{arch:1,th:4,pane:9});for(const x of[62,99]){p.rect(x,122,5,7,INK);p.rect(x+1,123,3,5,GLOW[3])}
 // the sign: an ostrich, asleep, dry
 p.rect(cx-24,60,48,18,INK);p.rect(cx-23,61,46,16,WD[3]);p.rect(cx-23,61,46,1,WD[5]);p.ell(cx-4,69,9,5,PAL.plum);p.line(cx+3,66,cx+10,62,PAL.cream[2],2);p.ell(cx+12,63,3,2.4,PAL.cream);p.rect(cx+14,63,3,1,PAL.orange[2]);p.line(cx-6,73,cx-6,76,PAL.cream[1]);p.line(cx-1,73,cx-1,76,PAL.cream[1]);p.line(cx+17,65,cx+20,65,PAL.white[3]);p.line(cx+20,65,cx+17,68,PAL.white[3]);p.line(cx+17,68,cx+20,68,PAL.white[3]);
 barl(p,8,by);barl(p,14,by-10);barl(p,144,by);p.outline(INK,{noBottom:1})})},
int_charm:{w:5,smoke:[],s:()=>pix(120,160,p=>{const by=156,cx=60,rf=ROOFS.plum,vio=PAL.storm;found(p,20,by,56,44);timb(p,20,82,56,32,ROOFS.plum.slice(2).concat(['#fce8f8']),WD,{n:3,diag:1});roof(p,18,50,60,34,rf,SHG(8,5,2),{in_:14,ov:5,L:.66});
 // the tower with the hat that will not stand up straight
 drum(p,68,74,38,82,PLS,BR(11,7,4),{curve:3});p.rect(66,72,42,4,rf[1]);for(let j=0;j<62;j++){const t=j/62,hw=1+t*t*8+t*16,off=Math.sin((1-t)*2.6)*12*(1-t);for(let X=Math.ceil(87+off-hw);X<87+off+hw;X++){const u=(X-87-off+hw)/hw/2;p.set(X,12+j,tone(rf,roundL(u)+SHG(7,5,3)(X,j),X,j))}}p.ell(91,11,4,4,PAL.brass);p.poly([[91,2],[93,8],[91,14],[89,8]],PAL.brass[3]);p.line(85,8,97,8,PAL.brass[3]);
 for(const[x,y]of[[80,60],[92,52],[88,38],[95,66],[78,69]]){p.set(x,y,PAL.brass[3]);p.set(x-1,y,PAL.brass[2]);p.set(x+1,y,PAL.brass[2]);p.set(x,y-1,PAL.brass[2]);p.set(x,y+1,PAL.brass[2])}
 win(p,80,86,14,22,{f:rf[0],g:vio,bar:7});win(p,80,118,14,22,{f:rf[0],g:vio,bar:7});for(const y of[86,118]){p.rect(77,y+23,20,3,rf[4]);}
 // the eye, painted on the gable, that everybody says moves
 gable(p,30,54,36,24,rf,FLAT_,.5,3,rf.slice(3));p.ell(48,71,10,6,rf[0]);p.ell(48,71,8.6,4.8,PLS[4]);p.ell(48,71,3.8,4.2,vio);p.ell(48,71,1.6,2.6,INK);p.set(47,69,PAL.white[3]);
 for(const x of[25,44])win(p,x,90,12,17,{f:WD[1],g:vio,arch:0,bar:6});win(p,26,122,16,18,{f:STN[0],g:vio,bar:7});for(let i=0;i<4;i++)p.ell(28+i*4,138,1.6,2.4,[PAL.red,PAL.green,PAL.blue,PAL.brass][i]);
 doorP(p,cx,by,17,31,rf,{arch:1,th:4});p.poly([[cx-2,by-25],[cx+3,by-25],[cx,by-19]],PAL.brass[3]);
 for(let i=0;i<5;i++){const x=20+i*9,y=113+Math.sin(i*1.3)*2;p.rect(x,y-1,1,5,WD[1]);p.ell(x,y+6,2,2.6,[vio,PAL.teal,PAL.pink,PAL.brass,vio][i])}p.ell(100,by-6,8,6,STN);p.ell(100,by-9,7,3,INK);p.ell(100,by-9,5.6,2,PAL.leaf[3]);p.outline(INK,{noBottom:1})})},
int_guild:{w:7,smoke:[],s:()=>pix(168,170,p=>{const by=166,cx=84,rf=ROOFS.slate,gs=R('3a3458 5c5680 8480a4 b0acc4 d8d4e0 f8f4f4');wall(p,26,74,116,92,gs,BR(14,8,3),u=>.68-u*.16);
 roof(p,20,44,128,32,rf,SHG(9,5,3),{in_:12,ov:6,L:.62});
 // the clock tower, and the bent iron stump where a weathercock used to be
 wall(p,cx-17,16,34,58,gs,BR(11,7,6),u=>.72-u*.3);crenel(p,cx-19,16,38,gs,{s:7,h:5});cone(p,cx,14,34,0,rf);p.poly([[cx-19,12],[cx+19,12],[cx+7,0],[cx-7,0]],(X,Y)=>tone(rf,.64-(X-cx)/60+SHG(7,4,2)(X,Y+50),X,Y));p.line(cx,0,cx+1,-1,STN[4]);p.ell(cx,36,12,12,PAL.brass);p.ell(cx,36,9.6,9.6,PLS[4]);for(let i=0;i<12;i++){const a=i*PI/6;p.set(cx-.5+Math.cos(a)*8,35.5+Math.sin(a)*8,INK)}p.line(cx,36,cx,30,INK);p.line(cx,36,cx-4,38,INK);p.set(cx,36,PAL.red[2]);win(p,cx-5,54,10,14,{f:gs[0]});
 // pediment with a flying letter on it
 gable(p,46,66,76,28,gs,FLAT_,.82,6,[gs[1],gs[4],gs[5]]);for(const s of[-1,1])for(let i=0;i<4;i++)p.line(cx+s*8,86,cx+s*(24-i*3),78+i*3,PAL.brass[i%2?2:3],2);p.rect(cx-9,79,18,12,INK);p.rect(cx-8,80,16,10,PLS[4]);p.line(cx-8,80,cx,86,PLS[0]);p.line(cx+7,80,cx,86,PLS[0]);p.ell(cx,86,2,2,PAL.red);
 p.rect(42,94,84,5,gs[4]);p.rect(42,94,84,1,gs[5]);p.rect(42,98,84,1,gs[1]);for(const x of[48,64,97,113]){drum(p,x,99,8,58,gs,(X)=>X%3===0?-.14:0,{curve:1,lit:1.1});p.rect(x-2,99,12,3,gs[5]);p.rect(x-2,by-8,12,5,gs[3]);p.rect(x-2,by-8,12,1,gs[5])}
 wall(p,58,99,6,58,gs,FLAT_,.2);doorP(p,cx,by-3,22,42,ROOFS.blue,{arch:1,th:3,pane:10});for(let i=0;i<3;i++)p.rect(44-i*3,by-4+i*2,80+i*6,2,gs[5-i]);
 for(const x of[29,126]){win(p,x,104,12,22,{f:gs[0],bar:7});win(p,x,134,12,18,{f:gs[0],bar:7})}for(const x of[32,136]){p.rect(x-3,78,1,1,INK)}banner(p,30,80,10,20,PAL.blue);banner(p,128,80,10,20,PAL.blue);
 // the wanted board
 p.rect(146,by-24,18,16,WD[1]);p.rect(147,by-23,16,14,WD[3]);p.rect(149,by-21,5,7,PLS[4]);p.rect(156,by-20,5,8,PLS[3]);p.set(151,by-18,INK);p.set(158,by-17,INK);p.rect(149,by-8,2,8,WD[1]);p.rect(159,by-8,2,8,WD[1]);p.outline(INK,{noBottom:1})})}
};
const HCOL={nor:R('10182c 1c3048 2c4c68 44708c 74a0b4 b0d0dc')};
// a hall from the far north: log walls, a roof like an upturned ship, beasts on the ridge. o: w, shields, door colour
const nordic=(o)=>pix(o.w+44,o.h||126,p=>{const W0=o.w,by=(o.h||126)-4,cx=(W0+44)/2,x0=22,rh=o.rh||62,ry=by-40-rh;found(p,x0-2,by,W0+4,8);wall(p,x0,by-44,W0,37,TIM,LOG(7,o.s),u=>.66-u*.2);
 for(let j=0;j<rh+6;j++){const t=j/(rh+6),hw=(W0/2+17)*(.12+.88*Math.pow(t,.78));for(let X=Math.ceil(cx-hw);X<cx+hw;X++){const u=(X-cx+hw)/hw/2;p.set(X,ry+j,tone(o.r||TIM,.62-u*.24+SHG(8,6,o.s)(X,ry+j)+(t>.92?-.2:0),X,ry+j))}}
 for(let j=0;j<rh*.86;j++){const t=j/(rh+6),hw=(W0/2+16)*(.12+.88*Math.pow(t,.78));for(let X=Math.ceil(cx-hw);X<cx+hw;X++){const lim=rh*(.5+.2*Math.sin(X*.13+o.s)+.12*Math.sin(X*.4)+.08*hash2(X>>1,o.s,3));if(j<lim)p.set(X,ry+j-1,tone(PAL.white,.98-(X-cx+hw)/hw*.24-(j>lim-3?.34:0),X,ry+j))}}
 // crossed boards at the ridge, each with a head
 for(const s of[-1,1]){p.line(cx-s*7,ry+13,cx+s*13,ry-9,TIM[3],3);p.line(cx-s*7,ry+12,cx+s*13,ry-10,TIM[5]);prow(p,cx+s*13,ry-14,.72,s,TIM);const ex=cx+s*(W0/2+14);prow(p,ex,by-54,.8,s,TIM)}
 p.ell(cx,ry+30,9,9,TIM[0]);p.ell(cx,ry+30,7.4,7.4,GLOW[2]);for(let i=0;i<4;i++){const a=i*PI/4;p.line(cx-Math.cos(a)*8,ry+30-Math.sin(a)*8,cx+Math.cos(a)*8,ry+30+Math.sin(a)*8,TIM[1])}
 icicles(p,x0-6,by-43,W0+12,o.s);const dw=o.dw||18;for(const s of[-1,1]){const x=cx+s*(dw/2+6)-3;for(let y=by-42;y<by;y++)for(let i=0;i<7;i++)p.set(x+i,y,tone(TIM,roundL(i/6)+(Math.abs(Math.sin(y*.26)*2.6-(i-3))<.9?.3:0),x+i,y))}doorP(p,cx,by,dw,30,o.dr||ROOFS.blue,{arch:1,th:3,fr:TIM.slice(1)});
 (o.sh||[]).forEach((c,i,A)=>{const s=i%2?1:-1,x=cx+s*(dw/2+20+fl(i/2)*15);shield(p,x,by-26,6.4,c,i%2)});for(const s of[-1,1])snowCap(p,cx+s*(W0/2+4)-14,by-3,28,4,s);if(o.f)o.f(p,cx,by,ry);p.outline(INK,{noBottom:1})});
const planks=(c)=>[mix(c[0],'#1c2440',.3),c[1],c[2],c[3]];
Object.assign(HOMES,{
int_yarrow:{w:5,smoke:[[0,-116]],s:()=>nordic({w:88,s:2,sh:[PAL.blue,PAL.red],f:(p,cx,by)=>{for(let i=0;i<4;i++)for(let j=0;j<3-fl(i/2);j++)p.ell(10+i*7,by-4-j*6,3.6,3.2,i%2?WD:TIM);p.rect(112,by-24,2,24,TIM[2]);p.rect(126,by-24,2,24,TIM[2]);p.rect(110,by-24,20,2,TIM[3]);for(let i=0;i<3;i++){p.ell(114+i*5,by-17,1.8,5,PAL.ice);p.set(114+i*5,by-21,INK)}}})},
int_furs:{w:7,smoke:[[0,-124]],s:()=>nordic({w:118,h:136,rh:70,s:5,r:HCOL.nor,dr:ROOFS.red,dw:20,sh:[PAL.red,PAL.mustard,PAL.blue,PAL.green],f:(p,cx,by)=>{for(const[x,c]of[[6,PAL.brown],[142,PAL.white]]){p.rect(x,by-34,2,34,TIM[2]);p.rect(x+14,by-34,2,34,TIM[2]);p.rect(x-1,by-35,18,2,TIM[4]);p.poly([[x+3,by-32],[x+13,by-32],[x+15,by-20],[x+12,by-9],[x+8,by-13],[x+4,by-9],[x+1,by-20]],(X,Y)=>tone(c,.7-(X-x)*.02+(hash2(X,Y>>1,3)-.5)*.3,X,Y))}}})},
int_sal:{w:5,smoke:[[-34,-120],[-34,-120],[40,-96]],s:()=>pix(134,136,p=>{const by=132,cx=67,ir=R('1c1420 34283c 54445c 7c6a80 a898a8 d8ccd4'),cu=R('4c1c10 843418 bc5c2c e4945c fcd0a0'),ro=R('140a14 2a1822 442836 624050 86606a b08c8c');
 // half of it is hill
 p.poly([[2,by],[8,84],[22,58],[50,46],[92,48],[118,66],[130,96],[132,by]],(X,Y)=>tone(ro,.56-(X-cx)/190+ROCKY(3)(X,Y)*.8,X,Y));
 // the front is a boiler that was going to be thrown away
 drum(p,28,62,78,70,ir,(X,Y)=>(Y%17===0?-.22:Y%17===1?.12:0)+(X%13===6&&Y%17===8?.3:0),{curve:4});p.ell(cx,64,39,9,ir[4]);p.ell(cx,63,36,7,ir[3]);p.rect(24,80,86,4,cu[2]);p.rect(24,80,86,1,cu[4]);for(let x=28;x<108;x+=8)p.set(x,82,cu[4]);
 wall(p,26,18,14,56,ir,BR(14,9,2),u=>.78-u*.44);p.rect(23,14,20,6,cu[2]);p.rect(23,14,20,1,cu[4]);p.rect(30,40,6,1,cu[3]);
 // pipes that go in and pipes that come out, and no two people agree which
 const pipe=(q)=>{for(let i=0;i+1<q.length;i++){const[a,b]=q[i],[c,d]=q[i+1];for(let k=0;k<5;k++)p.line(a+(a===c?k:0),b+(a===c?0:k),c+(a===c?k:0),d+(a===c?0:k),cu[[1,2,4,3,1][k]])}for(const[a,b]of q)p.rect(a-1,b-1,7,7,cu[2]),p.rect(a-1,b-1,7,1,cu[4])};pipe([[104,120],[118,120],[118,72],[98,72]]);pipe([[88,60],[88,40],[104,40],[104,52]]);
 p.ell(48,96,9,9,cu);p.ell(48,96,7,7,PLS[4]);for(let i=0;i<7;i++){const a=PI*.8+i*.23*PI;p.set(48+Math.cos(a)*5.4,96+Math.sin(a)*5.4,INK)}p.line(48,96,53,93,PAL.red[2]);win(p,80,88,16,16,{f:ir[0],g:R('8c1c1c d4401c fc8c24 fcd858'),bar:5});p.ell(88,96,9.4,9.4,0);win(p,80,88,16,16,{f:cu[1],g:R('8c1c1c d4401c fc8c24 fcd858'),bar:5,arch:1});
 for(let X=52;X<83;X++)for(let j=0;j<7;j++)p.set(X,92+j,((X+j)>>2)%2?PAL.mustard[2]:INK);doorP(p,cx,by,20,30,R('3c1410 6c2418 a83c20 d8642c f49c50'),{fr:ir});p.rect(cx-8,by-22,16,2,ir[1]);p.rect(cx-8,by-9,16,2,ir[1]);p.ell(cx-1,by-16,4,4,ir[4]);p.ell(cx-1,by-16,2,2,INK);
 // the sign says no smoking. The house is smoking
 p.rect(3,by-30,24,16,INK);p.rect(4,by-29,22,14,PAL.mustard[2]);p.ell(15,by-21,4.4,4.4,PAL.black);p.line(17,by-25,21,by-28,PAL.orange[2]);p.rect(13,by-14,3,14,WD[2]);for(let i=0;i<3;i++){p.ell(110+i*8,by-6,5,5.6,PAL.red);p.rect(106+i*8,by-9,9,1,INK);p.line(110+i*8,by-12,112+i*8,by-15,PLS[3])}p.outline(INK,{noBottom:1})})},
int_armour:{w:5,smoke:[[0,-124]],s:()=>pix(130,140,p=>{const by=136,cx=65,ro=R('140a14 2a1822 442836 624050 86606a b08c8c'),br=R('4c2408 84440c bc7418 e8ac3c fcdc7c fff8cc');
 // a helmet for a roof. It used to belong to a very big statue
 found(p,24,by,82,44,ro);wall(p,22,90,86,4,br);for(let Y=26;Y<92;Y++)for(let X=16;X<114;X++){const q=((X-cx)/47)**2+((Y-86)/60)**2;if(q>1||Y>90)continue;const u=(X-16)/98;p.set(X,Y,tone(ro.map(c=>mix(c,'#a8b0c8',.34)),roundL(u)*1.05+(Math.abs(X-cx)>40?-.08:0)+(Y%22===0?-.16:0),X,Y))}
 for(let y=14;y<92;y++){const w=4+(y<30?0:1);for(let k=-w;k<=w;k++)p.set(cx+k,y,tone(br,.8-Math.abs(k+1)*.09,cx+k,y))}for(let i=0;i<34;i++){const t=i/33,x=cx-10+t*34-Math.sin(t*3)*6,h=20-Math.abs(t-.4)*22;for(let j=0;j<h+6;j++)p.set(x,20-h*.5+j-t*2,tone(PAL.red,.8-j/h*.4+(i%3===0?-.2:0),x,j))}
 p.rect(18,78,94,8,br[2]);p.rect(18,78,94,1,br[4]);p.rect(18,85,94,1,br[0]);for(let x=22;x<110;x+=8)p.ell(x,82,1.6,1.6,br[5]);
 for(const s of[-1,1]){p.poly([[cx+s*8,62],[cx+s*34,58],[cx+s*34,66],[cx+s*8,72]],INK);p.poly([[cx+s*12,65],[cx+s*30,62],[cx+s*30,65],[cx+s*12,69]],GLOW[2]);p.poly([[cx+s*46,84],[cx+s*50,60],[cx+s*62,30],[cx+s*56,64],[cx+s*52,86]],(X,Y)=>tone(PLS,.8-(s>0?.2:0)-(Y-30)*.004,X,Y))}
 doorP(p,cx,by,20,32,R('3c1410 6c2418 a83c20 d8642c f49c50'),{arch:1,th:5,fr:br});for(const s of[-1,1]){win(p,cx+s*30-6,by-32,12,14,{f:ro[0],bar:5});shield(p,cx+s*18,by-40,0,PAL.red)}
 for(const[x,c]of[[14,PAL.steel],[116,PAL.brass]]){p.rect(x-1,by-10,3,10,WD[2]);p.poly([[x-8,by-26],[x+8,by-26],[x+6,by-10],[x-6,by-10]],(X,Y)=>tone(c,.78-(X-x+8)/22,X,Y));p.ell(x-8,by-24,3.6,3,c);p.ell(x+8,by-24,3.6,3,c);p.ell(x,by-32,5,5,c);p.rect(x-4,by-32,9,2,INK)}p.outline(INK,{noBottom:1})})},
int_barley:{w:5,smoke:[[-32,-116]],s:()=>pix(126,126,p=>{const by=122,cx=63,bk=R('4c1c18 7c3024 a84c34 cc7450 eca884');wall(p,22,72,82,50,bk,BR(8,4,5),u=>.66-u*.2);for(const x of[22,100])wall(p,x,72,5,50,STN,BR(5,7,2),.66);chim(p,26,10,13,40,bk.concat([PLS[4]]),{pot:2});roof(p,16,34,94,40,ROOFS.orange,SHG(8,5,4),{in_:16,ov:6,L:.68});
 for(let i=0;i<60;i++){const x=20+hash2(i,2,3)*86,y=60+hash2(i,3,3)*14;p.rect(x,y,2,2,PAL.leaf[1+i%3])}gable(p,46,32,34,24,PLS,FLAT_,.8,5,[WD[1],WD[3],WD[5]]);wall(p,49,56,28,16,PLS,FLAT_,.76);win(p,57,46,12,18,{f:WD[1],bar:6});
 for(const x of[31,81]){win(p,x,82,14,16,{f:PLS[1],arch:0,bar:6});p.rect(x-3,99,20,3,PLS[2])}doorP(p,cx,by,17,29,ROOFS.green,{arch:1,pane:9});
 // corn hung to dry, a cider press, pumpkins with opinions
 for(let i=0;i<9;i++){const x=28+i*9;if(Math.abs(x-cx)<12)continue;p.ell(x,79,1.8,3.4,PAL.mustard);p.line(x,75,x-2,73,PAL.green[2]);p.line(x,75,x+2,73,PAL.green[2])}p.rect(24,74,78,1,WD[1]);
 for(const[x,q]of[[9,7],[20,5],[108,8],[119,5]]){for(const k of[-2,2,-1,1,0])p.ell(x+k*q*.34,by-q*.7,q*.46,q*.78,PAL.orange);p.rect(x,by-q*1.6,2,3,PAL.green[1])}p.poly([[5,by-7],[8,by-7],[6,by-10]],INK);p.poly([[9,by-7],[12,by-7],[11,by-10]],INK);p.rect(5,by-4,8,1,INK);p.outline(INK,{noBottom:1})})},
int_cross:{w:7,smoke:[[-44,-124],[52,-112]],s:()=>pix(160,142,p=>{const by=138,cx=80,r1=ROOFS.blue,r2=ROOFS.red;
 // two brothers built it from either end. They met in the middle and were not speaking
 found(p,22,by,58,12);timb(p,22,78,58,48,PLS,WD,{n:3,diag:1,mid:.5});roof(p,16,34,70,46,r1,SHG(9,5,3),{in_:8,ov:6,L:.68});wall(p,80,70,58,68,STN,BR(12,7,4),u=>.62-u*.2);for(let j=0;j<44;j++)for(let X=80+0;X<146-(43-j)*.18;X++){const u=(X-80)/66;p.set(X,28+j,tone(THA,.8-u*.26-(j>36?.24:0)+(hash2(X,fl(j/5),4)-.5)*.3,X,j))}p.rect(80,26,58,3,THA[4]);
 for(let y=26;y<by-30;y++){const k=y%7<3?-1:1;p.rect(cx-2+k,y,3,1,WD[2]);p.rect(cx-2+k,y,1,1,WD[4])}chim(p,30,12,12,40,STN,{pot:2});chim(p,122,18,12,26,R('4c1c18 7c3024 a84c34 cc7450 eca884 fcd8c0'));
 gable(p,30,40,28,22,r1,SHG(6,4,2),.76,3,r1.slice(3));wall(p,33,62,22,14,PLS,FLAT_,.8);win(p,38,60,12,13,{f:WD[1],arch:0});p.ell(112,50,9,8,THA[0]);win(p,106,44,12,13,{f:STN[0],bar:6});
 for(const x of[28,56]){win(p,x,84,13,13,{f:WD[1],arch:0,bar:6});win(p,x,104,13,13,{f:WD[1],arch:0,bar:6})}for(const y of[78,102])for(const x of[96,118])win(p,x,y,11,18,{f:STN[0],bar:6});
 doorP(p,cx,by,22,34,ROOFS.green,{pane:0});p.rect(cx,by-34,1,34,INK);for(let Y=by-33;Y<by;Y++)for(let X=cx+1;X<cx+11;X++)p.set(X,Y,tone(r2,.6-(X-cx)*.02+((X%5)===0?-.2:0),X,Y));
 p.rect(cx-22,by-54,44,14,INK);p.rect(cx-21,by-53,21,12,PAL.blue[2]);p.rect(cx,by-53,21,12,PAL.red[2]);p.rect(cx-14,by-49,8,4,PLS[4]);p.rect(cx-14,by-51,3,2,PLS[4]);p.ell(cx+10,by-47,3.6,3.6,PAL.mustard);p.rect(cx+8,by-49,5,1,PLS[4]);barl(p,142,by);barl(p,6,by);p.outline(INK,{noBottom:1})})},
int_farrier:{w:5,smoke:[[34,-106]],s:()=>pix(124,116,p=>{const by=112,cx=62;wall(p,20,64,84,48,STN,BR(12,7,8),u=>.64-u*.2);chim(p,90,8,12,44,STN);roof(p,14,28,96,38,ROOFS.orange.map(c=>mix(c,'#2c1810',.2)),SHG(9,5,5),{in_:14,ov:6,L:.64});
 for(let i=0;i<=60;i++){const a=PI*.86+i/60*PI*1.28;for(let k=0;k<7;k++)p.set(cx+Math.cos(a)*(20+k),by-26+Math.sin(a)*(20+k)*1.05,i%9===4&&k===3?INK:STN[[1,3,4,5,4,3,1][k]])}doorP(p,cx,by,20,32,WD,{});for(const x of[25,87]){win(p,x,80,12,14,{f:STN[0],arch:0,bar:6})}
 for(let i=0;i<6;i++){const x=26+i*14;for(let k=0;k<=12;k++){const a=PI*.1+k/12*PI*.8;p.rect(x+Math.cos(a)*-4,58+Math.sin(a)*-5+6,2,2,PAL.steel[2])}}p.rect(8,by-9,12,3,STN[2]);p.rect(11,by-6,6,6,STN[1]);p.rect(5,by-12,17,4,STN[3]);p.rect(5,by-12,17,1,STN[5]);barl(p,106,by);p.outline(INK,{noBottom:1})})},
int_sedge:{w:5,smoke:[[-26,-118]],s:()=>pix(136,140,p=>{const by=136,cx=68,cp=R('3c0c2c 6c1c3c a83448 d85c54 f49474 fcd0a4'),st=R('5c5440 8c8464 bcb48c dcd8b4 f4f4dc');
 // it was already here, and already this big. She only added the door
 for(let y=62;y<by;y++){const t=(y-62)/(by-62),hw=26+Math.pow(t,2.2)*20+Math.sin(t*3)*2;for(let X=Math.ceil(cx-hw);X<cx+hw;X++){const u=(X-cx+hw)/hw/2;p.set(X,y,tone(st,roundL(u)*1.04+(vnoise(X/3,y/12,4)-.5)*.24-(y<76?(76-y)*.03:0),X,y))}}
 for(let Y=12;Y<76;Y++)for(let X=2;X<134;X++){const q=((X-cx)/65)**2+((Y-66)/(Y<66?54:11))**2;if(q>1)continue;if(Y>=64){p.set(X,Y,tone(st,.5-(X-cx)/200+(fl(Math.atan2(Y-60,X-cx)*22)%2?-.16:0.06),X,Y));continue}const u=(X-2)/132,v=(66-Y)/54;p.set(X,Y,tone(cp,.26+v*.42+(.5-u)*.32,X,Y))}
 for(const[x,y,a,b]of[[44,36,10,7],[80,28,8,5],[104,46,9,7],[22,54,8,5],[66,50,9,5],[92,60,6,3],[58,20,5,3],[120,60,4,3]]){p.ell(x,y,a,b,st[2]);p.ell(x-1,y-1,a-1.6,b-1.2,st[4])}
 for(let j=0;j<34;j++){const x=38+Math.sin(j*.16)*4;wall(p,x,6+j,9,1,STN,BR(6,4,3),u=>.72-u*.4)}p.rect(36,3,14,4,STN[3]);p.poly([[34,3],[52,3],[43,-5]],STN[4]);
 doorP(p,cx,by,18,30,ROOFS.green,{arch:1,th:4,fr:WD,pane:8});win(p,34,94,14,15,{f:WD[1],bar:6});win(p,90,90,13,16,{f:WD[1],bar:6});for(const[x,w]of[[31,20],[87,19]]){p.ell(x+w/2,by-26+(x>50?-3:0),w*.6,3.4,cp);p.ell(x+w/2,by-24+(x>50?-3:0),w*.44,1.6,st[2])}
 // bottles on strings, a frog who pays no rent, a very large pot
 for(let i=0;i<8;i++){const x=14+i*15.4;if(Math.abs(x-cx)<14)continue;const l=5+hash2(i,3)*9;p.rect(x,74,1,l,INK);const c=[PAL.green,PAL.purple,PAL.teal,PAL.mustard][i%4];p.rect(x-1,74+l,3,2,WD[3]);p.ell(x+.5,79+l,2.6,3.4,c);p.set(x-1,78+l,c[3])}
 p.ell(16,by-8,11,8.4,PAL.black);p.ell(16,by-13,10,3.4,INK);p.ell(16,by-13,8,2.4,PAL.green[3]);p.ell(13,by-14,1.6,1.2,PAL.white[3]);p.ell(118,by-5,7,5,PAL.green);p.ell(114,by-11,2.6,2.6,PAL.green);p.ell(121,by-11,2.6,2.6,PAL.green);p.set(114,by-11,INK);p.set(121,by-11,INK);p.line(113,by-6,122,by-6,PAL.green[0]);for(const x of[104,111,127])for(let i=0;i<5;i++)p.line(x,by,x+(i-2)*3,by-9+Math.abs(i-2)*2,PAL.leaf[1+i%3]);ivy(p,24,100,20,34,5);p.outline(INK,{noBottom:1})})},
int_gull1:{w:5,smoke:[],s:()=>pix(118,150,p=>{const by=146,cx=59,wb=R('3c5474 6484a8 94b4cc c4d8e4 e8f0f4 ffffff');wall(p,24,56,70,90,wb,PLK(5,3),u=>.74-u*.24);for(const x of[24,91])p.rect(x,56,3,90,wb[5]);
 for(let j=0;j<44;j++){const hw=j<16?12+j*1.5:36+(j-16)*.28;for(let X=Math.ceil(cx-hw);X<cx+hw;X++){const e=hw-Math.abs(X+.5-cx)<3;p.set(X,14+j,e?wb[X<cx?5:3]:tone(wb,.72-(X-cx+hw)/hw*.13+PLK(5,3)(X,14+j),X,j))}}for(const s of[-1,1])for(let j=0;j<46;j++){const hw=j<16?13+j*1.5:37+(j-16)*.28;for(let k=0;k<7;k++)p.set(cx+s*(hw+k),13+j,tone(ROOFS.blue,(s<0?.72:.42)+SHG(5,5,2)(k,j),k,j))}p.rect(cx-14,11,28,4,ROOFS.blue[3]);p.rect(cx-14,11,28,1,ROOFS.blue[5]);
 // hoist, hatch, and a net the size of a sail
 p.rect(cx-2,4,4,14,WD[3]);p.rect(cx-2,4,18,3,WD[3]);p.rect(cx-2,4,18,1,WD[5]);p.line(cx+13,7,cx+13,36,PLS[2]);p.rect(cx+11,36,5,3,STN[3]);sack(p,cx+13,51);p.rect(cx-12,28,24,28,wb[5]);p.rect(cx-10,30,20,24,INK);for(let i=0;i<20;i++)p.set(cx-10+i,53-hash2(i,3)*4,PLS[2]);
 for(let j=0;j<54;j++)for(let i=0;i<34+j*.2;i++){if((i+j)%6===0||((i-j)%6+6)%6===0)p.set(62+i-j*.05,62+j+Math.sin(i*.2)*3,PLS[j%12<6?1:2])}for(let i=0;i<5;i++)p.ell(66+i*8,117+Math.sin(i*2)*2,2.8,2.8,[PAL.red,PAL.mustard,PAL.teal][i%3]);
 win(p,31,66,16,18,{f:wb[5],arch:0,bar:6});win(p,31,102,14,17,{f:wb[5],arch:0,bar:6});p.rect(28,120,20,2,wb[5]);doorP(p,cx,by,17,29,ROOFS.blue,{pane:9,fr:[wb[1],wb[2],wb[3],wb[4],wb[5],wb[5]]});crat(p,96,by,16,12);p.ell(104,by-14,6,2.6,PAL.steel);p.ell(100,by-15,3,1.6,PAL.steel[3]);barl(p,8,by);p.outline(INK,{noBottom:1})})},
int_gull2:{w:5,smoke:[[36,-104]],s:()=>pix(152,112,p=>{const by=108,cx=76,hu=R('4c1810 803020 b04c2c d87c48 f4b47c fce0b4');
 // a ship, upside down, doing something useful at last
 wall(p,30,66,92,42,PLS,PLK(6,2),u=>.76-u*.2);for(let j=0;j<54;j++){const t=j/54;for(let X=4;X<148;X++){const u=(X-4)/144,top=12+Math.pow(Math.abs(u-.5)*2,3.2)*34-(u<.1?(0.1-u)*60:0);if(14+j<top)continue;const edge=u<.05?66-(0.05-u)*200:u>.95?66-(u-.95)*200:66;if(14+j>edge)continue;p.set(X,14+j,tone(j>45?[hu[0],hu[1],PLS[3],PLS[4],PLS[4]]:hu,.86-t*.44-(u>.5?(u-.5)*.3:0)+PLK(6,4)(X,Math.round(14+j-top*.4)),X,j))}}
 p.line(20,20,132,20,WD[1],2);p.rect(6,60,140,3,PLS[4]);p.rect(6,63,140,1,hu[0]);p.line(8,44,2,30,WD[3],3);chim(p,108,8,10,24,STN,{pot:1});
 p.ell(48,40,7,7,PAL.brass);p.ell(48,40,5,5,GLOW[3]);p.ell(76,38,7,7,PAL.brass);p.ell(76,38,5,5,GLOW[3]);p.ell(104,42,7,7,PAL.brass);p.ell(104,42,5,5,GLOW[3]);
 for(let i=0;i<4;i++)p.rect(14+i*5,50,3,7,PLS[4]);doorP(p,cx,by,17,29,ROOFS.teal,{arch:1,pane:9});for(const x of[38,98]){win(p,x,76,15,15,{f:ROOFS.teal[1],arch:0,bar:6});flow(p,x-2,93,19)}
 // the rudder, a wash line, an anchor holding the whole thing down
 p.rect(142,64,5,34,WD[3]);p.rect(142,64,1,34,WD[5]);p.line(126,72,142,72,PLS[1]);p.rect(128,73,6,9,PAL.white[3]);p.rect(136,73,5,7,PAL.red[2]);p.line(12,66,12,by-4,STN[3],2);p.rect(7,74,11,2,STN[3]);p.ell(12,65,3,3,STN);p.line(12,by-3,5,by-9,STN[4],2);p.line(12,by-3,19,by-9,STN[4],2);for(let i=0;i<8;i++)p.rect(16+i*2,64+i%2,2,2,STN[4]);p.outline(INK,{noBottom:1})})},
int_shop2:{w:5,smoke:[],s:()=>pix(124,136,p=>{const by=132,cx=62,wb=R('6c2c20 a04c30 cc7c4c e8ac78 fcd8ac fff4dc');wall(p,22,62,80,70,wb,PLK(5,7),u=>.76-u*.2);roof(p,16,32,92,32,ROOFS.red,SHG(8,5,7),{in_:14,ov:6,L:.66});
 // the fish on the roof was real once. It has been painted since
 for(let i=0;i<76;i++){const t=i/76,h=13*Math.sin(Math.min(1,t*1.12)*PI)**.6;for(let k=-h;k<=h;k++)p.set(22+i,24+k,tone(k<-h*.2?PAL.teal.concat(['#c4f4dc']):PAL.steel,.72-k/h*.24+(((i+Math.round(k*2))%7)===0?-.12:0),22+i,24+k))}p.poly([[92,24],[112,10],[106,24],[112,38]],(X,Y)=>tone(PAL.teal,.7-(X-92)*.02,X,Y));p.poly([[52,13],[68,3],[74,14]],PAL.teal[2]);p.ell(32,20,4,4,PAL.white);p.ell(32,20,2,2,INK);p.line(22,28,31,29,INK);p.poly([[48,26],[60,32],[50,34]],PAL.teal[1]);
 for(let X=16;X<108;X++){const s=fl((X-16)/8)%2;for(let j=0;j<11;j++)p.set(X+(X-cx)*j*.008,82+j,s?tone(ROOFS.red,.8-j*.04,X,j):PLS[j>8?2:4])}win(p,28,66,12,13,{f:wb[0],arch:0});win(p,84,66,12,13,{f:wb[0],arch:0});win(p,56,66,12,13,{f:wb[0],arch:0});
 for(const x of[26,76]){win(p,x,96,22,18,{f:wb[0],arch:0,bars:0});for(let i=0;i<4;i++){p.line(x+3+i*5,97,x+3+i*5,108-i%2*3,STN[4]);p.rect(x+2+i*5,107-i%2*3,3,3,[PAL.red,PAL.brass,PAL.blue,PAL.green][i][2])}p.rect(x-2,115,26,2,wb[5])}doorP(p,cx,by,17,30,ROOFS.blue,{pane:10});
 for(const[x,y]of[[2,0],[2,-11],[108,0]]){p.rect(x,by-11+y,15,11,WD[3]);for(let i=0;i<4;i++)p.rect(x+1+i*4,by-10+y,2,9,INK);p.rect(x,by-11+y,15,1,WD[5])}for(let i=0;i<5;i++)p.line(112+i*2,by-12,110+i*3,by-42,WD[i%2?4:3]);p.outline(INK,{noBottom:1})})},
int_gull3:{w:5,smoke:[],s:()=>pix(140,160,p=>{const by=156,cx=70,hu=R('241010 482018 743420 a45830 d08c4c f0c488');
 // the back end of the *Cormorant*, which is the only end they found
 p.rect(cx-2,4,5,60,WD[2]);p.rect(cx-2,4,1,60,WD[4]);p.rect(cx-20,20,42,3,WD[3]);for(let i=0;i<18;i++){const w=30-i*.6;p.set(cx+4+i,8+Math.sin(i*.4)*2,PAL.red[2]);}for(let j=0;j<12;j++)for(let i=0;i<24;i++)p.set(cx+4+i,6+j+Math.sin(i*.35)*2,PAL.blue[i%9<5?2:1]);p.ell(cx+15,12,3.4,3.4,PAL.white);p.rect(cx+13,12,2,1,INK);p.rect(cx+16,12,2,1,INK);p.line(cx,22,18,72,PLS[1]);p.line(cx,22,122,72,PLS[1]);for(let i=1;i<6;i++)p.line(cx-i*8.6,22+i*8,cx+i*8.6,22+i*8,PLS[0]);
 for(let j=0;j<60;j++){const t=j/60,hw=54-t*6+Math.sin(t*PI)*3;for(let X=Math.ceil(cx-hw);X<cx+hw;X++){const u=(X-cx+hw)/hw/2;p.set(X,62+j,tone(hu,.68-u*.26+PLK(6,3)(X,62+j),X,j))}}for(const y of[60,86,118]){p.rect(cx-57,y,114,4,PAL.brass[2]);p.rect(cx-57,y,114,1,PAL.brass[3]);p.rect(cx-57,y+3,114,1,PAL.brass[0])}
 for(let i=0;i<5;i++)win(p,cx-45+i*19,67,14,17,{f:hu[0],arch:.8,bar:5});for(let i=0;i<4;i++)win(p,cx-46+i*(i>1?21:21)+(i>1?14:0),93,15,21,{f:hu[0],arch:.8,bar:6});wall(p,24,122,92,34,STN,BR(12,7,3),u=>.62-u*.2);
 // carved curls and a lady who has seen enough sea
 for(const s of[-1,1]){for(let i=0;i<26;i++){const a=i*.32,r=9-i*.32;p.rect(cx+s*(55+Math.cos(a)*r*.6),74+Math.sin(a)*r,2,2,PAL.brass[i%3?2:3])}p.rect(cx+s*52-3,46,6,10,INK);p.rect(cx+s*52-2,47,4,8,GLOW[3]);p.rect(cx+s*52-3,44,6,2,PAL.brass[2])}p.rect(cx-26,111,52,8,INK);p.rect(cx-25,112,50,6,PAL.blue[1]);for(let i=0;i<9;i++)p.rect(cx-22+i*5,113,3,4,PAL.brass[2+(i%2)]);
 doorP(p,cx,by,18,30,ROOFS.mustard,{arch:1,th:4,pane:9});for(const x of[34,92])win(p,x,130,13,16,{f:STN[0],bar:6});barl(p,8,by);p.rect(118,by-6,14,6,STN[2]);p.rect(122,by-10,18,5,PAL.black[1]);p.rect(122,by-10,18,1,PAL.black[3]);p.ell(139,by-8,2.4,3,INK);p.outline(INK,{noBottom:1})})},
int_home:{w:5,smoke:[[-28,-104]],s:()=>pix(120,118,p=>{const by=114,cx=60,rf=S&&S.f&&S.f['home:roof']?ROOFS[S.f['home:roof']]:ROOFS.orange;found(p,18,by,84,14);wall(p,18,64,84,37,PLS,(X,Y)=>(vnoise(X/7,Y/6,2)-.5)*.14,u=>.84-u*.2);for(const x of[18,44,73,99]){p.rect(x,62,3,40,WD[2]);p.rect(x,62,1,40,WD[4])}p.rect(16,61,88,3,WD[2]);chim(p,26,10,12,38,STN,{pot:1});roof(p,12,24,96,40,rf,SHG(9,5,4),{in_:14,ov:6,L:.68});
 p.ell(cx+14,42,13,12,rf[1]);p.ell(cx+14,43,10.4,10,PLS[3]);win(p,cx+7,36,14,15,{f:WD[1],bar:6});for(const x of[24,82]){win(p,x,72,14,16,{f:WD[1],arch:0,bar:6});p.rect(x-5,72,4,16,ROOFS.teal[2]);p.rect(x+15,72,4,16,ROOFS.teal[2]);flow(p,x-2,90,18)}doorP(p,cx,by,18,31,ROOFS.teal,{arch:1,th:4,pane:9});
 p.rect(8,by-16,2,16,WD[2]);p.rect(3,by-24,12,9,PAL.red[2]);p.rect(3,by-24,12,1,PAL.red[3]);p.rect(5,by-20,8,1,INK);p.rect(15,by-26,1,6,PAL.mustard[3]);p.rect(15,by-27,4,3,PAL.mustard[2]);rose(p,103,70,38,6,PAL.mustard);p.outline(INK,{noBottom:1})})}
});
// Barrowmoor's gravedigger, and a hole in a tree where a ranger lives
Object.assign(HOMES,{
int_mort:{w:5,smoke:[[26,-108]],s:()=>pix(124,126,p=>{const by=122,cx=62,st=R('14182c 262e48 424e6c 64728e 909cb4 c8d0dc');wall(p,24,64,76,58,st,BR(11,7,4),u=>.62-u*.2);chim(p,82,12,11,40,st,{});for(let j=0;j<46;j++){const t=j/46,off=Math.sin(t*2)*4;const a=30-t*14+off,b=94+t*14+off*.4;for(let X=Math.round(a);X<b;X++)p.set(X,22+j,tone(ROOFS.black,.62-(X-a)/(b-a)*.22+SHG(8,5,5)(X,j+100)+(hash2(X>>3,j>>2,6)>.93?-.3:0),X,j))}p.rect(28,20,68,2,ROOFS.black[4]);
 gable(p,44,18,34,28,st,BR(9,6,3),.66,4,[st[0],WD[2],WD[3]]);p.ell(61,37,6.4,6.4,st[0]);p.ell(61,37,5,5,R('1c5c5c 38a08c 84e4c0 e0fff0'));doorP(p,cx,by,17,30,ROOFS.black.slice(1),{arch:1,th:4,fr:st});win(p,32,82,13,17,{f:st[0],bar:6});win(p,80,82,13,17,{f:st[0],bar:6});
 // tools of the trade, a crow, a very comfortable bench
 p.line(14,by,17,by-40,WD[3],2);p.poly([[11,by-40],[21,by-40],[20,by-54],[13,by-54]],st[4]);p.line(108,by,106,by-38,WD[3],2);p.line(99,by-38,113,by-37,st[4],2);p.ell(88,15,4,3,PAL.black);p.ell(92,12,2.4,2.4,PAL.black);p.rect(94,12,3,1,PAL.mustard[2]);for(const[x,q]of[[4,9],[116,8]]){p.ell(x+2,by-q,5,q*.7,st);p.rect(x-3,by-q,10,q,st[3]);p.rect(x-1,by-q,6,1,st[1])}ivy(p,24,66,26,40,6,R('0c2c2c 1c4c40 34705c 58987c'));p.outline(INK,{noBottom:1})})},
int_fenn:{w:5,smoke:[],s:()=>pix(150,176,p=>{const by=172,cx=75,b=R('1c1018 38201e 5a3626 82542e ac7a42 d4a868'),c=R('0c2c30 143c38 1e5c40 34804a 64ac58 a4d878'),bark=(X,Y)=>(Math.sin(X*.42+Math.sin(Y*.07)*2.4)+Math.sin(X*.13+Y*.03)*.8)*.14;crown(p,cx,48,68,42,c.slice(0,5),30,6,[14,20]);
 p.poly([[36,by],[50,140],[52,96],[44,60],[106,60],[98,96],[100,140],[114,by]],(X,Y)=>tone(b,.7-(X-36)/140+bark(X,Y),X,Y));for(const s of[-1,1])for(let i=0;i<80;i++){const t=i/80,X=cx+s*(26+t*40),Y=by-26+t*24,r=7-t*4;for(let k=-r;k<=r;k++)p.set(X,Y+k,tone(b,.66-(k+r)/r*.22,X,Y+k))}
 // a platform, a rope ladder, a little house on it, and washing
 p.rect(18,92,114,5,WD[3]);p.rect(18,92,114,1,WD[5]);p.rect(18,96,114,1,WD[0]);for(let x=20;x<132;x+=9){p.rect(x,80,2,12,WD[3])}p.rect(18,80,114,2,WD[4]);for(const s of[-1,1])p.line(cx+s*50,97,cx+s*26,122,WD[2],3);wall(p,82,58,40,34,WD,PLK(5,2,1),u=>.72-u*.2);for(let j=0;j<22;j++){const hw=4+j*1.15;for(let X=Math.ceil(102-hw);X<102+hw;X++)p.set(X,38+j,tone(ROOFS.green,.72-(X-102+hw)/hw*.14+SHG(6,4,3)(X,j),X,j))}win(p,96,66,12,14,{f:WD[1],bar:5});
 for(let y=97;y<by-4;y+=6){p.rect(24,y,12,2,WD[4])}p.rect(24,97,1,by-100,PLS[1]);p.rect(35,97,1,by-100,PLS[1]);p.line(18,84,2,76,PLS[1]);
 doorP(p,cx,by,18,32,ROOFS.green,{arch:1,th:4,fr:WD,pane:9});win(p,58,112,11,14,{f:b[0],bar:5});win(p,84,122,10,12,{f:b[0],bar:5});for(const[x,y]of[[56,142],[94,146]]){p.ell(x,y,7,3,PAL.orange);p.ell(x,y+2,5,1.4,PLS[3])}p.rect(50,100,1,10,b[0]);p.rect(47,110,7,9,INK);p.rect(48,111,5,7,GLOW[2]);
 for(const[x,y,rx,ry,n,s]of[[36,34,34,24,12,8],[112,28,34,22,12,9],[72,18,44,16,12,4]])crown(p,x,y,rx,ry,c,n,s,[9,15]);p.outline(C('#0a1c24'),{noBottom:1})})}
});
// what a word like "house" on the map really draws. o.to says whose it is
for(const k in HOMES){const H1=HOMES[k];BIGP['home:'+k]={w:H1.w,h:4,door:1,s:()=>_pr['home:'+k+(k==='int_home'?S&&S.f&&S.f['home:roof']||'':'')]||(_pr['home:'+k+(k==='int_home'?S&&S.f&&S.f['home:roof']||'':'')]=H1.s().cv()),over:(g,X,Y)=>smokeUp(g,X,Y,H1.smoke)}}
function smokeUp(g,X,Y,L){if(!L)return;for(const[a,b]of L)for(let i=0;i<4;i++){const t=((G.t*.6+i*30+a)%120)/120,r=1.5+t*4.5;g.globalAlpha=.34*(1-t);g.fillStyle='#e8ecf8';g.beginPath();g.arc(Math.round(X+a+Math.sin(t*5+i)*3+t*9),Math.round(Y+b-t*30),r,0,TAU);g.fill()}g.globalAlpha=1}
