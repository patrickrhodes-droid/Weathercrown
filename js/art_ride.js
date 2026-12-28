// ================= IN THE SADDLE: horse, then leg, then rider, then (from the front) her head =================
// hips go on top of the saddle, not against her side; a leg hangs down each flank that can be seen
const SEAT={dx:5,side:65,up:62,down:63,nod:8};
const _legs={};const saddleLeg=(d,of=outf())=>_legs[d+of]||(_legs[d+of]=(()=>{const O=OUTF[of]||{},K=O.k?Object.assign({},HK,O.k):HK;
 if(d==='right'){const p=new Pix(20,22);limbN(p,4,2,9,6,4,K.D,K.u,K.u);limbN(p,9,6,8,11,3,K.D,K.u,K.u);p.rect(6,3,3,1,K.v);p.rect(11,7,1,6,K.v);p.rect(7,13,5,3,K.q);p.rect(7,13,4,1,K.R);p.rect(8,14,5,2,K.Q);p.rect(7,16,7,1,K.D);p.outline(K.o);p.rect(9,1,1,2,PAL.brown[0]);return p.cv()}
 const p=new Pix(40,18);for(const e of[-1,1]){const dk=e>0,X=e<0?8:29;limbN(p,e<0?13:24,1,e<0?9:28,3,3,K.D,dk?K.v:K.u,K.u);p.rect(X-1,3,5,6,K.D);p.rect(X,3,3,6,dk?K.v:K.u);p.rect(X+2,3,1,6,K.v);p.rect(X-(e<0?1:0),8,4,4,K.Q);p.rect(X-(e<0?1:0),8,4,1,K.R);p.rect(X+(e<0?2:3),9,1,3,K.q);p.rect(X-(e<0?1:0),12,4,1,K.D)}p.outline(K.o);return p.cv()})());
function mounted(g,X,by,d,f,pose='seat',scarf){const side=d==='left'||d==='right',L=d==='left',at=(s,x,y)=>g.drawImage(s,Math.round(x),Math.round(y)),top=by+1-50;
 if(side){const b=f===1||f===3?-1:0,s=horseSpr('right',f),q=saddleLeg('right'),him=heroSpr(d,pose);at(L?flipped(s):s,X-28,top);if(scarf)scarf();at(L?flipped(q):q,L?X+28-21-20:X-28+21,top+16+b);at(him,L?X+28-SEAT.dx-36:X-28+SEAT.dx,by-SEAT.side+b);return}
 const b=f===2?1:0,him=heroSpr(d,pose);if(d==='up'){at(horseSpr('up',f),X-17,top);at(saddleLeg('front'),X-20,top+20+b);at(him,X-18,by-SEAT.up+b);if(scarf)scarf();return}
 at(horseSpr('downb',f),X-17,top);if(scarf)scarf();at(saddleLeg('front'),X-20,top+19+b);at(him,X-18,by-SEAT.down+b);at(horseSpr('downh',f),X-17,top+SEAT.nod+b)}
