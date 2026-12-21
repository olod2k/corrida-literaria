// Rede primeiro; se falhar ou passar de 3 s, usa a cópia guardada.
const C='corrida-v3';
const FILES=['./','index.html','manifest.webmanifest','icon.svg','icon-180.png','fonts/press-start-2p.woff2','fonts/vt323.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(q,r.clone())}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{
    const saved=await caches.match(q,{ignoreSearch:true});
    if(!saved)return net;
    const late=new Promise(ok=>setTimeout(ok,3000,saved));
    return Promise.race([net.then(r=>r.ok?r:saved).catch(()=>saved),late]);
  })());
});
