/* People: one vase each, on the sill above the meadow. Closeness puts flowers in; kindness changes the vase. */
import {Still,SHAPES,GLAZES,PATTERNS,GOLDS,GREENS,FN,FL} from './still.js';
export const PAINT={daisy:'#fffdf4',poppy:'#f0441f',cornflower:'#3555e6',cosmos:'#ff8fbf',buttercup:'#ffc71f',lavender:'#8f6fe6',tulip:'#ff6f8f',scabious:'#b7a4f5'};
export const KINDS=Object.keys(FL),kind=k=>FL[k]?k:'scabious';export {FN};
export const EX={shape:{w:'a new shape',t:'New shape',set:SHAPES,list:['bubble','amphora','fluted','moon','twist'],ask:['Remember the small thing they said','Ask a question you don’t know the answer to','Plan something with no reason']},
 glaze:{w:'a new colour',t:'New colour',set:GLAZES,list:['tomato','cobalt','butter','pistachio','blush','milk'],ask:['Send a photo that made you think of them','Thank them for something old','Give one real compliment']},
 pattern:{w:'a new pattern',t:'New pattern',set:PATTERNS,list:['check','petal','stripe','dot','hills','wave'],ask:['Do one thing off their list','Write it by hand','Bring the good biscuits']},
 gold:{w:'gold',t:'Gold',set:GOLDS,list:['rim','drip','vein'],ask:['']}};
