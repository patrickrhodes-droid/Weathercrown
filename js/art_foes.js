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
