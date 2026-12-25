'use strict';
// ---------- creatures. Every sprite is drawn once, on first use, and anchored at its bottom centre ----------
const eyeDots=(p,x,y,gap,h=2,c=INK)=>{p.rect(x,y,1,h,c);p.rect(x+gap,y,1,h,c)};
const MOB={
 gloop(r,f){return pix(20,18,p=>{const sq=[0,1.5,-2][f],rx=7+sq*.7,ry=5.6-sq;p.ell(10,16.5-ry,rx,ry,r,{bi:.05});p.ell(7,13-ry,1.6,1.2,r[3]);p.set(6,12-ry,PAL.white[3]);
  const ey=Math.round(16-ry);p.rect(7,ey-1,2,3,INK);p.rect(12,ey-1,2,3,INK);p.set(7,ey-1,PAL.white[3]);p.set(12,ey-1,PAL.white[3]);p.rect(9,ey+3,2,1,r[0]);p.outline(INK)})},
 thistle(f){return pix(24,20,p=>{const g=PAL.leaf,t=PAL.plum;for(let i=0;i<9;i++){const a=PI+.15+i*(PI-.3)/8;p.line(11,13,11+Math.cos(a)*10,13+Math.sin(a)*10,i%2?t[2]:t[3],2)}p.ell(11,12.5,7.5,6.5,g);
  for(const[x,y]of[[7,8],[11,7],[14,9],[9,11],[13,12]]){p.set(x,y,t[3]);p.set(x+1,y+1,t[1])}p.ell(18,14.5,3.6,3,PAL.tan);p.set(21,14,INK);p.rect(18,12,1,2,INK);p.rect(6+(f?1:0),18,3,1,PAL.brown[1]);p.rect(14-(f?1:0),18,3,1,PAL.brown[1]);p.outline(INK)})},
 thistleBall(f){return pix(22,22,p=>{const t=PAL.plum;for(let i=0;i<10;i++){const a=i*TAU/10+f*.31;p.line(11,11,10.5+Math.cos(a)*9.5,10.5+Math.sin(a)*9.5,i%2?t[2]:t[3],2)}p.ell(11,11,6.5,6.5,PAL.leaf);p.outline(INK)})},
 bat(r,f){return pix(28,20,p=>{const u=[-5,0,4][f];for(const s of[-1,1]){const X=v=>14+s*v;p.poly([[X(2),9],[X(7),7+u],[X(12.5),8+u*1.3],[X(11),12+u*.6],[X(8),11+u*.4],[X(6),13+u*.2],[X(2),12]],(x,y)=>y<9+u?r[2]:r[1])}
  p.ell(14,11,4.5,4.5,r);p.poly([[10,8],[11,3],[13,7]],r[2]);p.poly([[15,7],[17,3],[18,8]],r[1]);p.rect(11,10,2,2,PAL.brass[3]);p.rect(15,10,2,2,PAL.brass[3]);p.set(12,11,INK);p.set(15,11,INK);p.set(13,14,PAL.white[3]);p.set(15,14,PAL.white[3]);p.outline(INK)})},
 spitter(f){return pix(24,26,p=>{const g=PAL.leaf,b=PAL.plum;p.limb(12,24,12,15,1.8,1.6,g);p.poly([[12,24],[3,20],[6,25]],g[2]);p.poly([[12,24],[21,20],[18,25]],g[1]);
  if(f){p.ell(12,10,8,7.5,b);p.ell(12,11,4.6,4.4,INK);p.ell(12,12,3,2.4,b[0])}else{p.ell(12,10,7,7.5,b);p.line(8,12,16,12,INK);p.set(12,13,INK)}
  for(let i=0;i<5;i++){const a=PI+i*PI/4;p.ell(12+Math.cos(a)*7.5,9+Math.sin(a)*7,2,2,PAL.mustard)}eyeDots(p,8,7,7,2);p.outline(INK)})},
 burrow(f){return pix(24,24,p=>{const r=PAL.tan;if(f===0){p.ell(12,21,7,2.6,r);p.ell(10,20,3,1.6,r[3])}else if(f===1){p.ell(12,18,5.5,6,PAL.brown);p.ell(12,22,8,2.4,r);p.rect(9,15,2,2,INK);p.rect(14,15,2,2,INK)}
  else{p.limb(12,22,12,9,5,5.6,PAL.brown);for(const y of[13,17])p.line(7,y,16,y,PAL.brown[0]);p.ell(12,9,4.6,4,PAL.pink[0]);p.ell(12,10,2.8,2.4,INK);for(const x of[9,12,15])p.set(x,6,PAL.white[3]);for(const x of[10,14])p.set(x,12,PAL.white[3]);p.ell(12,22.4,8.5,1.8,r)}p.outline(INK)})},
 imp(f){return pix(20,24,p=>{const r=PAL.fire;p.poly([[5,10],[4,2+f],[8,6],[10,0+f*2],[12,6],[16,3-f],[15,10]],(x,y)=>y<5?r[3]:r[2]);p.ell(10,12,5.6,5.6,[r[0],r[1],r[1],r[2]]);p.ell(10,18.5,3.6,3.6,[r[0],r[0],r[1],r[2]]);
  p.rect(7,11,2,3,PAL.white[3]);p.rect(12,11,2,3,PAL.white[3]);p.set(8,12,INK);p.set(12,12,INK);p.rect(8,15,5,1,INK);p.set(9,15,PAL.white[3]);p.rect(6+f,21,2,2,r[0]);p.rect(12-f,21,2,2,r[0]);p.limb(5,16,3,14+f*3,1.2,1,r);p.limb(15,16,17,17-f*3,1.2,1,r);p.outline(INK)})},
 wisp(f){return pix(20,22,p=>{const r=PAL.ice,o=f?1:0;p.poly([[10,1+o],[16,9],[13,19-o],[7,19-o],[4,9]],(x,y)=>x+y<16?r[3]:x>12?r[1]:r[2]);p.line(10,2,8,18,r[3]);p.line(10,2,13,17,r[1]);p.rect(7,9,2,3,INK);p.rect(12,9,2,3,INK);p.rect(9,14,3,1,INK);p.set(2,6+o,r[2]);p.set(17,4-o,r[3]);p.set(18,14+o,r[2]);p.outline(PAL.ice[0])})},
 crab(f){return pix(28,20,p=>{const r=PAL.orange;for(const s of[-1,1]){for(let i=0;i<3;i++)p.line(14+s*5,13,14+s*(9+i),18-i*2+((f+i)%2),r[0]);p.limb(14+s*6,11,14+s*10,8,1.2,1.6,r);p.ell(14+s*10.5,6,3,3.2,r);p.poly([[14+s*10,5],[14+s*9,1],[14+s*12,1]],r[3]);p.rect(14+s*3-(s>0?0:0),4,1,4,r[1]);p.rect(14+s*3-(s>0?0:1),3,2,2,PAL.white[3]);p.set(14+s*3,4,INK)}p.ell(14,12,7.5,5,r);p.line(11,14,17,14,r[0]);p.outline(INK)})},
 beetle(f){return pix(26,22,p=>{const r=PAL.steel;for(const s of[-1,1])for(let i=0;i<3;i++)p.line(13+s*7,14,13+s*(10),19-i*3+((f+i)%2),INK);p.ell(13,12,9,8,r,{di:.15});p.line(13,4,13,19,r[0]);p.ell(13,17.5,5,3.4,PAL.slate);eyeDots(p,10,17,5,2,PAL.fire[2]);for(const[x,y]of[[8,9],[17,9],[7,13],[18,13]])p.set(x,y,r[0]);p.poly([[11,20],[13,16],[15,20]],r[3]);p.outline(INK)})},
 boar(f){return pix(34,24,p=>{const r=PAL.brown;for(const[x,l]of[[8,f],[12,1-f],[20,f],[24,1-f]])p.rect(x+(l?1:-1),18,3,5-l,r[0]);p.ell(15,13,11,7,r);p.ell(26,14,6,5.6,r);p.ell(30.5,16,2.8,2.6,PAL.pink);p.set(31,16,INK);p.line(27,18,30,20,PAL.white[3],2);p.rect(26,11,1,3,INK);p.poly([[22,9],[23,4],[26,9]],r[2]);for(let i=0;i<8;i++)p.set(7+i*2,5+Math.abs(i-4)*.4,r[3]);p.line(4,10,2,7,r[1]);p.outline(INK)})},
 jelly(f){return pix(20,24,p=>{const r=PAL.purple;for(let i=0;i<4;i++)for(let y=0;y<9;y++)p.set(5+i*3+Math.sin(y*.8+f*2+i)*1.2,12+y,r[i%2?3:2]);p.ell(10,8.5,7.5,7,r,{clip:(x,y)=>y<13});p.ell(7,5,2,1.6,PAL.white[3]);eyeDots(p,7,8,5,3);p.outline(INK)})},
 wolf(f,r){r=r||PAL.white;return pix(36,24,p=>{const a=f?4:-1;for(const[x,s]of[[9,-1],[12,1],[22,-1],[25,1]])p.limb(x,15,x+s*(f?a:0)-(f?0:1),22-(f?1.5:0),1.6,1,r);p.ell(16,12.5,10,5,r);p.ell(23,11.5,5,5.4,r);p.ell(28,9,4.6,4.2,r);p.limb(30,10.5,33.5,11,2,1.2,r);p.set(34,10,INK);p.rect(29,8,1,2,PAL.fire[1]);p.poly([[24,7],[25,1],[28,6]],r[2]);p.poly([[27,6],[29,1],[31,6]],r[1]);p.limb(7,11,1.5,f?8:14,2.4,1.2,r);p.outline(INK)})},
 gargoyle(){return pix(20,26,p=>{const r=PAL.slate;p.rect(3,20,14,5,r[1]);p.rect(3,20,14,1,r[3]);p.ell(10,13,6.5,8,r);p.poly([[4,8],[2,1],[8,6]],r[2]);p.poly([[12,6],[18,1],[16,8]],r[1]);p.rect(6,10,3,2,PAL.fire[3]);p.rect(11,10,3,2,PAL.fire[3]);p.ell(10,16,3,2.4,INK);p.outline(INK)})},
 blade(f){return pix(18,18,p=>{const r=PAL.steel;for(let i=0;i<8;i++){const a=i*PI/4+f*.2;p.poly([[9+Math.cos(a-.35)*5,9+Math.sin(a-.35)*5],[9+Math.cos(a)*9,9+Math.sin(a)*9],[9+Math.cos(a+.35)*5,9+Math.sin(a+.35)*5]],i%2?r[2]:r[3])}p.ell(9,9,5.6,5.6,r);p.ell(9,9,2,2,PAL.red);p.outline(INK)})},
 crow(f){return pix(30,20,p=>{const r=PAL.black,u=[-5,1,5][f];p.poly([[14,9],[6,8+u],[1,9+u*1.2],[8,13]],(x,y)=>r[1]);p.poly([[14,9],[21,7+u],[25,8+u*1.2],[17,13]],r[2]);p.ell(14,12,6,3.8,r);p.ell(20,10,3.4,3.2,r);p.poly([[22,9],[27,11],[22,12]],PAL.mustard[2]);p.set(21,9,PAL.red[3]);p.poly([[9,12],[3,15],[9,14]],r[1]);p.outline(INK)})},
 shroom(f){return pix(22,20,p=>{const q=f?1:0;p.ell(11,14,3.6,4.6,PAL.cream);p.ell(11,8+q,8.5+q,6-q,PAL.purple,{clip:(x,y)=>y<11+q});for(const[x,y]of[[6,6],[11,4],[15,7]])p.ell(x+.5,y+q+.5,1.5,1.3,PAL.wind[3]);eyeDots(p,9,12,4,2);p.outline(INK)})},
 goose(f){return pix(20,20,p=>{const r=PAL.white;p.ell(8,13,6,4.4,r);p.poly([[2,11],[0,8],[5,11]],r[2]);p.limb(12,12,13.5,5,1.8,1.6,r);p.ell(14,4.5,2.4,2.2,r);p.rect(16,4,3,2,PAL.orange[2]);p.set(14,4,INK);p.rect(6+(f?1:0),17,2,2,PAL.orange[1]);p.rect(10-(f?1:0),17,2,2,PAL.orange[1]);p.outline(INK)})},
 vane(f){return pix(20,22,p=>{const r=PAL.brass;p.ell(9,13,5.6,4.6,r);p.poly([[5,12],[0,6+f],[1,12],[0,16-f],[6,15]],(x,y)=>(x+y)%3?r[2]:r[1]);p.limb(12,11,14,7,2.4,2,r);p.ell(14.5,6,2.8,2.6,r);p.rect(13,1,2,3,PAL.red[2]);p.rect(15,2,1,2,PAL.red[2]);p.set(16,8,PAL.red[2]);p.set(16,9,PAL.red[2]);p.rect(17,6,3,1,PAL.orange[3]);p.set(15,5,INK);p.poly([[6,11],[11,11+(f?-3:1)],[9,15]],r[3]);p.rect(8,17,1,3,r[1]);p.rect(11,17,1,3,r[1]);p.outline(INK)})},
 fish(){return pix(16,12,p=>{p.ell(7,6,5,3.4,PAL.teal);p.poly([[11,6],[15,2],[15,10]],PAL.teal[2]);p.set(4,5,INK);p.outline(INK)})},
 // horse: d = side/down/up, f = 0..3
 horse(d,f){const r=R('4a2416 7a4022 aa6030 d08c4c'),m=PAL.cream;
  if(d==='right')return pix(46,40,p=>{const s=[0,1,0,-1][f]*(f?1:0),k=f===0?0:1,lg=(x,o,dk)=>{const c=dk?[r[0],r[0],r[1]]:[r[0],r[1],r[2]];p.limb(x,26,x+o*.6,31,2.2,1.6,c);p.limb(x+o*.6,31,x+o*1.4,36,1.5,1.3,c);p.rect(x+o*1.4-1,35,3,2,INK)};
   const g=[[0,0,0,0],[5,-3,4,-5],[1,2,-1,1],[-4,4,-5,3]][f],b=k&&f!==2?-1:0;lg(13,g[0],1);lg(30,g[2],1);
   p.ell(21,22+b,13,7.4,r);p.ell(31,20+b,6,7,r);p.limb(33,18+b,38,9+b,4,3,r);p.ell(39.5,8+b,3.8,3.4,r);p.limb(41,9+b,44,11.5+b,2.2,1.8,r);p.poly([[36,5+b],[37,0+b],[39,5+b]],r[2]);
   p.poly([[30,14+b],[33,5+b],[37,3+b],[35,10+b],[33,18+b]],(x,y)=>(x+y)%3?m[2]:m[1]);p.limb(8,19+b,3,27+(k?-3:1)+b,2.2,1.2,m);p.rect(40,7+b,1,2,INK);p.set(44,11+b,INK);p.rect(41,5+b,1,3,m[3]);
   lg(15,g[1],0);lg(32,g[3],0);p.ell(21,16+b,6,2.6,PAL.red);p.rect(16,17+b,10,2,PAL.red[1]);p.rect(16,19+b,10,1,PAL.brass[2]);p.line(36,14+b,27,16+b,PAL.brown[0]);p.outline(INK)});
  return pix(28,44,p=>{const k=[0,2,0,-2][f],up=d==='up';for(const s of[-1,1]){const l=s*k>0?2:0;p.limb(14+s*4,32,14+s*4,39-l,2.2,1.7,r);p.rect(12.5+s*4,39-l,4,2,INK)}
   p.ell(14,27,7.5,9,r);if(up){p.limb(14,26,14,35,2,1.6,m);p.limb(14,16,14,9,4,3.4,r);p.ell(14,8,4,4,r);p.poly([[12,7],[14,3],[16,7],[15,18],[13,18]],m[2]);for(const s of[-1,1])p.poly([[14+s*2,5],[14+s*4,0],[14+s*5,6]],r[2]);p.ell(14,22,6.6,3,PAL.red)}
   else{p.ell(14,21,6.6,3,PAL.red);p.limb(14,20,14,13,4.6,4,r);p.ell(14,11,4.4,5,r);p.ell(14,17,3.6,4,[r[1],r[2],r[2],r[3]]);p.rect(13,8,2,8,m[3]);for(const s of[-1,1]){p.poly([[14+s*2,7],[14+s*4,1],[14+s*5,8]],r[2]);p.rect(s<0?10:17,11,1,3,INK);p.set(14+s*2-(s<0?0:1),19,INK)}p.poly([[11,7],[14,2],[17,7],[14,9]],m[2])}p.outline(INK)})},
 // --- bosses ---
 jaw(f){return pix(68,56,p=>{const g=PAL.leaf,q=PAL.pink,dz=f===2,op=f===1?9:f===0?2:4;
  for(let i=0;i<9;i++){const a=PI*.95+i*PI*1.1/8;p.poly([[34+Math.cos(a-.16)*20,30+Math.sin(a-.16)*18],[34+Math.cos(a)*32,30+Math.sin(a)*28],[34+Math.cos(a+.16)*20,30+Math.sin(a+.16)*18]],i%2?PAL.mustard[2]:PAL.mustard[3])}
  p.ell(34,36+op,21,13,g);p.ell(34,33,18,5+op,[q[0],q[0],q[1]]);p.ell(34,27-op*.4,23,15,g);
  for(let i=0;i<8;i++){const x=16+i*5;p.poly([[x,33-op*.25],[x+2,39-op*.1],[x+4,33-op*.25]],PAL.white[3]);if(op>3)p.poly([[x,37+op],[x+2,32+op],[x+4,37+op]],PAL.white[2])}
  for(const[x,y]of[[18,20],[27,15],[42,16],[50,22]])p.ell(x,y,2.6,2,g[3]);
  for(const x of[26,42]){if(dz){p.line(x-3,21,x+3,27,INK,2);p.line(x+3,21,x-3,27,INK,2)}else{p.ell(x,24,4.4,4.6,PAL.mustard);p.ell(x+(x<34?1:-1),25,1.7,3,INK);p.line(x-(x<34?5:-5),18,x+(x<34?4:-4),21,g[0],2)}}p.outline(INK)})},
 kiln(f){return pix(64,52,p=>{const r=PAL.slate,b=PAL.orange,w=f===1?1:0;
  if(f===3){p.ell(32,34,25,15,b);p.ell(32,34,17,9.5,PAL.cream);for(const y of[29,33,37])p.line(20,y,44,y,PAL.cream[0]);for(const s of[-1,1]){p.limb(32+s*17,24,32+s*21,13,4,3,b);p.limb(32+s*14,42,32+s*20,49,4,3,b)}p.ell(32,15,8,7,b);p.line(27,12,30,15,INK,2);p.line(30,12,27,15,INK,2);p.line(34,12,37,15,INK,2);p.line(37,12,34,15,INK,2);p.outline(INK);return}
  for(const s of[-1,1]){p.limb(32+s*17,40,32+s*20,48-(s>0?w:1-w)*2,4.6,4.2,b)}p.ell(32,25,27,21,r,{di:.12});
  for(let i=0;i<5;i++){const x=12+i*10;p.line(x,12+Math.abs(i-2)*4,x+(i-2)*2,40,r[0]);}p.line(8,24,56,24,r[0]);p.line(12,33,52,33,r[0]);
  for(const x of[20,32,44]){p.ell(x,8+Math.abs(x-32)*.35,4,3,PAL.brown);p.ell(x,7+Math.abs(x-32)*.35,2.6,1.6,PAL.fire)}
  p.ell(32,39,13,10,b);p.ell(32,44,9,5,b[3]);for(const x of[25,39]){p.ell(x,36,3,3.4,PAL.mustard[3]);p.ell(x,37,1.4,2,INK);p.line(x-3,31,x+3,x<32?33:31,b[0],2)}p.rect(27,45,10,2,INK);p.set(28,45,PAL.white[3]);p.set(35,45,PAL.white[3]);p.outline(INK)})},
 kilnBall(f){return pix(48,48,p=>{const r=PAL.slate;p.ell(24,24,22,22,r,{di:.12});for(let i=0;i<6;i++){const a=i*PI/3+f*PI/12;p.line(24,24,24+Math.cos(a)*21,24+Math.sin(a)*21,r[0],2);p.ell(24+Math.cos(a+.5)*14,24+Math.sin(a+.5)*14,3,3,PAL.fire)}p.ell(24,24,5,5,PAL.orange);p.outline(INK)})},
 yeti(f,helm){return pix(76,68,p=>{const r=PAL.white,s=PAL.slate;
  p.limb(26,56,24,63,7,6,r);p.limb(50,56,52,63,7,6,r);p.ell(38,40,23,21,r,{di:.1});p.ell(38,46,12,10,[r[1],r[2],r[3]]);
  for(const q of[-1,1]){if(f===1)p.limb(38+q*20,32,38+q*25,9,7,7.5,r);else if(f===2)p.limb(38+q*20,36,38+q*29,54,7,7,r);else p.limb(38+q*20,33,38+q*28,46,7,8,r);}
  p.ell(38,22,15,14,r);p.ell(38,25,10.5,8.5,[s[1],s[2],s[3]]);for(const x of[33,43]){if(f===3){p.line(x-2,20,x+2,24,INK,2);p.line(x+2,20,x-2,24,INK,2)}else{p.rect(x-1,21,3,4,INK);p.set(x-1,21,PAL.white[3])}}
  p.ell(38,30,5,f===1?3.4:1.6,INK);p.poly([[34,28],[35,33],[37,28]],PAL.white[3]);p.poly([[39,28],[41,33],[42,28]],PAL.white[3]);
  for(const q of[-1,1]){p.limb(38+q*12,14,38+q*18,6,2.6,1,PAL.cream)}
  for(let i=0;i<12;i++){const a=i*.55;p.line(38+Math.cos(a)*22,40+Math.abs(Math.sin(a))*18,38+Math.cos(a)*24,43+Math.abs(Math.sin(a))*20,r[1])}
  if(helm){const c=PAL.ice;p.poly([[22,20],[25,6],[32,10],[38,0],[44,10],[51,6],[54,20],[50,30],[44,24],[32,24],[26,30]],(x,y)=>(x*2+y)%17<5?c[3]:x+y<52?c[2]:c[1]);p.rect(31,19,5,3,INK);p.rect(40,19,5,3,INK)}p.outline(INK)})},
 crabShell(st){return pix(80,64,p=>{const r=[PAL.plum,PAL.plum,PAL.pink][st]||PAL.plum;
  p.ell(40,34,32,27,r,{di:.1});for(let i=0;i<4;i++){p.ell(40+i*3,30-i*5,26-i*7,20-i*5,r,{di:.1});}p.ell(52,11,5,5,r[3]);
  for(let i=0;i<7;i++){const a=PI+i*PI/6;p.poly([[40+Math.cos(a-.1)*29,36+Math.sin(a-.1)*25],[40+Math.cos(a)*38,36+Math.sin(a)*33],[40+Math.cos(a+.1)*29,36+Math.sin(a+.1)*25]],PAL.cream[2])}
  if(st>0){const c=INK;p.line(24,18,32,30,c);p.line(32,30,28,42,c);p.line(32,30,42,36,c)}if(st>1){const c=INK;p.line(58,20,48,30,c);p.line(48,30,56,44,c);p.line(48,30,40,24,c);p.ell(46,34,4,4,INK)}
  p.ell(40,56,24,9,INK);p.outline(INK)})},
 crabFace(f){return pix(56,40,p=>{const r=PAL.orange;for(const s of[-1,1]){for(let i=0;i<3;i++)p.limb(28+s*12,28,28+s*(20+i*3),37-i*5+((f+i)%2),1.8,1.2,r);p.limb(28+s*7,20,28+s*9,8,1.6,1.4,r);p.ell(28+s*9,6,4.4,4.4,PAL.white);p.ell(28+s*8.4,7,1.6,2.4,INK)}p.ell(28,26,15,11,r);p.rect(21,30,14,2,INK);p.poly([[14,17],[28,13],[42,17],[28,20]],r[3]);p.ell(20,12,0,0,INK);p.rect(26,19,1,6,PAL.brown[0]);p.poly([[20,25],[28,23],[36,25],[33,28],[28,26],[23,28]],PAL.brown[0]);p.outline(INK)})},
 claw(f){return pix(36,36,p=>{const r=PAL.orange;p.ell(18,22,13,11.5,r);const o=f?5:1;p.poly([[7,20],[5-o*.4,3],[17,12]],r[2]);p.poly([[29,20],[31+o*.4,3],[18,13]],r[1]);p.ell(13,18,3,2.4,r[3]);p.outline(INK)})},
 raven(f){return pix(108,72,p=>{const r=PAL.black,u=[-18,0,14][f],s=PAL.storm;
  for(const q of[-1,1]){const X=v=>54+q*v;p.poly([[X(6),30],[X(22),24+u],[X(40),22+u*1.1],[X(53),28+u*1.5],[X(47),36+u],[X(42),34+u*.9],[X(38),42+u*.8],[X(32),38+u*.7],[X(27),47+u*.5],[X(21),41+u*.4],[X(8),46]],(x,y)=>y<30+u*.9?r[2]:((x+y)%7<2?r[0]:r[1]));p.line(X(8),31,X(40),23+u*1.1,s[1],2)}
  p.poly([[46,46],[54,70],[62,46]],r[1]);p.ell(54,38,12,16,r,{di:.12});p.ell(54,22,9,9,r);p.poly([[49,24],[59,24],[54,38]],(x,y)=>x<54?PAL.brass[3]:PAL.brass[1]);
  for(const x of[49,59]){p.ell(x,20,2.2,2.2,s[3]);p.set(x,20,INK)}for(const[x,h]of[[47,6],[51,3],[55,2],[59,4]])p.poly([[x,14],[x+1,h],[x+4,13]],PAL.brass[2]);p.outline(INK)})}
};
const _mb={};
function mob(name,...a){const k=name+':'+a.map(x=>Array.isArray(x)?x[2]:x).join(',');return _mb[k]||(_mb[k]=MOB[name](...a).cv())}
