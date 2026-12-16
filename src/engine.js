/* Openfield app: the meadow and the floating islands, one engine.
   Skies: Poly Haven (CC0). Everything else is generated geometry. */
import * as T from 'three';
import skyDay from '../tex/day.jpg';import skyMorning from '../tex/morning.jpg';import skyEvening from '../tex/evening.jpg';
export {T};
export const mobile=matchMedia('(max-width:820px)').matches||/Mobi/.test(navigator.userAgent);
export const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const Q=mobile?.45:1;
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lerpN=(a,b,t)=>a+(b-a)*t;const C=h=>new T.Color(h),V=(x,y,z)=>new T.Vector3(x,y,z);
/* ---------- ground: one height function, in JS and GLSL ---------- */
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const pathX=z=>Math.sin(z*.11)*1.5+Math.sin(z*.047)*2;
export function H(x,z,mound){
 if(mound){const a=Math.atan2(z,x),R=2+.13*Math.sin(a*3+1)+.09*Math.sin(a*5+2),d=Math.hypot(x,z)/R;return 1.02*Math.pow(Math.max(0,1-d*d),.72)+.07*Math.sin(x*3.1+1)*Math.cos(z*2.7)*Math.max(0,1-d)}
 const s=Math.abs(x-pathX(z));
 return .55*Math.sin(x*.16+1)*Math.cos(z*.13)+.3*Math.sin(x*.31+z*.21)+ss(6,60,s)*(7+4.5*Math.sin(z*.037+(x>0?1.2:3.6)))+ss(-95,-190,z)*(15+9*Math.sin(x*.026+.8))+ss(-170,-270,z)*(13+12*Math.sin(x*.043+2))}
const GH=`
float pX(float z){return sin(z*.11)*1.5+sin(z*.047)*2.;}
#ifdef MOUND
float H(vec2 p){float a=atan(p.y,p.x),R=2.+.13*sin(a*3.+1.)+.09*sin(a*5.+2.),d=length(p)/R;return 1.02*pow(max(0.,1.-d*d),.72)+.07*sin(p.x*3.1+1.)*cos(p.y*2.7)*max(0.,1.-d);}
#else
float H(vec2 p){float s=abs(p.x-pX(p.y));
 return .55*sin(p.x*.16+1.)*cos(p.y*.13)+.3*sin(p.x*.31+p.y*.21)+smoothstep(6.,60.,s)*(7.+4.5*sin(p.y*.037+(p.x>0.?1.2:3.6)))+(1.-smoothstep(-190.,-95.,p.y))*(15.+9.*sin(p.x*.026+.8))+(1.-smoothstep(-270.,-170.,p.y))*(13.+12.*sin(p.x*.043+2.));}
#endif
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<4;i++){r+=a*ns(p);p=p*2.03+7.1;a*=.5;}return r;}
uniform float uTime,uWind;uniform vec3 uHole;uniform vec3 uSun,uSunC,uSky,uFog;uniform vec4 uTouch[12];uniform float uFogD;
vec2 wind(vec2 p){float g=ns(p*.13-vec2(uTime*.55,uTime*.2));float f=sin(p.x*1.7+p.y*1.3+uTime*2.3)*.12;return vec2(-.85,.25)*(g*g*1.15+f+.06)*uWind;}
vec3 push(vec2 p){vec2 o=vec2(0);float m=0.;for(int i=0;i<12;i++){vec2 d=p-uTouch[i].xz;float r=uTouch[i].y,f=exp(-dot(d,d)/(r*r))*uTouch[i].w;o+=d/(length(d)+.04)*f;m=max(m,f);}return vec3(o,m);}
vec3 fogIt(vec3 c,vec3 w){float d=length(w-cameraPosition),f=1.-exp(-d*d*uFogD*uFogD);vec3 v=normalize(w-cameraPosition);return mix(c,uFog+uSunC*.22*pow(max(dot(v,uSun),0.),5.),f);}
`;
/* ---------- grass ---------- */
function bladeGeo(n,seg,seed,opt={}){const g=new T.InstancedBufferGeometry(),p=[],ix=[];
 for(let i=0;i<=seg;i++){const t=i/seg;if(i==seg)p.push(0,1,0);else p.push(-1,t,0,1,t,0)}
 for(let i=0;i<seg-1;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}ix.push((seg-1)*2,(seg-1)*2+1,seg*2);
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);
 const r=rng(seed),o=new Float32Array(n*2),q=new Float32Array(n*4);let k=0;
 while(k<n){let x=r()*2-1,z=r()*2-1;if(opt.mound){x*=2.2;z*=2.2;const a=Math.atan2(z,x),R=2+.13*Math.sin(a*3+1)+.09*Math.sin(a*5+2);if(Math.hypot(x,z)>R*1.0)continue}
  o[k*2]=x;o[k*2+1]=z;q[k*4]=r();q[k*4+1]=r()*6.283;q[k*4+2]=r();q[k*4+3]=r();k++}
 g.setAttribute('aOff',new T.InstancedBufferAttribute(o,2));g.setAttribute('aR',new T.InstancedBufferAttribute(q,4));g.instanceCount=n;return g}
