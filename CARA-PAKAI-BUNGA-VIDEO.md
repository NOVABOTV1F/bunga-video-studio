# Cara pakai: Buat Video Bunga

## Buka dan pasang di HP

1. Unduh `bunga-video-studio-pwa.zip`, lalu ekstrak seluruh isinya. Jangan pisahkan `index.html` dari folder `assets`.
2. Untuk mencoba, buka `index.html` dengan browser modern. Untuk memasang ke layar utama, hosting paket lengkap lewat HTTPS terlebih dahulu.
3. Di Android, buka alamat HTTPS melalui Chrome, lalu pilih **Install app / Pasang aplikasi** atau **Tambahkan ke layar utama**.

## Membuat video

1. Ketuk salah satu kartu contoh. Ada 10 video: referensi utama dan 9 contoh animasi dari video yang kamu kirim. Kartu pilihan menampilkan cuplikan bergerak dari klip asli dan pratinjau besar memutar pilihanmu, bukan animasi bunga buatan baru. Klip contoh akan diulang jika lagu lebih panjang daripada klip.
2. Pilih warna asli atau salah satu filter rona. Selain warna asli, filter bekerja pada seluruh frame sehingga warna latar juga bisa berubah.
3. Pilih MP3 dari perangkatmu. Audio diproses lokal di browser dan tidak dikirim ke server.
4. Lirik bersifat opsional. Aplikasi mencoba membaca lirik yang sudah tertanam di metadata/tag MP3 (jika ada). Jika tidak ada metadata lirik dan kolom dibiarkan kosong, video tidak menampilkan teks apa pun. Lirik yang ditempel dibagi rata sepanjang lagu. Ini bukan transkrip suara dan bukan pencocokan waktu nyanyian.
5. Pilih kualitas dan fps, lalu tekan **Buat & unduh video**. Biarkan tab terbuka dan layar menyala. Progress mengikuti durasi audio yang sudah diproses; perkiraan sisa bisa berubah.
6. Browser bisa menghasilkan MP4 atau WebM. Format ditampilkan dari kemampuan MediaRecorder yang tersedia; WebM tidak diberi nama MP4.

## Batasan yang perlu diketahui

- Video contoh diperkecil untuk web tetapi memakai footage dan gerakan yang kamu kirim. Jangan gunakan klip yang hak pakainya tidak kamu miliki untuk publikasi.
- Jika MP3 lebih panjang, klip pilihan akan berulang dari awal. Batas transisi loop mengikuti isi klip dan mungkin terlihat.
- Performa, durasi ekspor, format, dan kualitas tergantung browser/HP. Mulai dengan lagu pendek dan 540p untuk uji pertama.
- MP3 dan teks lirik tidak diunggah. Hosting hanya menyajikan halaman dan klip contoh.

## Deploy Cloudflare Pages

1. Masuk Cloudflare → **Workers & Pages** → **Create** → **Pages**.
2. Pilih metode yang tersedia seperti **Direct Upload**, lalu unggah folder hasil ekstrak yang berisi `index.html`, `manifest.webmanifest`, `sw.js`, dan seluruh `assets/`.
3. Setelah URL `https://...pages.dev` aktif, buka di Chrome HP dan pasang melalui menu Chrome.

Pastikan semua file video di `assets/` ikut terunggah; jika tidak, pilihan contoh tidak dapat diputar.
