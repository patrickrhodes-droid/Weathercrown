// ================= THE BIG ONES, drawn again: same size underfoot, a good deal more to look at =================
{const BG=R('0c2c24 1a4c30 2c7038 4c9c44 80c858 c0ec84'),TH_=R('7c4c14 b8842c e8b848 fce488'),GUM=R('4c1030 8c2850 cc5078 f08ca4'),MAGMA=R('7c1810 d03c18 f48428 fcc848 fff4b0'),SHELL=R('1c2038 303a58 4c5a7c 6c7ea0 94a8c4 c8d8e8'),KIL=R('6c2810 a04418 d46c28 f09844 fcc478'),FUR=R('7c90bc a4b8dc c8d8f0 e4eefc ffffff'),FACE=R('2c3c60 44587c 6880a4 94acc8'),PLUM=R('2c0c34 4c1c50 74346c 9c5088 c47cac ecb4d4'),CRB=R('6c200c a83c14 dc6820 f49c44 fccc84'),RAV=R('0c0a18 1c182c 302848 4c4068 746490 a898c4');
const tex=(p,cx,cy,rx,ry,r,f,o={})=>{for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry,q=u*u+v*v;if(q>1||o.clip&&!o.clip(x,y))continue;const l=(-u*.45-v*.65+Math.sqrt(1-q)*.62+.35)/1.35;p.set(x,y,tone(r,l+(f?f(x,y,u,v):0),x,y,.3))}};
// Bramblejaw: a hedge that got ideas
MOB.jaw=f=>pix(84,70,p=>{const cx=42,cy=38,dz=f===2,op=f===1?10:f===0?2:4,leaf=(x,y)=>(hash2(x>>1,y>>1,4)-.5)*.34+(Math.sin(x*.5+y*.9)>.7?.1:0);
 // thorns round the back, and creepers trailing off
 for(let i=0;i<13;i++){const a=PI*.86+i*PI*1.28/12,l=30+(i%3)*3.4;p.poly([[cx+Math.cos(a-.11)*20,cy+Math.sin(a-.11)*17],[cx+Math.cos(a)*l*1.12,cy+Math.sin(a)*l],[cx+Math.cos(a+.11)*20,cy+Math.sin(a+.11)*17]],(x,y)=>TH_[(x+y)%3?(i%2?1:2):3])}
 for(const s of[-1,1])for(let k=0;k<16;k++){const t=k/15;p.ell(cx+s*(18+t*20),cy+16+Math.sin(t*5)*4+t*4,3-t*1.6,2.6-t,BG.slice(0,4));if(k%4===2)p.poly([[cx+s*(18+t*20),cy+12+t*8],[cx+s*(21+t*20),cy+7+t*8],[cx+s*(22+t*20),cy+13+t*8]],TH_[2])}
 // lower jaw, gums, throat, tongue
 tex(p,cx,cy+8+op,24,15,BG,leaf);p.ell(cx,cy+3,20,5+op,GUM);if(op>3){p.ell(cx,cy+4,16,3+op*.8,'#280818');p.ell(cx+2,cy+7+op*.5,9,2+op*.3,GUM.slice(1));p.line(cx-3,cy+6+op*.5,cx+8,cy+7+op*.5,GUM[1])}
 // upper head
 tex(p,cx,cy-3-op*.4,27,17,BG,leaf);for(let i=0;i<26;i++){const a=hash2(i,1,7)*TAU,q=Math.sqrt(hash2(i,2,7)),x=cx+Math.cos(a)*q*24,y=cy-4-op*.4+Math.sin(a)*q*14;if(y>cy+1)continue;p.poly([[x-3,y+1],[x,y-2],[x+3,y+1],[x,y+2]],BG[2+i%4]);p.set(x,y,BG[1])}
 // teeth, none of them straight
 for(let i=0;i<9;i++){const x=cx-21+i*4.8,h=i%2?8:6;p.poly([[x,cy+2-op*.3],[x+2.2,cy+2+h-op*.1],[x+4.6,cy+2-op*.3]],BON[i%3?4:3]);if(op>3&&i<8)p.poly([[x+2,cy+6+op],[x+4.2,cy-1+op],[x+6.4,cy+6+op]],BON[3])}
 // brows of bark over small bad eyes
 for(const s of[-1,1]){const x=cx+s*10,y=cy-7-op*.3;if(dz){p.line(x-4,y-4,x+4,y+4,INK,2);p.line(x+4,y-4,x-4,y+4,INK,2);p.ell(x,y-12+s,1.6,1.6,'#fcd858')}else{p.ell(x,y,6.4,6,BG[0]);p.ell(x,y,5,4.8,R('a83c10 f0a020 fce060 fff8c0'));p.ell(x-s*1.2,y+.6,1.5,3.4,INK);p.set(x-s*2.4,y-2,'#fff');p.poly([[x-s*8,y-1],[x-s*7,y-5],[x+s*8,y-9],[x+s*8,y-5]],WD[2]);p.line(x-s*7,y-5,x+s*8,y-9,WD[4])}}
 // a crown of what grew there first: toadstools, a nest nobody has told
 for(const[x,h,c]of[[cx-13,5,ROOFS.red],[cx-6,8,ROOFS.orange],[cx+15,6,ROOFS.red]]){const y=cy-19-op*.4+Math.abs(x-cx)*.22;p.rect(x-1,y-h+3,3,h,PLS[3]);p.ell(x,y-h+2,4.4,3,c);p.set(x-2,y-h+1,'#fff');p.set(x+1,y-h+2,'#fff')}p.ell(cx+5,cy-20-op*.4,7,3,WD);p.ell(cx+3,cy-22-op*.4,2,2.4,PLS.slice(2));p.ell(cx+7,cy-22-op*.4,2,2.4,PLS.slice(2));p.outline(INK)});
