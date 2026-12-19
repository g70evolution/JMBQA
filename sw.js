// เก็บหน้าแอปไว้ในเครื่อง: เปิดได้เร็วและเปิดได้แม้เน็ตหลุด
// ใช้ของใหม่จากเน็ตก่อน แต่ถ้าเน็ตช้าเกิน 2.5 วินาที ใช้ของที่เก็บไว้เลย (ของใหม่ยังโหลดต่อเบื้องหลัง ใช้ในการเปิดครั้งถัดไป)
const C = 'jmbqa-v2';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon-192.png']))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // ไม่ยุ่งกับการเรียก Apps Script
  const net = fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; });
  e.respondWith(new Promise(ok => {
    let done = false; const fin = r => { if (!done && r) { done = true; ok(r); } };
    const t = setTimeout(() => caches.match(e.request).then(fin), 2500);
    net.then(r => { clearTimeout(t); fin(r); }, () => { clearTimeout(t); caches.match(e.request).then(r => r ? fin(r) : fin(Response.error())); });
  }));
  e.waitUntil(net.catch(() => {}));
});
