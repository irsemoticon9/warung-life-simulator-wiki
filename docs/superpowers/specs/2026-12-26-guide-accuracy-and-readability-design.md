# Desain: Akurasi Panduan dan Keterbacaan

- **Tujuan:** menyelaraskan temuan audit wiki Warung Life Simulator dengan source build 68 dan membuat informasi penting lebih mudah dibaca tanpa redesign.
- **Cakupan:** revisi teks klaim yang sudah dibandingkan dengan source, kontradiksi hari libur, jumlah foto profil baru, aturan tabel mobile dan token kontras, serta tes regresi untuk jam operasional dan jumlah foto profil.
- **Bukan tujuan:** deploy, perubahan estetika besar, atau mengarang aturan untuk klaim yang belum bisa dibuktikan.
- **Pendekatan:** (1) edit minimal pada isi/CSS/tes yang ada (dipilih karena perubahan lokal dan menjaga desain), (2) menambah sistem dokumentasi/validasi data baru (lebih mahal dan tidak diperlukan untuk temuan), (3) redesign halaman/tabel (ditolak karena tidak diminta dan melanggar acuan desain).
- **Pilihan implementasi:** gunakan source build 68 sebagai otoritas. Untuk peluang probabilistik, jelaskan faktor dan bedakan bobot undian dari peluang; jangan tampilkan angka perkiraan sebagai jaminan universal. Teks “Senin/Jumat” akan diberi konteks sebagai kutipan lama yang bertentangan dengan aturan sekarang Jumat. Untuk tabel mobile, utamakan ukuran teks yang layak dan gulir horizontal terlokalisasi jika perlu. Token tema gelap dinaikkan secukupnya agar mencapai kontras 4,5:1.
- **Verifikasi:** jalankan seluruh `node --test tests/`, periksa diff, serta validasi pernyataan tes dengan source build 68. Tidak melakukan deploy.