// Kilnback: a kiln that learned to walk
MOB.kiln=f=>pix(80,68,p=>{const cx=40,b=KIL,w=f===1?1:0;
 if(f===3){tex(p,cx,46,30,18,b,(x,y)=>(vnoise(x/5,y/4,3)-.5)*.2);tex(p,cx,46,21,12,PLS,(x,y)=>y%5<1?-.3:0);for(const s of[-1,1]){p.limb(cx+s*20,34,cx+s*26,20,5,3.6,b);p.limb(cx+s*17,56,cx+s*24,64,5,3.6,b);for(let i=0;i<3;i++)p.poly([[cx+s*(24+i*2)-1,20],[cx+s*(25+i*2),14],[cx+s*(26+i*2)+1,20]],BON[3])}tex(p,cx,22,10,9,b);for(const s of[-1,1]){p.line(cx+s*4-2,18,cx+s*4+2,22,INK,2);p.line(cx+s*4+2,18,cx+s*4-2,22,INK,2)}p.ell(cx,27,3,1.6,INK);p.outline(INK);return}
 for(const s of[-1,1]){p.limb(cx+s*21,50,cx+s*25,63-(s>0?w:1-w)*2,6,5.4,b);for(let i=0;i<3;i++)p.rect(cx+s*25-5+i*4,64-(s>0?w:1-w)*2,3,3,BON[3])}
 // plates of old iron, with the fire showing through the seams
 tex(p,cx,33,33,26,SHELL,(x,y)=>{const Y=fl((y-7)/11),q=(x-cx+Y*7+400)%16,v=(y-7+110)%11;return q<1||v<1?-.6:q<2||v<2?.14:q>14||v>9?-.12:(hash2(x>>1,y>>1,4)-.5)*.12});for(let y=8;y<58;y++)for(let x=7;x<74;x++){const u=(x-cx)/33,v=(y-33)/26;if(u*u+v*v>.94)continue;const Y=fl((y-7)/11),q=(x-cx+Y*7+400)%16,k=(y-7+110)%11;if((q<1||k<1)&&vnoise(x/7,y/7,8)>.46)p.set(x,y,MAGMA[hash2(x,y,2)>.5?2:3])}
 for(let i=0;i<9;i++){const a=PI+i/8*PI;p.ell(cx+Math.cos(a)*31,34+Math.sin(a)*24,2,2,SHELL.slice(3))}
 // three chimneys
 for(const x of[-14,0,14]){const y=9+Math.abs(x)*.28;drum(p,cx+x-5,y-6,11,10,ROOFS.orange.slice(0,5),FLAT_,{curve:2});p.ell(cx+x+.5,y-5.5,5,2.2,MAGMA);p.ell(cx+x+.5,y-5.5,3,1.2,MAGMA[4])}
 // head
 tex(p,cx,51,16,13,b,(x,y)=>(vnoise(x/4,y/4,5)-.5)*.2);p.ell(cx,57,11,6,b.slice(2));for(const s of[-1,1]){p.ell(cx+s*7,47,4.6,4.8,INK);p.ell(cx+s*7,47,3.6,3.8,MAGMA.slice(2));p.ell(cx+s*6.4,48,1.3,2.4,INK);p.poly([[cx+s*1,45],[cx+s*2,41],[cx+s*13,38],[cx+s*13,43]],b[1]);p.line(cx+s*2,41,cx+s*13,38,b[3]);p.set(cx+s*3,54,INK)}p.rect(cx-7,59,14,3,INK);for(let i=0;i<4;i++)p.poly([[cx-6+i*3.6,59],[cx-4.6+i*3.6,62],[cx-3+i*3.6,59]],BON[4]);p.outline(INK)});
