# Cara pakai Studio Video Bunga

## Buka di HP

- **Coba satu file:** buka `bunga-video-studio.html` di browser yang mendukung Canvas dan MediaRecorder. File ini sudah berisi ilustrasinya.
- **Pasang sebagai aplikasi:** unggah seluruh isi ZIP ke hosting HTTPS, lalu buka URL-nya di Chrome Android dan pilih **Pasang aplikasi / Tambahkan ke layar utama**. Jangan pisahkan `index.html` dari folder `assets`.

## Buat video

1. Pilih salah satu dari 10 gaya animasi. Gambar bunganya karya baru untuk aplikasi ini, bukan video contoh mentah; karena itu logo TikTok dari klip contoh tidak ikut tampil.
2. Pilih palet warna. Tint memengaruhi seluruh gambar sedikit, termasuk latar.
3. Isi nama musik dan artis jika perlu. Nama musik/artis akan diisi dari metadata MP3 apabila tersedia, dan tetap bisa diganti. Artis boleh dikosongkan. Kotak judul menentukan apakah informasi musik tampil sebentar di awal video.
4. Pilih MP3 dari HP. Audio dianalisis lokal untuk membuat gerak/cahaya bereaksi pada energi bass, lalu dipadukan langsung ke video. Aplikasi tidak mengubah nada lagu dan tidak menebak BPM.
5. Tambahkan lirik bila mau: pilih hingga dua file `.lrc`, `.srt`, atau `.txt`, tempel lirik, atau biarkan aplikasi membaca tag lirik ID3 dari MP3. LRC/SRT/SYLT memakai timestamp. USLT dan teks biasa tidak punya sinkronisasi baris, jadi dibagi merata atau tampil sesuai teks yang tersedia. Aplikasi tidak mentranskripsi vokal otomatis.
6. Pilih 540p untuk render yang lebih ringan atau 720p untuk lebih jelas. Tekan **Buat & unduh video** dan jangan kunci layar sampai selesai.

## Format & privasi

- Aplikasi tidak mengunggah MP3 maupun lirik. Ilustrasi statis dimuat sebagai aset web.
- Safari/perangkat tertentu mungkin mendukung MP4 H.264. Chrome Android umumnya menyimpan WebM. Nama ekstensi dan pesan selesai mengikuti format yang betul-betul dihasilkan browser, bukan janji MP4.
- Durasi render dan kualitas dipengaruhi HP/browser. Coba 540p dan lagu pendek dulu bila HP lambat.
- Watermark pada hasil hanya **by Aria**.

## Hosting Cloudflare Pages

1. Ekstrak ZIP. Masuk Cloudflare → **Workers & Pages** → **Create** → **Pages**.
2. Pilih **Direct Upload** (atau metode Pages lain yang tersedia) dan unggah isi folder paket, termasuk `index.html`, `manifest.webmanifest`, `sw.js`, serta seluruh `assets/scenes/`.
3. Buka alamat HTTPS hasil deploy di Chrome Android untuk memasang aplikasi.

Jika gambar atau kartu gaya kosong, pastikan seluruh isi folder `assets` ikut terunggah.
