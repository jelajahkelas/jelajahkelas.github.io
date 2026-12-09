// Cepat dibuka: aplikasi langsung tampil dari salinan di HP, versi terbaru diunduh diam-diam dan dipakai saat dibuka berikutnya.
// Nama cache tetap (tidak ikut versi) supaya pembaruan tidak menghapus semua salinan dan memaksa unduh ulang seluruh aplikasi.
const CACHE = 'jelas-app';
const SW_V = 530; // naikkan hanya jika sw.js sendiri berubah
// AI pendeteksi push-up (MediaPipe, versi tetap): disimpan terpisah supaya tidak diunduh ulang setiap pembaruan.
const MP_CACHE = 'jk-mediapipe-0.10.14';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== MP_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Pustaka Firebase berversi tetap: simpan sekali supaya aplikasi tetap terbuka saat offline.
  if (url.origin === 'https://www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); return res;
    })));
    return;
  }
  if ((url.origin === 'https://cdn.jsdelivr.net' && url.pathname.startsWith('/npm/@mediapipe/tasks-vision@0.10.14/')) || (url.origin === 'https://storage.googleapis.com' && url.pathname.startsWith('/mediapipe-models/'))) {
    e.respondWith(caches.open(MP_CACHE).then(c => c.match(req.url).then(r => r || fetch(req).then(res => { if (res.ok) c.put(req.url, res.clone()).catch(() => {}); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return;
  if (req.headers.has('range')) return; // potongan audio/video: biarkan browser yang mengatur
  if (url.pathname.includes('/vid/')) return; // suara narasi & waktu.json: selalu terbaru dari internet
  const ok = res => res && res.ok && res.type === 'basic';
  // 1) Berkas berversi (app.js?v=530 dst.) tidak pernah berubah: ambil dari HP kalau ada. Versi lama berkas yang sama dibuang.
  if (url.searchParams.has('v') && req.mode !== 'navigate') {
    const key = url.origin + url.pathname + url.search;
    e.respondWith(caches.open(CACHE).then(c => c.match(key).then(hit => hit || fetch(req).then(res => {
      if (ok(res)) { const copy = res.clone(); c.put(key, copy).then(() => c.keys()).then(ks => ks.forEach(k => { const u = new URL(k.url); if (u.pathname === url.pathname && u.search && u.search !== url.search) c.delete(k); })).catch(() => {}); }
      return res;
    }))));
    return;
  }
  // 2) Halaman dan berkas lain: tampilkan salinan di HP seketika, sambil memperbarui salinannya di belakang layar.
  //    Belum ada salinan → tunggu internet. Internet mati → pakai salinan.
  const isApp = url.pathname === '/' || url.pathname.endsWith('/index.html') && !url.pathname.includes('/belajar/');
  const key = req.mode === 'navigate' ? (isApp ? './' : url.origin + url.pathname) : url.origin + url.pathname;
  const net = (req.mode === 'navigate' ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req, { cache: 'no-cache' })).then(res => {
    if (ok(res)) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}); }
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith(caches.match(key).then(hit => hit || net.catch(() => req.mode === 'navigate' && isApp ? caches.match('./') : Response.error()).then(r => r || Response.error())));
});

// Pemberitahuan tantangan: tombol Terima / Tolak, atau ketuk untuk membuka aplikasi.
self.addEventListener('notificationclick', e => {
  const d = e.notification.data || {}; const action = e.action || 'open';
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    if (d.type === 'task' && d.tid) {
      if (list.length) { list[0].postMessage({ task: d.tid }); return list[0].focus && list[0].focus(); }
      return self.clients.openWindow('./?tugas=' + encodeURIComponent(d.tid) + '&n=1');
    }
    if (d.type === 'liga' || d.type === 'daily' || d.type === 'streak') {
      const tab = d.type === 'liga' ? 'liga' : 'belajar';
      if (list.length) { list[0].postMessage({ go: tab }); return list[0].focus && list[0].focus(); }
      return self.clients.openWindow('./?buka=' + tab + '&n=1');
    }
    const msg = { inv: d.inv, code: d.code, action };
    if (list.length) { const c = list[0]; c.postMessage(msg); return c.focus && c.focus(); }
    if (!d.code && !d.inv) return self.clients.openWindow('./?n=1');
    return self.clients.openWindow('./?tantang=' + encodeURIComponent(d.code || '') + (d.inv ? '&inv=' + encodeURIComponent(d.inv) + '&act=' + (action === 'decline' ? 'decline' : 'accept') : '') + '&n=1');
  }));
});

// Notifikasi dari server (Firebase Cloud Messaging) tetap muncul walaupun aplikasi tertutup.
self.addEventListener('push', e => {
  let d = {};
  try { const j = e.data ? e.data.json() : {}; d = j.data || j; } catch (_) {}
  const opt = { body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/badge-96.png?v=2', tag: d.inv ? 'inv-' + d.inv : (d.type || 'jelas'),
    renotify: true, vibrate: [200, 100, 200], data: d };
  if (d.type === 'invite') {
    if (d.exp && Date.now() > +d.exp) return;
    // server lama: ubah teks ke gaya baru
    if (!d.exp && / menantangmu!$/.test(d.title || '')) {
      const nm = d.title.replace(/ menantangmu!$/, ''), sj = String(d.body || '').split(' · ')[0].replace(/\. Terima tantangannya\?$/, '');
      d.title = `${nm} menantangmu tanding${sj ? ' ' + sj : ''}!`; d.body = 'Kamu punya 2 menit untuk menerima tantangan'; opt.body = d.body;
    }
    opt.requireInteraction = true; opt.icon = 'icons/duel.png'; opt.badge = 'icons/badge-96.png?v=2'; opt.timestamp = Date.now();
    opt.actions = [{ action: 'accept', title: 'Terima' }, { action: 'decline', title: 'Tolak' }];
    // tantangan berlaku 2 menit: tutup sendiri setelah habis
    e.waitUntil(new Promise(r => setTimeout(r, Math.max(0, Math.min(125000, (+d.exp || Date.now() + 120000) - Date.now())))).then(() =>
      self.registration.getNotifications({ tag: 'inv-' + d.inv }).then(ns => ns.forEach(n => n.close()))));
  }
  if (d.type === 'task') { opt.requireInteraction = true; opt.tag = 'task-' + d.tid; opt.actions = [{ action: 'task', title: 'Kerjakan sekarang' }]; }
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    // JELAS dianggap sedang dipakai hanya jika jendelanya aktif (fokus).
    // Di jendela mengambang/gelembung atau layar terbagi, JELAS bisa "terlihat" tapi tidak dipakai: tetap tampilkan notifikasi.
    const vis = list.filter(c => c.visibilityState === 'visible');
    vis.forEach(c => c.postMessage({ push: d }));
    if (list.some(c => c.focused)) return;
    return self.registration.showNotification(d.title || 'JELAS', opt);
  }));
});