MOB.kilnBall=f=>pix(56,56,p=>{tex(p,28,28,26,26,SHELL,(x,y)=>(hash2(x>>1,y>>1,4)-.5)*.12);for(let i=0;i<6;i++){const a=i*PI/3+f*PI/12;p.line(28,28,28+Math.cos(a)*25,28+Math.sin(a)*25,SHELL[0],3);p.line(28,28,28+Math.cos(a)*24,28+Math.sin(a)*24,MAGMA[2]);p.ell(28+Math.cos(a+.52)*17,28+Math.sin(a+.52)*17,4.4,4.4,ROOFS.orange.slice(0,4));p.ell(28+Math.cos(a+.52)*17,28+Math.sin(a+.52)*17,2.8,2.8,MAGMA.slice(2))}p.ell(28,28,6.4,6.4,KIL);p.ell(28,28,3.4,3.4,MAGMA.slice(2));p.outline(INK)});
// Grumbold: a whole winter, sulking
MOB.yeti=(f,helm)=>pix(92,84,p=>{const cx=46,r=FUR,fur=(x,y)=>(Math.sin(x*.9+Math.sin(y*.33)*2.4)*.5+Math.sin(y*.8+x*.3)*.3)*.13;
 for(const s of[-1,1]){p.limb(cx+s*14,68,cx+s*16,79,9,8,r);p.ell(cx+s*17,80,9,3.4,FACE);for(let i=0;i<3;i++)p.rect(cx+s*17-6+i*5,80,3,3,BON[3])}
 tex(p,cx,50,28,25,r,fur);tex(p,cx,57,16,13,r.slice(1),fur);
 for(const s of[-1,1]){const A=f===1?[cx+s*25,38,cx+s*32,12]:f===2?[cx+s*25,44,cx+s*36,67]:[cx+s*25,40,cx+s*35,58];p.limb(A[0],A[1],A[2],A[3],8.6,9.6,r);tex(p,A[2],A[3],10,9.4,r,fur);for(let i=0;i<3;i++){const x=A[2]-5+i*5,y=A[3]+(f===1?-7:7);p.ell(x,y,2,2.2,FACE);p.poly([[x-1,y],[x+1.6,y],[x+.4,y+(f===1?-6:6)]],BON[3])}}
 // shaggy hem
 for(let i=0;i<22;i++){const a=.1+i/21*(PI-.2),x=cx+Math.cos(a)*28,y=50+Math.sin(a)*24;p.poly([[x-2.4,y-3],[x+2.4,y-3],[x+Math.cos(a)*3,y+4]],r[i%3?1:2])}
 // horns, brow, face
 for(const s of[-1,1]){p.limb(cx+s*15,20,cx+s*23,14,4,3,BON);p.limb(cx+s*23,14,cx+s*25,5,3,1,BON);for(let i=0;i<3;i++)p.line(cx+s*(17+i*2.4)-1,20-i*2.6,cx+s*(18+i*2.4)+1,17-i*2.6,BON[1])}
 tex(p,cx,28,18.6,17,r,fur);p.ell(cx,31,13,10.4,FACE);for(let i=0;i<9;i++){const x=cx-13+i*3.2;p.poly([[x-2,20],[x+3,20],[x+.4,26+(i%2)*2]],r[i%2?3:2])}
 for(const s of[-1,1]){const x=cx+s*6;if(f===3){p.line(x-3,25,x+3,31,INK,2);p.line(x+3,25,x-3,31,INK,2)}else{p.ell(x,28,3,3.2,INK);p.ell(x,28,2,2.2,R('3c8cd4 8cdcfc e8fcff'));p.set(x,28,INK);p.set(x-1,27,'#fff')}}p.ell(cx,32,2.6,1.8,FACE[0]);p.ell(cx,37,6.4,f===1?4.4:2,INK);for(const s of[-1,1])p.poly([[cx+s*5,35],[cx+s*3.4,41],[cx+s*2,35]],BON[4]);
 // a beard of icicles
 for(let i=0;i<8;i++){const x=cx-12+i*3.4,h=5+(i*5)%7;p.poly([[x-1.6,40],[x+1.8,40],[x,40+h]],PAL.ice[2+i%2])}
 if(helm){const c=R('2c5c9c 4c8ccc 84c4ec bce8fc f0ffff');p.poly([[cx-20,26],[cx-18,8],[cx-9,13],[cx-6,-2],[cx,8],[cx+6,-2],[cx+9,13],[cx+18,8],[cx+20,26],[cx+15,38],[cx+8,31],[cx-8,31],[cx-15,38]],(x,y)=>{const k=(x*2+y+200)%19;return tone(c,.72-(x-cx)/60+(k<2?.34:k<4?-.2:0),x,y)});p.line(cx-6,0,cx-8,20,c[4]);p.line(cx+6,0,cx+4,18,c[3]);p.ell(cx,17,3.6,3.6,PAL.blue);p.set(cx-1,16,'#fff');p.rect(cx-9,25,7,3,INK);p.rect(cx+3,25,7,3,INK);p.rect(cx-7,26,2,1,'#8cdcfc');p.rect(cx+5,26,2,1,'#8cdcfc')}p.outline(C('#16203c'))});
