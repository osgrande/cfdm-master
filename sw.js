// Complementos de Matemáticas · Máster — service worker. Cambia VERSION cada vez que subas archivos nuevos.
const VERSION='cfdm-2026-11-29-1';
const FILES=['./','index.html','data.json','manifest.json','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','img/p22_004.jpg','img/p22_006.jpg','img/p22_008.jpg','img/p22_009.jpg','img/p22_010.jpg','img/p22_012.jpg','img/p22_013.jpg','img/p22_014.jpg','img/p22_016.jpg','img/p22_017.jpg','img/p22_018.jpg','img/p22_020.jpg','img/p22_021.jpg','img/p22_022.jpg','img/p22_023.jpg','img/p22_024.jpg','img/p22_031.jpg','img/p22_032.jpg','img/p22_033.jpg','img/p22_034.jpg','img/pg015.jpg','img/pg019.jpg','img/pg042.jpg','img/pg194.jpg','img/pg263.jpg','img/pg278.jpg','img/pg285.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// Primero la red (versión más reciente si hay conexión); sin conexión, la copia guardada.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
