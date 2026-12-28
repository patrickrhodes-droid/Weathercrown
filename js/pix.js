'use strict';
// ---------- colour + pixel toolkit ----------
const _cc={};
let badC=0;function C(h){if(typeof h==='number')return h;if(!h){badC++;return 0xff28141d}let c=_cc[h];if(c===undefined){const n=parseInt(h.length===4?h[1]+h[1]+h[2]+h[2]+h[3]+h[3]:h.slice(1),16);c=_cc[h]=(0xff000000|((n&255)<<16)|(n&0xff00)|(n>>16))>>>0}return c}
const R=s=>s.split(' ').map(x=>C('#'+x)); // ramp dark -> light
function mix(a,b,t){a=C(a);b=C(b);const f=(s)=>Math.round(lerp((a>>s)&255,(b>>s)&255,t));return(0xff000000|(f(16)<<16)|(f(8)<<8)|f(0))>>>0}
const css=c=>{c=C(c);return'rgb('+(c&255)+','+((c>>8)&255)+','+((c>>16)&255)+')'};
const INK=C('#1d1428');
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);
const bay=(x,y)=>BAYER[(x&3)+((y&3)<<2)];
class Pix{
 constructor(w,h){this.w=w;this.h=h;this.d=new Uint32Array(w*h)}
 set(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c===0?0:C(c);return this}
 get(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:0}
 rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.set(x+i,y+j,c);return this}
 // shaded ellipse; ramp array dark->light or flat colour
 ell(cx,cy,rx,ry,r,o={}){const arr=Array.isArray(r),n=arr?r.length:1,lx=o.lx??-.45,ly=o.ly??-.65,di=o.di??.0,bi=o.bi??0,cl=o.clip;
  for(let y=Math.max(0,fl(cy-ry));y<=Math.min(this.h-1,cy+ry+1);y++)for(let x=Math.max(0,fl(cx-rx));x<=Math.min(this.w-1,cx+rx+1);x++){
   const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry,q=dx*dx+dy*dy;if(q>1)continue;if(cl&&!cl(x,y))continue;
   if(!arr){this.d[y*this.w+x]=C(r);continue}
   const l=(dx*lx+dy*ly+Math.sqrt(1-q)*.62+.35)/1.35+bi+di*bay(x,y);this.d[y*this.w+x]=r[clamp(fl(l*n),0,n-1)]}return this}
 line(x0,y0,x1,y1,c,w=1){const n=Math.max(1,Math.ceil(hyp(x1-x0,y1-y0)*1.5));for(let i=0;i<=n;i++){const x=lerp(x0,x1,i/n),y=lerp(y0,y1,i/n);if(w<=1)this.set(x,y,c);else for(let a=0;a<w;a++)for(let b=0;b<w;b++)this.set(x-(w-1)/2+a,y-(w-1)/2+b,c)}return this}
 // tapered limb with ramp shading across its width
 limb(x0,y0,x1,y1,w0,w1,r){const n=Math.ceil(hyp(x1-x0,y1-y0)*1.4)+1;for(let i=0;i<=n;i++){const t=i/n;this.ell(lerp(x0,x1,t)+.5,lerp(y0,y1,t)+.5,lerp(w0,w1,t),lerp(w0,w1,t),r)}return this}
 poly(p,c){let y0=1e9,y1=-1e9;for(const q of p){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
  for(let y=fl(y0);y<=y1;y++){const xs=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];const yy=y+.5;if((a[1]<=yy)!==(b[1]<=yy))xs.push(a[0]+(yy-a[1])/(b[1]-a[1])*(b[0]-a[0]))}xs.sort((a,b)=>a-b);
   for(let i=0;i+1<xs.length;i+=2)for(let x=Math.ceil(xs[i]-.5);x<xs[i+1]-.5+.001;x++)this.set(x,y,typeof c==='function'?c(x,y):c)}return this}
 // rows of characters -> colours through a key
 art(x,y,rows,key){rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){const k=key[r[i]];if(k!==undefined)this.set(x+i,y+j,k)}});return this}
 outline(c=INK,o={}){const d=this.d,w=this.w,h=this.h,s=new Uint8Array(w*h);for(let i=0;i<d.length;i++)s[i]=d[i]?1:0;
  const cc=C(c);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(s[i])continue;
   if((x>0&&s[i-1])||(x<w-1&&s[i+1])||(!o.noBottom&&y>0&&s[i-w])||(y<h-1&&s[i+w])){if(o.dark){const n=(x>0&&s[i-1]&&d[i-1])||(x<w-1&&s[i+1]&&d[i+1])||(y>0&&s[i-w]&&d[i-w])||d[i+w];d[i]=mix(n,cc,o.dark)}else d[i]=cc}}return this}
 // where drifted sand or snow meets the ground, the dark edge turns into the ground's own shade
 melt(r){const S_=new Set(r),d=this.d.slice(),w=this.w,h=this.h;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(d[i]!==INK)continue;let n=0,o=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){if(x+a<0||y+b<0||x+a>=w||y+b>=h)continue;const c=d[i+b*w+a];if(!c||c===INK)continue;if(S_.has(c))n++;else o++}if(n&&!o)this.d[i]=r[1]}return this}
 map(f){for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++){const i=y*this.w+x;if(this.d[i])this.d[i]=f(this.d[i],x,y)>>>0}return this}
 blit(p,x,y,flip){for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++){const c=p.d[j*p.w+(flip?p.w-1-i:i)];if(c)this.set(x+i,y+j,c)}return this}
 flip(){const q=new Pix(this.w,this.h);q.blit(this,0,0,true);return q}
 clone(){const q=new Pix(this.w,this.h);q.d.set(this.d);return q}
 cv(){const c=mkCanvas(this.w,this.h);const im=c.g.createImageData(this.w,this.h);new Uint32Array(im.data.buffer).set(this.d);c.g.putImageData(im,0,0);return c}
}
const pix=(w,h,f)=>{const p=new Pix(w,h);f(p);return p};
// tinted copies of a sprite (hit flash, frozen, petrified...)
function tinted(c,col,amt=1){const k='_t'+col+amt;if(c[k])return c[k];const o=mkCanvas(c.width,c.height);o.g.drawImage(c,0,0);o.g.globalCompositeOperation='source-atop';o.g.globalAlpha=amt;o.g.fillStyle=col;o.g.fillRect(0,0,c.width,c.height);return c[k]=o}
function flipped(c){if(c._f)return c._f;const o=mkCanvas(c.width,c.height);o.g.translate(c.width,0);o.g.scale(-1,1);o.g.drawImage(c,0,0);c._f=o;o._f=c;return o}