// Baron Clawdius: rent is due
MOB.crabShell=st=>pix(96,80,p=>{const cx=48,r=st===2?PLUM.map(c=>mix(c,'#ff9cc0',.25)):PLUM;for(let i=0;i<9;i++){const a=PI*.98+i*PI*1.04/8,l=i%2?1:.86;p.poly([[cx+Math.cos(a-.1)*33,44+Math.sin(a-.1)*29],[cx+Math.cos(a)*45*l,44+Math.sin(a)*41*l],[cx+Math.cos(a+.1)*33,44+Math.sin(a+.1)*29]],(x,y)=>BON[(x+y)%4?3:4])}
 tex(p,cx,43,38,32,r,(x,y,u,v)=>{const a=Math.atan2(v+.15,u-.1),q=Math.hypot(u-.1,(v+.15));const k=((q*3.4-a/TAU)%1+1)%1;return k<.09?-.4:k<.17?.16:(vnoise(x/5,y/5,3)-.5)*.16});
 for(const[x,y,q]of[[24,34,3],[34,20,2.4],[66,26,3],[72,44,2.4],[20,50,2.4]]){p.ell(x,y,q,q,BON);p.set(x,y,INK)}for(let i=0;i<16;i++)p.rect(14+hash2(i,2)*66,54+hash2(i,3)*14,3,2,PAL.teal[1+i%2]);
 // a flag, a window, a small brass knocker: it is, after all, a house
 p.rect(cx+8,2,2,14,WD[3]);p.poly([[cx+10,2],[cx+22,6],[cx+10,10]],PAL.red[2]);win(p,cx-20,36,9,11,{f:PLUM[0]});p.ell(cx+20,36,3,3,PAL.brass);p.ell(cx+20,36,1.4,1.4,PLUM[1]);
 if(st>0){const c=INK;p.line(28,20,38,34,c,2);p.line(38,34,33,50,c);p.line(38,34,50,42,c)}if(st>1){p.line(70,22,58,34,INK,2);p.line(58,34,68,52,INK);p.line(58,34,47,27,INK);p.ell(56,40,6,6,INK);p.set(54,39,'#fcd858');p.set(58,39,'#fcd858')}
 p.ell(cx,70,28,10,INK);p.outline(INK)});
