const C='n1',F=['./','s.js','z.js','m.webmanifest','a.png','b.png'],U=f=>new URL(f,location).href;
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(f=>fetch(U(f),{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return c.put(U(f),r)})))))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);u.search='';u.hash='';
  if(F.some(f=>U(f)===u.href))e.respondWith(caches.open(C).then(async c=>{const h=await c.match(u.href),n=fetch(u.href,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(u.href,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}));
  else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone()).catch(()=>{});return r}))});
