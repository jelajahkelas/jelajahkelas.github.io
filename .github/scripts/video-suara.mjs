// Penerbit narasi video pembelajaran JELAS (dijalankan GitHub Actions, lihat workflows/video-suara.yml).
//   node video-suara.mjs tarik   → unduh rekaman yang sudah "Dikirim" admin dari Firestore vrek/{video}/c/* ke /tmp/vr/{video}/
//   node video-suara.mjs tandai  → tandai video yang berhasil diterbitkan (vrek/{video}.done)
//   node video-suara.mjs cek     → keluar 0 bila admin baru menekan Kirim (vrek/_antre.at berubah), 1 bila tidak
//   node video-suara.mjs antre-mp4 → GITHUB_OUTPUT mp4=1 bila admin meminta video MP4 dengan suaranya (vrek/{video}.minta > jadi)
//   node video-suara.mjs tarik-mp4 → unduh rekaman untuk video yang diminta ke /tmp/vrm/{video}/
//   node video-suara.mjs tandai-mp4 <id> <ukuran byte | 0=gagal>
// Log hanya berisi id video dan angka; isi rekaman tidak pernah dicetak.
import fs from 'node:fs';
import vm from 'node:vm';

const MODE = process.argv[2] || 'tarik';
const MP4 = /mp4/.test(MODE);
const OUT = MP4 ? '/tmp/vrm' : '/tmp/vr';
const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!raw) { console.log('FIREBASE_SERVICE_ACCOUNT belum ada.'); process.exit(0); }
const src = fs.readFileSync('notif/worker.js', 'utf8').replace('export default {', 'const __default = {')
  + '\nexport { getDoc, patchDoc, accessToken, listDocs };\nexport function setSA(x) { SA = x; }\n';
fs.writeFileSync('/tmp/jelas-vr-core.mjs', src);
const C = await import('/tmp/jelas-vr-core.mjs');
C.setSA(JSON.parse(raw));

function naskah(id) {
  const sb = { window: {}, Image: class { set src(_) {} }, document: {}, performance: { now: () => 0 }, console };
  vm.createContext(sb); vm.runInContext(fs.readFileSync('vid.js', 'utf8'), sb);
  const sc = sb.window.JVID && sb.window.JVID.script(id);
  if (!sc) return null;
  const L = []; sc.scenes.forEach((s, si) => s.beats.forEach((t, bi) => L.push([`${id}_${si + 1}_${bi + 1}`, t])));
  return L;
}
const mintaMp4 = (d) => !String(d.id).startsWith('_') && d.minta && (d.jadi || 0) < d.minta && /^[a-z0-9_-]+$/i.test(d.id);
const extOf = (mime) => /mp4|m4a|aac/.test(mime) ? 'm4a' : /ogg/.test(mime) ? 'ogg' : /mpeg|mp3/.test(mime) ? 'mp3' : /wav/.test(mime) ? 'wav' : 'webm';

