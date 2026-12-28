// Mesin 3D JELAS (three.js r170, MIT). Dimuat hanya saat video/percobaan 3D dibuka.
// Satu renderer WebGL dipakai bersama; gambar 3D lalu ditempel ke kanvas 2D video (teks, narasi, rekam tetap jalan seperti biasa).
import * as THREE from './lib/three.module.min.js';
const W = 900, H = 1080;
let REN = null;
function ren() {
  if (REN) return REN;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  REN = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true });
  REN.setPixelRatio(1); REN.setSize(W, H, false); REN.outputColorSpace = THREE.SRGBColorSpace; REN.setClearColor(0x000000, 0);
  return REN;
}
const CACHE = {};
function rig(fov = 30) {
  const s = new THREE.Scene();
  s.add(new THREE.HemisphereLight(0xffffff, 0x9fb3c8, 1.5));
  const d = new THREE.DirectionalLight(0xffffff, 1.7); d.position.set(4, 9, 6); s.add(d);
  const cam = new THREE.PerspectiveCamera(fov, W / H, 0.1, 100);
  return { scene: s, cam };
}
// tekstur sisi: warna + kisi n×n + bingkai gelap + label
function faceTex(col, n = 1, lbl = '', lc = '#1f2a44') {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = col; g.fillRect(0, 0, 256, 256);
  const gr = g.createLinearGradient(0, 0, 256, 256); gr.addColorStop(0, 'rgba(255,255,255,.28)'); gr.addColorStop(1, 'rgba(0,0,0,.06)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  if (n > 1) { g.strokeStyle = 'rgba(31,42,68,.45)'; g.lineWidth = 3; for (let i = 1; i < n; i++) { const p = i * 256 / n; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, 256); g.moveTo(0, p); g.lineTo(256, p); g.stroke(); } }
  g.strokeStyle = '#1f2a44'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 246);
  if (lbl) { g.fillStyle = lc; g.font = '900 96px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(lbl, 128, 136); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function mat(col, n, lbl) { return new THREE.MeshStandardMaterial({ map: faceTex(col, n, lbl), side: THREE.DoubleSide, roughness: 0.75, metalness: 0 }); }
const COLS = ['#ffd43b', '#74c0fc', '#ff8787', '#8ce99a', '#b197fc', '#ffa94d'];
// Jaring-jaring kubus. fold(f): 1 = kubus tertutup, 0 = terbuka datar. face(i).material dapat diganti.
function cubeNet(s = 1, cols = COLS, n = 1) {
  const root = new THREE.Group(), faces = [];
  const plane = (i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), mat(cols[i], n)); m.rotation.x = -Math.PI / 2; faces[i] = m; return m; };
  const bottom = plane(0); root.add(bottom);
  const hinge = (pos, i, off) => { const p = new THREE.Group(); p.position.copy(pos); const f = plane(i); f.position.copy(off); p.add(f); return p; };
  const fr = hinge(new THREE.Vector3(0, 0, s / 2), 1, new THREE.Vector3(0, 0, s / 2));
  const bk = hinge(new THREE.Vector3(0, 0, -s / 2), 2, new THREE.Vector3(0, 0, -s / 2));
  const rt = hinge(new THREE.Vector3(s / 2, 0, 0), 3, new THREE.Vector3(s / 2, 0, 0));
  const lf = hinge(new THREE.Vector3(-s / 2, 0, 0), 4, new THREE.Vector3(-s / 2, 0, 0));
  const tp = hinge(new THREE.Vector3(0, 0, -s), 5, new THREE.Vector3(0, 0, -s / 2)); bk.add(tp);
  root.add(fr, bk, rt, lf);
  const sm = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  const fold = f => { const a = sm(f * 1.25), b = sm(f * 1.25 - 0.25);
    fr.rotation.x = -Math.PI / 2 * a; bk.rotation.x = Math.PI / 2 * a; rt.rotation.z = Math.PI / 2 * a; lf.rotation.z = -Math.PI / 2 * a; tp.rotation.x = Math.PI / 2 * b;
    root.position.set(0, -s / 2 * a, s / 2 * (1 - a)); };
  fold(1);
  return { root, faces, fold };
}
// n×n×n kubus satuan. show(c, drop): tampilkan c kubus pertama (lapis demi lapis), kubus ke-c jatuh sebagian (drop 0..1)
function cubes(n, size = 1, col = '#74c0fc') {
  const root = new THREE.Group(), list = [], u = size / n, geo = new THREE.BoxGeometry(u * 0.94, u * 0.94, u * 0.94), m = mat(col, 1);
  for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) for (let x = 0; x < n; x++) {
    const c = new THREE.Mesh(geo, m); c.userData.home = new THREE.Vector3((x - (n - 1) / 2) * u, (y - (n - 1) / 2) * u, (z - (n - 1) / 2) * u); c.position.copy(c.userData.home); root.add(c); list.push(c); }
  const show = (cnt, explode = 0) => { list.forEach((c, i) => { const v = i < Math.floor(cnt); const part = i === Math.floor(cnt) ? cnt % 1 : 0; c.visible = v || part > 0;
    c.position.copy(c.userData.home).multiplyScalar(1 + explode); if (!v && part > 0) c.position.y += (1 - part) * size * 1.2; }); };
  return { root, list, show };
}
// satu kubus dibelah jadi 3 limas yang sama (puncak di satu titik sudut). apart(e): 0 = menyatu, 1 = terpisah
function pyramids(size = 1, cols = ['#ff8787', '#74c0fc', '#8ce99a']) {
  const h = size / 2, A = [h, h, h], root = new THREE.Group(), ps = [];
  const bases = [
    [[-h, -h, -h], [-h, h, -h], [-h, h, h], [-h, -h, h], [-1, 0, 0]],
    [[-h, -h, -h], [-h, -h, h], [h, -h, h], [h, -h, -h], [0, -1, 0]],
    [[-h, -h, -h], [h, -h, -h], [h, h, -h], [-h, h, -h], [0, 0, -1]]];
  bases.forEach((b, i) => { const v = [...b.slice(0, 4), A]; const idx = [0, 1, 2, 0, 2, 3, 0, 4, 1, 1, 4, 2, 2, 4, 3, 3, 4, 0];
    const pos = []; idx.forEach(k => pos.push(...v[k])); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: cols[i], roughness: 0.6, side: THREE.DoubleSide, flatShading: true }));
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: 0x1f2a44 })); m.add(e);
    m.userData.dir = new THREE.Vector3(...b[4]); root.add(m); ps.push(m); });
  const apart = e => ps.forEach(p => p.position.copy(p.userData.dir).multiplyScalar(e * size * 0.9));
  return { root, ps, apart };
}

