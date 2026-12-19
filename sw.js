// เก็บหน้าแอปไว้ในเครื่อง: เปิดได้เร็วและเปิดได้แม้เน็ตหลุด (ใช้ของใหม่จากเน็ตก่อนเสมอ ถ้าไม่ได้ค่อยใช้ของที่เก็บไว้)
const C = 'jmbqa-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon-192.png']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // ไม่ยุ่งกับการเรียก Apps Script
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request)));
});
