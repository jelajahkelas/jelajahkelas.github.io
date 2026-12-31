// Cepat dibuka: aplikasi langsung tampil dari salinan di HP, versi terbaru diunduh diam-diam dan dipakai saat dibuka berikutnya.
// Nama cache tetap (tidak ikut versi) supaya pembaruan tidak menghapus semua salinan dan memaksa unduh ulang seluruh aplikasi.
const CACHE = 'jelas-app';
const SW_V = 591;
// Suara (hewan, hijaiyah, narasi video) disimpan terpisah supaya bisa diputar tanpa internet.
// Narasi video: hanya video yang pernah ditonton, maksimal 20 video terakhir (±10–12 MB); yang paling lama dihapus otomatis.
const SND = 'jelas-suara', VID_MAX = 20; // naikkan hanya jika sw.js sendiri berubah
// AI pendeteksi push-up (MediaPipe, versi tetap): disimpan terpisah supaya tidak diunduh ulang setiap pembaruan.
const MP_CACHE = 'jk-mediapipe-0.10.14';
// Suara bawaan (hewan TK + huruf hijaiyah, ±0,4 MB) langsung disimpan saat aplikasi pertama kali dibuka setelah diunduh,
// jadi sudah siap dipakai tanpa internet tanpa perlu diputar dulu.
const SND_PRE = ["sounds/hewan/anjing.mp3", "sounds/hewan/ayam.mp3", "sounds/hewan/bebek.mp3", "sounds/hewan/burung.mp3", "sounds/hewan/kambing.mp3", "sounds/hewan/katak.mp3", "sounds/hewan/kucing.mp3", "sounds/hewan/lebah.mp3", "sounds/hewan/sapi.mp3", "sounds/hewan/singa.mp3", "sounds/hijaiyah/huruf_ain.mp3", "sounds/hijaiyah/huruf_alif.mp3", "sounds/hijaiyah/huruf_ba.mp3", "sounds/hijaiyah/huruf_dal.mp3", "sounds/hijaiyah/huruf_dhod.mp3", "sounds/hijaiyah/huruf_dzal.mp3", "sounds/hijaiyah/huruf_fa.mp3", "sounds/hijaiyah/huruf_ghoin.mp3", "sounds/hijaiyah/huruf_ha_h.mp3", "sounds/hijaiyah/huruf_ha_kecil.mp3", "sounds/hijaiyah/huruf_hamzah.mp3", "sounds/hijaiyah/huruf_jim.mp3", "sounds/hijaiyah/huruf_kaf.mp3", "sounds/hijaiyah/huruf_kho.mp3", "sounds/hijaiyah/huruf_lam.mp3", "sounds/hijaiyah/huruf_mim.mp3", "sounds/hijaiyah/huruf_nun.mp3", "sounds/hijaiyah/huruf_qof.mp3", "sounds/hijaiyah/huruf_ro.mp3", "sounds/hijaiyah/huruf_shod.mp3", "sounds/hijaiyah/huruf_sin.mp3", "sounds/hijaiyah/huruf_syin.mp3", "sounds/hijaiyah/huruf_ta.mp3", "sounds/hijaiyah/huruf_tho.mp3", "sounds/hijaiyah/huruf_tsa.mp3", "sounds/hijaiyah/huruf_wau.mp3", "sounds/hijaiyah/huruf_ya.mp3", "sounds/hijaiyah/huruf_za.mp3", "sounds/hijaiyah/huruf_zho.mp3"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(shell().catch(() => {})); e.waitUntil(caches.open(SND).then(c => Promise.all(SND_PRE.map(p => { const key = self.location.origin + '/' + p; return c.match(key).then(h => h || fetch(p).then(r => { if (r.ok) return c.put(key, r); }).catch(() => {})); }))).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== MP_CACHE && k !== SND).map(k => caches.delete(k)))).then(() => self.clients.claim())));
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
  if (url.pathname === '/versi.json') return; // penanda versi: selalu langsung dari internet
  const ok = res => res && res.ok && res.type === 'basic';
  const isVid = url.pathname.includes('/vid/'), isSnd = url.pathname.includes('/sounds/');
  if (isVid || isSnd) {
    // waktu.json: utamakan internet (bisa baru direkam), pakai salinan saat offline
    if (url.pathname.endsWith('.json')) {
      const key = url.origin + url.pathname;
      e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => { if (ok(res)) { const c2 = res.clone(); caches.open(SND).then(c => c.put(key, c2)).catch(() => {}); } return res; })
        .catch(() => caches.open(SND).then(c => c.match(key)).then(r => r || Response.error())));
      return;
    }
    if (/\.(mp3|m4a|ogg|opus|wav)$/i.test(url.pathname)) {
      const key = url.origin + url.pathname + url.search;
      e.respondWith(caches.open(SND).then(c => c.match(key).then(hit => hit || fetch(url.href, { credentials: 'same-origin' }).then(res => {
        if (ok(res)) { const c2 = res.clone(); e.waitUntil(c.put(key, c2).then(() => sndTidy(c, url)).catch(() => {})); }
        return res;
      }))));
      return;
    }
    return; // pratinjau mp4 dll.: langsung dari internet
  }
  if (req.headers.has('range')) return;
  // 1) Berkas berversi (app.js?v=530 dst.) tidak pernah berubah: ambil dari HP kalau ada. Versi lama berkas yang sama dibuang.
  if (url.searchParams.has('v') && req.mode !== 'navigate') {
    const key = url.origin + url.pathname + url.search;
    e.respondWith(caches.open(CACHE).then(c => c.match(key).then(hit => hit || fetch(req).then(res => {
      if (ok(res)) { const copy = res.clone(); c.put(key, copy).then(() => tidyOld(c, url)).catch(() => {}); }
      return res;
    }).catch(() => c.match(url.origin + url.pathname, { ignoreSearch: true }).then(r => r || Response.error())))));
    return;
  }
  // 2) Halaman dan berkas lain: tampilkan salinan di HP seketika, sambil memperbarui salinannya di belakang layar.
  //    Belum ada salinan → tunggu internet. Internet mati → pakai salinan.
  const isApp = url.pathname === '/' || url.pathname.endsWith('/index.html') && !url.pathname.includes('/belajar/');
  const key = req.mode === 'navigate' ? (isApp ? './' : url.origin + url.pathname) : url.origin + url.pathname;
  const net = (req.mode === 'navigate' ? fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(req, { cache: 'no-cache' })).then(res => {
    if (ok(res)) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}); if (req.mode === 'navigate' && isApp) e.waitUntil(res.clone().text().then(assets).catch(() => {})); }
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  const nav = req.mode === 'navigate';
  e.respondWith(caches.match(key).then(hit => hit || net.catch(() => nav && isApp ? appCopy() : (nav ? caches.match(url.origin + url.pathname, { ignoreSearch: true }) : caches.match(req, { ignoreSearch: true }))))
    .then(r => r ? (nav ? clean(r) : r) : (nav ? offlinePage() : Response.error())).catch(() => nav ? offlinePage() : Response.error()));
});

