'use strict';
// ---------- terrain ----------
const TR={VOID:0,GRASS:1,PATH:2,SAND:3,WATER:4,SHALLOW:5,SNOW:6,ICE:7,MUD:8,ASH:9,LAVA:10,COBBLE:11,WOOD:12,FLOOR:13,PIT:14,WALL:15,FARM:16,CARPET:17,BRIDGE:18,BRIDGEV:19,STAIR:20,ROCK:21};
const SOFT=new Set([1,2,3,4,5,6,8,9,10,16,21,7,11]);
const GP={
 meadow:{g:R('3a8a3c 5cb048 86cc58 b4e474'),p:R('8a5c34 b8854c dcb06c f0d090'),r:R('4a3c50 7a6470 a89080 d4bc98')},
 forest:{g:R('1c5440 2c744a 489452 7cbc60'),p:R('5c4030 846044 a88458 c8a870'),r:R('2c3448 4c5464 747c80 a0a89c')},
 autumn:{g:R('a0682c cc9238 e4b44c f8d87c'),p:R('7c4c30 a87048 cc9860 e4bc84'),r:R('5c3434 8c5444 b87c58 dcac7c')},
 swamp:{g:R('2c4840 42624a 5e7e52 88a468'),p:R('4a4038 6c5c48 8c7a5c b09c78'),r:R('34363c 54585a 7a7c74 a4a494')},
 coast:{g:R('3a8c4c 5cb058 88cc64 bce47c'),p:R('a87c4c d0a868 ecd090 fce8b8'),r:R('5c4c5c 8c7878 bca898 e4d4b8')},
 desert:{g:R('7c8c3c a4a848 c4c05c dcd880'),p:R('b0703c d49850 ecbc6c fcdc98'),r:R('7a3c30 b0603c d88c54 f4bc80')},
 snow:{g:R('6c8cb8 a4c0dc d4e4f4 ffffff'),p:R('7084a8 98acc8 bcccdf dce8f4'),r:R('303c5c 505e80 7c8ca8 b4c4d8')},
 volcano:{g:R('4c3438 6c4c48 886458 a88070'),p:R('3c2830 5c4040 7c5850 9c7868'),r:R('2c1c2c 4c303c 704850 987068')},
 moor:{g:R('46584c 6a8260 9080a8 c4a4cc'),p:R('6a5444 94785c b89c74 d8c098'),r:R('3c3a50 60607c 8c8ca4 bcbccc')},
 gold:{g:R('7c7c2c a8a03c ccc054 ece084'),p:R('8a5c34 b8854c dcb06c f0d090'),r:R('5c3c3c 8a645c b48c7c dcb8a0')},
 heath:{g:R('54406c 7c5c84 9c8c74 c4a8b4'),p:R('6a5444 94785c b89c74 d8c098'),r:R('3c3a50 60607c 8c8ca4 bcbccc')},
 grave:{g:R('2c3c4c 40545c 5c7070 88a098'),p:R('4a4450 6c6470 90888c b4acac'),r:R('2c2c40 484a60 6c7084 9ca0b0')},
 sky:{g:R('7ca8dc b4d4f4 e4f2fc ffffff'),p:R('b09cc8 d0bce0 ecdcf4 ffffff'),r:R('5c78b4 88a8d8 b8d0f0 ecf6ff')},
 town:{g:R('3a8a3c 5cb048 86cc58 b4e474'),p:R('8a6c50 b49070 d4b48c ecd4ac'),r:R('4a4458 74708a a09cae d0ccd4')}
};
const WAT=R('1c4a94 2c74c4 48a4e4 8cd8f8 e8fcff'),WAT2=R('2a5c50 3c7c64 5c9c78 94c49c dcf0cc'),SANDR=R('b08850 dcb870 f4dc98 fff0c0'),ICER=R('5c9cd0 90c8ec bce4fa f4ffff'),LAVR=R('8c1c1c d4401c fc8c24 fcd858 fff8c0');
// a leafy, pebbled or bouldered colour for each kind of ground
function boulder(x,y,r,s=0,sx=11,sy=9){const gx=fl(x/sx),gy=fl(y/sy);let d1=99,d2=99,bx=0,by=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const cx=(gx+i+.2+.6*hash2(gx+i,gy+j,s+1))*sx,cy=(gy+j+.2+.6*hash2(gx+i,gy+j,s+2))*sy;const d=hyp((x-cx),(y-cy)*1.15);if(d<d1){d2=d1;d1=d;bx=cx;by=cy}else if(d<d2)d2=d}
 if(d2-d1<1.3)return r[0];const l=((bx-x)*.5+(by-y)*.8)/6+bay(x,y)*.25;return l>.42?r[3]:l>-.25?r[2]:r[1]}
const GS_=new Map();const calm3=g=>{let q=GS_.get(g);if(!q)GS_.set(g,q=[mix(g[1],g[2],.42),mix(g[1],g[0],.5),mix(g[2],g[3],.25),mix(g[1],g[0],.16)]);return q};
function grassCol(x,y,g){const q=calm3(g),n=vnoise(x/46,y/30,3)+vnoise(x/13,y/10,9)*.16,big=n>.8,low=n<.2;let c=big?q[0]:low?q[3]:g[1];const cx=x>>4,cy=fl(y/12),h=hash2(cx,cy,5);if(h<.34){const ox=(cx<<4)+2+fl(h*29),oy=cy*12+4,dx=x-ox,dy=y-oy;if((dy===0&&(dx===0||dx===4))||(dy===1&&(dx===1||dx===3))||dy===2&&dx===2)c=q[1];else if((dy===-1&&(dx===0||dx===4))||(dy===0&&(dx===1||dx===3))||dy===1&&dx===2)c=q[2]}return c}
const SO_=new Map();const calmR=(r,k)=>{let q=SO_.get(r);if(!q)SO_.set(r,q={p:[mix(r[2],r[1],.3),mix(r[2],r[3],.4),mix(r[2],r[1],.62)],c:[mix(r[1],r[0],.35),mix(r[2],r[1],.42),r[2],mix(r[2],r[3],.55)]});return q[k]};
// setts: the joints a shade darker, the stones nearly one colour, a little light on the shoulder of each
function setts(x,y,r,s,sx,sy){const c=calmR(r,'c'),gx=fl(x/sx),gy=fl(y/sy);let d1=99,d2=99,bx=0,by=0,id=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const X=(gx+i+.28+.44*hash2(gx+i,gy+j,s+1)+((gy+j)&1)*.5-.25)*sx,Y=(gy+j+.36+.28*hash2(gx+i,gy+j,s+2))*sy,d=hyp(x-X,(y-Y)*1.25);if(d<d1){d2=d1;d1=d;bx=X;by=Y;id=hash2(gx+i,gy+j,s+3)}else if(d<d2)d2=d}if(d2-d1<1.15)return c[0];const l=(bx-x)*.5+(by-y)*.9;return l>2.5?c[3]:l<-2.7?c[1]:id>.82?mix(c[2],c[3],.4):id<.14?mix(c[2],c[1],.5):c[2]}
// dressed flags for the parts of town that people process down
function flags_(x,y,r){const c=calmR(r,'c'),row=fl(y/12),o=(row&1)*12,q=((x+o)%24+24)%24,v=y-row*12,id=hash2(fl((x+o)/24),row,41);if(v===11||q===23)return mix(c[2],c[0],.55);if(v===0||q===0)return mix(c[3],r[3],.7);return id>.7?r[3]:id<.25?mix(c[3],c[2],.4):mix(c[3],r[3],.4)}
function groundCol(t,x,y,P,m){switch(t){
 case TR.GRASS:return grassCol(x,y,P.g);
 case TR.PATH:{const q=calmR(P.p,'p'),n=vnoise(x/30,y/15,4)+vnoise(x/9,y/6,14)*.14,cx=fl(x/11),cy=fl(y/8),h=hash2(cx,cy,7);if(h>.8){const dx=x-cx*11-2-fl((h-.8)*30),dy=y-cy*8-3;if(dy===0&&dx>=0&&dx<3)return q[2];if(dy===-1&&dx>=0&&dx<2)return q[1]}return n>.72?q[1]:n<.24?q[0]:P.p[2]}
 case TR.SAND:{const h=hash2(x,y,8),w=Math.sin((x+vnoise(x/20,y/20)*20)/9+y/3.2);const q=calmR(SANDR,'p');return h>.994?SANDR[1]:w>.94?q[1]:w<-.94?q[0]:SANDR[2]}
 case TR.WATER:case TR.SHALLOW:{const w=m.swamp?WAT2:WAT,s=t===TR.SHALLOW?1:0,u=x+Math.sin(y/9)*5,v=y+Math.sin(x/13)*4,a=Math.sin(u/9.5)+Math.sin(v/6.2+u/31),b=Math.sin(u/7.3+v/12+2)+Math.sin(v/8.1-u/17);const hi=w._h||(w._h=[mix(w[1],w[2],.34),mix(w[2],w[3],.4)]),lo=w._l||(w._l=[mix(w[1],w[0],.15),mix(w[2],w[1],.16)]);return Math.abs(a)<.1&&b>-.4?hi[s]:b<-1.35?lo[s]:w[1+s]}
 case TR.SNOW:{const n=vnoise(x/18,y/14,6);const h=hash2(x,y,2);return h>.99?P0snow[3]:n>.7?P0snow[2]:n<.2?P0snow[1]:P0snow[2]}
 case TR.ICE:{const d=(x+y*1.4+vnoise(x/9,y/9)*12)%34;return d<2?ICER[3]:d<5?ICER[2]:hash2(x>>3,y>>3)>.93?ICER[0]:ICER[1]}
 case TR.MUD:{const n=vnoise(x/9,y/7,3);return n>.72?P.p[2]:n<.28?P.p[0]:P.p[1]}
 case TR.ASH:{const n=vnoise(x/15,y/11,6),h=hash2(x>>1,y>>1,3);return h>.97?P.g[3]:h<.02?LAVR[1]:n>.6?P.g[2]:n<.25?P.g[0]:P.g[1]}
 case TR.LAVA:{const n=vnoise(x/21,y/14,2)+vnoise(x/8,y/6,3)*.26,q=vnoise(x/30+9,y/20,6);return n<.3?LAVR[0]:n<.34?LAVR[3]:n<.4?LAVR[2]:q>.72&&n>.62?LAVR[2]:n>1.02?LAVR[3]:LAVR[1]}
 case TR.COBBLE:{const r=m.cob||COB,A=m.def&&m.def.ave;if(A)for(const[a,b,c,d]of A)if(x>=a&&x<c&&y>=b&&y<d)return x-a<2||c-x<=2||y-b<2||d-y<=2?((x-a<1||c-x<=1||y-b<1||d-y<=1)?calmR(r,'c')[0]:r[3]):flags_(x,y,r);return setts(x,y,r,4,11,8)}
 case TR.FARM:{const f=y%8;return f<2?P.p[0]:f<4?P.p[1]:hash2(x,y>>3,3)>.9?P.p[2]:P.p[1]}
 case TR.ROCK:return vnoise(x/14,y/10,8)>.62?P.r[2]:hash2(x>>1,y>>1,4)>.96?P.r[0]:P.r[1];
 }return 0xff000000}
