// v2.1.4
// No member information, credentials, or API responses are cached.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Network-only: no offline display of stale or private roster content.