const grassV=`attribute vec2 aOff;attribute vec4 aR;uniform vec2 uC;uniform float uR,uH,uW,uPaint;uniform vec3 cLo,cMid,cTip,cDry;varying vec3 vW,vCol;varying float vT,vS,vA;
`+GH+`
void main(){float t=position.y;vA=smoothstep(.006,.034,uW);vec2 p=aOff;float k=1.;
#ifndef MOUND
 p=aOff*uR+2.*uR*floor((uC-aOff*uR)/(2.*uR)+.5);vec2 e=abs(p-uC)/uR;k=1.-smoothstep(.72,1.,max(e.x,e.y));
 float tr=abs(p.x-pX(p.y));k*=mix(.28,1.,smoothstep(.16,.62,tr+ns(p*3.)*.2));
#endif
 k*=mix(1.,smoothstep(uHole.z*.8,uHole.z*1.25,length(p-uHole.xy)),step(.001,uHole.z));
 float big=ns(p*.35),h=uH*(.5+.75*aR.x)*(.65+.7*big)*k;
 vec3 root=vec3(p.x,H(p),p.y);vec2 ld=vec2(cos(aR.y),sin(aR.y));vec2 w=wind(p);vec3 ps=push(p);
 vec2 bend=ld*(.22+.55*aR.z)+w*1.1+ps.xy*1.5;
#ifdef MOUND
 bend+=ld*.5;
#endif
float fl=1.-.62*ps.z;
 vec3 up=vec3(0,1,0);
#ifdef MOUND
 float d=length(p)/2.;up=normalize(vec3(p.x*d*d*1.5,1.,p.y*d*d*1.5));bend+=p*pow(d,4.)*.42;
#endif
 float bl=length(bend);bend*=min(1.,1.3/(bl+.001));
 vec3 P=root+up*h*fl*(t-.22*bl*t*t)+vec3(bend.x,0,bend.y)*h*t*t*.75;
#ifdef MOUND
 P.y-=pow(d,5.)*h*.85*t;
#endif
 vec3 vd=normalize(cameraPosition-P);vec3 sd=normalize(mix(vec3(-ld.y,0,ld.x),normalize(cross(vec3(0,1,0),vd)),.72));
 float wd=uW*k*(.6+.8*aR.w)*(1.-.25*t)*(1.+.02*length(cameraPosition-P));
 P+=sd*position.x*wd*step(t,.999);
 vW=P;vT=t;vS=position.x;
 float pat=fbm(p*.22+3.),hv=ns(p*.6+9.);vec3 mid=mix(cMid,cTip,smoothstep(.35,.8,pat)*.5+aR.w*.22);mid=mix(mid,cDry,smoothstep(.62,.95,aR.x*.45+pat*.75)*.65);
 vec3 tip=mix(cTip,cDry,aR.w*.3);
#ifndef MOUND
 float tp=smoothstep(.75,.2,tr);mid=mix(mid,cDry*.85,tp*.7);tip=mix(tip,cDry*1.1,tp*.7);
#endif
 vCol=mix(mix(cLo,mid,vA*.8),mix(mid,tip,t*t),smoothstep(0.,mix(.75,.35,smoothstep(.75,.2,
#ifdef MOUND
1.
#else
tr
#endif
)),t));vCol*=mix(vec3(.74,.9,.86),vec3(1.12,1.04,.84),hv)*(.82+.36*big);
#ifdef MOUND
 vCol*=mix(.8,1.12,clamp(dot(up,uSun)*.8+.3,0.,1.))*mix(1.,.6,smoothstep(.86,1.06,d));
#endif
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
const grassF=`precision highp float;varying vec3 vW,vCol;varying float vT,vS,vA;
`+GH+`
uniform float uShade;
void main(){float t1=clamp(vT,0.,1.);vec3 cc=clamp(vCol,0.,1.3);vec3 v=normalize(vW-cameraPosition);float tr=pow(max(dot(v,normalize(uSun+vec3(0,.05,0))),0.),2.5);
 float cl=smoothstep(.32,.62,fbm(vW.xz*.045+vec2(uTime*.018,0.)));cl=mix(1.,mix(.52,1.,cl),uShade);
 float ao=mix(mix(.2,.72,vA),1.,smoothstep(0.,.8,t1));
 vec3 c=cc*(uSky*(.55+.25*t1)+uSunC*(.62*(.6+.4*t1)+.9*tr*t1)*cl)*ao;
 c+=uSunC*.055*pow(t1,5.)*cl*(1.-clamp(abs(vS),0.,1.));
 gl_FragColor=vec4(fogIt(c,vW),1.);}`;
/* ---------- flowers ----------
 A petal vertex stores how it hinges, so every flower can open from a bud in the shader. */
export const SP={
 cornflower:{h:.5,st:.006,heads:[{n:10,L:.062,W:.036,open:1.05,curl:.5,jag:.5,k:3,in:'#2a3fc4',out:'#6f92ff'},{n:9,L:.032,W:.012,open:.55,curl:.3,in:'#35208a',out:'#6a3fc9'}],cen:['#3b1f7a',.011]},
 poppy:{h:.52,st:.006,seg:[7,7],heads:[{n:2,L:.085,W:.1,open:1.02,curl:-.25,cup:.6,in:'#3a0510',out:'#ff3a1c',r:.004},{n:2,L:.08,W:.095,open:.82,curl:-.3,cup:.6,off:1.57,in:'#3a0510',out:'#ff5a2b',r:.003}],cen:['#26301a',.016],ring:'#1b0d18'},
 daisy:{h:.42,st:.005,seg:[2,5],heads:[{n:19,L:.052,W:.0135,open:1.42,curl:.2,in:'#f3f0e2',out:'#ffffff'}],cen:['#ffb81f',.019]},
 buttercup:{h:.34,st:.004,seg:[5,6],heads:[{n:5,L:.034,W:.036,open:.92,curl:-.15,cup:.5,in:'#ff9d0a',out:'#ffe23a'}],cen:['#e8a800',.009],n:3},
 cosmos:{h:.66,st:.005,seg:[4,6],heads:[{n:8,L:.07,W:.046,open:1.36,curl:.12,jag:.16,k:3,in:'#c2387f',out:'#ffa3cf'}],cen:['#ffb31a',.013]},
 scabious:{h:.6,st:.005,seg:[2,4],heads:[{n:13,L:.044,W:.022,open:1.4,curl:.15,jag:.2,k:2,in:'#6a43b8',out:'#b79cf5'},{n:11,L:.034,W:.018,open:.95,curl:.2,in:'#6a43b8',out:'#c9b2fa',y:.006},{n:8,L:.025,W:.014,open:.45,curl:.2,in:'#7a4fc9',out:'#dccbff',y:.012}],cen:['#8a6ad0',.016]},
 lavender:{h:.56,st:.004,spike:44,L:.03,W:.02,in:'#5a3db0',out:'#a58cf0'},
 forget:{h:.26,st:.003,seg:[3,4],heads:[{n:5,L:.018,W:.017,open:1.35,curl:0,in:'#e8f3ff',out:'#5fb0ff'}],cen:['#ffd94a',.004],n:7},
 tulip:{h:.5,st:.008,seg:[5,7],heads:[{n:3,L:.085,W:.062,open:.34,curl:-.42,cup:.7,in:'#ffb43d',out:'#ff6a5a',r:.012},{n:3,L:.088,W:.058,open:.24,curl:-.3,cup:.7,off:1.05,in:'#ffb43d',out:'#ff8f7a',r:.008}],cen:['#3a2a10',.008]}
};
function flowerGeo(s){const pos=[],aP=[],aQ=[],aC=[],ix=[];let n=0;const r=rng(9);
 const v=(p,P,q,c)=>{pos.push(...p);aP.push(...P);aQ.push(...q);aC.push(c.r,c.g,c.b);return n++};
 const gr=C('#3f6a22'),gl=C('#7fa544');
 const stem=(dx,dz,h0,h1)=>{const S=4,w=s.st;let pr=null;for(let i=0;i<=S;i++){const t=i/S,y=h0+(h1-h0)*t,c=gr.clone().lerp(gl,t);const row=[0,1,2].map(j=>{const a=j*2.094;return v([Math.cos(a)*w*(1-.35*t)+dx*t,y,Math.sin(a)*w*(1-.35*t)+dz*t],[0,0,t,0],[0,0,0,0],c)});if(pr)for(let j=0;j<3;j++){const k=(j+1)%3;ix.push(pr[j],pr[k],row[j],pr[k],row[k],row[j])}pr=row}};
 const leaf=(y,a,L,W)=>{const S=4,ca=Math.cos(a),sa=Math.sin(a);let pr=null;for(let i=0;i<=S;i++){const t=i/S,w=W*Math.sin(Math.PI*Math.min(.98,t*.9+.08)),rr=L*t,yy=y+L*(.75*t-.6*t*t),c=gr.clone().lerp(gl,t*.8);const A=v([ca*rr-sa*w,yy,sa*rr+ca*w],[0,0,t,0],[0,0,0,0],c),B=v([ca*rr+sa*w,yy,sa*rr-ca*w],[0,0,t,0],[0,0,0,0],c);if(pr)ix.push(pr[0],pr[1],A,pr[1],B,A);pr=[A,B]}};
 const petal=(q,az,hx,hy,hz,seg)=>{const[SX,SY]=seg,ci=C(q.in),co=C(q.out),L=q.L*(.93+r()*.14),rows=[];
  for(let i=0;i<=SY;i++){const t=i/SY,row=[];for(let j=0;j<=SX;j++){const u=SX?j/SX*2-1:0;let w=q.W*.5*Math.pow(Math.sin(Math.PI*Math.min(.93,.06+t*.87)),.62)*(.45+.75*t);if(i==SY)w*=.72;
   let tt=t;if(q.jag&&t>.6)tt=t*(1-q.jag*.5*(t-.6)/.4*(.5-.5*Math.cos(u*Math.PI*q.k)));tt*=1-.1*u*u*t;
   const c=ci.clone().lerp(co,Math.pow(ss(.08,.75,t),.8));const sh=.94+.1*Math.sin(u*9+az*3);c.multiplyScalar(sh);
   row.push(v([hx,hy,hz],[1,az,tt,u*w],[L,q.r||.004,q.open,q.curl||0],c));aC[(n-1)*3]=c.r}rows.push(row)}
  for(let i=0;i<SY;i++)for(let j=0;j<SX;j++){const a=rows[i][j],b=rows[i][j+1],c=rows[i+1][j],d=rows[i+1][j+1];ix.push(a,b,c,b,d,c)}};
 const dome=(hx,hy,hz,R,col)=>{const c=C(col),d=c.clone().multiplyScalar(.55),A=3,B=8;let pr=null;for(let i=0;i<=A;i++){const f=i/A*1.5,row=[];for(let j=0;j<B;j++){const a=j/B*6.283;row.push(v([hx,hy,hz],[2,a,f,0],[R,0,0,0],c.clone().lerp(d,f/1.5)))}if(pr)for(let j=0;j<B;j++){const k=(j+1)%B;ix.push(pr[j],row[j],pr[k],pr[k],row[j],row[k])}pr=row}};
 if(s.spike){stem(0,0,0,s.h);for(let i=0;i<s.spike;i++){const t=i/s.spike,a=i*2.4,y=s.h*(.52+.5*t);petal({L:s.L*(1.15-.6*t),W:s.W,open:.95,curl:.3,in:s.in,out:s.out},a,0,y,0,[1,2])}for(let i=0;i<7;i++)leaf(.02+.02*i,i*2.4,.16,.004)}
 else{const N=s.n||1;for(let k=0;k<N;k++){const a=k*2.4+.4,d=N>1?.02+.028*Math.sqrt(k)*(s.h/.26):0,hx=Math.cos(a)*d,hz=Math.sin(a)*d,hy=s.h*(1-.1*(k%3)*(N>1));stem(hx,hz,0,hy);
   s.heads.forEach(q=>{for(let i=0;i<q.n;i++)petal(q,i/q.n*6.283+(q.off||0)+(r()-.5)*.1,hx,hy+(q.y||0),hz,s.seg||[4,6])});dome(hx,hy,hz,s.cen[1],s.cen[0])}
  for(let i=0;i<4;i++)leaf(.015+.06*i,i*2.2,s.h*.34,.011)}
 const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('aP',new T.Float32BufferAttribute(aP,4));g.setAttribute('aQ',new T.Float32BufferAttribute(aQ,4));g.setAttribute('aC',new T.Float32BufferAttribute(aC,3));g.setIndex(ix);return g}
const flowerV=`attribute vec4 aP,aQ,iA;attribute vec3 aC,iPos;attribute vec2 iT;uniform float uBig;varying vec3 vW,vN,vCol;varying vec3 vK;
`+GH+`
float back(float x){x=clamp(x,0.,1.);float c=1.9,y=x-1.;return 1.+(c+1.)*y*y*y+c*y*y;}
void main(){float g=clamp((uTime-iT.x)/1.9,0.,1.)*(1.-clamp((uTime-iT.y)/.9,0.,1.));
 if(g<=0.){gl_Position=vec4(2,2,2,1);return;}
 float sg=back(g/.62),o=back((g-.34)/.66);vec3 hd=vec3(0),p,n=vec3(0,1,0);
 if(aP.x<.5){if(uBig>2.){gl_Position=vec4(2,2,2,1);return;}p=position*vec3(1,sg,1);n=normalize(vec3(position.x,.4,position.z)+.001);}
 else{hd=position*vec3(1,sg,1);
  if(aP.x<1.5){float az=aP.y,t=aP.z,a0=mix(.1,aQ.z,o),a=a0+aQ.w*t*o,am=a0+aQ.w*t*.5*o,L=aQ.x*mix(.35,1.,o);vec3 rd=vec3(cos(az),0,sin(az)),tg=vec3(-sin(az),0,cos(az));
   p=rd*(aQ.y+L*t*sin(am))+vec3(0,L*t*cos(am),0)+tg*aP.w*mix(.3,1.,o);n=-rd*cos(a)+vec3(0,sin(a),0);p+=n*aP.w*aP.w*5.;n=normalize(n+tg*aP.w*-9.);}
  else{float f=aP.z;n=vec3(cos(aP.y)*sin(f),cos(f),sin(aP.y)*sin(f));p=n*vec3(1,.62,1)*aQ.x*min(1.,o+.2);}
  float ti=iA.w*(.35+.65*o),c=cos(ti),s=sin(ti);p.yz=mat2(c,s,-s,c)*p.yz;n.yz=mat2(c,s,-s,c)*n.yz;p+=hd;}
 float cy=cos(iA.x),sy=sin(iA.x);
 /* yaw only the stem: heads keep facing the viewer */
 if(aP.x<.5){p.xz=mat2(cy,sy,-sy,cy)*p.xz;}else{vec3 q=p-hd;hd.xz=mat2(cy,sy,-sy,cy)*hd.xz;float y2=iA.x*.35-1.1;
#ifdef MOUND
 y2=y2*.6+atan(-iPos.x,iPos.z);
#endif
float c2=cos(y2),s2=sin(y2);q.xz=mat2(c2,s2,-s2,c2)*q.xz;n.xz=mat2(c2,s2,-s2,c2)*n.xz;p=q+hd;}
 p*=iA.y*uBig;float y=p.y;vec2 w=wind(iPos.xz)*.42+push(iPos.xz).xy*.7;p.xz+=w*y*y*1.6/max(iA.y,.3);p.y-=dot(w,w)*y*.25;
#ifdef MOUND
 vec2 m=iPos.xz;p.xz+=m*y*.28;
#endif
 vW=p+iPos;vN=n;vK=vec3(aP.x,aP.z,aP.w*60.);
 vCol=aC;if(aP.x>.5&&aP.x<1.5){float hu=iA.z;vCol=mix(vCol,vCol.gbr,hu*.1)*(1.+hu*.22);}
 gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`;
const flowerF=`precision highp float;varying vec3 vW,vN,vCol,vK;uniform float uPaint;
`+GH+`
void main(){vec3 v=normalize(vW-cameraPosition),n=normalize(vN);if(dot(n,v)>0.)n=-n;
 float nl=dot(n,uSun),d=max(nl*.65+.35,0.),tr=max(-nl,0.)*.75+pow(max(dot(v,uSun),0.),3.)*.8;vec3 c=clamp(vCol,0.,1.4);
 if(vK.x>.5&&vK.x<1.5){c*=.97+.055*sin(vK.z*14.+sin(vK.y*7.)*1.5)*smoothstep(.05,.5,vK.y);c*=mix(.62,1.,smoothstep(0.,.3,vK.y));
  float rim=pow(1.-abs(dot(n,v)),3.);c=c*(uSky*.72+uSunC*(d*.86+tr*.62))+uSunC*rim*.07;}
 else if(vK.x>1.5){c*=.75+.5*step(.45,fract(sin(dot(floor(vW.xz*900.),vec2(12.9,78.2)))*43758.));c*=uSky*.6+uSunC*d;}
 else c*=(uSky*.55+uSunC*(d*.6+tr*.5))*mix(.4,1.,clamp(vK.y,0.,1.));
 gl_FragColor=vec4(fogIt(c,vW),1.);}`;
/* ---------- terrain ---------- */
const terrV=`varying vec3 vW,vN;`+GH+`void main(){vec3 p=position;p.y=H(p.xz)-.02;float e=.6;vN=normalize(vec3(H(p.xz-vec2(e,0))-H(p.xz+vec2(e,0)),2.*e,H(p.xz-vec2(0,e))-H(p.xz+vec2(0,e))));vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const terrF=`precision highp float;varying vec3 vW,vN;uniform vec3 cLo,cMid,cTip,cDry,cA,cB,cE,cD;uniform float uBloom,uPaint,uShade;`+GH+`
void main(){float d=length(vW-cameraPosition);vec2 p=vW.xz;float pat=fbm(p*.22+3.),f=fbm(p*vec2(2.2,5.));
 vec3 g=mix(cMid,cTip,smoothstep(.3,.8,pat)*.55+f*.35);g=mix(g,cDry,smoothstep(.55,.9,pat+f*.3)*.5);g*=.62+.55*f;
 float tr=abs(p.x-pX(p.y));g=mix(g*mix(vec3(1),vec3(1.1,.95,.75),.5),g,smoothstep(.1,.7,tr));
 g=mix(cLo*.75,g,smoothstep(5.,26.,d));
 /* far drifts of flowers follow the day's progress */
 float b1=smoothstep(.5,.72,fbm(p*.05+11.)),b2=smoothstep(.52,.74,fbm(p*.06+31.)),b3=smoothstep(.55,.74,fbm(p*.045+57.)),sp=mix(smoothstep(.5,.8,ns(p*vec2(5.,9.))),.75,uPaint);
 float k=uBloom*smoothstep(12.,34.,d)*sp;g=mix(g,cA,b1*k*.9);g=mix(g,cB,b2*k*.85);g=mix(g,cE,b3*k*.8);
 if(uPaint>.5){float s=fbm(vec2(p.x*.02+p.y*.05,p.y*.02)*1.6+vW.y*.16);g=mix(g,cD,smoothstep(.5,.56,s)*.75*smoothstep(20.,60.,d));g=mix(g,cB,smoothstep(.36,.3,s)*.55*smoothstep(20.,60.,d)*(.3+.7*uBloom));}
 float cl=smoothstep(.32,.62,fbm(p*.045+vec2(uTime*.018,0.)));cl=mix(1.,mix(.52,1.,cl),uShade);
 float nl=max(dot(normalize(vN),uSun),0.);vec3 c=g*(uSky*.72+uSunC*(.25+nl*.85)*cl);
 gl_FragColor=vec4(fogIt(c,vW),1.);}`;
/* ---------- sky ---------- */
const skyF=`precision highp float;varying vec3 vD;uniform sampler2D tA,tB,tC;uniform vec3 uMix,uTop,uMidS,uBot,uCl;uniform float uPaint,uLift,uGrey,uYaw,uSea;`+GH+`
vec3 S(sampler2D t,vec2 u){return texture2D(t,u).rgb;}
void main(){vec3 d=normalize(vD);float az=mod(atan(d.x,-d.z)+uYaw+3.14159,6.28318)-3.14159,el=asin(clamp(d.y,-1.,1.));vec3 c;
 if(uPaint<.5){vec2 u=vec2(clamp(az/2.618+.5,.001,.999),clamp((el*57.2958+2.)/58.,.005,.995));c=S(tA,u)*uMix.x+S(tB,u)*uMix.y+S(tC,u)*uMix.z;c*=uLift;
  float l=dot(c,vec3(.3,.5,.2));c=mix(c,vec3(l*.85+.12)*uFog*1.25,uGrey);c=mix(c,uFog,smoothstep(.12,-.02,el)*.55);}
 else{c=mix(uBot,uMidS,smoothstep(-.02,.2,el));c=mix(c,uTop,smoothstep(.14,.6,el));vec2 q=vec2(az*1.7,el*4.2);float f=fbm(q*1.25+vec2(uTime*.012,0.)+fbm(q*2.)*.9);float g=fbm(q*1.25+vec2(.1,-.22)+vec2(uTime*.012,0.)+fbm(q*2.)*.9);
  float m=smoothstep(.4,.52,f);c=mix(c,mix(uCl*.82+uTop*.1,uCl*1.12,smoothstep(-.08,.12,f-g)),m*smoothstep(-.02,.1,el));
  float sn=smoothstep(.992,.994,dot(d,normalize(vec3(uSun.x*.62,uSun.y*.6,uSun.z))));c=mix(c,vec3(1.1,.93,.62),sn);}
 if(uSea>.5){vec2 e=vec2(sin(az),-cos(az))*cos(el);vec2 q=e/(abs(d.y)+.07);float f=fbm(q*.55+vec2(uTime*.012,0.)+fbm(q*1.1)*.7),g=fbm(q*.55+vec2(.12,-.1)+vec2(uTime*.012,0.)+fbm(q*1.1)*.7);vec3 sea=mix(uFog*vec3(.62,.74,.92),uFog*1.12+.04,smoothstep(.3,.62,f)+clamp((f-g)*1.6,-.25,.3));c=mix(c,mix(sea,uFog*1.08,smoothstep(.2,.02,-el)),smoothstep(.015,-.05,el));}
 c+=uSunC*.16*pow(max(dot(d,uSun),0.),14.);
 gl_FragColor=vec4(c,1.);}`;
/* ---------- one cloud you can hold ---------- */
function noise3(){const N=40,r=rng(4),pts=[];const cells=[4,8];const wor=cells.map(c=>{const a=[];for(let i=0;i<c*c*c;i++)a.push([r(),r(),r()]);return a});
 const d=new Uint8Array(N*N*N);let k=0;
 for(let z=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){let s=0;cells.forEach((c,ci)=>{const fx=x/N*c,fy=y/N*c,fz=z/N*c,ix=fx|0,iy=fy|0,iz=fz|0;let m=9;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let e=-1;e<2;e++){const q=wor[ci][((ix+a+c)%c)+((iy+b+c)%c)*c+((iz+e+c)%c)*c*c];const dx=ix+a+q[0]-fx,dy=iy+b+q[1]-fy,dz=iz+e+q[2]-fz;m=Math.min(m,dx*dx+dy*dy+dz*dz)}s+=(1-Math.min(1,Math.sqrt(m)))*(ci?.38:.62)});d[k++]=s*255}
 const t=new T.Data3DTexture(d,N,N,N);t.format=T.RedFormat;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t}
let n3;
const cloudV=`varying vec3 vP;uniform vec3 uCp,uCs;void main(){vP=position*uCs;gl_Position=projectionMatrix*viewMatrix*vec4(vP+uCp,1.);}`;
const cloudF=`precision highp float;precision highp sampler3D;varying vec3 vP;uniform sampler3D tN;uniform vec3 uCp,uCs,uSun,uSunC,uSky,uSq;uniform float uTime,uDark;
float den(vec3 p){vec3 q=p/uCs*2.;float b=0.;b=max(b,1.-length((q-vec3(0,-.12,0))*vec3(1.15,1.5,1.2)));b=max(b,.92-length((q-vec3(-.48,-.22,.05))*vec3(1.75,1.9,1.5)));b=max(b,.94-length((q-vec3(.46,-.2,-.05))*vec3(1.65,1.8,1.5)));b=max(b,.8-length((q-vec3(.12,.25,0))*vec3(1.7,1.7,1.6)));
 vec3 w=p/uCs.x;float n=texture(tN,w*1.25+vec3(uTime*.006,0,0)).r*.72+texture(tN,w*3.4-vec3(uTime*.01,0,0)).r*.28;
 return smoothstep(.0,.34,b-.95*(1.-n)+.22-smoothstep(-.3,-.75,q.y)*.35);}
void main(){vec3 ro=cameraPosition-uCp,rd=normalize(vP-ro),h=uCs*.5;vec3 a=(-h-ro)/rd,b=(h-ro)/rd,m=min(a,b),M=max(a,b);float t0=max(max(m.x,m.y),max(m.z,0.)),t1=min(M.x,min(M.y,M.z));if(t1<=t0)discard;
 const int N=30;float st=(t1-t0)/float(N),T=1.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);vec3 c=vec3(0);float sc=20./uCs.x;
 for(int i=0;i<N;i++){vec3 p=ro+rd*(t0+st*(float(i)+j));float d=den(p);if(d>.01){float l=0.;for(int k=1;k<5;k++)l+=den(p+uSun*uCs.x*.045*float(k));float s=exp(-l*.62);vec3 col=uSky*(1.02+.25*p.y/h.y)+uSunC*s*1.02;col*=mix(1.,.5,uDark);float A=1.-exp(-d*st*sc);c+=T*A*col;T*=1.-A;if(T<.02)break;}}
 if(T>.985)discard;gl_FragColor=vec4(c,1.-T);}`;
/* ---------- small flying things: petals, pollen, rain ---------- */
const bitV=`attribute vec4 iS;attribute vec3 iV,iC;attribute vec2 iT;varying vec3 vC;varying vec2 vU;varying float vA;uniform float uTime,uKind;
void main(){float a=uTime-iT.x,l=a/iT.y;if(a<0.||l>1.){gl_Position=vec4(2,2,2,1);return;}vU=position.xy*2.;vC=iC;vec3 p=iS.xyz,q;
 if(uKind<.5){float d=(1.-exp(-a*1.5))/1.5;p+=iV*d;p.y-=.11*a*a*(1.-.3*sin(a));p+=vec3(sin(a*2.+iS.w*40.),cos(a*1.3+iS.w*20.)*.4,cos(a*1.7+iS.w*30.))*.12*min(a,2.);vA=smoothstep(1.,.75,l);
  float r=a*(2.+iS.w*90.)+iS.w*50.,c=cos(r),s=sin(r);q=vec3(position.x*c,position.y*1.5,position.x*s)*iS.w;float c2=cos(r*.7),s2=sin(r*.7);q.yz=mat2(c2,s2,-s2,c2)*q.yz;gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}
 else if(uKind<1.5){p+=iV*a;p.y+=sin(a*.8+iS.w*99.)*.1;vA=sin(l*3.1416);vec4 m=viewMatrix*vec4(p,1.);m.xy+=position.xy*iS.w;gl_Position=projectionMatrix*m;}
 else{p.y-=a*iV.y;vA=.5;vec4 m=viewMatrix*vec4(p,1.);m.xy+=position.xy*vec2(.0045,.12)*iS.w;gl_Position=projectionMatrix*m;}}`;
const bitF=`precision highp float;varying vec3 vC;varying vec2 vU;varying float vA;uniform float uKind;uniform vec3 uSunC,uSky;void main(){float a=vA;vec3 c=vC;if(uKind<.5){if(dot(vU*vec2(1,.95),vU)>1.)discard;c*=(uSky+uSunC)*(.75+.25*vU.y);}else if(uKind<1.5){a*=smoothstep(1.,.1,length(vU))*.75;c*=1.4;}gl_FragColor=vec4(c,a);}`;
class Bits{constructor(w,n,kind){this.n=n;this.i=0;this.w=w;const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));g.setIndex([0,1,2,0,2,3]);
  this.a={};for(const[k,s]of[['iS',4],['iV',3],['iC',3],['iT',2]]){const b=new T.InstancedBufferAttribute(new Float32Array(n*s),s);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b);this.a[k]=b}for(let i=0;i<n;i++)this.a.iT.setXY(i,-99,1);g.instanceCount=n;
  this.m=new T.Mesh(g,new T.ShaderMaterial({vertexShader:bitV,fragmentShader:bitF,uniforms:{...w.U,uKind:{value:kind}},transparent:true,depthWrite:kind==0,side:T.DoubleSide}));this.m.frustumCulled=false;this.m.renderOrder=6;w.scene.add(this.m)}
 add(x,y,z,s,vx,vy,vz,c,t0,life){const i=this.i++%this.n,a=this.a;a.iS.setXYZW(i,x,y,z,s);a.iV.setXYZ(i,vx,vy,vz);a.iC.setXYZ(i,c.r,c.g,c.b);a.iT.setXY(i,t0,life);for(const k in a)a[k].needsUpdate=true}}