const P0snow=R('8cacd0 bcd4ec e4f0fa ffffff'),COB=R('6c6478 9890a0 bcb4bc dcd4d0');
// ---------- dungeon styling ----------
const TH={
 root:{fl:R('4c3828 6c5038 8c6c48 a88858'),wa:R('2c2018 4c3424 74502f a07844'),top:R('1c1420 30222c 44303a'),st:'root',f:'dirt',dark:.32,acc:PAL.leaf},
 mine:{fl:R('44303c 644450 80585c a07870'),wa:R('2c1824 503040 784c54 a87464'),top:R('1c0e1c 301a2a 462838'),st:'cave',f:'slab',dark:.35,acc:PAL.fire},
 ice:{fl:R('4c74a8 7ca4cc a4c8e4 d0e8f8'),wa:R('2c4c84 4c7cb8 84b8e4 d8f4ff'),top:R('1c2c58 2c4478 405c98'),st:'ice',f:'slab',dark:.16,acc:PAL.ice},
 tide:{fl:R('2c5868 407c84 5c9c98 8cc4b4'),wa:R('1c3854 2c5c78 48889c 84c0c0'),top:R('10203c 1c3454 2c4c70'),st:'brick',f:'mosaic',dark:.28,acc:PAL.teal},
 castle:{fl:R('3c3854 5c5478 7c7498 a49cbc'),wa:R('28203c 443860 6c5c8c a090bc'),top:R('140e24 221a38 342a50'),st:'brick',f:'slab',dark:.34,acc:PAL.storm},
 loft:{fl:R('7c8cb4 a4b4d4 ccd8ec f0f4fc'),wa:R('5c4a6c 8c7498 c4a8b8 f0dcd4'),top:R('3c3458 504874 6c6490'),st:'brick',f:'slab',dark:.06,acc:PAL.brass},
 crypt:{fl:R('2c3448 404c60 5c6c7c 8498a0'),wa:R('1c2034 343c54 586480 8c9cb0'),top:R('10121e 1c2032 2a3048'),st:'brick',f:'slab',dark:.5,acc:PAL.ice},
 tomb:{fl:R('8c6034 b48448 d4a864 ecc88c'),wa:R('5c3424 8c5830 bc8444 e4b46c'),top:R('38201c 543024 704434'),st:'brick',f:'slab',dark:.3,acc:PAL.brass},
 cave:{fl:R('483c40 645458 807070 a09088'),wa:R('2c2430 4c4048 706064 988880'),top:R('18121e 281e2c 382c3c'),st:'cave',f:'dirt',dark:.4,acc:PAL.slate},
 house:{fl:R('7c4c28 a06c38 c08c4c dcac68'),wa:R('9c7c5c d0b488 ecd8ac fcf0d0'),top:R('2c1c24 44303a 5c4048'),st:'house',f:'wood',dark:0,acc:PAL.red},
 shop:{fl:R('644030 885c40 a87c54 c89c70'),wa:R('54747c 7ca0a0 a4c8bc d4ecd8'),top:R('1c1c2c 2c3040 404858'),st:'house',f:'wood',dark:0,acc:PAL.teal}
};
function floorCol(th,x,y,cx,cy){const r=th.fl,h=hash2(cx,cy,11),lx=x&15,ly=y&15;
 if(th.f==='wood'){const py=y%8,row=fl(y/8),jo=(x+row*23)%40;return py===7?r[0]:jo===0?r[0]:py===0?r[3]:hash2(x>>3,row,2)>.8?r[1]:r[2]}
 if(th.f==='dirt'){const n=vnoise(x/11,y/9,5),q=hash2(x>>1,y>>1,6);return q>.97?r[3]:q<.025?r[0]:n>.66?r[2]:n<.3?r[0+1]:mixc(r[1],r[2])}
 if(th.f==='mosaic'){const d=Math.abs(lx-7.5)+Math.abs(ly-7.5);if(lx===0||ly===0)return r[0];if(d<4)return h>.5?r[3]:r[2];return d<8?r[1]:mixc(r[1],r[2])}
 const big=hash2(cx>>1,cy>>1,14)<.38,m=big?31:15,ax=x&m,ay=y&m,g0=mixc(r[0],r[1]);if(ax===0||ay===0)return g0;if(ax===m||ay===m)return r[1];if(ax===1||ay===1)return mixc(r[2],r[3]);
 const q=hash2(big?cx>>1:cx,big?cy>>1:cy,17),c=(m+1)/2;
 if(q>.955){const k=ax-c+Math.sin(ay*.9)*1.3+(ay-c)*.35;if(Math.abs(k)<.8&&ay>3&&ay<m-2)return g0;if(Math.abs(k-1.4)<.6&&ay>3&&ay<m-2)return r[2]}
 else if(q<.05){const d=Math.abs(ax-c)+Math.abs(ay-c);if(d<=(big?9:5)&&d>(big?7:3))return r[2]}
 else if(q<.1&&(ax===4||ax===m-4)&&(ay===4||ay===m-4))return g0;
 return hash2(big?cx>>1:cx,big?cy>>1:cy,21)<.3?mixc(r[1],mixc(r[1],r[2])):hash2(x>>1,y>>1,9)>.965?r[1]:mixc(r[1],r[2])}
const _mx={};function mixc(a,b){const k=a+'_'+b;return _mx[k]||(_mx[k]=mix(a,b,.55))}
function wallCol(th,x,y,ly,H,cx,cy){const r=th.wa; // ly: 0 at top of the face
 if(ly<2)return ly?r[2]:r[3];if(ly>=H-2)return r[0];
 if(th.st==='house'){if(ly>H-6)return ly===H-6+1?PAL.brown[3]:PAL.brown[1];return (x%24)===0?r[1]:ly===3?r[1]:r[2]}
 if(th.st==='brick'){const row=fl((ly-2)/5),q=(ly-2)%5,bx=(x+(row&1)*6)%12;return q===4||bx===0?r[0]:q===0||bx===1?r[3]:hash2(fl((x+(row&1)*6)/12),row+cy*3,4)>.75?r[1]:r[2]}
 if(th.st==='root'){const w=Math.sin(x*.7+Math.sin(ly*.35+cx)*1.6)+Math.sin(x*.23+ly*.1);return w>1.1?r[3]:w>.1?r[2]:w>-1?r[1]:r[0]}
 if(th.st==='ice'){const d=(x*1.3+ly*2.1+hash2(cx,cy)*20)%19;return d<2?r[3]:d<8?r[2]:d<17?r[1]:r[0]}
 return boulder(x,ly+cy*16,r,3,10,7)}
// a chasm in open country: ragged lip, a rock wall falling away on the far side, haze at the bottom
function chasm(ter,x,y,cx,cy,P,m){const lx=x&15,ly=y&15,pit=(a,b)=>ter(a,b)===TR.PIT;const dep=a=>{let d=ly;for(let j=1;j<4&&pit(a,cy-j);j++)d+=16;return d>=48?99:d};let dU=dep(cx);if(pit(cx-1,cy))dU=Math.min(dU,dep(cx-1)+lx*2.4+2);if(pit(cx+1,cy))dU=Math.min(dU,dep(cx+1)+(15-lx)*2.4+2);let dL=lx,dR=15-lx;if(pit(cx-1,cy)){dL+=16;if(pit(cx-2,cy))dL=99}if(pit(cx+1,cy)){dR+=16;if(pit(cx+2,cy))dR=99}const dD=pit(cx,cy+1)?99:15-ly;
 const j1=vnoise(y/6,cx*3+1,31)*6,j2=vnoise(y/6,cx*3+7,32)*6,j3=vnoise(x/6,cy*3+3,33)*5,j4=vnoise(x/7,cy*3+9,34)*5;
 // round off the corners of the hole
 const near=(a,b)=>a<14&&b<14?Math.max(0,(14-a)*(14-b)/14-3):0,cr=Math.max(near(dL,dU),near(dR,dU),near(dL,dD),near(dR,dD));
 const e=Math.min(dL-j1,dR-j2,dU-j3,dD-j4)-cr*.7;const R=P.r;
 if(e<0){const g=dL-j1<0||cr&&dL<dR?ter(cx-1,cy):dR-j2<0?ter(cx+1,cy):dU-j3<0?ter(cx,cy-1):ter(cx,cy+1);const c=groundCol(g===TR.PIT||!SOFT.has(g)?TR.SAND:g,x,y,P,m);return e>-1.3?R[0]:e>-2.3?mix(c,R[1],.5):c}
 const f=dU-j3;if(f<31){const s=f+vnoise(x/9,y/9,35)*5,band=fl(s/5),q=hash2(fl((x+band*5)/9),band,36),c=f<1.5?R[3]:s%5<1?R[0]:q>.6?R[2]:R[1];return mix(c,0xff1a0c12,clamp(.08+Math.pow(f/29,1.15)+bay(x,y)*.16,0,1))}
 const side=Math.min(dL-j1,dR-j2);if(side<7)return mix(R[1],0xff1a0c12,Math.min(1,.45+side/12+bay(x,y)*.12));
 return vnoise(x/26,y/12,37)+bay(x,y)*.12>.78?0xff2c1a22:0xff1a0c12}
// ---------- paint a window of the ground (margins feed edges and cliffs) ----------
// the tops of the walls: every dungeon is cut out of something, and it shows
const lighter=(a,t)=>mix(a,'#ffffff',t),TOPS={
 root:(r,x,y)=>{const k=Math.sin((x+vnoise(x/19,y/23,4)*46)*.42+Math.sin(y*.05)*2);return k>.86?lighter(r[2],.1):k>.5?r[2]:k<-.8?r[0]:r[1]},
 mine:(r,x,y)=>{const a=vnoise(x/9,y/8,6),b=vnoise((x+3)/9,(y+3)/8,6);return hash2(x>>1,y>>1,9)>.992?C('#f0a040'):a-b>.09?lighter(r[2],.08):a-b<-.09?r[0]:a>.6?r[2]:r[1]},
 ice:(r,x,y)=>{const a=(x+y*2)%34,b=(x*2-y+4000)%46;return a<1||b<1?lighter(r[2],.22):a<3||b<3?r[2]:hash2(x>>2,y>>2,5)>.95?r[2]:r[1]},
 tide:(r,x,y)=>{const Y=fl(y/8),X=(x+(Y&1)*8)%16-8,d=X*X+((y%8)-1)**2*1.4;return d>46&&d<64?r[2]:d>=64?r[0]:r[1]},
 castle:(r,x,y)=>{const row=fl(y/12),q=(x+(row&1)*13)%26,v=y%12;return v===11||q===25?r[0]:v===0||q===0?lighter(r[2],.06):hash2(fl((x+(row&1)*13)/26),row,3)>.7?r[2]:r[1]},
 loft:(r,x,y)=>{const q=y%9,j=(x+fl(y/9)*31)%58;return q===8||j===0?r[0]:q===0?lighter(r[2],.06):r[1+(hash2(fl((x+fl(y/9)*31)/58),fl(y/9),2)>.6?1:0)]},
 crypt:(r,x,y)=>{const row=fl(y/10),q=(x+(row&1)*9)%18,v=y%10;return v===9||q===17?r[0]:hash2(fl((x+(row&1)*9)/18),row,5)>.8?r[2]:(v===0||q===0)?r[2]:r[1]},
 tomb:(r,x,y)=>{const row=fl(y/14),q=(x+(row&1)*16)%32,v=y%14;return v===13||q===31?r[0]:v===0||q===0?lighter(r[2],.08):hash2(x>>1,y>>1,6)>.96?r[2]:r[1]},
 cave:(r,x,y)=>{const a=vnoise(x/10,y/9,16),b=vnoise((x+3)/10,(y+3)/9,16);return a-b>.09?lighter(r[2],.06):a-b<-.09?r[0]:r[1]}};
