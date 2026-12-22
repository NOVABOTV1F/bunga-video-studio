# Buat Video Bunga

Aplikasi PWA untuk memilih satu animasi dari video contoh yang Arisa kirim, lalu memasukkan MP3 lokal, lirik opsional, melihat pratinjau, dan merender video.

- 10 contoh penuh: video referensi utama dan 9 contoh tambahan. Cuplikan kartu berputar otomatis agar gerakannya bisa dilihat sebelum memilih. Berkas penuh diunduh / dipadatkan untuk ukuran web; urutan gerak dan gaya visualnya tetap mengikuti sumber. File contoh tidak memiliki suara sumber, supaya hasil hanya berisi MP3 yang dipilih pengguna.
- Klip contoh otomatis diulang jika lagu lebih panjang.
- Warna asli atau filter rona; filter selain asli mempengaruhi seluruh gambar, bukan hanya kelopak.
- MP3 diproses lokal dengan Web Audio. Aplikasi membaca lirik ID3 USLT bila tertanam; tidak mentranskripsi vokal. Jika kosong, tidak ada teks; lirik yang ditempel dibagi merata berdasarkan durasi audio.
- Ekspor MP4 hanya jika didukung browser; selain itu WebM. Progress berjalan berdasarkan waktu audio yang benar-benar dirender.

Hosting HTTPS diperlukan untuk pemasangan PWA. Paket tidak mengunggah MP3, tetapi file contoh video dimuat dari hosting.
