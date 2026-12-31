# Panduan tampilan JELAS (31 Des 2026)
Murid, guru, orang tua, dan admin memakai satu kerangka. Gayanya di `index.html` blok `<style id="rangka">`, logikanya di akhir `app.js` ("KERANGKA SATU TAMPILAN").
- Header 56px (HP) / 64px (PC): judul halaman di kiri, tombol ikon lalu avatar di kanan. Judul tidak diulang di isi halaman.
- HP: menu bawah paling banyak 5 tombol, sisanya di lembar "Lainnya" (`jSheet`). PC: menu samping 260px.
- Kartu: radius 16, garis 1px. Hanya yang bisa ditekan yang tampak timbul. Jangan kotak di dalam kotak.
- Tab pilihan: `.rptabs`, `.tsubnav`, `.jseg` memakai satu gaya.
- Halaman baru: tambahkan judulnya di `J_TTL`.
Uji: `potret.py` (potret semua layar), `lebar.py` (cek 320–1920px), `main1.py` (interaksi) di `.github/scripts/uji/`.

## Model 3D unit
Tiap unit dipasangkan satu per satu di `.github/scripts/uji/peta_unit.py` (disalin ke `UNIT_3D` di app.js). Unit baru atau urutan berubah: perbarui keduanya, lalu jalankan `deco.py`. Model dibuat di `.github/scripts/blender/materi.py` + `materi_tambah.py` → `props/<nama>.webp` 224px. Tanpa hewan dan tanpa tokoh.
