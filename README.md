# Studio Bunga · 9 Video Pilihan

Editor video bunga yang memakai **sembilan video contoh yang Arisa kirim** sebagai animasi yang bisa dipilih dan diganti. Pilih salah satu kartu video, atur tint warna, tambahkan MP3 dan lirik, lalu ekspor lewat browser.

- 9 kartu = 9 klip referensi video (di-encode ulang agar lebih ringan untuk browser; adegan dan geraknya tetap dari klip yang sama).
- Video contoh diputar sebagai footage; klip diulang bila lebih pendek daripada lagu. Suara bawaan klip dimute, audio MP3 pilihan jadi suara hasil.
- Warna: asli, biru, ungu, pink, campuran. Efek tint/filter mengubah warna keseluruhan secara kasar; hasil mengikuti warna video.
- Lirik dapat memakai format `[00:05.20]baris`. Teks biasa dibagi rata sepanjang lagu sebagai perkiraan, bukan sinkron vokal otomatis.
- File MP3 diproses di perangkat. Klip video contoh disajikan dari folder statis aplikasi, bukan hasil unggahan pengguna.
- Ekspor Canvas + Web Audio + MediaRecorder, 9:16, 480/540/720p, 24/30 fps; ekstensi MP4 hanya bila didukung browser, selain itu WebM.
- Logo/watermark yang sudah tertanam di klip tidak dihapus. Hasil menambahkan tulisan kecil `by Aria`.

File HTML mandiri dengan semua klip tertanam tersedia sebagai unduhan terpisah (sekitar 26 MB). Repositori situs memakai `index.html` beserta folder aset; untuk hosting/instal PWA gunakan paket lengkap `bunga-video-studio-pwa.zip`. Lihat `CARA-PAKAI-BUNGA-VIDEO.md`.
