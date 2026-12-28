// ================= THE UNFRIENDLY: a few regulars, drawn again with more care =================
// a night-round ghost: a hood with nobody in it, and a lantern it still carries
MOB.shade=f=>pix(32,38,p=>{const r=R('1e3044 34526c 5c88a0 a0d0d4 e4fcf4'),sw=[0,1,0,-1][f];
 for(let x=5;x<27;x++){const u=(x-15.5)/11,w=Math.sqrt(Math.max(0,1-u*u*.82)),y0=18-w*5,h=31+Math.sin(x*1.15+f*PI/2)*2.4+(x%6<2?2.6:x%6>3?-2.4:0)-Math.abs(u)*3;for(let y=fl(y0);y<h;y++){const v=(y-14)/18,k=.62-u*.34-v*.3+Math.sin(x*.9+y*.12)*.13+bay(x,y)*.14;p.set(x+(y>22?sw:0),y,r[clamp(fl(k*4.6),0,3)])}}
 p.ell(16,12,8.6,9.4,[r[1],r[2],r[3],r[4]]);for(let i=0;i<5;i++)p.set(11+i,4+(i>2?1:0),r[4]);p.poly([[14,4],[20,1],[19,6]],r[2]);
 p.ell(16.4,13.6,5.6,6,[r[0],r[0],C('#16202e'),C('#16202e')]);for(const x of[13,18]){p.rect(x,11,3,4,'#7cf0d0');p.rect(x,12,2,2,'#f4fff0')}p.rect(15,17,3,2,'#7cf0d0');
 p.ell(6+sw,22,3.6,2.8,[r[1],r[2],r[3],r[3]]);p.ell(26+sw,21,3.4,2.8,[r[0],r[1],r[2],r[3]]);
 const lx=27+sw,ly=25+(f&1);p.rect(lx-1,ly-3,3,1,PAL.brass[1]);p.rect(lx-2,ly-2,5,8,PAL.brass[0]);p.rect(lx-1,ly-1,3,6,'#fce088');p.rect(lx,ly,1,4,'#ffffff');p.outline(C('#16202e'))});
