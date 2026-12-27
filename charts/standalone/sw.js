const cacheName = "eg-shell-__BUILD__";
const files = ["/","/app.js","/app.css","/manifest.webmanifest","/icon-180.png","/icon-192.png","/icon-512.png","/icon-maskable.png"];
self.addEventListener("install",e=>e.waitUntil((async()=>{
  const cache = await caches.open(cacheName);
  await cache.addAll(files.map(path=>new Request(path,{cache:"reload"})));
  // An installed PWA can outlive other tabs for days. Take over future loads
  // immediately, without navigating away from drawings in progress.
  await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for (const key of await caches.keys())
    if (key.startsWith("eg-shell-") && key!==cacheName) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
  const url = new URL(e.request.url);
  if (e.request.method!=="GET" || url.origin!==location.origin || !files.includes(url.pathname)) return;
  e.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(url.pathname)) || fetch(e.request)));
});
