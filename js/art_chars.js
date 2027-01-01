'use strict';
// ---------- palettes ----------
const PAL={
 skin:[R('a8603c d9925e f4c08a fbdcae'),R('6e3f2a 98603c c08452 dca674'),R('4a2a22 6e432e 93603e b5835a'),R('b06a50 e0a07c fbd0ac ffe8cc')],
 auburn:R('5a2218 8f3a1e c45c2a e88a42'),brown:R('3a2018 5c3822 845430 a87844'),black:R('1c1826 322c44 4c4462 6e6688'),blond:R('9a6420 d09a34 f0c85a fce896'),
 grey:R('5e6074 8e92a4 bcc0cc e6e8ee'),white:R('8c90a8 c0c6d6 e8ecf4 ffffff'),red:R('6e1428 a8242e dc4038 f47a56'),blue:R('1e2a66 2e4c9c 4478cc 78aeea'),
 teal:R('12444e 1e6e72 34a094 74d0b4'),green:R('1c4a2c 2e7238 54a044 96cc5c'),mustard:R('7a4414 b8761e e4a832 fad468'),purple:R('3a1e58 5e3488 8854b4 b884d8'),
 plum:R('38163c 5e2658 8c3e78 bc6c9c'),tan:R('6a4428 966a3e c09258 e2bc84'),cream:R('a08a6c d0bc94 f0e2bc fffae0'),slate:R('28304a 44506e 6a7a98 98aac2'),
 steel:R('3c4460 6c7a98 a4b4c8 e4eef4'),brass:R('6e4010 a86c1c dca438 fce088'),orange:R('8a3410 c65a18 f08c34 fcc06c'),pink:R('8c2c54 c45078 ec84a0 fcbcc8'),
 leaf:R('16402c 246438 3e9040 78bc4c'),ice:R('3a62a8 5c9cd8 9cd8f4 e4fcff'),fire:R('9c1c18 e04c1c fc9c30 fcec88'),storm:R('4a2c94 8058d8 c0a0fc f4f0ff'),wind:R('1c6c5c 38a884 84e0b0 e0fcdc')
};
// ---------- the walking-people rig ----------
// ---------- hats. They go round a head, so: a crown with a lit side, and a brim that bends down in front of the face ----------
const tnH=(r,v)=>r[clamp(Math.round(v*(r.length-1)),0,r.length-1)];
// the crown, from its top row to the row it sits on. sq: how square. fn(u,v) may choose another colour
function hatDome(p,cx,rx,top,base,r,sq=2.3,fn){for(let Y=top;Y<=base;Y++){const v=(base-Y+.3)/(base-top+.8),w=rx*Math.pow(1-Math.pow(clamp(v,0,1),sq),1/sq);for(let X=Math.ceil(cx-w-.5);X<cx+w-.5+.01;X++){const u=(X+.5-cx)/rx,k=.56-u*.42+(v-.45)*.42;p.set(X,Y,fn&&fn(u,v,k,X,Y)||tnH(r,clamp(k,.12,1)))}}}
// the near half of a brim, in front of the crown. dr: how far it dips in the middle. back: seen from behind it dips the same
function hatBrim(p,cx,rx,y,r,dr=2.4,th=2,l=0,rr=0){for(let X=Math.ceil(cx-rx-.5);X<cx+rx-.49;X++){const u=(X+.5-cx)/rx,c=Math.sqrt(Math.max(0,1-u*u)),y0=Math.round(y+(u<0?l:rr)*u*u+c*dr*.35),y1=Math.round(y+(u<0?l:rr)*u*u+c*dr+th*(.45+.55*c));for(let Y=y0;Y<=y1;Y++)p.set(X,Y,Y===y1?r[1]:Y===y0?tnH(r,.95-Math.abs(u+.35)*.3):tnH(r,.72-u*.22))}}
function hatBand(p,cx,rx,y,h,r,dr=1){for(let X=Math.ceil(cx-rx-.5);X<cx+rx-.49;X++){const u=(X+.5-cx)/rx,y0=Math.round(y+Math.sqrt(Math.max(0,1-u*u))*dr);for(let j=0;j<h;j++)p.set(X,y0+j,tnH(r,clamp(.78-u*.34-j*.18,.1,1)))}}
// a feather with a quill and a curl to it. s: which way it sweeps
function hatPlume(p,x,y,s,r,n=12,lift=8){for(let i=0;i<=n;i++){const t=i/n,X=x+s*(t*n*.78),Y=y-Math.sin(t*2.1)*lift,w=1+Math.sin(Math.min(1,t*1.12)*PI)*1.9;for(let j=-w;j<=w*.8;j+=.5)p.set(Math.round(X),Math.round(Y+j),j<-w*.3?r[r.length-1]:j<w*.35?r[r.length-2]:r[Math.max(1,r.length-3)])}}
// soft trim: a light top, a shaded edge, and tufts along the bottom
function hatFur(p,x,y,w,r,dr=0){for(let i=0;i<w;i++){const u=(i+.5)/w*2-1,Y=y+Math.round(Math.sqrt(1-u*u)*dr),b=(i%4===1||i%4===2)?1:0;p.set(x+i,Y,r[r.length-1]);p.set(x+i,Y+1,i%4===3?r[r.length-2]:r[r.length-1]);p.set(x+i,Y+2,r[r.length-2]);if(b)p.set(x+i,Y+3,r[Math.max(0,r.length-3)])}}
// a hood: all round the head, open at the face
function hatHood(p,d,hx,y,r,edge){const sd=d==='right',X0=hx+(sd?9.5:10.5);for(let Y=y-3;Y<y+18;Y++)for(let X=hx-3;X<hx+25;X++){const u=(X+.5-X0)/(sd?11:11.6),v=(Y+.5-y-8)/11;if(u*u+v*v>1&&!(Y>y+9&&Y<y+17&&Math.abs(X+.5-X0)<10))continue;let on=d==='up',e=0;if(d==='up')on=Y<y+17;else if(sd){const q=((X+.5-hx-20)/10.6)**2+((Y+.5-y-12)/8.2)**2;on=q>1&&Y<y+17;e=q<1.32}else{const q=((X+.5-hx-10.5)/8.7)**2+((Y+.5-y-11.5)/6.9)**2;on=q>1&&Y<y+17;e=q<1.3}if(on)p.set(X,Y,e?edge:tnH(r,clamp(.52-u*.4-v*.34,.1,1)))}}
// o: skin,hair,style,coat,trim,legs,boots,hat,scarf,beard,dress,apron,glasses,tall,fat,cape
function human(o,dir,pose='idle'){
 const p=new Pix(30,42),cx=15,by=40,tl=o.tall||0,fat=o.fat||0;
 const sk=PAL.skin[o.skin||0],hr=PAL[o.hair||'brown'],ct=PAL[o.coat||'blue'],lg=PAL[o.legs||'slate'],bt=PAL[o.boots||'brown'],tr=o.trim?PAL[o.trim]:null;
 const w1=pose==='w1',w2=pose==='w2',walk=w1||w2,ride=pose==='ride',up=pose==='hold';
 let bob=walk?-1:0; if(pose==='atk'||pose==='push')bob=1;
 const hipY=by-6,bodyT=by-13-tl+bob,hy=bodyT-6; // hy=head centre
 const side=dir==='left'||dir==='right',back=dir==='up';
 const hw=(o.dress?5:4)+fat*.5+(tl?.5:0);
 // cape / long back hair behind
 if(o.cape&&!back){const c=PAL[o.cape];if(side)p.poly([[cx-3,bodyT+1],[cx-7,by-3],[cx-1,by-3],[cx,bodyT+1]],c[1]);else p.poly([[cx-5,bodyT+1],[cx-7,by-3],[cx+7,by-3],[cx+5,bodyT+1]],c[0])}
 if(o.style==='long'&&!back){if(side)p.ell(cx-3,hy+5,3.5,7,hr);else{p.ell(cx-5,hy+5,2.5,7,hr);p.ell(cx+5,hy+5,2.5,7,hr)}}
 // legs
 if(!ride){if(o.dress){const r=ct;p.poly([[cx-3.5,hipY-3],[cx+3.5,hipY-3],[cx+hw+1.5,by-1],[cx-hw-1.5,by-1]],(x,y)=>x<cx-2?r[2]:x>cx+3?r[0]:r[1]);if(tr)for(let x=cx-hw-1;x<=cx+hw;x++)p.set(x,by-2,tr[2]);
   if(side){p.rect(cx-1+(w1?2:w2?-2:0),by-1,3,1,bt[1])}else{p.rect(cx-3,by-(w1?2:1),2,1,bt[1]);p.rect(cx+1,by-(w2?2:1),2,1,bt[1])}}
  else if(side){const a=w1?3:w2?-3:0;
   const leg=(dx,sh,lift)=>{p.rect(cx-2+dx,hipY,3,4-lift,sh?lg[0]:lg[1]);p.rect(cx-2+dx,by-3-lift,4,3,sh?bt[0]:bt[1]);p.set(cx-1+dx,by-3-lift,sh?bt[1]:bt[2])};
   if(a){leg(-a*.7,true,a>0?1:0);leg(a*.7,false,a>0?0:1)}else{leg(1,true,0);leg(-1,false,0)}}
  else{const leg=(x,l)=>{p.rect(x,hipY,3,4-l,lg[1]);p.rect(x+2,hipY,1,4-l,lg[0]);p.rect(x,by-3-l,3,3,bt[1]);p.set(x,by-3-l,bt[2]);p.set(x+1,by-3-l,bt[2]);};
   leg(cx-4,w1?2:0);leg(cx+1,w2?2:0)}}
 else{if(side){p.limb(cx,hipY-1,cx+3,by-3,1.6,1.4,lg);p.rect(cx+1,by-4,4,3,bt[1])}else{p.rect(cx-7,hipY-1,3,4,lg[1]);p.rect(cx-7,by-3,3,3,bt[1]);p.rect(cx+4,hipY-1,3,4,lg[0]);p.rect(cx+4,by-3,3,3,bt[1])}}
 // body
 const bw=side?hw-.5:hw,bB=o.dress?hipY-1:hipY+1;
 for(let y=bodyT;y<=bB;y++){const t=(y-bodyT)/(bB-bodyT),ww=bw+(o.dress?t*.8:t*.6)-(y===bodyT?1:0);for(let x=Math.round(cx-ww);x<cx+ww-.4;x++){const q=(x+.5-cx)/ww;p.set(x,y,q<-.45?ct[2]:q>.45?ct[0]:ct[1])}}
 if(tr&&!back&&!o.dress){if(side)p.rect(cx+2,bodyT+1,1,bB-bodyT,tr[2]);else p.rect(cx-1,bodyT+1,2,bB-bodyT,tr[2])}
 if(o.jeans&&!o.dress){const q=lg,n=o.jeans;for(let y=hipY-n+1;y<by-2;y++){const w0=Math.round(bw);if(walk&&y>hipY+1)continue;for(let x=cx-w0;x<cx+w0;x++){if(!side&&y>hipY-1&&(x===cx||x===cx-1))continue;p.set(x,y,x<cx-w0+2?q[2]:x>cx+w0-3?q[0]:q[1])}}p.rect(cx-Math.round(bw),hipY-n+1,Math.round(bw)*2,1,q[0])}
 if(o.belt){const b=PAL[o.belt];p.rect(cx-Math.round(bw),hipY-1,Math.round(bw)*2,1,b[0]);if(!back)p.set(cx+(side?2:0),hipY-1,PAL.brass[3])}
 if(o.apron&&!back){const a=PAL[o.apron];if(side)p.rect(cx,bodyT+3,3,by-bodyT-6,a[2]);else{p.rect(cx-3,bodyT+2,6,by-bodyT-5,a[2]);p.rect(cx+2,bodyT+3,1,by-bodyT-6,a[1])}}
 if(o.bag){const b=PAL.tan;if(back){p.line(cx-4,bodyT+1,cx+3,hipY-2,b[0]);p.rect(cx+1,hipY-3,5,4,b[1]);p.rect(cx+1,hipY-3,5,1,b[2])}else if(side){p.line(cx+1,bodyT+1,cx-2,hipY-3,b[0]);p.rect(cx-5,hipY-3,5,4,b[1]);p.rect(cx-5,hipY-3,5,1,b[2])}else{p.line(cx+3,bodyT+1,cx-4,hipY-2,b[0]);p.rect(cx-6,hipY-3,4,4,b[1]);p.rect(cx-6,hipY-3,4,1,b[2])}}
 // arms
 const arm=(x0,y0,x1,y1,dk)=>{p.limb(x0,y0,x1,y1,1.5,1.4,dk?[ct[0],ct[0],ct[1]]:[ct[0],ct[1],ct[2]]);p.rect(Math.round(x1-.5),Math.round(y1),2,2,dk?sk[1]:sk[2])};
 const sy=bodyT+2;
 const arms=()=>{
  if(up){if(side){arm(cx-4,sy,cx-5,hy-6)}else{arm(cx-hw,sy,cx-7.5,hy-5);arm(cx+hw-1,sy,cx+6.5,hy-5,1)}}
  else if(pose==='push'||pose==='cast'){if(side)arm(cx,sy+1,cx+6,sy+2);else if(back){arm(cx-hw,sy,cx-3,sy-2);arm(cx+hw-1,sy,cx+2,sy-2)}else{arm(cx-hw,sy+1,cx-3,sy+4);arm(cx+hw-1,sy+1,cx+2,sy+4)}}
  else if(pose==='atk'){if(side)arm(cx,sy,cx+6,sy+1);else if(back){arm(cx-hw,sy,cx-hw-1,sy+3);arm(cx+hw-1,sy,cx+hw,sy-4)}else{arm(cx+hw-1,sy,cx+hw,sy+3,1);arm(cx-hw,sy,cx-hw,sy+5)}}
  else if(ride){if(side)arm(cx,sy,cx+4,sy+3);else{arm(cx-hw,sy,cx-2,sy+4);arm(cx+hw-1,sy,cx+1,sy+4)}}
  else if(side){const s=w1?-2:w2?3:0;arm(cx-1,sy,cx-1+s,sy+4)}
  else{const a=w1?-1:w2?1:0;arm(cx-hw,sy,cx-hw-.6,sy+4+a);arm(cx+hw-1,sy,cx+hw-.4,sy+4-a,1)}};
 if(back&&(pose==='push'||pose==='cast'||pose==='atk'))arms();
 if(o.cape&&back){const c=PAL[o.cape];p.poly([[cx-5,bodyT],[cx-7,by-2],[cx+7,by-2],[cx+5,bodyT]],(x,y)=>x<cx-2?c[2]:x>cx+3?c[0]:c[1])}
 if(!(back&&(pose==='push'||pose==='cast'||pose==='atk'))&&!up)arms();
 // scarf
 if(o.scarf){const s=PAL[o.scarf];if(side){p.rect(cx-4,bodyT-1,8,3,s[2]);p.rect(cx-4,bodyT+1,8,1,s[1]);}else{p.rect(cx-5,bodyT-1,10,3,s[2]);p.rect(cx-5,bodyT+1,10,1,s[1]);if(!back){p.rect(cx+1,bodyT+1,2,4,s[2]);p.rect(cx+2,bodyT+2,1,3,s[1])}else{p.rect(cx-3,bodyT+1,2,5,s[2]);p.rect(cx,bodyT+1,2,4,s[1])}}}
 // head: big, round and readable, to sit beside Robin's
 const R1=8,R2=7.2,eye=o.eye||C('#3c4a8c'),sk2=[sk[0],sk[1],sk[2],sk[3]],st=o.style,bald=st==='bald';
 const faceBall=()=>p.ell(cx,hy,R1,R2,[sk[1],sk[2],sk[2],sk[2],sk[3]],{bi:.12});
 const hairAt=(x,y)=>{const q=(x+.5-cx)/R1*.62+(y+.5-hy+2)/R2*.62;return hr[q<-.62?3:q<.12?2:q<.62?1:0]};
 const mass=(ox,oy,a,b,clip)=>{for(let y=Math.floor(hy+oy-b);y<=hy+oy+b;y++)for(let x=Math.floor(cx+ox-a);x<=cx+ox+a;x++){const u=(x+.5-cx-ox)/a,v=(y+.5-hy-oy)/b;if(u*u+v*v<=1&&(!clip||clip(x-cx,y-hy)))p.set(x,y,hairAt(x,y))}};
 const strands=(xs)=>{for(const[x,y,l,c]of xs)for(let k=0;k<l;k++)p.set(cx+x,hy+y+k,hr[c])};
 if(back){
  if(bald){faceBall();p.set(cx-3,hy-4,sk[3]);p.set(cx-2,hy-5,sk[3]);p.rect(cx-7,hy+3,14,2,hr[1])}
  else{mass(0,-.3,8.6,8);strands([[-4,-4,6,3],[-1,-5,8,3],[3,-3,7,1],[5,-1,5,0],[-6,0,4,1]]);
   if(st==='messy')for(const[x,y]of[[-9,0],[-9,3],[-7,6],[-3,8],[1,8],[5,7],[8,3],[8,0],[-4,-9],[0,-9],[3,-9]]){p.set(cx+x,hy+y,hr[x<0?2:1]);p.set(cx+x,hy+y-1,hr[x<0?2:1])}
   if(st==='bun'){p.ell(cx,hy-8,3.6,3.2,hr);p.rect(cx-3,hy-6,6,1,hr[0])}if(st==='long'){mass(0,5,8,9);strands([[-3,4,8,3],[2,5,8,1]])}if(st==='tail'){p.rect(cx-2,hy+4,4,2,PAL.red[2]);p.limb(cx,hy+6,cx,hy+13,2.6,1.4,hr)}if(st==='bob')p.rect(cx-8,hy+4,16,3,hr[1])}
  if(o.hood)p.ell(cx,hy-.3,8.8,8.4,PAL[o.hood])}
 else if(side){
  if(st==='long')mass(-4,6,5.4,9);if(st==='tail'){p.limb(cx-7,hy,cx-11,hy+9,2.6,1.4,hr);p.rect(cx-9,hy-1,3,3,PAL.red[2])}
  faceBall();p.ell(cx-1.5,hy+2.4,1.7,2.1,[sk[1],sk[1],sk[2]]);p.set(cx+8,hy+2,sk[2]);p.set(cx+8,hy+3,sk[1]);
  p.rect(cx+4,hy-1,2,5,INK);p.set(cx+4,hy-1,PAL.white[3]);p.set(cx+5,hy+2,eye);p.rect(cx+2,hy+4,2,1,PAL.pink[2]);p.rect(cx+6,hy+5,1,1,sk[0]);
  if(!bald&&!o.hood){mass(-1.4,-1.4,8,7.6,(x,y)=>y<-3+Math.max(0,(3-x)*.18)||x<-2&&y<4||x<-4);
   const F={messy:[[2,-3,3,2],[4,-3,2,1],[6,-4,2,2],[0,-3,4,1]],part:[[1,-3,1,2],[3,-4,2,2],[5,-4,3,1]],bob:[[1,-3,2,2],[3,-3,2,2],[5,-3,2,1],[-3,3,4,1],[-4,3,4,1]],bun:[[2,-4,2,2],[4,-4,2,1]],tail:[[2,-3,2,2],[4,-3,2,1],[6,-3,3,1]],long:[[1,-3,2,2],[3,-4,3,2],[5,-4,2,1]]}[st]||[[2,-3,2,2],[4,-3,2,1]];strands(F);
   if(st==='messy')for(const[x,y]of[[-10,0],[-9,3],[-8,6],[-5,-9],[-1,-9],[2,-9]])p.set(cx+x,hy+y,hr[2]);if(st==='bun'){p.ell(cx-5,hy-7,3.4,3.2,hr)}if(st==='bob')p.rect(cx-9,hy+3,6,4,hr[1])}
  if(bald)p.rect(cx-8,hy+1,4,3,hr[1]);
  if(o.hood)p.ell(cx-1,hy-.3,8.8,8.4,PAL[o.hood],{clip:(x,y)=>x<cx+1||y<hy-4});
  if(o.beard){const b=PAL[o.beard];p.ell(cx+3,hy+6,5,4,b);p.rect(cx+4,hy+4,4,1,b[2]);p.set(cx+6,hy+5,sk[0])}
  if(o.glasses){for(const[x,y]of[[3,-2],[4,-2],[5,-2],[6,-2],[3,4],[4,4],[5,4],[6,4],[2,-1],[2,0],[2,1],[2,2],[2,3],[7,-1],[7,0],[7,1],[7,2],[7,3]])p.set(cx+x,hy+y,PAL.brass[2]);p.rect(cx-1,hy,3,1,PAL.brass[1])}}
 else{
  if(st==='long')for(const s of[-1,1])mass(s*6,7,3.2,8);if(st==='tail'){p.limb(cx+7,hy+1,cx+10,hy+10,2.4,1.3,hr);p.rect(cx+7,hy-1,3,3,PAL.red[2])}
  for(const s of[-1,1])p.ell(cx-.5+s*8,hy+2,1.6,2,[sk[1],sk[1],sk[2]]);
  faceBall();for(const e of[-5,3]){p.rect(cx+e,hy-1,2,5,INK);p.set(cx+e,hy-1,PAL.white[3]);p.set(cx+e+1,hy+2,eye);p.set(cx+e,hy+2,eye)}
  p.rect(cx-7,hy+4,2,1,PAL.pink[2]);p.rect(cx+5,hy+4,2,1,PAL.pink[2]);if(!o.beard)p.rect(cx-1,hy+5,2,1,sk[0]);
  if(!bald&&!o.hood){mass(0,-1.6,8.6,7.4,(x,y)=>y<-3||x<-6&&y<2||x>5&&y<2);
   const F={messy:[[-6,-3,3,2],[-5,-3,2,3],[-3,-3,1,2],[-2,-3,3,2],[-1,-3,4,2],[0,-3,2,1],[2,-3,1,1],[3,-3,2,2],[4,-3,3,1],[5,-3,3,1]],part:[[-5,-3,1,2],[2,-3,1,1],[3,-3,2,1],[4,-3,2,1],[5,-3,4,1],[1,-8,5,0]],bob:[[-4,-3,1,3],[-3,-3,1,2],[-2,-3,1,2],[-1,-3,1,2],[0,-3,1,2],[1,-3,1,1],[2,-3,1,1],[3,-3,1,1],[-8,2,5,1],[-7,2,5,1],[6,2,5,0],[7,2,5,0]],bun:[[-6,-3,2,2],[5,-3,2,1],[0,-7,4,0]],tail:[[-5,-3,2,2],[-4,-3,1,2],[-1,-3,1,2],[0,-3,2,1],[1,-3,1,1],[4,-3,2,1]],long:[[-6,-3,4,2],[-5,-3,2,2],[0,-8,5,0],[4,-3,2,1],[5,-3,4,1],[-8,2,6,1],[7,2,6,0]]}[st]||[[-4,-3,1,2],[3,-3,1,1]];strands(F);
   if(st==='messy')for(const[x,y]of[[-9,-1],[-9,2],[8,-1],[8,2],[-4,-9],[-1,-10],[0,-9],[3,-9]])p.set(cx+x,hy+y,hr[x<0?2:1]);if(st==='bun')p.ell(cx,hy-9,3.6,3.2,hr)}
  if(bald){p.rect(cx-9,hy,2,3,hr[1]);p.rect(cx+7,hy,2,3,hr[0]);p.rect(cx-4,hy-5,3,1,sk[3])}
  if(o.hood)p.ell(cx,hy-.3,8.9,8.4,PAL[o.hood],{clip:(x,y)=>y<hy-4||x<cx-6||x>cx+5});
  if(o.beard){const b=PAL[o.beard];p.ell(cx,hy+6,6.4,4.6,b,{clip:(x,y)=>y>hy+3});p.rect(cx-3,hy+4,6,1,b[3]);p.rect(cx-1,hy+5,2,1,sk[0])}
  if(o.glasses){for(const e of[-5,3]){p.rect(cx+e-1,hy-2,4,1,PAL.brass[2]);p.rect(cx+e-1,hy+4,4,1,PAL.brass[1]);p.rect(cx+e-2,hy-1,1,5,PAL.brass[2]);p.rect(cx+e+3,hy-1,1,5,PAL.brass[1])}p.rect(cx-1,hy,2,1,PAL.brass[1])}}
 // a proper villain: swept-back hair going grey at the sides, hard brows, hollow cheeks, a pointed beard and a collar of black feathers
 if(o.vil){const G_=['#8c88a4','#c4c0d4'],K=PAL.black,V=PAL.purple,B_=['#5c5874','#a4a0b8'],col=(X,s,w)=>{p.poly([[X+s*3,bodyT+5],[X+s*w,bodyT-4],[X+s*(w+1),bodyT],[X+s*(w-1),bodyT+5]],V[1]);p.line(X+s*w,bodyT-4,X+s*(w+1),bodyT+1,K[1]);p.line(X+s*(w+1),bodyT+1,X+s*(w-1),bodyT+5,K[1])};
  if(back){p.poly([[cx-10,bodyT-3],[cx-7,bodyT-1],[cx+6,bodyT-1],[cx+9,bodyT-3],[cx+7,bodyT+4],[cx-8,bodyT+4]],K[1]);p.rect(cx-8,bodyT+4,16,1,K[0]);p.rect(cx-5,bodyT,1,4,K[2])}
  else if(side){p.poly([[cx-9,bodyT-4],[cx-4,bodyT],[cx+2,bodyT+1],[cx+1,bodyT+5],[cx-7,bodyT+5]],K[1]);p.line(cx-8,bodyT-3,cx-3,bodyT+1,V[2]);p.line(cx-3,bodyT+1,cx+2,bodyT+2,V[2]);p.rect(cx-3,hy-1,3,1,G_[1]);p.rect(cx-5,hy,4,1,G_[0]);p.rect(cx+2,hy+4,2,1,sk[1]);p.line(cx+3,hy-2,cx+7,hy-1,INK);p.rect(cx+4,hy+5,4,1,B_[0]);p.poly([[cx+4,hy+6],[cx+8,hy+6],[cx+8,hy+11]],B_[0]);p.set(cx+6,hy+7,B_[1]);p.set(cx+7,hy+8,B_[1])}
  else{for(const s of[-1,1]){const X=s<0?cx:cx-1;col(X,s,10);p.rect(X+(s<0?-7:6),hy-1,2,1,G_[1]);p.rect(X+(s<0?-8:7),hy,2,2,G_[0]);const e=s<0?cx-5:cx+3;p.rect(e,hy-1,2,2,sk[2]);p.line(e+(s<0?-2:3),hy-2,e+(s<0?2:-1),hy,INK);p.rect(e,hy+1,2,2,INK);p.set(e+(s<0?1:0),hy+1,eye);p.set(e+(s<0?1:0),hy+2,eye);p.rect(e,hy+3,2,1,sk[1]);p.rect(X+(s<0?-7:6),hy+4,2,1,sk[1])}
   p.poly([[cx-3,hy-4],[cx+2,hy-4],[cx-.5,hy-2]],hr[1]);p.rect(cx-3,hy+4,5,1,B_[0]);p.rect(cx-1,hy+5,2,1,INK);p.poly([[cx-3,hy+6],[cx+2,hy+6],[cx-.5,hy+12]],B_[0]);p.rect(cx-1,hy+6,1,4,B_[1])}}
 // hats
 if(o.hat){const h=PAL[o.hatc||'red'];
  if(o.hat==='cap'){p.ell(cx,hy-4,8.6,5.6,h,{clip:(x,y)=>y<hy-2});p.rect(cx-8,hy-3,16,1,h[0]);if(!back)side?(p.rect(cx+4,hy-3,8,1,h[1]),p.rect(cx+4,hy-2,8,1,h[0])):p.rect(cx-6,hy-2,12,1,h[0]);p.rect(cx-1,hy-10,2,1,h[3])}
  if(o.hat==='wide'){hatDome(p,cx,6.8,hy-12,hy-4,h);hatBand(p,cx,6.8,hy-6,2,[h[0],h[0],h[1]],1);hatBrim(p,cx,12,hy-5,h,2.2,1.4)}
  if(o.hat==='helm'){hatDome(p,cx,9,hy-10,back?hy+5:hy-2,h,2.5);if(!back)for(let Y=hy-2;Y<hy+6;Y++)for(let X=cx-9;X<cx+9;X++)if(side?X<cx-1-(Y>hy+3?1:0)&&!(Y===hy+5&&X<cx-7):Y<hy+5&&(X<cx-7||X>cx+6))p.set(X,Y,h[X<cx-6?2:1]);if(!back)side?p.rect(cx+6,hy-3,2,4,h[1]):p.rect(cx-1,hy-3,2,4,h[2]);else p.rect(cx-8,hy+4,16,1,h[3]);p.rect(cx-9,hy-3,18,1,h[0]);p.rect(cx-9,hy-4,18,1,h[3]);hatPlume(p,cx-1,hy-10,side?-1:back?-1:1,PAL[o.plume||'red'],9,4)}
  if(o.hat==='band'){p.rect(cx-8,hy-4,16,2,h[2]);p.rect(cx-8,hy-3,16,1,h[1])}
  if(o.hat==='crown'){p.rect(cx-6,hy-9,12,4,h[2]);p.rect(cx-6,hy-6,12,1,h[1]);for(const i of[-6,-3,-1,2,5]){p.set(cx+i,hy-10,h[3]);p.set(cx+i,hy-11,h[3])}p.set(cx-1,hy-7,PAL.red[2]);p.set(cx,hy-7,PAL.red[2])}
  if(o.hat==='chef'){p.ell(cx,hy-10,8,5,PAL.white);p.rect(cx-6,hy-7,12,3,PAL.white[2])}
  if(o.hat==='feather'){hatDome(p,cx,9.4,hy-10,hy-4,h,2.1);hatBand(p,cx,9.4,hy-5,2,[h[0],h[0],h[1]],1);hatPlume(p,cx+(side?-2:back?-4:4),hy-6,side||back?-1:1,PAL[o.plume||'white'],13,9)}
  if(o.hat==='pointy'){for(let Y=hy-18;Y<=hy-5;Y++){const t=(Y-hy+18)/13,w=.8+t*5.9,b=(1-t)*(1-t)*(side?-6:back?-5:5);for(let X=Math.ceil(cx+b-w-.5);X<cx+b+w-.49;X++){const u=(X+.5-cx-b)/w;p.set(X,Y,tnH(h,clamp(.6-u*.45+(Y%5===0&&t>.3?-.14:0),.1,1)))}}hatBand(p,cx,6.7,hy-7,2,[h[0],h[0],h[1]],1);hatBrim(p,cx,11.6,hy-5,h,2.2,1.4)}}
 if(up)arms();
 p.outline(INK);
 if(dir==='left'){return p.flip()}return p;
}
const HUMAN_CACHE={};
function humanSet(key,o){if(HUMAN_CACHE[key])return HUMAN_CACHE[key];const s={};return HUMAN_CACHE[key]={get(dir,pose){const k=dir+pose;return s[k]||(s[k]=human(o,dir,pose).cv())},o}}
const HERO={skin:0,hair:'auburn',style:'messy',coat:'blue',trim:'cream',legs:'tan',boots:'brown',scarf:'mustard',belt:'brown',bag:1,eye:C('#1e5a4a')};