/* lettering that stands in the landscape */
export function words(w,str,font,color,x,y,z,height){const c=document.createElement('canvas'),g=c.getContext('2d');c.height=512;g.font=font;const wd=Math.ceil(g.measureText(str).width)+80;c.width=wd;g.font=font;g.fillStyle=color;g.textBaseline='alphabetic';g.fillText(str,40,385);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(height*wd/512,height),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.02}));m.position.set(x,y,z);m.renderOrder=1;m.by=y;m.hh=height;m.ww=height*wd/512;w.scene.add(m);return m}
/* keep lettering inside narrow screens, resting on its own baseline */
export function fit(w,m,frac=.86){const d=w.cam.position.z-m.position.z,v=2*d*Math.tan(w.cam.fov*Math.PI/360)*w.cam.aspect,s=Math.min(1,v*frac/m.ww);m.scale.setScalar(s);m.position.y=m.by-m.hh*.25*(1-s)}
/* ---------- dandelion clock ---------- */
const danV=`attribute vec3 iD;attribute float iR;uniform float uTime,uScale;uniform vec3 uAt;uniform float uRel[2];varying vec2 vU;varying float vK,vA;
void main(){vec3 d=normalize(iD),u=normalize(cross(d,vec3(.31,.9,.22))),w=cross(d,u);float a=max(0.,uTime-uRel[0]-iR*1.1),back=clamp((uTime-uRel[1]-iR)*.9,0.,1.);float on=uRel[1]>uRel[0]?1.:0.;float fly=mix(a,0.,on),sz=mix(1.,back,on);
 vec3 p;vK=position.z;vU=position.xy;
 if(vK<.5)p=d*(.12+.88*position.y)+(u*position.x*.008);else{float an=position.x;vec3 r=u*cos(an)+w*sin(an);p=d*(1.+.16*position.y)+r*.3*position.y;p+=normalize(cross(r,d))*(vK-1.5)*.012;}
 p*=uScale*sz;vec3 o=uAt+vec3(-.55-iR*.5,.28+.35*iR,.1*(iR-.5))*fly*(.35+.3*fly*.35)+vec3(0,sin(fly*2.+iR*30.)*.06*min(fly,1.),0);vA=1.-smoothstep(5.,8.,fly);if(vA<=0.){gl_Position=vec4(2,2,2,1);return;}
 gl_Position=projectionMatrix*viewMatrix*vec4(o+p,1.);}`;
