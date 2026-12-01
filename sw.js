const CACHE='kapital-shell-v42';
const BASE='/kapital-app/';
const ASSETS=[BASE,BASE+'index.html',BASE+'style.css',BASE+'app.js',BASE+'manifest.webmanifest',BASE+'icon-192.png',BASE+'icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kapital-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(BASE))return;event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(req);if(cached){fetch(req).then(r=>{if(r.ok)cache.put(req,r.clone())}).catch(()=>{});return cached;}try{const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response;}catch(err){if(req.mode==='navigate'){const fallback=await cache.match(BASE+'index.html')||await cache.match(BASE);if(fallback)return fallback;}throw err;}})());});