// and a border let into the floor, a hand's breadth in from the walls
const BANDS={ice:['#6c9cd0','#e8fcff',12],tide:['#2c5868','#d8b858',10],castle:['#3c3454','#a87c2c',16],loft:['#94a8d0','#ffffff',14],crypt:['#2c3448','#8ca4b0',18],tomb:['#8c5830','#2c8084',12],mine:['#503040','#c06430',22]};
function buildGround(m,X0=0,Y0=0,W0=m.w*T,H0=m.h*T){
 const ML=6,MT=Math.min(74,Y0),MB=4,OX=X0-ML,OY=Y0-MT;const w=W0+ML*2,h=H0+MT+MB,PB=GP[m.pal||'meadow'],th=TH[m.theme],ty=new Uint8Array(w*h),hp=new Uint8Array(w*h),out=new Uint32Array(w*h);
 const ter=(x,y)=>m.ter[clamp(y,0,m.h-1)*m.w+clamp(x,0,m.w-1)],hg=(x,y)=>m.hgt[clamp(y,0,m.h-1)*m.w+clamp(x,0,m.w-1)];
 const soft=!th;
 const PA=m.palAt?(x,y)=>m.palAt(x,y):()=>PB;let P=PB;
 for(let y=0;y<h;y++){const Y=y+OY,fy=(Y-7.5)/16,iy=fl(fy),ry=fy-iy,cy=Y>>4;for(let x=0;x<w;x++){const X=x+OX,fx=(X-7.5)/16,ix=fl(fx),rx=fx-ix,cx=X>>4,i=y*w+x;
   const own=ter(cx,cy);
   if(!soft||!SOFT.has(own)){ty[i]=own;hp[i]=hg(cx,cy);continue}
   const a=ter(ix,iy),b=ter(ix+1,iy),c=ter(ix,iy+1),d=ter(ix+1,iy+1);let t=own;
   const ha=hg(ix,iy),hb=hg(ix+1,iy),hc=hg(ix,iy+1),hd=hg(ix+1,iy+1);
   const nz=a===TR.COBBLE||b===TR.COBBLE||c===TR.COBBLE||d===TR.COBBLE?0:((a!==b||a!==c||a!==d)||(ha!==hb||ha!==hc||ha!==hd))?(vnoise(X/5,Y/5,1)-.5)*.34:0;
   const wa=(1-rx)*(1-ry),wb=rx*(1-ry),wc=(1-rx)*ry,wd=rx*ry;
   if(a!==b||a!==c||a!==d){let best=-1;for(const q of[own,a,b,c,d]){if(!SOFT.has(q))continue;let s=(a===q?wa:0)+(b===q?wb:0)+(c===q?wc:0)+(d===q?wd:0);s+=q===TR.GRASS||q===TR.SNOW?nz:-nz*.4;if(s>best+1e-6){best=s;t=q}}}
   ty[i]=t;let H=0;if(ha||hb||hc||hd){for(let k=1;k<=4;k++){const s=(ha>=k?wa:0)+(hb>=k?wb:0)+(hc>=k?wc:0)+(hd>=k?wd:0);if(s+nz*.25>=.5)H=k}}hp[i]=H}}
 const isLow=t=>t===TR.PATH||t===TR.FARM||t===TR.MUD||t===TR.COBBLE,isW=t=>t===TR.WATER||t===TR.SHALLOW,isG=t=>t===TR.GRASS||t===TR.SNOW||t===TR.ASH||t===TR.ROCK||t===TR.SAND;
 // base colours
 for(let yy=0;yy<h;yy++)for(let xx=0;xx<w;xx++){const i=yy*w+xx,t=ty[i],x=xx+OX,y=yy+OY,cx=x>>4,cy=y>>4;P=PA(x,y);let c;
  if(t===TR.VOID)c=0xff000000|(th?th.top[0]&0xffffff:0);
  else if(t===TR.WALL){const face=cy+1<m.h&&![TR.WALL,TR.VOID].includes(ter(cx,cy+1));
   if(face)c=wallCol(th,x,y,y&15,16,cx,cy);
   else{c=th.top[1];const lx=x&15,ly=y&15;const L=ter(cx-1,cy),Rr=ter(cx+1,cy),U=ter(cx,cy-1),fL=L!==TR.WALL&&L!==0||(L===TR.WALL&&cy+1<m.h&&ter(cx-1,cy+1)!==TR.WALL&&ter(cx-1,cy+1)!==0),fR=Rr!==TR.WALL&&Rr!==0||(Rr===TR.WALL&&cy+1<m.h&&ter(cx+1,cy+1)!==TR.WALL&&ter(cx+1,cy+1)!==0);
    const D=cy+1<m.h&&ter(cx,cy+1)===TR.WALL&&cy+2<m.h&&![TR.WALL,TR.VOID].includes(ter(cx,cy+2));
    if((fL&&lx<3)||(fR&&lx>12)||(U!==TR.WALL&&U!==0&&ly<3)||(D&&ly>12))c=(lx===0&&fL)||(lx===15&&fR)||(ly===0&&U!==TR.WALL)?th.wa[3]:th.wa[1];else c=TOPS[m.theme]?TOPS[m.theme](th.top,x,y):hash2(x>>2,y>>2,8)>.9?th.top[2]:c}}
  else if(t===TR.FLOOR)c=th?floorCol(th,x,y,cx,cy):groundCol(TR.COBBLE,x,y,P,m);
  else if(t===TR.CARPET){const a=(th?th.acc:PAL.red),lx=x&15,ly=y&15;const e=(ter(cx-1,cy)!==t&&lx<2)||(ter(cx+1,cy)!==t&&lx>13)||(ter(cx,cy-1)!==t&&ly<2)||(ter(cx,cy+1)!==t&&ly>13);c=e?PAL.brass[2]:((x+y)%8<1||(x-y+800)%8<1)?a[0]:a[1]}
  else if(t===TR.WOOD){const py=y%8,row=fl(y/8);c=py===7?PAL.tan[0]:(x+row*19)%37===0?PAL.tan[0]:py===0?PAL.tan[3]:PAL.tan[2]}
  else if(t===TR.BRIDGE||t===TR.BRIDGEV){const v=t===TR.BRIDGEV,a=v?y:x,b=v?x&15:y&15,q=a%6;const eg=v?((ter(cx-1,cy)!==t&&b<2)||(ter(cx+1,cy)!==t&&b>13)):((ter(cx,cy-1)!==t&&b<2)||(ter(cx,cy+1)!==t&&b>13));c=eg?PAL.brown[b<2?2:0]:q===5?PAL.brown[0]:q===0?PAL.tan[3]:hash2(fl(a/6),cx+cy)>.6?PAL.tan[1]:PAL.tan[2]}
  else if(t===TR.STAIR){const q=y%6,lx=x&15,r=th?th.fl:P.r;const eg=(ter(cx-1,cy)!==t&&lx<2)||(ter(cx+1,cy)!==t&&lx>13);c=eg?r[0]:q<1?r[3]:q<4?r[2]:q<5?r[1]:r[0]}
  else if(t===TR.PIT){if(m.def&&m.def.sky){const n=vnoise(x/46,y/26,70)+vnoise(x/14,y/9,71)*.35,k=n+bay(x,y)*.1;c=C(k>1.02?'#d4e8fa':k>.86?'#a4ccf0':k>.7?'#84b4e8':'#6ca0dc')}else c=soft?chasm(ter,x,y,cx,cy,P,m):0xff1a0c12}
  else c=groundCol(t,x,y,P,m);
  out[i]=c>>>0}
 // edges, banks and shadows
 const up=(i,k,x,y)=>y-k>=0?ty[i-k*w]:ty[i];
 P=PA(X0+W0/2,Y0+H0/2);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,t=ty[i];
  if(t===TR.COBBLE){let k=9;for(let j=1;j<5&&k===9;j++)if(isG(up(i,j,x,y))||x>=j&&isG(ty[i-j])||x+j<w&&isG(ty[i+j])||y+j<h&&isG(ty[i+j*w]))k=j;if(k<9){const c=calmR(m.cob||COB,'c'),r=m.cob||COB,v=(x+OX+((y+OY)>>4)*5)%13===0&&k>1&&k<4;out[i]=k===1?mix(r[0],0xff301828,.25):k===4?c[0]:v?c[1]:k===2?r[3]:mix(r[3],r[2],.4)}}
  else if(isLow(t)){const r=P.p;if(isG(up(i,1,x,y)))out[i]=r[0];else if(isG(up(i,2,x,y)))out[i]=r[1];else if((x>0&&isG(ty[i-1]))||(x<w-1&&isG(ty[i+1])))out[i]=r[1];else if(y<h-1&&isG(ty[i+w]))out[i]=r[3]}
  else if(t===TR.GRASS){if(y<h-1&&(isLow(ty[i+w])||ty[i+w]===TR.SAND))out[i]=P.g[0];else if(y<h-2&&isLow(ty[i+2*w])&&((x+OX)&3)<2)out[i]=P.g[0]}
  else if(t===TR.SNOW){if(y<h-1&&ty[i+w]!==t&&ty[i+w]!==TR.WALL)out[i]=P0snow[0];else if(y>0&&ty[i-w]!==t)out[i]=P0snow[3]}
  else if(isW(t)||t===TR.LAVA||t===TR.PIT){let k=0;const same=q=>t===TR.PIT?q===TR.PIT:isW(t)?isW(q):q===t,br=q=>q===TR.BRIDGE||q===TR.BRIDGEV;for(let j=1;j<=8;j++){const q=up(i,j,x,y);if(!same(q)){if(!br(q))k=j;break}}
   const bank=th?th.wa:P.r,w4=t===TR.LAVA?LAVR:m.swamp?WAT2:WAT;
   if(t===TR.PIT){if(m.def&&m.def.sky){if(k&&k<8)out[i]=k<4?C('#b8d0f0'):k<6?C('#88a8d8'):C('#6c94cc')}else if(soft);else if(k&&k<8)out[i]=k<2?bank[2]:k<5?bank[1]:bank[0];else if(x>0&&!same(ty[i-1]))out[i]=bank[0]}
   else if(k){out[i]=k===1?bank[0]:k<5?(k===2?bank[2]:bank[1]):k===5?bank[0]:k===6?w4[4]:w4[3]}
   else{const L=x>0&&!same(ty[i-1])&&!br(ty[i-1]),R2=x<w-1&&!same(ty[i+1])&&!br(ty[i+1]),D=y<h-1&&!same(ty[i+w])&&!br(ty[i+w]);if(L||R2||D)out[i]=w4[4];else if((x>1&&!same(ty[i-2])&&!br(ty[i-2]))||(x<w-2&&!same(ty[i+2])&&!br(ty[i+2]))||(y<h-2&&!same(ty[i+2*w])&&!br(ty[i+2*w])))out[i]=w4[3];
    if(t===TR.WATER&&((x>3&&ty[i-3]===TR.SHALLOW)||(x<w-3&&ty[i+3]===TR.SHALLOW)||(y>2&&ty[i-2*w]===TR.SHALLOW)||(y<h-2&&ty[i+2*w]===TR.SHALLOW))&&(x+OX+y+OY)%2)out[i]=w4[2]}}
  if(th&&t===TR.FLOOR&&BANDS[m.theme]&&!m.def.home){const B=BANDS[m.theme];let d=99;for(let k=1;k<9&&d>8;k++)if(x>=k&&ty[i-k]===TR.WALL||x+k<w&&ty[i+k]===TR.WALL||y>=k&&ty[i-k*w]===TR.WALL||y+k<h&&ty[i+k*w]===TR.WALL)d=k;if(d===7)out[i]=C(((x+OX+y+OY)%B[2]+B[2])%B[2]<2?B[1]:B[0]);else if(d===6||d===8)out[i]=mix(out[i],C(B[0]),.4)}
  if(th&&t!==TR.WALL&&t!==TR.VOID){const q=up(i,1,x,y),q3=y>=4?ty[i-4*w]:t;if(q===TR.WALL)out[i]=mix(out[i],0xff000000,.45);else if(q3===TR.WALL)out[i]=mix(out[i],0xff000000,.22);else if(x>1&&ty[i-2]===TR.WALL)out[i]=mix(out[i],0xff000000,.22)}}
 // cliffs: extrude raised ground downwards
 if(soft){const r=P.r,d0=(x,y)=>{for(let k=1;k<=4;k++)if(x-k>=0&&hp[y*w+x-k]>0)return true;return false};for(let x=0;x<w;x++){let top=-1,hh=0;for(let y=0;y<h;y++){const i=y*w+x,H=hp[i],st=ty[i]===TR.STAIR;
   if(H>=hh||H>0&&y-top>hh*16){if(H>0){hh=H;top=y}else if(H===0&&hh===0)continue}
   if(H<hh){const d=y-top,F=(hh-H)*16;if(d<=F){if(st)continue;const low=hh-H===1&&hh<2,drip=3+(((x+OX)*7)%5>2?2:0)+((x+OX)%3===0?1:0),tf=m.def&&m.def.base===3?SANDR:m.def&&m.def.base===6?P0snow:P.g;out[i]=low?(d<=drip?(d===drip?tf[0]:d<=1?tf[3]:tf[2]):d>=F-1?r[0]:mix(boulder(x+OX,y+OY,r,m.seed||2),0xffffffff,.16)):d<=1?r[2]:d>=F-1?r[0]:mix(boulder(x+OX,y+OY,r,m.seed||2),r[0],.22)}
     else{if(d<=F+4&&!st)out[i]=mix(out[i],0xff201030,d<=F+2?.45:.25);if(d>F+5){hh=H;top=y}}}
   if(H>=2)out[i]=mix(out[i],r[0],H>=3?.62:.4);
   else if(H===0&&!st&&d0(x,y)){out[i]=mix(out[i],0xff201030,.28)}
   if(H>0){const L=x>0?hp[i-1]:H,Rr=x<w-1?hp[i+1]:H,U=y>0?hp[i-w]:H,U2=y>1?hp[i-2*w]:H,L2=x>1?hp[i-2]:H,R3=x<w-2?hp[i+2]:H;if(!st){if(L<H||Rr<H||U<H)out[i]=r[0];else if(L2<H||R3<H||U2<H)out[i]=r[3];else{const L4=x>3?hp[i-4]:H,R4=x<w-4?hp[i+4]:H,U4=y>3?hp[i-3*w]:H;if(L4<H||R4<H||U4<H)out[i]=r[2]}}}}}}
 const c=mkCanvas(W0,H0),im=c.g.createImageData(W0,H0),D=new Uint32Array(im.data.buffer);for(let y=0;y<H0;y++)D.set(out.subarray((y+MT)*w+ML,(y+MT)*w+ML+W0),y*W0);c.g.putImageData(im,0,0);
 // flowers
 if(m.flowers)for(const[fx,fy]of m.flowers){if(fx*16+16<X0||fx*16>X0+W0||fy*16+16<Y0||fy*16>Y0+H0)continue;for(let k=0;k<5;k++){const X=-X0+fx*16+2+fl(hash2(fx,fy,k)*12),Y=-Y0+fy*16+3+fl(hash2(fx,fy,k+9)*11),cl=[['#fff','#fce060'],['#f47a9a','#fce060'],['#8ab4ff','#fff'],['#fcd040','#e08020']][fl(hash2(fx,fy,3)*4)];const g=c.g;g.fillStyle='#2a6a34';g.fillRect(X,Y+1,1,3);g.fillStyle=cl[0];g.fillRect(X-1,Y,3,1);g.fillRect(X,Y-1,1,3);g.fillStyle=cl[1];g.fillRect(X,Y,1,1)}}
 return c}
