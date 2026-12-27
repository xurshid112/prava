// PRAVA YANGI — oflayn rejim: avval tarmoq, internet bo'lmasa saqlangan nusxa
const C = "prava-offline-v1";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).catch(() =>
    caches.open(C).then(c => c.match(e.request, {ignoreSearch: false}).then(r => r || c.match(e.request, {ignoreSearch: true})))
      .then(r => r || Response.error())));
});
