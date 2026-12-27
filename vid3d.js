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
function get(key, build) { if (!CACHE[key]) { const r = rig(); CACHE[key] = Object.assign(r, build(r) || {}); } return CACHE[key]; }
function render(S) { const r = ren(); r.render(S.scene, S.cam); return r.domElement; }
// posisi titik 3D di layar, untuk label 2D. rect = [x, y, w, h] tempat gambar 3D ditempel
function proj(S, v, rect) { const p = new THREE.Vector3(...v); p.project(S.cam); return [rect[0] + (p.x + 1) / 2 * rect[2], rect[1] + (1 - p.y) / 2 * rect[3]]; }
// kamera berputar mengelilingi pusat: az (derajat), el (derajat), jarak d
function orbit(S, az, el, d, tgt = [0, 0, 0]) { const a = az * Math.PI / 180, e = el * Math.PI / 180; S.cam.position.set(tgt[0] + d * Math.cos(e) * Math.sin(a), tgt[1] + d * Math.sin(e), tgt[2] + d * Math.cos(e) * Math.cos(a)); S.cam.lookAt(...tgt); }
// renderer khusus untuk percobaan (kanvas sendiri, ukuran mengikuti layar)
function live(canvas) { const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); r.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); r.outputColorSpace = THREE.SRGBColorSpace; r.setClearColor(0, 0); return r; }
window.V3D = { THREE, W, H, get, render, proj, orbit, faceTex, mat, cubeNet, cubes, pyramids, rig, live, COLS };
