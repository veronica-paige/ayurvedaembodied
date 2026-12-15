const C='agni-guide-v1';const SHELL=['/guide/','/guide/manifest.webmanifest','/guide/icon-192.png','/assets/veronica-voice.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.origin===location.origin&&(u.pathname.startsWith('/guide/')||u.pathname.startsWith('/assets/')||u.pathname.startsWith('/audio/'))){
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!u.pathname.endsWith('.mp3')){const cp=r.clone();caches.open(C).then(c=>c.put(u.pathname==='/guide/index.html'?'/guide/':e.request,cp));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('/guide/'))));}
 else if(u.host.includes('fonts.g')){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;})));}});
