'use strict';
// ---------- Robin, drawn by hand: big head, small body, goggles, post satchel, long scarf ----------
const HK={o:C('#2a1426'),h:C('#7c2c1c'),H:C('#b8481f'),A:C('#e27830'),Y:C('#fbb458'),g:C('#a86c1c'),G:C('#f0c04c'),c:C('#4c9cc4'),C:C('#c8f0fc'),
 s:C('#d08a5c'),S:C('#f8c890'),L:C('#fff0d0'),e:C('#2a1426'),i:C('#2f8a78'),w:C('#ffffff'),m:C('#a8503c'),p:C('#f4a080'),
 k:C('#1c2c64'),b:C('#2c50a8'),B:C('#4c84d8'),W:C('#8cc0f4'),t:C('#8a4a10'),T:C('#d89020'),F:C('#fcd050'),q:C('#6a3c20'),Q:C('#a0683c'),R:C('#d89c60'),u:C('#e8dcc4'),v:C('#b8a888')};
const HEAD={
down:[
'............ooo.......',
'.....oo...ooAYo..oo...',
'....oAAo.oAAYAooAAo...',
'....oAAAoAAYYAAAAHo...',
'...oHAAAAAAYYAAAAAHo..',
'..oHHAAAAAAAAAAAAAHHo.',
'..oHgggggAHHAgggggHho.',
'..oHgcCCgGGGGgcCCgHho.',
'.oHHgccCgHHHHgccCghho.',
'.oHHHgggHHHHHHgggHHho.',
'oHHHAHHSHHSSHSSHHAHhho',
'oHhHHSSSSSSSSSSSSHHhho',
'.ohoSSeeSSSSSSeeSSoho.',
'.ooSSSeiSSSSSSieSSSoo.',
'..osLSeiSSSSSSieSLso..',
'...osppSSSSSSSSppso...',
'....oosSSSmmSSSsoo....',
'......oooooooooo......'],
right:[
'...........ooo........',
'......oo.ooAYAoo......',
'...oooAAoAAYYAAAoo....',
'..oAAAAAAAYYAAAAAAo...',
'...oHAAAAYYAAAAAAAAo..',
'..oHHAAAAAAAAAAAAAAo..',
'.oHHHHHHHHHHHgggggHo..',
'oHHHgggggggggGcCCgo...',
'.ooHHHHHHHHHHgccCgHo..',
'..oHHHHHHHHHHHgggSSo..',
'.oHHhHHHhHHHSHHSSSSo..',
'.oohhHHhsSoHSSSSSSSSo.',
'...ohhHhSSsSSSSSeeSSo.',
'...oohhhsSsSSSSSeiSSo.',
'....ohhhhSSSSSSSeiSo..',
'.....oohhsSSSSppSSSo..',
'.......oossSSSSSSoo...',
'.........oooooooo.....'],
up:[
'.......ooo............',
'...oo..oYAoo...oo.....',
'...oAAooAYAAoooAAo....',
'...oHAAAAYYAAAAAAo....',
'..oHAAAAAAYYAAAAAHo...',
'.oHHAAAAAAAAAAAAAHHo..',
'.oHHHAAAAAAAAAAAHHHho.',
'.ogggggggggggggggggoo.',
'.oGGGGGGGGGGGGGGGGGgo.',
'.oHHHHHHHHHHHHHHHHHho.',
'oHHHhHHHHHhHHHHHhHHhho',
'oHhHhHHHHHhHHHHHhHHhho',
'.ohohHHhHHhHHhHHhHhoo.',
'.oosshHhHHhHHhHhhsso..',
'...oshhhHhhHhhHhhso...',
'....oohhhhhhhhhhoo....',
'......oohhoohhoo......',
'........oo..oo........']};
HK.N=C('#141c4a');HK.D=C('#48260f');
const HCX=18,HBY=38; // centre line and ground line of the 36x41 frame
// parts carry a dark navy or brown edge inside; only the outside of the figure gets the black line
function limbN(p,x0,y0,x1,y1,w,edge,md,lt){const n=Math.max(1,Math.ceil(hyp(x1-x0,y1-y0)*2));const at=f=>{for(let i=0;i<=n;i++)f(Math.round(lerp(x0,x1,i/n)),Math.round(lerp(y0,y1,i/n)))};at((x,y)=>p.rect(x-1,y,w+2,w+1,edge));at((x,y)=>{p.rect(x,y,w,w,md);p.rect(x,y,1,w,lt)})}
const HPOSE={idle:{},idle2:{breath:1},w1:{hy:1,l:1.1},w2:{hy:0,pass:1},w3:{hy:1,l:-1.1},w4:{hy:0,pass:2},
 atk0:{hx:-2,hy:1,arm:'back',l:-.5},atk:{hy:1,hx:1,arm:'fwd',l:.8},thrust0:{hx:-3,hy:2,arm:'back',l:-.8},thrust:{hy:3,hx:4,arm:'far',l:1.7},
 hold:{arm:'up'},holdw:{arm:'up',l:.8,hy:1},push:{hy:2,hx:2,arm:'fwd2',l:1},push2:{hy:2,hx:2,arm:'fwd2',l:-1},cast:{hy:1,hx:1,arm:'fwd2',l:.5},burst:{hy:-1,arm:'wide',l:0},
 jump:{hy:-2,arm:'wide',tuck:1},fall:{hy:-1,arm:'up2',tuck:1},hurt:{hy:2,hx:-3,arm:'wide',l:-.6},ride:{ride:1,arm:'rein'},seat:{seat:1,arm:'rein'},seatatk:{seat:1,hx:1,arm:'fwd'},crouch:{hy:4,hx:1,arm:'low',sq:1}};