const danF=`precision highp float;varying float vK,vA;varying vec2 vU;uniform vec3 uSunC,uSky;void main(){vec3 c=vK<.5?mix(vec3(.42,.3,.16),vec3(.95),smoothstep(0.,.35,vU.y)):vec3(1.);gl_FragColor=vec4(c*(uSky*.6+uSunC*.75),vA*(vK<.5?.75:mix(.75,.3,vU.y)));}`;
export class Dandelion{constructor(w,at,scale){this.w=w;const p=[],ix=[];p.push(-1,0,0,1,0,0,1,1,0,-1,1,0);ix.push(0,1,2,0,2,3);for(let i=0;i<14;i++){const a=i/14*6.283,b=p.length/3;p.push(a,0,1,a,0,2,a,1,2,a,1,1);ix.push(b,b+1,b+2,b,b+2,b+3)}
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const n=130,d=[],r=[],q=rng(3);for(let i=0;i<n;i++){const y=1-2*(i+.5)/n*.93,a=i*2.39996,s=Math.sqrt(1-y*y);d.push(Math.cos(a)*s,y,Math.sin(a)*s);r.push(q())}
  g.setAttribute('iD',new T.InstancedBufferAttribute(new Float32Array(d),3));g.setAttribute('iR',new T.InstancedBufferAttribute(new Float32Array(r),1));g.instanceCount=n;
  this.u={...w.U,uAt:{value:at},uScale:{value:scale},uRel:{value:[1e9,0]}};this.m=new T.Mesh(g,new T.ShaderMaterial({vertexShader:danV,fragmentShader:danF,uniforms:this.u,transparent:true,depthWrite:false,side:T.DoubleSide}));this.m.frustumCulled=false;this.m.renderOrder=5;w.scene.add(this.m);
  const cv=new T.QuadraticBezierCurve3(V(at.x+.05,at.y-scale*8,at.z),V(at.x+.06,at.y-scale*4,at.z),at.clone());this.stem=new T.Mesh(new T.TubeGeometry(cv,14,scale*.055,6),new T.MeshBasicMaterial({color:'#8a9a56'}));w.scene.add(this.stem);this.core=new T.Mesh(new T.SphereGeometry(scale*.15,10,8),new T.MeshBasicMaterial({color:'#6b5230'}));this.core.position.copy(at);w.scene.add(this.core);this.away=false}
 blow(){if(this.away)return false;this.away=true;this.u.uRel.value=[this.w.t,0];setTimeout(()=>{this.u.uRel.value=[this.w.t-1,this.w.t];this.away=false},8500);return true}
 hit(ray){return ray.ray.distanceToPoint(this.core.position)<this.u.uScale.value*1.15}
 show(v){this.m.visible=this.stem.visible=this.core.visible=v}}