// ===== antariksa =====
// Peta bumi asli (Natural Earth, domain publik) dalam proyeksi equirectangular: lon -180..180 kiri-kanan.
const EARTH = await new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = new URL('./lib/bumi.jpg?v=1', import.meta.url).href; });
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function planetTex(kind) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'); const R = rnd(kind.length * 977 + 13);
  const band = (cols) => { cols.forEach((col, i) => { g.fillStyle = col; g.fillRect(0, i * 256 / cols.length, 512, 256 / cols.length + 1); }); g.globalAlpha = .25; for (let i = 0; i < 40; i++) { g.fillStyle = R() > .5 ? '#fff' : '#000'; g.fillRect(0, R() * 256, 512, 1 + R() * 3); } g.globalAlpha = 1; };
  if (kind === 'bumi' && EARTH) { const t = new THREE.Texture(EARTH); t.needsUpdate = true; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
  if (kind === 'bumi') {
    const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#1c5fa8'); gr.addColorStop(.5, '#1971c2'); gr.addColorStop(1, '#1c5fa8'); g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
    const blob = (x, y, w, h, col) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, r = .75 + R() * .35; g.lineTo(x + Math.cos(a) * w * r, y + Math.sin(a) * h * r); } g.fill(); };
    [[70, 80, 46, 40], [110, 150, 30, 50], [250, 70, 60, 34], [270, 140, 36, 46], [380, 80, 70, 40], [420, 170, 34, 22], [470, 120, 22, 26], [330, 120, 18, 14], [180, 200, 26, 12]].forEach(([x, y, w, h]) => { blob(x, y, w, h, '#2f9e44'); blob(x + 6, y + 4, w * .55, h * .5, '#a9843f'); });
    g.fillStyle = '#f1f3f5'; g.fillRect(0, 0, 512, 14); g.fillRect(0, 242, 512, 14);
    g.globalAlpha = .45; g.fillStyle = '#fff'; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(R() * 512, 30 + R() * 196, 20 + R() * 40, 4 + R() * 6, 0, 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1;
  } else if (kind === 'yupiter') band(['#d9b38c', '#b3825a', '#f1d7b5', '#c48b5f', '#e8c9a3', '#a86f48', '#f3dcc0', '#c99a72']);
  else if (kind === 'saturnus') band(['#e9d8a6', '#d4bc82', '#f3e6bf', '#cdb377', '#efdfb0']);
  else if (kind === 'uranus') band(['#a5e3ec', '#96d9e4', '#b2e8ef']);
  else if (kind === 'neptunus') band(['#3b6fd8', '#4c80e6', '#2f5fc4', '#5b8cf0']);
  else { const base = { merkurius: '#9e9e9e', venus: '#e6c36f', mars: '#c1440e', matahari: '#ffb703' }[kind] || '#aaa'; g.fillStyle = base; g.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 160; i++) { g.globalAlpha = .12 + R() * .18; g.fillStyle = R() > .5 ? '#000' : '#fff'; g.beginPath(); g.arc(R() * 512, R() * 256, 2 + R() * (kind === 'matahari' ? 18 : 10), 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1; }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function lonlat(lon, lat, r) { const L = lon * Math.PI / 180, B = lat * Math.PI / 180; return new THREE.Vector3(Math.cos(L) * Math.cos(B) * r, Math.sin(B) * r, -Math.sin(L) * Math.cos(B) * r); }
function planetMesh(kind, r) { const m = kind === 'matahari' ? new THREE.MeshBasicMaterial({ map: planetTex(kind) }) : new THREE.MeshStandardMaterial({ map: planetTex(kind), roughness: 1, metalness: 0 });
  const p = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), m);
  if (kind === 'saturnus') { const rg = new THREE.Mesh(new THREE.RingGeometry(r * 1.3, r * 1.9, 64), new THREE.MeshBasicMaterial({ color: 0xd8c690, side: THREE.DoubleSide, transparent: true, opacity: .75 })); rg.rotation.x = Math.PI / 2 - .4; p.add(rg); }
  return p; }
