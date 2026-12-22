# Cara pakai Studio Video Lirik

## Mulai dari HP

- **Paling mudah:** buka https://novabotv1f.github.io/bunga-video-studio/ di Chrome Android. Pilih **Pasang aplikasi** atau **Tambahkan ke layar utama** dari menu browser bila tersedia.
- **HTML mandiri:** buka `bunga-video-studio.html` di Chrome/Chromium. Untuk pengalaman terbaik, gunakan halaman HTTPS di atas.
- File klip, MP3, dan gambar hanya dibaca oleh browser di perangkatmu. Aplikasi tidak mengunggahnya.

## Buat video lirik

1. Unggah **video sumber** yang ingin dipakai. Footage ini tetap menjadi video utama; suara dari video sumber akan dimute saat ekspor.
2. Pilih warna background atau unggah gambar background. Atur **Ukuran klip di kanvas** untuk menampilkan background di sekitar klip.
3. Unggah gambar/foto anime sebagai layer tambahan. Atur ukuran dan posisi mendatar/tegaknya.
4. Unggah MP3 pengganti, lalu isi nama musik dan nama artis (opsional). Judul/artis bisa ditampilkan di video.
5. Tempel lirik. Format timestamp seperti `[00:05.20]Lirik` lebih terkontrol. Baris tanpa timestamp akan dibagi rata sepanjang lagu sebagai perkiraan, jadi koreksi manual bila perlu.
6. Tekan **Putar pratinjau** untuk memeriksa komposisi. Pilih resolusi dan frame rate, lalu tekan **Buat & unduh video**. Render berjalan selama durasi lagu; jangan tutup tab atau kunci layar. Untuk HP lambat, gunakan 480p dan coba lagu pendek dulu.

## Batasan video sumber & watermark

Watermark/logo yang sudah tertanam di footage sumber tetap terlihat dan tidak dihapus. Background pilihan tampil di belakang klip, bukan menggantikan objek latar yang sudah menyatu ke video opaque. Untuk memperlihatkan background baru, kecilkan ukuran klip; hasilnya background tampak di pinggir klip. Pakai hanya video, musik, dan gambar yang kamu miliki atau berhak gunakan.

## Format & privasi

- Ekspor dikerjakan di browser dengan Canvas, Web Audio, dan MediaRecorder. Output vertikal 9:16, pilihan 480/540/720p dan 24/30 fps.
- Ekstensi file mengikuti format yang benar-benar direkam: MP4 jika browser mendukung MediaRecorder MP4, selain itu WebM. Chrome Android umumnya memakai WebM.
- Render bersifat real-time. Performa, suara, durasi yang bisa diproses, dan kualitas akhir bergantung pada browser serta perangkat. Pastikan ada ruang penyimpanan.
- Tidak ada layanan API atau backend. File lokal tidak dikirim keluar oleh aplikasi.

## Hosting di Cloudflare Pages

1. Unduh paket `bunga-video-studio-pwa.zip` dan ekstrak.
2. Di Cloudflare buka **Workers & Pages → Create → Pages** dan pilih metode upload/deploy yang tersedia.
3. Unggah isi paket ke akar situs, termasuk `index.html`, `manifest.webmanifest`, `sw.js`, dan folder `assets/`.
4. Buka URL HTTPS di Chrome Android. Untuk memperbarui versi setelah pernah dipasang, tutup lalu buka ulang aplikasi; bila masih melihat versi lama, muat ulang situs agar cache service worker diperbarui.

Paket ini statis, tidak memerlukan server backend, API key, maupun layanan berbayar.
