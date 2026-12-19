const C='huakai-v12',FILES=["./", "index.html", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png", "peerjs.min.js", "fonts/alfa-slab-one-latin-400-normal.woff2", "fonts/alfa-slab-one-latin-ext-400-normal.woff2", "fonts/nunito-latin-600-normal.woff2", "fonts/nunito-latin-700-normal.woff2", "fonts/nunito-latin-800-normal.woff2", "fonts/nunito-latin-ext-600-normal.woff2", "fonts/nunito-latin-ext-700-normal.woff2", "fonts/nunito-latin-ext-800-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // Pages and scripts check the server for a newer copy first, then fall back to the saved copy offline.
  const fresh=e.request.mode==='navigate'||/\.(html|js|json)$|\/$/.test(u.pathname);
  e.respondWith(fetch(e.request,fresh?{cache:'no-cache'}:undefined).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