// ---------- swords and carried things ----------
const SWORDS=[
 {id:'letter',name:"Letter Opener",blade:PAL.steel,hilt:PAL.brown,len:13,w:2,dmg:1,spd:1,desc:"Aunt Maud's old riding sword. Mostly used on parcels."},
 {id:'sabre',name:'Reed Sabre',blade:PAL.wind,hilt:PAL.green,len:13,w:2,dmg:1.2,spd:1.35,desc:'Light and quick. Swings a third faster.'},
 {id:'great',name:"Knight's Oathblade",blade:PAL.steel,hilt:PAL.red,len:18,w:3,dmg:2,spd:.8,desc:'Long, heavy and slow. Breaks guards.'},
 {id:'dawn',name:'Dawnforged Blade',blade:PAL.brass,hilt:PAL.blue,len:16,w:3,dmg:2.2,spd:1.15,desc:'Reforged from the crown. Throws light at full health.'}];
function swordArt(s,ang){const n=24,p=new Pix(48,48),c=24,dx=Math.cos(ang),dy=Math.sin(ang),b=s.blade;
 const L=s.len;for(let i=0;i<=L*2;i++){const t=i/2,w=(t>L-3?(L-t)/3:1)*s.w/2;for(let k=-2;k<=2;k+=.5){if(Math.abs(k)>w)continue;p.set(c+dx*(t+5)-dy*k-.5,c+dy*(t+5)+dx*k-.5,k<-.3?b[3]:k>.3?b[1]:b[2])}}
 for(let k=-3;k<=3;k+=.5)p.set(c+dx*5-dy*k-.5,c+dy*5+dx*k-.5,s.hilt[2]);for(let t=0;t<5;t+=.5)p.set(c+dx*t-.5,c+dy*t-.5,s.hilt[1]);p.outline(INK);return p.cv()}
const _sw={},ARMS={};function swordSprite(i,ang){const a=((Math.round(ang/(PI/12))%24)+24)%24,k=i+'_'+a;return _sw[k]||(_sw[k]=(ARMS[i]||(q=>swordArt(SWORDS[i],q)))(a*PI/12))}