function orbitLine(r, col = 0x8ea0c8, op = .45) { const pts = []; for (let i = 0; i <= 128; i++) { const a = i / 128 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)); } return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: op })); }
function spaceRig(amb = .06) { const s = new THREE.Scene(); s.add(new THREE.AmbientLight(0xffffff, amb)); const L = new THREE.PointLight(0xffffff, 3.2, 0, 0); s.add(L); const cam = new THREE.PerspectiveCamera(30, W / H, .1, 400); return { scene: s, cam, light: L }; }
function dotTex() { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); }
// galaksi spiral (Bima Sakti, gambaran sederhana)
function galaxy(n = 9000, R0 = 10) { const R = rnd(7), pos = [], col = [], c = new THREE.Color();
  for (let i = 0; i < n; i++) { const arm = i % 4, t = Math.pow(R(), .7), r = t * R0, a = arm * Math.PI / 2 + t * 5.2 + (R() - .5) * (.6 - t * .3), sp = (R() - .5) * (.9 - t * .5);
    const bulge = i < n * .18; const rr = bulge ? Math.pow(R(), 1.8) * R0 * .22 : r, aa = bulge ? R() * Math.PI * 2 : a;
    pos.push(Math.cos(aa) * rr + sp, (R() - .5) * (bulge ? 1.1 : .35) * (1 - t * .6), Math.sin(aa) * rr + sp);
    c.setHSL(bulge ? .1 : (R() > .7 ? .62 : .12), bulge ? .9 : .6, bulge ? .78 : .7 + R() * .2); col.push(c.r, c.g, c.b); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return new THREE.Points(geo, new THREE.PointsMaterial({ size: .16, map: dotTex(), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); }

// ===== tabung yang bisa dibuka (jaring-jaring), kerucut wadah, cakram =====
function labelTex() { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  ['#ff8787', '#ffd43b', '#74c0fc', '#8ce99a'].forEach((col, i) => { g.fillStyle = col; g.fillRect(i * 128, 0, 128, 256); });
  g.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 8; i++) g.fillRect(0, 20 + i * 30, 512, 6); g.strokeStyle = '#1f2a44'; g.lineWidth = 8; g.strokeRect(4, 4, 504, 248);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function tabungNet(r = 1, h = 2, capCol = 0xe9ecef) {
  const root = new THREE.Group(), NU = 72, L = 2 * Math.PI * r;
  const geo = new THREE.BufferGeometry(), pos = new Float32Array((NU + 1) * 2 * 3), uv = new Float32Array((NU + 1) * 2 * 2), idx = [];
  for (let i = 0; i <= NU; i++) { uv.set([i / NU, 0], i * 4); uv.set([i / NU, 1], i * 4 + 2); if (i < NU) { const a = i * 2, b = a + 1, c = a + 2, d = a + 3; idx.push(a, c, b, b, c, d); } }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
  const side = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: labelTex(), side: THREE.DoubleSide, roughness: .7 })); root.add(side);
  const capM = new THREE.MeshStandardMaterial({ color: capCol, side: THREE.DoubleSide, roughness: .5, metalness: .2 });
  const top = new THREE.Mesh(new THREE.CircleGeometry(r, 48), capM), bot = new THREE.Mesh(new THREE.CircleGeometry(r, 48), capM); root.add(top, bot);
  const ed = m => { const e = new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry, 30), new THREE.LineBasicMaterial({ color: 0x1f2a44 })); m.add(e); }; ed(top); ed(bot);
  const set = u => { const th = 2 * Math.PI * Math.max(1e-4, 1 - u), rho = L / th;
    for (let i = 0; i <= NU; i++) { const s = i / NU, ph = (s - .5) * th, x = rho * Math.sin(ph), z = -rho * (1 - Math.cos(ph)) + r * (1 - u);
      pos.set([x, -h / 2, z], i * 6); pos.set([x, h / 2, z], i * 6 + 3); }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
    const cz = -rho + r * (1 - u), k = Math.min(1, u * 1.6);
    top.position.set(0, h / 2 + r * k, cz * (1 - k)); top.rotation.x = -Math.PI / 2 * (1 - k);
    bot.position.set(0, -h / 2 - r * k, cz * (1 - k)); bot.rotation.x = Math.PI / 2 * (1 - k); };
  set(0); return { root, set, side, top, bot, L };
}
// wadah tembus pandang + air (tinggi isi f 0..1). kind: 'tabung' | 'kerucut' (ujung di bawah)
function wadah(kind, r = 1, h = 2, col = 0x4dabf7) {
  const root = new THREE.Group(), glassM = new THREE.MeshStandardMaterial({ color: 0xd0ebff, transparent: true, opacity: .22, side: THREE.DoubleSide, depthWrite: false });
  const geoOf = (rr, hh) => kind === 'tabung' ? new THREE.CylinderGeometry(rr, rr, hh, 48, 1, true) : new THREE.ConeGeometry(rr, hh, 48, 1, true);
  const glass = new THREE.Mesh(geoOf(r, h), glassM); if (kind === 'kerucut') glass.rotation.x = Math.PI; root.add(glass);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, .02, 8, 64), new THREE.MeshBasicMaterial({ color: 0x1f2a44 })); rim.rotation.x = Math.PI / 2; rim.position.y = h / 2; root.add(rim);
  if (kind === 'tabung') { const b = rim.clone(); b.position.y = -h / 2; root.add(b); }
  const wm = new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: .85, roughness: .2 });
  const water = new THREE.Mesh(kind === 'tabung' ? new THREE.CylinderGeometry(r * .97, r * .97, 1, 48) : new THREE.ConeGeometry(r * .97, 1, 48), wm); if (kind === 'kerucut') water.rotation.x = Math.PI; root.add(water);
  const fill = f => { water.visible = f > .005; if (kind === 'tabung') { water.scale.set(1, Math.max(.001, f * h), 1); water.position.y = -h / 2 + f * h / 2; }
    else { const s = Math.cbrt(Math.max(1e-4, f)); water.scale.set(s, h * s, s); water.position.y = -h / 2 + h * s / 2; } };
  fill(0); return { root, fill, water };
}
// ===== tubuh manusia: otak berlekuk, sel darah merah =====
function otak() {
  const root = new THREE.Group(), parts = {}, sm = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const mk = (seg, fn, c0, c1) => { const geo = new THREE.SphereGeometry(1, seg, Math.round(seg * .7)), P = geo.attributes.position, col = [], A = new THREE.Color(c0), B = new THREE.Color(c1), v = new THREE.Vector3(), c = new THREE.Color();
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const g = fn(v); P.setXYZ(i, v.x, v.y, v.z); c.copy(A).lerp(B, g); col.push(c.r, c.g, c.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals(); return new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .42, metalness: .02, emissive: 0xffc94d, emissiveIntensity: 0 })); };
  const besar = new THREE.Group();
  [-1, 1].forEach(sd => { const m = mk(150, v => { const x = v.x, y = v.y, z = v.z;
      const w = Math.sin(7.5 * z + 2.1 * Math.sin(3.7 * y + sd) + 1.4 * Math.sin(4.3 * x)) + .75 * Math.sin(8.2 * y + 2.4 * Math.sin(3.1 * z + 1.3) + 1.1 * x);
      const gr = 1 - sm(0, .62, Math.abs(w)); let k = 1 - .085 * gr; v.multiplyScalar(k); v.x *= .52; v.y *= .66; v.z *= .98; if (v.y < -.12) v.y = -.12 + (v.y + .12) * .62; if (v.x * sd < 0) v.x *= .42; v.x += sd * .27; return gr; }, '#f7a8bd', '#a8455f'); besar.add(m); });
  root.add(besar); parts.besar = besar;
  const kecil = mk(80, v => { const gr = Math.pow(Math.abs(Math.sin(v.y * 17 + Math.abs(v.x) * 2)), 6); v.multiplyScalar(1 - .05 * gr); v.x *= .5; v.y *= .29; v.z *= .36; return gr; }, '#e07a98', '#8a2f4a'); kecil.position.set(0, -.42, -.62); root.add(kecil); parts.kecil = kecil;
  const bm = new THREE.MeshStandardMaterial({ color: 0xe59aa8, roughness: .5, emissive: 0xffc94d, emissiveIntensity: 0 }); const bt = new THREE.Mesh(new THREE.CylinderGeometry(.19, .11, .66, 28), bm); bt.position.set(0, -.68, -.24); bt.rotation.x = .18; root.add(bt); parts.batang = bt;
  const glow = (n, e) => parts[n].traverse(o => { if (o.material) o.material.emissiveIntensity = e; });
  return { root, parts, glow };
}
function darahGeo(r = 1) { const p = [[0, .1], [.25, .11], [.5, .2], [.72, .28], [.9, .24], [1, .1], [1, -.1], [.9, -.24], [.72, -.28], [.5, -.2], [.25, -.11], [0, -.1]].map(([a, b]) => new THREE.Vector2(a * r, b * r)); return new THREE.LatheGeometry(new THREE.SplineCurve(p).getPoints(28).map(q => new THREE.Vector2(Math.max(0, q.x), q.y)), 32); }
// molekul bola: atoms = [[unsur, x, y, z], ...]
const ATOM = { H: ['#ffffff', .3], O: ['#f03e3e', .44], C: ['#343a40', .46], N: ['#4263eb', .44], Cl: ['#40c057', .5], Na: ['#ae3ec9', .52], X: ['#fab005', .42] };
const AGEO = {}, AMAT = {};
function atom(u, k = 1) { const [c, r] = ATOM[u]; AGEO[u] = AGEO[u] || new THREE.SphereGeometry(r, 32, 22); AMAT[u] = AMAT[u] || new THREE.MeshPhysicalMaterial({ color: c, roughness: .28, clearcoat: .7, clearcoatRoughness: .25 }); const m = new THREE.Mesh(AGEO[u], AMAT[u]); m.scale.setScalar(k); return m; }
function molekul(list, k = 1) { const G = new THREE.Group(); G.userData.atoms = list.map(([u, x, y, z]) => { const a = atom(u, k); a.position.set(x * k, y * k, z * k); G.add(a); return a; }); return G; }
function get(key, build, mk = rig) { if (!CACHE[key]) { const r = mk(); CACHE[key] = Object.assign(r, build(r) || {}); } return CACHE[key]; }
function render(S) { const r = ren(); r.render(S.scene, S.cam); return r.domElement; }
// posisi titik 3D di layar, untuk label 2D. rect = [x, y, w, h] tempat gambar 3D ditempel
function proj(S, v, rect) { const p = new THREE.Vector3(...v); p.project(S.cam); return [rect[0] + (p.x + 1) / 2 * rect[2], rect[1] + (1 - p.y) / 2 * rect[3]]; }
// kamera berputar mengelilingi pusat: az (derajat), el (derajat), jarak d
function orbit(S, az, el, d, tgt = [0, 0, 0]) { const a = az * Math.PI / 180, e = el * Math.PI / 180; S.cam.position.set(tgt[0] + d * Math.cos(e) * Math.sin(a), tgt[1] + d * Math.sin(e), tgt[2] + d * Math.cos(e) * Math.cos(a)); S.cam.lookAt(...tgt); }
// renderer khusus untuk percobaan (kanvas sendiri, ukuran mengikuti layar)
function live(canvas) { const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); r.outputColorSpace = THREE.SRGBColorSpace; r.setClearColor(0, 0); return r; }
window.V3D = { THREE, W, H, lonlat, tabungNet, wadah, labelTex, planetTex, planetMesh, orbitLine, spaceRig, galaxy, dotTex, get, render, proj, orbit, faceTex, mat, cubeNet, cubes, pyramids, rig, live, COLS, otak, darahGeo, atom, molekul, ATOM };
