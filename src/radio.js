/* Openfield radio: calm sounds made right here in the browser with Web Audio.
   No sound files and nothing fetched, so there's nothing to license and nothing to download.
   Every station is a little generative piece: noise shaped into rain, waves or wind,
   with drops, birds or piano notes scheduled a moment ahead, so it never loops the same way. */
export const STATIONS=[['rain','Soft rain'],['waves','Slow waves'],['meadow','Meadow birds'],['piano','Quiet piano']];

export function makeRadio(actx){
 let ac,out,verb,B,cur=null,timer=0;
 const R=Math.random,rr=(a,b)=>a+R()*(b-a),pick=a=>a[Math.floor(R()*a.length)];

 /* noise, made once: stereo, a few seconds long, with the end faded into the start so the loop has no seam */
 function noise(kind,sec){
  const L=Math.round(ac.sampleRate*sec),F=Math.round(ac.sampleRate*.5),b=ac.createBuffer(2,L,ac.sampleRate);
  for(let c=0;c<2;c++){const x=new Float32Array(L+F);let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0,br=0,pk=0;
   for(let i=0;i<L+F;i++){const w=R()*2-1;let v;
    if(kind=='brown'){br=(br+.02*w)/1.02;v=br*3.5}
    else if(kind=='pink'){b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.969*b2+w*.153852;b3=.8665*b3+w*.3104856;b4=.55*b4+w*.5329522;b5=-.7616*b5-w*.016898;v=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.11;b6=w*.115926}
    else v=w;x[i]=v}
   for(let i=0;i<F;i++){const k=i/F;x[i]=x[i]*k+x[L+i]*(1-k)}
   for(let i=0;i<L;i++)pk=Math.max(pk,Math.abs(x[i]));const d=b.getChannelData(c);for(let i=0;i<L;i++)d[i]=x[i]/pk*.9}
  return b}
 /* a soft room: decaying noise that darkens as it fades */
 function room(sec){const n=Math.round(ac.sampleRate*sec),b=ac.createBuffer(2,n,ac.sampleRate);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);let lp=0;for(let i=0;i<n;i++){const t=i/n,a=.5-.42*t;lp+=(R()*2-1-lp)*a;d[i]=lp*Math.pow(1-t,2.2)*Math.exp(-t*2)}}
  return b}
 function setup(){
  ac=actx();if(B)return;
  out=ac.createGain();out.gain.value=.8;
  /* a gentle limiter, so nothing ever jumps out */
  const lim=ac.createDynamicsCompressor();lim.threshold.value=-14;lim.knee.value=12;lim.ratio.value=4;lim.attack.value=.01;lim.release.value=.4;
  out.connect(lim).connect(ac.destination);
  verb=ac.createConvolver();verb.buffer=room(3.4);const vg=ac.createGain();vg.gain.value=.9;verb.connect(vg).connect(out);
  B={brown:noise('brown',9),pink:noise('pink',8),white:noise('white',1)}}

 /* small helpers that make nodes on the current context */
 const G=v=>{const g=ac.createGain();g.gain.value=v;return g};
 const F=(type,f,q=.7)=>{const n=ac.createBiquadFilter();n.type=type;n.frequency.value=f;n.Q.value=q;return n};
 const P=v=>{if(!ac.createStereoPanner)return G(1);const p=ac.createStereoPanner();p.pan.value=v;return p};
 function loop(st,buf){const s=ac.createBufferSource();s.buffer=buf;s.loop=true;s.start(ac.currentTime,R()*buf.duration);st.srcs.push(s);return s}
 /* drift a param toward new values now and then, so the bed breathes */
 function drift(st,param,lo,hi,every,tc){st.drifts.push({param,lo,hi,every,tc,next:0})}

 const BUILD={
  rain(st){
   loop(st,B.pink).connect(F('highpass',420,.5)).connect(F('lowpass',5200,.5)).connect(st.g1=G(.26)).connect(st.in);
   loop(st,B.brown).connect(F('lowpass',340,.6)).connect(G(.42)).connect(st.in);
   drift(st,st.g1.gain,.18,.32,[3,7],1.8);
   st.wet.gain.value=.18;st.next={drop:0,plink:0};
   st.tick=(t0,t1)=>{
    while(st.next.drop<t1){const t=Math.max(t0,st.next.drop);drop(st,t);st.next.drop=t+(-Math.log(1-R()))/16}
    while(st.next.plink<t1){const t=Math.max(t0,st.next.plink)+rr(0,.3);plink(st,t);st.next.plink=t+rr(.6,2.6)}}},
  waves(st){
   const lp=F('lowpass',300,.5),g=G(.12);loop(st,B.brown).connect(lp).connect(g).connect(st.in);
   const hl=F('lowpass',6500,.5),wg=G(.02);loop(st,B.pink).connect(F('highpass',1300,.5)).connect(hl).connect(wg).connect(st.in);
   loop(st,B.brown).connect(F('lowpass',160,.5)).connect(G(.22)).connect(st.in);
   st.wet.gain.value=.22;st.next={wave:0};
   st.tick=(t0,t1)=>{while(st.next.wave<t1){const t=Math.max(t0,st.next.wave)+.05,s=rr(.7,1),up=rr(1.6,2.6);
    g.gain.setTargetAtTime(.75*s,t,up/2.6);lp.frequency.setTargetAtTime(700+700*s,t,up/2.4);
    g.gain.setTargetAtTime(.1,t+up,rr(1.8,2.6));lp.frequency.setTargetAtTime(280,t+up,2.4);
    wg.gain.setTargetAtTime(.32*s,t+up*.8,.5);wg.gain.setTargetAtTime(.02,t+up*.8+.9,rr(1.4,2.2));
    st.next.wave=t+rr(7,11)}}},
  meadow(st){
   const bp=F('bandpass',420,.6),wg=G(.55);loop(st,B.brown).connect(bp).connect(wg).connect(st.in);
   drift(st,wg.gain,.3,.75,[4,9],2.4);drift(st,bp.frequency,280,620,[5,10],3);
   const lg=G(.025);loop(st,B.pink).connect(F('highpass',2800,.5)).connect(lg).connect(st.in);drift(st,lg.gain,.008,.04,[3,6],1.5);
   st.wet.gain.value=.5;
   /* three birds, each with its own song, place in the field and voice */
   st.birds=[0,1,2].map(i=>({kind:i,pan:rr(-.8,.8)*(i==1?.5:1),vol:rr(.035,.06)*(i==2?.8:1),f:i==1?rr(3800,4600):rr(2300,3300),
    song:[...Array(2+Math.floor(R()*3))].map(()=>({r:pick([1,1.12,1.26,.9,1.33]),d:rr(.11,.22),up:R()<.6}))}));
   st.next={bird:.6};
   st.tick=(t0,t1)=>{while(st.next.bird<t1){const t=Math.max(t0,st.next.bird);sing(st,pick(st.birds),t);st.next.bird=t+rr(2.2,7.5)}}},
  piano(st){
   /* a quiet open-fifth drone on G, the key the bloom plucks already use */
   const dl=F('lowpass',700,.5),dg=G(0);dl.connect(dg).connect(st.in);
   [[98,-3],[98,3],[146.83,0],[196,-2],[196,2]].forEach(([f,c],i)=>{const o=ac.createOscillator();o.frequency.value=f;o.detune.value=c;const g=G(i>2?.18:.3);o.connect(g).connect(dl);o.start();st.srcs.push(o)});
   dg.gain.setTargetAtTime(.05,ac.currentTime,3);drift(st,dg.gain,.03,.06,[6,12],4);
   st.lp=F('lowpass',3000,.5);st.lp.connect(st.in);st.wet.gain.value=.55;
   const SC=[196,246.94,293.66,329.63,392,440,493.88,587.33,659.25];
   st.at=4;st.next={note:.4};
   st.tick=(t0,t1)=>{while(st.next.note<t1){const t=Math.max(t0,st.next.note);
    st.at=Math.max(0,Math.min(SC.length-1,st.at+pick([-2,-1,-1,1,1,2,0])));const v=rr(.55,.9);key(st,SC[st.at],t,v);
    const r=R();if(r<.22)key(st,SC[Math.max(0,st.at-2)],t+rr(0,.04),v*.6);
    else if(r<.3){key(st,SC[Math.min(SC.length-1,st.at+2)],t+.34,v*.7);key(st,SC[Math.min(SC.length-1,st.at+4)],t+.68,v*.55)}
    st.next.note=t+rr(1.7,4.2)}}}};

 /* one rain drop: a breath of filtered noise somewhere in the stereo field */
 function drop(st,t){const s=ac.createBufferSource();s.buffer=B.white;const f=F('bandpass',rr(1600,6500),rr(1.5,5)),g=G(0),p=P(rr(-.9,.9)),a=rr(.04,.16),d=rr(.015,.05);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a,t+.002);g.gain.setTargetAtTime(0,t+.003,d);
  s.connect(f).connect(g).connect(p).connect(st.in);s.start(t,R()*.8,.25)}
 /* now and then a bigger drop on a leaf: a tiny rising tone */
 function plink(st,t){const o=ac.createOscillator(),g=G(0),p=P(rr(-.7,.7)),f=rr(1400,2800);o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*1.5,t+.05);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(rr(.012,.03),t+.003);g.gain.setTargetAtTime(0,t+.004,.025);o.connect(g).connect(p).connect(st.in);o.start(t);o.stop(t+.25)}
 /* a bird sings its song, a little differently each time */
 function sing(st,b,t){const p=P(b.pan+rr(-.1,.1));p.connect(st.in);const o=ac.createOscillator(),g=G(0);o.connect(g).connect(p);const v=b.vol*rr(.7,1.1);let x=t;
  if(b.kind==1){/* a quick trill */const n=8+Math.floor(R()*8),gap=rr(.055,.07);for(let i=0;i<n;i++){const f=b.f*rr(.98,1.02)*(1-i*.006);o.frequency.setValueAtTime(f,x);o.frequency.exponentialRampToValueAtTime(f*.82,x+.035);
    g.gain.setValueAtTime(0,x);g.gain.linearRampToValueAtTime(v*(i<2?.6:1),x+.006);g.gain.linearRampToValueAtTime(0,x+.038);x+=gap}}
  else{for(const n of b.song){const f=b.f*n.r*rr(.98,1.02),e=n.up?1.22:.8;o.frequency.setValueAtTime(f,x);o.frequency.exponentialRampToValueAtTime(f*e,x+n.d);
    if(b.kind==2){/* a warbler: a little wobble on each note */const m=ac.createOscillator(),mg=G(f*.05);m.frequency.value=rr(22,32);m.connect(mg).connect(o.frequency);m.start(x);m.stop(x+n.d)}
    g.gain.setValueAtTime(0,x);g.gain.linearRampToValueAtTime(v,x+.02);g.gain.setValueAtTime(v,x+n.d-.03);g.gain.linearRampToValueAtTime(0,x+n.d);x+=n.d+rr(.05,.12)}}
  o.start(t);o.stop(x+.05)}
 /* a soft piano-like note: a few slightly stretched partials, each fading at its own pace */
 function key(st,f,t,v){const A=[1,.42,.22,.1,.05,.025];A.forEach((a,i)=>{const n=i+1,o=ac.createOscillator(),g=G(0);o.frequency.value=f*n*Math.sqrt(1+.0004*n*n);
   const tau=(f<300?3.2:2.4)/(1+.7*i);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a*v*.09,t+.008);g.gain.setTargetAtTime(0,t+.01,tau);
   o.connect(g).connect(st.lp);o.start(t);o.stop(t+tau*6)});
  const s=ac.createBufferSource(),h=G(0);s.buffer=B.white;h.gain.setValueAtTime(v*.012,t);h.gain.setTargetAtTime(0,t+.002,.012);s.connect(F('lowpass',1800,.5)).connect(h).connect(st.lp);s.start(t,R()*.8,.1)}

 function start(k){const st={k,srcs:[],drifts:[],in:G(1),bus:G(0),wet:G(.2),tick:()=>{}};
  st.in.connect(st.bus).connect(out);st.bus.connect(st.wet).connect(verb);
  BUILD[k](st);const t=ac.currentTime;st.bus.gain.setValueAtTime(0,t);st.bus.gain.setTargetAtTime(1,t,.9);return st}
 function end(st){const t=ac.currentTime;st.bus.gain.cancelScheduledValues(t);st.bus.gain.setValueAtTime(st.bus.gain.value,t);st.bus.gain.setTargetAtTime(0,t,.35);
  setTimeout(()=>{st.srcs.forEach(s=>{try{s.stop()}catch(e){}});try{st.bus.disconnect()}catch(e){}},2400)}
 /* look two seconds ahead, so a tab in the background (slow timers) still plays smoothly */
 function run(){const t=ac.currentTime;if(!cur)return;
  for(const d of cur.drifts)if(d.next<=t+2){d.param.setTargetAtTime(rr(d.lo,d.hi),Math.max(t,d.next),d.tc);d.next=Math.max(t,d.next)+rr(...d.every)}
  cur.tick(t+.05,t+2)}

 return{
  get on(){return cur&&cur.k},
  play(k){if(!BUILD[k])return;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
   setup();if(ac.state!='running')ac.resume();if(cur&&cur.k==k)return;if(cur)end(cur);
   cur=start(k);const t=ac.currentTime;for(const n in cur.next)cur.next[n]+=t;clearInterval(timer);run();timer=setInterval(run,250)},
  stop(){if(!cur)return;end(cur);cur=null;clearInterval(timer)},
  wake(){if(cur&&ac&&ac.state!='running')ac.resume()}}
}