// ---------- font: 5-bit rows, one base-32 digit per row ----------
const GL={A:'ehhvhhh',B:'uhhuhhu',C:'ehggghe',D:'sihhhis',E:'vggugggv'.slice(0,6)+'v',F:'vgguggg',G:'ehgnhhf',H:'hhhvhhh',I:'s88888s',J:'7222iic',K:'hikokih',L:'ggggggu',M:'hrllhhh',N:'hpljhhh',O:'ehhhhhe',P:'uhhuggg',Q:'ehhhlid',R:'uhhukih',S:'fgge11u',T:'v444444',U:'hhhhhhe',V:'hhhhha4',W:'hhhllla',X:'hha4ahh',Y:'hha4444',Z:'v1248gv',
a:'00e1fhf',b:'gguhhhu',c:'00eggge',d:'11fhhhf',e:'00ehvge',f:'cgsgggg',g:'00fhhhf1e',h:'gguhhhh',i:'g0ggggg',j:'8088888g',k:'ggikoki',l:'ggggggg',m:'00qllll',n:'00uhhhh',o:'00ehhhe',p:'00uhhhugg',q:'00fhhhf11',r:'00moggg',s:'00fge1u',t:'88s888c',u:'00hhhhf',v:'00hhha4',w:'00hhlla',x:'00ha4ah',y:'00hhhhf1e',z:'00v248v',
0:'ehjlphe',1:'8o8888s',2:'eh1248v',3:'v2421he',4:'26aiv22',5:'vgu11he',6:'68guhhe',7:'v124888',8:'ehhehhe',9:'ehhf12c',
'.':'00000oo',',':'00000oo8g','!':'ggggg0g','?':'eh12404',"'":'gg','"':'kk',':':'00gg0gg',';':'0088088g','-':'000s','—':'000v','(':'8ggggg8',')':'g88888g','/':'11244gg','+':'0044v44','%':'p12489j','&':'cikclid','=':'00s0s','<':'248g842','>':'g84248g','*':'0a4a','#':'0avava','_':'000000v','×':'00ha4ah','é':'24ehvge','é':'24ehvge','|':'ggggggg','~':'009m'};
const Font={sheets:{},w:{},
 init(){for(const k in GL){let m=0;for(const ch of GL[k]){const v=parseInt(ch,32);for(let b=0;b<5;b++)if(v&(16>>b))m=Math.max(m,b+1)}this.w[k]=m}this.w[' ']=3},
 sheet(col){if(this.sheets[col])return this.sheets[col];const ks=Object.keys(GL),p=new Pix(ks.length*6,9);this.ix=this.ix||Object.fromEntries(ks.map((k,i)=>[k,i]));
  ks.forEach((k,i)=>{[...GL[k]].forEach((ch,y)=>{const v=parseInt(ch,32);for(let b=0;b<5;b++)if(v&(16>>b))p.set(i*6+b,y,col)})});return this.sheets[col]=p.cv()},
 width(s){let w=0;for(const c of s)w+=(this.w[c]??5)+1;return w-1},
 draw(g,s,x,y,col='#fdf3dc',o={}){s=String(s);if(o.align==='c')x=Math.round(x-this.width(s)/2);if(o.align==='r')x=x-this.width(s);x=Math.round(x);y=Math.round(y);
  if(o.sh!==0){this.raw(g,s,x+1,y+1,o.sh||'#1d1428');if(o.ol){this.raw(g,s,x-1,y,o.ol);this.raw(g,s,x+1,y,o.ol);this.raw(g,s,x,y-1,o.ol);this.raw(g,s,x,y+1,o.ol)}}
  this.raw(g,s,x,y,col)},
 raw(g,s,x,y,col){const sh=this.sheet(col);for(const c of s){if(c!==' '&&this.ix[c]!==undefined)g.drawImage(sh,this.ix[c]*6,0,5,9,x,y,5,9);x+=(this.w[c]??5)+1}},
 wrap(s,w){const out=[];for(const para of s.split('\n')){let l='';for(const word of para.split(' ')){const t=l?l+' '+word:word;if(this.width(t.replace(/[{}]/g,''))>w&&l){out.push(l);l=word}else l=t}out.push(l)}return out}
};
