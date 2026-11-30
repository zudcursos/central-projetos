/* Service worker: guarda o app no celular para funcionar sem internet.
   Ao publicar uma versão nova, mude o número abaixo. */
const CACHE = 'com-maria-v2';
const ARQUIVOS = ['./','index.html','css/app.css','js/config.js','js/oracoes.js','js/app.js','data/devocionais.json','data/evangelhos.json',
  'img/maria-gracas.jpg','img/maria-conceicao.jpg','icons/icon-192.png','icons/icon-180.png','icons/favicon.png','manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => {
    const rede = fetch(e.request).then(r => { if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; }).catch(() => hit);
    return hit || rede;
  }));
});
