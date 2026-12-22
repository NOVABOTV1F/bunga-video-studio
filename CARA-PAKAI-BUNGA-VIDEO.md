# Bunga Video Studio: cara pakai

Paket ini adalah **PWA (aplikasi web yang bisa dipasang ke layar utama Android)**, bukan APK. Isi ZIP: halaman aplikasi, manifest, ikon, dan cache offline. Tidak ada akun, API berbayar, atau upload MP3/foto ke server. Saya belum men-deploy apa pun.

## Pasang di Android (termasuk Infinix)

Pemasangan PWA perlu alamat **HTTPS**. ZIP atau file HTML yang diunduh belum bisa dipasang langsung sebagai aplikasi Android.

1. Unduh dan ekstrak `bunga-video-studio-pwa.zip`.
2. Unggah isi folder ke hosting HTTPS. Untuk Cloudflare Pages tanpa repo: di dashboard Cloudflare buka **Workers & Pages**, buat Pages project dengan **Direct Upload**, lalu unggah folder berisi `index.html`, `manifest.webmanifest`, `sw.js`, dan `icons/`.
3. Buka alamat HTTPS yang diberikan Cloudflare lewat Chrome di HP.
4. Di menu Chrome ⋮, pilih **Install app / Pasang aplikasi** atau **Add to Home screen / Tambahkan ke layar utama**, lalu konfirmasi.
5. Buka ikon Bunga Video dari layar utama. Kerangka aplikasi akan tersimpan setelah pertama kali dibuka; file MP3 dan foto perlu dipilih ulang dari perangkat saat ingin membuat video.

Label menu bisa berbeda menurut versi Chrome. Untuk sekadar melihat web, buka `bunga-video-studio.html`; namun fungsi pasang aplikasi/offline memerlukan semua file pendukung dihosting bersama pada HTTPS.

## Buat video

1. Pilih warna bunga (biru, ungu, pink, merah, oranye, kuning, hijau, mint, turkuois, putih, atau pelangi) dan salah satu gaya animasi.
2. Opsional: isi nama anime/karakter. Tombol **Cari gambar di Google** hanya membuka hasil pencarian di tab baru. Aplikasi **tidak mengunduh atau memasang foto dari Google secara otomatis**. Pilih sendiri gambar yang boleh kamu pakai, simpan ke perangkat, lalu unggah memakai pemilih gambar.
3. Pilih gaya gerak foto dan tata letaknya, lalu lihat pratinjau. Gambar diam hanya diberi gerak kamera seperti zoom/pan/geser kedalaman 2.5D. Ini tidak menggerakkan tubuh/wajah karakter dan bukan animasi AI.
4. Tempel MP3 dan lirik. Lirik biasa dibagi rata mengikuti durasi video; aplikasi tidak mengenali waktu nyanyian. Untuk waktu manual, isi setiap baris seperti:

   ```text
   00:00.0 | Baris pertama
   00:04.5 | Baris kedua
   00:09.0 | Baris ketiga
   ```

5. Pilih rasio (16:9, vertikal 9:16, atau kotak 1:1), resolusi, fps, dan durasi. Tekan **Buat & unduh video**. Biarkan tab terbuka dan layar tidak terkunci sampai selesai; hasil masuk folder Unduhan.
6. Saat render, ikon loading berputar dan progress bar bergerak sampai 100% setelah berkas selesai disiapkan. Perkiraan sisa waktu/sekitar jam selesai baru ditampilkan setelah laju awal terukur; angka ini indikatif dan berubah mengikuti kecepatan perangkat. Kalau render dihentikan, file dinamai `-parsial` dan progress tidak ditandai selesai.
7. Video hasil hanya menambahkan watermark kecil **“by Aria”** di pojok kanan bawah. Nama aplikasi/pemilih warna tidak ditempel sebagai logo ke gambar video.

## Pilihan animasi

Katalog berisi 45 gaya dalam kelompok Mekar, Angin & kelopak, Cahaya, Fantasi, serta Bentuk bunga & taman. Selain efek sebelumnya, ada siluet sakura, teratai, mawar, tulip, dan kosmos dengan variasi latar dan efek seperti orbit, lentera, embun, pita cahaya, pelangi, dan kembang cahaya. Animasi/warna tambahan ini dibuat sebagai versi awal dan tetap perlu dicoba di HP untuk menilai kelancaran pada perangkatmu.

Untuk menambah gaya, edit `ANIMATION_CATALOG` di `index.html`: variasi yang memakai efek partikel lama cukup ditambahkan sebagai konfigurasi (nama, grup, parameter mekar/goyang, dan tipe partikel). Untuk efek visual baru, tambahkan cabang renderer pada `drawParticles()`. Warna baru ditambahkan pada objek `palettes` dan tombol warna terkait.

## Format, performa, dan privasi

- Aplikasi memilih MP4 **hanya jika** rekaman MP4 tersedia pada browser. Jika tidak, unduhan WebM. Aplikasi tidak mengonversi WebM ke MP4; bila perlu, gunakan konverter tepercaya di perangkat.
- Mulai dari **720p, 24 fps, audio sampai 3 menit**, terutama di HP. 1080p/30 fps dan audio panjang menggunakan lebih banyak memori/baterai dan bisa melambat atau gagal.
- Satu ekspor dibatasi 10 menit. Dukungan `MediaRecorder`, rekaman suara, MP4/WebM, dan unduhan bergantung pada browser/perangkat.
- Gambar dan audio yang dipilih diproses di browser pada perangkat, tidak dikirim oleh halaman ini. Konten web pihak ketiga saat pencarian gambar mengikuti kebijakan penyedianya.
- Referensi dipakai sebagai inspirasi gaya saja. Aplikasi tidak mengambil aset dari video referensi.

Dokumentasi resmi unggah langsung Cloudflare Pages: https://developers.cloudflare.com/pages/get-started/direct-upload/