export function people(X){const{$,$$,stage,ptr,mobile,calm,lerp,cl}=X;let w,zoom=0;const P={cur:'poppy',thumbs:{},
 make(){w=this.w=new Still($('#gl3'),{mobile});return w},
 shot:()=>w.snap(300,400,{bare:false,pos:[0,2.1,10.5],at:[0,1.62,0],fov:20.5,turn:w.ang}),
 thumb(p){this.thumbs[p.id]=this.shot()},
 put(p,now=1){this.p=p;w.clear();w.strokes=p.strokes;Object.assign(w.cfg,p.cfg);w.shape(p.cfg.shape,1);w.greens(p.cfg.green,1);w.skin();p.fl.forEach((f,i)=>w.add(f.id,kind(f.k),i,1));w.turn=null;w.ang=w.va=0;w.water=8;w.drp=0},
 all(){const k=this.p;X.S.people.forEach(p=>{this.put(p);w.update(.01);this.thumb(p)});if(k)this.put(k)},
 enter(p,vista){w.vista(vista);w.light(X.S.mood,1);if(!Object.keys(this.thumbs).length)this.all();this.put(p);this.say(p.n);if(!calm){w.ang=-1.1;w.turn=0}},
 say(n){const f='300 300px Unbounded';document.fonts.load(f).then(()=>w.sign(n,f,{size:1,y:3}))},
 to(p){if(p==this.p)return;this.close();if(this.p)this.thumb(this.p);this.put(p);this.say(p.n);if(!calm)w.whirl()},
 give(p,f){if(w&&this.p==p){w.add(f.id,kind(f.k),p.fl.length-1);this.cur=PAINT[f.k]?f.k:this.cur}},
 take(p,id){if(w&&this.p==p&&w.born[id]){w.wilt(w.born[id]);delete w.born[id]}},
 colours(){const s=new Set(this.p.fl.map(f=>kind(f.k)));return KINDS.filter(k=>s.has(k))},col(){return this.cur=='ink'?'#1c1b4b':PAINT[this.cur]},
 pots(){const own=this.colours();if(this.cur!='ink'&&!own.includes(this.cur))this.cur=own[0]||'ink';return`<button data-a="pot" data-v="ink" style="--c:#1c1b4b" aria-pressed="${this.cur=='ink'}" aria-label="Ink"><i></i></button>`+KINDS.map(k=>`<button data-a="pot" data-v="${k}" style="--c:${PAINT[k]}" ${own.includes(k)?'':'disabled'} aria-pressed="${this.cur==k}" aria-label="${FN[k]}${own.includes(k)?'':', comes with the flower'}"><i></i></button>`).join('')+'<button class="wipe" data-a="wipe">Wipe</button>'},
 wipe(){w.strokes.length=0;w.skin()},
 /* three to choose from, tried on live */
 open:null,close(){if(this.open)$('[data-no]').click()},
 unlock(k,done){if(this.open)return;if(w.mk<1){w.mk=1;w.form(1)}const x=EX[k],p=this.p,now=p.cfg[k],n=p.ex[k]||0,pool=x.list.filter(o=>o!=now),o=[0,1,2].map(i=>pool[(n*3+i)%pool.length]).filter((a,i,s)=>s.indexOf(a)==i),near=k=='gold'?{pos:[0,2.2,9.4],at:[0,.9,0],fov:12.4}:{pos:[0,1.5,9.4],at:[0,.88,0],fov:12.4},im=o.map(a=>w.snap(220,240,{over:{[k]:a},...near}));
  let sel=null;this.open=k;const e=$('#pick');e.innerHTML=`<h2>You unlocked ${x.w}</h2><p>Choose one of ${o.length} for ${X.esc(p.n)}.</p><div>${o.map((a,i)=>`<button data-o="${a}" aria-pressed="false"><img src="${im[i]}" alt=""><span>${x.set[a].n||x.set[a]}</span></button>`).join('')}</div><footer><button data-no>Keep the old one</button><button data-ok disabled>Use this one</button></footer>`;e.hidden=false;document.body.classList.add('picking');X.ping(4);$('[data-o]',e).focus({preventScroll:true});
  e.onclick=z=>{const b=z.target.closest('button');if(!b)return;if(b.dataset.o){sel=b.dataset.o;w[k](sel);$$('[data-o]',e).forEach(q=>q.setAttribute('aria-pressed',q==b));$('[data-ok]',e).disabled=false;X.ping()}
   else{const ok='ok'in b.dataset;if(ok)p.cfg[k]=sel;else if(sel)w[k](now);p.ex[k]=n+1;this.open=null;e.hidden=true;document.body.classList.remove('picking');done(ok&&(x.set[sel].n||x.set[sel]))}};e.onkeydown=z=>{if(z.key=='Escape')$('[data-no]',e).click()}},
 cam(dt){const c=w.cam,a=stage.clientWidth/stage.clientHeight,sm=innerWidth<=820;zoom=lerp(zoom,this.open&&!sm?1:0,1-Math.exp(-dt*3.5));const hh=sm?3.9:lerp(4.75,8.3,zoom),mid=sm?1.5:lerp(1.22,-.12,zoom),D=9.4;c.fov=2*Math.atan(hh/2/D)*57.2958;c.position.set(ptr.nx*.3,mid+.5-ptr.ny*.1,D);c.lookAt(ptr.nx*.03,mid,0);
  if(w.sg){const W=hh*a*(D+1.735)/D,k=Math.min(W*(sm?.86:.5),hh*.92)/2.926;w.sg.scale.setScalar(k);w.sg.position.y=mid+hh*(sm?.3:.335)}
  const b=w.back,H=hh*(D+9)/D*1.12,W=Math.max(H*a,H*(w.ba||1.78));b.scale.set(W,W/(w.ba||1.78),1);b.position.y=mid-.35+(W/(w.ba||1.78)-H)*.2;b.position.x=-ptr.nx*.25;c.updateProjectionMatrix()},
 frame(dt){w.size(stage.clientWidth,stage.clientHeight);this.cam(dt);w.update(dt);w.render()},
 down(){const h=w.hit(ptr.nx,ptr.ny);this.g=h?'paint':'turn';w.turn=null;if(h){w.va=0;w.paintAt(h.uv,this.col(),1)}},
 move(dx){if(ptr.down){if(this.g=='paint'){const h=w.hit(ptr.nx,ptr.ny);if(h)w.paintAt(h.uv,this.col())}else if(this.g){w.ang+=dx*.008;w.va=dx*.12}return this.g=='paint'}return!!w.hit(ptr.nx,ptr.ny)},
 up(tap){if(this.g=='paint')X.save();else if(tap){const o=w.pick(ptr.nx,ptr.ny);if(o){w.wob=.7;X.toast(FN[o.userData.k]+', for '+this.p.n)}}this.g=null}};
 return P}
