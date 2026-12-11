/* Simpan kerangka aplikasi agar bisa dibuka tanpa sinyal. Laporan ada di IndexedDB. */
const V='sv-v10';
const FILES=['./','index.html','config.js','fields.js','common.js','lists.js','form.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('sv-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
  const net=fetch(u.href,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r});
  if(!hit)return net;
  const slow=new Promise(res=>setTimeout(()=>res(hit),4000));
  return Promise.race([net.catch(()=>hit),slow])}))});
