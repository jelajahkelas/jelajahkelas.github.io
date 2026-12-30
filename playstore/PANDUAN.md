# Menerbitkan JELAS ke Google Play

Semua bahan sudah disiapkan di folder ini:

- `foto1-kuis.jpg` … `foto8-lencana.jpg` — tangkapan layar HP (1080×1920), diunggah berurutan
- `feature-1024x500.png` — gambar unggulan (feature graphic)
- Ikon 512×512: `ikon-play-512.png`
- Kebijakan privasi: https://jelajahkelas.github.io/privacy.html
- Penghapusan akun: dijelaskan di bagian "Menghapus akun" pada kebijakan privasi

## Langkah (dilakukan pemilik akun)

1. Daftar akun **Google Play Console** (biaya sekali sekitar US$25).
2. Buka **pwabuilder.com**, masukkan `https://jelajahkelas.github.io`, pilih **Package for stores → Android**.
   - Package ID: `io.github.jelajahkelas.twa`
   - Unduh berkas zip. Di dalamnya ada `app-release-bundle.aab`, kunci penandatanganan (`signing.keystore` + sandinya) dan `assetlinks.json`.
   - **Simpan kunci penandatanganan baik-baik.** Tanpa kunci ini aplikasi tidak bisa diperbarui.
3. Kirim isi `assetlinks.json` ke Claude (isinya bukan rahasia) supaya dipasang di `/.well-known/assetlinks.json`. Ini membuat aplikasi tampil layar penuh tanpa bilah alamat.
4. Di Play Console: buat aplikasi baru, unggah `.aab`, isi deskripsi dan gambar dari folder ini.
5. Bagian **Konten aplikasi**: target usia mencakup anak-anak → ikuti program **Designed for Families**. Jawab: tanpa iklan, data yang dikumpulkan sesuai kebijakan privasi.

## Teks toko (bisa disalin)

**Nama:** JELAS · Jelajah Kelas

**Deskripsi singkat (≤80 karakter):** Belajar seru sambil main, dari TK sampai SMA/SMK. Gratis untuk murid.

**Deskripsi lengkap:**
JELAS (Jelajah Kelas) membuat belajar terasa seperti bermain. Anak belajar Matematika, Bahasa, IPA, IPS, Agama, dan lainnya lewat pelajaran singkat, game, dan tantangan bersama teman.

• Pelajaran 5 menit dari TK sampai SMA/SMK
• Game edukatif: Petualangan Blok, balapan, menembak jawaban, dan banyak lagi
• Runtunan harian, liga mingguan, misi, dan lencana
• Mode TK: soal dibacakan, menebalkan huruf, mewarnai, mencocokkan
• Guru bisa membuat kelas, memberi tugas dan modul, absensi, dan rapor otomatis
• Laporan untuk orang tua
• Tanpa iklan

## Memperbarui aplikasi di Play Store (misalnya ganti logo di layar HP)
Isi aplikasi ikut situs secara otomatis, tetapi logo peluncur, nama, dan layar pembuka tersimpan di dalam `.aab`.
1. Play Console → Test and release → App bundle explorer: catat **version code** terakhir.
2. pwabuilder.com → `https://jelajahkelas.github.io` → Package for stores → Android → All settings:
   - Package ID `io.github.jelajahkelas.twa` (harus sama), App name `JELAS`
   - Version code = angka terakhir + 1, Version naik satu tingkat
   - Icon URL `https://jelajahkelas.github.io/icons/icon-512.png?v=2`, Maskable `https://jelajahkelas.github.io/icons/maskable-512.png?v=2`
   - Signing key: **Use mine** → pemilik memilih `signing.keystore` dan mengetik sandinya sendiri
3. Unggah `app-release-bundle.aab` ke rilis baru, isi catatan rilis, kirim untuk ditinjau.
4. Kalau `signing.keystore` hilang: Play Console → App integrity → Play app signing → Request upload key reset.

Catatan rilis (id): Logo baru JELAS! Video animasi baru: skala peta dengan Kota Bima 3D, selang dan debit air, serta penjumlahan. Avatar 3D dan game lebih seru.
