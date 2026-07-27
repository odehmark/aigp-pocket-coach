const CACHE='aigp-pocket-coach-v33-review-1';
const ASSETS=['./','index.html','phase32.js','phase33.js','phase33-review.js','styles.css','app.js','manifest.webmanifest','data/questions.json','data/phase3.2-difficulty-sample.json','data/phase3.2-format-technical-sample.json','icons/icon-192.svg','icons/icon-512.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{const copy=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return resp;}).catch(()=>caches.match('index.html')))));
