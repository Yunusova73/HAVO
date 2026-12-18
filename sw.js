const CACHE="havo-v1";
const CORE=["./","index.html","manifest.json","icons/icon-192.png","icons/icon-512.png","assets/06c7dcea9e.webp","assets/21a9542d70.webp","assets/24386edcbc.webp","assets/3434469dfd.webp","assets/42ac6e8e53.webp","assets/50f974e5ee.svg","assets/5acdb9ffd7.webp","assets/6d1ae6ac24.webp","assets/793c5c039c.webp","assets/9744b59703.webp","assets/98fff50b84.webp","assets/aee95d7ca4.webp","assets/b0a1543829.webp","assets/b7effe1e62.webp","assets/b8702eb0b4.webp","assets/e5ecc8846d.webp","assets/e73ef6931c.webp","assets/fdae999069.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin!==location.origin){if(u.hostname.endsWith("jsdelivr.net")){e.respondWith(caches.open(CACHE).then(c=>c.match(r).then(h=>h||fetch(r).then(n=>{c.put(r,n.clone());return n}))))}return}
 if(r.mode==="navigate"||u.pathname.endsWith(".html")||u.pathname.endsWith("/")){e.respondWith(fetch(r).then(n=>{const cp=n.clone();caches.open(CACHE).then(c=>c.put(r,cp));return n}).catch(()=>caches.match(r).then(h=>h||caches.match("index.html"))));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{const cp=n.clone();caches.open(CACHE).then(c=>c.put(r,cp));return n})))});
