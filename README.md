# Studio Bunga · Aria

A mobile-first PWA and standalone HTML editor. Buat video bunga vertikal 9:16 dari MP3 lokal, opsional foto sendiri, dan lirik. Audio dan proses render tetap di browser.

## Fitur
- 5 suasana bunga orisinal, 8 gerak animasi, dan 8 palet warna.
- Foto sendiri dapat dipakai sebagai latar, diproses di perangkat.
- Judul/artis dibaca dari ID3 jika tersedia; keduanya bisa diedit, nama artis opsional.
- Lirik tempel, hingga dua file LRC/SRT/TXT, atau tag MP3 ID3 USLT/SYLT. Timestamp bisa diedit; teks tanpa timestamp dibagi rata sebagai perkiraan. Tidak ada transkripsi otomatis.
- Gerak bereaksi pada energi/bass audio via Canvas dan Web Audio. Ini bukan deteksi BPM atau sinkronisasi vokal presisi.
- Ekspor video Canvas + MediaRecorder dengan pilihan format berdasarkan dukungan browser, resolusi dan fps.
- Tidak memerlukan API key/backend; MP3 dan lirik tidak diunggah.

Host file PWA lewat HTTPS untuk memasang di Android. Lihat `CARA-PAKAI-BUNGA-VIDEO.md`.
