// Minimal service worker: makes the page installable. It never caches - settings.json must always be fresh -
// so page loads are left to the browser and other GETs pass through.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.mode === 'navigate') return;   // page loads stay with the browser
  e.respondWith(fetch(e.request));
});