MOB.crabFace=f=>pix(68,50,p=>{const cx=34,r=CRB;for(const s of[-1,1]){for(let i=0;i<4;i++){const y=46-i*4.6+((f+i)%2);p.limb(cx+s*14,34,cx+s*(22+i*1.6),y-6,2,1.6,r);p.limb(cx+s*(22+i*1.6),y-6,cx+s*(26+i*2.4),y,1.6,1,r)}p.limb(cx+s*8,24,cx+s*11,11,2,1.7,r);p.ell(cx+s*11,8,5.4,5.4,R('b8c4dc e8ecf8 ffffff'));p.ell(cx+s*10.2,9,2,3,INK);p.set(cx+s*10.2-1,7,'#fff');p.poly([[cx+s*6,4],[cx+s*7,2],[cx+s*16,2],[cx+s*16,4]],r[1])}tex(p,cx,33,19,14,r,(x,y)=>(vnoise(x/3,y/3,6)-.5)*.24);
 // the moustache of a landlord, and a monocle
 p.poly([[cx,33],[cx-9,31],[cx-17,34],[cx-19,30],[cx-14,38],[cx-6,38],[cx,35],[cx+6,38],[cx+14,38],[cx+19,30],[cx+17,34],[cx+9,31]],(x,y)=>WD[y<34?2:1]);p.rect(cx-6,40,12,3,INK);p.rect(cx-4,40,2,2,BON[4]);p.rect(cx+2,40,2,2,BON[4]);for(let i=0;i<26;i++){const a=i/26*TAU;p.set(cx+10+Math.cos(a)*6.4,8+Math.sin(a)*6.4,PAL.brass[3])}p.line(cx+16,10,cx+19,30,PAL.brass[2]);p.outline(INK)});
