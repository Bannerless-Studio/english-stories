const CACHE = 'english-stories-v1';
const ASSETS = ["./","./index.html","./sw.js","./audio/praise1.mp3","./audio/praise2.mp3","./audio/praise3.mp3","./audio/try.mp3","./audio/s01_p1.mp3","./audio/s01_p2.mp3","./audio/s01_p3.mp3","./audio/s01_q1.mp3","./audio/s01_q2.mp3","./audio/s01_q3.mp3","./audio/s02_p1.mp3","./audio/s02_p2.mp3","./audio/s02_p3.mp3","./audio/s02_q1.mp3","./audio/s02_q2.mp3","./audio/s02_q3.mp3","./audio/s03_p1.mp3","./audio/s03_p2.mp3","./audio/s03_p3.mp3","./audio/s03_q1.mp3","./audio/s03_q2.mp3","./audio/s03_q3.mp3","./audio/s04_p1.mp3","./audio/s04_p2.mp3","./audio/s04_p3.mp3","./audio/s04_q1.mp3","./audio/s04_q2.mp3","./audio/s04_q3.mp3","./audio/s05_p1.mp3","./audio/s05_p2.mp3","./audio/s05_p3.mp3","./audio/s05_p4.mp3","./audio/s05_q1.mp3","./audio/s05_q2.mp3","./audio/s05_q3.mp3","./audio/s06_p1.mp3","./audio/s06_p2.mp3","./audio/s06_p3.mp3","./audio/s06_p4.mp3","./audio/s06_q1.mp3","./audio/s06_q2.mp3","./audio/s06_q3.mp3","./audio/s07_p1.mp3","./audio/s07_p2.mp3","./audio/s07_p3.mp3","./audio/s07_p4.mp3","./audio/s07_q1.mp3","./audio/s07_q2.mp3","./audio/s07_q3.mp3","./audio/s08_p1.mp3","./audio/s08_p2.mp3","./audio/s08_p3.mp3","./audio/s08_p4.mp3","./audio/s08_q1.mp3","./audio/s08_q2.mp3","./audio/s08_q3.mp3","./audio/s09_p1.mp3","./audio/s09_p2.mp3","./audio/s09_p3.mp3","./audio/s09_p4.mp3","./audio/s09_q1.mp3","./audio/s09_q2.mp3","./audio/s09_q3.mp3","./audio/s10_p1.mp3","./audio/s10_p2.mp3","./audio/s10_p3.mp3","./audio/s10_p4.mp3","./audio/s10_q1.mp3","./audio/s10_q2.mp3","./audio/s10_q3.mp3","./audio/s11_p1.mp3","./audio/s11_p2.mp3","./audio/s11_p3.mp3","./audio/s11_p4.mp3","./audio/s11_q1.mp3","./audio/s11_q2.mp3","./audio/s11_q3.mp3","./audio/s12_p1.mp3","./audio/s12_p2.mp3","./audio/s12_p3.mp3","./audio/s12_p4.mp3","./audio/s12_q1.mp3","./audio/s12_q2.mp3","./audio/s12_q3.mp3","./audio/s13_p1.mp3","./audio/s13_p2.mp3","./audio/s13_p3.mp3","./audio/s13_p4.mp3","./audio/s13_q1.mp3","./audio/s13_q2.mp3","./audio/s13_q3.mp3","./audio/s14_p1.mp3","./audio/s14_p2.mp3","./audio/s14_p3.mp3","./audio/s14_p4.mp3","./audio/s14_q1.mp3","./audio/s14_q2.mp3","./audio/s14_q3.mp3","./audio/s15_p1.mp3","./audio/s15_p2.mp3","./audio/s15_p3.mp3","./audio/s15_p4.mp3","./audio/s15_q1.mp3","./audio/s15_q2.mp3","./audio/s15_q3.mp3","./audio/s16_p1.mp3","./audio/s16_p2.mp3","./audio/s16_p3.mp3","./audio/s16_p4.mp3","./audio/s16_q1.mp3","./audio/s16_q2.mp3","./audio/s16_q3.mp3","./audio/s17_p1.mp3","./audio/s17_p2.mp3","./audio/s17_p3.mp3","./audio/s17_p4.mp3","./audio/s17_q1.mp3","./audio/s17_q2.mp3","./audio/s17_q3.mp3","./audio/s18_p1.mp3","./audio/s18_p2.mp3","./audio/s18_p3.mp3","./audio/s18_p4.mp3","./audio/s18_q1.mp3","./audio/s18_q2.mp3","./audio/s18_q3.mp3","./audio/s19_p1.mp3","./audio/s19_p2.mp3","./audio/s19_p3.mp3","./audio/s19_p4.mp3","./audio/s19_q1.mp3","./audio/s19_q2.mp3","./audio/s19_q3.mp3","./audio/s20_p1.mp3","./audio/s20_p2.mp3","./audio/s20_p3.mp3","./audio/s20_p4.mp3","./audio/s20_q1.mp3","./audio/s20_q2.mp3","./audio/s20_q3.mp3"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res && res.ok && e.request.url.startsWith(self.location.origin)) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