function hero(dir,pose,of=outf(),form){
 const O=OUTF[of]||{},p=new Pix(36,41),d=dir==='left'?'right':dir,K=O.k?Object.assign({},HK,O.k):HK,side=d==='right',back=d==='up',cx=HCX,Z=HPOSE[pose]||{};
 const hy=HBY-30+(Z.hy||0),hx=cx-11+(side?(Z.hx||0):0),lean=side?Math.round((Z.hx||0)*.5):0,ty=HBY-13+clamp(Z.hy||0,-1,2),l=Z.l||0,B0=HBY;
 const boot=(x,y)=>{if(side){p.rect(x,y-3,4,3,K.q);p.rect(x,y-3,3,1,K.R);p.rect(x+1,y-2,4,2,K.Q);p.rect(x,y-1,6,1,K.D)}else{p.rect(x,y-3,4,3,K.Q);p.rect(x,y-3,4,1,K.R);p.rect(x+3,y-2,1,2,K.q);p.rect(x,y-1,4,1,K.D)}};
 const leg=(x,y,dk)=>{const T0=HBY-7;p.rect(x-1,T0,5,Math.max(1,y-3-T0),K.D);p.rect(x,T0,3,Math.max(1,y-3-T0),dk?K.v:K.u);p.rect(x+2,T0,1,Math.max(1,y-3-T0),K.v);boot(x,y)};
 // legs
 if(Z.seat){/* the legs belong to the saddle: see art_ride.js */}
 else if(Z.ride){if(side)leg(cx-1,B0-1);else{leg(cx-9,B0-3);leg(cx+6,B0-3,1)}}
 else if(Z.sq){boot(cx-6,B0);boot(cx+2,B0)}
 else if(side){const a=Math.round(l*4);if(Z.tuck){leg(cx+1,B0-2,1);leg(cx-5,B0-4)}else if(Z.pass){leg(cx-1,B0-(Z.pass===1?3:0),Z.pass===2);leg(cx-2,B0-(Z.pass===1?0:3),Z.pass===1)}else if(l){leg(cx-2-a,B0-(a>0?2:0),a>0);leg(cx-2+a,B0-(a<0?2:0),a<0)}else{leg(cx+0,B0,1);leg(cx-4,B0)}}
 else{let yl=0,yr=0;if(Z.pass===1)yl=3;if(Z.pass===2)yr=3;if(l>.3){yr=2;yl=-1}if(l<-.3){yl=2;yr=-1}if(Z.tuck){yl=3;yr=1}leg(cx-5,B0-yl);leg(cx+2,B0-yr,1)}
 const sy=ty+3,hand=(x,y)=>{p.rect(x,y,3,3,K.S);p.set(x+2,y+2,K.s);p.set(x+2,y,K.s);p.set(x,y+2,K.s);p.set(x,y,K.L)};
 const arm=(x0,y0,x1,y1,dk)=>{limbN(p,x0,y0,x1,y1,3,K.N,dk?K.k:K.b,dk?K.b:K.B);hand(x1,y1+2)};
 const sw=Z.pass?0:Math.round(l*3);
 if(side){if(Z.arm==='up')arm(cx+1,sy,cx+8,hy+9,1);else if(Z.arm==='fwd2'||Z.arm==='far')arm(cx+2+lean,sy,cx+8+lean,sy-1,1);else if(Z.arm==='rein')arm(cx+1,sy,cx+6,sy,1);else if(Z.arm==='wide')arm(cx+1,sy,cx+8,sy-4,1);else if(Z.arm==='up2')arm(cx+1,sy,cx+8,sy-7,1);else if(!Z.arm)arm(cx+1,sy,cx+1-sw,sy+1,1)}
 // coat: shoulders 8, hem 12, open at the front
 const top=ty+1,hem=ty+7-(Z.sq?1:0);for(let y=top;y<=hem;y++){const t=(y-top)/(hem-top),w=(side?3.4:4.1)+t*t*(side?1.7:1.6),o=lean*(1-t);for(let x=Math.round(cx-w+o);x<Math.round(cx+w+o);x++){const q=(x+.5-cx-o)/w;p.set(x,y,y===hem?(q>.45?K.B:K.W):q<-.45?K.B:q>.45?K.k:K.b)}}
 if(!back&&!side){p.rect(cx-1,top+2,2,hem-top-1,K.u);p.set(cx-2,top+3,K.G);p.set(cx-2,top+5,K.G)}
 if(!Z.sq)for(let x=-4;x<4;x++)p.set(cx+x+Math.round(lean*.5),ty+5,K.D);
 // satchel
 const bag=(x,y)=>{p.rect(x,y,6,5,K.D);p.rect(x+1,y,4,4,K.Q);p.rect(x+1,y,4,1,K.R);p.set(x+3,y+2,K.F)};
 if(side){p.line(cx+2+lean,top+1,cx-3,ty+5,K.D);bag(cx-7,ty+4)}else if(back){p.line(cx-4,top+1,cx+3,ty+5,K.D);bag(cx+3,ty+4)}else{p.line(cx+3,top+1,cx-4,ty+5,K.D);bag(cx-9,ty+4)}
 const arms=()=>{const A=Z.arm;
  if(side){const X=cx-2+lean;if(A==='up')arm(X-1,sy,X-6,hy+9);else if(A==='fwd')arm(X,sy,X+8,sy-1);else if(A==='far')arm(X,sy,X+12,sy-1);else if(A==='fwd2')arm(X,sy,X+8,sy);else if(A==='back')arm(X,sy,X-7,sy-3);else if(A==='rein')arm(X,sy,X+6,sy+1);else if(A==='wide')arm(X-1,sy,X-7,sy-4);else if(A==='up2')arm(X-1,sy,X-7,sy-7);else if(A==='low')arm(X,sy,X+5,sy+2);else arm(X,sy,X+sw,sy+1+(Z.breath?1:0))}
  else{const Lx=cx-7,Rx=cx+4;if(A==='up'){arm(Lx,sy,cx-13,hy+8);arm(Rx,sy,cx+10,hy+8,1)}else if(A==='up2'){arm(Lx,sy,Lx-5,sy-6);arm(Rx,sy,Rx+5,sy-6,1)}else if(A==='wide'){arm(Lx,sy,Lx-5,sy-3);arm(Rx,sy,Rx+5,sy-3,1)}
   else if(A==='fwd'){if(back){arm(Lx,sy,Lx-1,sy+2);arm(Rx,sy,Rx+3,sy-5,1)}else{arm(Rx,sy,Rx+1,sy+1,1);arm(Lx,sy,Lx+1,sy+3)}}else if(A==='far'){if(back){arm(Lx,sy,Lx-1,sy+2);arm(Rx,sy,Rx+1,sy-9,1)}else{arm(Rx,sy,Rx+1,sy,1);arm(Lx,sy,cx-5,sy+4)}}
   else if(A==='fwd2'){if(back){arm(Lx,sy,Lx+1,sy-4);arm(Rx,sy,Rx-1,sy-4,1)}else{arm(Rx,sy,cx+1,sy+2,1);arm(Lx,sy,cx-4,sy+2)}}else if(A==='back'){arm(Rx,sy,Rx+1,sy+1,1);arm(Lx,sy,Lx-5,sy-2)}else if(A==='rein'){arm(Rx,sy,cx+1,sy+1,1);arm(Lx,sy,cx-4,sy+1)}else if(A==='low'){arm(Lx,sy,Lx-1,sy+1);arm(Rx,sy,Rx+1,sy+1,1)}
   else{const b=back?-1:1,q=Z.breath?1:0;arm(Lx,sy,Lx-1,sy+1+q+(l?b*Math.round(l*2):0));arm(Rx,sy,Rx+1,sy+1+q-(l?b*Math.round(l*2):0),1)}}};
 const behind=back&&['fwd','far','fwd2'].includes(Z.arm);arms();
 // the scarf sits proud of the coat, bright under the chin
 const nx=cx+lean;p.rect(nx-6,ty-1,12,4,K.T);p.rect(nx-6,ty-1,9,1,K.F);p.rect(nx-5,ty+2,11,1,K.t);p.set(nx-6,ty+2,0);p.set(nx+5,ty+2,K.t);
 p.outline(K.o);if(form){p.ell(hx+11,hy+8,8.4,8.8,K.o);p.ell(hx+11,hy+8,7.4,7.8,PLS.slice(1))}else p.art(hx,hy,HEAD[d],K);if(O.over){const q=p.d.slice();O.over(p,d,hx,hy,cx+lean,ty);rimHat(p,q,K.o)}
 if(Z.arm==='up'||Z.arm==='up2'){const q=new Pix(36,41);const P1=p;/* hands in front of the hair */if(!side&&Z.arm==='up')for(const X of[cx-13,cx+10]){for(let j=-1;j<4;j++)for(let i=-1;i<4;i++)if((i>=0&&i<3)||(j>=0&&j<3))P1.set(X+i,hy+10+j,(i<0||i>2||j<0||j>2)?K.o:i===0&&j===0?K.L:K.S)}}
 if(pose==='hurt'&&!back)for(const x of side?[hx+16]:[hx+6,hx+14]){p.rect(x,hy+12,2,3,K.S);p.rect(x-(side?1:0),hy+13,3,1,K.e)}
 return dir==='left'?p.flip():p}
