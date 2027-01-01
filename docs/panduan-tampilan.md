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

## Layar soal, panel jawaban, layar selesai (31 Des 2026)
- Layar soal: lencana warna mapel "Soal 3 dari 10 | Mapel"; soal yang diulang memakai "Ulangi 1 dari 2". Panggung pulau maksimal 200px di PC, 210px di HP.
- Panel salah: satu pesan utama (jawaban benar + penjelasan). Pengingat dan tombol materi ada di balik "Selengkapnya".
- Layar selesai: bintang (50/70/90%), kemajuan unit, "Perlu diingat" (maks. 3 soal), tombol latih lagi soal yang salah. Di bawah 50% avatar tidak bersorak dan tidak ada konfeti. Tombol selalu terlihat (sticky).
- Uji: `.github/scripts/uji/alur.py` memainkan pelajaran penuh dari awal sampai selesai.

## Ikon melayang di jalur Belajar (1 Jan 2027, permintaan pemilik)
- Ikon di atas pulau harus bervolume, melayang di atas pulau, dan punya bayangan di permukaan pulau. Sumber: `blender/pulau.py` → `nav/p-*.webp`, gerak `layang`/`layangB` di blok rangka. Peti hadiah juga di atas pulau.
- Tombol video = segitiga oranye gemuk, bukan kotak merah (mirip logo pihak lain).

## Pembaruan otomatis (1 Jan 2027)
- `versi.json` wajib ikut naik bersama `app.js?v=` (sudah otomatis di `.github/scripts/terbit.sh`). Aplikasi memeriksa tiap 3 menit dan saat dibuka kembali, mengunduh sampai lengkap, lalu memuat ulang sendiri bila aman (`jUpd.dipakai()`).
- Layar baru yang menutupi layar penuh harus `position:fixed` atau memakai kelas `playing`/`lessonmode` supaya tidak terputus oleh pembaruan. Uji: `uji/perbarui.py`.

## Layar memuat tidak boleh buntu (1 Jan 2027)
- Semua pembacaan server saat masuk memakai `ambil`/`ambilUtama` (ada batas waktu). Jangan memanggil `.get()` langsung di jalur `fbRoute`.
- Server lambat: pakai salinan di HP, lalu `pastikan()` mengecek server sebelum data ditimpa. Kemajuan sementara ada di `jk_tunda`.
- Gagal membaca data kelas guru TIDAK sama dengan kelas kosong.
- Pembaruan otomatis tidak pernah memuat ulang saat aplikasi di latar belakang.
- Uji: `uji/masuk.py`, `uji/tunda.py`, `uji/perbarui.py`.
- Sebelum memakai nama kelas CSS baru, cari dulu di app.js DAN index.html (`grep -n "nama"`). Pernah bentrok: `.done`, `.advgo`, `.advst`.