/* ---------- world ---------- */
const HOURS=[[6,'m'],[12,'d'],[20,'e']];
export class World{
 constructor(gl,o={}){this.o=o;this.gl=gl;this.t=0;const mound=this.mound=!!o.mound,paint=this.paint=!!o.paint;this.scene=new T.Scene();this.cam=new T.PerspectiveCamera(o.fov||46,1,.05,600);
  const u=x=>({value:x});
  this.touch=[...Array(12)].map(()=>new T.Vector4(0,.5,999,0));this.ti=0;
  const G=o.grass||{};
  this.U={uTime:u(0),uWind:u(calm?.25:1),uSun:u(V(.6,.6,-.5).normalize()),uSunC:u(C('#ffffff')),uSky:u(C('#9fb8d8')),uFog:u(C('#c9dbe8')),uFogD:u(mound?0:.0042),uTouch:u(this.touch),uBloom:u(0),uPaint:u(paint?1:0),uBig:u(1),uHole:u(V(0,0,0)),uShade:u(mound?0:1),
   cLo:u(C(G.lo||'#1c3510')),cMid:u(C(G.mid||'#4c7a26')),cTip:u(C(G.tip||'#a6c254')),cDry:u(C(G.dry||'#c3b56a')),cA:u(C(o.far?.[0]||'#8f6fd6')),cB:u(C(o.far?.[1]||'#e8d24a')),cE:u(C(o.far?.[2]||'#f2f0e6')),cD:u(C(o.far?.[3]||'#ef6b4a'))};
  const def=mound?{MOUND:1}:{};this.def=def;this.rings=[];
  const ring=(n,seg,R,h,w,seed)=>{const un={...this.U,uC:u(new T.Vector2()),uR:u(R),uH:u(h),uW:u(w)};const m=new T.Mesh(bladeGeo(n*Q|0,seg,seed,{mound}),new T.ShaderMaterial({vertexShader:grassV,fragmentShader:grassF,uniforms:un,defines:def,side:T.DoubleSide}));m.frustumCulled=false;this.scene.add(m);this.rings.push({un,R,m})};
  if(mound){ring(170000,3,1,.1,.0046,1);ring(5200,5,1,.22,.003,2)}
  else{ring(170000,4,5.2,.27,.0030,1);ring(120000,3,17,.33,.0085,2);ring(130000,2,52,.34,.03,3)}
  if(!mound){const g=new T.PlaneGeometry(380,330,190,170);g.rotateX(-Math.PI/2);g.translate(0,0,-140);const m=new T.Mesh(g,new T.ShaderMaterial({vertexShader:terrV,fragmentShader:terrF,uniforms:this.U}));m.frustumCulled=false;this.scene.add(m);
}
  else this.soil();
  {const tl=s=>{const t=new T.TextureLoader().load(s);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=false;t.minFilter=T.LinearFilter;return t};
   this.S={uMix:u(V(0,1,0)),uTop:u(C('#7a7fe0')),uMidS:u(C('#f2a6c0')),uBot:u(C('#ffd9a0')),uCl:u(C('#ff8f7a')),uLift:u(1.25),uGrey:u(0),uYaw:u(0),uSea:u(mound?1:0),tA:u(null),tB:u(null),tC:u(null)};
   if(!paint){this.S.tA.value=tl(skyMorning);this.S.tB.value=tl(skyDay);this.S.tC.value=tl(skyEvening)}
   const sk=new T.Mesh(new T.SphereGeometry(400,48,32),new T.ShaderMaterial({vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=(projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.)).xyww;}',fragmentShader:skyF,uniforms:{...this.U,...this.S},side:T.BackSide,depthWrite:false}));sk.frustumCulled=false;sk.renderOrder=-1;this.sky=sk;this.scene.add(sk)}
  /* flowers */
  this.F={};for(const k in SP){const cap=(mound?260:900)*(mobile?.5:1)|0,g=flowerGeo(SP[k]);const a={iPos:3,iA:4,iT:2},at={};for(const n in a){at[n]=new T.InstancedBufferAttribute(new Float32Array(cap*a[n]),a[n]);at[n].setUsage(T.DynamicDrawUsage);g.setAttribute(n,at[n])}for(let i=0;i<cap;i++)at.iT.setXY(i,1e9,1e9);g.instanceCount=0;
   const m=new T.Mesh(g,new T.ShaderMaterial({vertexShader:flowerV,fragmentShader:flowerF,uniforms:this.U,defines:def,side:T.DoubleSide}));m.frustumCulled=false;this.scene.add(m);this.F[k]={at,cap,n:0,g}}
  this.petals=new Bits(this,700,0);this.motes=new Bits(this,120,1);this.rain=new Bits(this,900,2);
  if(o.cloud){n3=n3||noise3();const s=o.cloud.size;this.CU={...this.U,tN:u(n3),uCp:u(V(...o.cloud.at)),uCs:u(V(s,s*.52,s*.6)),uDark:u(0),uSq:u(V(1,1,1))};this.cloud=new T.Mesh(new T.BoxGeometry(1,1,1),new T.ShaderMaterial({glslVersion:T.GLSL3,vertexShader:cloudV.replace('varying','out'),fragmentShader:'out vec4 oC;\n'+cloudF.replace('varying','in').replace(/gl_FragColor/g,'oC'),uniforms:this.CU,transparent:true,premultipliedAlpha:true,depthWrite:false}));this.cloud.frustumCulled=false;this.cloud.renderOrder=4;this.scene.add(this.cloud);this.cp=this.CU.uCp.value;this.cHome=this.cp.clone()}
  this.hour(o.hour||10)}
 h(x,z){return H(x,z,this.mound)}
 soil(){const g=new T.SphereGeometry(1,90,40,0,6.2832,Math.PI*.46,Math.PI*.54),p=g.attributes.position,r=rng(5),c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),R=2+.13*Math.sin(a*3+1)+.09*Math.sin(a*5+2),b=1+.07*Math.sin(x*9+y*13)*Math.cos(z*11)+.035*Math.sin(x*31+z*27+y*19);const tp=ss(-.35,.1,y);p.setXYZ(i,x*R*lerpN(b,1,tp)*(.97-.05*tp),y*.78*b-.035*tp,z*R*lerpN(b,1,tp)*(.97-.05*tp))}g.computeVertexNormals();
  const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:this.U,vertexShader:'varying vec3 vN,vW;void main(){vN=normal;vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'precision highp float;varying vec3 vN,vW;uniform vec3 uSun,uSunC,uSky;float g(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}float h(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0,1);return mix(mix(mix(g(i),g(i+e.yxx),f.x),mix(g(i+e.xyx),g(i+e.yyx),f.x),f.y),mix(mix(g(i+e.xxy),g(i+e.yxy),f.x),mix(g(i+e.xyy),g(i+e.yyy),f.x),f.y),f.z);}void main(){float n=h(vW*38.)*.4+h(vW*90.)*.3+h(vW*17.)*.3;vec3 c=mix(vec3(.05,.03,.018),vec3(.2,.125,.07),n);c=mix(c,vec3(.07,.1,.03),smoothstep(-.12,.02,vW.y));gl_FragColor=vec4(c*(uSky*.6+uSunC*max(dot(normalize(vN),uSun)*.5+.4,0.)),1.);}'}));this.scene.add(m);
  const A=96,B=44,vp=[],vi=[];for(let b=0;b<=B;b++)for(let a=0;a<=A;a++){const t=a/A*6.28319,k=1-Math.pow(1-b/B,1.9),R=(2+.13*Math.sin(t*3+1)+.09*Math.sin(t*5+2))*k*.995,x=Math.cos(t)*R,z=Math.sin(t)*R;vp.push(x,H(x,z,1)-.012,z)}for(let b=0;b<B;b++)for(let a=0;a<A;a++){const q=b*(A+1)+a;vi.push(q,q+1,q+A+1,q+1,q+A+2,q+A+1)}
  const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(vp,3));gg.setIndex(vi);this.scene.add(new T.Mesh(gg,new T.ShaderMaterial({uniforms:this.U,vertexShader:'varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'precision highp float;varying vec3 vW;uniform vec3 cLo,cMid;void main(){float n=fract(sin(dot(floor(vW.xz*70.),vec2(12.9,78.2)))*43758.5);gl_FragColor=vec4(mix(cLo*.8,cMid,n*.7),1.);}',side:T.DoubleSide})));
 }
 /* light by hour of day */
 hour(h){this.hr=h;const U=this.U,m=ss(12,7.5,h),e=ss(15.5,20,h),d=Math.max(0,1-m-e);const mix=(a,b,c)=>{const x=C(a),y=C(b),z=C(c);return new T.Color(x.r*m+y.r*d+z.r*e,x.g*m+y.g*d+z.g*e,x.b*m+y.b*d+z.b*e)};
  const night=ss(20,22.5,h);
  this.S.uMix.value.set(m,d,e);this.S.uLift.value=(1.2*m+1.45*d+1.15*e)*(1-.55*night);
  if(!this.mound)U.uSun.value.set(.72,.34*m+.82*d+.22*e,-.62).normalize();
  U.uSunC.value.copy(mix('#ffd9a6','#fff3d6','#ff9c66')).multiplyScalar((1.5*m+1.75*d+1.15*e)*(1-.7*night));U.uSky.value.copy(mix('#a9c0dc','#a9c4e6','#8f8fc0')).multiplyScalar((.8*m+.85*d+.72*e)*(1-.4*night));U.uFog.value.copy(mix('#dfe2dc','#cfe0ee','#cdaab4')).multiplyScalar((.9*m+.92*d+.72*e)*(1-.5*night));
  if(this.gloom)this.weather(this.gloom)}
 weather(g){this.gloom=g;if(this.S)this.S.uGrey.value=g;this.U.uWind.value=calm?.25:1+g*.7;if(g){this.U.uSunC.value.multiplyScalar(1-.6*g)}this.U.uFogD.value=this.mound?0:.0042+.0065*g}
 bare(){for(const k in this.F){const f=this.F[k];f.n=f.w=0;f.free=[];f.g.instanceCount=0}}
 /* a flower is born at time t0 */
 plant(sp,x,z,o={}){const f=this.F[sp];let i=f.free&&f.free.length?f.free.pop():f.n<f.cap?f.n++:(f.w=((f.w||0)+1)%f.cap);const r=Math.random;f.at.iPos.setXYZ(i,x,this.h(x,z)-.01,z);f.at.iA.setXYZW(i,r()*6.28,(o.s||1)*(.8+r()*.45),r()*2-1,(o.tilt??.55)+r()*.4);f.at.iT.setXY(i,o.t0??this.t,1e9);f.g.instanceCount=f.n;f.c=(f.c||0)+1;for(const k in f.at)f.at[k].needsUpdate=true;return[sp,i]}
 wilt(list){list.forEach(([s,i])=>{const f=this.F[s];f.at.iT.setY(i,this.t);f.at.iT.needsUpdate=true;setTimeout(()=>(f.free=f.free||[]).push(i),1200)})}
 burst(sps,x,z,o={}){const out=[],n=(o.n||28)*(mobile?.7:1)|0,far=(o.far??170)*(mobile?.5:1)|0,R=o.r||1.1,t0=o.now?-9:this.t;sps=[].concat(sps);const pk=()=>sps[Math.random()<.72?0:Math.random()*sps.length|0];
  const hl=this.U.uHole.value,ok=(a,b)=>hl.z&&Math.hypot(a-hl.x,b-hl.y)<hl.z*1.15?false:this.mound?Math.hypot(a,b)<1.78:Math.abs(a-pathX(b))>.42;
  for(let i=0;i<n;i++){const a=i*2.4,d=R*Math.sqrt((i+.5)/n)*(.85+Math.random()*.3),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d*.9;if(ok(px,pz))out.push(this.plant(pk(),px,pz,{t0:o.now?t0:t0+d*.32+Math.random()*.3,s:o.s}))}
  for(let i=0;i<far;i++){const a=Math.random()*6.283,d=R+Math.pow(Math.random(),1.35)*(o.spread||17),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;const g=.5+.5*Math.sin(px*.9+sps[0].length)*Math.sin(pz*.7+sps[0].charCodeAt(0));if(g<.45||!ok(px,pz))continue;out.push(this.plant(pk(),px,pz,{t0:o.now?t0:t0+.5+d*.16+Math.random()*.4,s:o.s}))}
  if(!o.now){const y=this.h(x,z),c=C((SP[sps[0]].heads||[SP[sps[0]]])[0].out);for(let i=0;i<(o.pet??90);i++){const a=Math.random()*6.283,v=.4+Math.random()*1.3,k=this.mound?.6:1;this.petals.add(x+(Math.random()-.5)*R*.8,y+.3*k,z+(Math.random()-.5)*R*.8,(.018+Math.random()*.026)*k,Math.cos(a)*v*k,(1.1+Math.random()*1.7)*k,Math.sin(a)*v*k,c.clone().lerp(C('#ffffff'),Math.random()*.4),this.t+.15+Math.random()*.6,3+Math.random()*2.5)}
   this.poke(x,y,z,R*1.1,1.2)}return out}
 shower(x,z,w,y,n=260){for(let i=0;i<n;i++)this.rain.add(x+(Math.random()-.5)*w,y+(Math.random()-.5)*.1,z+(Math.random()-.5)*w*.7,.7+Math.random()*.7,0,this.mound?3.2:6,0,C('#dcecff'),this.t+Math.random()*2.2,(y-this.h(x,z))/(this.mound?3.2:6))}
 poke(x,y,z,r=.55,s=1){this.touch[this.ti++%12].set(x,r,z,s)}
 /* ray against the ground */
 ground(ray){const o=ray.ray.origin,d=ray.ray.direction;let t=0,p=V(0,0,0);for(let i=0;i<90;i++){p.copy(o).addScaledVector(d,t);if(this.mound&&Math.hypot(p.x,p.z)>2.2&&p.y<0)return null;const g=p.y-this.h(p.x,p.z);if(g<.01&&(!this.mound||Math.hypot(p.x,p.z)<2.05))return p;t+=Math.max(.02,Math.abs(g)*.55);if(t>90)return null}return this.mound?null:p}
 update(dt){this.t+=dt;this.U.uTime.value=this.t;for(const v of this.touch)v.w*=Math.exp(-dt*1.5);if(!this.mound){const c=this.cam,f=V(0,0,-1).applyQuaternion(c.quaternion);for(const r of this.rings)r.un.uC.value.set(c.position.x+f.x*r.R*.82,c.position.z+f.z*r.R*.82)}
  if(!calm&&Math.random()<dt*9){const c=this.cam.position,m=this.mound;if(m){const a=Math.random()*6.28;this.motes.add(Math.cos(a)*1.6,.5+Math.random()*1.2,Math.sin(a)*1.6,.02,-.05,.03,0,C('#fff6c8'),this.t,6)}else{const z=c.z-1.5-Math.random()*9,x=c.x+(Math.random()-.5)*9;this.motes.add(x,this.h(x,z)+.2+Math.random()*1.6,z,.018+Math.random()*.03,-.12-Math.random()*.1,.03,0,C(this.paint?'#ffe9a8':'#fff4cf'),this.t,7)}}}
}
/* ---------- final image: lens for the real ones, brush for the painted one ---------- */
const fsV='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const post=`precision highp float;varying vec2 v;uniform sampler2D tC,tD;uniform vec2 uPx;uniform float uNear,uFar,uFocus,uBlur,uTime,uVig,uSat,uOpen;
float z(vec2 u){float d=texture2D(tD,u).r*2.-1.;return 2.*uNear*uFar/(uFar+uNear-d*(uFar-uNear));}
float coc(float d){if(d>250.)return 0.;return clamp(abs(d-uFocus)/d*step(d,uFocus)*1.5+clamp((d-uFocus*2.2)/160.,0.,.1),0.,1.)*uBlur;}
vec3 fin(vec3 c){c=mix(c,1.-exp(-(c-.62)/.5)*.38,step(.62,c));c=max(c,0.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,uSat);return mix(c,c*c*(3.-2.*c),.22);}`;
const lensF=post+`void main(){vec4 s=texture2D(tC,v);float d0=z(v),c0=coc(d0);vec4 a=s;float w=1.;
 if(uBlur>0.){float jt=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))),R=c0;
  for(int i=0;i<14;i++){float th=float(i)*2.39996+jt;vec2 o=vec2(cos(th),sin(th))*uBlur*sqrt((float(i)+1.)/14.);R=max(R,min(coc(z(v+o*uPx)),uBlur)*step(length(o),coc(z(v+o*uPx))+1.));}
  if(R>.6)for(int i=1;i<32;i++){float f=float(i),r=sqrt((f-.5+(jt-.5)*.9)/31.)*R,th=f*2.39996+jt*6.283;vec2 u=v+vec2(cos(th),sin(th))*r*uPx;float k=smoothstep(r-1.5,r+1.,max(coc(z(u)),c0*step(d0,z(u)+.2)));a+=mix(s,texture2D(tC,u),k);w+=1.;}}
 a/=w;vec3 c=fin(a.a>0.001?a.rgb/mix(1.,a.a,uOpen):a.rgb);vec2 q=v-.5;c*=1.-uVig*dot(q,q);c+=(fract(sin(dot(v+fract(uTime),vec2(12.9898,78.233)))*43758.5)-.5)*.018;gl_FragColor=vec4(c*mix(1.,a.a,uOpen),mix(1.,a.a,uOpen));}`;
/* anisotropic-feel Kuwahara: eight overlapping sectors, keeps edges, merges everything else into strokes */
const kuwF=post+`uniform float uRad;
void main(){vec3 m[8];vec3 s[8];float w[8];for(int k=0;k<8;k++){m[k]=vec3(0);s[k]=vec3(0);w[k]=0.;}
 vec3 gx=texture2D(tC,v+vec2(uPx.x*1.5,0)).rgb-texture2D(tC,v-vec2(uPx.x*1.5,0)).rgb,gy=texture2D(tC,v+vec2(0,uPx.y*1.5)).rgb-texture2D(tC,v-vec2(0,uPx.y*1.5)).rgb;
 float E=dot(gx,gx),G=dot(gy,gy),Fm=dot(gx,gy),an=.5*atan(2.*Fm,E-G)+1.5708;float A=clamp(sqrt((E-G)*(E-G)+4.*Fm*Fm)/(E+G+.002),0.,1.);float co=cos(an),si=sin(an);mat2 R=mat2(co,si,-si,co);vec2 ax=vec2(1.+A*.9,1./(1.+A*.7));
 float dz=z(v),rad=uRad*mix(1.15,.75,smoothstep(2.,16.,dz))*mix(1.,1.7,step(250.,dz));
 for(int r=1;r<=4;r++)for(int k=0;k<24;k++){float a=(float(k)+.5*mod(float(r),2.))/24.*6.2832,rr=float(r)/4.;vec2 o=R*(vec2(cos(a),sin(a))*ax)*rr*rad;vec3 c=min(texture2D(tC,v+o*uPx).rgb,vec3(1.6));int q=k/3;float g=exp(-rr*rr*1.2);m[q]+=c*g;s[q]+=c*c*g;w[q]+=g;}
 vec4 o=vec4(0);for(int k=0;k<8;k++){vec3 a=m[k]/w[k],b=abs(s[k]/w[k]-a*a);float q=1./(1.+pow(900.*(b.r+b.g+b.b),3.5));o+=vec4(a,1.)*(q+1e-6);}
 gl_FragColor=vec4(o.rgb/o.a,1.);}`;
const canvasF=post+`uniform sampler2D tK;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 px=uPx;vec2 fc=v/px;vec2 wb=vec2(n(fc*.05),n(fc*.05+40.))-.5;vec2 u=v+wb*px*3.;vec3 c=texture2D(tK,u).rgb;
 float l=dot(c,vec3(.33)),lx=dot(texture2D(tK,u+vec2(px.x*1.6,0)).rgb,vec3(.33)),ly=dot(texture2D(tK,u+vec2(0,px.y*1.6)).rgb,vec3(.33));float br=(n(fc*vec2(.34,.09)+l*24.)-.5)*.5+(n(fc*vec2(.09,.3)+l*40.)-.5)*.5;
 c=fin(c);float relief=clamp((l-lx)*1.3+(l-ly)*1.6,-.12,.12);c+=relief;c*=1.+br*.1;float wv=sin(fc.x*1.6)*sin(fc.y*1.6);c*=1.+wv*.018;gl_FragColor=vec4(c,1.);}`;
export class View{
 constructor(canvas){this.c=canvas;this.gl=new T.WebGLRenderer({canvas,antialias:false,alpha:true,premultipliedAlpha:true,powerPreference:'high-performance',preserveDrawingBuffer:true});this.gl.outputColorSpace=T.LinearSRGBColorSpace;this.gl.setClearColor(0,0);
  this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.qs=new T.Scene();this.qs.add(this.q);this.qc=new T.Camera();const u=x=>({value:x});
  this.P={tC:u(null),tD:u(null),tK:u(null),uPx:u(new T.Vector2()),uNear:u(.05),uFar:u(600),uFocus:u(4),uBlur:u(9),uTime:u(0),uVig:u(.35),uSat:u(1.06),uOpen:u(0),uRad:u(7)};
  const M=f=>new T.ShaderMaterial({vertexShader:fsV,fragmentShader:f,uniforms:this.P,depthTest:false,depthWrite:false});this.mL=M(lensF);this.mK=M(kuwF);this.mC=M(canvasF);this.dpr=Math.min(devicePixelRatio||1,mobile?1.25:1.6)}
 size(w,h,paint){if(this.w==w&&this.h==h&&this.p==paint)return;this.w=w;this.h=h;this.p=paint;const d=paint?Math.min(this.dpr,1.1):this.dpr;this.gl.setPixelRatio(d);this.gl.setSize(w,h,false);const W=Math.max(2,w*d|0),HH=Math.max(2,h*d|0);this.rt&&(this.rt.depthTexture.dispose(),this.rt.dispose(),this.r2.dispose());
  this.rt=new T.WebGLRenderTarget(W,HH,{type:T.HalfFloatType,samples:paint?0:mobile?2:4,depthTexture:new T.DepthTexture(W,HH)});this.r2=new T.WebGLRenderTarget(W,HH,{type:T.HalfFloatType});this.P.uPx.value.set(1/W,1/HH);this.s=d}
 render(w){const P=this.P,g=this.gl;w.cam.aspect=this.w/this.h;w.cam.updateProjectionMatrix();g.setRenderTarget(this.rt);g.clear();g.render(w.scene,w.cam);P.tC.value=this.rt.texture;P.tD.value=this.rt.depthTexture;P.uTime.value=w.t;P.uFocus.value=w.focus||4;P.uBlur.value=(w.blur??7)*this.s;P.uOpen.value=w.open?1:0;P.uVig.value=w.mound?0:.4;P.uSat.value=w.sat||1.08;P.uRad.value=(w.rad||7)*this.s;
  if(w.paint){this.q.material=this.mK;g.setRenderTarget(this.r2);g.render(this.qs,this.qc);P.tK.value=this.r2.texture;this.q.material=this.mC}else this.q.material=this.mL;g.setRenderTarget(null);g.render(this.qs,this.qc)}
}
