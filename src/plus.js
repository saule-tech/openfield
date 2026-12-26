/* Plus: a one-time unlock, with no accounts and no server.
   A Stripe payment link takes the payment. Set it to send buyers back to
   https://openfield.day/?unlock={CHECKOUT_SESSION_ID}
   and Plus turns on in that browser. Until `link` is filled in, the app shows
   Plus as coming soon and nobody can pay. */
export const PLUS={
 price:'$19',
 link:'', // paste the Stripe payment link here, e.g. https://buy.stripe.com/...
 free:{islands:3,people:3}
};
/* Pressed-day pictures live in IndexedDB, so a whole year fits (localStorage holds about 5 MB). */
let p;const open=()=>p||(p=new Promise((ok,no)=>{const r=indexedDB.open('openfield',1);r.onupgradeneeded=()=>r.result.createObjectStore('pressed');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}));
const tx=(mode,f)=>open().then(d=>new Promise((ok,no)=>{const t=d.transaction('pressed',mode),s=t.objectStore('pressed'),r=f(s);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)}));
export const keep=(k,img)=>tx('readwrite',s=>s.put(img,k));
export async function pictures(){try{const[k,v]=await Promise.all([tx('readonly',s=>s.getAllKeys()),tx('readonly',s=>s.getAll())]);return new Map(k.map((x,i)=>[x,v[i]]))}catch(e){return new Map()}}
