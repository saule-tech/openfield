/* Glazed ceramic things that stand in the landscape: one per island, plus the savings jar. */
import * as T from 'three';
import {SHAPES,prof,studio} from './still.js';
const V=(x,y,z=0)=>new T.Vector3(x,y,z);
const glaze=(c,r=.2)=>new T.MeshPhysicalMaterial({color:c,roughness:r,clearcoat:1,clearcoatRoughness:.06,side:2,envMapIntensity:.55});
const mesh=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);return o};
const lathe=(pts,n=72)=>new T.LatheGeometry(new T.SplineCurve(pts.map(p=>new T.Vector2(...p))).getSpacedPoints(64),n);
const slab=(pts,d,b=.03)=>{const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:6});g.translate(0,0,-d/2);return g};
const arch=(w,h,d)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h-w/2);s.absarc(0,h-w/2,w/2,0,Math.PI);s.lineTo(-w/2,0);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:3,curveSegments:20});return g};
export const THINGS={
 cup(){const g=new T.Group,m=glaze('#ffd04a'),w=glaze('#fff6e4');g.add(mesh(lathe([[.0,.02],[.3,.02],[.46,.05],[.6,.11],[.63,.13],[.58,.13],[.44,.085],[.2,.06],[0,.06]]),w));
  g.add(mesh(lathe([[.0,.07],[.17,.07],[.19,.1],[.3,.2],[.385,.4],[.4,.62],[.395,.64],[.37,.62],[.355,.4],[.27,.23],[.0,.2]]),m));
  g.add(mesh(new T.CircleGeometry(.372,48).rotateX(-Math.PI/2),new T.MeshPhysicalMaterial({color:'#7a3410',roughness:.08,envMapIntensity:.8}),0,.55));
  g.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(.36,.54),V(.5,.58),V(.6,.48),V(.57,.33),V(.43,.25),V(.32,.25)]),40,.038,14),m));return g},
 ball(){const g=new T.Group,s=new T.SphereGeometry(.44,72,48),c=[],p=s.attributes.position,A=new T.Color('#ee4423'),B=new T.Color('#fff6e4'),u=s.attributes.uv;for(let i=0;i<p.count;i++){const k=Math.floor(u.getX(i)*8+.001)%2?A:B;c.push(k.r,k.g,k.b)}
  /* hard edges between the stripes need their own vertices */
  const n=s.toNonIndexed(),q=n.attributes.uv,cc=[];for(let i=0;i<q.count;i+=3){const m=(q.getX(i)+q.getX(i+1)+q.getX(i+2))/3,k=Math.floor(m*9)%2?A:B;for(let j=0;j<3;j++)cc.push(k.r,k.g,k.b)}n.setAttribute('color',new T.Float32BufferAttribute(cc,3));
  const m=glaze('#fff');m.vertexColors=true;const b=mesh(n,m,0,.42);b.rotation.set(.35,.2,.5);g.add(b);return g},
 pear(){const g=new T.Group,m=glaze('#a8c93c');g.add(mesh(lathe([[0,.02],[.16,.0],[.34,.12],[.41,.33],[.35,.55],[.23,.74],[.17,.9],[.1,1],[0,1.0]]),m));g.add(mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(V(0,.97),V(.01,1.1),V(.09,1.2)),14,.022,10),glaze('#6a3d1c',.5)));
  const s=new T.Shape();s.moveTo(0,0);s.bezierCurveTo(.1,.12,.28,.12,.4,0);s.bezierCurveTo(.28,-.1,.1,-.1,0,0);const l=mesh(new T.ExtrudeGeometry(s,{depth:.012,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:4,curveSegments:24}),glaze('#2f7a4a'),.03,1.07);l.rotation.set(-.5,-.3,.35);g.add(l);return g},
 house(){const g=new T.Group,w=glaze('#fff4e2'),r=glaze('#e8432a'),d=glaze('#2b49d8');g.add(mesh(slab([[-.34,0],[.34,0],[.34,.46],[0,.8],[-.34,.46]],.5),w));
  for(const k of[-1,1]){const b=mesh(slab([[-.31,-.035],[.31,-.035],[.31,.035],[-.31,.035]],.66,.025),r,k*.2,.68);b.rotation.z=-k*.785;g.add(b)}
  g.add(mesh(new T.CylinderGeometry(.065,.075,.3,24),r,.2,.83,-.1));g.add(mesh(arch(.17,.32,.02),d,-.1,0,.275));
  const win=new T.CylinderGeometry(.075,.075,.03,32).rotateX(Math.PI/2),y=glaze('#ffc933');y.emissive=new T.Color('#ff9d1a');y.emissiveIntensity=.35;g.add(mesh(win,y,.15,.27,.285),mesh(win,y,0,.52,.285));for(const k of[-1,1])g.add(mesh(new T.CylinderGeometry(.075,.075,.03,32).rotateZ(Math.PI/2),y,k*.375,.28,0));return g},
 moon(){const g=new T.Group,s=new T.Shape(),R=.46,a=.95;s.absarc(0,0,R,a,Math.PI*2-a,false);const x=R*Math.cos(a),y=R*Math.sin(a),o=.3,q=Math.hypot(x-o,y),b=Math.atan2(y,x-o);s.absarc(o,0,q,-b,b,true);
  const m=mesh(new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.06,bevelThickness:.09,bevelSegments:10,curveSegments:64}),glaze('#2b49d8'),.04,.56,-.03);m.rotation.z=.4;g.add(m);const st=glaze('#ffd04a');const t=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.06:.13,f=i*Math.PI/5+.3;i?t.lineTo(Math.cos(f)*r,Math.sin(f)*r):t.moveTo(Math.cos(f)*r,Math.sin(f)*r)}g.add(mesh(new T.ExtrudeGeometry(t,{depth:.03,bevelEnabled:true,bevelSize:.025,bevelThickness:.03,bevelSegments:5}),st,.3,.6,-.01));return g}};
/* the savings jar: raw glaze that turns to gold from the foot up */
export function jar(){const p=prof(SHAPES.moon).map(([x,y])=>new T.Vector2(x,y)),u={uG:{value:0}},m=glaze('#fff8ec',.22);m.onBeforeCompile=s=>{s.uniforms.uG=u.uG;s.vertexShader='varying vec3 vO;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;');
  s.fragmentShader='varying vec3 vO;uniform float uG;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat an=atan(vO.x,vO.z),lv=uG*1.36-.02+(sin(an*5.+1.)*.025+sin(an*11.)*.013)*step(uG,.99)*step(.01,uG);float gd=step(vO.y,lv);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.6,.13)*mix(vec3(.5,.52,.3),vec3(1.2,1.18,1.1),smoothstep(.05,.95,vO.y)),gd);')
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=gd;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.2,gd);')};
 m.envMapIntensity=2.4;const o=new T.Mesh(new T.LatheGeometry(p,110),m);o.u=u;return o}
/* ceramics need a room to reflect and the same sun as the grass */
export function lit(w,gl){w.scene.environment=lit.e||(lit.e=studio(gl));w.sunL=new T.DirectionalLight('#fff',1);w.hem=new T.HemisphereLight('#fff','#6f8f3a',1);w.scene.add(w.sunL,w.hem);
 w.shine=()=>{const U=w.U;w.sunL.position.copy(U.uSun.value).multiplyScalar(10);w.sunL.color.copy(U.uSunC.value);w.sunL.intensity=1.35;w.hem.color.copy(U.uSky.value);w.hem.intensity=.9;w.scene.environmentIntensity=.35+U.uSunC.value.g*.4}}
