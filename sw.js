const C='hn-adm-v4';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>{const n=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>m||c.match('./'));return m||n})));
});
