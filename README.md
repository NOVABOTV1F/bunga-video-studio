# Studio Video Bunga

PWA/mobile web untuk membuat video bunga orisinal dari musik MP3 pribadi. Karya memakai lima ilustrasi bunga baru dan sepuluh preset gerak kamera/kelopak/cahaya, bukan footage TikTok; tidak ada logo TikTok yang ikut ke hasil.

- Pilih satu dari 10 preset animasi, salah satu dari 8 palet, lalu tambahkan MP3. Gerak bunga dan cahaya bereaksi pada energi bass; aplikasi tidak mengukur BPM atau mengubah nada lagu.
- Nama musik/artis dicoba dibaca dari tag MP3 dan bisa diedit. Artis opsional; judul ditampilkan di awal video bila kotaknya aktif.
- Lirik bisa dibaca dari ID3 USLT/SYLT pada MP3, ditempel, atau diimpor dari sampai dua file `.lrc`, `.srt`, atau `.txt`. Timestamp LRC/SRT/SYLT digunakan; teks tanpa timestamp hanya dibagi rata. Tidak ada speech-to-text otomatis.
- MP3 dan lirik diproses di browser, tidak diunggah. Gambar ilustrasi ikut disajikan sebagai aset statis.
- Ekspor dibuat di sisi-klien dengan Canvas, Web Audio, dan MediaRecorder. MP4 dipakai hanya bila browser mendukung H.264 MP4; umumnya Chrome Android menghasilkan WebM. Format file mengikuti hasil rekaman nyata.

Untuk instalasi PWA, host folder ini melalui HTTPS. Langkah lengkap ada di `CARA-PAKAI-BUNGA-VIDEO.md`.
