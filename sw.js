// Guarda a "casca" do app para abrir rápido e funcionar sem internet.
// Dados do GitHub nunca ficam presos aqui: o app busca sempre que pode.
// Só mexe nos caches da Central (os outros apps do mesmo endereço, como o Devocional, ficam intactos).
const VERSAO = 'central-v2';
const CASCA = ['./', 'index.html', 'style.css', 'app.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(CASCA)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('central-') && k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // GitHub, fontes: direto da rede
  // Rede primeiro (pega versões novas), cópia salva se estiver sem internet
  e.respondWith(
    fetch(e.request.url, { cache: 'no-cache' }).then((r) => {
      const copia = r.clone();
      caches.open(VERSAO).then((c) => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html')))
  );
});
