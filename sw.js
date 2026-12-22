// Service worker minimal — hanya agar Chrome menganggap app installable.
// Tidak ada offline cache: app butuh sinkron ke Google Sheets.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {}); // network saja
