// Limpeza: remove o service worker da página de teste e apaga o que ele guardou.
// Depois de rodar uma vez, não faz mais nada e o site volta a carregar normalmente da internet.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var chaves = await caches.keys();
    await Promise.all(chaves.map(function (k) { return caches.delete(k); }));
    await self.registration.unregister();
    var abas = await self.clients.matchAll({ type: 'window' });
    abas.forEach(function (c) { try { c.navigate(c.url); } catch (err) {} });
  })());
});
