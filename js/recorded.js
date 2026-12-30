'use strict';
// ================= A FEW REAL NOISES: animals, weather, crockery and doors, played back as small and crunchy as a cartridge would =================
// Everything musical, and every bleep, is still made here. Options > Sound effects switches these off again
{const B={},buf=n=>{if(B[n])return B[n];const s=atob(SMP.d[n]),N=s.length,b=Snd.ctx.createBuffer(1,N*2,SMP.sr*2),d=b.getChannelData(0);for(let i=0;i<N;i++)d[i*2]=d[i*2+1]=(s.charCodeAt(i)-128)/128;return B[n]=b};
const say_=(n,v,r=1,dl=0)=>{const c=Snd.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=buf(n);s.playbackRate.value=r;g.gain.value=v;s.connect(g);g.connect(Snd.sfx);s.start(c.currentTime+dl)};
const one=(...a)=>a[fl(Math.random()*a.length)],wob=(r,q=.05)=>r*(1-q+Math.random()*q*2);
// which noise, how loud, how fast. synth: how much of the old sound stays underneath
const REC={
 neigh:()=>say_('neigh',VOL.neigh,wob(1,.04)),woof:()=>say_(one('woof1','woof2'),VOL.woof,wob(1.12)),bark:()=>{say_('woof1',VOL.bark,1);say_('woof1',VOL.bark*.8,.97,.27)},
 baa:()=>say_(one('baa1','baa2'),VOL.baa,wob(1.05)),ewe:()=>say_('baa2',VOL.ewe,.62),squawk:()=>say_(one('cluck1','cluck2'),VOL.squawk,wob(1.08)),cock:()=>say_('crow_',VOL.cock,1),caw:()=>say_('caw',VOL.caw,wob(1)),
 honk:()=>{const r=wob(.8,.06);say_('quack',VOL.honk,r)},oink:()=>say_('oink',VOL.oink,wob(1.05)),howl:()=>say_('howl',VOL.howl,1),
 thunder:()=>say_('thunder',VOL.thunder,wob(1,.1)),thunderA:()=>say_('thunder',VOL.thunderA,.8),splash:()=>say_(one('splash1','splash2'),VOL.splash,wob(1)),
 smash:()=>say_(one('pot1','pot2','pot3'),VOL.smash,wob(1.08)),door:()=>say_(one('door1','door2'),VOL.door,.95),open:()=>say_('creak',VOL.open,1.15),unlock:()=>{say_('latch',VOL.unlock,1);say_('door1',VOL.unlock*.7,1.1,.16)},
 clink:()=>say_(one('clang1','clang2'),VOL.clink,wob(1.15)),roar:()=>say_(one('roar1','roar2'),VOL.roar,wob(.92)),slam:()=>say_('slam',VOL.slam,wob(.95)),boom:()=>say_('boom',VOL.boom,wob(1)),
 pencil:()=>say_('pencil',VOL.pencil,1),gull:()=>say_('gull',VOL.gull,wob(1)),croak:()=>say_('frog',VOL.croak,wob(1.1,.12))};
// the loud, blunt ones keep some of the synth: it is what gives them their punch on a phone
const UNDER={slam:.75,boom:.75,smash:.4,clink:.5,splash:.4,thunder:.5,roar:.4};
const VOL={neigh:.16,woof:.17,bark:.045,baa:.28,ewe:.75,squawk:.16,cock:.16,caw:.13,honk:.24,oink:.2,howl:.34,thunder:.48,thunderA:.06,splash:.42,smash:.28,door:.28,open:.32,unlock:.3,clink:.26,roar:.62,slam:.9,boom:.9,pencil:.035,gull:.05,croak:.075};
// what stands in for the new ones when recordings are off
const OLD={woof:'bark',baa:'honk',ewe:'roar',cock:'squawk',caw:'squawk',oink:'alert',howl:'roar'};for(const k in OLD)if(!FX[k])FX[k]=s=>FX0[OLD[k]](s);const FX0=Object.assign({},FX);
for(const k in REC){const f0=FX0[k];FX[k]=s=>{if((Save.opts.rec??1)===0||!Snd.ctx||s!==Snd)return f0(s);if(UNDER[k]&&f0){const g=Snd.ctx.createGain();g.gain.value=UNDER[k];g.connect(Snd.sfx);const q=Object.create(Snd);q.sfx=g;f0(q);setTimeout(()=>g.disconnect(),3000)}REC[k]()}}
globalThis.RECV=VOL;globalThis.RECF=REC;globalThis.FXOLD=FX0;
OPTS.splice(2,0,{n:'Sound effects',v:O=>(O.rec??1)?'Recorded':'Chip',set:O=>{O.rec=(O.rec??1)?0:1;later(1,()=>Snd.fx('neigh'))},d:O=>(O.rec??1)?'Real animals, thunder and crockery.':'Everything made of bleeps, as before.'})}