if (MODE === 'naskah') {
  console.log((naskah(process.argv[3]) || []).map(([a, b]) => a + '\t' + b).join('\n'));
} else if (MODE === 'cek') {
  const st = '/tmp/vr_antre';
  const d = await C.getDoc('vrek/_antre').catch(() => null);
  const at = String((d && d.at) || 0), old = fs.existsSync(st) ? fs.readFileSync(st, 'utf8') : '';
  if (at !== old) { fs.writeFileSync(st, at); process.exit(old === '' ? 1 : 0); }
  process.exit(1);
} else if (MODE === 'balik') {
  // admin meminta aplikasi kembali memakai suara bawaan: salinan AI di vid-ai/{id}; kalau tidak ada, aplikasi memakai suara HP
  const L = (await C.listDocs('vrek')).filter((d) => /^[a-z0-9-]+$/i.test(d.id) && d.balik && (d.balikok || 0) < d.balik);
  for (const d of L) {
    const a = 'vid-ai/' + d.id, v = 'vid/' + d.id;
    if (d.terbit) { fs.rmSync(v, { recursive: true, force: true }); if (fs.existsSync(a)) fs.cpSync(a, v, { recursive: true }); }
    console.log(d.id, fs.existsSync(v) ? ': suara AI' : ': suara HP');
  }
  fs.writeFileSync('/tmp/balik.json', JSON.stringify(L.map((d) => ({ id: d.id, balik: d.balik }))));
} else if (MODE === 'balik-tandai') {
  for (const d of JSON.parse(fs.readFileSync('/tmp/balik.json', 'utf8'))) await C.patchDoc('vrek/' + d.id, { balikok: d.balik, terbit: 0 });
} else if (MODE === 'antre-mp4') {
  const n = (await C.listDocs('vrek')).filter(mintaMp4).length;
  console.log('Permintaan MP4:', n);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `mp4=${n ? 1 : 0}\n`);
} else if (MODE === 'tandai-mp4') {
  const id = process.argv[3], b = +process.argv[4] || 0, j = JSON.parse(fs.readFileSync(`${OUT}/jobs.json`, 'utf8')).find((x) => x.id === id);
  await C.patchDoc('vrek/' + id, b ? { jadi: j.minta, mp4b: b, mp4t: Date.now(), mp4err: '' } : { jadi: j.minta, mp4err: 'Video gagal dibuat' });
  console.log(id, b ? ': MP4 siap' : ': MP4 gagal');
} else if (MODE === 'tarik' || MODE === 'tarik-mp4') {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const docs = await C.listDocs('vrek');
  const todo = docs.filter(MP4 ? mintaMp4 : (d) => !String(d.id).startsWith('_') && d.kirim && (d.done || 0) < d.kirim && /^[a-z0-9_-]+$/i.test(d.id));
  console.log('Video menunggu:', todo.length);
  const jobs = [];
  const batal = (d, err) => C.patchDoc('vrek/' + d.id, MP4 ? { mp4err: err, jadi: d.minta } : { err, done: d.kirim });
  for (const d of todo) {
    const L = naskah(d.id);
    if (!L) { console.log(d.id, ': naskah tidak ada di vid.js, dilewati'); await batal(d, 'Naskah belum ada'); continue; }
    const clips = await C.listDocs(`vrek/${d.id}/c`);
    const have = new Map(clips.map((c) => [c.id, c.d]));
    const miss = L.filter(([cid]) => !have.get(cid));
    if (miss.length) { console.log(d.id, ': kurang', miss.length, 'kalimat, dilewati'); await batal(d, `Kurang ${miss.length} kalimat`); continue; }
    const dir = `${OUT}/${d.id}`; fs.mkdirSync(dir, { recursive: true });
    for (const [cid] of L) {
      const m = /^data:([^;,]+)[^,]*;base64,(.*)$/s.exec(have.get(cid) || '');
      if (!m) continue;
      fs.writeFileSync(`${dir}/${cid}.${extOf(m[1])}`, Buffer.from(m[2], 'base64'));
    }
    fs.writeFileSync(`${dir}/naskah.txt`, L.map(([a, b]) => a + '\t' + b).join('\n'));
    jobs.push({ id: d.id, milik: d.terbit ? 1 : 0, kirim: d.kirim || 0, minta: d.minta || 0 });
    console.log(d.id, ':', L.length, 'kalimat siap diproses');
  }
  fs.writeFileSync(`${OUT}/jobs.json`, JSON.stringify(jobs));
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `ada=${jobs.length ? 1 : 0}\n`);
} else if (MODE === 'tandai') {
  const jobs = JSON.parse(fs.readFileSync(`${OUT}/jobs.json`, 'utf8'));
  for (const j of jobs) {
    if (!fs.existsSync(`vid/${j.id}/waktu.json`)) { console.log(j.id, ': gagal diproses'); continue; }
    await C.patchDoc('vrek/' + j.id, { done: j.kirim, err: '', terbit: Date.now() });
    console.log(j.id, ': diterbitkan');
  }
}