// Salinan aplikasi untuk dibuka tanpa internet: halaman utama + semua berkas berversi yang dipakainya.
const SHELL = self.location.origin + '/';
async function shell() { const r = await fetch(SHELL, { cache: 'no-cache', credentials: 'same-origin' }); if (!r.ok) return; const c = await caches.open(CACHE); await c.put('./', r.clone()); await assets(await r.text()); }
async function assets(html) {
  const c = await caches.open(CACHE); const list = [...new Set([...html.matchAll(/(?:src|href)="([^"#]+\?v=[^"]+)"/g)].map(m => m[1]))];
  for (const p of list) { const u = new URL(p, SHELL); if (u.origin !== self.location.origin) continue; const key = u.origin + u.pathname + u.search;
    if (await c.match(key)) continue; try { const r = await fetch(u.href); if (r.ok && r.type === 'basic') { await c.put(key, r); await tidyOld(c, u); } } catch (e) {} }
}
async function tidyOld(c, url) { const ks = await c.keys(); for (const k of ks) { const u = new URL(k.url); if (u.pathname === url.pathname && u.search && u.search !== url.search) await c.delete(k); } }
async function appCopy() { return (await caches.match('./')) || (await caches.match(SHELL, { ignoreSearch: true })) || (await caches.match(SHELL + 'index.html', { ignoreSearch: true })); }
// Halaman yang dialihkan tidak boleh dipakai untuk navigasi: salin ulang tanpa tanda "dialihkan".
async function clean(r) { if (!r.redirected) return r; const b = await r.blob(); return new Response(b, { status: r.status, statusText: r.statusText, headers: r.headers }); }
function offlinePage() { return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>JELAS</title><body style="font-family:sans-serif;text-align:center;padding:60px 24px;color:#1f2a44"><div style="font-size:64px">📶</div><h2>Belum ada salinan JELAS di HP ini</h2><p>Sambungkan internet sekali, buka JELAS, lalu aplikasi bisa dipakai tanpa internet.</p><button onclick="location.reload()" style="font-size:18px;padding:12px 28px;border-radius:14px;border:0;background:#58cc02;color:#fff;font-weight:800">Coba lagi</button></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } }); }

// Rapikan simpanan suara: buang versi lama klip yang sama; catat waktu tonton per video dan hapus video tertua bila lebih dari VID_MAX.
async function sndTidy(c, url) {
  const ks = await c.keys();
  for (const k of ks) { const u = new URL(k.url); if (u.pathname === url.pathname && u.search !== url.search) await c.delete(k); }
  const m = url.pathname.match(/\/vid\/([^/]+)\//); if (!m) return;
  const LK = self.location.origin + '/__vidlru.json';
  let lru = {}; try { const r = await c.match(LK); if (r) lru = await r.json(); } catch (e) {}
  lru[m[1]] = Date.now();
  const ids = Object.keys(lru).sort((a, b) => lru[b] - lru[a]);
  for (const old of ids.slice(VID_MAX)) { delete lru[old]; for (const k of ks) if (new URL(k.url).pathname.includes('/vid/' + old + '/')) await c.delete(k); }
  await c.put(LK, new Response(JSON.stringify(lru), { headers: { 'Content-Type': 'application/json' } }));
}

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
  const opt = { body: d.body || '', icon: 'icons/icon-192.png?v=2', badge: 'icons/badge-96.png?v=3', tag: d.inv ? 'inv-' + d.inv : (d.tag || d.type || 'jelas'),
    renotify: true, vibrate: [200, 100, 200], data: d };
  if (d.type === 'invite') {
    if (d.exp && Date.now() > +d.exp) return;
    // server lama: ubah teks ke gaya baru
    if (!d.exp && / menantangmu!$/.test(d.title || '')) {
      const nm = d.title.replace(/ menantangmu!$/, ''), sj = String(d.body || '').split(' · ')[0].replace(/\. Terima tantangannya\?$/, '');
      d.title = `${nm} menantangmu tanding${sj ? ' ' + sj : ''}!`; d.body = 'Kamu punya 2 menit untuk menerima tantangan'; opt.body = d.body;
    }
    opt.requireInteraction = true; opt.icon = 'icons/duel.png'; opt.badge = 'icons/badge-96.png?v=3'; opt.timestamp = Date.now();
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
