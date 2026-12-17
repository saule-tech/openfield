/* The two outdoor scenes: the meadow you walk through, and the islands above it. */
import {T,World,Dandelion,words,pathX,mobile,calm} from './engine.js';
import {THINGS,jar,lit} from './objects.js';
import {SKIES,COL} from './data.js';
export const cl=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,smooth=x=>x*x*(3-2*x);
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),F='300 300px Unbounded',ease=(dt,k)=>1-Math.exp(-dt*k);
export const zAt=h=>-4.5-(h-7)*4.3;
export const nowH=()=>cl(new Date().getHours()+new Date().getMinutes()/60,7,21.5);
const drop=(w,m)=>{if(m){w.scene.remove(m);m.geometry.dispose();m.material.map.dispose();m.material.dispose()}};
const JZ=-80,JX=pathX(JZ);
/* ============ the meadow: Today, Calendar, Money, Rest, Notebook ============ */
export function meadow(X){const{view,stage,ptr}=X;let w;const M={
 make(){w=this.w=new World(view.gl,{cloud:{at:[-7,10,-30],size:12}});w.focus=3.4;w.blur=6;w.born={};w.off=V(-7,9.5,-30);w.walk=w.wk=nowH();w.air=0;w.sit=w.sitT=0;w.hr2=w.walk;w.st=0;w.cs=1;
  w.dan=new Dandelion(w,V(pathX(-1)+.5,w.h(pathX(-1)+.5,-1.2)+.82,-1.2),.105);
  lit(w,view.gl);this.jar=jar();this.jar.position.set(JX,w.h(JX,JZ)-.03,JZ);w.scene.add(this.jar);w.U.uHole.value.set(JX,JZ,.5);
  for(let i=0;i<7;i++){const z=-3-i*9;w.burst(['daisy','forget','buttercup'],pathX(z)+(i%2?4:-4.5),z,{n:8,far:26,spread:9,now:1})}
  X.today().filter(t=>t.done).forEach(t=>this.bloom(t,1));for(let i=0;i<X.S.water;i++)this.rainFlowers(1);
  w.burst(['buttercup'],JX,JZ,{n:70,far:mobile?180:420,r:2.4,spread:10,s:1.1,now:1});
  const g=X.goal();this.gold=g.have/g.goal;this.jar.u.uG.value=this.gold;const n=X.today().find(t=>!t.done);w.walk=n?n.h-.35:nowH();return w},
 gl2:[[8.6,-1.5],[14,1.6],[19,-1.7]],
 pos(t){const z=zAt(t.h),i=Math.round(t.h*4);return[pathX(z)+(i%2?1:-1)*(1.7+(i%3)*.3),z]},
 bloom(t,now){if(!w||w.born[t.id])return;const[x,z]=this.pos(t);w.born[t.id]=w.burst([t.sp,'daisy','buttercup'],x,z,{now,n:64,far:mobile?100:190,r:1.5,spread:15,s:1.3,pet:150});if(!now)w.walkT=t.h-.12;this.level()},
 wilt(t){if(w&&w.born[t.id]){w.wilt(w.born[t.id]);delete w.born[t.id];this.level()}},
 level(){const a=X.today();w.bl=.12+.88*a.filter(t=>t.done).length/Math.max(1,a.length)},
 rainFlowers(now){const z=w.cam.position.z-5-Math.random()*4;w.burst(['forget'],pathX(z)+(Math.random()<.5?-1:1)*(1+Math.random()*1.4),z,{now,n:16,far:40,r:.8,spread:7,pet:30})},
 near(sp,o={}){const z=w.cam.position.z-3.2;w.burst(sp,pathX(z)+(Math.random()<.5?-1.2:1.2),z,{n:18,far:30,r:.8,spread:6,...o})},
 /* a word standing in the landscape */
 say(s){if(s===this.ws)return;this.ws=s;if(!s){drop(w,this.word);this.word=null;return}document.fonts.load(F).then(()=>{if(this.ws!=s)return;drop(w,this.word);this.word=words(w,s,F,'#ffffff',0,0,0,60);this.word.material.opacity=0;this.word.material.color.setScalar(1.9)})},
 /* where the camera stands for each tab */
 pose(tab){const c=w.cam,n=stage.clientWidth/stage.clientHeight<1.15,nx=ptr.nx,ny=ptr.ny;
  if(tab=='calendar'){const z=zAt(13);return{p:V(nx*1.5,40,z+34),l:V(0,0,z-2),f:46,fo:60,b:0,h:11,air:1}}
  if(tab=='money'){const y=w.h(JX,JZ);return{p:V(JX+nx*.5,y+1.12-ny*.12,JZ+(n?5.6:5.4)),l:V(JX,y+1.02,JZ),f:n?40:38,fo:5.4,b:5,h:16.9}}
  if(tab=='rest'){const z=-30,x=pathX(z),y=w.h(x,z)+.3;return{p:V(x,y,z),l:V(x+nx*.7,y+(n?3.3:2.9)-ny*.4,z-7),f:n?64:56,fo:2.2,b:5,h:19.4}}
  if(tab=='notebook'){const z=-46,x=pathX(z);return{p:V(x+nx*.2,w.h(x,z)+.7,z),l:V(x+nx*.5,w.h(x,z)+1.5,z-7),f:50,fo:3,b:4,h:9}}
  const s=w.sit,z=zAt(w.walk)+4.4,lz=z-7,y=w.h(pathX(z),z)+lerp(1.05,.4,s)+(calm?0:Math.sin(w.st*3)*.025),A={p:V(pathX(z)+nx*.18,y-ny*.04,z),l:V(pathX(lz)+nx*1.1,w.h(pathX(lz),lz)+lerp(1.2,1.25,s)-ny*.35,lz),f:mobile?60:50,fo:3.2,b:6,h:w.walk};
  if(X.over){const B=this.pose('calendar');B.h=w.walk;return B}return A},
 enter(tab,first){const c=w.cam;if(!first&&this.cur){this.fr=this.cur;this.k=0}else this.k=1;this.say(tab=='today'?X.wd:tab=='money'?X.usd(X.goal().have):tab=='rest'?'Rest':null)},
 cam(dt,tab){const c=w.cam;if(w.walkT!=null){w.walk=lerp(w.walk,w.walkT,ease(dt,calm?30:2.1));if(Math.abs(w.walk-w.walkT)<.004)w.walkT=null}const v=Math.abs(w.walk-(w.lw??w.walk))/Math.max(dt,.001);w.lw=w.walk;w.st+=Math.min(v,3)*dt*2.4;w.sit+=(w.sitT-w.sit)*ease(dt,1.6);
  const P=this.pose(tab);let C=P;if(this.k<1){const far=this.fr.p.distanceTo(P.p);this.k=Math.min(1,this.k+dt/(calm?.01:cl(.9+far*.016,1,2.1)));const e=smooth(this.k),q=this.fr;C={p:q.p.clone().lerp(P.p,e),l:q.l.clone().lerp(P.l,e),f:lerp(q.f,P.f,e),fo:lerp(q.fo,P.fo,e),b:lerp(q.b,P.b,e),h:lerp(q.h,P.h,e)};C.p.y+=Math.sin(Math.PI*e)*Math.min(5,far*.07)}
  this.cur={...C};if(X.over!=this.lo){this.lo=X.over;if(tab=='today'){this.fr={...C};this.k=0}}
  c.position.copy(C.p);c.lookAt(C.l);c.fov=C.f;w.focus=C.fo;w.blur=C.b;w.air=cl((C.p.y-12)/26,0,1);w.U.uBig.value=lerp(1,4.2,w.air);w.hr2=lerp(w.hr2,C.h,ease(dt,3));
  const m=X.S.mood,g=tab=='money'?0:SKIES[m][1];w.gm=lerp(w.gm||0,Math.max(0,g),ease(dt,1.5));w.gloom=w.gm;w.hour(m==4&&tab!='rest'?lerp(w.hr2,18.1,.88):w.hr2);w.shine();w.CU.uDark.value=w.gm;
  /* the cloud: yours to hold on Today, breathing with you on Rest */
  const br=tab=='rest'?X.breath:0;w.cs=lerp(w.cs,tab=='rest'?1.05+br*.75:1,ease(dt,tab=='rest'?3:2));w.CU.uCs.value.set(12*w.cs,6.2*w.cs,7.2*w.cs);const d=C.l.clone().sub(C.p).normalize();
  if(tab=='rest'){const q=C.p.clone().addScaledVector(d,32);q.y+=8;w.cp.lerp(q.add(V(w.rcx||0,w.rcy||0,0)),ease(dt,4))}else w.cp.lerp(V(c.position.x+w.off.x,w.off.y+w.h(0,0),c.position.z+w.off.z),this.k<1?1:ease(dt,8));w.cloud.visible=w.air<.35;
  if(this.word){const a=stage.clientWidth/stage.clientHeight,W=this.word,money=tab=='money',D=money?36:200,vh=2*D*Math.tan(c.fov*Math.PI/360),f=V(0,0,-1).applyQuaternion(c.quaternion);f.y=0;f.normalize();const fr=tab=='today'?(a<1.15?.9:.5):tab=='money'?(a<1.15?.92:.56):a<1.15?.8:.46;const sw=stage.clientWidth,s=Math.min(vh*a*(sw>820?Math.min(fr,(sw-614)/sw):fr),vh*1.6)/W.ww;W.scale.setScalar(s);W.position.copy(c.position).addScaledVector(f,D);
   W.position.y=C.p.y+(tab=='money'?vh*.17:tab=='rest'?vh*.14:vh*.235)+60*s*.02+(tab=='rest'?D*.28:0);W.quaternion.copy(c.quaternion);W.material.opacity+=((this.k>.6&&w.air<.2&&!w.sitT?1:0)-W.material.opacity)*ease(dt,3);W.visible=W.material.opacity>.01}
  this.jar.u.uG.value=lerp(this.jar.u.uG.value,this.gold,ease(dt,1.6));this.jar.rotation.y+=dt*.12;this.jar.position.y=w.h(JX,JZ)-.03+Math.abs(Math.sin((this.hop||0)*9))*(this.hop||0)*.12;this.hop=Math.max(0,(this.hop||0)-dt*1.4);
  w.U.uBloom.value+=((w.bl??.2)-w.U.uBloom.value)*ease(dt,1.2);w.update(dt);c.updateMatrixWorld()},
 drag(dx,dy,tab){if(tab=='rest'){w.rcx=cl((w.rcx||0)+dx*.04,-12,12);w.rcy=cl((w.rcy||0)-dy*.04,-5,6)}else{w.off.x=cl(w.off.x+dx*.03,-26,26);w.off.y=cl(w.off.y-dy*.03,6,17)}},
 wheel(d){w.walkT=cl((w.walkT??w.walk)+d*.0022,7,22)},
 /* what you see from the sill: today's meadow, today's weather */
 vista(){const c=w.cam,s=[c.position.clone(),c.quaternion.clone(),c.fov,w.blur],z=zAt(cl(w.walk,8,18))+3,vis=this.word&&this.word.visible;if(this.word)this.word.visible=false;c.position.set(pathX(z),w.h(pathX(z),z)+2.1,z);c.lookAt(pathX(z-8),w.h(pathX(z),z)+3.3,z-8);c.fov=52;w.blur=0;w.hour(X.S.mood==4?18.6:12.5);w.cp.set(c.position.x-9,w.h(0,0)+13,z-34);w.CU.uCs.value.set(12,6.2,7.2);w.cloud.visible=true;w.update(.016);c.updateMatrixWorld();
  view.size(1280,720);view.render(w);const o=document.createElement('canvas');o.width=1280;o.height=720;const g=o.getContext('2d');g.filter='blur(5px)';g.drawImage(view.c,-12,-8,1304,736);view.w=0;c.position.copy(s[0]);c.quaternion.copy(s[1]);c.fov=s[2];w.blur=s[3];if(vis)this.word.visible=true;return o}};
 return M}
