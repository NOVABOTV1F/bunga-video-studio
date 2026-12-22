# Studio Video Lirik · Aria

Editor video lirik musik mobile-first, berjalan di browser tanpa backend. Unggah klip video dan MP3 milikmu, tempel lirik, atur background serta foto anime sebagai layer, lalu ekspor 9:16.

## Yang tersedia
- Klip MP4/WebM lokal tetap menjadi footage utama, diputar utuh tanpa dipotong. Suara klip dimute saat ekspor, diganti oleh audio pilihanmu.
- Background berupa gradien warna atau gambar lokal. Slider ukuran klip memperlihatkan background di sekeliling klip.
- Foto anime/gambar tambahan dapat diletakkan sebagai layer yang bisa digeser dan diubah ukurannya.
- Judul musik, artis opsional, dan lirik tampil sebagai teks overlay. Lirik `[mm:ss.xx]` mengikuti timestamp; teks biasa dibagi rata sepanjang lagu sebagai perkiraan.
- Pratinjau, 480/540/720p, 24/30 fps, dan ekspor melalui Canvas, Web Audio, serta MediaRecorder.
- MP3, klip, dan gambar diproses lokal. Tidak ada akun, API key, upload file, atau backend.

## Batasan penting
- Watermark/logo yang sudah tertanam di video tetap terlihat. Aplikasi ini tidak menghapus watermark.
- Background baru berada di belakang klip; bila latar lama sudah menyatu ke video opaque, aplikasi tidak memisahkannya otomatis. Kecilkan klip untuk menampilkan background di pinggir, atau gunakan footage yang punya alpha/transparansi bila tersedia.
- Kualitas dan container ekspor bergantung pada browser/perangkat. MP4 hanya diunduh bila MediaRecorder browser mendukung MP4; selain itu hasilnya WebM. Render berlangsung real-time dan memerlukan tab tetap terbuka.

Untuk langkah membuka, memasang, dan hosting, baca `CARA-PAKAI-BUNGA-VIDEO.md`.
