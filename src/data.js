/* One set of data behind every tab. Everything here is example content. */
export const NAME={cornflower:'Cornflower',poppy:'Poppy',daisy:'Daisy',buttercup:'Buttercup',cosmos:'Cosmos',scabious:'Scabious',lavender:'Lavender',forget:'Forget-me-not',tulip:'Tulip'};
export const MANY={cornflower:'Cornflowers',poppy:'Poppies',daisy:'Daisies',buttercup:'Buttercups',cosmos:'Cosmos',lavender:'Lavender',scabious:'Scabious',tulip:'Tulips',forget:'Forget-me-nots'};
export const COL={cornflower:'#4c6cf0',poppy:'#f2442a',daisy:'#fffdf4',buttercup:'#ffcf24',cosmos:'#f37fb6',scabious:'#9b7be0',lavender:'#7a5fd0',forget:'#6fb6ff',tulip:'#ff7a5c'};
/* every area of life has its flower */
export const AREAS=[['Move','daisy'],['Care','poppy'],['Work','cornflower'],['Home','lavender'],['People','cosmos'],['Joy','buttercup']];
export const areaOf=k=>(AREAS.find(a=>a[1]==k)||['Extra'])[0];
const pad=n=>String(n).padStart(2,'0');
export const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
export const day=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d};
export const D=n=>iso(day(n));
export const TODAY=D(0);
export const SKIES=[['Stormy',.95,'#434a5c','#8b93a1'],['Grey',.65,'#8d99a6','#cfd5d9'],['Hazy',.35,'#b5c6d3','#f2ead8'],['Fair',0,'#3d86da','#c8e3f7'],['Golden',-1,'#f2914c','#ffe08c']];
let n=0;const id=()=>'i'+(++n)+Date.now().toString(36).slice(-4);
const t=(d,n,h,sp,o={})=>({id:id(),day:D(d),n,h,sp,done:0,...o});
const habit=(n,wk,o={})=>({id:id(),n,wk,done:0,...o});
export function seed(){
 const isl=[
  {id:'morning',n:'Morning',thing:'cup',sp:['buttercup','daisy'],lush:['#47692a','#5f8a2e','#a9c64c'],line:'Before the day gets loud',items:[habit('Open the curtains',[1,1,1,0,1,1]),habit('Glass of water first',[1,1,0,1,1,1]),habit('Ten slow minutes',[0,1,1,0,1,0]),habit('Write one line',[0,1,0,0,1,1])],steps:[['Curtains',2],['Water',1],['Slow minutes',10],['One line',3]]},
  {id:'move',n:'Move',thing:'ball',sp:['poppy','daisy'],lush:['#3f6a2c','#4f8a34','#98c152'],line:'Anything that gets you moving',items:[habit('Gentle stretch',[1,1,0,1,1,1]),habit('A walk outside',[1,0,1,1,0,1]),habit('Take the stairs',[0,1,0,0,1,0])],mins:[25,40,15,30,50,20]},
  {id:'kitchen',n:'Kitchen',thing:'pear',sp:['tulip','buttercup'],lush:['#4a6b28','#6a9430','#b8cc50'],line:'Dinner, groceries and what needs eating',items:[habit('Cook something green',[1,0,1,0,0,1]),habit('Clear the sink',[1,1,1,0,1,0]),habit('Fruit on the table',[0,0,1,0,0,0])],
   meals:['Herby grain bowl','Tomato basil pasta','Roast veg salad','Spring frittata','Carrot ginger soup','Flatbread, greens','Peanut noodles'],shop:[['Kale',0],['Lemons',0],['Eggs',1],['Sourdough',0],['Chickpeas',0]],use:'Spinach and half a lemon'},
  {id:'home',n:'Home',thing:'house',sp:['lavender','cosmos'],lush:['#3d6530','#4d7f36','#93b84e'],line:'Small jobs, before they get big',items:[habit('Water the plants',[0,0,1,0,0,0]),habit('Ten-minute tidy',[0,1,0,0,0,1]),habit('Fresh sheets',[0,0,0,0,1,0]),habit('Post and papers',[0,0,0,0,0,0])],fix:[['Bathroom tap drips',0],['Change smoke alarm battery',0],['Hang the hallway print',1]],plants:[['Monstera','in 2 days'],['Basil','today'],['Olive tree','Friday']]},
  {id:'evening',n:'Evening',thing:'moon',sp:['scabious','lavender','forget'],lush:['#34602f','#467a3c','#86ad56'],line:'How the day lands',items:[habit('Evening skincare',[1,1,1,1,0,1]),habit('Phone out of the bedroom',[0,1,1,0,1,1]),habit('Read in bed',[1,1,0,1,1,1])],bed:22.5}];
 const people=[
  {id:'gran',n:'Gran',rel:'Grandmother',bd:9,last:6,cfg:{shape:'amphora',glaze:'tomato',pattern:'check',green:'eucalyptus',gold:'none'},fl:['poppy','daisy','cosmos'],ways:[['Call her on the landline','cosmos'],['Ask for the plum cake recipe','buttercup'],['Post her the garden photos','daisy']],note:'Hearing is better on the left. Loves freesias.'},
  {id:'mia',n:'Mia',rel:'Best friend',bd:41,last:2,cfg:{shape:'bubble',glaze:'cobalt',pattern:'petal',green:'leaf',gold:'none'},fl:['cornflower','tulip','daisy','lavender','cosmos'],ways:[['Reply to her voice note','tulip'],['Book the pottery class','poppy'],['Send her that song','cornflower']],note:'Starts the new job on the 4th. Ask how it went.'},
  {id:'dad',n:'Dad',rel:'Father',bd:118,last:12,cfg:{shape:'bud',glaze:'bisque',pattern:'none',green:'leaf',gold:'none'},fl:[],ways:[['Sunday walk, his route','daisy'],['Ask about the radio he’s fixing','buttercup'],['Cook for him once this month','poppy']],note:'Knee check on Thursday. Won’t mention it himself.'},
  {id:'noa',n:'Noa',rel:'Niece, six',bd:23,last:4,cfg:{shape:'fluted',glaze:'butter',pattern:'dot',green:'fern',gold:'rim'},fl:['buttercup','cosmos'],ways:[['Draw her a postcard','cosmos'],['Read the fox book on video','tulip'],['Teach her to press flowers','scabious']],note:'Currently: foxes, glitter, the number seven.'}];
 people.forEach(p=>{p.strokes=[];p.ex={shape:0,glaze:0,pattern:0};p.ways=p.ways.map(w=>({id:id(),n:w[0],k:w[1],done:0}));p.fl=p.fl.map(k=>({id:id(),k}))});
 const mv=isl[1].items[0],wp=isl[3].items[0],cg=people[0].ways[0],sk=isl[4].items[0];
 const tasks=[t(0,'Gentle stretch',7,'daisy',{isl:'move',lk:mv.id,done:1}),t(0,'Plan three things',8,'cornflower',{done:1}),t(0,'Team check-in',9.5,'cornflower'),t(0,'Finish the design deck',10.5,'cornflower'),t(0,'Lunch walk',12.5,'daisy'),t(0,'Water the plants',16,'lavender',{isl:'home',lk:wp.id}),t(0,'Call Gran',18,'cosmos',{who:'gran',lk:cg.id}),t(0,'Evening skincare',21,'poppy',{isl:'evening',lk:sk.id}),
  t(1,'Dentist',9,'poppy'),t(1,'Deck review with Ines',14,'cornflower'),t(1,'Dad’s knee check',16.5,'cosmos',{who:'dad'}),t(2,'Pottery class with Mia',18.5,'cosmos',{who:'mia'}),t(2,'Buy lemons and kale',12,'lavender'),t(3,'Market, early',9,'buttercup'),t(3,'Long walk',15,'daisy'),t(4,'Sunday lunch',13,'cosmos',{who:'dad'}),t(5,'Quarter plan',10,'cornflower'),t(6,'Swim',7.5,'daisy'),t(7,'Haircut',17,'poppy'),t(9,'Gran’s birthday',12,'cosmos',{who:'gran'}),t(12,'Rent and bills',9,'lavender'),t(14,'Train to the coast',8.5,'buttercup')];
 mv.done=1;
 return{v:1,day:TODAY,name:'Alex',plan:'free',tasks,isl,people,basket:{daisy:1,cornflower:1},water:2,mood:3,moods:[3,1,2,4,3,0],found:[],sits:0,
  goals:[{id:'coast',n:'A week by the sea',have:640,goal:900},{id:'rain',n:'Rainy days',have:1250,goal:3000},{id:'bike',n:'A yellow bike',have:85,goal:420}],spend:[['Groceries',212,320],['Eating out',96,120],['Getting around',48,90],['Little joys',37,60]],bills:[['Rent',980,3,0],['Internet',29,6,0],['Phone',18,8,0],['Music',11,12,0]],wait:[{id:id(),n:'Ceramic lamp',amt:85,h:19},{id:id(),n:'Running shoes',amt:120,h:0}],
  sleep:[7.2,6.4,7.8,8.1,6.9,7.6],meds:[['Vitamin D','with lunch',0],['Magnesium','before bed',0]],appts:[['Dentist',1,'9:00'],['GP check-up',5,'10:00'],['Physio',12,'14:30']],grat:['Warm tea, the good cup','The light in the kitchen at four'],breaths:0,
  notes:[{id:id(),f:'Plans',t:'This week',sp:'cornflower',at:0,b:'Protect two quiet mornings.\nOne proper rest evening.\nCall Gran before Sunday.\n\nKeep the deck small. It doesn’t need to be perfect, it needs to be clear.'},{id:id(),f:'Thoughts',t:'First frost',sp:'daisy',at:2,b:'Walked the long way home. Everything was crunchy and nobody else was out.'},{id:id(),f:'Good things',t:'Plum cake',sp:'poppy',at:3,b:'Gran says the secret is “more butter than you would admit to”.'},{id:id(),f:'Plans',t:'A week by the sea',sp:'forget',at:6,b:'Train on the 30th. Pack the thick jumper, two books, no laptop.'}],
  rules:[['No meetings before ten',1],['Work stops at five',1],['Wait a day before buying over $50',1],['One evening a week with nothing in it',0]],pressed:[]}}
/* what grew on days gone by, steady for each date */
export function past(isoDay){let h=7;for(const c of isoDay)h=(h*31+c.charCodeAt(0))>>>0;const r=()=>(h=(h*1103515245+12345)>>>0)/4294967296;r();const k=2+Math.floor(r()*6),o=[];for(let i=0;i<k;i++)o.push(AREAS[Math.floor(r()*6)][1]);return o}
export const PASTN={daisy:['Walk by the river','Morning stretch','Swim'],poppy:['Skincare','Long bath','Doctor’s call'],cornflower:['Deck, first draft','Inbox to zero','Budget review'],lavender:['Laundry','Hoovered the stairs','Repotted the basil'],cosmos:['Coffee with Mia','Called Dad','Letter to Gran'],buttercup:['Read in the park','Baked bread','Cinema']};
