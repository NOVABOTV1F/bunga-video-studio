# Bunga Video Studio

PWA mobile-first berbahasa Indonesia untuk menyusun video bunga animasi di browser: pilih warna dan gaya, tempel lirik, masukkan audio lokal, opsional tambahkan gambar, pratinjau, lalu ekspor video.

- **Privasi:** MP3 dan foto diproses lokal di browser, tidak diunggah oleh aplikasi.
- **Animasi:** 45 gaya: bunga klasik, sakura, teratai, mawar, tulip, kosmos, dan beberapa variasi partikel/latar; 11 palet warna dan beberapa rasio video. Gambar diam mendapat gerakan kamera zoom/pan, bukan animasi karakter.
- **Ekspor:** MP4 hanya bila browser mendukung rekaman MP4; selain itu WebM. Dukungan dan performa berbeda per perangkat.
- **Lirik:** waktu otomatis dibagi merata atau masukkan timestamp manual. Bukan deteksi vokal.
- **Render:** ada indikator loading, bar progres sampai 100% saat file selesai, dan perkiraan waktu tersisa berdasarkan laju aktual. Estimasi dapat berubah. Watermark video hanya “by Aria”.
- **Batas gambar:** foto diam hanya diberi gerak kamera, tidak menghidupkan tubuh/wajah karakter. Tombol pencarian hanya membuka Google Images, tidak mengunduh gambar otomatis.
- **Lisensi aset:** jangan tambahkan video referensi atau gambar yang hak pakainya belum jelas. Repo ini berisi aplikasi dan ikon buatan sederhana; referensi hanya inspirasi gaya.

## Membuka dan memasang

Untuk menguji, buka `index.html` di browser modern. Fitur instalasi PWA memerlukan hosting HTTPS. Untuk GitHub Pages, buka **Settings → Pages**, pilih `Deploy from a branch`, pilih `main` dan `/ (root)`, simpan, lalu tunggu URL Pages aktif. Di Android, buka URL itu melalui Chrome dan pilih **Install app / Tambahkan ke layar utama**.

Panduan lengkap: [CARA-PAKAI-BUNGA-VIDEO.md](CARA-PAKAI-BUNGA-VIDEO.md).

## Catatan perangkat

Mulai dari 720p, 24 fps, dan audio sampai 3 menit di HP. Tetap buka tab selama ekspor. Variasi visual belum bisa dijamin halus di semua perangkat; coba dulu pada HP-mu. Jika browser hanya merekam WebM, gunakan aplikasi konverter tepercaya di perangkat bila perlu MP4. Tidak ada backend, API berbayar, atau konversi server.
