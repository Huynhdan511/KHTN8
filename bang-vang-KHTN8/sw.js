// Cache để học sinh xem lại được cả khi mạng yếu / mất mạng.
// Tên cache bắt đầu bằng "khtn8-" để không xoá nhầm cache của website KHTN 6 (cùng tên miền github.io).
const CACHE = 'khtn8-v3';
const CORE = ['./', 'index.html', 'config.js', 'sims-data.js', 'bangvang.js', 'manifest.json', 'icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k.startsWith('khtn8-') && k !== CACHE).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

// Ưu tiên bản mới từ mạng, lỗi mạng thì dùng bản đã lưu.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match(req))
  );
});