MOB.claw=f=>pix(44,44,p=>{const r=CRB,o=f?6:1;tex(p,22,29,16,13,r,(x,y)=>(vnoise(x/3,y/3,9)-.5)*.24);p.poly([[8,27],[3-o*.4,14],[7-o*.4,2],[14-o*.2,8],[22,17]],(x,y)=>tone(r,.86-(x-3)/50,x,y));p.poly([[36,27],[41+o*.4,14],[37+o*.4,2],[30+o*.2,8],[22,18]],(x,y)=>tone(r,.6-(x-22)/70,x,y));for(let i=0;i<4;i++){p.set(12+i*2.6-o*.3,8+i*3,BON[4]);p.set(13+i*2.6-o*.3,8+i*3,BON[4]);p.set(31-i*2.4+o*.3,8+i*3,BON[4])}for(const[x,y]of[[14,28],[22,34],[30,29]])p.ell(x,y,1.6,1.4,r.slice(3));p.rect(16,39,12,4,PAL.brass[2]);p.rect(16,39,12,1,PAL.brass[3]);p.outline(INK)});
// what Corvane turns into
MOB.raven=f=>pix(124,86,p=>{const cx=62,u=[-20,0,16][f],r=RAV;for(const q of[-1,1]){const X=v=>cx+q*v,ft=[];for(let i=0;i<9;i++){const t=i/8,bx=10+t*46,by=34+u*t*1.5-Math.sin(t*PI)*8,l=26-t*8,a=PI/2-.1+t*.62;ft.push([X(bx-3.4),by],[X(bx+Math.cos(a)*l*.5),by+Math.sin(a)*l]);p.poly([[X(bx-4),by],[X(bx+4),by-1],[X(bx+2+Math.cos(a)*l),by+Math.sin(a)*l],[X(bx-1+Math.cos(a)*l),by+Math.sin(a)*l+1]],(x,y)=>r[(i%2?1:2)+((x*q+y)%6<1?-1:0)])}
  p.poly([[X(6),36],[X(18),26+u*.4],[X(36),22+u*.95],[X(58),32+u*1.5],[X(44),36+u*1.1],[X(26),40+u*.6],[X(8),48]],(x,y)=>tone(r,.62-(y-20-u)/90+((x*q+y*2)%8<1?-.2:0),x,y));p.line(X(10),34,X(36),23+u*.95,r[4],2);p.line(X(12),38,X(46),34+u*1.15,PAL.storm[1]);for(let i=0;i<4;i++)p.set(X(16+i*9),36+u*(.4+i*.22),PAL.storm[3])}
 p.poly([[cx-9,56],[cx-4,84],[cx,74],[cx+4,84],[cx+9,56]],r[1]);p.line(cx,58,cx,80,r[3]);tex(p,cx,46,14,19,r,(x,y)=>((x+y)%5<1?-.16:0)+((x-y+90)%5<1?-.1:0));for(const s of[-1,1]){p.limb(cx+s*5,62,cx+s*6,70,1.4,1.2,TH_);for(let i=-1;i<2;i++)p.line(cx+s*6,70,cx+s*6+i*3,74,TH_[2])}
 // a ruff, a beak like a letter knife, a stolen crown
 for(let i=0;i<9;i++){const a=.2+i/8*(PI-.4);p.poly([[cx+Math.cos(a)*8-2,32],[cx+Math.cos(a)*15,32+Math.sin(a)*11],[cx+Math.cos(a)*8+2,33]],PAL.purple[1+i%2])}tex(p,cx,25,11,11,r);p.poly([[cx-6,27],[cx+6,27],[cx+2,40],[cx,47],[cx-2,40]],(x,y)=>x<cx?TH_[3]:TH_[1]);p.line(cx,28,cx,44,TH_[0]);for(const s of[-1,1]){p.ell(cx+s*6,23,3.4,3.4,INK);p.ell(cx+s*6,23,2.4,2.4,PAL.storm.slice(1));p.set(cx+s*6,23,'#fff');p.poly([[cx+s*2,20],[cx+s*3,17],[cx+s*11,16],[cx+s*10,20]],r[1])}
 p.poly([[cx-10,16],[cx-12,4],[cx-6,10],[cx-3,0],[cx,8],[cx+3,0],[cx+6,10],[cx+12,4],[cx+10,16]],(x,y)=>tone(CTR,.8-(x-cx+12)/40,x,y));p.rect(cx-10,14,20,2,CTR[1]);p.ell(cx,12,2,2,PAL.storm);p.line(cx+4,2,cx+1,15,INK);p.outline(C('#0a0814'))});
