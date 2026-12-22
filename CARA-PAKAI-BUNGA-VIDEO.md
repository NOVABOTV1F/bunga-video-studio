# Cara pakai Studio Bunga · 9 Video Pilihan

## Buka di HP

1. Buka situs aplikasi lewat Chrome Android: `https://novabotv1f.github.io/bunga-video-studio/`.
2. Tunggu video contoh yang dipilih dimuat. Koneksi internet diperlukan untuk pertama kali memuat klip video.
3. Ketuk salah satu dari sembilan kartu untuk mengganti video animasi. Pratinjau di atas ikut berganti.

## Tambah warna, musik, dan lirik

1. Pilih tint **Asli, Biru, Ungu, Pink,** atau **Campuran**. Tint/filter diterapkan ke video yang dipilih; hasilnya bergantung pada warna video asal.
2. Pilih MP3 dari HP. MP3 diproses hanya di browser, tidak diunggah. Suara bawaan klip dimatikan.
3. Isi judul musik dan nama artis bila mau.
4. Tempel lirik. Untuk mengatur waktu, tambahkan timestamp di awal baris, contoh: `[00:05.20]Lirik pertama`. Tanpa timestamp, lirik dibagi rata sepanjang lagu, jadi waktu tampilnya perkiraan dan bisa berbeda dari vokal.
5. Putar lagu untuk mengecek. Ketuk **Buat & unduh video** untuk merekam hasil. Jaga browser tetap terbuka dan layar menyala sampai selesai.

## Tentang sembilan klip dan ekspor

- Kesembilan pilihan memakai klip referensi yang kamu kirim, bukan animasi buatan baru. Klip dioptimalkan untuk web dengan resolusi maksimum 720p dan tanpa audio sumber, tetapi adegan/geraknya tetap dari video yang sama.
- Klip pilihan diulang otomatis jika lagu lebih panjang dari video.
- Video yang memiliki logo atau watermark tertanam akan tetap menampilkannya. Aplikasi tidak menghapus watermark. Hasil juga punya tulisan kecil `by Aria`.
- Resolusi 480p lebih ringan untuk HP; 540p seimbang; 720p lebih tajam tapi lebih berat. Render berlangsung real-time, selama durasi lagu.
- MediaRecorder browser menentukan format akhir. Hasil bisa MP4 hanya bila browser mendukung rekaman MP4; umumnya Chrome Android mengunduh WebM.
- Tidak ada pengunggahan MP3/lirik pengguna dan tidak ada API key. Video contoh diunduh dari situs statis aplikasi saat diputar.

## Deploy ke Cloudflare Pages

1. Unduh dan ekstrak `bunga-video-studio-pwa.zip`.
2. Di Cloudflare buka **Workers & Pages → Create → Pages** dan pilih metode upload/deploy.
3. Unggah **semua isi paket** ke root situs, termasuk `index.html`, `manifest.webmanifest`, `sw.js`, dan seluruh folder `assets/` (khususnya `assets/videos/` dan `assets/posters/`). Jangan unggah `index.html` saja.
4. Buka alamat HTTPS yang diberikan. Pilih **Tambahkan ke layar utama** atau **Pasang aplikasi** dari Chrome jika tersedia.

Paket PWA statis, tanpa backend, layanan berbayar, atau API key. Klip video menambah ukuran paket sekitar 35 MB.
