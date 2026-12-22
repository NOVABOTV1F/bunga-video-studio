# Cara pakai Studio Bunga

## Mulai di HP

- **File HTML mandiri:** buka `bunga-video-studio.html` di Chrome/Chromium. Gambar bunga sudah tertanam, jadi file ini bisa berdiri sendiri.
- **PWA:** ekstrak ZIP dan host semua isi paket PWA lewat HTTPS. Di Chrome Android, buka alamatnya, lalu pilih **Pasang aplikasi** atau **Tambahkan ke layar utama**. Jangan unggah `index.html` saja: ikutkan `assets/`, `manifest.webmanifest`, dan `sw.js`.

## Buat videonya

1. Pilih salah satu dari lima suasana bunga, lalu pilih satu dari delapan gerak animasi. Visual dibuat khusus; video referensi hanya menjadi inspirasi, bukan footage yang disalin.
2. Pilih palet warna atau unggah foto lokal sendiri. Foto hanya dibaca di perangkat.
3. Pilih MP3. Judul dan artis akan diisi dari metadata MP3 jika tersedia. Keduanya bisa diedit; artis opsional. Nama musik dan artis tampil di bawah pratinjau, dan bisa muncul sebentar di awal video.
4. Tambahkan lirik dengan menempel teks, memilih hingga dua file `.lrc`, `.srt`, `.txt`, atau memakai tag ID3 MP3 jika tersedia. Timestamp LRC/SRT/SYLT digunakan. TXT tanpa timestamp dibagi rata sebagai perkiraan; tombol **Bagi rata & beri timestamp** membuat waktu yang bisa dikoreksi langsung.
5. Tekan **Putar lagu** untuk pratinjau. Visual bereaksi pada energi/bass secara lokal; BPM, nada vokal, dan sinkronisasi vokal presisi tidak ditebak otomatis.
6. Pilih 480p untuk beban lebih ringan atau 540p/720p untuk gambar lebih tajam, lalu tekan **Buat & unduh video**. Jangan kunci layar atau tinggalkan halaman saat render. Jika gagal atau perangkat terasa lambat/panas, coba 480p.

## Privasi & format

- MP3, lirik, dan foto lokal tidak diunggah; aplikasi tidak membutuhkan layanan API eksternal atau API key.
- Ekspor menggunakan Canvas, Web Audio, dan MediaRecorder di browser. Nama/ekstensi unduhan mengikuti format yang benar-benar didukung browser; Chrome Android biasanya WebM. MP4 hanya jika browser mendukung perekaman MP4.
- Rasio video 9:16, pilihan 24/30 fps. Durasi render dan kelancaran bergantung pada perangkat. Coba lagu pendek dulu.
- Video hasil memakai watermark kecil **by Aria**. Tidak ada logo TikTok atau watermark sumber.

## Hosting di Cloudflare Pages

1. Ekstrak ZIP.
2. Di Cloudflare buka **Workers & Pages → Create → Pages** dan pilih metode upload/deploy yang tersedia.
3. Unggah isi paket PWA, termasuk `assets/scenes/`, `index.html`, `manifest.webmanifest`, dan `sw.js`.
4. Buka URL HTTPS yang diberikan di Chrome Android untuk memasang aplikasi.

Aplikasi tidak memerlukan backend, layanan berbayar, atau kunci API.
