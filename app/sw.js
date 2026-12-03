// Offline-Speicher. Der Name ändert sich mit jedem Build, alte Stände werden gelöscht.
const CACHE="pflegecoach-b4e65e9a2d";
const FILES=["./", "index.html", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("pflegecoach-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 if(r.mode==="navigate"){
  // sofort aus dem Speicher starten, im Hintergrund aktualisieren
  e.respondWith(caches.open(CACHE).then(c=>c.match("index.html").then(hit=>{const net=fetch(r).then(res=>{if(res.ok&&!res.redirected)c.put("index.html",res.clone());return res});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net})));
  return}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r)))});
