const CACHE='arcane-lab-12.0.0-beta';
const ASSETS=['./','./index.html','./assets/ux-4.1.css','./assets/visual-4.2.css','./manifest.webmanifest','./icons/arcane.svg','./data/patch-3.0.0.json','./data/world-3.0.0.json','./data/history.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('arcane-lab-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Never cache or serve offline responses to OAuth callback/query URLs or dynamic requests.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),scope=new URL(self.registration.scope);
 if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname)||u.search)return;
 if(!ASSETS.some(p=>new URL(p,scope).pathname===u.pathname))return;
 e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const copy=r.clone();try{await caches.open(CACHE).then(c=>c.put(e.request,copy));}catch{}}return r;}).catch(async()=>{const cached=await caches.match(e.request);if(cached)return cached;if(e.request.mode==='navigate'){const fallback=await caches.match(new URL('./index.html',scope));if(fallback)return fallback;}return new Response('Offline',{status:503});}));});