// ---------- props ----------
function leafBall(p,cx,cy,rx,ry,r){for(let y=fl(cy-ry);y<=cy+ry;y++)for(let x=fl(cx-rx);x<=cx+rx;x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry,q=dx*dx+dy*dy;if(q>1)continue;const l=-dx*.45-dy*.7+.42+(hash2(x>>1,y>>1,fl(cx))-.5)*.34;p.set(x,y,r[l>.92?3:l>.38?2:l>-.12?1:0])}}
const TREEC={oak:R('1c5434 2c7c3c 4ca848 90d45c'),forest:R('143c38 1e5c40 34804a 64ac58'),autumn:R('8c2c1c c4501c ec8c2c fccc58'),willow:R('2c4438 446448 648854 98b468'),blossom:R('a43c6c d8648c f49cb4 fcd4dc'),ashen:R('342430 4c343c 68484c 8c6864')};
const PROP={
 tree(k,s){return pix(48,56,p=>{const c=TREEC[k]||TREEC.oak,b=PAL.brown;p.limb(24,54,24,38,4.5,4,b);p.limb(20,54,17,55,2,1.6,b);p.limb(28,54,31,55,2,1.6,b);const rr=RNG(s+7);
  for(const[x,y,q]of[[24,13,11],[13,18,9.5],[35,18,9.5],[24,21,12],[9,27,8.5],[39,27,8.5],[17,30,10],[31,30,10],[24,33,10]])leafBall(p,x+rr()*2-1,y+rr()*2-1,q,q*.9,c);p.outline(k==='forest'?C('#0e2430'):INK)})},
 pine(k,s){return pix(40,60,p=>{const c=k==='snow'?R('1c4454 2c6468 4c8c80 84b8a0'):R('143c38 1e5c40 34804a 64ac58'),sn=PAL.white;p.limb(20,58,20,46,3.4,3,PAL.brown);
  for(let i=4;i>=0;i--){const y=8+i*10,wd=7+i*2.9;p.poly([[20,y-8],[20+wd,y+8],[20+wd*.4,y+6],[20,y+10],[20-wd*.4,y+6],[20-wd,y+8]],(x,yy)=>{const l=(20-x)/wd+(y-yy)*.03+hash2(x>>1,yy>>1,s)*.3;return c[l>.45?3:l>.1?2:l>-.4?1:0]});if(k==='snow')p.poly([[20,y-8],[20+wd*.6,y+3],[20+wd*.2,y],[20,y+3],[20-wd*.3,y],[20-wd*.7,y+4]],(x,yy)=>x<19?sn[3]:sn[2])}p.outline(INK)})},
 dead(k,s){return pix(44,52,p=>{const b=k==='ash'?R('1c1420 34242c 503840 705458'):PAL.brown;p.limb(22,51,22,28,4,3,b);p.limb(22,32,12,16,2.6,1.2,b);p.limb(22,30,32,14,2.6,1,b);p.limb(22,28,21,8,2.4,1,b);p.limb(14,20,6,17,1.4,.8,b);p.limb(29,20,37,20,1.4,.8,b);p.limb(18,51,14,51,2,1.4,b);p.limb(26,51,31,51,2,1.4,b);p.outline(INK)})},
 palm(){return pix(48,56,p=>{const c=TREEC.oak;for(let i=0;i<=20;i++){const t=i/20;p.ell(22+Math.sin(t*1.6)*5,54-t*32,2.6-t*.6,2,i%3?PAL.tan:[PAL.tan[0]])}for(const[a,l]of[[-2.9,20],[-2.3,17],[-.8,17],[-.2,20],[2.7,16],[.5,16],[-1.5,13]])for(let i=0;i<l;i++){const t=i/l,x=27+Math.cos(a)*i,y=21+Math.sin(a)*i+t*t*11,q=3.4*(1-t*.8);p.ell(x,y,q*.8,q,[c[0],c[1],c[2],c[3]])}p.ell(25,23,2.4,2.4,PAL.brown);p.ell(30,24,2.4,2.4,PAL.brown);p.outline(INK)})},
 cactus(){return pix(24,32,p=>{const c=PAL.green;p.limb(12,30,12,8,4,3.8,c);p.limb(5,20,5,14,2.2,2,c);p.limb(5,20,11,21,2,2,c);p.limb(19,17,19,10,2.2,2,c);p.limb(19,17,13,18,2,2,c);for(let i=0;i<9;i++)p.set(9+hash2(i,1)*7,7+i*2.6,PAL.cream[3]);p.ell(12,5,2.4,1.8,PAL.pink);p.outline(INK)})},
 house(o){const w=(o.w||5)*16,h=(o.w||5)>5?92:80;return pix(w+12,h+8,p=>{const r=PAL[o.roof||'red'],wa=o.wall?PAL[o.wall]:PAL.cream,x0=6,W0=w,by=h+6,wt=by-32,rt=8,b=PAL.brown;
  p.rect(x0+2,wt-4,W0-4,by-wt+3,wa[2]);for(let y=wt-4;y<by-1;y++){p.set(x0+2,y,wa[3]);p.rect(x0+W0-8,y,6,1,wa[1])}
  for(let y=by-6;y<by-1;y++)for(let x=x0+2;x<x0+W0-2;x++)p.set(x,y,boulder(x,y,PAL.slate,2,8,6));
  if(!o.plain){for(const x of[x0+2,x0+W0-5,x0+(W0>>1)-15,x0+(W0>>1)+12])p.rect(x,wt-4,3,by-wt-3,b[1]);p.rect(x0+2,wt+2,W0-4,2,b[1])}
  const dx=x0+(W0>>1)-8;p.rect(dx-1,by-23,18,22,b[0]);p.rect(dx+1,by-21,14,20,b[2]);for(let x=dx+4;x<dx+15;x+=4)p.rect(x,by-21,1,20,b[1]);p.set(dx+12,by-11,PAL.brass[3]);p.set(dx+12,by-10,PAL.brass[2]);
  for(const x of(W0>90?[x0+10,x0+W0-24,...(W0>120?[x0+30,x0+W0-44]:[])]:[x0+9,x0+W0-22])){p.rect(x-1,by-24,15,13,b[0]);p.rect(x,by-23,13,11,PAL.mustard[2]);p.rect(x,by-23,13,4,PAL.mustard[3]);p.rect(x+6,by-23,1,11,b[1]);p.rect(x,by-18,13,1,b[1]);if(o.box!==0){p.rect(x-1,by-11,15,3,b[1]);for(let k=0;k<5;k++)p.rect(x+k*3,by-13+(k&1),2,2,k&1?PAL.pink[2]:PAL.leaf[2])}}
  p.poly([[x0-5,wt+2],[x0+W0+5,wt+2],[x0+W0-7,rt],[x0+7,rt]],(x,y)=>{const row=fl((y-rt)/5),q=(y-rt)%5,sx=(x+(row&1)*4)%8,e=q===4||(q===3&&(sx===0||sx===7));const l=(x-x0)/W0;return e?r[0]:q===0?r[3]:l>.82?r[1]:hash2(fl((x+(row&1)*4)/8),row,o.w)>.8?r[1]:r[2]});
  p.rect(x0+6,rt-2,W0-12,4,r[1]);p.rect(x0+6,rt-2,W0-12,1,r[3]);p.rect(x0-5,wt+2,W0+10,2,r[0]);
  if(o.chim!==0){const cx=x0+W0-24;p.rect(cx,1,9,14,PAL.slate[2]);p.rect(cx+6,1,3,14,PAL.slate[1]);p.rect(cx-1,0,11,3,PAL.slate[3])}
  if(o.sign){const s=x0+(W0>>1);p.rect(s-9,wt-7,18,12,b[0]);p.rect(s-8,wt-6,16,10,PAL.cream[2]);SIGN[o.sign](p,s-5,wt-6)}
  p.outline(INK)})},
 tent(c){return pix(56,48,p=>{const r=PAL[c||'red'];p.poly([[28,4],[2,46],[54,46]],(x,y)=>(fl((x-28)/(3+(y-4)*.16))&1)?PAL.cream[x>34?1:2]:r[x>34?1:2]);p.poly([[28,18],[20,46],[36,46]],INK);p.line(28,1,28,6,PAL.brown[1],2);p.poly([[29,1],[37,3],[29,6]],r[3]);p.outline(INK)})},
 well(){return pix(34,40,p=>{p.ell(17,30,14,8,PAL.slate);p.ell(17,27,14,7,PAL.slate[3]);p.ell(17,27,10.5,4.6,WAT[1]);p.rect(5,10,3,19,PAL.brown[1]);p.rect(26,10,3,19,PAL.brown[1]);p.poly([[1,12],[33,12],[26,2],[8,2]],(x,y)=>(y%4)?PAL.red[2]:PAL.red[0]);p.rect(16,12,1,10,PAL.tan[1]);p.rect(14,21,6,4,PAL.brown[2]);p.outline(INK)})},
 postbox(){return pix(20,30,p=>{const r=PAL.red;p.rect(6,22,8,6,r[1]);p.rect(3,8,14,17,r[2]);p.rect(13,8,4,17,r[1]);p.rect(4,8,2,17,r[3]);p.ell(10,8,7,4.5,r);p.rect(2,9,16,2,r[0]);p.rect(5,13,9,2,INK);p.rect(6,17,7,5,PAL.cream[2]);p.line(6,17,9,20,PAL.cream[0]);p.line(12,17,9,20,PAL.cream[0]);p.rect(3,27,14,2,r[0]);p.outline(INK)})},
 sign(){return pix(20,20,p=>{p.rect(9,10,3,9,PAL.brown[1]);p.rect(2,2,16,10,PAL.tan[2]);p.rect(2,2,16,1,PAL.tan[3]);p.rect(2,11,16,1,PAL.tan[0]);p.rect(4,5,11,1,PAL.brown[0]);p.rect(4,8,8,1,PAL.brown[0]);p.outline(INK)})},
 fence(){return pix(16,18,p=>{p.rect(0,7,16,2,PAL.tan[2]);p.rect(0,9,16,1,PAL.tan[0]);p.rect(0,12,16,2,PAL.tan[1]);for(const x of[2,11]){p.rect(x,3,3,14,PAL.tan[2]);p.rect(x+2,3,1,14,PAL.tan[0]);p.rect(x,2,3,1,PAL.tan[3])}for(let x=0;x<16;x++){if(!p.get(x,6))p.set(x,6,INK);if(!p.get(x,14))p.set(x,14,INK)}})},
 lamp(){return pix(14,38,p=>{p.rect(6,14,2,22,PAL.slate[1]);p.rect(4,35,6,2,PAL.slate[0]);p.rect(3,4,8,10,PAL.mustard[3]);p.rect(3,4,1,10,PAL.slate[0]);p.rect(10,4,1,10,PAL.slate[0]);p.rect(6,6,2,6,PAL.white[3]);p.poly([[2,4],[12,4],[7,0]],PAL.slate[1]);p.rect(2,13,10,2,PAL.slate[0]);p.outline(INK)})},
 barrel(){return pix(18,22,p=>{const b=PAL.tan;p.ell(9,12,7.5,9,b);p.rect(2,8,14,2,PAL.slate[2]);p.rect(2,15,14,2,PAL.slate[1]);p.ell(9,4.5,6,2.6,b[0]);p.ell(9,4,5,1.8,b[2]);p.outline(INK)})},
 crate(){return pix(18,20,p=>{const b=PAL.tan;p.rect(1,3,16,16,b[1]);p.rect(1,3,16,4,b[3]);p.rect(2,8,14,10,b[2]);p.line(3,9,14,17,b[0],2);p.line(14,9,3,17,b[0],2);p.outline(INK)})},
 grave(k){return pix(18,22,p=>{const r=PAL.slate;p.ell(9,8,6.5,7,r);p.rect(3,8,13,12,r[2]);p.rect(13,8,3,12,r[1]);p.rect(3,8,1,12,r[3]);p.rect(6,8,6,1,r[0]);p.rect(6,11,5,1,r[0]);if(k)p.line(11,2,8,7,r[0]);p.outline(INK)})},
 statue(){return pix(26,44,p=>{const r=PAL.slate;p.rect(3,34,20,8,r[1]);p.rect(3,34,20,2,r[3]);const q=human({skin:0,hair:'slate',style:'long',coat:'slate',dress:1,tall:2,hat:'crown',hatc:'slate'},'down');q.map(c=>{const l=((c&255)*.3+((c>>8)&255)*.59+((c>>16)&255)*.11)/255;return c===INK?INK:r[clamp(fl(l*4.5),0,3)]});p.blit(q,13-(q.w>>1),0);p.rect(3,34,20,2,r[3]);p.rect(1,40,24,3,r[2]);p.rect(1,40,24,1,r[3]);p.outline(INK)})},
 stall(c){return pix(56,46,p=>{const r=PAL[c||'red'],b=PAL.brown;p.rect(4,14,3,30,b[1]);p.rect(49,14,3,30,b[1]);p.rect(3,28,50,16,b[2]);p.rect(3,28,50,3,b[3]);for(let i=0;i<9;i++)p.ell(8+i*5,26,2.6,2.6,[PAL.red,PAL.orange,PAL.leaf][i%3]);for(let x=1;x<55;x++)for(let y=2;y<16;y++){const s=fl(x/6)&1;if(y>13&&((x%6)<1||(x%6)>4))continue;p.set(x,y,s?PAL.cream[y<5?3:2]:r[y<5?3:2])}p.outline(INK)})},
 stump(){return pix(24,20,p=>{const b=PAL.brown;p.ell(12,14,9,5,b);p.rect(3,8,18,6,b[1]);p.ell(12,8,9,4.6,PAL.tan[2]);p.ell(12,8,5.5,2.8,PAL.tan[1]);p.ell(12,8,2.4,1.2,PAL.tan[2]);p.outline(INK)})},
 boat(){return pix(60,34,p=>{const b=PAL.brown;p.poly([[2,12],[58,12],[48,30],[12,30]],(x,y)=>y<16?b[3]:y%5?b[2]:b[0]);p.poly([[9,14],[51,14],[46,20],[14,20]],b[0]);p.rect(28,12,8,8,b[2]);p.outline(INK)})},
 pillar(k){return pix(20,40,p=>{const r=k==='sand'?PAL.tan:k==='ice'?PAL.ice:PAL.slate;p.rect(4,6,12,30,r[2]);p.rect(4,6,3,30,r[3]);p.rect(12,6,4,30,r[1]);p.rect(8,6,1,30,r[1]);p.rect(2,33,16,5,r[1]);p.rect(2,33,16,1,r[3]);p.rect(2,2,16,5,r[2]);p.rect(2,2,16,1,r[3]);p.outline(INK)})},
 mill(){return pix(76,100,p=>{const s=PAL.cream,r=PAL.red;p.poly([[18,98],[58,98],[52,34],[24,34]],(x,y)=>{const l=(x-18)/40;return y%9===0&&(x+y)%5?s[1]:l<.3?s[3]:l>.72?s[1]:s[2]});p.poly([[20,36],[56,36],[38,12]],(x,y)=>(y%5)?r[x<36?2:1]:r[0]);p.rect(31,78,14,20,PAL.brown[1]);p.rect(33,80,10,18,PAL.brown[2]);p.rect(33,54,10,9,PAL.mustard[2]);p.outline(INK)})},
 sails(f){return pix(76,76,p=>{for(let i=0;i<4;i++){const a=i*PI/2+f*PI/16,c=Math.cos(a),s=Math.sin(a);p.line(38,38,38+c*34,38+s*34,PAL.brown[1],2);p.poly([[38+c*10-s*1,38+s*10+c*1],[38+c*34-s*1,38+s*34+c*1],[38+c*34-s*11,38+s*34+c*11],[38+c*10-s*9,38+s*10+c*9]],(x,y)=>((x+y)%6)?PAL.cream[2]:PAL.cream[0])}p.ell(38,38,3.4,3.4,PAL.brass);p.outline(INK)})},
 hedge(){return pix(16,22,p=>{const c=TREEC.oak;for(let y=5;y<22;y++)for(let x=0;x<16;x++){const l=(y<9?.8:y<16?.45:.1)+(hash2(x>>1,y>>1,4)-.5)*.5;p.set(x,y,c[l>.85?3:l>.4?2:l>.05?1:0])}for(let x=0;x<16;x++){const t0=4+fl(hash2(x>>1,3)*2);for(let y=t0;y<5;y++)p.set(x,y,c[3]);p.set(x,t0-1,C('#123024'));p.set(x,21,C('#123024'))}})},
 scope(){return pix(28,34,p=>{const b=PAL.brass,w=PAL.brown;p.line(14,18,6,32,w[1],2);p.line(14,18,22,32,w[1],2);p.line(14,18,14,33,w[2],2);p.limb(6,18,20,10,2.6,3.4,b);p.ell(22,9,3.8,3.8,b);p.ell(22.5,8.5,2.2,2.2,PAL.ice);p.ell(5,18.5,2,2,PAL.slate);p.outline(INK)})},
 spring(f){return pix(44,34,p=>{p.ell(22,20,20,12,PAL.slate);p.ell(22,19,16,9,R('2a8c94 4cc4bc 9cecd4 e8fff4'));for(let i=0;i<5;i++){const a=i*1.3+f*.5;p.set(22+Math.cos(a)*10,19+Math.sin(a)*5,PAL.white[3])}for(const[x,y]of[[4,16],[38,14],[10,28],[34,28]])p.ell(x,y,3,2.4,PAL.slate);p.outline(INK)})},
 fire(f){return pix(24,24,p=>{for(const[x,y]of[[4,20],[9,22],[15,22],[20,20]])p.ell(x,y,2.6,2,PAL.slate);p.line(6,20,18,16,PAL.brown[1],2);p.line(18,20,6,16,PAL.brown[2],2);const r=PAL.fire,q=[0,1,-1,0][f];p.poly([[6,18],[5+q,11],[9,13],[12+q,3],[15,11],[19+q,9],[18,18]],r[1]);p.poly([[8,18],[10+q,10],[13,13],[16,17]],r[2]);p.ell(12,17,3,2.4,r[3])})},
 ribs(){return pix(120,66,p=>{const b=R('6a6070 a89c94 dcd4c0 fffaec');for(let i=0;i<6;i++){const x=22+i*15,hh=44-Math.abs(i-2)*5;for(let k=0;k<=26;k++){const a=k/26;const X=x+Math.sin(a*PI)*-7,Y=64-a*hh;p.ell(X,Y,2.9-a*1.3,2.9-a*1.3,b)}}p.limb(8,58,104,60,2.4,2.4,b);p.ell(108,50,11,9,b);p.poly([[112,54],[119,60],[106,60]],b[1]);p.ell(110,48,2.6,3,INK);p.outline(INK)})},
 arch(k){return pix(96,86,p=>{const r=k==='sand'?PAL.tan:PAL.slate;for(let y=4;y<86;y++)for(let x=2;x<94;x++){const dx=(x-48)/30,dy=(y-50)/34;const hole=(dx*dx+dy*dy<1&&y<=50)||(Math.abs(x-48)<30&&y>50);if(hole||y<12&&(x<8||x>86))continue;p.set(x,y,boulder(x,y,r,6,14,10))}for(let x=6;x<90;x+=7)if(hash2(x,1)>.4)leafBall(p,x,8+hash2(x,2)*4,4,3.4,TREEC.oak);p.outline(INK)})},
 obelisk(){return pix(34,74,p=>{const r=PAL.slate;p.rect(3,62,28,11,r[1]);p.rect(3,62,28,2,r[3]);p.poly([[9,62],[25,62],[22,10],[17,2],[12,10]],(x,y)=>x<15?r[3]:x>20?r[1]:r[2]);for(let i=0;i<4;i++){p.rect(14,20+i*10,6,1,r[0]);p.rect(16,17+i*10,2,6,PAL.wind[i%2?3:2])}p.outline(INK)})},
 tower(){return pix(76,104,p=>{const r=PAL.slate;for(let y=16;y<102;y++)for(let x=10;x<66;x++){const t0=16+Math.abs(Math.sin(x*.5))*9+(x>46?(x-46)*1.3:0);if(y<t0)continue;const br=(y%9===0)||((x+(fl(y/9)&1)*8)%16===0);p.set(x,y,br?r[0]:y%9===1?r[3]:r[x>52?1:x<20?3:2])}p.ell(38,84,9,12,INK);p.rect(29,84,19,18,INK);for(const[x,y]of[[24,40],[48,52]]){p.rect(x,y,5,10,INK)}for(let i=0;i<12;i++)leafBall(p,10+hash2(i,1)*20,30+i*6,4,3.6,TREEC.oak);p.outline(INK)})},
 balloon(){return pix(96,110,p=>{const s=[PAL.red,PAL.cream,PAL.red,PAL.cream,PAL.red];for(let y=2;y<70;y++)for(let x=2;x<94;x++){const dx=(x-50)/42,dy=(y-36)/33;if(dx*dx+dy*dy>1)continue;const k=clamp(fl((dx/Math.sqrt(1-Math.min(.96,dy*dy))+1)*2.5),0,4),l=-dx*.4-dy*.6+.5;p.set(x,y,s[k][l>.8?3:l>.3?2:l>-.1?1:0])}p.line(20,58,36,88,PAL.tan[1]);p.line(76,60,58,88,PAL.tan[1]);p.poly([[32,86],[62,90],[58,108],[34,106]],(x,y)=>((x+y)%5<2)?PAL.tan[1]:PAL.tan[2]);p.rect(31,85,33,3,PAL.brown[2]);p.outline(INK)})},
 bigoak(){return pix(120,124,p=>{const b=PAL.brown;p.limb(60,120,60,78,12,9,b);p.limb(50,120,34,123,5,2.4,b);p.limb(70,120,88,123,5,2.4,b);p.limb(56,92,36,72,5,3,b);p.limb(64,92,86,70,5,3,b);const rr=RNG(11);for(let j=0;j<5;j++)for(let i=0;i<7;i++){const x=14+i*15.4+rr()*6-3,y=18+j*13+rr()*5+Math.abs(i-3)*3.4-(j===4?4:0);if(j===4&&(i===0||i===6))continue;leafBall(p,x,y,13+rr()*3,11+rr()*2,TREEC.oak)}for(let i=0;i<14;i++)p.ell(18+hash2(i,4)*84,26+hash2(i,5)*50,1.8,1.8,PAL.red);p.outline(INK)})},
 cart(){return pix(48,36,p=>{const b=PAL.brown;p.poly([[4,14],[42,8],[44,24],[8,28]],(x,y)=>y%5?b[2]:b[0]);p.ell(14,28,7,7,b[0]);p.ell(14,28,5,5,PAL.tan);p.ell(14,28,1.6,1.6,INK);p.line(9,28,19,28,b[0]);p.line(14,23,14,33,b[0]);p.ell(38,30,6,3,b[1]);p.ell(20,12,5,4,PAL.cream);p.ell(30,10,5,4,PAL.tan);p.outline(INK)})},
 crypt(){return pix(84,80,p=>{const r=PAL.slate;p.poly([[42,2],[2,26],[82,26]],(x,y)=>y%7===0?r[0]:r[x>54?1:2]);p.rect(4,26,76,5,r[3]);for(let y=31;y<78;y++)for(let x=8;x<76;x++)p.set(x,y,y%8===0||(x+(fl(y/8)&1)*6)%12===0?r[0]:r[x>56?1:2]);for(const x of[10,66]){p.rect(x,31,7,46,r[3]);p.rect(x+5,31,2,46,r[1])}p.ell(42,58,11,14,INK);p.rect(31,58,23,20,INK);p.ell(42,16,5,5,r[0]);p.ell(42,16,3,3,PAL.wind);p.outline(INK)})},
 light(){return pix(64,140,p=>{const w=PAL.white,r=PAL.red;p.poly([[14,138],[50,138],[43,36],[21,36]],(x,y)=>{const k=fl((y-36)/20)%2,l=(x-14)/36;return(k?w:r)[l<.35?3:l>.72?1:2]});p.rect(17,30,30,6,PAL.slate[1]);p.rect(22,14,20,16,PAL.mustard[3]);p.rect(22,14,2,16,PAL.slate[0]);p.rect(40,14,2,16,PAL.slate[0]);p.rect(31,14,2,16,PAL.slate[0]);p.poly([[18,14],[46,14],[32,2]],r[1]);p.rect(26,118,12,20,PAL.brown[1]);for(const y of[60,86])p.rect(29,y,6,8,INK);p.outline(INK)})},
 gate(k){return pix(112,96,p=>{const r=k==='tomb'?PAL.tan:k==='mine'?R('2c1c2c 4c303c 704850 987068'):k==='ice'?PAL.ice:k==='tide'?PAL.teal:PAL.slate;for(let y=8;y<94;y++)for(let x=2;x<110;x++){const ed=14+Math.max(0,28-y)*.9;if(x<ed-12||x>111-ed+12)continue;p.set(x,y,k==='mine'?boulder(x,y,r,5,13,11):((y%10===0)||((x+(fl(y/10)&1)*9)%18===0))?r[0]:y%10===1?r[3]:r[x>80?1:2])}
  p.ell(56,66,22,24,r[0]);p.rect(34,66,45,28,r[0]);p.ell(56,67,18,20,INK);p.rect(38,67,37,27,INK);p.rect(10,4,92,6,r[3]);p.rect(10,9,92,2,r[0]);const e=k==='ice'?PAL.ice[3]:k==='mine'?PAL.fire[2]:k==='tide'?PAL.wind[3]:PAL.brass[3];p.ell(56,28,8,8,r[0]);p.ell(56,28,6,6,e);p.ell(56,28,3,3,INK);p.outline(INK)})},
 bigtree(){return pix(176,170,p=>{const b=PAL.brown,c=TREEC.forest;p.poly([[44,168],[132,168],[116,100],[118,60],[60,60],[62,100]],(x,y)=>{const w=Math.sin(x*.42+Math.sin(y*.07)*2)+Math.sin(x*.13+y*.03);return w>1.1?b[3]:w>.1?b[2]:w>-1?b[1]:b[0]});for(const[x,y]of[[36,164],[140,164],[60,168],[116,168]])p.limb(x<88?62:114,130,x,y,8,4,b);p.ell(88,140,17,24,INK);p.rect(71,140,35,28,INK);p.ell(74,104,5,7,INK);p.ell(102,104,5,7,INK);p.ell(75,104,2,3,PAL.mustard[3]);p.ell(101,104,2,3,PAL.mustard[3]);const rr=RNG(3);for(let j=0;j<4;j++)for(let i=0;i<9;i++)leafBall(p,16+i*18+rr()*8-4,22+j*17+rr()*6-Math.abs(i-4)*-2,15+rr()*4,13+rr()*3,c);p.outline(C('#0e2430'))})},
 castle(){return pix(240,150,p=>{const r=R('443e60 6c6690 9890b4 c8c4dc');const br=(x,y)=>((y%8)===0||((x+(fl(y/8)&1)*7)%14===0))?r[1]:(y%8)===1?r[3]:r[2];const tw=(x,w,t)=>{for(let y=t;y<148;y++)for(let i=0;i<w;i++){const c=br(x+i,y);p.set(x+i,y,i>w*.75?(c===r[2]?r[1]:r[0]):c)}for(let i=0;i<w+4;i+=6)p.rect(x-2+i,t-6,4,7,r[2]);p.rect(x-2,t,w+4,3,r[1]);p.poly([[x-1,t-6],[x+w+1,t-6],[x+w/2,t-34]],(a,b)=>b%6?PAL.blue[a<x+w*.4?2:1]:PAL.blue[0]);p.rect(x+w/2-2,t+14,5,10,PAL.mustard[3]);p.rect(x+w/2-3,t+13,1,12,r[0])};
  for(let y=66;y<148;y++)for(let x=20;x<220;x++)p.set(x,y,br(x,y));for(let x=20;x<220;x+=10)p.rect(x,60,6,7,r[2]);tw(64,30,46);tw(146,30,46);tw(4,34,62);tw(202,34,62);p.ell(120,112,20,22,r[0]);p.rect(100,112,41,36,r[0]);p.ell(120,113,16,18,PAL.brown[1]);p.rect(104,113,33,35,PAL.brown[1]);for(let x=108;x<136;x+=6)p.rect(x,96,1,52,PAL.brown[0]);p.rect(104,120,33,2,PAL.slate[2]);p.rect(104,136,33,2,PAL.slate[2]);p.rect(114,70,13,18,PAL.red[2]);p.poly([[114,88],[127,88],[120,95]],PAL.red[2]);p.ell(120.5,78,4,4,PAL.brass);p.outline(INK)})}
};
const SIGN={post(p,x,y){p.rect(x,y+2,10,6,PAL.white[3]);p.line(x,y+2,x+5,y+5,PAL.red[1]);p.line(x+9,y+2,x+5,y+5,PAL.red[1])},shop(p,x,y){p.ell(x+5,y+5,4,4,PAL.brass)},bomb(p,x,y){p.ell(x+5,y+6,3.6,3.6,PAL.black);p.line(x+7,y+3,x+9,y+1,PAL.orange[2])},sword(p,x,y){p.line(x+1,y+8,x+8,y+1,PAL.steel[2],2);p.line(x+1,y+5,x+4,y+8,PAL.brown[1])},boot(p,x,y){p.rect(x+2,y+1,4,7,PAL.brown[2]);p.rect(x+2,y+6,7,3,PAL.brown[1])},inn(p,x,y){p.rect(x,y+5,10,3,PAL.blue[2]);p.rect(x,y+3,3,2,PAL.white[3])},horse(p,x,y){p.ell(x+5,y+5,4,4,PAL.steel[1]);p.ell(x+5,y+6,2,3.4,PAL.cream[2])},star(p,x,y){p.ell(x+5,y+5,3,3,PAL.mustard)}};
const _pr={};
const HARD=new Set(['face','roombg','dec','tentbg','myhome','sails']);
function softEdge(p){const d=p.d.slice(),w=p.w,h=p.h,NV=C('#1a1836');for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(d[i]!==INK)continue;let out=0,ink=0,r=0,g=0,b=0,n=0;for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const X=x+a,Y=y+c;if(X<0||Y<0||X>=w||Y>=h){out=1;continue}const q=d[Y*w+X];if(!q){out=1;continue}if(q===INK){if(!a||!c)ink++;continue}r+=q&255;g+=q>>8&255;b+=q>>16&255;n++}if(!n||!out&&ink>2)continue;const m_=(0xff000000|(fl(b/n)<<16)|(fl(g/n)<<8)|fl(r/n))>>>0;p.d[i]=mix(m_,NV,out?.66:.6)}return p}
function prop(name,...a){const k=name+JSON.stringify(a);if(_pr[k])return _pr[k];const p=PROP[name](...a);if(!p.cv)return _pr[k]=p;return _pr[k]=(HARD.has(name)?p:softEdge(p)).cv()}
// ---------- small tile things ----------
const SM={
 tall(s,P){return pix(16,18,p=>{const g=P||GP.meadow.g,c=[mix(g[0],INK,.25),g[0],g[1],g[3]];for(let i=0;i<9;i++){const x=1+i*1.7,h=8+hash2(i,s)*6;p.line(x,17,x+(hash2(i,s,2)-.5)*5,17-h,c[i%3+(i%2?1:0)]);p.set(x+(hash2(i,s,2)-.5)*5,17-h,c[3])}p.rect(1,16,14,2,c[1]);p.outline(mix(g[0],INK,.55),{})})},
 bush(k){return pix(18,18,p=>{const c=k?TREEC[k]:TREEC.oak;leafBall(p,9,10,8,7.6,c);leafBall(p,6,8,5,4.6,c);leafBall(p,12.5,8.5,4.6,4.4,c);if(k==='snow'){}p.outline(INK)})},
 rock(k){return pix(18,18,p=>{const r=k==='ash'?R('2c1c2c 4c303c 704850 987068'):k==='sand'?PAL.tan:PAL.slate;p.ell(9,10,7.6,7,r);p.ell(6.5,7.5,2.4,1.8,r[3]);p.line(10,8,13,12,r[0]);p.line(5,13,8,15,r[0]);p.outline(INK)})},
 boulder(k){return pix(36,36,p=>{const r=k==='ash'?R('2c1c2c 4c303c 704850 987068'):k==='sand'?PAL.tan:PAL.slate;p.ell(18,19,16,15,r,{di:.14});p.ell(12,12,4,3,r[3]);p.line(20,9,17,18,INK);p.line(17,18,25,24,INK);p.line(17,18,9,25,INK);p.line(25,24,24,31,INK);p.outline(INK)})},
 // one tile of cracked boulder, for walling things in. The split down the middle says what it wants
 crag(k){return pix(20,22,p=>{const r=k==='sand'?PAL.cream:k==='ash'?PAL.brown:PAL.slate,d=k==='sand'?PAL.brown[1]:INK;p.ell(10,12,8.8,8.4,r);p.rect(5,6,5,2,r[3]);p.rect(4,8,3,2,r[3]);for(const[x,y]of[[11,4],[11,5],[10,6],[10,7],[11,8],[12,9],[11,10],[10,11],[9,12],[9,13],[10,14],[10,15],[9,16],[13,10],[14,11],[15,11],[8,13],[7,14],[6,14],[11,16],[12,17]])p.rect(x,y,1,1,d);p.rect(12,5,1,3,r[3]);p.rect(11,12,1,2,r[3]);p.outline(INK)})},
 pot(k){return pix(16,18,p=>{const r=k==='ice'?PAL.ice:k==='tide'?PAL.teal:PAL.orange;p.ell(8,11,6.6,6,r);p.rect(4,3,8,4,r[2]);p.rect(3,2,10,2,r[3]);p.rect(3,10,10,2,r[0]);p.ell(8,3,3,1,INK);if(k==='heart'){p.ell(8,11.4,4.6,4,PAL.white[3]);for(const[y,a,b]of[[9,5,6],[9,9,10],[10,5,10],[11,5,10],[12,6,9],[13,7,8]])p.rect(a,y,b-a+1,1,PAL.red[2]);p.set(6,10,PAL.red[3])}if(k==='bomb'){p.ell(8,11.4,4.6,4,PAL.white[3]);p.ell(7.6,12,2.7,2.7,'#2a2036');p.rect(9,8,2,2,'#2a2036');p.set(11,8,PAL.red[3]);p.set(6,11,PAL.white[3])}p.outline(INK)})},
 block(k){return pix(16,20,p=>{const r=TH[k]?TH[k].wa:PAL.slate;p.rect(0,0,16,14,r[2]);p.rect(0,0,16,1,r[3]);p.rect(0,0,1,14,r[3]);p.rect(3,3,10,8,r[1]);p.rect(4,4,9,7,r[2]);p.rect(3,3,1,8,r[0]);p.rect(3,3,10,1,r[0]);p.rect(0,14,16,6,r[1]);p.rect(0,14,16,1,r[0]);p.rect(0,19,16,1,INK);p.rect(15,0,1,20,r[0])})},
 iceblock(){return pix(18,22,p=>{const r=PAL.ice;p.rect(1,1,16,20,r[2]);p.rect(1,1,16,13,r[2]);p.rect(1,14,16,7,r[1]);p.line(3,11,11,3,r[3],2);p.line(8,12,14,6,r[3]);p.rect(1,1,16,1,r[3]);p.outline(r[0])})},
 chest(o,big){const W0=big?26:18;return pix(W0,big?24:20,p=>{const b=big?PAL.red:PAL.brown,m=PAL.brass,H=big?22:18;if(o){p.rect(1,1,W0-2,6,b[0]);p.rect(1,1,W0-2,1,m[2]);p.rect(1,7,W0-2,5,INK)}else{p.rect(1,3,W0-2,8,b[2]);p.rect(1,3,W0-2,2,b[3])}p.rect(1,o?12:10,W0-2,H-(o?12:10),b[2]);p.rect(1,H-2,W0-2,2,b[1]);p.rect(1,o?12:10,W0-2,1,m[1]);for(const x of[1,W0-4]){p.rect(x,o?12:3,3,H-(o?12:3),m[2]);p.rect(x+2,o?12:3,1,H-(o?12:3),m[1])}if(!o){p.rect(W0/2-2,8,4,5,m[3]);p.rect(W0/2-1,10,2,2,INK)}p.outline(INK)})},
 torch(){return pix(14,20,p=>{const r=PAL.slate;p.rect(5,8,4,9,r[1]);p.rect(5,8,1,9,r[2]);p.rect(3,16,8,3,r[1]);p.rect(3,16,8,1,r[3]);p.rect(2,4,10,5,r[2]);p.rect(2,4,10,1,r[3]);p.rect(4,3,6,2,INK);p.outline(INK)})},
 flame(f){return pix(12,14,p=>{const r=PAL.fire,q=[0,1,-1,0][f];p.poly([[2,10],[1+q,6],[4,7],[6+q,0],[8,6],[11+q,5],[10,10],[6,13]],r[1]);p.poly([[3,10],[5+q,5],[7,7],[9,9],[6,12]],r[2]);p.ell(6,10,2,2,r[3])})},
 plate(o,h){return pix(16,16,p=>{const r=PAL.slate;if(h){const c=o?LITG:PAL.red,b=PAL.brass;p.rect(0,0,16,16,r[0]);p.rect(1,1,14,14,o?r[0]:r[1]);p.rect(2,2,12,12,INK);p.rect(3,4,10,10,r[0]);p.rect(3,3,10,1,INK);for(const[x,y]of[[0,0],[11,0],[0,15],[11,15]])p.rect(x,y,5,1,b[2]);for(const[x,y]of[[0,0],[15,0],[0,11],[15,11]])p.rect(x,y,1,5,b[2]);p.rect(5,6,6,6,c[1]);p.rect(5,6,6,1,c[3]);p.rect(5,6,1,6,c[2]);p.rect(6,7,4,4,c[2]);p.rect(10,7,1,5,c[0]);p.rect(5,11,6,1,c[0]);return}p.rect(1,1,14,14,r[0]);p.rect(2,o?3:2,12,o?11:11,o?r[1]:r[2]);if(!o){p.rect(2,2,12,1,r[3]);p.rect(2,12,12,2,r[1])}p.ell(8,8,3,3,o?LITG[2]:PAL.red[2])})},
 bell(o){return pix(18,24,p=>{const c=o?PAL.blue:PAL.red;p.rect(4,17,10,5,PAL.slate[1]);p.rect(4,17,10,1,PAL.slate[3]);p.poly([[9,1],[15,9],[9,18],[3,9]],(x,y)=>x+y<14?c[3]:x>9?c[1]:c[2]);p.outline(INK)})},
 peg(up,red){return pix(16,20,p=>{const c=red?PAL.red:PAL.blue;if(up){p.rect(2,2,12,10,c[2]);p.rect(2,2,12,2,c[3]);p.rect(2,12,12,7,c[1]);p.rect(2,18,12,1,c[0]);p.outline(INK)}else{p.rect(2,8,12,10,c[0]);p.rect(3,9,10,8,c[1])}})},
 spike(o){return pix(16,16,p=>{const r=PAL.steel;for(let j=0;j<2;j++)for(let i=0;i<2;i++){const x=4+i*8,y=6+j*8;p.ell(x,y,2.4,1.4,INK);if(o){p.poly([[x-2,y+1],[x,y-6],[x+2,y+1]],(a)=>a<x?r[3]:r[1])}}})},
 wheel(f){return pix(22,30,p=>{p.rect(10,12,2,17,PAL.brown[1]);p.rect(6,27,10,2,PAL.brown[0]);for(let i=0;i<4;i++){const a=i*PI/2+f*PI/8;p.poly([[11,11],[11+Math.cos(a)*10,11+Math.sin(a)*10],[11+Math.cos(a+.8)*7,11+Math.sin(a+.8)*7]],i%2?PAL.wind[3]:PAL.wind[1])}p.ell(11,11,2,2,PAL.brass);p.outline(INK)})},
 coil(o){return pix(18,28,p=>{const r=PAL.slate;p.rect(3,21,12,6,r[1]);p.rect(3,21,12,1,r[3]);for(let y=8;y<21;y+=3){p.rect(6,y,6,2,PAL.orange[y%2?2:1]);p.rect(7,y+2,4,1,r[0])}p.ell(9,5,4.6,4.6,o?PAL.storm:PAL.steel);p.outline(INK)})},
 post(){return pix(16,26,p=>{const b=PAL.brown;p.rect(5,6,6,18,b[2]);p.rect(9,6,2,18,b[1]);p.ell(8,6,5,4,PAL.brass);p.ell(8,6,2,1.6,INK);p.rect(3,22,10,3,b[0]);p.outline(INK)})},
 stake(d){return pix(18,24,p=>{const b=PAL.tan;if(d){p.ell(9,18,7,4,b);p.ell(9,17,5,2.6,b[3])}else{p.rect(3,6,12,15,b[2]);p.rect(11,6,4,15,b[1]);p.rect(3,12,12,2,PAL.slate[1]);p.ell(9,6,6,3.4,b[3]);p.ell(9,6,3,1.6,b[1])}p.outline(INK)})},
 cracked(){return pix(16,16,p=>{p.line(8,0,6,5,INK);p.line(6,5,10,9,INK);p.line(10,9,7,15,INK);p.line(6,5,1,7,INK);p.line(10,9,15,7,INK);p.line(10,9,13,14,INK)})},
 crackwall(k){return pix(16,16,p=>{const th=TH[k]||TH.cave;for(let y=0;y<16;y++)for(let x=0;x<16;x++)p.set(x,y,wallCol(th,x,y,y,16,1,1));const L=(a,b,c,d)=>{p.line(a+1,b+1,c+1,d+1,th.wa[3]);p.line(a,b,c,d,INK)};L(8,0,6,5);L(6,5,10,9);L(10,9,7,15);L(6,5,1,7);L(10,9,15,7);L(10,9,13,14);for(let i=0;i<16;i++){p.set(i,0,th.wa[3]);p.set(i,15,INK);p.set(0,i,th.wa[3]);p.set(15,i,th.wa[0])}})},
 web(){return pix(16,16,p=>{const c=PAL.leaf;for(let i=0;i<5;i++){p.limb(1+i*3.2,0,3+((i*7)%11),15,1.7,1.4,c)}for(let i=0;i<6;i++){p.set(2+i*2.4,3+(i*5)%11,PAL.pink[3])}p.outline(INK)})},
 // the slot in the floor that a curtain of water comes out of, when it is not coming out
 grate(){return pix(16,16,p=>{p.rect(1,4,14,8,R('141c34 2c3c5c 4c6484 88a4c4')[0]);for(let x=2;x<15;x+=3)p.rect(x,5,1,6,R('141c34 2c3c5c 4c6484 88a4c4')[2]);p.rect(1,3,14,1,R('141c34 2c3c5c 4c6484 88a4c4')[3]);p.rect(1,12,14,1,R('141c34 2c3c5c 4c6484 88a4c4')[1])})},
 // meltwater coming up through a summer lake: too tall to jump, too cold to argue with
 spout(f){return pix(18,26,p=>{const b=R('2c5c9c 5ca4e0 a8dcf8 f4fcff');p.ell(9,23,8.4,2.6,b[1]);p.ell(9,23,6,1.6,b[2]);for(let y=6;y<23;y++){const w=3.4+Math.sin((y+f*4)*.8)*.9+(y>17?(y-17)*.45:0)+(y<11?(11-y)*.35:0);for(let x=Math.ceil(9-w);x<=9+w;x++){const q=(x*3+y-f*6+48)%8;p.set(x,y,x<=9-w+1?b[1]:q<2?b[3]:q<5?b[2]:b[1])}}for(let i=0;i<6;i++){const a=(i*2.1+f*1.3),r=3+((i+f)%4)*1.3;p.ell(9+Math.cos(a)*r*1.3,6+Math.sin(a)*2.4,1.9,1.6,i%2?b[3]:b[2])}for(let i=0;i<4;i++)p.set(2+((i*5+f*3)%14),22-((i*7+f*5)%6),b[3])})},
 icefall(){return pix(16,30,p=>{const r=PAL.ice,b=R('1c3468 34589c 5c90d4 b4e0fc');for(let i=0;i<4;i++)p.poly([[i*4,30],[i*4,4+((i*7)%6)],[i*4+4,2+((i*5)%7)],[i*4+4,30]],(x,y)=>x<i*4+1?r[3]:(y+x*3)%11<3?b[2]:b[1]);p.rect(0,27,16,3,r[2]);for(let i=0;i<4;i++)p.set(2+i*4,10+i*3,r[3]);p.outline(b[0])})},
 icewall(){return pix(16,24,p=>{const r=PAL.ice;for(let i=0;i<4;i++)p.poly([[i*4,24],[i*4+1,2+((i*5)%7)],[i*4+4,24]],(x)=>x<i*4+2?r[3]:r[1]);p.rect(0,12,16,12,r[2]);p.line(2,20,9,12,r[3]);p.rect(0,23,16,1,r[0])})},
 barrelx(){return pix(18,22,p=>{const b=PAL.red;p.ell(9,12,7.5,9,b);p.rect(2,8,14,1,INK);p.rect(2,16,14,1,INK);p.ell(9,4.5,6,2.6,b[0]);p.ell(9,4,5,1.8,b[3]);p.ell(9,12.5,2.6,2.6,PAL.mustard);p.outline(INK)})},
 door(k,th){return pix(16,16,p=>{const r=(TH[th]||TH.root),b=k==='boss'?PAL.storm:PAL.brown;p.rect(0,0,16,16,b[1]);for(let x=0;x<16;x+=4){p.rect(x,0,3,16,b[2]);p.rect(x,0,1,16,b[3])}p.rect(0,3,16,2,PAL.slate[1]);p.rect(0,12,16,2,PAL.slate[1]);if(k==='lock'){p.ell(8,8,4,4,PAL.brass);p.rect(7,7,2,4,INK)}if(k==='boss'){p.ell(8,8,5,5,PAL.brass);p.rect(6,6,1,3,INK);p.rect(9,6,1,3,INK);p.rect(6,10,4,1,INK)}if(k==='shut'){p.rect(3,6,10,5,r.acc[1]);p.rect(3,6,10,1,r.acc[3])}})},
 warp(f){return pix(32,32,p=>{for(let y=0;y<32;y++)for(let x=0;x<32;x++){const dx=x-15.5,dy=(y-15.5)*1.2,d=hyp(dx,dy);if(d>15)continue;const a=Math.atan2(dy,dx)+d*.35-f*PI/8;const s=Math.sin(a*3);if(d>13||s>.3)p.set(x,y,PAL.storm[d<6?3:d<11?2:1]);else if(s>-.2)p.set(x,y,PAL.storm[0])}})},
 table(){return pix(32,26,p=>{const b=PAL.brown;p.rect(3,14,3,11,b[1]);p.rect(26,14,3,11,b[1]);p.ell(16,11,15,8,b);p.ell(16,9.5,14,7,PAL.tan);p.ell(12,8,3,1.8,PAL.cream);p.rect(19,4,4,5,PAL.blue[2]);p.outline(INK)})},
 bed(c){return pix(22,38,p=>{const r=PAL[c||'blue'];p.rect(1,1,20,8,PAL.brown[2]);p.rect(1,1,20,2,PAL.brown[3]);p.rect(2,8,18,28,PAL.cream[2]);p.rect(4,9,14,6,PAL.white[3]);p.rect(2,17,18,18,r[2]);p.rect(2,17,18,3,r[3]);p.rect(16,20,4,15,r[1]);p.rect(1,34,20,3,PAL.brown[1]);p.outline(INK)})},
 shelf(k){return pix(32,34,p=>{const b=PAL.brown;p.rect(1,1,30,32,b[1]);p.rect(1,1,30,2,b[3]);for(const y of[4,14,24]){p.rect(3,y,26,8,b[0]);for(let i=0;i<8;i++){const h=4+fl(hash2(i,y,k)*4),c=[PAL.red,PAL.blue,PAL.leaf,PAL.mustard,PAL.cream,PAL.purple][fl(hash2(i,y,k+3)*6)];p.rect(3+i*3.2,y+8-h,3,h,c[2]);p.rect(3+i*3.2,y+8-h,1,h,c[3])}}p.outline(INK)})},
 counter(n){return pix(n*16,24,p=>{const b=PAL.brown,w=n*16;p.rect(0,0,w,10,PAL.tan[2]);p.rect(0,0,w,2,PAL.tan[3]);p.rect(0,10,w,13,b[2]);for(let x=0;x<w;x+=8)p.rect(x,10,1,13,b[1]);p.rect(0,10,w,1,b[0]);p.rect(0,22,w,2,b[0])})},
 stove(){return pix(26,36,p=>{const s=PAL.slate;p.rect(2,10,22,25,s[1]);p.rect(2,10,22,3,s[3]);p.rect(9,1,7,10,s[2]);p.rect(6,18,14,11,INK);p.poly([[8,28],[11,20],[13,24],[16,19],[18,28]],PAL.fire[2]);p.ell(13,27,3,2,PAL.fire[3]);p.outline(INK)})},
 vent(f){return pix(16,16,p=>{p.ell(8,9,7,5,PAL.slate[1]);p.ell(8,9,5.4,3.6,INK);for(let i=0;i<3;i++)p.set(4+i*4,8-((f+i)%3),PAL.wind[3])})}
};
const _sm={};function sm(n,...a){const k=n+JSON.stringify(a);return _sm[k]||(_sm[k]=SM[n](...a).cv())}
// ---------- item icons, 16x16 ----------
const IC={
 heart(q=2){return pix(9,9,p=>{const full=PAL.red,e=PAL.black;for(let y=0;y<8;y++)for(let x=0;x<9;x++){const a=['011000110','111101111','111111111','111111111','011111110','001111100','000111000','000010000'][y][x];if(a==='1'){const on=q===2||(q===1&&x<4);p.set(x,y,on?(y<3&&x<3?full[3]:y>4?full[1]:full[2]):e[1])}}})},
 boots(){return pix(16,16,p=>{const b=PAL.teal;p.rect(4,2,5,9,b[2]);p.rect(7,2,2,9,b[1]);p.rect(4,9,9,4,b[2]);p.rect(4,12,9,1,b[1]);p.rect(3,2,7,2,PAL.cream[2]);p.rect(4,13,9,1,PAL.brown[1]);for(let i=0;i<3;i++)p.rect(5+i*3,14,2,1,PAL.steel[3]);p.poly([[4,5],[0,3],[1,7],[4,8]],PAL.white[3]);p.outline(INK)})},
 bomb(){return pix(16,16,p=>{p.ell(8,9.5,5.6,5.6,PAL.black);p.ell(6,7.5,1.5,1.3,PAL.black[3]);p.rect(7,2,3,3,PAL.slate[2]);p.line(9,2,12,1,PAL.tan[2]);p.set(13,1,PAL.fire[3]);p.set(13,0,PAL.fire[2]);p.outline(INK)})},
 hook(){return pix(16,16,p=>{const s=PAL.steel;p.line(2,13,9,6,PAL.tan[2],2);p.line(9,6,13,2,s[3],2);p.line(13,2,14,6,s[2],2);p.line(13,2,9,1,s[2],2);p.ell(4,12,2.4,2.4,PAL.brown);p.outline(INK)})},
 anchor(){return pix(16,16,p=>{const s=PAL.steel;p.rect(7,3,2,11,s[2]);p.rect(8,3,1,11,s[1]);p.ell(8,2.5,2.4,2.4,s[3]);p.set(8,2,INK);p.set(7,2,INK);p.rect(4,5,8,2,s[2]);p.line(2,9,5,13,s[2],2);p.line(13,9,10,13,s[1],2);p.rect(5,13,6,2,s[2]);p.set(1,8,s[3]);p.set(14,8,s[3]);p.outline(INK)})},
 ring(f=0){return pix(16,16,p=>{p.ell(8,8,6.6,6.6,PAL.brass);for(let y=0;y<16;y++)for(let x=0;x<16;x++)if(hyp(x-7.5,y-7.5)<3.6)p.set(x,y,0);for(let i=0;i<3;i++){const a=i*TAU/3+f*.5;p.line(7.5+Math.cos(a)*5,7.5+Math.sin(a)*5,7.5+Math.cos(a+.5)*8,7.5+Math.sin(a+.5)*8,PAL.steel[3],2)}p.outline(INK)})},
 gust(){return IC._orb(PAL.wind,p=>{p.line(4,7,10,7,PAL.white[3]);p.line(10,7,11,5,PAL.white[3]);p.line(5,10,11,10,PAL.white[3])})},
 ember(){return IC._orb(PAL.fire,p=>{p.poly([[8,3],[11,9],[8,12],[5,9]],PAL.fire[3])})},
 frost(){return IC._orb(PAL.ice,p=>{p.line(8,4,8,12,PAL.white[3]);p.line(4,8,12,8,PAL.white[3]);p.line(5,5,11,11,PAL.white[3]);p.line(11,5,5,11,PAL.white[3])})},
 storm(){return IC._orb(PAL.storm,p=>{p.line(9,3,6,8,PAL.mustard[3],2);p.line(6,8,10,8,PAL.mustard[3]);p.line(9,8,7,13,PAL.mustard[3],2)})},
 _orb(r,f){return pix(16,16,p=>{p.ell(8,8,7,7,r);f(p);p.outline(INK)})},
 potion(k='red'){return pix(16,16,p=>{const r=PAL[k];p.ell(8,10,5,4.8,r);p.rect(6,3,4,4,PAL.ice[2]);p.rect(6,1,4,2,PAL.tan[1]);p.set(6,8,PAL.white[3]);p.set(5,9,PAL.white[3]);p.outline(INK)})},
 key(){return pix(16,16,p=>{const b=PAL.brass;p.ell(6,5,4,4,b);p.ell(6,5,1.6,1.6,INK);p.line(8,7,12,12,b[2],2);p.rect(12,9,2,2,b[2]);p.rect(9,12,2,2,b[1]);p.outline(INK)})},
 bosskey(){return pix(16,16,p=>{const b=PAL.brass;p.ell(8,4.5,4.6,4,PAL.storm);p.set(6,4,INK);p.set(9,4,INK);p.rect(7,8,2,7,b[2]);p.rect(9,11,3,2,b[2]);p.rect(9,14,2,1,b[1]);p.outline(INK)})},
 container(){return pix(24,20,p=>{const c=PAL.tan;p.ell(12,12,10,6.4,c);p.ell(12,9,9.4,5,PAL.mustard);for(let i=-3;i<4;i++){p.line(12+i*3,5,12+i*3,13,c[1]);}for(let i=0;i<3;i++)p.line(4,6+i*3,20,6+i*3,c[1]);p.ell(12,9,2.2,2,PAL.red);for(let i=0;i<9;i++)p.set(3+i*2.2,14+Math.sin(i/8*PI)*2,c[3]);p.rect(8,1,1,2,PAL.white[2]);p.rect(12,0,1,2,PAL.white[2]);p.rect(16,1,1,2,PAL.white[2]);p.outline(INK)})},
 shardheart(){return pix(16,16,p=>{const c=PAL.tan;p.poly([[2,5],[14,3],[9,13]],PAL.mustard[2]);p.line(2,5,14,3,c[2],2);p.line(3,7,9,14,PAL.red[2],2);p.line(14,5,9,14,PAL.red[1],2);p.set(8,6,PAL.red[3]);p.set(10,8,PAL.red[2]);p.outline(INK)})},
 stamp(){return pix(16,16,p=>{for(let y=1;y<15;y++)for(let x=2;x<14;x++){if((x===2||x===13||y===1||y===14)&&(x+y)%2)continue;p.set(x,y,PAL.cream[3])}p.rect(4,3,8,10,PAL.teal[2]);p.ell(8,7,2.4,2.4,PAL.mustard[3]);p.poly([[4,13],[8,8],[12,13]],PAL.leaf[2])})},
 letter(){return pix(16,16,p=>{p.rect(1,4,14,9,PAL.cream[3]);p.rect(1,12,14,1,PAL.cream[1]);p.line(1,4,8,9,PAL.cream[0]);p.line(14,4,8,9,PAL.cream[0]);p.ell(8,9,2,2,PAL.red);p.outline(INK)})},
 coin(v=1){return pix(11,11,p=>{const r=v>=20?PAL.brass:v>=5?PAL.steel:PAL.orange;p.ell(5.5,5.5,4.4,4.4,r);p.rect(5,3,1,5,r[0]);p.rect(4,3,3,1,r[0]);p.set(3,3,PAL.white[3]);p.outline(INK)})},
 map(){return pix(16,16,p=>{p.rect(1,3,14,11,PAL.cream[2]);p.rect(5,3,1,11,PAL.cream[0]);p.rect(10,3,1,11,PAL.cream[0]);p.line(3,10,8,6,PAL.red[2]);p.line(8,6,12,10,PAL.red[2]);p.outline(INK)})},
 crownshard(i=0){return pix(20,20,p=>{const r=[PAL.wind,PAL.fire,PAL.ice,PAL.storm][i];p.poly([[2,17],[5,4],[9,10],[12,1],[14,11],[18,6],[17,17]],(x,y)=>y>13?PAL.brass[2]:x+y<18?PAL.brass[3]:PAL.brass[1]);p.ell(10,14,3,3,r);p.outline(INK)})},
 sword0(){return IC._sw(0)},sword1(){return IC._sw(1)},sword2(){return IC._sw(2)},sword3(){return IC._sw(3)},
 _sw(i){return pix(16,16,p=>{const s=SWORDS[i];p.line(4,11,13,2,s.blade[2],i===2?3:2);p.line(5,10,13,2,s.blade[3]);p.line(2,8,7,13,s.hilt[2]);p.line(1,14,4,11,s.hilt[1],2);p.outline(INK)})},
 whistle(){return pix(16,16,p=>{const b=PAL.brass;p.ell(6,9,4.6,4.4,b);p.rect(6,5,9,4,b[2]);p.rect(6,5,9,1,b[3]);p.ell(6,9,1.8,1.8,INK);p.outline(INK)})}
};
const _ic={};function icon(n,...a){const k=n+a;return _ic[k]||(_ic[k]=IC[n](...a).cv())}
