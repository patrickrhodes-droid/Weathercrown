'use strict';
// ---------- a small software synth: every sound in the game is made here ----------
const NOTE={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
const midi=s=>{let n=NOTE[s[0]],i=1;while(s[i]==='#'||s[i]==='b'){n+=s[i]==='#'?1:-1;i++}return n+12*(+s.slice(i)+1)};
const hz=m=>440*Math.pow(2,(m-69)/12);
const Snd={
 ctx:null,cur:null,want:null,ev:[],pos:0,t0:0,len:0,on:false,fade:1,duckT:0,
 unlock(){if(!this.ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{this.ctx=new A({latencyHint:'interactive'})}catch(e){return}this.build();if(this.want){const w=this.want;this.want=null;this.play(w)}}if(this.ctx.state!=='running'){const q=this.ctx.resume();if(q&&q.catch)q.catch(()=>{})}},
 build(c){c=c||this.ctx;const g=v=>{const n=c.createGain();n.gain.value=v;return n};
  this.master=g(.8);const cp=c.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=5;cp.attack.value=.004;this.master.connect(cp);cp.connect(c.destination);
  this.mus=g(1);this.musv=g(.5);this.mus.connect(this.musv);this.musv.connect(this.master);this.sfx=g(.7);this.sfx.connect(this.master);
  const n=c.sampleRate*1.5,ir=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);let l=0;for(let i=0;i<n;i++){l=l*.6+(Math.random()*2-1)*.4;d[i]=l*Math.pow(1-i/n,3.2)}}
  const cv=c.createConvolver();cv.buffer=ir;this.rev=g(.5);this.rev.connect(cv);const rg=g(.9);cv.connect(rg);rg.connect(this.musv);
  const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;this.noise=nb;
  const pw=a=>c.createPeriodicWave(new Float32Array(a.length+1),new Float32Array([0,...a]));const pulse=d=>{const a=[];for(let i=1;i<24;i++)a.push(Math.sin(PI*i*d)*2/(i*PI));return pw(a)};
  this.w={p25:pulse(.25),p12:pulse(.14),p50:pulse(.5),reed:pw([1,.5,.7,.35,.3,.12,.1,.05]),lute:pw([1,.55,.35,.28,.12,.1,.07,.04]),org:pw([1,.6,.0,.4,0,0,0,.25])};this.setVol()},
 setVol(){if(!this.ctx)return;this.musv.gain.value=Save.opts.music/10*.62;this.sfx.gain.value=Save.opts.sfx/10*.85},
 env(g,t,a,v,d,s,dur,r){g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(v*s,t+a,d);g.gain.setValueAtTime(v*s+(v-v*s)*Math.exp(-Math.max(0,dur-a)/d),t+Math.max(a,dur));g.gain.setTargetAtTime(0.0001,t+Math.max(a,dur),r);return t+Math.max(a,dur)+r*6},
 osc(w,f,t,e,out,det=0){const c=this.ctx,o=c.createOscillator();if(typeof w==='string')o.type=w;else o.setPeriodicWave(w);o.frequency.value=f;o.detune.value=det;o.connect(out);o.start(t);o.stop(e);return o},
 voice(ins,m,t,dur,v,out,rev=.35){const c=this.ctx,f=hz(m),g=c.createGain();let e;const lp=(fr,q=.5)=>{const b=c.createBiquadFilter();b.type='lowpass';b.frequency.value=fr;b.Q.value=q;b.connect(g);return b};
  const vib=(o,d=5,r=5.4,dl=.18)=>{const l=c.createOscillator(),lg=c.createGain();l.frequency.value=r;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(d,t+dl+.15);l.connect(lg);lg.connect(o.detune);l.start(t);l.stop(e)};
  switch(ins){
   case'flute':{e=this.env(g,t,.035,v,.3,.8,dur,.06);vib(this.osc('triangle',f,t,e,g),9);this.osc('sine',f*2,t,e,(()=>{const q=c.createGain();q.gain.value=.18;q.connect(g);return q})());break}
   case'lead':{const l=lp(3200);e=this.env(g,t,.008,v*.5,.25,.6,dur,.04);vib(this.osc(this.w.p25,f,t,e,l),7);break}
   case'reed':{const l=lp(2600);e=this.env(g,t,.03,v*.6,.3,.8,dur,.05);vib(this.osc(this.w.reed,f,t,e,l),8);break}
   case'string':{const l=lp(1900);e=this.env(g,t,.12,v*.3,.6,.85,dur,.14);this.osc('sawtooth',f,t,e,l,-7);this.osc('sawtooth',f,t,e,l,7);break}
   case'pad':{const l=lp(900);e=this.env(g,t,.3,v*.28,1,.9,dur,.3);this.osc('sawtooth',f,t,e,l,-9);this.osc('triangle',f,t,e,l,9);break}
   case'brass':{const l=lp(700,1);l.frequency.setValueAtTime(600,t);l.frequency.linearRampToValueAtTime(2800,t+.06);l.frequency.setTargetAtTime(1500,t+.08,.15);e=this.env(g,t,.025,v*.42,.3,.75,dur,.06);vib(this.osc('sawtooth',f,t,e,l,-4),6);this.osc('sawtooth',f,t,e,l,5);break}
   case'lute':{e=this.env(g,t,.004,v*.75,.16,.02,Math.min(dur,.5),.12);this.osc(this.w.lute,f,t,e,g);break}
   case'harp':{e=this.env(g,t,.004,v*.7,.3,.02,.5,.25);this.osc('triangle',f,t,e,g);this.osc('sine',f*2,t,e,(()=>{const q=c.createGain();q.gain.value=.25;q.connect(g);return q})());break}
   case'marimba':{e=this.env(g,t,.003,v*.9,.09,.01,.2,.08);this.osc('sine',f,t,e,g);const q=c.createGain();q.gain.setValueAtTime(.4,t);q.gain.setTargetAtTime(0,t,.03);q.connect(g);this.osc('sine',f*4,t,t+.2,q);break}
   case'bell':{e=this.env(g,t,.003,v*.5,.45,.01,.9,.4);this.osc('sine',f,t,e,g);const q=c.createGain();q.gain.setValueAtTime(.45,t);q.gain.setTargetAtTime(0,t,.16);q.connect(g);this.osc('sine',f*2.756,t,e,q);const q2=c.createGain();q2.gain.value=.3;q2.connect(g);this.osc('sine',f*2,t,e,q2);break}
   case'organ':{e=this.env(g,t,.02,v*.4,.5,.9,dur,.08);this.osc(this.w.org,f,t,e,g);this.osc(this.w.org,f,t,e,g,6);break}
   case'bass':{const l=lp(900);e=this.env(g,t,.008,v,.3,.6,dur,.05);this.osc('triangle',f,t,e,l);const q=c.createGain();q.gain.value=.22;q.connect(l);this.osc(this.w.p50,f,t,e,q);break}
   default:e=this.env(g,t,.01,v,.2,.5,dur,.05);this.osc('sine',f,t,e,g)}
  g.connect(out);if(rev&&this.rev){const s=c.createGain();s.gain.value=rev;g.connect(s);s.connect(this.rev)}},
 drum(k,t,v,out){const c=this.ctx,g=c.createGain();g.connect(out);const nz=(fr,ty,d,vv,q=.7)=>{const s=c.createBufferSource();s.buffer=this.noise;const b=c.createBiquadFilter();b.type=ty;b.frequency.value=fr;b.Q.value=q;const h=c.createGain();h.gain.setValueAtTime(vv,t);h.gain.setTargetAtTime(0,t,d);s.connect(b);b.connect(h);h.connect(g);s.start(t,Math.random()*.5);s.stop(t+d*7)};const tn=(a,b,d,vv)=>{const o=c.createOscillator(),h=c.createGain();o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);h.gain.setValueAtTime(vv,t);h.gain.setTargetAtTime(0,t+d*.3,d*.5);o.connect(h);h.connect(g);o.start(t);o.stop(t+d*5)};
  if(k==='k')tn(130,46,.09,v*1.1);else if(k==='s'){nz(1900,'bandpass',.05,v*.8);tn(210,150,.05,v*.35)}else if(k==='h')nz(8500,'highpass',.018,v*.32);else if(k==='o')nz(7500,'highpass',.07,v*.28);else if(k==='t')tn(170,90,.13,v*.8);else if(k==='T')tn(110,62,.17,v*.9);else if(k==='c')nz(5000,'highpass',.35,v*.35);else if(k==='w')nz(1100,'bandpass',.02,v*.6,3);else if(k==='j')nz(6200,'bandpass',.04,v*.4,2)},
 // ---- song compiling ----
 parse(s){const o=[];let t=0,L=4;for(const k of s.trim().split(/\s+/)){if(k==='|')continue;const[a,b]=k.split(':');if(b)L=+b;if(a!=='-')o.push([t,midi(a),L]);t+=L}return{n:o,len:t}},
 chords(s){const o=[];let t=0,L=16;for(const k of s.trim().split(/\s+/)){if(k==='|')continue;const[a,b]=k.split(':');if(b)L=+b;const m=/^([A-G][#b]?)(.*)$/.exec(a),r=midi(m[1].toLowerCase()+'0')%12,q={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],m7:[0,3,7,10],M7:[0,4,7,11],dim:[0,3,6],sus:[0,5,7]}[m[2]];o.push([t,r,q,L]);t+=L}return{c:o,len:t}},
 compile(S){const E=[],s=60/S.bpm/4,ch=this.chords(S.ch);let len=ch.len;const tr=S.tr||0,rep=S.rep||1;const add=(t,f)=>E.push([t*s,f]);
  for(const p of S.mel||[]){const q=this.parse(p.n),times=p.n&&q.len?Math.max(1,Math.floor(len/q.len)):1;if(Math.abs(q.len*times-len)>.01)S.warn='melody '+q.len+' vs chords '+len;for(let k=0;k<times;k++)for(const[t,m,L]of q.n){const tt=t+k*q.len;add(tt,(at,o)=>this.voice(p.i,m+tr+(p.o||0)*12,at,L*s*.94,p.v,o,p.r));if(p.h)add(tt,(at,o)=>this.voice(p.i,m+tr+p.h,at,L*s*.94,p.v*.45,o,p.r));if(p.echo)add(tt+3,(at,o)=>this.voice(p.i,m+tr,at,L*s*.8,p.v*.22,o,.6))}}
  for(const a of S.acc||[])for(const[t,r,q,L]of ch.c){const base=r+(a.o||4)*12+12,nt=i=>base+q[((i%q.length)+q.length)%q.length]+12*Math.floor(i/q.length)+tr;const N=(o,m,l,v=1)=>o<L&&add(t+o,(at,out)=>this.voice(a.i,m,at,l*s*.92,a.v*v,out,a.r));
   if(a.s==='pad')for(let i=0;i<q.length;i++)N(0,nt(i)>base+9+tr?nt(i)-12:nt(i),L);
   else if(a.s==='arp')for(let k=0;k<L;k+=2)N(k,nt([0,1,2,3,4,3,2,1][(k/2)%8]),2,k%8?.75:1);
   else if(a.s==='arp16')for(let k=0;k<L;k++)N(k,nt([0,2,1,2,3,2,1,2][k%8]),1,k%4?.65:1);
   else if(a.s==='roll')for(let k=0;k<L;k+=4)for(let i=0;i<3;i++)N(k+i*.5,nt(i+(k/4)%2),4,i?.7:1);
   else if(a.s==='waltz'){N(0,nt(0)-12,4);for(const k of[4,8])for(let i=0;i<3;i++)N(k,nt(i),2,.6)}
   else if(a.s==='jig')for(let k=0;k<L;k+=6){N(k,nt(0)-12,3);for(let i=1;i<3;i++)N(k+4,nt(i),2,.7)}
   else if(a.s==='stab')for(let k=0;k<L;k+=8)for(const z of[2,6])for(let i=0;i<3;i++)N(k+z,nt(i),1.5,.7);
   else if(a.s==='chug')for(let k=0;k<L;k+=2)for(let i=0;i<2;i++)N(k,nt(i*2),1,k%4?.6:1);
   else if(a.s==='root')N(0,base+tr,L);
   else if(a.s==='bass8')for(let k=0;k<L;k+=2)N(k,base+tr+(k%8===6?q[2]:0),2,k%4?.75:1);
   else if(a.s==='walk')for(let k=0;k<L;k+=4)N(k,base+tr+[0,q[2],12,q[2]][(k/4)%4],3.4);
   else if(a.s==='gallop')for(let k=0;k<L;k+=4){N(k,base+tr+(k%8?q[2]-(q[2]>6&&r>5?12:0):0),2);N(k+2,base+tr,1,.6);N(k+3,base+tr,1,.7)}}
  if(S.dr){for(const[k,pat,v]of S.dr)for(let t=0;t<len;t++){const c=pat[t%pat.length];if(c!=='.')add(t,(at,o)=>this.drum(k,at,(v||.5)*(c==='X'?1.3:c==='-'?.5:1),o))}}
  E.sort((a,b)=>a[0]-b[0]);return{E,len:len*s}},
 play(name,force){if(!this.ctx){this.want=name;return}if(this.cur===name&&!force)return;this.cur=name;const S=SONGS[name];this.bus&&this.fadeOut(this.bus,.5);if(!S){this.ev=null;return}
  if(!S._c)S._c=this.compile(S);this.ev=S._c.E;this.len=S._c.len;this.idx=0;this.loop=0;const g=this.ctx.createGain();g.gain.value=S.v||1;g.connect(this.mus);this.bus=g;this.t0=this.ctx.currentTime+.12},
 stop(){this.play('')},
 fadeOut(b,d){const t=this.ctx.currentTime;b.gain.setTargetAtTime(0,t,d/3);setTimeout(()=>b.disconnect(),d*1000+400)},
 tick(){const c=this.ctx;if(!c||!this.ev||!this.ev.length||c.state!=='running')return;const lim=c.currentTime+.16;let n=0;
  while(n++<200){const e=this.ev[this.idx],t=this.t0+this.loop*this.len+e[0];if(t>lim)break;if(t>c.currentTime-.08)e[1](Math.max(t,c.currentTime),this.bus);if(++this.idx>=this.ev.length){this.idx=0;this.loop++}}
  if(this.duckT>0){this.duckT--;if(this.duckT===0)this.mus.gain.setTargetAtTime(1,c.currentTime,.25)}},
 jingle(name){if(!this.ctx)return;const J=JING[name],s=60/J.bpm/4,t=this.ctx.currentTime+.03;let mx=0;for(const p of J.p){const q=this.parse(p.n);mx=Math.max(mx,q.len*s);for(const[a,m,L]of q.n)this.voice(p.i,m,t+a*s,L*s*.95,p.v,this.sfx,.3)}this.mus.gain.setTargetAtTime(.04,t,.03);this.duckT=Math.ceil((mx+.1)*60)},
 // ---- effects ----
 sw(ty,a,b,d,v,dl=0){const c=this.ctx,t=c.currentTime+dl,o=c.createOscillator(),g=c.createGain();if(this.w[ty])o.setPeriodicWave(this.w[ty]);else o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,b),t+d);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.setTargetAtTime(0,t+d*.6,d*.18);o.connect(g);g.connect(this.sfx);o.start(t);o.stop(t+d*2)},
 nz(f0,f1,d,v,ty='bandpass',q=1,dl=0){const c=this.ctx,t=c.currentTime+dl,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.noise;s.loop=true;b.type=ty;b.Q.value=q;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.setTargetAtTime(0,t+d*.55,d*.2);s.connect(b);b.connect(g);g.connect(this.sfx);s.start(t,Math.random()*.6);s.stop(t+d*2)},
 last:{},
 fx(n){if(!this.ctx||this.ctx.state!=='running')return;const t=this.ctx.currentTime;if(this.last[n]&&t-this.last[n]<.035)return;this.last[n]=t;const f=FX[n];if(f)f(this)}
};
const FX={
 swing:s=>s.nz(1500,4200,.11,.34,'bandpass',1.4),swing2:s=>s.nz(1900,5200,.1,.34,'bandpass',1.4),swing3:s=>{s.nz(900,3600,.18,.45,'bandpass',1.2);s.sw('triangle',300,700,.12,.1)},
 charge:s=>s.sw('p25',500,1100,.16,.1),wind:s=>{s.nz(900,500,.12,.16,'bandpass',2);s.sw('triangle',500,320,.1,.08)},spin:s=>{s.nz(700,5000,.32,.5,'bandpass',1);s.sw('triangle',400,1300,.25,.14)},
 hit:s=>{s.nz(900,300,.09,.5,'lowpass');s.sw('square',320,90,.1,.2)},crit:s=>{s.nz(2200,400,.14,.55,'lowpass');s.sw('square',520,80,.16,.25)},clink:s=>{s.sw('square',2100,1700,.06,.13);s.sw('triangle',3300,2900,.12,.14)},
 die:s=>{s.sw('p25',600,70,.24,.22);s.nz(1800,300,.26,.35,'lowpass')},hurt:s=>{s.sw('sawtooth',420,130,.2,.22);s.nz(700,200,.12,.3,'lowpass')},
 jump:s=>s.sw('p25',260,620,.14,.14),land:s=>s.nz(500,160,.06,.25,'lowpass'),roll:s=>s.nz(500,1300,.2,.22),step:s=>s.nz(900,600,.03,.05),
 coin:s=>{s.sw('p25',1180,1180,.05,.12);s.sw('p25',1570,1570,.12,.12,.05)},heart:s=>{s.sw('triangle',880,1320,.1,.22);s.sw('triangle',1320,1760,.12,.18,.08)},xp:s=>s.sw('sine',1400,2000,.05,.08),
 text:s=>{const v=G.dlg&&G.dlg.vp||620;s.sw(v>930?'square':'p12',v*(.94+Math.random()*.16),v*.95,.025,v>930?.03:.045)},sel:s=>s.sw('p25',700,900,.04,.1),ok:s=>{s.sw('p25',800,800,.05,.12);s.sw('p25',1200,1200,.08,.12,.05)},no:s=>s.sw('square',190,140,.14,.13),open:s=>{s.nz(400,900,.14,.18);s.sw('triangle',240,420,.14,.18)},
 cut:s=>s.nz(3500,1800,.07,.24,'bandpass',.8),smash:s=>{s.nz(2600,500,.16,.4,'bandpass',.7);s.sw('square',240,70,.07,.12)},lift:s=>s.sw('triangle',180,360,.1,.2),throw:s=>s.nz(700,2200,.12,.24),push:s=>s.nz(260,200,.22,.3,'lowpass'),
 boom:s=>{s.nz(1400,60,.55,1,'lowpass');s.sw('sine',140,30,.5,.8)},fuse:s=>s.nz(5200,6800,.08,.07,'highpass'),
 gust:s=>{s.nz(400,2600,.34,.5,'bandpass',.7);s.nz(1200,4200,.3,.2,'bandpass',2)},ember:s=>{s.nz(900,240,.3,.5,'lowpass');s.sw('sawtooth',420,120,.2,.12)},burn:s=>s.nz(1800,700,.25,.2),frost:s=>{for(let i=0;i<4;i++)s.sw('sine',1700+i*420,1900+i*460,.09,.11,i*.035);s.nz(6000,9000,.2,.13,'highpass')},shatter:s=>{for(let i=0;i<5;i++)s.sw('triangle',2600-i*230,1700,.05,.12,i*.02);s.nz(5000,2500,.18,.3,'highpass')},zap:s=>{s.nz(3000,900,.18,.4,'bandpass',.5);s.sw('sawtooth',1500,110,.16,.24);s.sw('square',900,70,.12,.14,.05)},
 hook:s=>{s.nz(2500,5000,.08,.2);s.sw('p25',500,1500,.14,.1)},latch:s=>s.sw('square',1300,800,.05,.15),slam:s=>{s.nz(700,80,.3,.8,'lowpass');s.sw('sine',120,38,.3,.7);s.sw('triangle',900,700,.18,.12)},ring:s=>s.nz(1600,2600,.09,.12,'bandpass',4),
 door:s=>{s.nz(300,120,.3,.5,'lowpass');s.sw('square',90,60,.2,.14)},unlock:s=>{s.sw('square',900,900,.04,.13);s.sw('square',1300,1300,.06,.13,.08);s.nz(400,150,.25,.35,'lowpass',1,.14)},switch:s=>{s.sw('square',420,300,.06,.17);s.sw('triangle',840,840,.1,.14,.06)},
 splash:s=>{s.nz(1500,500,.3,.4,'bandpass',.6);s.sw('sine',500,160,.18,.15)},fall:s=>s.sw('p25',900,90,.55,.16),tele:s=>{s.sw('sine',300,1800,.3,.18);s.sw('sine',450,2400,.3,.12,.05)},whistle:s=>{s.sw('sine',1300,1900,.12,.2);s.sw('sine',1900,1500,.3,.2,.14)},neigh:s=>{for(let i=0;i<6;i++)s.sw('sawtooth',900-i*70+(i%2)*160,820-i*70,.07,.1,i*.06)},hoof:s=>s.nz(420,200,.04,.2,'lowpass'),
 roar:s=>{s.sw('sawtooth',150,58,.7,.4);s.nz(500,140,.7,.6,'lowpass')},parry:s=>{s.sw('triangle',2400,2500,.25,.2);s.sw('square',1200,1250,.08,.13)},squawk:s=>{s.sw('sawtooth',760,980,.07,.09);s.sw('sawtooth',980,520,.12,.09,.07)},honk:s=>{s.sw('sawtooth',420,300,.12,.15)},alert:s=>{s.sw('p25',900,1300,.06,.12)},thunder:s=>{s.nz(2600,70,.9,.9,'lowpass')},bounce:s=>s.sw('triangle',300,520,.07,.15)
};
const JING={
 item:{bpm:150,p:[{i:'brass',v:.5,n:'g4:2 b4 d5 g5:3 f#5:1 g5:8'},{i:'brass',v:.34,n:'d4:2 g4 b4 d5:3 d5:1 d5:8'},{i:'bell',v:.3,n:'-:8 g5:2 b5 d6 g6'}]},
 small:{bpm:170,p:[{i:'bell',v:.5,n:'e5:2 g5 c6 e6:6'},{i:'harp',v:.4,n:'c5:2 e5 g5 c6:6'}]},
 secret:{bpm:180,p:[{i:'bell',v:.45,n:'a4:2 c#5 e5 g#5 b5 c#6:6'}]},
 level:{bpm:160,p:[{i:'lead',v:.5,n:'c5:2 e5 g5 c6 -:1 bb5:1 c6:8'},{i:'brass',v:.36,n:'e4:2 g4 c5 e5 -:1 d5:1 e5:8'},{i:'bass',v:.5,n:'c3:8 -:2 c3:8'}]},
 shard:{bpm:112,p:[{i:'brass',v:.5,n:'d4:4 a4:4 d5:6 e5:2 f#5:4 e5:2 f#5:2 a5:16'},{i:'string',v:.6,n:'f#4:8 a4:8 b4:8 d5:16'},{i:'bell',v:.3,n:'-:24 d6:2 a6 f#6 d7 a6 d7:6'},{i:'bass',v:.5,n:'d3:8 f#3:8 g3:8 d3:16'}]},
 dead:{bpm:80,p:[{i:'flute',v:.5,n:'e5:3 d5:1 c5:4 b4:4 a4:12'},{i:'string',v:.5,n:'c4:8 e4:4 c4:12'}]},
 win:{bpm:150,p:[{i:'brass',v:.5,n:'g4:3 g4:1 c5:4 e5:4 d5:2 e5:2 g5:12'},{i:'brass',v:.34,n:'e4:3 e4:1 g4:4 c5:4 b4:2 b4:2 c5:12'},{i:'bass',v:.5,n:'c3:8 g3:8 c3:12'}]},
 post:{bpm:180,p:[{i:'lead',v:.4,n:'c5:2 g5 e5 c6:4'}]}
};
