const CACHE="crab-v2-20261022";
const FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","fonts/lato-400.woff2","fonts/lato-700.woff2","fonts/lato-900.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  if(r.mode==="navigate"){ // app page: try the network briefly so updates arrive, else use the saved copy
    e.respondWith(Promise.race([fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put("index.html",c));return res;}),new Promise((_,rej)=>setTimeout(rej,3000))]).catch(()=>caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r)));
});