// a skeleton ought to look like one
const boneUp=(c0,d)=>{const c=mkCanvas(c0.width,c0.height),im=c0.getContext('2d').getImageData(0,0,c.width,c.height),q=new Uint32Array(im.data.buffer);let top=0;while(top<c.height&&!q.slice(top*c.width,(top+1)*c.width).some(v=>v))top++;const o=top-13,b=PAL.bone,r=[b[0],b[1],b[2],b[3]],cx=15;
 const p=pix(c.width,c.height,p=>{for(let y=27+o;y<c.height;y++)for(let x=0;x<c.width;x++)p.d[y*c.width+x]=q[y*c.width+x];
  // ribs, over whatever the tailor did
  const dk='#584c58';if(d!=='up'){for(const y of[30,32,34])for(let x=d==='down'?10:12;x<(d==='down'?20:18);x++)if(p.get(x,y+o)&&x!==14&&x!==15)p.set(x,y+o,dk);for(let y=29;y<36;y++)p.set(d==='down'?14:15,y+o,r[3])}else for(let y=28;y<36;y+=2){p.set(14,y+o,dk);p.set(15,y+o,dk)}
  const h=pix(c.width,c.height,p=>{const m=d==='left'?-1:1,X=x=>m<0?29-x:x;p.ell(cx-(d==='right'?1:d==='left'?-1:0),20+o,8.2,7,r);
   if(d==='down'){p.rect(10,24+o,10,4,r[2]);p.rect(18,24+o,2,4,r[1]);for(const x of[11,19]){p.ell(x,21+o,2.7,3,[INK,INK,INK,INK]);p.set(x-.5,21+o,'#fcb83c');p.set(x-.5,20+o,'#fff0a0')}p.rect(14,23+o,2,2,INK);for(const x of[11,13,15,17])p.rect(x,26+o,1,2,INK);p.line(17,14+o,18,17+o,r[0]);p.set(17,18+o,r[0])}
   else if(d==='up'){p.rect(11,25+o,8,3,r[1]);p.line(12,15+o,14,18+o,r[0]);p.line(14,18+o,13,21+o,r[0])}
   else{const R_=(x,y,w,h,c)=>p.rect(m<0?30-x-w:x,y+o,w,h,c);R_(14,24,8,4,r[2]);R_(14,27,8,1,r[1]);p.ell(m<0?10.5:18.5,21+o,2.6,3,[INK,INK,INK,INK]);R_(18,20,1,1,'#fff0a0');R_(18,21,1,1,'#fcb83c');R_(22,23,1,2,INK);for(const x of[16,18,20])R_(x,26,1,2,INK);R_(10,24,3,2,r[0])}p.outline(INK)});p.blit(h,0,0)});return p.cv()};
{const h0=humanSet,B_=new WeakMap();humanSet=function(key,o){const s=h0(key,o);if(key!=='foe:rattler'||s.bone)return s;s.bone=1;const g0=s.get.bind(s);s.get=(d,p)=>{const c=g0(d,p);let b=B_.get(c);if(!b)B_.set(c,b=boneUp(c,d));return b};return s}}
Object.assign(FOEL.archer,{coat:'orange',hood:'brown',legs:'slate',scarf:'red'});
// the two big men, who used to share a hat. The foreman has a sledge and a lamp; the bosun has been in the sea too long
FOEL.grole={skin:1,hair:'auburn',style:'messy',coat:'orange',trim:'slate',legs:'slate',hat:'cap',hatc:'mustard',beard:'auburn',tall:5,fat:3,belt:'black',boots:'black'};
FOEL.harrow={skin:3,hair:'teal',style:'long',coat:'teal',trim:'brass',legs:'slate',hat:'wide',hatc:'black',beard:'leaf',tall:5,fat:3,belt:'tan',cape:'slate'};
const armPix=(len,a,f)=>{const o=mkCanvas(48,48),s=pix(48,24,p=>f(p)).cv();const p=pix(48,48,p=>{const im=s.getContext('2d').getImageData(0,0,48,24),q=new Uint32Array(im.data.buffer),c=Math.cos(a),n=Math.sin(a);for(let y=0;y<48;y++)for(let x=0;x<48;x++){const X=x-23.5,Y=y-23.5,u=X*c+Y*n,v=-X*n+Y*c;const i=Math.round(u+4),j=Math.round(v+12);if(i>=0&&i<48&&j>=0&&j<24){const z=q[j*48+i];if(z>>>24>128)p.d[y*48+x]=z}}p.outline(INK)});return p.cv()};
ARMS.sledge=a=>armPix(24,a,p=>{p.rect(4,11,19,2,WD[3]);p.rect(4,11,19,1,WD[5]);p.rect(20,6,8,12,STN[2]);p.rect(20,6,8,2,STN[4]);p.rect(20,6,2,12,STN[4]);p.rect(26,6,2,12,STN[1]);p.rect(20,11,8,1,PAL.fire[2])});
ARMS.anchor=a=>armPix(24,a,p=>{const r=STN;p.rect(4,11,20,3,r[3]);p.rect(4,11,20,1,r[5]);p.rect(6,7,2,10,r[3]);for(let i=0;i<=20;i++){const t=(i/20-.5)*2.5,x=16+Math.cos(t)*9,y=12+Math.sin(t)*9.5;p.rect(x-1,y-1,3,3,i<10?r[4]:r[2])}p.poly([[18,2],[14,4],[20,7]],r[4]);p.poly([[18,22],[14,20],[20,17]],r[2]);p.ell(4,12.4,2.6,2.6,r)});
// a lamp on the foreman's hat, weed and barnacles on the bosun's
const topUp=(c0,d,w)=>{const c=mkCanvas(c0.width,c0.height);c.g.drawImage(c0,0,0);const q=new Uint32Array(c.g.getImageData(0,0,c.width,c.height).data.buffer);let top=0;while(top<c.height&&!q.slice(top*c.width,(top+1)*c.width).some(v=>v))top++;const cx=c.width>>1,R_=(x,y,w,h,k)=>{c.g.fillStyle=k;c.g.fillRect(x,y,w,h)};
 if(w==='grole'){const x=d==='left'?cx-9:d==='right'?cx+4:cx-3;if(d!=='up'){R_(x-1,top+3,7,6,'#1d1428');R_(x,top+4,5,4,'#fce088');R_(x+1,top+5,3,2,'#ffffff')}else R_(cx-7,top+8,14,1,'#1d1428')}
 else{const L=['#3c8c64','#64b48c'];for(const[x,n]of[[-9,6],[-6,9],[6,8],[9,5],[2,4]])for(let i=0;i<n;i++)R_(cx+x+(i>>1&1),top+9+i,1,1,L[i&1]);for(const[x,y]of[[-5,3],[1,2],[5,4]]){R_(cx+x,top+y,3,2,'#1d1428');R_(cx+x,top+y,2,1,'#fdf3dc')}if(d==='down'){R_(cx+3,top+13,4,5,'#1d1428');R_(cx+4,top+14,2,3,'#1d1428');R_(cx-7,top+11,14,1,'#1d1428')}}
 return c};
{const h1=humanSet;humanSet=function(key,o){const s=h1(key,o),w=key==='foe:grole'?'grole':key==='foe:harrow'?'harrow':0;if(!w||s.top_)return s;s.top_=1;const g0=s.get.bind(s),M=new Map();s.get=(d,p)=>{const k=d+p;if(!M.has(k))M.set(k,topUp(g0(d,p),d,w));return M.get(k)};return s}}
{const f=SPAWN.captain;SPAWN.captain=s=>{const e=f(s);if(!e)return e;const w=/Grole/.test(e.name)?'grole':/Harrow/.test(e.name)?'harrow':0;if(w){e.L=humanSet('foe:'+w,FOEL[w]);e.wpn=w==='grole'?'sledge':'anchor';e.noGuard=0}return e}}
