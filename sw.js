const CACHE='arhq-cache-v14';
const ASSETS=['./','./index.html','./app.js','./firebase-sync.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET') return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin) return;
  // Always try the network first so the latest app shell and scripts are used.
  // Bypass the browser's ordinary HTTP cache for the app shell and JavaScript.
  const freshRequest = (request.mode === 'navigate' || /\/(index\.html|app\.js|sw\.js)$/.test(url.pathname))
    ? new Request(request, {cache:'no-store'}) : request;
  event.respondWith(fetch(freshRequest).then(response=>{
    if(response && response.ok){
      const copy=response.clone();
      caches.open(CACHE).then(cache=>cache.put(request,copy));
    }
    return response;
  }).catch(()=>caches.match(request).then(cached=>cached || (request.mode==='navigate'?caches.match('./index.html'):Response.error()))));
});