MOB.ewe=(f,w)=>pix(104,86,p=>{const cx=52,r=f===2?R('8c80c8 b4acec d8d0fc f4f0ff ffffff'):R('343c64 54609c 7c8cc4 acc0ec dce8fc'),n=[[52,48,18],[33,50,14],[71,50,14],[40,35,14],[64,35,14],[52,30,13],[26,40,11],[78,40,11],[52,60,15],[36,62,10],[68,62,10]],k=[.62,.78,.9,1][w],curl=(x,y)=>Math.sin(Math.hypot((x%13)-6,(y%11)-5)*1.5)*.1;SK=R('7c3c58 b05c7c dc8ca4 f4b8bc fcdcd8'),
  // a leg grows out of the body: thick at the top, a knee, a hoof. The back pair stand a little further off and wider
  leg=(x0,y0,x1,y1,c,b)=>{const ky=Math.round((y0+y1)/2)+2;p.limb(x0,y0,(x0+x1)/2,ky,b,2.9,c);p.limb((x0+x1)/2,ky,x1,y1-4,2.9,2.4,c);p.ell((x0+x1)/2,ky,3.1,2.6,c);p.rect(Math.round(x1)-4,y1-4,8,4,INK);p.rect(Math.round(x1)-3,y1-4,2,1,RAV[3]);p.rect(Math.round(x1),y1-3,1,3,RAV[2])},
  B=[17,18,21,24][w],A=[8,9,10,11][w];for(const s of[-1,1])leg(cx+s*(B-3),56,cx+s*B,80,RAV.slice(0,4),6);
 // what is under all that wool
 {const sk=(x,y)=>(vnoise(x/4,y/4,2)-.5)*.12;for(const s of[-1,1])tex(p,cx+s*13,52,10,12,SK,sk);tex(p,cx,47,20,17,SK,sk);tex(p,cx,60,14,9,SK,sk)}for(const s of[-1,1])leg(cx+s*A,62,cx+s*A,84,RAV.slice(1,5),5);
 if(w===0){for(const[x,y,q]of[[38,33,4],[47,30,4.6],[57,30,4.8],[66,33,4],[31,46,3],[73,46,3]])tex(p,x,y,q,q*.8,r,curl);for(const[x,y]of[[33,55],[71,54],[42,37],[62,38]]){p.line(x,y,x+2,y+1,SK[1])}}else for(const[x,y,q]of n.sort((a,b)=>a[1]-b[1]))tex(p,cx+(x-cx)*k,50+(y-50)*k,q*k,q*k*.9,r,curl);
 // lightning caught in the wool
 if(w>1)for(const[x,y]of[[30,40],[70,34],[62,56]]){p.line(x,y,x+4,y+4,'#fff4b0');p.line(x+4,y+4,x+1,y+5,'#fff4b0');p.line(x+1,y+5,x+6,y+11,'#fff4b0')}
 const h=RAV;for(const s of[-1,1]){p.ell(cx+s*13,54,6.4,3.4,h.slice(1,5));p.ell(cx+s*14,54.6,3.6,1.6,PAL.pink[1]);for(let i=0;i<22;i++){const a=i*.34,q=8-i*.27;p.ell(cx+s*(15+Math.cos(a)*q),43+Math.sin(a)*q,2.8,2.8,R('4c3410 8c6420 c89838 f0d078 fff0b8'))}}
 tex(p,cx,57,12,14,h.slice(1),(x,y)=>(hash2(x>>1,y>>1,2)-.5)*.12);p.ell(cx,45,8,4,r.slice(1));const e=f===1?PAL.fire[3]:'#fce060';for(const s of[-1,1]){if(f===2)p.line(cx+s*5-2,56,cx+s*5+2,56,INK,2);else{p.ell(cx+s*5,55,2.6,3,INK);p.ell(cx+s*5,55,1.8,2.2,e);p.rect(cx+s*5-.5,54,1,3,INK)}}p.ell(cx,64,5,3.4,h.slice(2));p.set(cx-2,64,INK);p.set(cx+2,64,INK);p.rect(cx-2,67,4,2,PAL.pink[2]);p.outline(C('#1c2040'))});
}
