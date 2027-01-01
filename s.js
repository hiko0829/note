(()=>{const $=i=>document.getElementById(i),C='n1',B=new URL('./',location),U=f=>new URL(f,B).href,en=new TextEncoder,de=new TextDecoder;
const db=f=>new Promise((ok,ng)=>{const r=indexedDB.open('n1',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onerror=()=>ng(r.error);r.onsuccess=()=>{const d=r.result,t=d.transaction('k','readwrite'),q=f(t.objectStore('k'));t.oncomplete=()=>{d.close();ok(q&&q.result)};t.onerror=t.onabort=()=>{d.close();ng(t.error)}}});
const get=k=>db(s=>s.get(k)).catch(()=>{}),put=(k,v)=>db(s=>v===undefined?s.delete(k):s.put(v,k)).catch(()=>{}),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s\u3000・、。,.\-_]/g,'');
const mk=async(p,v)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:un(v.s),iterations:v.n},await crypto.subtle.importKey('raw',en.encode(norm(p)),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['decrypt']);
const js=u=>new Promise((ok,ng)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=ng;document.head.append(s)});
const dec=async(k,b)=>{b=new Uint8Array(b);const z=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.subarray(0,12)},k,b.subarray(12));if('DecompressionStream'in window)return new Uint8Array(await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());if(!window.fflate)await js('z.js');return window.fflate.gunzipSync(new Uint8Array(z))};
const man=async(k,v)=>JSON.parse(de.decode(await dec(k,un(v.m))));
const hold=async()=>{try{return await caches.open(C)}catch{}};
const file=async f=>{const c=await hold(),h=c&&await c.match(U(f));if(h)return h.arrayBuffer();const r=await fetch(U(f));if(!r.ok)throw new Error('net');if(c)await c.put(U(f),r.clone()).catch(()=>{});return r.arrayBuffer()};
const fresh=async()=>{const r=await fetch(U('v.json'),{cache:'no-cache'});if(!r.ok)throw new Error('net');const v=await r.json();if(!v.s||!v.m)throw new Error('net');return v};
const say=t=>{$('er').textContent=t};
async function run(k,v,M){const h=de.decode(await dec(k,await file(M.core)));const d=new DOMParser().parseFromString(h,'text/html');
  const f0=window.fetch.bind(window);window.fetch=(u,o)=>typeof u==='string'&&M.f[u]?file(M.f[u]).then(b=>dec(k,b)).then(b=>new Response(b,{headers:{'content-type':'application/json'}})):f0(u,o);
  $('ls').remove();document.title=d.title;const q=s=>document.querySelector(s),tc=d.querySelector('meta[name=theme-color]');if(tc)q('meta[name=theme-color]').content=tc.content;q('meta[name=apple-mobile-web-app-title]').content=d.title;
  for(const e of d.head.querySelectorAll('style,link[rel=stylesheet]'))document.head.append(document.importNode(e,true));
  const ss=[...d.querySelectorAll('script')].map(s=>{s.remove();return s.textContent});document.body.replaceChildren(...[...d.body.childNodes].map(n=>document.importNode(n,true)));
  for(const t of ss){const s=document.createElement('script');s.textContent=t;document.body.append(s)}
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch{}
  let rd=0,bs=0,at=0;const ck=async()=>{if(bs||rd||Date.now()-at<6e4)return;bs=1;at=Date.now();try{let n;try{n=await fresh()}catch{return}const c=await hold();
      if(n.s!==v.s||n.n!==v.n){await put('v',n);await put('k');rd=1;return}
      const N=n.m===v.m?M:await man(k,n),L=[N.core,...Object.values(N.f)];if(n.m!==v.m)at=0;for(const f of L)await file(f);if(n.m!==v.m){await put('v',n);rd=1}
      else if(c){const ok=new Set(L.map(U));for(const r of await c.keys())if(/\.bin$/.test(r.url)&&!ok.has(r.url))await c.delete(r)}}catch{}finally{bs=0}};
  setTimeout(ck,4000);document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(rd&&/^#?$|^#(g\d+(-\w+)?|(kanken|eiken|rekishi)(-\d+)?|tests|kokki|game|cards-\d|settei|about)$/.test(location.hash))location.reload();else ck()})}
async function start(){if('serviceWorker'in navigator)navigator.serviceWorker.register('w.js',{updateViaCache:'none'}).catch(()=>{});
  const k=await get('k');let v=await get('v');if(k&&v){let M;try{M=await man(k,v)}catch{}if(M){try{return await run(k,v,M)}catch(e){if(e.message!=='net'&&e.name!=='TypeError'){await put('v')}ask('つながりませんでした。電波のよいところで、もう一度開いてください。');return}}}ask('')}
function ask(m){const io=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);$('ad').hidden=!(io&&navigator.standalone!==true);$('lk').hidden=false;say(m);const b=document.querySelector('#lk button');
  document.querySelector('#lk form').onsubmit=async e=>{e.preventDefault();const p=$('pw').value;if(!norm(p))return say('合言葉を入れてください。');b.disabled=true;b.textContent='たしかめています…';say('');
    try{const v=await fresh(),k=await mk(p,v);let M;try{M=await man(k,v)}catch{say('合言葉がちがいます。もう一度入れてください。');return}b.textContent='開いています…';await file(M.core);await put('k',k);await put('v',v);await run(k,v,M)}
    catch{say('つながりませんでした。電波のよいところで、もう一度ためしてください。')}finally{b.disabled=false;b.textContent='開く'}}}
start()})();