/* ============ the islands ============ */
const ispot=(i,n)=>{const a=(i-(n-1)/2)*(n>3?.62:.8);return[Math.sin(a)*1.38,Math.cos(a)*1.28,a]};
export function islands(X){const{view,stage,ptr}=X;let w;const I={thumbs:{},
 make(){w=this.w=new World(view.gl,{mound:1,fov:27,cloud:{at:[.2,2.6,0],size:1.9}});w.blur=0;w.born={};w.ang=0;w.va=0;w.lift=0;w.focus=11;lit(w,view.gl);this.th={};for(const i of X.S.isl)this.thing(i)
  this.bb=[...Array(5)].map(()=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,depthWrite:false}));m.renderOrder=2;m.visible=false;w.scene.add(m);return m});w.sunv=V(-.55,.75,.5);return w},
 /* each island's glazed thing, made the first time it is needed */
 thing(i){if(!this.th[i.id]){const g=(THINGS[i.thing]||THINGS.cup)();g.scale.setScalar(i.thing=='house'?1.05:.92);g.position.y=w.h(0,0)-.06;g.visible=false;w.scene.add(g);this.th[i.id]=g}return this.th[i.id]},
 /* an island someone made and then let go */
 drop(id){const g=this.th[id];if(g){w.scene.remove(g);delete this.th[id]}delete this.thumbs[id]},
 health(i){const k=i.items.reduce((a,h)=>a+h.wk.reduce((x,y)=>x+y,0)+h.done*1.5,0);return cl(k/(Math.max(1,i.items.length)*5)+(i.rain?.3:0),0,1)},
 pal(i,k=1){const g=this.health(i),U=w.U,c=(h,d,u)=>u.value.lerp(new T.Color(d).lerp(new T.Color(h),smooth(g)),k);c(i.lush[0],'#6e6330',U.cLo);c(i.lush[1],'#a8924c',U.cMid);c(i.lush[2],'#d6bf7c',U.cTip);U.cDry.value.set('#c9b76c')},
 /* grow an island from its week */
 load(i){w.bare();w.born={};this.thing(i);for(const k in this.th)this.th[k].visible=k==i.id;w.U.uHole.value.set(0,0,i.thing=='cup'?.6:.42);this.pal(i);const g=this.health(i),n=i.items.length;w.burst([...i.sp,'daisy'],0,0,{n:30+g*130|0,far:0,r:1.75,s:.46,now:1});
  i.items.forEach((h,j)=>{const[x,z]=ispot(j,n),s=h.wk.reduce((a,b)=>a+b,0);if(s)w.burst([i.sp[j%i.sp.length],'daisy'],x,z,{n:s*4,far:0,r:.4,s:.62,now:1});if(h.done)this.bloom(i,h,1)})},
 bloom(i,h,now){if(!w||w.born[h.id]||(this.is!=i&&!now))return;const j=i.items.indexOf(h),[x,z,a]=ispot(j,i.items.length);w.born[h.id]=w.burst([i.sp[j%i.sp.length],i.sp[0]],x,z,{now,n:34,far:20,r:.5,spread:.5,s:.86,pet:110});if(!now)w.turn=-a},
 wilt(h){if(w&&w.born[h.id]){w.wilt(w.born[h.id]);delete w.born[h.id]}},
 /* portraits of every island, cut out, for the ledge and the distance */
 shoot(only){const c=w.cam,s=[c.position.clone(),c.quaternion.clone(),c.fov],a=w.ang;w.sky.visible=w.cloud.visible=false;if(this.word)this.word.visible=false;this.bb.forEach(b=>b.visible=false);w.open=1;w.hour(12);this.sun(.35);c.position.set(Math.sin(-.35)*11,1.9,Math.cos(-.35)*11);c.lookAt(0,.42,0);c.fov=21;w.update(.3);c.updateMatrixWorld();view.size(560,400);
  for(const i of X.S.isl){if(only&&only!=i.id)continue;this.load(i);w.update(.01);w.shine();view.render(w);const o=document.createElement('canvas');o.width=560;o.height=400;o.getContext('2d').drawImage(view.c,0,0,560,400);const t=new T.CanvasTexture(o);t.colorSpace=T.SRGBColorSpace;this.thumbs[i.id]={u:o.toDataURL('image/webp',.85),t}}
  w.open=0;w.sky.visible=w.cloud.visible=true;view.w=0;w.ang=a;c.position.copy(s[0]);c.quaternion.copy(s[1]);c.fov=s[2]},
 sun(a){w.U.uSun.value.copy(w.sunv).normalize().applyAxisAngle(V(0,1,0),-a)},
 enter(i){if(!this.is)this.shoot();else if(this.is.id!=i.id)this.shoot(this.is.id);this.show(i);w.lift=calm?0:4.6},
 show(i){const o=X.S.isl;for(const f of o)if(!this.thumbs[f.id])this.shoot(f.id);this.is=i;this.load(i);w.ang=.5;w.turn=0;w.va=0;this.say(i.n);const k=o.indexOf(i);this.far=[2,3,1,4].map(d=>o[(k+d)%o.length]).map((f,j)=>({f,x:[-8.4,7.6,-3.9,14.5][j],y:[1.05,2.7,3.75,.2][j],z:[-13,-19,-30,-15][j],s:[3.4,3.1,3,3.6][j]}));this.far.forEach((q,j)=>{const b=this.bb[j];b.material.map=this.thumbs[q.f.id].t;b.material.needsUpdate=true;b.visible=true;b.userData.id=q.f.id});this.bb[4].visible=false},
 /* leave one, rise to the next */
 to(i){if(this.next||i==this.is)return;if(calm){this.shoot(this.is.id);this.show(i);return}this.next=i;this.q=0},
 say(s){document.fonts.load(F).then(()=>{drop(w,this.word);this.word=words(w,s,F,'#ffffff',0,0,0,1);this.word.material.color.setScalar(1.9)})},
 cam(dt){const c=w.cam,a0=stage.clientWidth/stage.clientHeight,n=a0<1.25;
  if(this.next){this.q+=dt/.5;w.lift=-Math.pow(Math.min(1,this.q),2)*5.4;if(this.q>=1){const x=this.next;this.next=null;this.shoot(this.is.id);this.show(x);w.lift=5.2;X.redraw()}}else w.lift*=Math.exp(-dt*3.1);
  if(w.turn!=null){const d=((w.turn-w.ang+Math.PI)%6.28319+6.28319)%6.28319-Math.PI;w.ang+=d*ease(dt,2.4);if(Math.abs(d)<.01)w.turn=null}w.ang+=w.va*dt;w.va*=Math.exp(-dt*2.2);if(!calm&&!ptr.down&&w.turn==null)w.ang+=dt*.035;
  const R=n?13.5:12.2,a=-w.ang,bob=calm?0:Math.sin(w.t*.7)*.035,ly=(n?.6:.62)+w.lift+bob;c.position.set(Math.sin(a)*R,1.75+w.lift*.8+bob-ptr.ny*.15,Math.cos(a)*R);c.lookAt(0,ly,0);c.fov=27;w.S.uYaw.value=a-.35+ptr.nx*.015;
  const g=SKIES[X.S.mood][1];w.gm=lerp(w.gm||0,Math.max(0,g),ease(dt,1.5));w.gloom=w.gm;w.hour(X.S.mood==4?18.2:11);this.sun(w.ang);w.shine();if(this.is)this.pal(this.is,ease(dt,1.2));
  const rt=V(Math.cos(a),0,-Math.sin(a)),bk=V(-Math.sin(a),0,-Math.cos(a));w.cx=w.cx??1.5;w.cy=w.cy??2.5;w.cp.copy(rt).multiplyScalar(w.cx).setY(w.cy+Math.sin(w.t*.7)*.03);
  (this.far||[]).forEach((q,j)=>{const b=this.bb[j];b.position.copy(bk).multiplyScalar(-q.z).addScaledVector(rt,q.x*(n?.5:1)-ptr.nx*.12).setY(q.y+Math.sin(w.t*.5+j*2)*.08+w.lift*.35);b.quaternion.copy(c.quaternion);b.scale.set(q.s*1.4,q.s,1);b.material.color.setScalar(1.02);b.material.opacity=[1,.95,.8,1][j]});
  if(this.word){const D=R+9,vh=2*D*Math.tan(13.5*Math.PI/180),W=this.word,s=Math.min(vh*a0*(n?.92:Math.min(.54,(stage.clientWidth-614)/stage.clientWidth)),vh*1.15)/W.ww;W.scale.setScalar(s);W.position.copy(c.position).addScaledVector(V(0,0,-1).applyQuaternion(c.quaternion),D).add(V(0,vh*.25,0));W.quaternion.copy(c.quaternion);W.material.opacity=cl(1-Math.abs(w.lift)*.5,0,1)}
  if(w.raining){w.shower(w.cp.x,w.cp.z,1.3,w.cp.y-.25,Math.ceil(60*dt));w.ra=(w.ra||0)+dt;w.CU.uDark.value=Math.min(1,w.ra);if(w.ra>1.2){w.ra=0;X.rained(this.is)}}else w.CU.uDark.value=lerp(w.CU.uDark.value,w.gm,ease(dt,3));
  w.update(dt);c.updateMatrixWorld()},
 drag(dx,dy){w.cx=cl(w.cx+dx*.006,-2,2);w.cy=cl(w.cy-dy*.006,2,2.9)},spin(dx){w.ang+=dx*.006;w.va=dx*.12;w.turn=null},
 tap(ray){const h=ray.intersectObjects(this.bb.filter(b=>b.visible))[0];return h&&h.object.userData.id}};
 return I}