// the tuck of the roll: eight clean turns of one compact shape, never a rotated bitmap
function heroBall(k,of=outf()){const O=OUTF[of]||{},p=new Pix(36,41),K=O.k?Object.assign({},HK,O.k):HK,cx=18,cy=HBY-10,a=k*PI/4,at=(q,r)=>[cx+Math.cos(a+q)*r,cy+Math.sin(a+q)*r];
 const bl=(q,r,rx,ramp)=>{const[x,y]=at(q,r);p.ell(x,y,rx+1,rx+1,K.o);p.ell(x,y,rx,rx,ramp)};
 p.ell(cx,cy,9.4,9.4,K.o);{const[x,y]=at(PI*.62,2.6);p.ell(x,y,7,7,[K.N,K.k,K.b,K.B])}
 bl(PI*.98,6.6,2.4,[K.D,K.Q,K.R]);for(const q of[.44,.17]){const[x0,y0]=at(PI*q,6.2),[x1,y1]=at(PI*q-.42,8.6);p.line(x0,y0,x1,y1,K.o,6)}for(const q of[.44,.17]){const[x0,y0]=at(PI*q,6.2),[x1,y1]=at(PI*q-.42,8.6);p.line(x0,y0,x1,y1,K.Q,4);p.line(x0-1,y0-1,x1-1,y1-1,K.R,1);p.ell(x1+.5,y1+.5,1.6,1.6,K.D)}
 {const[x,y]=at(-PI*.5,3.6);p.ell(x,y,8.2,7.6,K.o);p.ell(x,y,7.2,6.6,[K.h,K.H,K.H,K.A,K.A,K.Y])}
 for(let i=0;i<3;i++){const[x,y]=at(-PI*.62+(i-1)*.55,11),[x2,y2]=at(-PI*.55+(i-1)*.6,7);p.line(x2,y2,x,y,K.o,3);p.line(x2,y2,lerp(x2,x,.75),lerp(y2,y,.75),K.A,2)}
 {const[x,y]=at(-PI*.16,6.4);p.ell(x,y,2.8,2.8,K.o);p.ell(x,y,1.9,1.9,[K.g,K.G,K.C])}{const[x,y]=at(PI*.03,3.6);p.ell(x,y,2.8,2.4,[K.t,K.T,K.F])}return p}
// whatever was just put on gets its own dark edge where it meets the air
function rimHat(p,q,c){const w=p.w,h=p.h,n=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(p.d[i])continue;for(const j of[x>0?i-1:-1,x<w-1?i+1:-1,y>0?i-w:-1,y<h-1?i+w:-1])if(j>=0&&p.d[j]&&p.d[j]!==q[j]){n.push(i);break}}for(const i of n)p.d[i]=c}
const _hero={};const heroSpr=(d,q)=>_hero[outf()+d+q]||(_hero[outf()+d+q]=(q.startsWith('ball')?(d==='left'||d==='up'?heroBall(+q[4]).flip():heroBall(+q[4])):hero(d,q)).cv());
