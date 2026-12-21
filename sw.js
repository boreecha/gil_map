const C='gil-v1';
const LIBS=['https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js','https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.9.2/proj4.js','https://cdn.jsdelivr.net/npm/shpjs@4.0.4/dist/shp.min.js'];
const APP=['./','./index.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll([...APP,...LIBS])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 const u=e.request.url;
 if(LIBS.includes(u)){e.respondWith(caches.match(u).then(r=>r||fetch(e.request)));return}
 if(!APP.some(a=>new URL(a,self.location).href===u.split(/[?#]/)[0]))return;   // 지도·API 요청은 저장하지 않음
 e.respondWith((async()=>{const c=await caches.open(C),key=u.split(/[?#]/)[0];
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(key,r.clone());return r});
  const old=await c.match(key);if(!old)return net;
  return Promise.race([net,new Promise(res=>setTimeout(()=>res(old),3000))]).catch(()=>old)})())});
