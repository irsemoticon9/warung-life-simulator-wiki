# Warung Life Simulator Wiki - Fanmade (v2.0)
> Sebuah Wiki Fanmade untuk Warung Life Simulator.
> Fanmade by [Irse Surya Bagaskara](https://www.threads.com/@irsemoticon_?igshid=NTc4MTIwNjQ2YQ==).
> Panduan ini dibuat dengan bantuan AI. Segala Informasi Bertujuan untuk Membuat Game Menjadi Lebih Informatif. Selalu Support Neo Paw Studio selaku Developer.
>
> **Status data:** isi panduan v1.3.1 dipertahankan. Bagian yang berubah di v1.4, v1.4.1, v1.4.2, dan v2.0 ditulis ulang, dan nama lama tetap ditampilkan dengan keterangan **diganti** supaya pemain versi lama tidak bingung. Panduan ini sudah memakai data **v2.0 resmi (build 68, 24 Desember 2026)**. Rincian fitur baru v2.0 ada di [17. Rincian Fitur Baru v2.0](#17-rincian-fitur-baru-v20), dan riwayat lengkap di [16. Change Log](#16-change-log).

## 1. Daftar NPC & Pelanggan

### NPC (Warga)

Warga desa yang bisa kamu temui saat jalan-jalan di kampung. Tekan tombol Ngobrol untuk menyapa mereka.

| ID | Nama | Keterangan |
|---|---|---|
| pelajar | <img class="ikon" src="assets/img/game/warga/pelajar.webp" alt=""> Dimas | Warga desa |
| kantoran | <img class="ikon" src="assets/img/game/warga/kantoran.webp" alt=""> Pak Rudi | Warga desa |
| ojek | <img class="ikon" src="assets/img/game/warga/ojek.webp" alt=""> Kang Asep | Warga desa |
| ibu_rumah_tangga | <img class="ikon" src="assets/img/game/warga/ibu-rumah-tangga.webp" alt=""> Bu Ida | Warga desa |
| anak | <img class="ikon" src="assets/img/game/warga/anak.webp" alt=""> Ucup | Warga desa |
| nenek | <img class="ikon" src="assets/img/game/warga/nenek.webp" alt=""> Nenek Sumi | Warga desa |
| siswi | <img class="ikon" src="assets/img/game/warga/siswi.webp" alt=""> Neng Shinta | Warga desa |
| giska | <img class="ikon" src="assets/img/game/warga/giska.webp" alt=""> Mba Giska | Warga desa |
| santri_putih | <img class="ikon" src="assets/img/game/warga/santri-putih.webp" alt=""> Kang Fadil | Warga desa |
| santri_hitam | <img class="ikon" src="assets/img/game/warga/santri-hitam.webp" alt=""> Kang Hasan | Warga desa |
| tukang | <img class="ikon" src="assets/img/game/warga/tukang.webp" alt=""> Mang Ujang | Warga desa |
| petani | <img class="ikon" src="assets/img/game/warga/petani.webp" alt=""> Abah Karta | Warga desa |
| pak_rt | <img class="ikon" src="assets/img/game/warga/pak-rt.webp" alt=""> Pak RT | Warga desa |
| kurir | <img class="ikon" src="assets/img/game/warga/kurir.webp" alt=""> Kang Dadan | Warga desa |
| dokter | <img class="ikon" src="assets/img/game/warga/dokter.webp" alt=""> dr. Ferry | Warga desa (v2.0) |
| suster_puskesmas | <img class="ikon" src="assets/img/game/warga/suster-puskesmas.webp" alt=""> Suster Wati | Warga desa (v2.0) |
| kasir_toserba | <img class="ikon" src="assets/img/game/warga/kasir-toserba.webp" alt=""> Teh Aat | Warga desa (v2.0) |
| penjaga_angkringan | <img class="ikon" src="assets/img/game/warga/penjaga-angkringan.webp" alt=""> Cak Slamet | Warga desa (v2.0) |
| pak_galeh | <img class="ikon" src="assets/img/game/warga/pak-galeh.webp" alt=""> Pak Galeh | Warga desa (v2.0) |
| tukang_parkir | <img class="ikon" src="assets/img/game/warga/tukang-parkir.webp" alt=""> Mang Jaja | Warga desa (v2.0) |

Tokoh epilog **Bu Eni**, **Raka**, dan **Kang Dedi** memakai model yang sama dengan ibu rumah tangga, anak, dan kantoran, tetapi **bukan NPC jalan-jalan** di v2.0. Mereka hanya muncul di adegan pamit; mode pengganti penjaga juga masih nonaktif (`PILIH_PENJAGA_AKTIF = false`).

**Warga lain yang muncul di jalan:**

<div class="galeri">
<figure><img src="assets/img/game/warga/haji-doni.webp" alt="Haji Doni" loading="lazy" width="96" height="96"><figcaption>Haji Doni</figcaption></figure>
<figure><img src="assets/img/game/warga/preman.webp" alt="Bravy (Preman)" loading="lazy" width="96" height="96"><figcaption>Bravy (Preman)</figcaption></figure>
<figure><img src="assets/img/game/warga/kucing.webp" alt="Neo" loading="lazy" width="96" height="96"><figcaption>Neo (kucing)</figcaption></figure>
<figure><img src="assets/img/game/potret/agus.webp" alt="Agus" loading="lazy" width="160" height="160"><figcaption>Agus (anak Pak Misran)</figcaption></figure>
<figure><img src="assets/img/game/potret/fariz.webp" alt="Mas Fariz" loading="lazy" width="160" height="160"><figcaption>Mas Fariz</figcaption></figure>
<figure><img src="assets/img/game/potret/misran.webp" alt="Pak Misran" loading="lazy" width="160" height="160"><figcaption>Pak Misran (penjaga)</figcaption></figure>
</div>

**Agus ikut jaga warung (v1.4.2):** Sesudah pulang kampung, Agus ikut melayani pembeli otomatis tiap hari pukul **09.00-13.00**, juga saat Pak Misran jalan-jalan keluar warung. Di warung ada papan kecil berisi hitung mundur jam jaganya, misalnya "Agus melayani pembeli sampai pukul 13.00 · sisa 1:25". Kalau jam jaganya selesai selagi Pak Misran masih di warung, muncul pesan pergantian jaga.

Agus melayani **sebagian pesanan** kalau stok tidak cukup untuk semuanya: barang yang masih ada saja yang dijual. Ia juga bisa menjual barang layanan (top-up DANA, paket data, token listrik) selama saldo layanan cukup. Dalam sehari Agus melayani paling banyak **70 pembeli**. Bantuannya di popup tertulis **4 hari** setelah cerita Agus pulang kampung, atau **2 hari** tiap Lebaran berikutnya, masing-masing **+2 hari** kalau diberi THR. Di lapangan hitungannya **inklusif**: dari hari Agus mulai jaga sampai hari terakhir, jadi **5 hari** (atau **7 hari** dengan THR) setelah pulang kampung, dan **3 hari** (atau **5 hari** dengan THR) tiap Lebaran berikutnya. Angka 4/2 itu dari teks popup di game. Kalau Pak Misran sedang keluar, laporan penjualan Agus muncul saat kembali ke warung: jumlah pembeli yang dilayani, uang yang masuk, dan barang yang habis.

**Peta desa** (warung, sawah, masjid, pasar, sekolah):

<div class="galeri peta">
<figure><img src="assets/img/game/peta/peta-desa.webp" alt="Peta desa" loading="lazy" width="760" height="760"><figcaption>Peta desa</figcaption></figure>
</div>

### Pelanggan (Tipe)

**Preferensi pelanggan (barang yang disukai, angka = bobot suka):**
- **Pelajar**: Es krim 2, Ciki 2, Granita Teh Tarik 2, Paket data 2 GB 2, Susu kotak 1.5, Minuman soda kaleng 1.5, Mie goreng 1.5, Minuman energi 0.5, Gula pasir 1/2 kg 0.2
- **Pekerja kantoran**: Granita Cappucino 3, Top-up DANA Rp50.000 2, Token listrik Rp20.000 1.5, Air mineral 600 ml 1.5, Kopi sachet 1.5, Paket data 5 GB 1.5, Susu kotak 0.5, Garam Segitiga Emas 0.3
- **Ojek online**: Kopi sachet 2.5, Top-up DANA Rp50.000 2.5, Granita Cappucino 2, Air mineral 600 ml 2, Paket data 10 GB 1.5, Token listrik Rp20.000 1, Garam Segitiga Emas 0.3
- **Ibu rumah tangga**: Beras 1 kg 3, Telur 3, LPG 3 kg 3, Minyak Segitiga Emas 1L 3, Gula pasir 1/2 kg 2.5, Rinso 2.5, Sunlight 2, Molto 2, Wipol 2, Token listrik Rp20.000 2, Galon isi ulang 2, Susu kotak 1.5, Mie rebus 1.5
- **Anak kecil**: Es krim 3, Permen 3, Ciki 3, Susu kotak 2.5, Biskuit 2, Minuman soda kaleng 1.5, Minyak Segitiga Emas 1L 0.3, Beras 1 kg 0.3
- **Nenek**: Biskuit 3, Gula pasir 1/2 kg 2, Beras 1 kg 2, Telur 2, Sunlight 1.5, Wipol 1.5, Garam Segitiga Emas 1.5, Granita Teh Tarik 1.5, Minyak Segitiga Emas 1L 1.5, Token listrik Rp20.000 1, LPG 3 kg 0.5, Es krim 0.3, Minuman soda kaleng 0.3
- **Siswi SMP**: Paket data 2 GB 2.5, Es krim 2, Susu kotak 2, Ciki 2, Permen 2, Granita Teh Tarik 2, Biskuit 1.5, Minuman energi 0.3, Gula pasir 1/2 kg 0.2
- **Santri (peci putih)**: Sunlight 2, Mie rebus 2, Mie goreng 2, Granita Teh Tarik 2, Rinso 1.5, Molto 1.5, Biskuit 1.5, Air mineral 600 ml 1.5, Es krim 1, Minyak Segitiga Emas 1L 0.3
- **Santri (peci hitam)**: Sunlight 2, Mie rebus 2, Mie goreng 2, Granita Teh Tarik 2, Rinso 1.5, Molto 1.5, Biskuit 1.5, Air mineral 600 ml 1.5, Es krim 1, Minyak Segitiga Emas 1L 0.3
- **Tukang bangunan**: Kopi sachet 3, Granita Cappucino 2.5, Air mineral 600 ml 2.5, Gula pasir 1/2 kg 1.5, Minuman soda kaleng 1.5, Mie goreng 1.5, Garam Segitiga Emas 0.5
- **Petani**: Kopi sachet 2.5, Air mineral 600 ml 2, Granita Teh Tarik 2, Gula pasir 1/2 kg 1.5, Mie rebus 1.5, Sunlight 1, Garam Segitiga Emas 0.5
- **Mba Giska**: Granita Teh Tarik 2.5, Top-up DANA Rp50.000 2.5, Token listrik Rp20.000 2, Molto 2, Air mineral 600 ml 2, Granita Cappucino 2, Paket data 5 GB 2, Susu kotak 1.5, Sunlight 1.5, Rinso 1.5, Biskuit 1.5
- **Pak RT**: Kopi sachet 2.5, Granita Cappucino 2, Token listrik Rp20.000 1.5, Wipol 1.5, Granita Teh Tarik 1.5, Top-up DANA Rp50.000 1.5, Gula pasir 1/2 kg 1, Garam Segitiga Emas 0.5

**Perubahan v1.4 (barang brand):** karena `kerupuk` sekarang **Molto**, `buku_tulis` **Wipol**, `sabun` **Sunlight**, `deterjen` **Rinso**, dan `kopi_bubuk` **Garam**, daftar suka ikut bergeser:

- **Ibu rumah tangga**: Molto 2.0, Wipol 2.0 (baru).
- **Nenek**: Garam 1.5 (dulu 1.0), Wipol 1.5 (baru).
- **Santri putih/hitam**: Molto 1.5 (baru).
- **Mba Giska**: Molto 2.0 (baru).
- **Pak RT**: Wipol 1.5 (baru), **tidak lagi suka kerupuk**.
- **Pelajar, anak kecil, siswi**: **tidak lagi suka kerupuk dan buku tulis** (nilai 0).
- **Kantoran, ojek, tukang, petani, Pak RT**: nilai suka Garam turun jadi 0.3-0.5 (dulu 1.0-2.0).

Tipe-tipe pelanggan yang datang ke warung. Setiap tipe punya kesukaan barang yang berbeda, jadi stok yang tepat akan membuat mereka lebih sering belanja.

| Tipe Pelanggan | Nama | Barang yang Disukai |
|---|---|---|
| pelajar | Pelajar | Es krim 2, Ciki 2, Granita Teh Tarik 2, Paket data 2 GB 2, Susu kotak 1.5, Minuman soda kaleng 1.5, Mie goreng 1.5, Minuman energi 0.5, Gula pasir 1/2 kg 0.2 |
| kantoran | Pekerja kantoran | Granita Cappucino 3, Top-up DANA Rp50.000 2, Token listrik Rp20.000 1.5, Air mineral 600 ml 1.5, Kopi sachet 1.5, Paket data 5 GB 1.5, Susu kotak 0.5, Garam Segitiga Emas 0.3 |
| ojek | Ojek online | Kopi sachet 2.5, Top-up DANA Rp50.000 2.5, Granita Cappucino 2, Air mineral 600 ml 2, Paket data 10 GB 1.5, Token listrik Rp20.000 1, Garam Segitiga Emas 0.3 |
| ibu_rumah_tangga | Ibu rumah tangga | Beras 1 kg 3, Telur 3, LPG 3 kg 3, Minyak Segitiga Emas 1L 3, Gula pasir 1/2 kg 2.5, Rinso 2.5, Sunlight 2, Molto 2, Wipol 2, Token listrik Rp20.000 2, Galon isi ulang 2, Susu kotak 1.5, Mie rebus 1.5 |
| anak | Anak kecil | Es krim 3, Permen 3, Ciki 3, Susu kotak 2.5, Biskuit 2, Minuman soda kaleng 1.5, Minyak Segitiga Emas 1L 0.3, Beras 1 kg 0.3 |
| nenek | Nenek | Biskuit 3, Gula pasir 1/2 kg 2, Beras 1 kg 2, Telur 2, Sunlight 1.5, Wipol 1.5, Garam Segitiga Emas 1.5, Granita Teh Tarik 1.5, Minyak Segitiga Emas 1L 1.5, Token listrik Rp20.000 1, LPG 3 kg 0.5, Es krim 0.3, Minuman soda kaleng 0.3 |
| siswi | Siswi SMP | Paket data 2 GB 2.5, Es krim 2, Susu kotak 2, Ciki 2, Permen 2, Granita Teh Tarik 2, Biskuit 1.5, Minuman energi 0.3, Gula pasir 1/2 kg 0.2 |
| santri_putih | Santri (peci putih) | Sunlight 2, Mie rebus 2, Mie goreng 2, Granita Teh Tarik 2, Rinso 1.5, Molto 1.5, Biskuit 1.5, Air mineral 600 ml 1.5, Es krim 1, Minyak Segitiga Emas 1L 0.3 |
| santri_hitam | Santri (peci hitam) | Sunlight 2, Mie rebus 2, Mie goreng 2, Granita Teh Tarik 2, Rinso 1.5, Molto 1.5, Biskuit 1.5, Air mineral 600 ml 1.5, Es krim 1, Minyak Segitiga Emas 1L 0.3 |
| tukang | Tukang bangunan | Kopi sachet 3, Granita Cappucino 2.5, Air mineral 600 ml 2.5, Gula pasir 1/2 kg 1.5, Minuman soda kaleng 1.5, Mie goreng 1.5, Garam Segitiga Emas 0.5 |
| petani | Petani | Kopi sachet 2.5, Air mineral 600 ml 2, Granita Teh Tarik 2, Gula pasir 1/2 kg 1.5, Mie rebus 1.5, Sunlight 1, Garam Segitiga Emas 0.5 |
| giska | Mba Giska | Granita Teh Tarik 2.5, Top-up DANA Rp50.000 2.5, Token listrik Rp20.000 2, Molto 2, Air mineral 600 ml 2, Granita Cappucino 2, Paket data 5 GB 2, Susu kotak 1.5, Sunlight 1.5, Rinso 1.5, Biskuit 1.5 |
| pak_rt | Pak RT | Kopi sachet 2.5, Granita Cappucino 2, Token listrik Rp20.000 1.5, Wipol 1.5, Granita Teh Tarik 1.5, Top-up DANA Rp50.000 1.5, Gula pasir 1/2 kg 1, Garam Segitiga Emas 0.5 |

### Varian NPC

Varian penampilan pembeli dan pejalan kaki. Mereka memakai model yang sama tapi dengan warna pakaian berbeda.

- **Pelajar (pramuka)** (pelajar_pramuka): seragam pramuka - Jajang
- **Pelajar SMP** (pelajar_smp): seragam SMP - Rendi
- **Remaja** (pelajar_santai): kemeja hitam - Aa Ridwan
- **Anak kecil** (anak_kuning): kaos kuning - Cecep
- **Anak kecil** (anak_hijau): kaos hijau - Encep
- **Anak kecil** (anak_biru): kaos biru - Ikbal
- **Siswi SD** (siswi_sd): seragam SD - Neng Ai
- **Siswi SMA** (siswi_sma): seragam SMA - Neng Wulan
- **Pekerja kantoran** (kantoran_putih): kemeja putih - Pak Hendra
- **Pekerja kantoran** (kantoran_krem): kemeja krem - Kang Yayan
- **Pekerja kantoran** (kantoran_hijau): kemeja hijau - Pak Engkus
- **Sales** (sales_roti): kemeja merah - Kang Dede
- **Sales** (sales_jamu): kemeja kuning - Kang Oding
- **Ibu rumah tangga** (ibu_biru): jilbab biru - Bu Imas
- **Ibu rumah tangga** (ibu_marun): jilbab krem - Ceu Iis
- **Ibu rumah tangga** (ibu_ungu): jilbab cokelat - Bu Enok
- **Haji Doni** (haji_doni):  - Haji Doni
- **Bapak berkoko** (haji_krem): koko krem - Haji Maman
- **Bapak berkoko** (haji_biru): koko biru - Abah Odih
- **Bapak berkoko** (haji_hijau): koko hijau - Haji Endang
- **Pemuda** (pemuda_biru): kaos biru - Kang Ade
- **Pemuda** (pemuda_hijau): kaos hijau tosca - Kang Ohan
- **Pemuda** (pemuda_kuning): kaos oranye - Kang Wawan
- **Nenek** (nenek_hijau): jilbab hijau - Nini Onah
- **Nenek** (nenek_ungu): jilbab ungu - Nini Eha
- **Nenek** (nenek_biru): jilbab biru - Nini Cucu

### Kesabaran Pelanggan

Saat melayani, ada dua batas waktu yang berjalan bersamaan. Lingkaran di atas kepala pembeli menunjukkan sisa kesabarannya.

| Hal | Casual | Hard |
|---|---|---|
| Sabar menunggu di antrean | 16 detik | 8 detik |
| Sabar saat pesanan disiapkan | 6,5 detik | 4 detik |
| Tambahan per jenis barang (mulai barang ke-2) | +2,5 detik | +1,6 detik |
| Maksimal orang dalam antrean | 4 | 5 |
| Jeda kedatangan pembeli | 5-11 menit | 3-8 menit |
| Peluang pesanan 2 jenis atau lebih | 35% | 60% |

- Casual masih dapat keringanan di awal: level 1-2 dapat +4 detik sabar antre dan +2 detik sabar respon, level 3 dapat +2 dan +1 detik.
- Tiap tambahan orang yang mengantre membuat kesabaran orang di belakangnya **25% lebih lambat terkuras** (faktor 1 ÷ (1 + 0,25 × jumlah antrean di belakangnya)), jadi antrean panjang justru memberi waktu lebih lama sebelum pembeli kesal.
- Kalau lingkaran habis, pembeli pulang ("nggak jadi deh"). Pembeli batal tidak dihitung sebagai pelanggan yang dilayani, memutus hitungan beruntun, dan menggagalkan quest "sehari tanpa batal". Peluang dia menulis ulasan bintang 1: 55%.
- Energi di bawah 30% membuat jendela respon jadi 15% lebih pendek.
- Upgrade yang menambah kesabaran: kipas +25% (semua situasi), bangku +25% (khusus yang mengantre, plus 1 slot antrean), TV warung +30% (khusus antre, plus 1 slot). Batas total efek kesabaran dari upgrade 85%.
- Etalase kayu menambah 1 detik jendela respon, QRIS menambah 2 detik.

### Pesanan Panjang & Nota Belanjaan

Mulai **Level 2**, pembeli bisa membawa nota belanjaan panjang: 4-7 macam barang sekaligus. Notanya muncul di meja, dan kalau jumlah macamnya 5 ke atas, daftarnya dibagi dua kolom.

- Peluang nota panjang: **4% + 1,5% per level di atas 2**, maksimal 10%. Tidak muncul kalau tingkat bantuan Casual lebih dari 0,3.
- Jumlah macam: 4 (35%), 5 (30%), 6 (20%), 7 (15%).
- Tiap macam biasanya 1 unit (85%), kadang 2 unit (15%).
- Pesanan biasa (tanpa bantuan): **2 macam (70%)** atau **3 macam (30%)**. Tiap barang 1 unit (65%), 2 unit (27%), atau 3 unit (8%). Bantuan yang lebih tinggi menaikkan peluang dapat 2 macam (rumus: 70% + 30% × bantuan) dan mengurangi peluang 3 macam.

Nota panjang inilah yang membuat jendela respon bertambah 2,5 detik per jenis barang di Casual (1,6 detik di Hard), jadi makin lama macamnya, makin lama waktu yang kamu punya.

### Ulasan & Bintang

Setelah dilayani, pembeli bisa menulis ulasan. Jenis ulasan ditentukan dari cara kamu melayani, bukan diundi bebas.

| Kejadian | Bintang | Peluang ditulis |
|---|---|---|
| Dilayani di bawah separuh waktu sabar | 5 | 30% |
| Pesanan lebih dari 1 jenis | 5 | 30% |
| Semua barang dibeli di bawah harga pasaran | 5 | 25% |
| Dilayani biasa | 4 | 20% |
| Salah ambil barang | 3 | 35% |
| Barang kurang atau habis | 2 | 50% |
| Terpaksa beli walau mahal | 2 | 80% |
| Pembeli batal atau kesal | 1 | 55% |
| Barang kemahalan lalu batal | 1 | 90% |

Urutan pengecekannya: kurang barang, lalu keluhan mahal, lalu cepat, lalu pesanan banyak, lalu harga murah, sisanya ulasan biasa.

- Mulai v1.0, keluhan "kemahalan" bisa diistirahatkan sehari: saat keluhan muncul, pilih **"Jangan ingatkan lagi hari ini"** supaya **popup pengingatnya** tidak muncul lagi sampai hari berganti. Ini tidak mencegah pembeli mengeluh atau batal beli, penolakan tetap dicek saat melayani.
- Angka rating yang ditampilkan memakai satu desimal dan **dibulatkan ke bawah** (mis. 4,87 tampil 4,8), tidak lagi dibulatkan ke atas.

- Radio menambah 50% peluang ulasan bagus (bintang 4-5).
- Bintang warung = rata-rata hingga **80 ulasan terakhir** (dalam praktiknya maksimal **60 ulasan** tersimpan, jadi biasanya kurang dari 80). Supaya warung baru tidak langsung bintang 1, game menambahkan 10 "ulasan bayangan" bintang 3 yang bobotnya makin kecil seiring jumlah ulasan asli.
- Reputasi dihitung dari rata-rata bintang ulasan dengan skala 0-100. Bintang 2 mulai dari 25 poin, bintang 3 dari 50, bintang 4 dari 75, dan bintang 5 dari 90.
- Bintang membuat pembeli datang lebih cepat: 3★ sekitar 5% lebih cepat, 4★ 10% lebih cepat, dan 5★ 15% lebih cepat. Bintang tidak dipakai sebagai syarat naik level.
- Ulasan bintang 5 hanya bertahan kalau fasilitas nyaman lengkap. Peluang mempertahankannya: 30% + 12% per fasilitas yang dimiliki (kipas, bangku, lampu, radio, QRIS), jadi 90% kalau kelimanya ada.
- Sebaliknya, ulasan bagus bisa turun jadi bintang 3 kalau fasilitas kurang: tidak ada kipas (gerah), tidak ada bangku (mengantre berdiri), lampu redup saat malam, radio belum ada di level 5 ke atas, QRIS belum ada di level 6 ke atas, barang masih sedikit (level 2 ke bawah), atau warung masih terlalu sederhana (level 1).

### Tingkat Keakraban Warga

Tiap tipe warga menyimpan poin akrab tersendiri. Poin naik/turun dari cara kamu berinteraksi, dan menentukan seberapa sering warga itu mampir.

| Poin | Tingkat |
|---|---|
| 0 | Baru kenal |
| 15 | Kenal |
| 35 | Tetangga akrab |
| 60 | Langganan setia |
| 85 | Sudah seperti keluarga |

- Sapa warga +3, bantu kerja +8, bantu cerita +20, tolak cerita −8, layani +1, bikin kesal −2. Kasih makan Neo +12.
- Kenaikan kecil (sapa, kerja, layani, kasih makan) maksimal **sekali per hari per tipe**. Menolong dan menolak cerita tidak kena batas itu.
- Efek akrab: warga makin sering datang sampai **+60%** (1 + 0,6 × akrab/100).
- **Langganan setia** (60+): peluang tip 20% dan ulasan bagus 25%.
- **Sudah seperti keluarga** (85+): sesekali mengirim makanan ke warung, peluang 1/7 per hari, jeda minimal 5 hari, datang pukul 10.00-15.30, tidak saat libur atau Ramadan. Energi yang didapat +15 s.d. +25 tergantung warganya (mis. Nenek +20, Ibu Rumah Tangga +25, Giska +15).
- Neo bisa dikasih makan setelah quest "Si Neo Hilang" selesai dengan pilihan membantu, butuh stok makanan kucing di warung, dan 1 kali sehari.
- **Bonus akrab per peran (v1.4.1):** hanya untuk **kurir** dan **Haji Doni**, sebesar **+5% per tingkat akrab di atas Baru kenal**. Kurir: waktu antar lebih cepat 5%/tingkat. Haji Doni: upah kerja "Nasi kotak Jumat" naik 5%/tingkat (`BONUS_AKRAB_PER_TINGKAT`).

### Warga Membalas Sapaan

Mulai v1.0, warga tidak cuma diam saat disapa di jalan. Setelah sapaan Pak Misran, warga menjawab dulu sesuai suasana:

- Sapaan pagi, siang, atau malam dijawab sesuai waktunya (mis. "Pagi juga, Pak Misran!").
- Saat hujan, jawabannya soal hujan ("Iya, Pak, ada perlu sebentar.").
- Setelah hujan reda, kadang muncul jawaban lega ("Alhamdulillah, Pak. Akhirnya bisa keluar.").

Balasan ini muncul sebelum obrolan utama, dan tidak muncul kalau obrolannya sendiri sudah diawali salam. Jawaban dipilih acak dari beberapa variasi, jadi tidak selalu sama.

### Obrolan Saat Hujan

Kalau hujan turun dan kamu mengobrol dengan warga di jalan, obrolannya biasanya (sekitar **60%**) berganti jadi obrolan hujan khas tipenya. Kalau warga itu lagi tidak punya obrolan lain, obrolan hujan ini yang muncul. Obrolan sesudah quest dan obrolan hari besar tetap didahulukan kalau ada. Tiap tipe punya 2 percakapan, kecuali **Kurir** yang tidak punya obrolan hujan khusus (jadi memakai obrolan biasa):

- **Dimas (pelajar):**
  - **Warga:** Pak Misran! Sepatu saya basah semua, tadi nerobos genangan depan sekolah. / **Pak Misran:** Waduh. Sampai rumah langsung dijemur di dalam, Dim, biar besok kering.
  - **Warga:** Hujannya awet ya, Pak. Saya lupa bawa jas hujan, terpaksa pinjam payung Ibu. / **Pak Misran:** Untung ada payung. Hati-hati, jalannya licin. *(pagi, siang, sore)*
- **Pak Rudi (kantoran):**
  - **Warga:** Hujan begini jalan raya pasti macet, Pak. Bisa telat lagi saya. / **Pak Misran:** Sabar, Pak Rudi. Yang penting selamat sampai tujuan.
  - **Warga:** Celana saya kecipratan mobil tadi, Pak. Untung bawa celana ganti di tas. / **Pak Misran:** Hahaha, sudah siaga, Pak Rudi.
- **Kang Asep (ojek):**
  - **Warga:** Hujan begini orderan malah ramai, Pak. Orang malas keluar, semua pesan antar. / **Pak Misran:** Alhamdulillah, Kang. Tapi pelan-pelan bawa motornya, jalan licin.
  - **Warga:** Jas hujan saya sobek, Pak. Ini basah setengah badan, hehe. / **Pak Misran:** Waduh, Kang Asep. Nanti mampir warung, minum kopi dulu biar hangat.
- **Bu Ida (ibu_rumah_tangga):**
  - **Warga:** Hujan begini pasar sepi, Pak. Pembeli malas keluar, buah saya banyak yang nggak laku. / **Pak Misran:** Sabar, Bu Ida. Besok cerah, pasar ramai lagi.
  - **Warga:** Hujan-hujan begini enaknya masak mi rebus pakai telur, Pak. Anak-anak pasti senang. / **Pak Misran:** Betul, Bu. Mi sama telur ada di warung.
- **Ucup (anak):**
  - **Warga:** Pak Misran! Ucup tadi main hujan-hujanan, seru banget! / **Pak Misran:** Hahaha. Cepat pulang, Cup, ganti baju. Nanti masuk angin dimarahi Nenek.
  - **Warga:** Pak, Ucup bikin perahu kertas, terus dihanyutkan di selokan. Jalannya cepat sekali! / **Pak Misran:** Wah, pintar. Tapi jangan dekat-dekat selokan, airnya deras.
- **Nenek Sumi (nenek):**
  - **Warga:** Hujannya deras, Nak. Lutut Nenek jadi ngilu kalau dingin begini. / **Pak Misran:** Pelan-pelan jalannya, Nek. Pulang nanti minum teh hangat.
  - **Warga:** Untung rengginang Nenek sudah diangkat sebelum hujan. Kalau tidak, gagal semua. / **Pak Misran:** Alhamdulillah, Nek. Masih rezeki.
- **Neng Shinta (siswi):**
  - **Warga:** Pak, payung saya hampir terbang kena angin. Untung saya pegang kuat-kuat. / **Pak Misran:** Hati-hati, Neng Shinta. Jalan di pinggir saja.
  - **Warga:** Lesnya diliburkan, Pak, gurunya kejebak hujan. Jadi saya pulang lagi deh. / **Pak Misran:** Ya sudah, belajar di rumah saja, Neng. *(pagi, siang, sore)*
- **Mba Giska (giska):**
  - **Warga:** Hujan di kampung ternyata adem banget ya, Pak. Di kota hujan malah bikin banjir. / **Pak Misran:** Iya, Mba Giska. Di sini airnya langsung ke sawah.
  - **Warga:** Si Neo dari tadi tidur terus di dalam, Pak. Nggak mau keluar kalau hujan. / **Pak Misran:** Hehe, kucing memang paling tidak suka basah, Mba.
- **Kang Fadil (santri_putih):**
  - **Warga:** Assalamualaikum, Pak. Hujan itu waktu yang mustajab untuk berdoa, kata Kiai. / **Pak Misran:** Waalaikumsalam. Betul, Kang Fadil. Semoga doa kita dikabulkan.
  - **Warga:** Teras pesantren banjir sedikit, Pak. Habis ini kami mau bersihkan. / **Pak Misran:** Semangat, Kang. Kalau butuh bantuan, kabari saya.
- **Kang Hasan (santri_hitam):**
  - **Warga:** Pak, atap asrama bocor lagi. Ember sudah penuh semua, hehe. / **Pak Misran:** Waduh, Kang Hasan. Nanti coba minta tolong Mang Ujang betulkan.
  - **Warga:** Allahumma shayyiban nafi'an. Semoga hujannya membawa berkah, Pak. / **Pak Misran:** Aamiin, Kang. Sawah warga juga jadi subur.
- **Mang Ujang (tukang):**
  - **Warga:** Hujan begini kerjaan berhenti dulu, Pak. Semennya nggak bisa kering. / **Pak Misran:** Istirahat dulu, Mang Ujang. Sekalian ngopi.
  - **Warga:** Untung atap rumah Pak Haji sudah terpasang kemarin. Kalau belum, bisa basah semua. / **Pak Misran:** Alhamdulillah, pas sekali waktunya.
- **Abah Karta (petani):**
  - **Warga:** Alhamdulillah hujan, Pak Misran. Sawah nggak perlu disedot air dari sungai. / **Pak Misran:** Alhamdulillah, Abah. Rezeki buat petani.
  - **Warga:** Asal jangan kebanyakan, Pak. Kalau sawah kebanjiran, padinya bisa rebah. / **Pak Misran:** Semoga hujannya pas, Abah.
- **Pak RT (pak_rt):**
  - **Warga:** Pak Misran, kalau lihat selokan mampet atau air meluap, kabari saya, ya. / **Pak Misran:** Siap, Pak RT. Nanti saya kabari di grup.
  - **Warga:** Hujan-hujan begini saya tetap keliling, Pak. Takut ada pohon tumbang. / **Pak Misran:** Hati-hati, Pak RT. Jangan lupa jas hujan.

### Obrolan Hari Besar

Di tiga tanggal ini, **17 Agustus**, **malam tahun baru (31 Desember)**, dan **tahun baru (1 Januari)**, obrolan warga hampir selalu berganti jadi obrolan hari besar (sekitar **85%**; Mba Giska tidak ikut). Ada yang umum, berlaku untuk semua warga, dan ada yang khusus per tipe. Permainan mulai 6 Januari 2025, jadi di simpanan baru hari-hari ini pertama muncul di hari ke-224, ke-360, dan ke-361, lalu berulang tiap tahun.

**17 Agustus (17an), umum:**

- **Warga:** Merdeka, Pak Misran! Wah, bandananya keren, Pak. / **Pak Misran:** Merdeka! Setahun sekali, harus semangat.
- **Warga:** Nanti sore ikut lomba panjat pinang di lapangan, Pak? / **Pak Misran:** Waduh, pinggang saya sudah nggak kuat. Saya jadi penonton saja. *(pagi, siang)*
- **Warga:** Tadi pagi upacara di balai desa, Pak. Merinding pas lagu Indonesia Raya. / **Pak Misran:** Iya, setiap tahun tetap terasa ya.
- **Warga:** Bendera di depan warung sudah dipasang, Pak? Pak RT keliling ngecek tuh. / **Pak Misran:** Sudah dong, dari kemarin sore.
- **Warga:** Pak, kerupuk masih ada? Buat lomba makan kerupuk nanti. / **Pak Misran:** Bapak sudah tidak jual kerupuk, Nak. Coba ke warung Bu Ida. Semoga menang!
- **Warga:** Lomba balap karung tadi seru, Pak. Ada yang jatuh tiga kali tapi tetap lanjut. / **Pak Misran:** Hahaha, itu namanya semangat pejuang.
- **Warga:** Hari ini jalanan ramai, Pak. Semua orang pakai baju merah putih. / **Pak Misran:** Kampung jadi meriah. Saya senang lihatnya.
- **Warga:** Hadiah lomba tahun ini katanya kipas angin, Pak! / **Pak Misran:** Wah, boleh juga. Lumayan buat musim panas.
- **Warga:** Pak Misran dulu waktu muda pernah menang lomba apa? / **Pak Misran:** Lomba makan kerupuk. Juara satu, tiga tahun berturut-turut!
- **Warga:** Malam ini ada tirakatan di pos ronda, Pak. Datang ya. / **Pak Misran:** Insyaallah, saya mampir sesudah tutup warung. *(pagi, siang, sore)*

**17 Agustus (17an), khusus tipe:**

- **Ucup (anak):**
  - **Warga:** Pak Misran! Aku menang lomba kelereng pakai sendok! / **Pak Misran:** Hebat! Sini, Bapak kasih permen satu buat juara.
  - **Warga:** Pak, aku mau ikut lomba makan kerupuk. Doain ya! / **Pak Misran:** Bapak doakan. Jangan pakai tangan, ya!
- **Dimas (pelajar):**
  - **Warga:** Pagi tadi saya jadi pengibar bendera di sekolah, Pak. Deg-degan banget. / **Pak Misran:** Wah, bangga Bapak dengarnya. Lancar kan?
- **Neng Shinta (siswi):**
  - **Warga:** Saya ikut paduan suara upacara tadi, Pak. Suara sampai serak. / **Pak Misran:** Pantas tadi terdengar merdu sampai sini.
- **Bu Ida (ibu_rumah_tangga):**
  - **Warga:** Ibu-ibu sini mau lomba masak nasi tumpeng, Pak. Doakan ya. / **Pak Misran:** Pasti menang. Masakan ibu-ibu kampung sini juara semua.
- **Pak RT (pak_rt):**
  - **Warga:** Pak Misran, nanti sore lomba di lapangan. Warung boleh nyumbang hadiah sedikit? / **Pak Misran:** Boleh, Pak RT. Nanti saya siapkan minuman dingin buat pemenang. *(pagi, siang)*
- **Nenek Sumi (nenek):**
  - **Warga:** Dulu waktu kecil, Nenek ikut lomba gigit koin di semangka, Nak. / **Pak Misran:** Wah, lomba zaman dulu lebih seru ya, Nek.
- **Mang Ujang (tukang):**
  - **Warga:** Saya jadi juri panjat pinang, Pak. Pinangnya saya lumuri oli banyak-banyak. / **Pak Misran:** Hahaha, pantas tidak ada yang sampai atas!

**31 Desember (malam tahun baru), umum:**

- **Warga:** Nanti malam begadang nunggu jam dua belas, Pak? / **Pak Misran:** Kalau kuat. Warung buka sampai malam, siapa tahu ramai. *(pagi, siang, sore)*
- **Warga:** Pak, ada jual terompet? Anak saya minta dari kemarin. / **Pak Misran:** Waduh, belum ada. Tahun depan saya coba stok.
- **Warga:** Malam ini katanya ada bakar jagung di pos ronda, Pak. / **Pak Misran:** Wah, enak itu. Nanti saya bawa kopi dari warung. *(pagi, siang, sore)*
- **Warga:** Nggak terasa ya, Pak, setahun lewat cepat sekali. / **Pak Misran:** Iya. Semoga tahun depan lebih baik buat kita semua.
- **Warga:** Kembang api di alun-alun katanya besar tahun ini, Pak. / **Pak Misran:** Dari sini juga kelihatan kalau naiknya tinggi.

**31 Desember (malam tahun baru), khusus tipe:**

- **Ucup (anak):**
  - **Warga:** Pak, aku mau lihat kembang api! Boleh begadang kan malam ini? / **Pak Misran:** Tanya Ibu dulu, ya. Kalau boleh, Bapak juga ikut nonton.
- **Pak RT (pak_rt):**
  - **Warga:** Pak Misran, malam ini ronda ditambah orang ya. Biasanya ramai sampai pagi. / **Pak Misran:** Siap, Pak RT. Saya bantu siapkan kopi buat yang jaga.

**1 Januari (tahun baru), umum:**

- **Warga:** Selamat tahun baru, Pak Misran! / **Pak Misran:** Selamat tahun baru juga! Semoga rezekinya lancar.
- **Warga:** Semalam kembang apinya bagus sekali, Pak. Lihat nggak? / **Pak Misran:** Lihat sebentar dari depan warung. Ramai sekali. *(pagi, siang, sore)*
- **Warga:** Resolusi tahun ini apa, Pak? / **Pak Misran:** Warung makin laris, badan tetap sehat. Itu saja cukup.
- **Warga:** Ngantuk banget, Pak. Semalam begadang sampai jam dua. / **Pak Misran:** Hahaha, sama. Kopi dulu, biar melek. *(pagi, siang)*
- **Warga:** Tahun baru, semangat baru ya, Pak. / **Pak Misran:** Betul. Mulai lagi dengan niat yang baik.

**1 Januari (tahun baru), khusus tipe:**

- **Ucup (anak):**
  - **Warga:** Pak, semalam aku tiup terompet sampai pipiku sakit! / **Pak Misran:** Hahaha, pantas suaranya kedengaran sampai sini. *(pagi, siang, sore)*
- **Nenek Sumi (nenek):**
  - **Warga:** Tahun baru lagi. Semoga Nenek masih sehat lihat tahun depan, Nak. / **Pak Misran:** Aamiin, Nek. Sehat terus, ya.


### Obrolan Warga Sehari-hari

Obrolan biasa yang keluar saat kamu mengobrol dengan warga di jalan, masing-masing sesuai jamnya (yang ada keterangan *(pagi)*, *(siang)*, dan sebagainya hanya muncul di jam itu; yang tanpa keterangan bisa muncul kapan saja, **kecuali ditandai cerah, itu tidak muncul kalau tanah masih basah setelah hujan**). Kalau lagi ada obrolan sesudah quest, hari besar, atau hujan, yang itu yang didahulukan - obrolan sehari-hari ini muncul kalau tidak ada yang lain.

- **Dimas (pelajar):**
  - **Warga:** Pak Misran! Besok ulangan matematika, doain ya, Pak. / **Pak Misran:** Belajar yang rajin, Dimas. Nanti kalau nilainya bagus, mampir ke warung, Bapak kasih es teh.
  - **Warga:** Wah, Pak, kemarin saya lihat foto Agus di media sosial. Katanya kuliahnya lancar ya? / **Pak Misran:** Alhamdulillah. Kamu juga nanti harus kuliah, ya.
  - **Warga:** Pak, mi instan rasa soto masih ada stoknya? Nanti sore saya mau beli. / **Pak Misran:** Insyaallah ada. Datang saja ke warung. *(pagi, siang)*
  - **Warga:** Malam, Pak. Disuruh Ibu beli telur, habis ini langsung belajar buat ulangan. / **Pak Misran:** Pintar. Jangan begadang, ya, Dimas. *(malam)*
  - **Warga:** Pagi, Pak Misran! Berangkat sekolah dulu, nanti telat dimarahi Bu Guru. / **Pak Misran:** Hati-hati di jalan, Dim. Belajar yang rajin. *(pagi)*
  - **Warga:** Pak, tadi di kelas Bu Guru nanya cita-cita. Saya jawab mau jadi programmer game! / **Pak Misran:** Wah, hebat, Dimas. Nanti bikin game warung, ya. *(siang, sore, malam)*
  - **Warga:** Habis latihan futsal, Pak. Haus banget, es teh di warung masih ada? / **Pak Misran:** Masih, Dim. Mampir saja, Bapak bikinkan. *(sore)*
  - **Warga:** Pak Misran, kata Ibu warung Bapak paling murah sekampung. Bener nggak, Pak? / **Pak Misran:** Hehe, Bapak usahakan harganya tetap ramah, Dim.
  - **Warga:** Pak, saya lagi cari sinyal. Di rumah susah buat ngerjain tugas online. / **Pak Misran:** Di depan masjid biasanya bagus, Dim. Jangan lama-lama, ya. *(malam)*
  - **Warga:** Pak, di sekolah ada pemilihan ketua OSIS. Saya jadi tim sukses, hehe. / **Pak Misran:** Kampanye yang jujur, ya, Dim. Jangan bagi-bagi permen buat suara. *(siang, sore, malam)*
  - **Warga:** Pak, kata guru PR matematikanya gampang. Saya kerjakan dari maghrib sampai ketiduran. / **Pak Misran:** Hahaha, semangat, Dimas.
- **Pak Rudi (kantoran):**
  - **Warga:** Wah, Pak Misran jalan-jalan juga. Saya baru pulang kantor, macet sekali di jalan raya. / **Pak Misran:** Istirahat dulu, Pak Rudi. Jangan lupa ngopi. *(sore, malam)*
  - **Warga:** Pak, warungnya sudah bisa bayar pakai QRIS belum? Saya jarang pegang uang tunai. / **Pak Misran:** Lagi saya usahakan, Pak. Doakan warungnya makin maju.
  - **Warga:** Kerja di kota itu capek, Pak. Kadang iri lihat Bapak, kerjanya dekat rumah. / **Pak Misran:** Ah, sama saja, Pak. Yang penting halal dan disyukuri.
  - **Warga:** Pagi, Pak! Mau berangkat kerja, buru-buru nih, takut kesiangan. / **Pak Misran:** Hati-hati di jalan, Pak Rudi. Semoga lancar. *(pagi)*
  - **Warga:** Pak Misran, bos saya di kantor suka kerupuk kampung. Di sini masih jual? / **Pak Misran:** Sekarang sudah tidak, Pak Rudi. Coba ke warung Bu Ida, kerupuknya renyah.
  - **Warga:** Lembur lagi hari ini, Pak. Untung besok libur. / **Pak Misran:** Istirahat yang cukup, Pak Rudi. Kesehatan nomor satu. *(malam)*
  - **Warga:** Anak saya minta dibelikan sepeda, Pak. Harus nabung dulu nih. / **Pak Misran:** Sedikit-sedikit lama-lama jadi bukit, Pak.
  - **Warga:** Pak, titip pesan ke Kang Asep, besok saya mau diantar ke stasiun pagi-pagi. / **Pak Misran:** Siap, nanti saya sampaikan, Pak Rudi. *(pagi)*
  - **Warga:** Di kantor lagi ramai bahas berita politik, Pak. Saya mah pusing, mending mikirin cicilan. / **Pak Misran:** Hehe, yang penting kita rukun, Pak Rudi. Beda pilihan biasa. *(sore, malam)*
  - **Warga:** Pak, rapat kantor tadi dua jam. Kesimpulannya: rapat lagi minggu depan. / **Pak Misran:** Hahaha, kerja keras, ya, Pak Rudi.
- **Kang Asep (ojek):**
  - **Warga:** Punten, Pak Misran! Lagi nunggu orderan nih, sepi dari tadi. / **Pak Misran:** Sabar, Kang Asep. Rezeki mah sudah ada yang ngatur.
  - **Warga:** Pak, kalau ada yang mau pesan antar dari warung, kabari saya saja ya. / **Pak Misran:** Siap, Kang. Nanti saya simpan nomornya.
  - **Warga:** Bensin naik lagi, Pak. Pusing saya. / **Pak Misran:** Iya, Kang. Semua serba naik. Kita sama-sama berhemat saja.
  - **Warga:** Malam-malam begini orderan malah ramai, Pak. Orang pada malas keluar rumah. / **Pak Misran:** Alhamdulillah, Kang. Tapi jangan lupa istirahat. *(malam)*
  - **Warga:** Pak, tadi ada penumpang turis, nanya jalan ke Kebun Raya. Saya jawab pakai bahasa Inggris campur Sunda, hehe. / **Pak Misran:** Hahaha, yang penting sampai, Kang Asep. *(siang, sore, malam)*
  - **Warga:** Cuaca cerah begini orderan biasanya ramai, Pak. Doakan, ya. / **Pak Misran:** Aamiin. Hati-hati di jalan, Kang. *(pagi, siang, sore)*
  - **Warga:** Pagi, Pak! Sudah sarapan belum? Saya baru beli nasi kuning. / **Pak Misran:** Sudah, Kang. Selamat makan. *(pagi)*
  - **Warga:** Motor saya sudah sepuluh tahun, Pak. Masih kuat, kayak Bapak, hehe. / **Pak Misran:** Hahaha, bisa saja Kang Asep.
  - **Warga:** Katanya harga BBM mau naik lagi, Pak. Kalau jadi, tarif ojek terpaksa naik juga. / **Pak Misran:** Semoga pemerintah ingat orang kecil, Kang Asep.
  - **Warga:** Pak, tadi penumpang minta ngebut. Pas sampai, dompetnya ketinggalan di rumah. Balik lagi, deh. / **Pak Misran:** Hahaha, ongkosnya jadi dobel, Kang.
- **Bu Ida (ibu_rumah_tangga):**
  - **Warga:** Baru pulang dari pasar, Pak. Kaki pegal, dari subuh berdiri jaga lapak buah. / **Pak Misran:** Istirahat, Bu Ida. Besok pasar lagi, kan? *(malam)*
  - **Warga:** Tadi di pasar mangga laku keras, Pak. Alhamdulillah, ada lebihnya buat jajan anak. / **Pak Misran:** Alhamdulillah, Bu. Rezeki anak soleh. *(malam)*
  - **Warga:** Hari ini pasar libur, Pak. Selasa sama Kamis saya di rumah, beres-beres sama nyuci. / **Pak Misran:** Pantas ketemu di kampung, Bu Ida. Biasanya di pasar terus. *(pagi, siang, sore)*
  - **Warga:** Saya jualan buah di pasar sudah dua puluh tahun, Pak. Dari zaman masih gendong anak sulung. / **Pak Misran:** Wah, lama sekali, Bu. Pantas langganannya banyak.
  - **Warga:** Pak Misran, kalau dapat ikan atau buah, jual ke saya saja di pasar. Harganya saya kasih yang pantas. / **Pak Misran:** Siap, Bu Ida. Nanti saya naik angkot ke sana.
  - **Warga:** Angkot ke pasar sekarang dua ribu, Pak. Dulu masih lima ratus perak. / **Pak Misran:** Semua naik, Bu. Yang penting dagangannya laku.
  - **Warga:** Pak, anak saya belum tidur, minta susu. Untung warung Bapak masih buka. / **Pak Misran:** Hehe, namanya juga anak-anak, Bu Ida. *(malam)*
  - **Warga:** Di pasar banyak yang nanya, warung Pak Misran itu yang di depan masjid, ya? Saya bilang iya, orangnya baik. / **Pak Misran:** Wah, makasih promosinya, Bu Ida.
  - **Warga:** Pak Misran, alpukat yang kemarin manis sekali. Pembeli di pasar sampai nanya kebunnya di mana. / **Pak Misran:** Alhamdulillah, Bu Ida. Nanti saya petik lagi kalau sudah matang.
  - **Warga:** Pagi, Pak. Mau ke pasar dulu, angkot pertama sudah lewat belum? / **Pak Misran:** Sebentar lagi, Bu. Biasanya jam enam lewat sedikit. *(pagi)*
  - **Warga:** Anak saya yang paling kecil mulai sekolah, Pak. Rumah jadi sepi kalau pagi. / **Pak Misran:** Nanti juga kangen ramainya, ya, Bu.
  - **Warga:** Pak, tadi di pasar ada yang nawar mangga sampai lebih murah dari modal saya. Saya kasih saja, nawarnya serius banget. / **Pak Misran:** Hahaha, Bu Ida terlalu baik.
- **Ucup (anak):**
  - **Warga:** Pak Misran! Pak Misran! Ada permen yang bisa jadi peluit nggak? / **Pak Misran:** Hahaha, coba nanti cari di warung, Cup.
  - **Warga:** Aku tadi main layangan di sawah, Pak. Layanganku putus... / **Pak Misran:** Wah, sayang sekali. Lain kali benangnya yang kuat, ya. *(siang, sore)*
  - **Warga:** Pak, kalau sudah besar aku mau punya warung kayak Bapak! / **Pak Misran:** Bagus itu, Cup. Tapi sekolah dulu yang pintar.
  - **Warga:** Ucup disuruh Nenek beli obat nyamuk, Pak. Nyamuknya banyak banget. / **Pak Misran:** Cepat pulang, Cup. Sudah malam. *(malam)*
  - **Warga:** Pagi, Pak Misran! Ucup mau bantu Nenek jemur rengginang. / **Pak Misran:** Rajin sekali, Cup. Salam buat Nenek. *(pagi)*
  - **Warga:** Pak Misran, Ucup bisa hitung sampai seratus! Mau dengar? / **Pak Misran:** Wah, pintar. Nanti di warung hitung permen, ya.
  - **Warga:** Pak, Ucup lihat kupu-kupu kuning besar di kebun! Mau ditangkap tapi kabur. / **Pak Misran:** Biarkan terbang, Cup. Kasihan kupu-kupunya. *(siang, sore)*
  - **Warga:** Pak, Neo kucingnya Mba Giska tadi tidur di atas motor Kang Asep, hihi. / **Pak Misran:** Hahaha, Neo memang suka tempat yang hangat.
  - **Warga:** Ucup lapar, Pak. Uang jajannya tinggal seribu... / **Pak Misran:** Seribu bisa dapat permen dua, Cup. Mampir ke warung. *(siang, sore)*
  - **Warga:** Pak Misran, tadi ayam Abah Karta ngejar Ucup sampai ke sekolah! / **Pak Misran:** Hahaha, makanya jangan godain ayamnya, Cup.
- **Nenek Sumi (nenek):**
  - **Warga:** Eh, Nak Misran. Nenek mau ke pengajian dulu, ini sudah telat sedikit. / **Pak Misran:** Hati-hati di jalan, Nek. Pelan-pelan saja. *(pagi, sore)*
  - **Warga:** Sudah makan belum, Nak? Jangan kerja terus, nanti sakit. / **Pak Misran:** Sudah, Nek. Terima kasih sudah mengingatkan.
  - **Warga:** Dulu waktu kamu kecil, kamu sering jajan di warung almarhum suami Nenek. Sekarang malah kamu yang punya warung. / **Pak Misran:** Hehe, iya, Nek. Waktu cepat sekali berlalu.
  - **Warga:** Nenek nggak bisa tidur, Nak. Jalan-jalan sebentar cari angin. / **Pak Misran:** Jangan jauh-jauh, Nek. Anginnya dingin, lho. *(malam)*
  - **Warga:** Nak Misran, rengginang buatan Nenek laku nggak di warung? / **Pak Misran:** Laku keras, Nek. Pembeli suka sekali.
  - **Warga:** Pagi-pagi begini enaknya jemur kasur, Nak. Mataharinya bagus. / **Pak Misran:** Betul, Nek. Jangan angkat yang berat-berat, ya. *(pagi)*
  - **Warga:** Ucup itu nakal tapi baik hatinya, Nak. Persis kamu waktu kecil. / **Pak Misran:** Hehe, Nenek masih ingat saja. *(pagi, siang, sore)*
  - **Warga:** Agus apa kabar, Nak? Nenek doakan kuliahnya lancar terus. / **Pak Misran:** Alhamdulillah sehat, Nek. Terima kasih doanya.
  - **Warga:** Nenek sudah ikut pemilu dari zaman dulu, Nak. Yang penting jangan sampai ribut sama tetangga. / **Pak Misran:** Betul, Nek. Pilihan boleh beda, tetangga tetap saudara.
  - **Warga:** Misran, kemarin Nenek mau telepon cucu. Ternyata yang Nenek pegang remote TV. / **Pak Misran:** Hahaha, sama-sama kotak, Nek.
- **Neng Shinta (siswi):**
  - **Warga:** Pagi, Pak Misran. Eh, maksudnya... halo, Pak! Hehe. / **Pak Misran:** Halo, Neng Shinta. Mau berangkat les? *(siang, sore)*
  - **Warga:** Pak, pulsa di warung bisa beli yang lima ribuan nggak? / **Pak Misran:** Bisa, Neng. Mampir saja ke warung.
  - **Warga:** Tugas kelompok banyak banget, Pak. Ini mau ke rumah teman. / **Pak Misran:** Semangat, Neng. Jangan pulang kemalaman, ya. *(siang, sore)*
  - **Warga:** Pak, saya disuruh Ibu beli gula. Habis ini langsung pulang kok, sudah malam. / **Pak Misran:** Iya, Neng. Hati-hati di jalan. *(malam)*
  - **Warga:** Pagi, Pak Misran! Hari ini ada upacara, saya jadi petugas bendera. / **Pak Misran:** Wah, keren. Semangat, Neng Shinta! *(pagi)*
  - **Warga:** Pak, saya lagi nabung buat beli buku novel. Sudah setengah jalan! / **Pak Misran:** Mantap, Neng. Rajin baca bikin pintar.
  - **Warga:** Pak Misran, tadi lomba baca puisi saya juara dua! / **Pak Misran:** Masyaallah, selamat, Neng Shinta! Bapak ikut bangga. *(sore)*
  - **Warga:** Pak, buku tulis yang sampulnya kucing ada nggak di warung? / **Pak Misran:** Nanti Bapak cek, Neng. Kalau belum ada, Bapak pesankan.
  - **Warga:** Pak, kucing tetangga tidur di keranjang sepeda Shinta. Shinta jadi telat, nggak tega bangunin. / **Pak Misran:** Hahaha, baik hati sekali, Neng.
- **Mba Giska (giska):**
  - **Warga:** Pagi, Pak Misran! Saya mau berangkat kerja ke kota, naik angkot di depan warung. / **Pak Misran:** Pagi, Mba Giska. Hati-hati di jalan, ya. *(pagi)*
  - **Warga:** Pak, top-up DANA di warung bisa, kan? Biar nggak usah ke minimarket. / **Pak Misran:** Bisa, Mba. Mampir saja.
  - **Warga:** Saya belum lama pindah dari kota ke Cianjur, Pak. Ngontrak di gang sini. Orang-orangnya ramah, ya. / **Pak Misran:** Alhamdulillah. Betah-betah di sini, Mba Giska.
  - **Warga:** Di kota semua serba cepat, Pak. Di sini jam tujuh malam sudah sepi, saya masih belajar menyesuaikan, hehe. / **Pak Misran:** Lama-lama juga terbiasa, Mba. Enak, kok, hidup di kampung.
  - **Warga:** Capek banget hari ini, Pak. Pengennya minum Granita Teh Tarik dingin terus tidur. / **Pak Misran:** Hehe, ada di warung, Mba. Masih dingin. *(sore, malam)*
  - **Warga:** Pak, Neo tadi pagi bawa daun ke kamar saya. Katanya hadiah, kali ya, hehe. / **Pak Misran:** Hahaha, Neo sayang sama Mba Giska. *(siang, sore, malam)*
  - **Warga:** Pak, jam segini di kota pasti masih macet. Di sini adem, enak. / **Pak Misran:** Itulah enaknya kampung, Mba. *(malam)*
  - **Warga:** Saya mulai belajar masak sayur asem, Pak. Bahannya beli di warung Bapak semua. / **Pak Misran:** Wah, nanti kalau enak, bagi resepnya, Mba.
  - **Warga:** Pak, di kota banyak demo soal harga naik. Di sini tenang, ya. / **Pak Misran:** Alhamdulillah, Mba. Semoga semua dapat jalan tengah. *(sore, malam)*
  - **Warga:** Pak Misran, Neo tadi nyolong ikan asin di dapur, terus pura-pura tidur. / **Pak Misran:** Hahaha, pintar juga si Neo.
- **Kang Fadil (santri_putih):**
  - **Warga:** Assalamualaikum, Pak Misran. Habis setoran hafalan, alhamdulillah lancar. / **Pak Misran:** Waalaikumsalam. Masyaallah, semoga berkah ilmunya, Kang Fadil.
  - **Warga:** Pak, nanti malam ada pengajian di pesantren. Bapak datang ya. / **Pak Misran:** Insyaallah, kalau warung sudah tutup. *(pagi, siang, sore)*
  - **Warga:** Kami santri sering jajan di warung Bapak. Harganya ramah di kantong. / **Pak Misran:** Alhamdulillah. Belajar yang sungguh-sungguh, ya.
  - **Warga:** Pak, baru selesai pengajian. Ngantuk, tapi lapar, hehe. / **Pak Misran:** Hehe, warungnya sudah tutup, Kang. Besok pagi mampir, ada mi rebus. *(malam)*
  - **Warga:** Pak Misran, kalau sore saya mengajar ngaji anak-anak di masjid. Ucup juga ikut. / **Pak Misran:** Masyaallah, mulia sekali, Kang Fadil. *(pagi, siang)*
  - **Warga:** Assalamualaikum, Pak. Habis subuh tadi kami kerja bakti di halaman pesantren. / **Pak Misran:** Waalaikumsalam. Rajin sekali santri sekarang. *(pagi)*
  - **Warga:** Doakan saya, Pak. Bulan depan ujian hafalan juz tiga puluh. / **Pak Misran:** Insyaallah lancar, Kang. Bapak doakan.
  - **Warga:** Pak, tadi saya kesiangan adzan subuh semenit. Satu kampung yang bangunin saya. / **Pak Misran:** Hahaha, untung banyak yang peduli, Kang.
- **Kang Hasan (santri_hitam):**
  - **Warga:** Assalamualaikum, Pak. Disuruh ustaz beli kertas sama spidol, di warung ada? / **Pak Misran:** Waalaikumsalam. Wah, belum ada, Kang Hasan. Nanti saya catat dulu. *(pagi, siang, sore)*
  - **Warga:** Kemarin hujan deras, Pak. Atap asrama bocor sedikit, jadi kami gotong royong. / **Pak Misran:** Wah, semoga cepat beres ya, Kang.
  - **Warga:** Pak Misran, salam dari Kiai. Katanya terima kasih sudah sering sedekah ke pesantren. / **Pak Misran:** Waalaikumsalam. Sampaikan salam balik, ya, Kang.
  - **Warga:** Pak Misran, habis muraja'ah hafalan sama Kang Fadil. Alhamdulillah lancar. / **Pak Misran:** Masyaallah. Istirahat yang cukup, Kang. *(malam)*
  - **Warga:** Pak, sandal saya ketuker lagi di masjid. Sekarang pakai yang kebesaran, hehe. / **Pak Misran:** Hahaha, nanti tukar lagi, Kang Hasan. *(siang, sore, malam)*
  - **Warga:** Pak, santri baru banyak yang kangen rumah. Kadang saya ajak jajan ke warung. / **Pak Misran:** Bagus itu, Kang. Bapak kasih bonus permen nanti. *(siang, sore)*
  - **Warga:** Pak Misran, kata Kiai, berdagang yang jujur itu ibadah. / **Pak Misran:** Betul, Kang. Itu yang Bapak pegang.
  - **Warga:** Pak, sandal saya akhirnya ketemu! Dipakai kucing masjid buat tidur. / **Pak Misran:** Hahaha, kucingnya juga butuh alas, Kang.
- **Mang Ujang (tukang):**
  - **Warga:** Wah, Pak Misran! Saya lagi ngerjain rumah Pak Haji Rasyid, nambah kamar. / **Pak Misran:** Mantap, Mang Ujang. Jangan lupa istirahat, panas begini. *(pagi, siang, sore)*
  - **Warga:** Pak, kopi sachet sama air mineral buat anak buah, nanti saya ambil di warung ya. / **Pak Misran:** Siap, Mang. Saya siapkan. *(pagi, siang)*
  - **Warga:** Kalau warung Bapak mau direnovasi, panggil saya saja. Harga tetangga! / **Pak Misran:** Hahaha, nanti kalau sudah ada rezekinya, Mang.
  - **Warga:** Baru pulang kerja, Pak. Badan pegal semua. / **Pak Misran:** Istirahat, Mang Ujang. Jangan lupa makan. *(malam)*
  - **Warga:** Pak, semen sekarang mahal. Untung warung Bapak jual, nggak usah ke toko bangunan jauh. / **Pak Misran:** Iya, Mang. Biar warga gampang. *(pagi, siang, sore)*
  - **Warga:** Cuaca bagus, Pak. Pas buat ngecor. Kemarin hujan terus, kerjaan tertunda. / **Pak Misran:** Alhamdulillah, Mang. Semoga cepat beres. *(pagi, siang)*
  - **Warga:** Anak saya mau jadi insinyur, Pak. Katanya biar bisa nyuruh bapaknya, hehe. / **Pak Misran:** Hahaha, cita-cita mulia itu, Mang.
  - **Warga:** Jalan ke desa sebelah rusak terus, Pak. Tiap musim kampanye dijanjikan diperbaiki, hehe. / **Pak Misran:** Hahaha, semoga kali ini benar ditepati, Mang. *(pagi, siang, sore)*
  - **Warga:** Pak, saya disuruh betulin genteng bocor. Pas naik, malah hujan. Jadi saya yang kebocoran. / **Pak Misran:** Hahaha, hati-hati, Mang.
- **Abah Karta (petani):**
  - **Warga:** Alhamdulillah, Pak Misran. Padinya bagus tahun ini, sebentar lagi panen. / **Pak Misran:** Alhamdulillah, Abah. Semoga hasilnya melimpah.
  - **Warga:** Airnya lagi lancar, saluran irigasi baru dibersihkan kemarin. / **Pak Misran:** Wah, enak kalau begitu, Abah.
  - **Warga:** Nanti kalau panen, saya titip beras di warung Bapak, ya. Buat dijual. / **Pak Misran:** Boleh sekali, Abah. Nanti kita atur.
  - **Warga:** Malam, Pak Misran. Baru pulang jaga air di sawah, takut diserobot sawah sebelah. / **Pak Misran:** Wah, kerja keras, Abah. Istirahat dulu. *(malam)*
  - **Warga:** Pagi, Pak! Subuh-subuh tadi saya sudah di sawah. Udaranya segar. / **Pak Misran:** Masyaallah, rajin sekali, Abah. *(pagi)*
  - **Warga:** Pak Misran, burung pipit lagi banyak. Orang-orangan sawah saya sampai nggak ditakuti. / **Pak Misran:** Hehe, ganti bajunya, Abah, biar baru lagi. *(pagi, siang, sore)*
  - **Warga:** Sore-sore begini enaknya ngopi di saung, Pak. Mampir kalau sempat. / **Pak Misran:** Insyaallah, Abah. Saya bawa kopi sachet. *(sore)*
  - **Warga:** Zaman dulu, Pak, sawah di sini sampai ke jalan raya. Sekarang tinggal sedikit. / **Pak Misran:** Iya, Abah. Semoga sawah Abah tetap lestari.
  - **Warga:** Pupuk subsidi susah dicari, Pak. Petani kecil kayak Abah jadi kewalahan. / **Pak Misran:** Semoga ada jalan keluarnya, Abah. Petani itu tulang punggung negeri.
  - **Warga:** Misran, orang-orangan sawah Abah sekarang dipakai burung buat nongkrong. Kalah wibawa. / **Pak Misran:** Hahaha, ganti bajunya, Bah, biar seram.
- **Pak RT (pak_rt):**
  - **Warga:** Pak Misran, jangan lupa malam Jumat giliran ronda, ya. Bawa kopi dari warung, hehe. / **Pak Misran:** Siap, Pak RT. Kopinya saya bawakan satu termos.
  - **Warga:** Minggu depan kerja bakti bersihin selokan. Warga diminta kumpul jam tujuh pagi. / **Pak Misran:** Insyaallah saya ikut, Pak RT. Warung saya buka agak siang.
  - **Warga:** Alhamdulillah kampung kita aman. Warung Bapak juga makin ramai, saya ikut senang. / **Pak Misran:** Berkat doa warga juga, Pak RT. Terima kasih.
  - **Warga:** Malam, Pak Misran. Lagi keliling cek lingkungan. Aman semua, kan? / **Pak Misran:** Aman, Pak RT. Terima kasih sudah keliling. *(malam)*
  - **Warga:** Pak Misran, tujuh belasan nanti kita bikin lomba balap karung. Warung Bapak jadi sponsor, ya, hehe. / **Pak Misran:** Boleh, Pak RT. Saya sumbang hadiah snack.
  - **Warga:** Pagi, Pak. Data warga baru sudah saya catat. Mba Giska sekarang resmi warga sini. / **Pak Misran:** Alhamdulillah, makin ramai kampung kita. *(pagi)*
  - **Warga:** Lampu jalan dekat pos ronda mati, Pak. Sudah saya laporkan ke kelurahan. / **Pak Misran:** Terima kasih, Pak RT. Biar warga aman pulang malam.
  - **Warga:** Pak Misran, tahun depan ada pemilihan kepala desa. Calonnya sudah mulai pasang spanduk. / **Pak Misran:** Siapa pun yang terpilih, semoga amanah, Pak RT.
  - **Warga:** Bansos bulan ini sudah cair, Pak. Tolong kalau ada warga yang belum dapat, kabari saya. / **Pak Misran:** Siap, Pak RT. Nanti saya tanya-tanya di warung.
  - **Warga:** Pak Misran, grup WA RT ramai lagi. Ada yang kirim gambar bunga "selamat pagi" empat puluh kali. / **Pak Misran:** Hahaha, rajin sekali, Pak RT.
- **Kang Dadan (kurir):**
  - **Warga:** Pak Misran! Hari ini paket banyak banget, dari pagi belum duduk. / **Pak Misran:** Semangat, Kang Dadan. Mampir ngopi di warung kalau sempat.
  - **Warga:** Belanjaan warung Bapak selalu saya bawa duluan, Pak. Takut stoknya kosong. / **Pak Misran:** Hatur nuhun, Kang. Pantas cepat datangnya.
  - **Warga:** Gang di kampung ini sempit, Pak. Mobil bak harus pelan-pelan lewatnya. / **Pak Misran:** Iya, Kang. Hati-hati, banyak anak kecil main.
  - **Warga:** Malam, Pak. Baru beres antar paket terakhir. Pegal semua badan. / **Pak Misran:** Istirahat, Kang. Besok masih panjang. *(malam)*
  - **Warga:** Pak, tadi ada paket buat Mba Giska, isinya makanan kucing satu karung. Neo pasti senang. / **Pak Misran:** Hahaha, Neo makin gendut nanti. *(siang, sore)*
  - **Warga:** Alhamdulillah cerah, Pak. Kalau hujan, kardusnya basah, pembeli komplain. / **Pak Misran:** Semoga cerah terus, Kang Dadan. *(pagi, siang, sore)*
  - **Warga:** Pagi, Pak! Hari ini rute saya sampai pesantren. Ada titipan? / **Pak Misran:** Nggak ada, Kang. Hati-hati di jalan. *(pagi)*
  - **Warga:** Pak, tadi alamat paketnya "rumah cat hijau dekat pohon mangga". Di gang itu catnya hijau semua. / **Pak Misran:** Hahaha, keliling kampung, ya, Kang.

### Obrolan Varian NPC

Pembeli dan pejalan kaki varian (seragam pramuka, kaos kuning, jilbab biru, dan sebagainya, daftar lengkapnya di subbab Varian NPC di atas) punya obrolan sendiri. Begitu bertemu varian, obrolannya menggantikan obrolan tipe asalnya, dan saat hujan pun mereka punya versi hujannya sendiri (masing-masing 1 percakapan per tipe dasar, ditandai *(hujan)*).

- **Dimas (pelajar):**
  - **Warga:** Pagi, Pak. Mau berangkat sekolah, takut telat. / **Pak Misran:** Hati-hati di jalan, Jang. Belajar yang rajin. *(pagi)*
  - **Warga:** Baru pulang sekolah, Pak. Panas pisan di jalan. / **Pak Misran:** Mampir ke warung kalau haus, ada es teh. *(siang, sore)*
  - **Warga:** Mau main bola di lapangan, Pak. Ikut nonton? / **Pak Misran:** Wah, Bapak jaga warung dulu. Main yang sportif, ya. *(sore)*
  - **Warga:** Habis kerja kelompok di rumah teman, Pak. / **Pak Misran:** Langsung pulang, ya. Sudah malam. *(malam)*
  - **Warga:** Pak, besok ada ulangan. Doain ya, Pak. / **Pak Misran:** Aamiin. Jangan lupa belajar, jangan main HP terus.
  - **Warga:** Pak, warung Bapak buka sampai jam berapa? Mau beli buku tulis nanti. / **Pak Misran:** Sampai sore, Jang. Jangan kemalaman.
  - **Warga:** Hari ini pulang cepat, Pak. Gurunya rapat. / **Pak Misran:** Bantu orang tua di rumah, Jang. Pahalanya besar. *(siang)*
  - **Warga:** Malam, Pak. Habis les, perut keroncongan. / **Pak Misran:** Pulang makan dulu, Jang. *(malam)*
  - **Warga:** Pak, sepatu saya basah kena genangan. / **Pak Misran:** Hati-hati, jalannya licin. Cepat pulang ganti baju. *(hujan)*

- **Ucup (anak):**
  - **Warga:** Pak Misran! Mau main layangan di sawah! / **Pak Misran:** Jangan dekat-dekat kabel listrik, ya. *(pagi, siang, sore)*
  - **Warga:** Pak, tadi aku dapat nilai seratus! / **Pak Misran:** Wah, pinter pisan! Pertahankan, ya. *(siang, sore)*
  - **Warga:** Pak, kucingnya Mba Giska lucu, ya. Aku pengen pelihara kucing. / **Pak Misran:** Bilang dulu sama Ibu, ya.
  - **Warga:** Disuruh Ibu pulang, Pak. Sudah mau magrib. / **Pak Misran:** Iya, pulang dulu. Besok main lagi. *(sore, malam)*
  - **Warga:** Pak, boleh nggak aku bantu jaga warung? / **Pak Misran:** Hehe, nanti kalau sudah besar, ya.
  - **Warga:** Pak, lihat! Gigiku copot satu! / **Pak Misran:** Wah, sudah besar, ya. Jangan banyak makan permen. *(pagi, siang, sore)*
  - **Warga:** Pak, mau main petak umpet? Aku jago ngumpet! / **Pak Misran:** Hehe, Bapak lagi kerja, main sama teman, ya. *(siang, sore)*
  - **Warga:** Disuruh Mamah pulang sebelum magrib, Pak. / **Pak Misran:** Pintar. Cepat pulang, ya. *(sore)*
  - **Warga:** Pak! Main hujan-hujanan seru, lho! / **Pak Misran:** Jangan lama-lama, nanti masuk angin. *(hujan)*

- **Neng Shinta (siswi):**
  - **Warga:** Pagi, Pak Misran. Mau berangkat sekolah. / **Pak Misran:** Pagi, Neng. Hati-hati nyeberangnya. *(pagi)*
  - **Warga:** Baru pulang, Pak. Tadi ada latihan pramuka. / **Pak Misran:** Wah, rajin. Istirahat dulu di rumah. *(siang, sore)*
  - **Warga:** Mau ke rumah teman, Pak, belajar bareng. / **Pak Misran:** Bagus. Jangan pulang kemalaman, ya. *(sore)*
  - **Warga:** Pak, warungnya sekarang makin lengkap, ya. / **Pak Misran:** Alhamdulillah, Neng. Mampir kalau butuh apa-apa.
  - **Warga:** Pak, di warung ada jepit rambut nggak? Punyaku hilang. / **Pak Misran:** Belum ada, Neng. Nanti Bapak catat.
  - **Warga:** Pak, temen-temen bilang warung Bapak paling enak buat nongkrong. / **Pak Misran:** Boleh, asal jangan lupa belajar, Neng.
  - **Warga:** Pagi, Pak. Hari ini ulangan bahasa Inggris. Deg-degan. / **Pak Misran:** Good luck, Neng! Pasti bisa. *(pagi)*
  - **Warga:** Untung bawa payung, Pak. Hujannya deras. / **Pak Misran:** Iya, Neng. Jalan di pinggir, ya. *(hujan)*

- **Pak Rudi (kantoran):**
  - **Warga:** Pagi, Pak. Berangkat kerja dulu, takut macet di jalan raya. / **Pak Misran:** Mangga, hati-hati di jalan. *(pagi)*
  - **Warga:** Baru pulang kerja, Pak. Capek pisan hari ini. / **Pak Misran:** Istirahat yang cukup, ya. *(sore, malam)*
  - **Warga:** Pak, warungnya ada pulsa juga, kan? Nanti saya mampir. / **Pak Misran:** Ada. Paket data juga ada.
  - **Warga:** Lagi istirahat kantor, Pak. Cari angin sebentar. / **Pak Misran:** Panas, ya. Mampir beli minum dingin. *(siang)*
  - **Warga:** Kampung ini enak, Pak. Tenang, nggak kayak kota. / **Pak Misran:** Alhamdulillah. Betah-betah di sini, ya.
  - **Warga:** Pak, saya baru dipromosikan. Mau traktir orang rumah, beli es krim di warung Bapak. / **Pak Misran:** Selamat, Pak! Semoga berkah. *(sore, malam)*
  - **Warga:** Meeting online terus, Pak. Mata sampai perih. / **Pak Misran:** Istirahatkan matanya, Pak. Lihat yang hijau-hijau. *(siang, sore)*
  - **Warga:** Akhirnya pulang juga. Jalan raya macet sekali tadi. / **Pak Misran:** Alhamdulillah sampai, Pak. Istirahat dulu. *(sore)*
  - **Warga:** Pak, katanya pajak mau naik. Gaji sudah kepotong macam-macam. / **Pak Misran:** Sabar, Pak. Semoga dipakai buat yang bermanfaat.
  - **Warga:** Hujan begini jalan raya pasti macet, Pak. / **Pak Misran:** Sabar, yang penting selamat. *(hujan)*

- **Bu Ida (ibu_rumah_tangga):**
  - **Warga:** Pagi, Pak. Mau ke pasar dulu, belanja sayur. / **Pak Misran:** Mangga, Bu. Kalau ada yang kurang, mampir ke warung. *(pagi)*
  - **Warga:** Mumpung panas, mau jemur cucian, Pak. / **Pak Misran:** Iya, Bu. Cuacanya bagus hari ini. *(pagi, siang)*
  - **Warga:** Mau jemput anak di sekolah, Pak. / **Pak Misran:** Mangga, Bu. Hati-hati. *(sore)*
  - **Warga:** Pak, harga cabai lagi naik, ya. Pusing ibu-ibu. / **Pak Misran:** Iya, Bu. Semoga cepat turun lagi.
  - **Warga:** Habis pengajian di masjid, Pak. / **Pak Misran:** Alhamdulillah. Hati-hati pulangnya, Bu. *(malam)*
  - **Warga:** Pak, harga cabai di pasar naik lagi. Pusing masaknya. / **Pak Misran:** Iya, Bu. Pakai sambal sachet dulu, hehe.
  - **Warga:** Pak, anak saya suka sekali jajan di warung Bapak. Katanya Bapaknya baik. / **Pak Misran:** Alhamdulillah, Bu. Salam buat anak-anak.
  - **Warga:** Pagi, Pak. Habis antar anak sekolah, mau belanja sayur. / **Pak Misran:** Pagi, Bu. Sayurnya masih segar di warung. *(pagi)*
  - **Warga:** Pak, katanya ada bantuan beras dari pemerintah. Bapak sudah dengar? / **Pak Misran:** Coba tanya Pak RT, Bu. Biasanya beliau yang mendata.
  - **Warga:** Aduh, jemuran saya belum diangkat, Pak! / **Pak Misran:** Cepat, Bu, mumpung belum deras. *(hujan)*

- **Kang Dadan (kurir):**
  - **Warga:** Punten, Pak. Lagi cari alamat, rumah Pak RT di mana, ya? / **Pak Misran:** Lurus saja, Kang, rumah yang ada pos rondanya. *(pagi, siang)*
  - **Warga:** Pak, warungnya buka sampai jam berapa? / **Pak Misran:** Sampai jam lima sore, Kang.
  - **Warga:** Mau ronda nanti malam, Pak. Giliran saya. / **Pak Misran:** Wah, mantap. Jangan lupa bawa senter. *(sore, malam)*
  - **Warga:** Lagi nunggu teman, Pak. Mau main futsal. / **Pak Misran:** Main yang seru, tapi jangan sampai cedera.
  - **Warga:** Pak, alamat di kampung ini susah dicari. Untung warga ramah-ramah. / **Pak Misran:** Tanya saja di warung, Kang. Saya hafal rumah warga.
  - **Warga:** Target paket hari ini seratus, Pak. Baru setengah. / **Pak Misran:** Semangat, Kang. Mampir minum dulu. *(siang)*
  - **Warga:** Neduh dulu, Pak. Lupa bawa jas hujan. / **Pak Misran:** Mangga, Kang. Tunggu agak reda. *(hujan)*

- **Haji Doni (haji_doni):**
  - **Warga:** Assalamualaikum, Pak Misran. Habis subuhan tadi jalan pagi dulu. / **Pak Misran:** Waalaikumsalam. Sehat selalu, Pak. *(pagi)*
  - **Warga:** Mau ke masjid, Pak. Sebentar lagi azan. / **Pak Misran:** Mangga, Pak. Nanti saya menyusul. *(siang, sore)*
  - **Warga:** Warungnya laris, Pak? Semoga berkah, ya. / **Pak Misran:** Aamiin, alhamdulillah.
  - **Warga:** Habis pengajian, Pak. Ramai yang datang tadi. / **Pak Misran:** Alhamdulillah, Pak. *(malam)*
  - **Warga:** Pak Misran, warungnya makin rapi saja. Saya senang lihatnya. / **Pak Misran:** Alhamdulillah, Pak Haji. Berkat doa warga.
  - **Warga:** Jangan lupa sedekah subuh, Pak. Rezeki dibuka dari pagi. / **Pak Misran:** Insyaallah, Pak Haji. Terima kasih nasihatnya.
  - **Warga:** Pak Misran, siapa pun pemimpinnya, kita doakan supaya adil. / **Pak Misran:** Aamiin, Pak Haji.
  - **Warga:** Hujan itu rahmat, Pak. Sawah-sawah jadi subur. / **Pak Misran:** Betul, Pak. Alhamdulillah. *(hujan)*

- **Nenek Sumi (nenek):**
  - **Warga:** Pagi, Nak. Nini mau ke pasar, belanja bumbu. / **Pak Misran:** Mangga, Ni. Hati-hati di jalan, ya. *(pagi)*
  - **Warga:** Cuacanya enak, Nak. Cocok buat jemur kerupuk. / **Pak Misran:** Iya, Ni. Panasnya pas. *(pagi, siang)*
  - **Warga:** Nini mau pulang, cucu sudah nunggu di rumah. / **Pak Misran:** Mangga, Ni. Titip salam buat cucunya. *(sore)*
  - **Warga:** Sudah makan belum, Nak? Jangan lupa makan, nanti masuk angin. / **Pak Misran:** Sudah, Ni. Nini sendiri sudah makan?
  - **Warga:** Nak, cucu Nenek sebentar lagi pulang dari Jakarta. Senang sekali. / **Pak Misran:** Wah, alhamdulillah, Nek. Pasti rame rumahnya.
  - **Warga:** Lutut Nenek pegal, Nak. Kalau ada koyo di warung, Nenek beli. / **Pak Misran:** Nanti saya carikan, Nek. Istirahat dulu.
  - **Warga:** Aduh, hujan. Nini lupa bawa payung, Nak. / **Pak Misran:** Neduh dulu, Ni. Jangan sampai basah. *(hujan)*

## 2. Quest Level

Progres dihitung sejak level itu dimulai (boleh lewat beberapa hari). Semua syarat lunas → hadiah + naik level.

- **omzet** = total uang masuk dari penjualan (bukan laba).
- **upgrade wajib** = harus sudah membeli salah satu upgrade yang terbuka di level itu.
- **bintang/reputasi** = BUKAN syarat level (reputasi hanya menambah keramaian).
- Setelah Level 10 muncul Level 11 "Segera Hadir".

### Keringanan Target Casual

Mode Casual tidak pernah meminta angka penuh selamanya. Ada dua keringanan otomatis (Hard tidak mendapat keduanya):

- **Setelah misi utama selesai**: mulai hari ke-5 setelahnya, target tugas khusus turun **10% per hari**, sampai lantai **40%**.
- **Level macet**: kalau sudah 45 hari di level yang sama, semua target inti (pelanggan, barang, omzet) mulai turun **2% per hari** (penurunan pertama di hari ke-46), paling rendah **50%** dari target awal. Angka target di layar ikut menyesuaikan.

Keringanan level dan macet **tidak** mengubah bias harga pasaran; yang menggeser harga adalah lamanya kamu di level, tingkat bantuan, dan rasio hari/level. Lihat **8.9 Kondisi Pasaran**.

### Macam quest khusus (tugas kualitas)

| Teks di game | Arti |
|---|---|
| Layani Nx beruntun | Layani N pembeli berturut-turut tanpa ada yang batal. Kalau ada yang batal, hitungan mulai lagi dari nol. Target 5 (Level 1) atau 20 (Level 5). |
| N pesanan campuran | N pesanan yang isinya minimal dua jenis barang beda. Pesanan satu jenis tidak dihitung. Target 8 (Level 2), 25 (Level 4), atau 30 (Level 8). |
| Laba RpN sehari | Laba bersih (uang masuk dikurangi modal) dalam satu hari minimal sejumlah target. Target Rp40.000 (Level 3), Rp100.000 (Level 7), atau Rp150.000 (Level 10). |
| Jual N minuman | Jual N barang berkategori minuman. Target 50 (Level 6) atau 90 (Level 9). |

### Tabel quest level (lengkap)

| Lvl | Nama | Pelanggan | Barang | Omzet | Hadiah | Khusus | Upgrade wajib | Barang baru |
|---|---|---|---|---|---|---|---|---|
| 1 | Pemula | 15 | 25 | Rp100.000 | Rp15.000 | beruntun 5 | - | - |
| 2 | Mulai Dikenal | 40 | 70 | Rp400.000 | Rp50.000 | multi 8 | kipas | kerupuk (kini **Molto**) |
| 3 | Langganan Kampung | 90 | 160 | Rp1.000.000 | Rp100.000 | laba_hari 40000 | spanduk, bangku | minuman energi |
| 4 | Warung Ramai | 180 | 320 | Rp2.200.000 | Rp200.000 | multi 25 | kurir_cepat | - |
| 5 | Juragan Warung | 350 | 620 | Rp4.500.000 | Rp300.000 | beruntun 20 | radio | - |
| 6 | Toko Kebanggaan | 480 | 850 | Rp6.500.000 | Rp400.000 | minuman 50 | qris | - |
| 7 | Raja Warung | 650 | 1150 | Rp9.500.000 | Rp500.000 | laba_hari 100000 | cctv | - |
| 8 | Saudagar Kampung | 850 | 1500 | Rp13.000.000 | Rp600.000 | multi 30 | genset | - |
| 9 | Pengusaha Desa | 1000 | 1800 | Rp16.000.000 | Rp800.000 | minuman 90 | tv_warung | - |
| 10 | Legenda Warung Kampung | 1200 | 2150 | Rp21.000.000 | Rp1.000.000 | laba_hari 150000 | wifi | - |

Catatan: angka omzet yang tampil di game = target x faktor_macet(), dibulatkan ke atas ke ribuan terdekat.


## 3. Cerita Utama

Pak Misran mengirim uang untuk Agus (anak, kuliah di kota) dan keperluan rumah tangga.
Membayar bab level sama = ikut jadi syarat naik level itu.
Lewat batas → batas diperpanjang **3 hari**. Denda target naik **10%** (maksimal **1 kali** per bab) hanya untuk bab yang dihubungi **Agus** (Bab 1, 2, 4, 5, 7, 8); bab lain (Bab 3, 6, 9, 10) hanya dapat tambahan waktu tanpa denda. Setelah itu muncul dialog terlambat.

**Barang yang sudah terbuka di hari pertama:** mi goreng, mi rebus, telur, biskuit, air mineral, sachet, ciki, permen

**Sewa kios** (kepada Pak Haji Rasyid), per level: **Rp100.000** (level 1-2), **Rp200.000** (level 3-4), **Rp300.000** (level 5-6), **Rp400.000** (level 7-8), **Rp500.000** (level 9-10).
(Mulai v1.2 sewa **tetap** dan lebih ringan, sama untuk Casual dan Hard: tidak lagi dihitung dari 15% omzet atau upah kerja sampingan. Sewa hanya naik di Level 3, 5, 7, dan 9, dan Pak Haji Rasyid memberi tahu alasannya. Ditagih tiap Minggu pukul 18.00. Menunggak tidak kena denda, tapi tunggakan menumpuk; tiga minggu menunggak = kios diambil kembali.)

Mulai v1.2, besar sewa tetap dikunci di awal minggu dan **pembayaran otomatis memakai saldo QRIS** kalau uang di laci kurang, jadi kios tidak diambil padahal uangnya cukup. Kalau tagihan hari itu sudah dibayar, tombol bayar/tunda tidak muncul lagi dan cicilan berikutnya langsung dihitung untuk minggu depan - tidak ada tagihan dobel.

> **Fun Fact: di balik nama Pak Misran**
> "Misran" adalah nama ayah Mba Giska (istri kreator). Sifat Pak Misran di game dibuat meniru ayah kreator (namanya sengaja disamarkan), yang tinggal di Cianjur sejak kreator masih kuliah. Usaha beliau ada, tapi bukan warung. Cerita WLS juga mengadopsi pengalaman kuliah kreator. Katanya, kalau dulu dia tidak menyebalkan, game ini mungkin tidak dibuat.
>
> Sumber: [@agushermawann di Threads](https://www.threads.com/@agushermawann/post/DgMYHlaj6b2) ([tautan share](https://www.threads.com/share/BAdRpDvjsf)).

### Bab 1 - Uang Pendaftaran

- **Keperluan:** uang pendaftaran kuliah
- **Target:** Rp150.000
- **Batas:** 12 hari
- **Level terkait:** 1
- **Barang terbuka setelah lunas:** teh botol (kini **Granita Teh Tarik**) dan **Garam Segitiga Emas** *(v1.4: garam pindah ke sini dari bab arisan Bu Ida)*

**Dialog awal bab:**

  *Di sebuah kampung kecil di Cianjur, Pak Misran membuka warung di kios sewaan milik Pak Haji Rasyid.*
  *Sejak bercerai, Agus, anak satu-satunya, ikut ibunya tinggal di kota. Ibunya Agus adalah seorang ibu rumah tangga, jadi biaya sekolah Agus ditanggung Pak Misran.*
  *Hari itu HP Pak Misran berbunyi. Pesan dari Agus.*
  **Agus:** Pak! Aku keterima kuliah di kota, masuk semester ini!
  **Pak Misran:** Alhamdulillah, Gus! Bapak ikut senang.
  **Agus:** Tapi uang pendaftarannya harus dibayar sebelum daftar ulang, Pak. Butuh Rp150.000. Ibu nggak punya uang segitu.
  **Pak Misran:** Tenang, Gus. Bapak kumpulkan dulu dari warung, nanti Bapak kirim.
  **Agus:** Paling lambat 12 hari lagi ya, Pak. Makasih, Pak.
  *Modal Pak Misran Rp630.000: etalase kayu Rp425.000 dibeli pertama (wajib sebelum belanja stok), sisanya Rp205.000 untuk stok (teks di game menulis modal etalase Rp500.000; potongan aslinya tetap Rp425.000, sama seperti v1.4.2). Pangkalan sudah menitipkan 2 tabung gas dan 3 galon di rak, tapi izin penyalur gas dan agen air galon belum keluar, jadi belum boleh dijual. Rak lainnya masih kosong. Klik HP, lalu buka Belanja Online untuk membeli mie goreng, mie rebus, telur, biskuit, air mineral, kopi sachet, ciki, dan permen (minimal 2 masing-masing) sebelum membuka warung.*
  *Sewa kios dibayar setiap Minggu malam. Kumpulkan uang dari berjualan, lalu kirim untuk Agus lewat HP, aplikasi Wasap. Kiriman untuk Agus adalah misi utama, jadi dahulukan. Misi utama juga salah satu tugas Level Warung: selesaikan semua tugasnya untuk naik level.*

**Setelah naik level:** *Warung mulai dikenal tetangga. Supplier langganan mau menitipkan barang baru.*

### Bab 2 - Buku dan Ospek

- **Keperluan:** buku dan perlengkapan ospek
- **Target:** Rp350.000
- **Batas:** 16 hari
- **Level terkait:** 2
- **Barang terbuka setelah lunas:** kopi susu

**Dialog awal bab:**

  **Agus:** Pak, minggu depan sudah mulai ospek.
  **Agus:** Aku perlu beli buku dan perlengkapan. Kira-kira Rp350.000, Pak.
  **Pak Misran:** Iya, Gus. Bapak usahakan sebelum 16 hari lagi.

**Setelah naik level:** *Sales minuman dari kota melihat warungmu makin ramai dan mulai menitipkan barang.*

### Bab 3 - Atap Kios Bocor

- **Keperluan:** biaya perbaikan atap kios
- **Target:** Rp500.000
- **Batas:** 14 hari
- **Level terkait:** 3

**Dialog awal bab:**

  *Pagi itu Pak Misran menemukan bekas air menetes dari atap, tepat di atas rak dagangan.*
  **Kontak:** Assalamualaikum, Pak Misran. Maaf, saya dengar atap kios bocor ya?
  **Pak Misran:** Waalaikumsalam, Pak Haji. Iya, Pak, di atas rak. Untung barangnya sempat Bapak pindahkan.
  **Kontak:** Atapnya memang sudah tua. Biaya perbaikannya kita bagi dua: separuhnya saya yang tanggung, Bapak cukup Rp500.000.
  **Pak Misran:** Baik, Pak Haji. Bapak usahakan sebelum 14 hari lagi.

**Setelah naik level:** *Atap kios sudah diperbaiki. Pelanggan makin betah berlama-lama di warung.*

### Bab 4 - Agus Jatuh Sakit

- **Keperluan:** biaya berobat Agus
- **Target:** Rp650.000
- **Batas:** 16 hari
- **Level terkait:** 4
- **Barang terbuka setelah lunas:** danda, data 2gb, data 5gb, data 10gb

**Dialog awal bab:**

  *HP Pak Misran berbunyi lagi. Suara Agus terdengar lemah.*
  **Agus:** Pak... aku dirawat di klinik. Kata dokter kena tifus. Ibu yang jagain aku.
  **Pak Misran:** Ya Allah, Gus! Kamu istirahat saja. Biayanya biar Bapak yang pikir.
  **Agus:** Butuh Rp650.000, Pak. Maaf ya, ngerepotin Bapak terus.
  **Pak Misran:** Jangan bilang begitu. Kamu cepat sembuh, itu yang paling penting.

**Setelah naik level:** *Berkat ajaran Agus, warungmu sekarang melayani top-up DANA dan paket data (isi saldonya lewat Belanja Online).*

### Bab 5 - Laptop untuk Kuliah

- **Keperluan:** laptop bekas untuk kuliah
- **Target:** Rp1.000.000
- **Batas:** 26 hari
- **Level terkait:** 5
- **Barang terbuka setelah lunas:** minyak goreng

**Dialog awal bab:**

  **Agus:** Pak, tugas kuliah banyak yang harus diketik. Ke warnet terus jadi mahal.
  **Agus:** Ada teman yang jual laptop bekas, masih bagus. Harganya Rp1.600.000. Aku sudah nabung Rp600.000 dari kerja freelance, Pak.
  **Agus:** Kurangnya Rp1.000.000. Bapak bisa bantu?
  **Pak Misran:** Hebat kamu sudah mau nabung sendiri, Gus. Bapak kirim sebelum 26 hari lagi. Rawat baik-baik laptopnya.

**Setelah naik level:** *Agen sembako melihat warungmu ramai dan mulai memasok barang baru.*

### Bab 6 - Saung Warga

- **Keperluan:** patungan perbaikan saung warga
- **Target:** Rp1.200.000
- **Batas:** 20 hari
- **Level terkait:** 6

**Dialog awal bab:**

  **Kontak:** Assalamualaikum, Pak Misran. Saung di tepi sawah atapnya sudah rusak, padahal sering dipakai warga berteduh dan anak-anak mengaji.
  **Kontak:** Warga mau patungan. Karena warung Bapak sekarang paling ramai, kami berharap Bapak berkenan menyumbang Rp1.200.000.
  **Pak Misran:** Insyaallah, Pak RT. Itu juga buat kita semua. Bapak usahakan sebelum 20 hari lagi.

**Setelah naik level:** *Warga makin menghargai Pak Misran. Namanya disebut-sebut di pengajian.*

### Bab 7 - Uang Semester

- **Keperluan:** uang semester
- **Target:** Rp1.500.000
- **Batas:** 24 hari
- **Level terkait:** 7

**Dialog awal bab:**

  **Agus:** Pak, ini yang terakhir buat semester ini. Uang semesternya Rp2.000.000, tapi aku dapat keringanan dari kampus. Jadi tinggal Rp1.500.000.
  **Agus:** Batasnya 24 hari lagi, Pak.
  **Pak Misran:** Bapak sudah siapkan dari jauh hari, Gus. Tinggal sedikit lagi.

### Bab 8 - Hasil Kerja Agus

*(di v1.4.2 bernama "Gaji Pertama Agus")*

- **Keperluan:** kiriman hasil kerja dari Agus
- **Target:** Rp2.000.000
- **Batas:** 3 hari
- **Level terkait:** 8

**Dialog awal bab:**

  **Agus:** Pak! Kerja freelance-ku makin lancar, bayarannya baru saja cair. Alhamdulillah.
  **Agus:** Aku kirim Rp2.000.000 buat Bapak ya. Jangan ditolak, Pak.
  **Pak Misran:** Gus, itu hasil kerjamu sendiri. Simpan saja buat kamu.
  **Agus:** Sudah kupisahkan buat diriku, Pak. Selama ini Bapak yang kirim buat aku. Sekarang gantian, sedikit saja.
  **Pak Misran:** Ya Allah... terima kasih, Nak.
  *Uang Rp2.000.000 dari Agus masuk ke neobank Pak Misran.*

**Setelah naik level:** *Kabar hasil kerja Agus membuat Pak Misran makin semangat mengurus warung.*

### Bab 9 - Cek Kesehatan Bapak

- **Keperluan:** biaya cek kesehatan lengkap
- **Target:** Rp1.500.000
- **Batas:** 21 hari
- **Level terkait:** 9

**Dialog awal bab:**

  *Beberapa hari ini Pak Misran sering pegal dan cepat lelah setelah seharian menjaga warung.*
  **Agus:** Pak, kata Pak RT Bapak sering kelihatan pucat. Bapak sudah periksa ke klinik?
  **Pak Misran:** Cuma capek biasa, Gus. Nanti juga sembuh sendiri.
  **Agus:** Aku nggak mau Bapak sakit sendirian, Pak. Aku sudah daftarkan Bapak cek kesehatan lengkap di Klinik Sehat.
  **Agus:** Biayanya Rp1.500.000. Tolong dibayar ya, Pak. Ini permintaan Agus.
  **Pak Misran:** Iya, Gus. Bapak ikuti kata anak sendiri. Bapak bayar sebelum 21 hari lagi.

**Setelah naik level:** *Pak Misran lebih sehat dan segar. Warung pun makin lancar diurus.* Bantuan biaya ini dibayar ke **Klinik Sehat Kampung**; balasan pelunasannya: "Pembayaran cek kesehatan Pak Misran sudah kami terima. Silakan datang kapan saja untuk diperiksa." (Di build 65 sempat diganti ke Puskesmas Sukamaju/dr. Ferry, lalu dikembalikan ke Klinik Sehat Kampung di build 67.)

### Bab 10 - Kios Milik Sendiri

- **Keperluan:** pembelian kios dari Pak Haji Rasyid
- **Target:** Rp30.000.000 (mulai v1.2; sebelumnya Rp24.000.000)
- **Batas:** 45 hari
- **Level terkait:** 10

Catatan v1.2: keringanan harga kios tidak lagi turun terlalu jauh - tiap kali lewat batas, target hanya dipotong 25% dari kekurangan (dibulatkan ke Rp5.000) dan **paling banyak Rp1.800.000** (6% dari Rp30.000.000). Harga tidak pernah turun di bawah **Rp12.000.000** (40% harga awal). Batas waktu diperpanjang **3 hari** setiap kali. Keringanan ini hanya jalan di **Casual sesudah level macet (hari ke-45 ke atas)**; di **Hard** atau sebelum hari ke-45, batas hanya diperpanjang 3 hari tanpa potongan harga.

**Dialog awal bab:**

  *Hari itu Pak Haji Rasyid menelepon membawa kabar yang tidak biasa.*
  **Kontak:** Pak Misran, saya sudah tua dan ingin membagi harta untuk anak cucu. Kios ini mau saya jual, tapi saya ingin Bapak yang memilikinya.
  **Kontak:** Harganya Rp30.000.000, dibayar sekaligus. Untuk Bapak, saya sudah beri potongan.
  **Pak Misran:** Pak Haji... Bapak sangat ingin kios ini jadi milik sendiri. Bapak akan kumpulkan uangnya.
  **Kontak:** Saya tunggu sampai 45 hari lagi, Pak. Warung ini sudah seperti anak saya sendiri.
  **Agus:** Pak! Aku dengar dari Pak Haji. Semangat ya, Pak. Aku bantu doa dari kota.


**Dialog jika lewat batas:**

  **Agus:** Pak... batasnya sudah lewat. Aku sudah minta keringanan, tapi kena denda.
  **Pak Misran:** Maafkan Bapak, Gus. Kasih Bapak waktu sedikit lagi.
  *Batas diperpanjang 3 hari. Target diturunkan 25% dari kekurangan, paling banyak Rp1.800.000.*

**Dialog penutup (bab terakhir lunas):**

  *Hari itu, sebuah bus berhenti di depan warung. Seorang pemuda bersweter merah turun membawa tas ransel dan sekotak oleh-oleh dari kota.*
  **Agus:** Assalamualaikum, Pak!
  **Pak Misran:** Waalaikumsalam, Gus! Ya Allah... Sini, sini, Nak.
  **Agus:** Pak, kerja freelance-ku lancar, dan kampus kasih aku beasiswa buat semester depan!
  **Pak Misran:** Masya Allah. Bapak bangga sekali sama kamu, Gus. Semua capek ini rasanya hilang.
  *Warga kampung berdatangan menyalami Agus. Agus meletakkan oleh-olehnya di meja warung, lalu lama memandangi kios itu.*
  **Pak Misran:** Oleh-olehnya banyak sekali, Gus. Sampaikan terima kasih Bapak buat ibumu di kota, ya.
  *Agus tersenyum dan mengangguk. Tidak ada kata lagi yang perlu diucapkan.*
  **Agus:** Pak, ini kios Bapak sendiri sekarang. Selama libur aku bantu jaga warung ya.
  **Pak Misran:** Ayo, Gus. Kita layani bareng-bareng. Pelanggan sudah antre.
  *Cerita utama selesai. Semua barang sudah terbuka. Level 11 segera hadir. Warung tetap buka, silakan lanjut berdagang sesukamu.*

**Balasan WA setelah uang dikirim (acak):**

- Makasih, Pak. Sudah masuk.
- Sudah diterima, Pak. Bapak jaga kesehatan ya.
- Alhamdulillah, makasih Pak.
- Masuk, Pak. Bapak jangan lupa makan.

### Jam Buka Setelah Kios Milik

Mulai v1.0, sesudah kios dibeli dari Pak Haji Rasyid, aturan jam berubah total:

- **Tidak ada hari libur lagi**: Jumat pun warung boleh buka.
- **Buka kapan saja**: tidak perlu menunggu pukul 09.00, warung bisa dibuka sejak tengah malam.
- **Tutup bebas sampai pukul 24.00**, dan boleh tutup kapan saja sebelum itu (tidak ada lagi batas sore).
- **Buka lagi sesudah ditutup** (v1.3): kios milik sendiri yang sudah ditutup boleh dibuka kembali hari itu, sampai pukul 24.00 (Kamis ronda 22.00).
- Khusus **malam Jumat (Kamis)**: kalau ikut ronda, wajib tutup pukul **22.00**.
- Janji ketemu warga tetap muncul di hari Jumat (maksimal 3), walau warung sedang buka; tinggal temui mereka di tempat dan jam yang disebut.
- Mulai v1.2, sesudah kios dibeli, **ojek bisa narik lagi pukul 17.00-23.30**, dan khusus **hari Jumat** bisa narik dari pagi sampai malam.

## 4. Epilog, Tiga Tahun Kemudian

Fitur v0.40: scene sinematik yang direncanakan setelah tamat (semua level selesai). Di v1.4.2 naskahnya masih ada di data, tetapi belum ada jalur yang memicunya otomatis (lihat [Naskah Lengkap Epilog](#naskah-lengkap-epilog)). Di v2.0, file musik pamitnya sudah dihapus dari game dan script adegan pamitnya diganti kerangka sinema yang baru (`sinema_dasar` + `sinema_agus`); isi naskah di bawah adalah versi v1.4.2.

### Cerita
Pak Misran menutup warung dan menyerahkannya ke Bu Eni. Agus (anak Pak Misran) jadi guru TIK SD kampung. Neo (kucing) sudah tua. Kang Dedi istirahat di rumah. Raka jadi kasir baru.

### Karakter Baru
- **Bu Eni**: pengganti Pak Misran di warung
- **Raka**: kasir baru di warung
- **Kang Dedi**: istirahat di rumah (tidak bisa bekerja)

### Adegan
- Pak Misran menutup pintu rumah, menitipkan ke Agus
- Pak Misran berhenti di depan warung, memandangi rak-rak yang sudah kosong
- Bu Eni: "Insya Allah saya jaga baik-baik, Pak."
- Raka: "Pak Misran, nanti Raka yang jaga kasir!"
- Neo sudah tua, hanya menoleh pelan
- Agus memeluk bapaknya erat-erat
- Angkot membawa Pak Misran ke terminal, lalu ke kota
- Neo masih menoleh ke arah jalan, seolah menunggu angkot itu kembali

### Musik & Animasi
- Musik: musik_pamit.mp3 (v1.4.2; sejak v2.0 file ini sudah tidak ada di game)
- Animasi: lengan_peluk (peluk), lengan_salim (salim)

### Naskah Lengkap Epilog

- **Syarat muncul:** hingga v2.0 epilog **belum bisa terpicu otomatis**: adegan ini dipanggil lewat `sinematik: "pamit_misran"`, tapi tidak ada jalur di game yang mengatur tujuan itu. Jadi naskah di bawah adalah isi adegan yang tersedia di data, bukan sesuatu yang dijamin tampil setelah tamat.
- **Tipe:** Cinema (sinematik), tidak ada pilihan jawaban, hanya menonton

#### Tahap 1 - Rumah lalu warung · Pak Misran (tidak diikat jam)

  *Adegan dibuka dengan judul "Tiga tahun kemudian...", lalu Pak Misran menutup pintu rumahnya untuk terakhir kalinya.*
  **Pak Misran:** Rumah ini Bapak titip ya, Gus. Jendelanya dibuka tiap pagi, biar tidak lembap.
  **Agus:** Iya, Pak. Aku rawat baik-baik. Kan aku yang tinggal di sini sekarang.
  **Pak Misran:** Guru TIK SD kampung... Bapak masih tidak percaya, Gus.
  **Agus:** Ayo, Pak. Bu Eni sudah menunggu di warung.

  *Pak Misran berhenti di depan warung. Lama ia memandangi rak-rak yang sudah kosong, yang ia jaga bertahun-tahun.*
  **Pak Misran:** Dulu Bapak mulai dari satu rak mi instan... sekarang giliran Bu Eni yang mengisi lagi.
  **Bu Eni:** Insya Allah saya jaga baik-baik, Pak. Kang Dedi titip salam, masih istirahat di rumah.
  **Pak Misran:** Bilang sama Dedi, cepat sehat. Nanti kita ngopi lagi di bangku itu.

  **Raka:** Pak Misran, nanti Raka yang jaga kasir!
  **Pak Misran:** Wah, kasir baru. Kembaliannya jangan salah, ya.

  *Neo sudah tua. Ia tidak lagi berlari menyambut, hanya menoleh pelan.*
  **Pak Misran:** Neo... Bapak pergi dulu, ya. Jaga warung sama Bu Eni.

  **Agus:** Pak... jangan lupa kontrol ke dokter. Nanti aku telepon tiap malam.
  **Pak Misran:** Kamu juga, Gus. Ngajar yang sabar. Anak-anak kampung ini butuh guru kayak kamu.

  *Agus memeluk bapaknya erat-erat. Tidak ada yang bicara untuk beberapa saat.*
  *Agus mencium tangan bapaknya lama sekali, seperti waktu kecil dulu setiap berangkat sekolah.*
  **Pak Misran:** Sudah, sudah... nanti Bapak ikut nangis.

  **Pak Misran:** Angkotnya sudah datang. Assalamualaikum, semuanya.
  **Bu Eni:** Waalaikumsalam, Pak. Hati-hati di jalan.

  *Angkot itu membawa Pak Misran ke terminal, lalu ke kota.*
  *Di depan warung, Neo masih menoleh ke arah jalan, seolah menunggu angkot itu kembali.*

  *Layar judul: "Warung Bu Eni" · "Level 11". Kalimat "Neo sudah tua" di atas adalah narasi di dalam adegan, bukan pop-up.*

**HASIL:**
- Tidak ada reward (epilog naratif)
- Musik: musik_pamit.mp3
- Animasi: lengan_peluk (peluk), lengan_salim (salim)


## 5. Quest Warga

Cerita warga muncul di tempat dan jam tertentu, bukan kejadian acak saat berjalan-jalan. Pemain mendekat lalu menekan "Sapa" untuk memulai cerita. Setiap cerita punya beberapa tahap yang bisa pindah area atau tokoh. Setiap pilihan berujung pada satu dari lima hasil: membantu, menolak, lanjut ke tahap berikut, mengulang karena jawaban salah, atau menunda sampai nanti. Hasil cerita bisa menambah reputasi, membuka barang baru, atau mengubah frekuensi pelanggan datang. Reputasi adalah skor warung yang menambah keramaian pelanggan; nilainya tidak menentukan level berikutnya.

**Nama di depan dialog** adalah tokoh yang sedang bicara. Narasi ditulis miring tanpa nama.

**Catatan versi:** cerita bercabang **4.35-4.39** (Dompet Kang Asep, Ucup dan Sebatang Cokelat, Agus Ingin Pulang, Minimarket di Ujung Jalan, Siapa Pegang Kas Kampung?) **tidak aktif sejak v1.4.1**. Naskahnya masih ada di data, tapi game membuang kelima event itu saat memuat data (`CERITA_BERCABANG_AKTIF = false`), jadi tidak bisa dipicu saat main.

*Penjelasan pendek:*
- **JANJI** = cerita perlu perjanjian kalau mau dibuka di hari libur warung (Jumat). Di hari biasa tetap bisa muncul tanpa janji; di hari libur tanpa janji tidak muncul. Maks 3 janji per libur (v1.0; sebelumnya 2). Sejak v1.0 hari libur warung hanya Jumat.
- **HARI SEKOLAH** = tidak muncul hari Minggu.
- **bukan_ramadan** = tidak muncul selama Ramadan (beberapa event tidak muncul di Ramadan).
- Setiap event punya beberapa tahap (lokasi/tim). Dekat → tekan **Sapa**.
- Pilihan: membantu atau menolak.
- Setelah cerita selesai muncul **obrolan** (percakapan warga).

**Cerita warga baru v2.0.** Sembilan cerita warga baru v2.0 semuanya punya pilihan bercabang. Polanya sama dengan Quest Warga: pilihan yang menolong menyelesaikan cerita dengan hasil baik, pilihan menolak menutup cerita tanpa perubahan, dan "Nanti saja" menunda sehingga cerita bisa disapa lagi. Hasil tiap cabang bisa menambah reputasi, uang, pelanggan, atau membuka cerita lain.

| Cerita | Syarat muncul | Lokasi dan jam |
|---|---|---|
| **Parkir Gratis** | Level ? 3, hari ? 3 | Mang Jaja di Toserba, 08.00-18.00 |
| **Matahari dan Bulan** | Level ? 9, hari ? 4 | Suster Wati di Puskesmas dalam, 08.00-20.00 |
| **Selisih Lima Puluh Ribu** | Level ? 8, hari ? 8, setelah cerita Istri Kang Dadan Melahirkan selesai | Teh Aat di Toserba dalam, 08.00-20.00 |
| **Sambal Ibu** | Level ? 10, hari ? 6 | Cak Slamet di Angkringan, 16.00-22.00 |
| **Puisi Pak Galeh** | Level ? 3, hari ? 5, bukan hari Minggu | Pak Galeh di SD Negeri Sukamaju, 08.00-16.00 |
| **Surat untuk Bumi** | Level ? 3, hari ? 5, bukan hari Minggu, setelah Puisi Pak Galeh selesai dengan hasil tolong, mulai besoknya, sekali saja | Pak Galeh di SD Negeri Sukamaju, 08.00-16.00 |
| **Bravy Minta Maaf** | Level ? 6, sudah menang 3 kali melawan preman, minimal 2 hari setelah kemenangan terakhir; diundang Pak RT lewat pesan | Bravy di depan warung, 18.00-22.00 |
| **Bravy Datang Lagi** | 14 hari setelah Bravy Minta Maaf ditolak; diundang Pak RT lewat pesan | Bravy di depan warung, 18.00-22.00 |
| **Dokter Push Rank** | Level ? 4, hari ? 7; tiga tahap, tiap tahap hanya hari Minggu dengan jeda 1 hari | dr. Ferry di warung, 09.00-16.00 |

### 4.1 Ucup Ingin Sekolah

- **Syarat muncul:** Level ≥ 1 · Hari ≥ 1 · HARI SEKOLAH (bukan Minggu) · **JANJI** (hanya hari libur warung) · **hasil menentukan hadiah selanjutnya:** **membantu** membuka **Ucup Juara Kelas**, **menolak** membuka **Susu Sekolah** · *Catatan: jalur membantu langsung membuka susu kotak tanpa perlu menyelesaikan misi Susu Sekolah.*

#### Tahap 1 - SD · Ucup (pukul 08.00-13.00)

  **Ucup:** Hhh... enak ya jadi mereka. Masih bisa sekolah...
  **Pak Misran:** Lho, Ucup? Kok sendirian di lapangan? Jam segini kamu nggak masuk kelas?
  **Ucup:** Ucup sudah nggak sekolah lagi, Pak Misran...
  **Pak Misran:** Astagfirullah! Nggak sekolah lagi? Kenapa, Cup?
  **Ucup:** Bapak sama Ibu Ucup sudah meninggal waktu Ucup kelas dua. Sekarang Ucup cuma tinggal sama Nenek Sumi.
  **Ucup:** Nenek sudah tua, Pak. Uangnya cuma dari jualan rengginang. Seragam Ucup sudah kekecilan, buku nggak punya, uang sekolah nunggak terus...
  **Ucup:** Jadi Ucup berhenti saja, kasihan Nenek. Tapi tiap siang Ucup ke sini, lihat teman-teman belajar dari luar jendela.
  *Pak Misran terdiam. Ia teringat Agus, yang dulu juga hampir putus sekolah.*

**Pertanyaan:**

  **Pak Misran:** (Biaya sekolah, seragam, dan buku Ucup kira-kira Rp200.000. Bantu Ucup?)
**Pilihan jawaban:**

1. **"Bantu biaya sekolah Ucup (Rp200.000)"**

  **Pak Misran:** Cup, besok kamu sekolah lagi, ya. Uang sekolah, seragam, sama bukunya biar Bapak yang urus.
  **Ucup:** Beneran, Pak?! Ucup... Ucup boleh sekolah lagi?
  **Pak Misran:** Boleh. Tapi janji, belajar yang rajin. Bilang ke Nenek, jangan khawatir lagi.
  **Ucup:** Janji, Pak! Makasih, Pak Misran! Nanti Ucup mau jadi dokter, biar bisa ngobatin Nenek!
  *Kabar kebaikan Pak Misran cepat menyebar ke seluruh kampung.*

2. **"Maaf, belum bisa membantu"**

  **Pak Misran:** Maaf, Cup... Bapak sendiri lagi pas-pasan. Uang warung juga buat kuliah Agus.
  **Ucup:** Nggak apa-apa, Pak... Ucup ngerti, kok.
  *Ucup tersenyum kecil, lalu kembali menatap ke arah kelas.*

3. **"Nanti Bapak pikirkan dulu"**

  **Pak Misran:** Cup, Bapak pikirkan dulu, ya. Nanti Bapak cari kamu lagi di sini.
  **Ucup:** Iya, Pak. Ucup biasanya di sini sampai siang.

**HASIL - BANTU:**

- Ulasan bintang 5: +1
- Barang baru terbuka: **Wipol** (pembersih lantai; dulu buku tulis)
- Pelanggan: Ucup 1,3x lebih sering, Nenek Sumi 1,3x lebih sering

  **Pop-up "Barang Baru Terbuka!"**

  Ucup bisa sekolah lagi. Nenek Sumi berterima kasih dan jadi langganan setia, rutin membeli Wipol untuk mengepel rumah.

  - Wipol sekarang bisa dijual
  - Reputasi warung naik 1 bintang
  - Ucup dan Nenek Sumi jadi langganan setia

**HASIL - TOLAK:**

- Pelanggan: Ucup 0,4x lebih sering

  **Pop-up "Ucup Kecewa"**

  Pak Misran tidak membantu biaya sekolah Ucup.

  - Ucup jadi jarang mampir ke warung
  - Pelanggan anak kecil lebih jarang datang

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran! Tadi Ucup dapat nilai sembilan di ulangan IPA! / **Pak Misran:** Masyaallah, pinter! Pertahankan, Cup.
- **Warga:** Seragam baru Ucup wangi, Pak. Kata Nenek harus dijaga baik-baik. / **Pak Misran:** Betul kata Nenek. Rajin belajarnya, ya.
- **Warga:** Pak Misran, terima kasih sudah menolong cucu saya. Semoga Allah membalas berlipat-lipat. / **Pak Misran:** Aamiin, Nek. Ucup anak baik, sayang kalau tidak sekolah.

*Cabang menolak:*

- **Warga:** Siang, Pak... Ucup lagi bantu Nenek jualan rengginang. / **Pak Misran:** Yang semangat, Cup. Semoga laris, ya.
- **Warga:** Pak, kalau sudah besar Ucup mau kerja, biar bisa sekolah lagi. / **Pak Misran:** Aamiin. Jangan putus harapan, Cup.

---

### 4.2 Beras Abah Karta

- **Syarat muncul:** Level ≥ 1 · Hari ≥ 1

#### Tahap 1 - Sawah · Abah Karta (pukul 07.00-17.00)

  **Abah Karta:** Aduh, Pak Misran... pusing saya. Panen tahun ini bagus, berasnya banyak.
  **Pak Misran:** Lho, panen bagus kok malah pusing, Abah?
  **Abah Karta:** Tengkulak cuma mau beli murah sekali, Pak. Saya mau jual sendiri, tapi nggak ada tempatnya.
  **Abah Karta:** Kata orang, kalau mau titip jual di warung kampung harus ada surat keterangan dari Pak RT. Saya sungkan ke sana, nggak pandai ngomong.

**Pertanyaan:**

  **Pak Misran:** (Bantu Abah Karta mengurus surat ke Pak RT?)
**Pilihan jawaban:**

1. **"Bantu, biar saya temui Pak RT"**

  **Pak Misran:** Tenang, Abah. Biar saya yang bicara ke Pak RT. Biasanya beliau ada di pos ronda.
  **Abah Karta:** Alhamdulillah... Hatur nuhun, Pak Misran!
  *Temui Pak RT di depan pos ronda (area Rumah Warga), lalu kembali ke Abah Karta.*

2. **"Maaf, saya sedang sibuk"**

  **Pak Misran:** Maaf, Abah, warung saya lagi repot. Coba minta tolong orang lain dulu, ya.
  **Abah Karta:** Oh... iya, Pak. Nggak apa-apa.

3. **"Nanti saja"**

  **Pak Misran:** Nanti saya pikirkan dulu ya, Abah.
  **Abah Karta:** Mangga, Pak. Saya di sawah sampai sore.

#### Tahap 2 - Rumah Warga · Pak RT (pukul 07.00-22.00)

  **Pak RT:** Eh, Pak Misran. Tumben mampir ke pos ronda. Ada perlu apa?
  **Pak Misran:** Begini, Pak RT. Abah Karta mau titip jual beras hasil panennya di warung saya.
  **Pak RT:** Oh, boleh-boleh saja, Pak.

**Pertanyaan:**

  **Pak RT:** Sebelumnya saya ingin bertanya, beras titipan itu harusnya dijual dengan cara apa?
**Pilihan jawaban:**

1. **"Dicampur beras murah biar untung banyak"**

  **Pak RT:** Waduh, itu namanya curang, Pak Misran. Coba dipikir lagi.

2. **"Ditimbang pas dan harganya wajar"**

  **Pak RT:** Nah, betul! Timbangannya jujur, harganya wajar. Warga senang, Abah Karta juga untung.
  **Pak RT:** Ini surat keterangannya, Pak. Sampaikan salam saya ke Abah Karta.
  *Kembali ke sawah dan temui Abah Karta.*

3. **"Dijual semahal mungkin"**

  **Pak RT:** Kalau kemahalan, kasihan warga, Pak. Coba dipikir lagi.

#### Tahap 3 - Sawah · Abah Karta (pukul 07.00-22.00)

  **Pak Misran:** Abah, ini surat dari Pak RT. Beras Abah boleh dijual di warung saya.
  **Abah Karta:** Masyaallah! Terima kasih, Pak Misran. Mulai besok beras saya antar ke warung, harganya bersahabat.
  **Abah Karta:** Lima karung pertama gratis buat Bapak. Anggap saja tanda terima kasih.

*(tahap ini otomatis dianggap membantu)*

**HASIL - BANTU:**

- Reputasi: +3
- Barang baru terbuka: beras

  **Pop-up "Barang Baru Terbuka!"**

  Abah Karta menitipkan beras hasil panennya di warung.

  - Beras 1 kg sekarang bisa dijual
  - Bonus stok beras dari Abah Karta
  - +3 ulasan bintang 5 dari warga

**HASIL - TOLAK:**

- Reputasi: -4

  **Pop-up "Abah Karta Kecewa"**

  Pak Misran tidak membantu Abah Karta.

  - Reputasi -4
  - Beras belum bisa dijual di warung

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran! Beras saya laku keras di warung Bapak. Alhamdulillah. / **Pak Misran:** Alhamdulillah, Abah. Berasnya memang pulen.
- **Warga:** Kemarin Pak RT nanya, beras saya masih ada? Katanya enak. / **Pak Misran:** Wah, mantap, Abah. Nanti saya siapkan buat beliau.

*Cabang menolak:*

- **Warga:** Pak... saya akhirnya jual ke tengkulak. Ya sudah, rezekinya segitu. / **Pak Misran:** Semoga panen berikutnya lebih baik, Abah.

---

### 4.3 Persiapan Pengajian

- **Syarat muncul:** Level ≥ 2 · Hari ≥ 2

#### Tahap 1 - Masjid · Haji Doni (pukul 07.00-17.00)

  **Haji Doni:** Assalamualaikum, Pak Misran. Kebetulan sekali Bapak lewat.
  **Pak Misran:** Waalaikumsalam, Haji Doni. Kelihatannya sibuk sekali?
  **Haji Doni:** Sebentar lagi ada pengajian akbar, ustadznya datang dari Cianjur kota. Tempat wudhunya belum disikat, karpet juga belum digelar.
  **Haji Doni:** Anak-anak remaja masjid lagi ikut lomba ke kecamatan. Saya sendirian, encok saya kambuh pula.

**Pertanyaan:**

  **Haji Doni:** Bapak bisa bantu sebentar? Kira-kira satu jam.
**Pilihan jawaban:**

1. **"Bantu Haji Doni (1 jam)"**

  **Pak Misran:** Tentu, Haji Doni. Bapak duduk saja, biar saya yang kerjakan.

2. **"Maaf, saya sedang ada perlu"**

  **Pak Misran:** Aduh, maaf, Haji Doni. Saya sedang ada perlu.
  **Haji Doni:** Tidak apa-apa, Pak Misran. Semoga dagangannya laris. Nanti datang ke pengajian, ya.

3. **"Nanti saja"**

  **Pak Misran:** Nanti saya ke sini lagi ya, Haji Doni.
  **Haji Doni:** Baik, saya di sini sampai sore.

**HASIL - BANTU:**

- Reputasi: +3
- Barang baru terbuka: sayur

  **Pop-up "Barang Baru Terbuka!"**

  Kebun Bu Haji menitipkan hasil panennya di warung.

  - Sayuran (cabai, bawang, tomat) sekarang bisa dijual
  - Bonus stok sayuran
  - +3 ulasan bintang 5 dari warga

**HASIL - TOLAK:**


  **Pop-up "Lain Kali, Ya"**

  Haji Doni memaklumi, Pak Misran sedang sibuk.

  - Tidak ada perubahan

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran, jamaah memuji tempat wudhunya bersih sekali. Terima kasih, ya. / **Pak Misran:** Sama-sama, Haji Doni. Senang bisa membantu.
- **Warga:** Sayuran dari kebun istri saya laku di warung Bapak? Alhamdulillah. / **Pak Misran:** Laku, Haji Doni. Ibu-ibu senang, masih segar katanya.

*Cabang menolak:*

- **Warga:** Pengajian kemarin alhamdulillah lancar. Lain kali ikut, ya, Pak Misran. / **Pak Misran:** Insyaallah, Haji Doni.
- **Warga:** Jangan lupa sholat berjamaah, Pak Misran. Warung boleh ramai, masjid juga harus ramai. / **Pak Misran:** Siap, Haji Doni. Insyaallah.

---

### 4.4 Surat untuk Emak

- **Syarat muncul:** Level ≥ 2 · Hari ≥ 2

#### Tahap 1 - Pesantren · Kang Hasan (pukul 15.00-21.00)

  *Kang Hasan berdiri sendirian di halaman pesantren, menggenggam selembar surat yang sudah lusuh.*
  **Pak Misran:** Assalamualaikum, Kang Hasan. Kok melamun sendirian?
  **Kang Hasan:** Waalaikumsalam, Pak Misran. Ini... surat terakhir dari Emak saya.
  **Kang Hasan:** Emak meninggal tahun lalu, Pak. Waktu itu saya nggak bisa pulang, nggak ada ongkos. Saya cuma bisa mendoakan dari sini.
  **Kang Hasan:** Di surat ini Emak minta saya jadi hafiz. Tinggal lima juz lagi... tapi akhir-akhir ini hafalan saya sering hilang.
  **Kang Hasan:** Kang Fadil, sahabat saya dari kecil, sudah dua hari demam. Saya yang merawat, tapi uang kiriman bulan ini sudah habis buat beras pondok.

**Pertanyaan:**

  **Pak Misran:** (Apa yang dilakukan Pak Misran?)
**Pilihan jawaban:**

1. **"Bawakan obat & temani mereka (Rp20.000)"**

  **Pak Misran:** Tunggu sebentar ya, Kang. Bapak ambilkan obat di warung.

2. **"Doakan, lalu pamit"**

  **Pak Misran:** Sabar ya, Kang. Bapak doakan Kang Fadil cepat sembuh dan hafalanmu lancar.
  **Kang Hasan:** Aamiin. Terima kasih, Pak Misran.

3. **"Nanti saja"**

  **Pak Misran:** Kang, Bapak ke warung dulu sebentar, ya.
  **Kang Hasan:** Iya, Pak. Saya di sini sampai Isya.

**HASIL - BANTU:**

- Reputasi: +3
- Barang baru terbuka: obat
- Pelanggan: Kang Fadil 1,5x lebih sering, Kang Hasan 1,5x lebih sering

  **Pop-up "Hati yang Tersentuh"**

  Ustadz pesantren mendengar kebaikan Pak Misran dan memintanya menyediakan obat warung untuk para santri.

  - Obat warung sekarang bisa dijual
  - Santri lebih sering belanja di warung
  - +3 ulasan bintang 5 dari warga

**HASIL - TOLAK:**


  **Pop-up "Cerita Selesai"**

  Pak Misran mendoakan Kang Hasan dan Kang Fadil.

  - Tidak ada perubahan

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran! Alhamdulillah hafalan saya sudah nambah dua juz. / **Pak Misran:** Masyaallah, Kang Hasan. Emakmu pasti tersenyum di sana.
- **Warga:** Pak, nanti kalau saya khatam, Bapak datang ke wisudanya, ya. Bapak kan sudah seperti orang tua saya. / **Pak Misran:** Insyaallah, Kang. Bapak pasti datang.
- **Warga:** Pak, saya sudah sehat. Obat dari Bapak manjur sekali. / **Pak Misran:** Alhamdulillah, Kang Fadil. Jaga kesehatan, ya.

*Cabang menolak:*

- **Warga:** Pak, Kang Fadil sudah sembuh. Kemarin dibantu ustadz. / **Pak Misran:** Alhamdulillah. Maaf ya, Kang, kemarin Bapak belum bisa banyak membantu.

---

### 4.5 Layangan Dimas

- **Syarat muncul:** Level ≥ 1 · Hari ≥ 3 · **JANJI** (hanya hari libur warung)

#### Tahap 1 - Sawah · Dimas (pukul 14.00-18.00)

  *Dimas berdiri di pematang sawah sambil menatap ke atas pohon kelapa. Benang layangan menjuntai dari pelepahnya.*
  **Pak Misran:** Lho, Dimas? Kok bengong di sini?
  **Dimas:** Layangan saya nyangkut, Pak Misran... Ini layangan buatan almarhum Kakek. Satu-satunya yang masih ada.
  **Dimas:** Saya sudah coba lempar pakai sandal, malah sandalnya ikut nyangkut. Hehe...
  **Dimas:** Sebentar lagi ada lomba layangan di lapangan SD. Kalau layangannya rusak, saya nggak bisa ikut.

**Pertanyaan:**

  **Pak Misran:** (Bantu ambilkan layangan Dimas?)
**Pilihan jawaban:**

1. **"Ambilkan pakai galah bambu (30 menit)"**

  **Pak Misran:** Sabar, Dim. Di saung biasanya ada galah bambu. Bapak coba, ya.

2. **"Jangan dipanjat, berbahaya"**

  **Pak Misran:** Dim, pohonnya tinggi, jangan dipanjat, ya. Bahaya. Minta tolong Abah Karta nanti sore saja.
  **Dimas:** Iya, Pak... (menunduk)

3. **"Nanti saja"**

  **Pak Misran:** Bapak ke warung dulu, ya. Nanti Bapak lewat sini lagi.
  **Dimas:** Iya, Pak. Saya tunggu di sini.

**HASIL - BANTU:**

- Reputasi: +2
- Pelanggan: Dimas 1,5x lebih sering, Neng Shinta 1,3x lebih sering

  **Pop-up "Layangan Kembali Terbang"**

  Beberapa hari kemudian layangan Dimas juara dua di lomba. Anak-anak sekolah ramai membicarakan Pak Misran.

  - Pelajar lebih sering jajan di warung
  - +2 ulasan bintang 5 dari warga

**HASIL - TOLAK:**


  **Pop-up "Cerita Selesai"**

  Pak Misran mengingatkan Dimas supaya berhati-hati.

  - Tidak ada perubahan

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran! Layangan Kakek juara dua, lho. Pialanya saya taruh di samping foto Kakek. / **Pak Misran:** Masyaallah, hebat, Dim. Kakekmu pasti bangga.
- **Warga:** Pak, ajarin bikin layangan dong. Kata Ibu, dulu Bapak jago main layangan. / **Pak Misran:** Wah, itu sudah lama sekali. Boleh, nanti hari Minggu.

*Cabang menolak:*

- **Warga:** Pak, layangan saya akhirnya diambilkan Abah Karta. Sobek sedikit, tapi masih bisa terbang. / **Pak Misran:** Syukurlah, Dim. Hati-hati mainnya, ya.

---

### 4.6 Si Neo Hilang

- **Syarat muncul:** Level ≥ 1 · Hari ≥ 4

#### Tahap 1 - Rumah Warga · Mba Giska (pukul 08.00-18.00)

  **Mba Giska:** Pak Misran, ya? Maaf ganggu, Pak... lihat kucing putih krem nggak? Bulunya lebat, namanya Neo.
  **Mba Giska:** Saya bawa dia dari kota waktu pindah ke Cianjur. Di kota dia nggak pernah keluar rumah, jadi belum kenal jalan di kampung.
  **Mba Giska:** Sudah dua hari nggak pulang. Saya juga belum kenal banyak orang di sini, bingung mau nanya ke siapa.
  **Pak Misran:** Waduh, kasihan. Terakhir dilihat di mana, Mba?
  **Mba Giska:** Kata tetangga sebelah, Neo suka main ke arah masjid. Mungkin dikasih makan sama jamaah.

**Pertanyaan:**

  **Pak Misran:** (Bantu mencari si Neo?)
**Pilihan jawaban:**

1. **"Saya bantu cari di sekitar masjid"**

  **Pak Misran:** Biar saya cari, Mba. Kebetulan saya sering lewat masjid.
  **Mba Giska:** Beneran, Pak? Makasih banyak, Pak Misran!
  *Cari si Neo di area Masjid. Tanyakan pada Mang Ujang yang sedang bekerja di sana.*

2. **"Maaf, saya sedang sibuk"**

  **Pak Misran:** Maaf, Mba, saya sedang sibuk. Coba diumumkan di grup RT, ya. Warga sini baik-baik, pasti ada yang bantu.
  **Mba Giska:** Iya, Pak... nanti saya coba.

3. **"Nanti saja"**

  **Pak Misran:** Nanti kalau lewat masjid saya lihat-lihat, ya, Mba.
  **Mba Giska:** Iya, Pak. Saya di sini terus nungguin Neo.

#### Tahap 2 - Masjid · Mang Ujang (pukul 07.00-22.00)

  **Pak Misran:** Mang Ujang, lihat kucing putih krem yang bulunya lebat, nggak?
  **Mang Ujang:** Oh, kucing putih yang bulunya lebat itu? Ada, Pak! Dari kemarin ngumpet di dekat sini, nggak mau pergi.
  **Mang Ujang:** Kakinya kayaknya keseleo. Sudah saya kasih ikan asin sedikit, kasihan. Itu dia, Pak, di dekat bedug!
  *Cari si Neo di dekat bedug masjid (ada tanda merah di atasnya).*

*(tahap ini otomatis lanjut ke tahap berikutnya)*

#### Tahap 3 - Masjid · Si Neo (pukul 07.00-22.00)

  *Si Neo meringkuk, kaki depannya diangkat sedikit. Ia mengeong pelan melihat Pak Misran.*

**Pertanyaan:**

  **Pak Misran:** (Apa yang dilakukan Pak Misran?)
**Pilihan jawaban:**

1. **"Bawa Neo pelan-pelan dan antar pulang"**

  *Pak Misran berjongkok dan mengelus kepalanya. Si Neo mengeong pelan, lalu mau digendong.*
  **Pak Misran:** Ayo pulang, Neo. Mba Giska sudah nungguin kamu.
  *Antar si Neo ke Mba Giska di area Rumah Warga.*

2. **"Tarik ekornya biar cepat ikut"**

  *Si Neo mendesis dan mundur. Kakinya sedang sakit, jangan dipaksa.*

#### Tahap 4 - Rumah Warga · Mba Giska (pukul 07.00-22.00)

  **Mba Giska:** NEO! Ya ampun, Neo! (memeluk kucingnya)
  **Pak Misran:** Ketemu di masjid, Mba. Kakinya keseleo sedikit, dikompres air hangat saja.
  **Mba Giska:** Di kota, tetangga sebelah saja nggak saling kenal, Pak. Di sini saya belum lama, tapi sudah ditolong begini...
  **Mba Giska:** Makasih banyak, Pak Misran. Mulai sekarang saya belanja di warung Bapak terus, ya!

*(tahap ini otomatis dianggap membantu)*

**HASIL - BANTU:**

- Reputasi: +2
- Barang baru terbuka: makanan kucing
- Pelanggan: Mba Giska 1,6x lebih sering

  **Pop-up "Si Neo Pulang!"**

  Mba Giska bercerita di grup RT bahwa Pak Misran menemukan kucingnya. Warga baru dari kota itu jadi langganan setia warungmu.

  - Makanan kucing sekarang bisa dijual (Mba Giska yang menyarankan)
  - Mba Giska lebih sering belanja di warung
  - +2 ulasan bintang 5 dari warga

**HASIL - TOLAK:**


  **Pop-up "Cerita Selesai"**

  Mba Giska mengumumkan kucingnya yang hilang di grup RT.

  - Tidak ada perubahan

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran, si Neo sudah lincah lagi. Sekarang dia suka tidur di depan pintu, nungguin saya pulang kerja. / **Pak Misran:** Alhamdulillah, Mba. Jangan sampai main jauh-jauh lagi, ya.
- **Warga:** Pak, ikan asin di warung masih ada? Buat Neo, katanya sudah ketagihan gara-gara Mang Ujang. / **Pak Misran:** Hehe, nanti saya tanyakan ke supplier, Mba.
- **Warga:** Ternyata tinggal di kampung enak juga, Pak. Pagi-pagi udaranya segar, nggak kayak di kota. / **Pak Misran:** Betah-betah di sini, Mba Giska.
- **Warga:** Pak, kucing putih kemarin sudah pulang, ya? Bedugnya jadi sepi, hehe. / **Pak Misran:** Sudah, Mang. Makasih sudah dikasih makan.

*Cabang menolak:*

- **Warga:** Pak, si Neo akhirnya pulang sendiri, kakinya pincang. Alhamdulillah masih ketemu. / **Pak Misran:** Syukurlah, Mba. Maaf kemarin saya belum sempat bantu.

---

### 4.7 Hadiah Lomba HUT Sekolah

- **Syarat muncul:** Level ≥ 3 · Hari ≥ 3 · HARI SEKOLAH (bukan Minggu) · **JANJI** (hanya hari libur warung) · setelah quest "Ucup Ingin Sekolah" selesai

#### Tahap 1 - SD · Neng Shinta (pukul 13.00-17.00)

  **Neng Shinta:** Pak Misran! Kebetulan banget. Saya Shinta, yang suka beli pulsa di warung Bapak.
  **Pak Misran:** Oh, Neng Shinta. Lagi apa di SD? Bukannya sudah SMP?
  **Neng Shinta:** Hehe, saya alumni sini, Pak. Sekarang bantu Bu Guru jadi panitia lomba HUT sekolah buat adik-adik SD.
  **Neng Shinta:** Lombanya sudah siap semua: balap karung, makan kerupuk, tarik tambang. Tapi hadiahnya belum ada, uang kas sekolah nggak cukup.
  **Neng Shinta:** Kalau warung Bapak mau jadi sponsor, nanti nama warungnya kami tulis besar-besar di spanduk lomba, lho!

**Pertanyaan:**

  **Pak Misran:** (Hadiah lomba untuk adik-adik SD kira-kira Rp100.000. Jadi sponsor?)
**Pilihan jawaban:**

1. **"Jadi sponsor lomba (Rp100.000)"**

  **Pak Misran:** Boleh, Neng. Belikan buku tulis, pensil, sama piala kecil buat juaranya. Yang kalah juga kasih permen, ya.
  **Neng Shinta:** Yeay! Makasih, Pak Misran! Adik-adik pasti senang banget.
  *Neng Shinta bergegas memberi kabar ke Bu Guru. Nama warung Pak Misran akan dipasang di spanduk lomba.*

2. **"Maaf, belum bisa membantu"**

  **Pak Misran:** Maaf, Neng. Uang warung lagi dipakai buat kuliah Agus.
  **Neng Shinta:** Nggak apa-apa, Pak. Nanti saya coba tanya ke toko yang lain.

3. **"Nanti saja"**

  **Pak Misran:** Bapak pikirkan dulu ya, Neng.
  **Neng Shinta:** Iya, Pak. Saya di sini tiap pulang sekolah sampai sore.

**HASIL - BANTU:**

- Reputasi: +3
- Pelanggan: Ucup 1,3x lebih sering, Neng Shinta 1,4x lebih sering, Dimas 1,2x lebih sering

  **Pop-up "Warung Jadi Sponsor!"**

  Nama warung Pak Misran terpampang di spanduk lomba HUT SD. Anak-anak dan orang tua makin kenal warungmu.

  - Anak sekolah lebih sering mampir ke warung
  - +3 ulasan bintang 5 dari warga

**HASIL - TOLAK:**


  **Pop-up "Cerita Selesai"**

  Neng Shinta mencari sponsor di tempat lain. Lombanya tetap jalan, hadiahnya patungan para guru.

  - Tidak ada perubahan

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak, adik-adik SD masih ngomongin hadiah lomba kemarin. Bukunya dipakai buat sekolah, katanya! / **Pak Misran:** Alhamdulillah, Neng. Bapak ikut senang.
- **Warga:** Bu Guru titip salam, Pak. Katanya tahun depan minta tolong jadi sponsor lagi, hehe. / **Pak Misran:** Insyaallah, Neng. Kalau rezekinya ada.
- **Warga:** Pak Misran! Aku menang balap karung, hadiahnya buku tulis dari Bapak! / **Pak Misran:** Wah, hebat! Dipakai buat belajar, ya.

*Cabang menolak:*

- **Warga:** Lombanya jadi juga, Pak. Hadiahnya patungan guru-guru. / **Pak Misran:** Syukurlah, Neng.

---

### 4.8 Kasbon Bu Ida

- **Syarat muncul:** Level ≥ 4 · Hari ≥ 6 · **JANJI** (hanya hari libur warung) · **hari pasar** (tidak muncul Selasa & Kamis)

#### Tahap 1 - Pasar · Bu Ida (pukul 08.00-20.30, selama pasar buka)

  *Bu Ida duduk di lapaknya. Keranjang buahnya masih setengah penuh.*
  **Bu Ida:** Eh, Pak Misran... Pasar lagi sepi, Pak. Buah saya banyak yang nggak laku.
  **Bu Ida:** Padi suami saya juga kena wereng. Separuh sawah gagal panen.
  **Pak Misran:** Innalillahi... Sabar ya, Bu Ida.
  **Bu Ida:** Beras di rumah tinggal sedikit, anak-anak juga mau ujian. Suami saya malu mau ngutang ke warung.
  **Bu Ida:** Pak... boleh saya kasbon dulu? Beras, telur, sama minyak, kira-kira Rp60.000. Nanti saya lunasi kalau dagangan di pasar sudah ramai lagi.

**Pertanyaan:**

  **Pak Misran:** (Berikan kasbon kebutuhan dapur Rp60.000 untuk Bu Ida?)
**Pilihan jawaban:**

1. **"Berikan kasbon (Rp60.000)"**

  **Pak Misran:** Ambil saja di warung, Bu. Bayarnya nanti kalau sudah ada, saya catat di Buku Hutang.
  **Bu Ida:** Ya Allah... hatur nuhun pisan, Pak Misran. Saya nggak akan lupa.
  *Bu Ida bercerita ke ibu-ibu pengajian tentang kebaikan Pak Misran. Kasbonnya dicatat di Buku Hutang.*

2. **"Maaf, warung belum bisa kasbon"**

  **Pak Misran:** Maaf, Bu. Warung saya juga lagi pas-pasan, belum bisa kasbon.
  **Bu Ida:** Iya, Pak, saya ngerti... Nanti saya coba tanya ke saudara.

3. **"Nanti saja"**

  **Pak Misran:** Saya hitung uang warung dulu ya, Bu. Nanti saya ke sini lagi.
  **Bu Ida:** Iya, Pak. Saya di lapak sampai pasar tutup, jam sembilan malam.

**HASIL - BANTU:**

- Reputasi: +3
- Pelanggan: Bu Ida 1,4x lebih sering, Abah Karta 1,2x lebih sering
- Utang: Bu Ida Rp60.000 (dikembalikan 14 hari lagi)

  **Pop-up "Kasbon yang Berkah"**

  Kabar kebaikan Pak Misran menyebar dari mulut ke mulut. Ibu-ibu dan petani makin percaya pada warungmu.

  - Kasbon Rp60.000 dicatat di Buku Hutang (dilunasi 14 hari lagi)
  - Ibu-ibu dan petani lebih sering belanja di warung
  - +3 ulasan bintang 5 dari warga

**HASIL - TOLAK:**


  **Pop-up "Cerita Selesai"**

  Bu Ida meminjam beras dari saudaranya.

  - Tidak ada perubahan

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran, suami saya sudah dapat kerja borongan. Alhamdulillah, kasbonnya sudah lunas, ya, Pak. / **Pak Misran:** Alhamdulillah, Bu. Semoga panen berikutnya bagus.
- **Warga:** Anak-anak saya lulus ujian semua, Pak. Hatur nuhun, berkat beras dari warung Bapak. / **Pak Misran:** Masyaallah, ikut senang, Bu Ida.

*Cabang menolak:*

- **Warga:** Panen kemarin memang berat, Pak. Tapi alhamdulillah ada saudara yang bantu. / **Pak Misran:** Syukurlah, Bu. Semoga panen berikutnya lebih baik.

---

### 4.9 Surat dari Cucu

- **Syarat muncul:** Level ≥ 2 · Hari ≥ 5 · **JANJI** (hanya hari libur warung)

#### Tahap 1 - Rumah Warga · Nenek Sumi (pukul 09.00-17.00)

  *Nenek Sumi berdiri di depan rumahnya, memegang amplop putih dekat sekali ke wajahnya.*
  **Nenek Sumi:** Nak Misran... sini sebentar. Ini surat dari cucu Nenek, si Rara, yang kuliah di Jakarta.
  **Nenek Sumi:** Mata Nenek sudah rabun, tulisannya kecil-kecil. Ucup lagi nggak di rumah, padahal Nenek sudah nggak sabar pengin tahu isinya.

**Pertanyaan:**

  **Pak Misran:** (Bacakan surat untuk Nenek Sumi?)
**Pilihan jawaban:**

1. **"Bacakan suratnya"**

  **Pak Misran:** Boleh, Nek. Sini saya bacakan pelan-pelan.
  *"Assalamualaikum, Nenek sayang. Rara sehat di Jakarta. Kuliah keperawatan Rara lancar, nilai Rara bagus semua."*
  *"Rara kangen rengginang buatan Nenek. Kangen dipijitin Nenek sebelum tidur. Tunggu Rara pulang Lebaran nanti, ya, Nek."*
  *"Kalau Rara sudah jadi perawat, Rara yang gantian merawat Nenek. Nenek jangan capek-capek, ya."*
  **Nenek Sumi:** (terisak) Cucu Nenek... sudah besar, ya. Dulu masih Nenek gendong ke sawah.
  **Nenek Sumi:** Nak Misran... Nenek pengin dengar suaranya. Sudah setahun Nenek nggak dengar suara Rara.

2. **"Nanti saja, Nek"**

  **Pak Misran:** Nanti saya mampir lagi ya, Nek. Saya ke warung dulu.
  **Nenek Sumi:** Iya, Nak. Nenek di sini saja.

#### Tahap 2 - Rumah Warga · Nenek Sumi (pukul 07.00-22.00)

  **Pak Misran:** Nek, di surat ada nomor HP Rara. Bagaimana kalau kita telepon pakai HP saya? Bisa lihat wajahnya juga.
  **Nenek Sumi:** Bisa begitu, Nak? Nenek nggak ngerti HP...

**Pertanyaan:**

  **Pak Misran:** (Video call Rara dari HP Pak Misran?)
**Pilihan jawaban:**

1. **"Video call Rara (pulsa Rp5.000)"**

  *Tut... tut... Wajah seorang gadis berjilbab biru muncul di layar HP.*
  *"Nenek?! Ya Allah, Nenek! Rara kangen banget, Nek!"*
  **Nenek Sumi:** Raraaa... cucu Nenek. Kamu kurusan, Nak. Makan yang banyak, ya...
  *Nenek Sumi dan Rara mengobrol lama sekali. Pak Misran memegangi HP sambil tersenyum.*
  **Nenek Sumi:** Nak Misran, terima kasih. Hari ini Nenek bahagia sekali. Nanti Nenek bikinkan rengginang buat warungmu.

2. **"Ajak Nenek menulis surat balasan"**

  **Pak Misran:** Kalau begitu kita tulis surat balasan saja, Nek. Nenek yang bicara, saya yang menulis.
  **Nenek Sumi:** Iya, Nak. Bilang ke Rara, Nenek sehat, Nenek bangga...

**HASIL - BANTU:**

- Reputasi: +3
- Barang baru terbuka: rengginang
- Pelanggan: Nenek Sumi 1,5x lebih sering

  **Pop-up "Rindu yang Terobati"**

  Nenek Sumi bercerita ke seluruh kampung tentang video call dengan cucunya. Warga makin sayang pada Pak Misran.

  - Rengginang buatan Nenek Sumi dititipkan di warung
  - Nenek Sumi lebih sering mampir ke warung
  - +3 ulasan bintang 5 dari warga

**HASIL - TOLAK:**

- Reputasi: +1

  **Pop-up "Surat Balasan"**

  Surat balasan Nenek Sumi dikirim lewat kantor pos. Seminggu kemudian Rara membalas lagi.

  - +1 ulasan bintang 5 dari warga

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Nak Misran, kemarin Rara telepon lagi lewat HP tetangga. Katanya salam buat Pak Misran. / **Pak Misran:** Waalaikumsalam. Alhamdulillah, Nek.
- **Warga:** Rengginangnya sudah Nenek jemur. Nanti Nenek titip di warung, ya. / **Pak Misran:** Siap, Nek. Pasti laris.

*Cabang menolak:*

- **Warga:** Rara sudah balas surat Nenek, Nak. Nanti tolong bacakan lagi, ya. / **Pak Misran:** Tentu, Nek. Kapan saja.

---

### 4.10 Program Bantuan Warung

- **Syarat muncul:** Level ≥ 6 · Hari ≥ 10 · **JANJI** (hanya hari libur warung)

#### Tahap 1 - Warung · Mas Fariz (pukul 10.00-16.00)

  *Seorang pemuda berkaus hitam dan bercelana pendek menghampiri Pak Misran di depan warung. Senyumnya ramah, ponselnya tidak lepas dari tangan.*
  **Mas Fariz:** Assalamualaikum, Pak. Dengan Pak Misran, pemilik warung ini? Perkenalkan, saya Fariz dari Bandung, petugas lapangan Program Warung Mitra Sejahtera.
  **Mas Fariz:** Ini program bantuan untuk warung kecil dari distributor minuman, kerja sama dengan kecamatan. Warung yang terpilih dapat dana bantuan Rp1.000.000, plus spanduk gratis.
  **Pak Misran:** Satu juta? Kok bisa warung saya yang terpilih, Mas?
  **Mas Fariz:** Datanya dari pendataan UMKM bulan lalu, Pak. Ini kartu petugas saya, ini surat tugasnya, ada cap kecamatan.
  *Mas Fariz memperlihatkan kartu identitas berfoto dan surat berkop lengkap dengan stempel biru. Di ponselnya ada foto-foto pemilik warung lain tersenyum memegang uang dan spanduk.*
  **Mas Fariz:** Warung di kampung sebelah sudah cair kemarin, Pak. Pak RT di sini juga sudah saya kabari kok.
  **Mas Fariz:** Syaratnya cuma satu: ambil paket produk mitra dulu Rp150.000. Isinya minuman yang nanti bisa Bapak jual lagi, jadi uangnya nggak hilang, malah balik jadi dagangan.
  **Mas Fariz:** Begitu paketnya dibayar, dana Rp1.000.000 langsung saya ajukan. Sore ini sudah masuk. Tapi kuotanya tinggal dua warung, hari ini terakhir, Pak.

**Pertanyaan:**

  **Pak Misran:** (Bayar paket Rp150.000 ke Mas Fariz supaya dapat bantuan Rp1.000.000?)
**Pilihan jawaban:**

1. **"Ikut program (bayar Rp150.000)"**

  **Pak Misran:** Ya sudah, Mas. Ini Rp150.000. Rezeki jangan ditolak.
  **Mas Fariz:** Siap, Pak! Paketnya diantar kurir besok pagi, dananya cair sore ini. Selamat ya, Pak Misran!
  *Mas Fariz mencatat sesuatu di ponselnya, berpamitan, lalu bergegas berjalan ke arah rumah warga.*

2. **"Uang saya kurang, Mas (bayar Rp100.000)"**

  **Pak Misran:** Mas, uang di laci saya nggak sampai Rp150.000. Gimana, ya?
  **Mas Fariz:** Waduh, Pak... Ya sudah, khusus Bapak Rp100.000 saja. Sisanya nanti dipotong dari dana bantuannya.
  **Mas Fariz:** Yang penting Bapak terdaftar hari ini. Sayang sekali kalau kuotanya lewat, Pak. Rp1.000.000 lho.
  **Pak Misran:** Ya sudah, Mas. Ini Rp100.000.
  *Mas Fariz cepat-cepat memasukkan uangnya ke saku, berpamitan, lalu bergegas berjalan ke arah rumah warga.*

3. **"Tanya Pak RT dulu"**

  **Pak Misran:** Sebentar ya, Mas. Saya telepon Pak RT dulu.
  **Mas Fariz:** Eh... nggak usah repot, Pak. Nanti kuotanya keburu habis, lho.
  *Mas Fariz mendadak gelisah. Sebelum telepon tersambung, ia pamit buru-buru, katanya ada janji di kampung lain.*

4. **"Nanti saja"**

  **Pak Misran:** Saya pikir-pikir dulu ya, Mas.
  **Mas Fariz:** Jangan kelamaan, Pak. Kuotanya hari ini saja. Saya masih di sekitar sini sampai sore.

#### Tahap 2 - Rumah Warga · Pak RT (pukul 16.00-22.00)

  *Uang yang dijanjikan tidak pernah masuk. Nomor Mas Fariz juga sudah tidak aktif.*
  **Pak RT:** Pak Misran! Ada pemuda dari kota ngaku petugas program bantuan warung, ya?
  **Pak Misran:** Iya, Pak RT. Saya sudah bayar paketnya. Katanya dananya langsung cair...
  **Pak RT:** Astagfirullah... Itu penipu, Pak. Nggak ada program begitu. Suratnya palsu, stempelnya palsu. Warung di kampung sebelah juga kena.
  **Pak Misran:** Ya Allah... Kok saya bisa percaya, ya.
  **Pak RT:** Orangnya pintar ngomong, Pak. Ingat: bantuan resmi nggak pernah minta kita bayar duluan. Saya kabari grup biar warga lain hati-hati.

**Pertanyaan:**

  **Pak Misran:** (Uang yang sudah dibayar tidak bisa kembali.)
**Pilihan jawaban:**

1. **"Ikhlaskan, jadikan pelajaran"**

  **Pak Misran:** Jadi pelajaran buat saya, Pak RT. Tolong dikabari ke warga, ya.
  **Pak RT:** Pasti, Pak. Yang sabar, ya.

**HASIL - BANTU:**

- Reputasi: +2
- Pesan WA: Pak RT: "Warga, hati-hati! Ada pemuda ngaku petugas "Program Warung Mitra Sejahtera", minta bayar Rp150.000 dulu supaya dapat bantuan Rp1.000.000. Itu PENIPUAN. Alhamdulillah Pak Misran nggak ketipu. Bantuan resmi nggak pernah minta bayar duluan."

  **Pop-up "Lolos dari Penipuan"**

  Untung Pak Misran bertanya ke Pak RT dulu. Mas Fariz ternyata penipu yang mengaku petugas program bantuan.

  - Uang Rp150.000 selamat
  - Pak RT mengingatkan warga di grup
  - +2 ulasan baik dari warga

**HASIL - TOLAK:**

- Pesan WA: Pak RT: "Warga, hati-hati! Ada pemuda ngaku petugas "Program Warung Mitra Sejahtera", minta bayar Rp150.000 dulu supaya dapat bantuan Rp1.000.000. Itu PENIPUAN, sudah ada korban di kampung kita. Bantuan resmi nggak pernah minta bayar duluan."

  **Pop-up "Kena Tipu!"**

  Mas Fariz ternyata penipu. Paket tidak pernah datang dan dana Rp1.000.000 tidak pernah ada.

  - Uang yang dibayar ke Mas Fariz hilang
  - Bantuan resmi tidak pernah minta bayar duluan
  - Kalau ragu, tanya Pak RT dulu

---

### 4.11 Snack Rapat Pak Rudi

- **Syarat muncul:** Level ≥ 5 · Hari ≥ 4 · bukan Ramadan

#### Tahap 1 - Warung · Pak Rudi (pukul 07.00-10.00)

  **Pak Rudi:** Pak Misran! Untung ketemu. Saya lagi pusing, Pak.
  **Pak Misran:** Kenapa, Pak Rudi? Pagi-pagi sudah kusut begitu mukanya.
  **Pak Rudi:** Kantor saya ada rapat besar sama orang dinas. Katering langganan mendadak batal. Butuh 30 kotak snack.
  **Pak Rudi:** Bapak bisa siapkan dari warung? Isinya kue kering dan air mineral. Nanti saya bayar Rp250.000 waktu diantar.
  *Untuk belanja bahan dan kotaknya, Pak Misran harus keluar modal dulu sekitar Rp150.000.*

**Pertanyaan:**

  **Pak Misran:** (Keluar modal Rp150.000 dulu, nanti dibayar Rp250.000. Terima pesanan Pak Rudi?)
**Pilihan jawaban:**

1. **"Sanggup, saya siapkan (modal Rp150.000)"**

  **Pak Misran:** Insyaallah sanggup, Pak Rudi. Saya siapkan sekarang.
  **Pak Rudi:** Alhamdulillah! Antar ke depan masjid, ya, Pak. Saya tunggu di sana.
  *Pak Misran berbelanja dan mengemas 30 kotak snack. Antar ke Pak Rudi di depan masjid.*

2. **"Maaf, modalnya belum ada"**

  **Pak Misran:** Maaf, Pak Rudi. Uang warung lagi pas-pasan, nggak berani keluar modal segitu.
  **Pak Rudi:** Oh, iya, nggak apa-apa, Pak. Saya cari ke toko kue di kota saja.

3. **"Nanti saya kabari"**

  **Pak Rudi:** Jangan lama-lama, Pak. Saya di sini sampai jam sepuluh.

#### Tahap 2 - Masjid · Pak Rudi (pukul 07.00-22.00)

  **Pak Misran:** Pak Rudi, ini 30 kotak snack-nya.
  **Pak Rudi:** Masyaallah, rapi sekali, Pak! Orang dinas pasti senang. Ini Rp250.000, sesuai janji.
  **Pak Rudi:** Nanti kalau kantor ada acara lagi, saya pesan ke Bapak saja. Teman-teman kantor juga saya suruh mampir ke warung.

*(tahap ini otomatis dianggap membantu)*

**HASIL - BANTU:**

- Reputasi: +2
- Uang masuk: Rp250.000
- Keramaian warung: +3%
- Barang baru terbuka: soda
- Pelanggan: Pak Rudi 1,4x lebih sering

  **Pop-up "Pesanan Lunas!"**

  Pak Rudi membayar pesanan snack rapat. Teman-teman kantornya ketagihan soda dingin dari warung, jadi sales minuman mulai menitipkan soda.

  - Soda kaleng sekarang bisa dijual
  - Dibayar Rp250.000 (untung Rp100.000)
  - Warung 3% lebih ramai
  - Pak Rudi lebih sering belanja
  - +2 ulasan bintang 5

**HASIL - TOLAK:**

- Pelanggan: Pak Rudi 0,7x lebih sering

  **Pop-up "Cerita Selesai"**

  Pak Rudi membeli snack di toko kue kota.

  - Pak Rudi agak jarang mampir

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran, orang dinas kemarin nanya snack-nya beli di mana. Saya bilang warung Bapak! / **Pak Misran:** Alhamdulillah, makasih promosinya, Pak Rudi.

*Cabang menolak:*

- **Warga:** Rapat kemarin lancar, Pak. Snack-nya beli di kota, mahal juga ternyata. / **Pak Misran:** Syukurlah lancar, Pak Rudi.

---

### 4.12 Motor Kang Asep Mogok

- **Syarat muncul:** Level ≥ 3 · Hari ≥ 5

#### Tahap 1 - SD · Kang Asep (pukul 15.00-20.00)

  **Kang Asep:** Aduh, aduh... Motor saya mogok lagi, sekarang saya tinggal di bengkel. Rantainya putus, kampas remnya juga habis.
  **Pak Misran:** Kenapa, Kang Asep? Motornya rewel?
  **Kang Asep:** Iya, Pak Misran. Bengkel minta Rp120.000. Saya belum dapat orderan dari pagi.
  **Kang Asep:** Kalau motor nggak jalan, saya nggak bisa narik. Anak istri makan apa nanti...

**Pertanyaan:**

  **Pak Misran:** (Pinjami Kang Asep Rp120.000? Ia berjanji mengembalikan dalam beberapa hari.)
**Pilihan jawaban:**

1. **"Pinjami Rp120.000"**

  **Pak Misran:** Pakai ini dulu, Kang. Benerin motornya, biar bisa narik lagi.
  **Kang Asep:** Ya Allah, Pak Misran... Hatur nuhun pisan! Tiga hari lagi saya kembalikan, saya antar ke warung.
  **Kang Asep:** Penumpang saya nanti saya ajak mampir ke warung Bapak. Janji!
  *Pinjaman Kang Asep dicatat di Buku Hutang.*

2. **"Maaf, belum bisa"**

  **Pak Misran:** Maaf, Kang. Uang saya juga lagi dipakai buat stok warung.
  **Kang Asep:** Iya, Pak, nggak apa-apa... Nanti saya cari pinjaman lain.

3. **"Nanti dulu"**

  **Kang Asep:** Iya, Pak. Saya masih di sini nunggu anak-anak pulang les.

**HASIL - BANTU:**

- Keramaian warung: +2%
- Pelanggan: Kang Asep 1,5x lebih sering
- Utang: Kang Asep Rp120.000 (dikembalikan 3 hari lagi)

  **Pop-up "Kang Asep Narik Lagi"**

  Motor Kang Asep sudah jalan lagi. Ia sering mengajak penumpangnya mampir ke warung.

  - Pinjaman Rp120.000 dicatat di Buku Hutang (dikembalikan 3 hari lagi)
  - Warung 2% lebih ramai
  - Kang Asep lebih sering belanja

**HASIL - TOLAK:**

- Pelanggan: Kang Asep 0,7x lebih sering

  **Pop-up "Cerita Selesai"**

  Kang Asep meminjam uang ke rentenir untuk memperbaiki motornya.

  - Kang Asep agak jarang mampir

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran, motor saya sekarang ngebut! Penumpang saya ajak mampir terus ke warung, hehe. / **Pak Misran:** Alhamdulillah, Kang. Hati-hati bawa motornya.

*Cabang menolak:*

- **Warga:** Bunga pinjaman rentenir itu mencekik, Pak... Ya sudah, dijalani saja. / **Pak Misran:** Yang sabar, Kang. Semoga cepat lunas.

---

### 4.13 Istri Kang Dadan Melahirkan

- **Syarat muncul:** Level ≥ 4 · Hari ≥ 7

#### Tahap 1 - Warung · Kang Dadan (pukul 17.00-21.00)

  **Kang Dadan:** Pak Misran... maaf ganggu. Boleh bicara sebentar?
  **Pak Misran:** Boleh, Kang Dadan. Kok kelihatan gelisah?
  **Kang Dadan:** Istri saya sudah waktunya melahirkan, Pak. Bu bidan minta Rp150.000 dulu, tapi gaji kurir baru cair minggu depan.
  **Kang Dadan:** Saya sudah tanya ke mana-mana, belum ada yang bisa bantu...

**Pertanyaan:**

  **Pak Misran:** (Pinjami Kang Dadan Rp150.000? Ia akan mengembalikannya setelah gajian.)
**Pilihan jawaban:**

1. **"Pinjami Rp150.000"**

  **Pak Misran:** Ini, Kang. Cepat ke bidan, jangan sampai istrimu menunggu.
  **Kang Dadan:** Ya Allah, Pak... Hatur nuhun! Lima hari lagi saya kembalikan.
  **Kang Dadan:** Mulai sekarang belanjaan warung Bapak selalu saya antar paling dulu!
  *Pinjaman Kang Dadan dicatat di Buku Hutang.*

2. **"Maaf, tidak bisa"**

  **Pak Misran:** Maaf, Kang Dadan. Uang saya lagi habis buat kulakan stok.
  **Kang Dadan:** Iya, Pak... Saya coba pinjam ke bos saja.

**HASIL - BANTU:**

- Reputasi: +1
- Kurir: 20% lebih cepat datang
- Utang: Kang Dadan Rp150.000 (dikembalikan 5 hari lagi)
- Pesan WA: Kang Dadan: "(pesan suara) Pak Misran, anak saya sudah lahir, laki-laki, sehat. Alhamdulillah. Hatur nuhun pisan bantuannya, Pak."

  **Pop-up "Bayi Kang Dadan Lahir!"**

  Anak Kang Dadan lahir dengan selamat. Kini belanjaan warung Pak Misran selalu diantar paling dulu.

  - Pinjaman Rp150.000 dicatat di Buku Hutang (dikembalikan 5 hari lagi)
  - Kurir belanja 20% lebih cepat datang
  - +1 ulasan bintang 5

**HASIL - TOLAK:**

- Kurir: 15% lebih lambat datang

  **Pop-up "Cerita Selesai"**

  Kang Dadan meminjam uang ke bosnya. Ia jadi sungkan mampir ke warung.

  - Kurir belanja 15% lebih lama datang

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran! Anak saya sudah bisa senyum. Namanya saya kasih Misbah, mirip nama Bapak, hehe. / **Pak Misran:** Masyaallah, semoga jadi anak saleh, Kang.

*Cabang menolak:*

- **Warga:** Anak saya sudah lahir, Pak. Utang ke bos dipotong dari gaji tiap minggu. / **Pak Misran:** Selamat, Kang Dadan. Semoga sehat semua.

---

### 4.14 Perkakas Mang Ujang

- **Syarat muncul:** Level ≥ 4 · Hari ≥ 8

#### Tahap 1 - Masjid · Mang Ujang (pukul 07.00-12.00)

  **Mang Ujang:** Astagfirullah... Semua perkakas saya hilang, Pak Misran. Gergaji, bor, palu, semua diambil maling semalam.
  **Pak Misran:** Ya Allah, Mang Ujang! Terus kerjaannya bagaimana?
  **Mang Ujang:** Besok saya dapat borongan renovasi rumah Pak Kades. Kalau nggak ada alat, borongannya dikasih orang lain.
  **Mang Ujang:** Perkakas bekas di pasar Rp200.000, Pak. Saya nggak pegang uang sama sekali.

**Pertanyaan:**

  **Pak Misran:** (Bantu Mang Ujang Rp200.000? Ia hanya sanggup mengembalikan separuhnya.)
**Pilihan jawaban:**

1. **"Bantu Rp200.000"**

  **Pak Misran:** Ini, Mang. Beli perkakasnya, jangan sampai borongannya lepas.
  **Mang Ujang:** Pak Misran... saya cuma bisa ganti Rp100.000 minggu ini. Sisanya saya bayar pakai tenaga, ya?
  **Pak Misran:** Sudah, nggak usah dipikirkan. Yang penting kerjaannya jalan.
  *Rp100.000 dicatat di Buku Hutang.*

2. **"Maaf, tidak bisa"**

  **Pak Misran:** Maaf, Mang. Saya juga lagi nabung buat Agus.
  **Mang Ujang:** Iya, Pak. Saya pinjam alat ke saudara saja, semoga dikasih.

3. **"Nanti saya pikirkan"**

  **Mang Ujang:** Saya di masjid sampai Zuhur, Pak. Bantu bersih-bersih, daripada nganggur.

**HASIL - BANTU:**

- Reputasi: +3
- Keramaian warung: +2%
- Pelanggan: Mang Ujang 1,5x lebih sering
- Utang: Mang Ujang Rp100.000 (dikembalikan 4 hari lagi)

  **Pop-up "Borongan Selamat"**

  Mang Ujang dapat borongan renovasi. Para kuli bangunannya tiap hari beli kopi dan gorengan di warung.

  - Rp100.000 dikembalikan 4 hari lagi (Buku Hutang)
  - Warung 2% lebih ramai
  - Mang Ujang lebih sering belanja
  - +3 ulasan bintang 5

**HASIL - TOLAK:**

- Pelanggan: Mang Ujang 0,7x lebih sering

  **Pop-up "Cerita Selesai"**

  Mang Ujang kehilangan borongannya.

  - Mang Ujang agak jarang mampir

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Rumah Pak Kades hampir beres, Pak. Kuli-kuli saya betah ngopi di warung Bapak. / **Pak Misran:** Alhamdulillah, Mang. Semoga borongannya nambah terus.

*Cabang menolak:*

- **Warga:** Sekarang saya jadi kuli harian dulu, Pak. Pelan-pelan nabung beli alat. / **Pak Misran:** Semangat, Mang Ujang.

---

### 4.15 Kitab Kang Fadil

- **Syarat muncul:** Level ≥ 2 · Hari ≥ 6

#### Tahap 1 - Pesantren · Kang Fadil (pukul 07.00-12.00)

  **Kang Fadil:** Assalamualaikum, Pak Misran...
  **Pak Misran:** Waalaikumsalam, Kang Fadil. Kok kelihatan bingung?
  **Kang Fadil:** Kitab saya ketumpahan air, Pak. Halamannya sobek dan luntur. Padahal sebentar lagi ujian hafalan, saya harus pakai kitab itu.
  **Kang Fadil:** Kitab baru di toko kitab kota Rp80.000. Kiriman Emak bulan ini sudah habis buat bayar asrama...

**Pertanyaan:**

  **Pak Misran:** (Belikan Kang Fadil kitab baru, Rp80.000?)
**Pilihan jawaban:**

1. **"Belikan kitab (Rp80.000)"**

  **Pak Misran:** Ini, Kang. Beli kitab yang baru. Belajar yang sungguh-sungguh, ya.
  **Kang Fadil:** Jazakallah khair, Pak Misran! Insyaallah saya doakan warung Bapak berkah.
  **Kang Fadil:** Nanti teman-teman asrama saya ajak jajan di warung Bapak.

2. **"Pakai kitab teman dulu, ya"**

  **Pak Misran:** Coba pinjam kitab teman dulu, Kang. Bapak lagi belum ada.
  **Kang Fadil:** Iya, Pak. Nanti saya salin dari kitab Kang Hasan.

3. **"Nanti dulu"**

  **Kang Fadil:** Iya, Pak. Saya di sini sampai Zuhur, murojaah hafalan.

**HASIL - BANTU:**

- Reputasi: +3
- Keramaian warung: +2%
- Pelanggan: Kang Fadil 1,4x lebih sering, Kang Hasan 1,2x lebih sering

  **Pop-up "Lulus Ujian Hafalan"**

  Kang Fadil lulus ujian dengan nilai terbaik. Santri-santri asrama jadi sering jajan di warung.

  - Warung 2% lebih ramai
  - Para santri lebih sering belanja
  - +3 ulasan bintang 5

**HASIL - TOLAK:**

- Pelanggan: Kang Fadil 0,75x lebih sering

  **Pop-up "Cerita Selesai"**

  Kang Fadil menyalin kitab dari temannya semalaman.

  - Kang Fadil agak jarang mampir

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran, alhamdulillah hafalan saya lulus! Kitabnya saya jaga baik-baik. / **Pak Misran:** Masyaallah, selamat, Kang Fadil!

*Cabang menolak:*

- **Warga:** Ujian kemarin lumayan, Pak. Salinan kitab saya tulisannya berantakan, hehe. / **Pak Misran:** Yang penting hafalannya, Kang.

---

### 4.16 Lampu Kedip Zebra Cross

- **Syarat muncul:** Level ≥ 6 · Hari ≥ 9

#### Tahap 1 - Rumah Warga · Pak RT (pukul 16.00-21.00)

  **Pak RT:** Pak Misran, pas sekali. Saya lagi keliling minta sumbangan warga.
  **Pak RT:** Motor sering ngebut di zebra cross depan warung. Sudah beberapa kali warga hampir keserempet.
  **Pak RT:** Kami mau pasang lampu kedip dan rambu di kedua ujung jalan kampung, supaya kendaraan melambat. Kurangnya Rp150.000 lagi.
  **Pak Misran:** Wah, itu penting sekali, Pak RT. Warung saya juga pas di situ.

**Pertanyaan:**

  **Pak Misran:** (Sumbang kekurangan biaya lampu & rambu Rp150.000?)
**Pilihan jawaban:**

1. **"Sumbang Rp150.000"**

  **Pak Misran:** Biar saya tutup kekurangannya, Pak RT. Supaya cepat dipasang.
  **Pak RT:** Masyaallah! Hatur nuhun, Pak Misran. Minggu ini langsung kami pasang.

2. **"Maaf, belum bisa"**

  **Pak Misran:** Maaf, Pak RT. Bulan ini saya lagi berat, belanja stok lagi banyak.
  **Pak RT:** Iya, nggak apa-apa, Pak. Kami tunggu sumbangan warga lain dulu.

3. **"Nanti saya pikirkan"**

  **Pak RT:** Boleh, Pak. Saya di pos ronda sampai malam.

**HASIL - BANTU:**

- Reputasi: +3
- Keramaian warung: +3%
- Menyeberang: risiko kecelakaan turun 50%
- Pesan WA: Pak RT: "Alhamdulillah, lampu kedip dan rambu di kedua ujung jalan kampung sudah terpasang. Terima kasih Pak Misran yang menutup kekurangan biayanya."

  **Pop-up "Zebra Cross Terang"**

  Lampu kedip dan rambu terpasang di kedua ujung jalan kampung. Kendaraan lebih pelan, warga lebih aman, dan warung lebih ramai.

  - Menyeberang jauh lebih aman (kendaraan melambat)
  - Warung 3% lebih ramai
  - +3 ulasan bintang 5

**HASIL - TOLAK:**


  **Pop-up "Cerita Selesai"**

  Lampu kedip belum terpasang. Hati-hati menyeberang.

  - Kendaraan tetap ngebut di zebra cross

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Sejak ada lampu kedip dan rambu, motor jadi pelan-pelan lewat depan warung, Pak. Alhamdulillah. / **Pak Misran:** Alhamdulillah, Pak RT. Anak-anak juga aman nyeberang.

*Cabang menolak:*

- **Warga:** Sumbangan lampu kedip masih kurang, Pak. Sabar dulu, ya. / **Pak Misran:** Semoga cepat terkumpul, Pak RT.

---

### 4.17 Izin Agen Air Galon

- **Syarat muncul:** Level ≥ 3 · Hari ≥ 1

#### Tahap 1 - Rumah Warga · Pak RT (pukul 08.00-21.00)

  **Pak RT:** Pak Misran! Kebetulan. Tadi orang depot air isi ulang mampir ke pos ronda, nanyain warung Bapak.
  **Pak Misran:** Oh, soal galon titipan itu, Pak RT? Sudah lama nangkring di rak, tapi belum boleh saya jual.
  **Pak RT:** Nah, itu dia. Depotnya mau jadikan warung Bapak agen resmi. Syaratnya surat keterangan usaha dari RT dan RW.
  **Pak RT:** Biaya administrasi sama materai Rp75.000, Pak. Suratnya bisa saya urus hari ini juga.

**Pertanyaan:**

  **Pak Misran:** (Urus surat keterangan usaha agen galon, Rp75.000?)
**Pilihan jawaban:**

1. **"Urus suratnya (Rp75.000)"**

  **Pak Misran:** Bismillah, tolong diurus, Pak RT. Ini uangnya.
  **Pak RT:** Siap! Sore ini saya antar suratnya ke depot. Mulai besok galon di warung Bapak sudah resmi boleh dijual.

2. **"Nanti dulu, uangnya belum cukup"**

  **Pak RT:** Iya, Pak. Kapan saja Bapak siap, saya di pos ronda.

**HASIL - BANTU:**

- Reputasi: +1
- Barang baru terbuka: galon

  **Pop-up "Resmi Jadi Agen Galon!"**

  Surat keterangan usaha sudah keluar. Galon titipan depot sekarang boleh dijual.

  - Air galon isi ulang sekarang bisa dijual (popup game bilang untung Rp2.000 per galon; harga modal Rp5.500 → jual Rp8.000, jadi margin sebenarnya Rp2.500)
  - Galon titipan di rak langsung bisa dijual

---

### 4.18 Pangkalan Gas Resmi

- **Syarat muncul:** Level ≥ 4 · Hari ≥ 1

#### Tahap 1 - SD · Kang Asep (pukul 15.00-20.00)

  **Kang Asep:** Pak Misran! Saya baru dari agen LPG di kecamatan, saudara saya kerja di sana.
  **Kang Asep:** Katanya mereka cari pangkalan baru di kampung ini. Warung Bapak kan sudah ada tabung titipan, tinggal izinnya.
  **Pak Misran:** Wah, betul, Kang. Tabungnya sudah lama di rak, tapi belum berani saya jual tanpa izin.
  **Kang Asep:** Syaratnya uang jaminan tabung Rp200.000, Pak. Nanti saya yang antar berkasnya ke agen.

**Pertanyaan:**

  **Pak Misran:** (Bayar jaminan tabung Rp200.000 supaya warung jadi pangkalan LPG resmi?)
**Pilihan jawaban:**

1. **"Bayar jaminan (Rp200.000)"**

  **Pak Misran:** Ini, Kang. Tolong sampaikan ke agennya, ya.
  **Kang Asep:** Siap, Pak! Besok tanda pangkalannya sudah bisa dipasang. Ibu-ibu nggak perlu jauh-jauh lagi beli gas.

2. **"Nanti dulu"**

  **Kang Asep:** Iya, Pak. Saya mangkal di sini tiap sore, nunggu anak-anak pulang les.

**HASIL - BANTU:**

- Reputasi: +2
- Keramaian warung: +2%
- Barang baru terbuka: lpg

  **Pop-up "Pangkalan LPG Resmi!"**

  Warung Pak Misran jadi pangkalan LPG 3 kg resmi. Ibu-ibu sekampung beli gas di sini.

  - LPG 3 kg sekarang bisa dijual (popup game bilang untung Rp4.000 per tabung; harga modal Rp17.000 → jual Rp22.000, jadi margin sebenarnya Rp5.000)
  - Warung 2% lebih ramai
  - +2 ulasan bintang 5

---

### 4.19 Pesanan Arisan Ibu-Ibu

- **Syarat muncul:** Level ≥ 5 · Hari ≥ 1 · **JANJI** (hanya hari libur warung) · **hari pasar** (tidak muncul Selasa & Kamis)

#### Tahap 1 - Pasar · Bu Ida (pukul 08.00-20.30, selama pasar buka)

  **Bu Ida:** Eh, Pak Misran, mampir ke pasar juga? Ibu-ibu arisan mau masak besar buat syukuran kampung sebentar lagi.
  **Bu Ida:** Kami perlu gula pasir yang banyak. Garamnya sudah ada di warung Bapak, gulanya yang belum. Kalau beli di grosir Haji Maman, ibu-ibu repot bolak-balik naik angkot.
  **Bu Ida:** Kalau Bapak mau sediakan, kami langsung borong. Nanti seterusnya juga belanja di warung Bapak.
  *Untuk stok pertama gula pasir, Pak Misran harus keluar modal Rp100.000.* *(v1.4: dulu Rp150.000 untuk gula + teh celup.)*

**Pertanyaan:**

  **Pak Misran:** (Sediakan gula pasir dengan modal Rp100.000? Ibu-ibu langsung memborong Rp150.000.)
**Pilihan jawaban:**

1. **"Sediakan (modal Rp100.000)"**

  **Pak Misran:** Siap, Bu Ida. Besok pagi gula pasirnya sudah ada di warung.
  **Bu Ida:** Alhamdulillah! Ini uang borongannya Rp150.000, Pak. Sisanya nanti ibu-ibu belanja sendiri-sendiri.

2. **"Nanti dulu"**

  **Bu Ida:** Iya, Pak. Tapi jangan lama-lama, syukurannya sebentar lagi.

**HASIL - BANTU:**

- Uang masuk: Rp150.000 *(v1.4; dulu Rp220.000)*
- Keramaian warung: +2%
- Barang baru terbuka: gula *(v1.4: garam sudah terbuka lebih dulu)*
- Pelanggan: Bu Ida 1,3x lebih sering

  **Pop-up "Barang Baru Terbuka!"**

  Ibu-ibu arisan memborong gula pasir. Kini gula pasir jadi barang tetap di warung.

  - Gula pasir sekarang bisa dijual
  - Borongan Rp150.000 (untung Rp50.000)
  - Warung 2% lebih ramai

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Syukurannya rame, Pak. Teh manisnya enak, pada nanya beli tehnya di mana. / **Pak Misran:** Alhamdulillah, Bu Ida. Makasih sudah promosi.

---

### 4.20 Ucup Juara Kelas

- **Syarat muncul:** Level ≥ 5 · Hari ≥ 1 · HARI SEKOLAH (bukan Minggu) · bukan Ramadan · **JANJI** (hanya hari libur warung) · **setelah** quest "Ucup Ingin Sekolah" selesai dengan hasil **membantu**

> **Pernyataan developer** (Neo Paw Studio, [Threads](https://www.threads.com/@neopawstudio/post/Dfv_ejDk2Nj)): kalau Ucup dibantu di "Ucup Ingin Sekolah", cerita inilah yang muncul sebagai gantinya, dan cerita ini yang membuka susu kotak. Sebaliknya, Susu Sekolah baru bisa muncul kalau Ucup tidak dibantu.
#### Tahap 1 - SD · Ucup (pukul 08.00-13.00)

  **Ucup:** Pak Misran! Pak Misran! Ucup ranking satu di kelas!
  **Pak Misran:** Masyaallah, Cup! Hebat sekali kamu!
  **Ucup:** Bu Guru bilang yang juara boleh traktir teman sekelas. Tapi Ucup nggak punya uang, Pak... Nenek juga.
  **Ucup:** Ucup pengin traktir susu kotak buat teman-teman. Mereka yang dulu minjemin Ucup buku.

**Pertanyaan:**

  **Pak Misran:** (Bantu Ucup mentraktir teman sekelasnya?)
**Pilihan jawaban:**

1. **"Traktir susu kotak satu kelas (Rp90.000)"**

  **Pak Misran:** Nanti Bapak antar susu kotak buat satu kelas. Anggap hadiah juara dari Bapak.
  **Ucup:** Beneran, Pak?! Ucup mau bilang ke teman-teman, ini dari Pak Misran!

2. **"Belikan kue kecil saja (Rp40.000)"**

  **Pak Misran:** Bapak belikan kue kecil buat dibagi, ya. Uang Bapak lagi pas-pasan.
  **Ucup:** Nggak apa-apa, Pak! Makasih banyak! Nanti Ucup bilang ke Bu Guru.

3. **"Nanti dulu"**

  **Ucup:** Iya, Pak. Ucup di sini sampai pulang sekolah.

**HASIL - BANTU:**

- Reputasi: +3
- Barang baru terbuka: susu kotak
- Pelanggan: Ucup 1,3x lebih sering, Neng Shinta 1,2x lebih sering, Dimas 1,2x lebih sering

  **Pop-up "Barang Baru Terbuka!"**

  Anak-anak SD senang ditraktir. Sejak itu mereka sering mampir membeli susu kotak sebelum sekolah.

  - Susu kotak sekarang bisa dijual
  - Anak sekolah lebih sering belanja
  - +3 ulasan bintang 5

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran, teman-teman masih ngomongin susu kotak kemarin! Ucup mau tetap juara! / **Pak Misran:** Pertahankan, Cup. Nenek pasti bangga.

---

### 4.21 Susu Sekolah

- **Syarat muncul:** Level ≥ 5 · Hari ≥ 1 · hari sekolah (bukan Minggu) · bukan bulan Ramadan (hari 55-84) · hanya hari libur warung (sejak v1.0 hanya Jumat), dan itu pun hanya kalau ada janji untuk hari itu · setelah menolak "Ucup Ingin Sekolah" · setelah quest "Hadiah Lomba HUT Sekolah" selesai. Tempat: SD, pukul 13.00-17.00.

> **Pernyataan developer** (Neo Paw Studio lewat Threads). Semua syarat ini harus terpenuhi:
> 1. Warung sudah Level 5 atau lebih.
> 2. Waktu cerita "Ucup Ingin Sekolah", pemain harus memilih "tidak membantu Ucup".
> 3. Kalau Ucup dibantu, Susu Sekolah memang tidak akan pernah muncul.
> 4. Sebagai gantinya muncul cerita "Ucup Juara Kelas" (Ucup di SD, jam 08-13), dan cerita itu yang membuka susu kotak.
> 5. Cerita "Hadiah Lomba HUT Sekolah" (Neng Shinta) sudah selesai.
> 6. Bukan hari Minggu dan bukan bulan Ramadan (hari 55-84).
> 7. Di hari libur (Senin/Jumat), Neng Shinta hanya datang kalau memang ada janji untuk hari itu.
>
> Tempatnya di SD, jam 13.00-17.00. Misi yang tidak tercentang di daftar HP itu konsekuensi dari pilihan yang diambil, bukan bug yang perlu dikejar. Untuk sementara biarkan tidak tercentang; developer akan memperbaiki agar hilang dari list.
>
> Sumber: [@neopawstudio di Threads](https://www.threads.com/@neopawstudio/post/Dfv_ejDk2Nj)

*Catatan v1.0: hari libur warung kini hanya Jumat, jadi poin 7 di atas berlaku untuk hari Jumat.*

#### Tahap 1 - SD · Neng Shinta (pukul 13.00-17.00)

  **Neng Shinta:** Pak Misran! Bu Guru lagi cari warung yang bisa sediakan susu kotak buat adik-adik SD.
  **Neng Shinta:** Stok pertamanya sekitar Rp90.000, Pak. Nanti anak-anak bisa beli sendiri sebelum sekolah.

**Pertanyaan:**

  **Pak Misran:** (Sediakan susu kotak untuk anak-anak SD, Rp90.000?)
**Pilihan jawaban:**

1. **"Sediakan (Rp90.000)"**

  **Pak Misran:** Boleh, Neng. Bilang ke Bu Guru, susu kotaknya saya sediakan.
  **Neng Shinta:** Makasih, Pak! Adik-adik pasti senang.

2. **"Nanti dulu"**

  **Neng Shinta:** Iya, Pak. Saya di sini tiap pulang sekolah.

**HASIL - BANTU:**

- Reputasi: +3
- Barang baru terbuka: susu kotak
- Pelanggan: Ucup 1,3x lebih sering, Neng Shinta 1,2x lebih sering, Dimas 1,2x lebih sering

  **Pop-up "Barang Baru Terbuka!"**

  Anak-anak SD mulai membeli susu kotak di warung sebelum sekolah.

  - Susu kotak sekarang bisa dijual
  - Anak sekolah lebih sering belanja
  - +3 ulasan bintang 5

---

### 4.22 Hama Wereng di Sawah

- **Syarat muncul:** Level ≥ 3 · Hari ≥ 1 · setelah quest "Beras Abah Karta" selesai dengan menolong Abah

#### Tahap 1 - Sawah · Abah Karta (pukul 07.00-17.00)

  **Abah Karta:** Aduh, Pak Misran... Lihat ini, padinya kena wereng. Batangnya mulai kuning.
  **Pak Misran:** Astagfirullah, Abah. Masih bisa diselamatkan?
  **Abah Karta:** Masih, kalau cepat disemprot. Obat hamanya Rp150.000, tapi uang Abah habis buat bibit kemarin.
  **Abah Karta:** Kalau panen gagal, beras titipan di warung Bapak juga ikut habis...

**Pertanyaan:**

  **Pak Misran:** (Bantu Abah membeli obat hama Rp150.000? Abah berjanji membayar dengan hasil panen.)
**Pilihan jawaban:**

1. **"Bantu beli obat hama (Rp150.000)"**

  **Pak Misran:** Ayo, Abah. Kita beli sekarang, sekalian saya bantu semprot.
  *Pak Misran membantu Abah Karta menyemprot sawah sampai siang.*
  **Abah Karta:** Hatur nuhun, Pak. Nanti kalau panen, uangnya Abah ganti, ditambah beras sekarung buat Bapak.

2. **"Maaf, belum bisa"**

  **Pak Misran:** Maaf, Abah. Uang warung lagi dipakai buat Agus.
  **Abah Karta:** Iya, Pak... Abah coba pinjam ke kelompok tani saja.

**HASIL - BANTU:**

- Reputasi: +3
- Pelanggan: Abah Karta 1,4x lebih sering
- Utang: Abah Karta Rp200.000 (dikembalikan 6 hari lagi)

  **Pop-up "Sawah Selamat"**

  Padi Abah Karta selamat dari wereng. Abah berjanji mengganti uangnya dari hasil panen.

  - Abah membayar Rp200.000 dari hasil panen 6 hari lagi (Buku Hutang)
  - Abah Karta lebih sering belanja
  - +3 ulasan bintang 5

**HASIL - TOLAK:**

- Pelanggan: Abah Karta 0,7x lebih sering

  **Pop-up "Cerita Selesai"**

  Abah Karta meminjam obat hama ke kelompok tani. Sebagian sawahnya tetap gagal panen.

  - Abah Karta agak jarang mampir

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Padinya sudah menguning bagus, Pak. Wereng kapok, hehe. / **Pak Misran:** Alhamdulillah, Abah. Semoga panennya melimpah.

---

### 4.23 Laundry Mba Giska

- **Syarat muncul:** Level ≥ 1 · Hari ≥ 1 · **JANJI** (hanya hari libur warung) · setelah quest "Si Neo Hilang" selesai *(v1.4: dulu Level ≥ 6)*

#### Tahap 1 - Rumah Warga · Mba Giska (pukul 09.00-18.00)

  **Mba Giska:** Pak Misran! Saya mau buka usaha laundry kiloan di rumah. Banyak santri sama pekerja yang butuh.
  **Mba Giska:** Saya butuh Rinso buat nyuci dan Sunlight buat cuci piring, rutin tiap minggu. Bapak mau jadi pemasok saya?
  **Pak Misran:** Wah, boleh sekali, Mba. Tapi warung saya belum jual Rinso dan Sunlight.
  **Mba Giska:** Stok pertamanya kira-kira Rp120.000, Pak. Nanti pesanan pertama saya bayar Rp170.000 di muka.

**Pertanyaan:**

  **Pak Misran:** (Sediakan Rinso & Sunlight dengan modal Rp120.000? Mba Giska membayar pesanan pertama Rp170.000.)
**Pilihan jawaban:**

1. **"Jadi pemasok (modal Rp120.000)"**

  **Pak Misran:** Siap, Mba. Besok Rinso dan Sunlight sudah ada.
  **Mba Giska:** Deal! Ini Rp170.000 buat pesanan pertama. Nanti pelanggan laundry saya suruh belanja ke warung Bapak juga.

2. **"Nanti dulu"**

  **Mba Giska:** Oke, Pak. Saya masih beres-beres mesin cucinya kok.

**HASIL - BANTU:**

- Uang masuk: Rp170.000
- Keramaian warung: +2%
- Barang baru terbuka: **Sunlight** (dulu sabun) & **Rinso** (dulu deterjen)
- Pelanggan: Mba Giska 1,3x lebih sering, Kang Fadil 1,1x lebih sering, Kang Hasan 1,1x lebih sering

  **Pop-up "Barang Baru Terbuka!"**

  Laundry Mba Giska ramai. Warung Pak Misran jadi pemasok Rinso dan Sunlight.

  - Rinso & Sunlight sekarang bisa dijual
  - Pesanan pertama Rp170.000 (untung Rp50.000)
  - Warung 2% lebih ramai

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Laundry saya sudah 20 kilo sehari, Pak! Rinso-nya cepat habis, hehe. / **Pak Misran:** Alhamdulillah, Mba. Stoknya saya siapkan terus.

---

### 4.24 Loket Token Listrik

- **Syarat muncul:** Level ≥ 7 · Hari ≥ 1

#### Tahap 1 - Rumah Warga · Pak RT (pukul 16.00-21.00)

  **Pak RT:** Pak Misran, semalam rumah Nenek Sumi gelap. Token listriknya habis, konter terdekat sudah tutup.
  **Pak RT:** Warga minta saya cari warung yang bisa jual token listrik. Warung Bapak kan sudah ada konter pulsa.
  **Pak Misran:** Bisa, Pak RT. Tapi harus daftar loket dan isi deposit dulu, ya?
  **Pak RT:** Iya, pendaftaran loketnya Rp100.000. Biar warga nggak kegelapan lagi malam-malam.

**Pertanyaan:**

  **Pak Misran:** (Daftar loket token listrik, Rp100.000?)
**Pilihan jawaban:**

1. **"Daftar loket (Rp100.000)"**

  **Pak Misran:** Saya daftar hari ini, Pak RT. Mulai besok warga bisa beli token di warung.
  **Pak RT:** Alhamdulillah. Saya umumkan di grup RT.

2. **"Nanti dulu"**

  **Pak RT:** Boleh, Pak. Saya di pos ronda tiap sore.

**HASIL - BANTU:**

- Reputasi: +2
- Keramaian warung: +2%
- Barang baru terbuka: token listrik
- Pesan WA: Pak RT: "Bapak-Ibu, sekarang beli token listrik bisa di warung Pak Misran. Nggak usah jauh-jauh ke kecamatan lagi."

  **Pop-up "Barang Baru Terbuka!"**

  Warung Pak Misran resmi jadi loket token listrik.

  - Token listrik sekarang bisa dijual di konter pulsa
  - Warung 2% lebih ramai
  - +2 ulasan bintang 5

---

### 4.25 Dimas Masuk SMK

- **Syarat muncul:** Level ≥ 7 · Hari ≥ 1 · **JANJI** (hanya hari libur warung) · setelah quest "Layangan Dimas" selesai

#### Tahap 1 - Sawah · Dimas (pukul 14.00-18.00)

  **Dimas:** Pak Misran... Dimas keterima di SMK jurusan mesin.
  **Pak Misran:** Wah, selamat, Dim! Kok mukanya sedih?
  **Dimas:** Seragam praktik sama sepatu safety-nya Rp150.000, Pak. Bapak saya lagi nggak ada kerjaan. Takut nggak jadi sekolah.
  **Dimas:** Kalau Bapak bantu dulu, Dimas cicil separuhnya dari uang saku. Boleh, Pak?

**Pertanyaan:**

  **Pak Misran:** (Bantu biaya seragam Dimas Rp150.000? Ia akan mencicil separuhnya dari uang saku.)
**Pilihan jawaban:**

1. **"Bantu (Rp150.000)"**

  **Pak Misran:** Ini, Dim. Sekolah yang benar. Soal cicilan, separuh saja cukup.
  **Dimas:** Makasih, Pak! Dimas janji, minggu depan cicilannya Dimas antar ke warung!

2. **"Maaf, belum bisa"**

  **Pak Misran:** Maaf, Dim. Bapak juga lagi butuh buat Agus.
  **Dimas:** Iya, Pak. Dimas coba minta keringanan ke sekolah.

3. **"Nanti dulu"**

  **Dimas:** Iya, Pak. Dimas di sini sampai sore.

**HASIL - BANTU:**

- Reputasi: +3
- Keramaian warung: +1%
- Pelanggan: Dimas 1,4x lebih sering, Neng Shinta 1,1x lebih sering
- Utang: Dimas Rp75.000 (dikembalikan 7 hari lagi)

  **Pop-up "Dimas Bisa Sekolah"**

  Dimas mulai sekolah di SMK. Ia mencicil separuh bantuan Pak Misran dari uang sakunya.

  - Dimas mengembalikan Rp75.000 7 hari lagi (Buku Hutang)
  - Anak sekolah lebih sering belanja
  - +3 ulasan bintang 5

**HASIL - TOLAK:**

- Pelanggan: Dimas 0,75x lebih sering

  **Pop-up "Cerita Selesai"**

  Dimas mendapat keringanan dari sekolah, tapi harus memakai seragam bekas.

  - Dimas agak jarang mampir

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak, tadi praktik bongkar mesin motor! Seru banget! / **Pak Misran:** Mantap, Dim. Nanti benerin motor Kang Asep, ya, hehe.

---

### 4.26 Freezer Es Krim

- **Syarat muncul:** Level ≥ 7 · Hari ≥ 1 · **JANJI** (hanya hari libur warung)

#### Tahap 1 - Warung · Kang Dadan (pukul 10.00-17.00)

  **Kang Dadan:** Pak Misran, kantor saya sekarang juga distributor es krim. Mereka cari warung buat titip freezer.
  **Kang Dadan:** Saya langsung rekomendasikan warung Bapak. Warung paling ramai di kampung ini.
  **Pak Misran:** Wah, freezer? Anak-anak pasti senang. Syaratnya apa, Kang?
  **Kang Dadan:** Uang jaminan freezer Rp250.000, Pak. Freezernya tetap milik distributor, listriknya dari warung.

**Pertanyaan:**

  **Pak Misran:** (Bayar jaminan freezer es krim Rp250.000?)
**Pilihan jawaban:**

1. **"Pasang freezer (Rp250.000)"**

  **Pak Misran:** Ayo, Kang. Pasang di samping kulkas saja.
  **Kang Dadan:** Siap! Besok freezer sama es krimnya saya antar sekalian.

2. **"Nanti dulu"**

  **Kang Dadan:** Iya, Pak. Tawarannya masih berlaku kok.

**HASIL - BANTU:**

- Keramaian warung: +3%
- Barang baru terbuka: es krim
- Pelanggan: Ucup 1,2x lebih sering, Neng Shinta 1,15x lebih sering, Dimas 1,15x lebih sering

  **Pop-up "Barang Baru Terbuka!"**

  Freezer es krim terpasang. Anak-anak kampung berebut beli es krim sepulang sekolah.

  - Es krim sekarang bisa dijual (paling laris siang hari)
  - Warung 3% lebih ramai
  - Anak-anak lebih sering mampir

---

### 4.27 Umrah untuk Ibunda

- **Syarat muncul:** Level ≥ 9 · Hari ≥ 1 · setelah quest "Persiapan Pengajian" selesai

#### Tahap 1 - Masjid · Haji Doni (pukul 07.00-17.00)

  **Haji Doni:** Pak Misran, ibu saya sudah sepuh. Dari dulu beliau ingin sekali umrah sebelum ajal.
  **Haji Doni:** Tabungan saya hampir cukup, tapi kurang sedikit. Jamaah masjid sepakat patungan.
  **Haji Doni:** Saya tidak memaksa, Pak. Seikhlasnya saja. Doa Bapak juga sudah cukup.

**Pertanyaan:**

  **Pak Misran:** (Ikut patungan umrah ibunda Haji Doni?)
**Pilihan jawaban:**

1. **"Ikut patungan (Rp300.000)"**

  **Pak Misran:** Ini dari saya, Haji Doni. Semoga ibunda sehat dan lancar ibadahnya.
  **Haji Doni:** Masyaallah... Jazakallah khair, Pak Misran. Nama Bapak saya titipkan dalam doa di Tanah Suci.

2. **"Ikut patungan (Rp100.000)"**

  **Pak Misran:** Maaf cuma segini, Haji Doni. Semoga berkah.
  **Haji Doni:** Berapa pun sangat berarti, Pak Misran. Terima kasih.

3. **"Doakan saja"**

  **Pak Misran:** Saya doakan dari sini, Haji Doni. Semoga lancar semuanya.
  **Haji Doni:** Aamiin. Terima kasih, Pak.

**HASIL - BANTU:**

- Reputasi: +4
- Keramaian warung: +3%
- Pesan WA: Pak RT: "Alhamdulillah, patungan umrah ibunda Pak Haji Doni sudah terkumpul. Terima kasih jamaah, termasuk Pak Misran."

  **Pop-up "Berangkat ke Tanah Suci"**

  Ibunda Haji Doni berangkat umrah. Jamaah masjid makin sayang pada Pak Misran.

  - Warung 3% lebih ramai
  - +4 ulasan bintang 5

**HASIL - TOLAK:**


  **Pop-up "Cerita Selesai"**

  Patungan jamaah tetap cukup. Ibunda Haji Doni berangkat umrah.

  - Haji Doni berterima kasih atas doanya

---

### 4.28 Agus Pulang

- **Syarat muncul:** Hari ≥ 85 · Hari ≤ 85

#### Tahap 1 - Warung · Agus (pukul 07.00-22.00)

  *Hari Raya Idulfitri. Takbir masih terdengar dari masjid. Seorang pemuda dengan ransel besar berjalan pelan ke depan warung.*
  **Pak Misran:** Mohon maaf lahir batin, Mas. Warung lagi libur Lebaran, tapi kalau ada yang perlu, Bapak carikan.
  **Agus:** Pak...
  **Agus:** Pak, ini Agus.
  *Pak Misran terdiam lama. Pemuda di depannya tersenyum, matanya berkaca-kaca.*
  **Pak Misran:** Agus...? Ya Allah, Gus. Kamu sudah besar sekali...
  **Agus:** Mohon maaf lahir dan batin, Pak. Agus sengaja nggak bilang-bilang, mau kasih kejutan.
  **Agus:** Ibu titip salam. Kata Ibu, Bapak harus jaga kesehatan.
  **Agus:** Haji Doni cerita, Bapak kerja keras sekali tiap hari. Kadang warungnya sepi, tapi kiriman buat Agus nggak pernah berhenti.
  **Pak Misran:** Itu sudah kewajiban Bapak, Gus. Yang penting kuliahmu lancar.
  **Agus:** Alhamdulillah lancar, Pak. Semua karena doa dan kerja keras Bapak.
  *Pak Misran menepuk bahu anaknya lama sekali. Untuk pertama kalinya setelah bertahun-tahun, warung kecil itu terasa seperti rumah.*
  **Agus:** Agus libur beberapa hari, Pak. Agus bantu jaga warung, ya. Biar Bapak nggak capek sendirian.

**Pertanyaan:**

  **Pak Misran:** (Ajak Agus masuk ke warung)
**Pilihan jawaban:**

1. **"Ayo masuk, Gus"**

  **Pak Misran:** Ayo masuk, Gus. Bapak buatkan kopi. Ceritakan semua soal kuliahmu.

**HASIL - BANTU:**

- Reputasi: +3
- Agus membantu: 4 hari

  **Pop-up "Agus Pulang"**

  Agus mudik Lebaran dan ikut menjaga warung selama beberapa hari.

  - Agus membantu di warung 4 hari: pembeli 25% lebih sabar
  - Warga ikut senang: +3 ulasan baik

---

### 4.29 Takjil Masjid

- **Syarat muncul:** Level ≥ 1 · Hari ≥ 56 · Hari ≤ 84 · **JANJI** (hanya hari libur warung)

#### Tahap 1 - Masjid · Haji Doni (pukul 09.00-17.00)

  **Haji Doni:** Assalamualaikum, Pak Misran. Setiap sore selama Ramadan, masjid menyiapkan takjil gratis untuk jamaah dan musafir yang lewat.
  **Haji Doni:** Kas masjid sedang menipis. Kalau warung Bapak berkenan menyumbang Granita Teh Tarik dan kurma untuk buka bersama, insyaallah berkah.
  *Sumbangan takjil untuk sisa Ramadan kira-kira Rp100.000.*

**Pertanyaan:**

  **Pak Misran:** (Sumbang takjil buka bersama Rp100.000?)
**Pilihan jawaban:**

1. **"Sumbang (Rp100.000)"**

  **Pak Misran:** Insyaallah, Haji Doni. Nanti sore saya antar ke masjid.
  **Haji Doni:** Jazakallah khair, Pak Misran. Nanti saya umumkan, takjilnya dari warung Bapak.

2. **"Maaf, belum bisa"**

  **Pak Misran:** Mohon maaf, Haji Doni, warung sedang seret. Semoga ada rezeki lain.
  **Haji Doni:** Tidak apa-apa, Pak. Doakan saja kas masjid cukup.

3. **"Nanti dulu"**

  **Haji Doni:** Iya, Pak. Kabari saya kalau sudah siap.

**HASIL - BANTU:**

- Reputasi: +3
- Keramaian warung: +2%
- Pelanggan: Kang Fadil 1,3x lebih sering, Kang Hasan 1,3x lebih sering, Nenek Sumi 1,2x lebih sering
- Pesan WA: Haji Doni: "Bapak-Ibu, takjil buka bersama di masjid Ramadan ini disumbang warung Pak Misran. Jazakallah khair!"

  **Pop-up "Takjil Masjid"**

  Takjil dari warung Pak Misran dibagikan setiap sore di masjid. Jamaah jadi sering mampir ke warung.

  - Jamaah & santri lebih sering belanja
  - Warung 2% lebih ramai
  - Warga memberi ulasan baik

**HASIL - TOLAK:**


  **Pop-up "Takjil Masjid"**

  Pak Misran belum bisa menyumbang takjil tahun ini.


**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Takjil dari warung Bapak laris, Pak. Jamaah senang sekali. / **Pak Misran:** Alhamdulillah, Haji Doni. Semoga berkah.

---

### 4.30 Abah Karta Tersesat

- **Syarat muncul:** Level ≥ 5 · Hari ≥ 1

#### Tahap 1 - Masjid · Abah Karta (pukul 16.00-21.00)

  *Abah Karta berdiri sendirian di depan masjid. Sarungnya terbalik, matanya terus menatap pintu masjid.*
  **Abah Karta:** Eh, Misran... Abah lagi nungguin Ambu. Katanya sebentar lagi beres ngaji.
  **Pak Misran:** (Ambu, istri Abah Karta, sudah wafat lima tahun lalu...)
  **Abah Karta:** Ambu teh suka lupa waktu kalau sudah ngaji. Nanti nasinya keburu dingin.

**Pertanyaan:**

  **Pak Misran:** (Apa yang Pak Misran katakan?)
**Pilihan jawaban:**

1. **"Temani Abah dan ajak pulang pelan-pelan"**

  **Pak Misran:** Abah, anginnya mulai dingin. Kita tunggu Ambu di rumah saja, yuk. Saya antar.
  **Abah Karta:** Iya, ya... Ambu mah pasti pulang sendiri. Dia hafal jalan.
  *Pak Misran menuntun Abah Karta pulang. Sepanjang jalan, Abah bercerita tentang Ambu seolah baru kemarin.*
  *Ceritakan kejadian ini kepada Pak RT di pos ronda (area Rumah Warga).*

2. **""Abah, Ambu kan sudah meninggal""**

  **Abah Karta:** Meninggal...? (Abah terdiam lama, lalu menangis seperti baru pertama kali mendengarnya.)
  **Pak Misran:** (Sepertinya bukan begini caranya. Abah butuh ditemani, bukan diingatkan.)

3. **"Nanti saja"**

  **Pak Misran:** Abah, saya ke warung dulu sebentar, ya.
  **Abah Karta:** Iya, Misran. Abah di sini saja, nungguin Ambu.

#### Tahap 2 - Rumah Warga · Pak RT (pukul 07.00-22.00)

  **Pak Misran:** Pak RT, tadi saya ketemu Abah Karta di masjid. Beliau nungguin Ambu...
  **Pak RT:** Astaghfirullah. Sudah dua kali minggu ini, Pak. Kemarin Bu Ida menemukan Abah di jembatan sawah waktu pulang dari pasar.
  **Pak RT:** Anak-anaknya di Jakarta semua. Ditelepon katanya sibuk, nanti Lebaran pulang.
  **Pak Misran:** Kasihan, Pak. Abah tinggal sendirian di rumah sebesar itu.
  **Pak RT:** Bagaimana kalau warga bergiliran menengok Abah? Pagi Bapak sebelum buka warung, sore Bu Ida sepulang dari pasar, malam saya.

**Pertanyaan:**

  **Pak Misran:** (Ikut bergiliran menengok Abah Karta?)
**Pilihan jawaban:**

1. **"Saya ikut, pagi biar saya"**

  **Pak RT:** Alhamdulillah. Coba tengok Abah di sawah, ya. Biasanya beliau ada di sawah.
  *Tengok Abah Karta di sawah.*

2. **"Saya sibuk di warung, Pak"**

  **Pak RT:** Ya sudah, Pak. Biar saya cari warga lain.

#### Tahap 3 - Sawah · Abah Karta (pukul 07.00-22.00)

  **Abah Karta:** Pak Misran! Sini, sini. Abah dengar dari Pak RT... Abah bikin repot, ya?
  **Pak Misran:** Nggak repot, Abah. Saya senang nemenin Abah ngobrol.
  **Abah Karta:** Kadang kepala Abah teh kayak berkabut. Abah lupa Ambu sudah nggak ada. Terus ingat lagi, terus sedih lagi.
  **Abah Karta:** Tapi tadi Abah ingat satu hal: waktu kecil Pak Misran suka nyolong jambu di kebun Ambu, hahaha.
  **Pak Misran:** Hahaha, Abah masih ingat saja. Ambu malah ngasih saya sekantong, katanya biar nggak nyolong lagi.
  **Abah Karta:** Iya... Ambu memang begitu. Hatur nuhun, Pak Misran. Sudah mau jadi teman orang tua ini.
  *Mulai hari itu warga bergiliran menengok Abah Karta. Abah tidak pernah lagi tersesat sendirian.*

*(tahap ini otomatis dianggap membantu)*

**HASIL - BANTU:**

- Reputasi: +2

  **Pop-up "Abah Tidak Sendirian"**

  Warga bergiliran menengok Abah Karta setiap hari. Kabar kebaikan ini tersebar di grup RT.

  - Abah Karta dan Pak RT makin akrab dengan Pak Misran
  - +2 ulasan bintang 5 dari warga

**HASIL - TOLAK:**


  **Pop-up "Cerita Selesai"**

  Pak RT mencari warga lain untuk menengok Abah Karta.

  - Tidak ada perubahan

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Tadi pagi Abah bangun, langsung ingat: hari ini giliran Pak Misran nengok. Abah sudah nunggu di saung, hehe. / **Pak Misran:** Saya bawakan teh manis, Abah.
- **Warga:** Jadwal nengok Abah Karta sekarang penuh, Pak. Malah warga rebutan giliran. / **Pak Misran:** Alhamdulillah, Pak RT. Kampung kita memang begini.

---

### 4.31 Rahasia Pak Rudi

- **Syarat muncul:** Level ≥ 8 · Hari ≥ 1 · bukan Ramadan · **JANJI** (hanya hari libur warung)

#### Tahap 1 - Masjid · Pak Rudi (pukul 10.00-15.00)

  *Pak Rudi berdiri di depan masjid dengan kemeja kantor dan tas kerjanya. Matanya kosong.*
  **Pak Rudi:** Eh... Pak Misran. Saya... lagi istirahat.
  **Pak Misran:** Kantor Bapak kan di kota, Pak Rudi. Jauh sekali istirahatnya sampai ke sini.
  **Pak Rudi:** (lama terdiam) Saya kena PHK, Pak. Sudah dua minggu.
  **Pak Rudi:** Tiap pagi saya tetap pakai kemeja dan pamit kerja ke istri. Terus saya diam di sini sampai sore. Saya malu, Pak.

**Pertanyaan:**

  **Pak Misran:** (Apa yang Pak Misran lakukan?)
**Pilihan jawaban:**

1. **"Dengarkan Pak Rudi"**

  **Pak Misran:** Malu kenapa, Pak? Bapak nggak mencuri, nggak menipu. Perusahaannya yang tutup.
  **Pak Rudi:** Anak saya mau masuk SMP, Pak. Istri saya pikir semuanya baik-baik saja...
  **Pak Misran:** Istri itu teman hidup, Pak, bukan tamu. Beban seberat ini jangan dipikul sendirian.
  **Pak Misran:** Saya coba tanya Kang Asep. Dia kenal banyak orang, siapa tahu ada lowongan.
  *Tanyakan lowongan kerja kepada Kang Asep di depan SD.*

2. **"Pura-pura tidak tahu"**

  **Pak Misran:** Oh, begitu. Ya sudah, saya duluan, Pak Rudi.
  *Pak Rudi menunduk. Ia kembali menatap pintu masjid sendirian.*

3. **"Nanti saja"**

  **Pak Misran:** Pak Rudi, nanti saya ke sini lagi, ya.
  **Pak Rudi:** Iya, Pak... saya di sini sampai sore.

#### Tahap 2 - SD · Kang Asep (pukul 07.00-22.00)

  **Pak Misran:** Kang Asep, kenal yang lagi cari pegawai? Untuk teman saya. Orangnya jujur dan rajin.
  **Kang Asep:** Hmm... Oh! Koperasi sekolah SD ini lagi cari bendahara, Pak. Kemarin kepala sekolahnya nanya ke saya.
  **Kang Asep:** Memang nggak sebesar kantor di kota. Tapi dekat, nggak usah macet-macetan tiap hari.
  **Pak Misran:** Wah, cocok sekali. Teman saya biasa pegang pembukuan.
  **Kang Asep:** Suruh datang ke sini besok pagi, Pak. Bilang saja dari Kang Asep.
  *Kabari Pak Rudi. Ia sedang di depan warung.*

*(tahap ini otomatis lanjut ke tahap berikutnya)*

#### Tahap 3 - Warung · Pak Rudi (pukul 07.00-22.00)

  **Pak Rudi:** Pak Misran! Saya... akhirnya cerita ke istri.
  **Pak Rudi:** Saya kira dia bakal marah. Ternyata dia cuma memeluk saya dan bilang, "Kenapa nggak dari dulu, Pak?"
  **Pak Misran:** Alhamdulillah. Dan ada kabar baik: koperasi SD sedang cari bendahara. Kang Asep yang kasih tahu.
  **Pak Rudi:** Ya Allah... Kecil pun nggak apa-apa, Pak. Yang penting saya bisa pulang sore tanpa bohong lagi.
  **Pak Rudi:** Saya sempat merasa jadi orang paling gagal di kampung ini.
  **Pak Misran:** Di kampung ini nggak ada yang jatuh sendirian, Pak Rudi.

*(tahap ini otomatis dianggap membantu)*

**HASIL - BANTU:**

- Reputasi: +2

  **Pop-up "Pak Rudi Bangkit"**

  Pak Rudi sekarang menjadi bendahara koperasi SD dan bisa pulang sore tanpa menyimpan rahasia lagi.

  - Pak Rudi dan Kang Asep makin akrab dengan Pak Misran
  - +2 ulasan bintang 5 dari warga

**HASIL - TOLAK:**


  **Pop-up "Cerita Selesai"**

  Beberapa minggu kemudian terdengar kabar Pak Rudi sekeluarga pindah ke rumah mertuanya di kota.

  - Tidak ada perubahan

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak Misran, buku kas koperasi sekarang rapi. Kepala sekolah senang sekali. / **Pak Misran:** Alhamdulillah, Pak Rudi memang ahlinya.
- **Warga:** Sekarang saya bisa jemput anak pulang sekolah, Pak. Dulu mana sempat. / **Pak Misran:** Itu rezeki yang nggak kelihatan, Pak.

---

### 4.32 Wali Wisuda Kang Fadil

- **Syarat muncul:** Level ≥ 8 · Hari ≥ 1 · **JANJI** (hanya hari libur warung)

#### Tahap 1 - Pesantren · Kang Fadil (pukul 08.00-17.00)

  **Kang Fadil:** Pak Misran! Alhamdulillah, saya sudah khatam hafalan 30 juz.
  **Pak Misran:** MasyaAllah, Kang Fadil! Bapak ikut bangga.
  **Kang Fadil:** Sebentar lagi wisuda tahfiz. Setiap santri didampingi orang tuanya naik panggung...
  **Kang Fadil:** Bapak saya sakit di Garut, Emak harus menjaga beliau. Mereka nggak bisa datang.
  **Kang Fadil:** Saya malu minta, Pak... tapi maukah Bapak jadi wali saya di panggung nanti?

**Pertanyaan:**

  **Pak Misran:** (Jadi wali wisuda Kang Fadil?)
**Pilihan jawaban:**

1. **"Dengan senang hati, Kang"**

  **Pak Misran:** Dengan senang hati, Kang. Anggap saja Bapak ini bapakmu di sini.
  **Kang Fadil:** Hatur nuhun, Pak... (matanya berkaca-kaca)
  *Pak Misran tidak punya baju koko yang pantas. Coba pinjam ke Haji Doni di masjid.*

2. **"Maaf, saya tidak bisa"**

  **Kang Fadil:** Iya, Pak, saya mengerti. Nanti saya naik panggung sendiri saja.

3. **"Nanti saya kabari"**

  **Kang Fadil:** Iya, Pak. Wisudanya masih beberapa hari lagi.

#### Tahap 2 - Masjid · Haji Doni (pukul 07.00-22.00)

  **Pak Misran:** Haji Doni, saya mau jadi wali wisuda Kang Fadil. Boleh pinjam baju koko yang pantas?
  **Haji Doni:** Wali wisuda tahfiz? MasyaAllah, itu kehormatan besar, Pak Misran.
  **Haji Doni:** Ini koko putih yang saya pakai waktu walimah anak saya. Pakailah. Pecinya juga.
  **Haji Doni:** Dulu waktu saya mondok, bapak saya juga tidak bisa datang. Yang menemani saya naik panggung tukang becak depan pondok. Sampai sekarang saya mendoakan beliau.
  **Pak Misran:** Insyaallah saya jaga baik-baik, Haji Doni.
  *Datang ke pesantren untuk menemani Kang Fadil di hari wisuda.*

*(tahap ini otomatis lanjut ke tahap berikutnya)*

#### Tahap 3 - Pesantren · Kang Fadil (pukul 07.00-22.00)

*Mulai v1.0: selama tahap ini (hari wisuda), Pak Misran memakai baju koko putih, sesuai yang disebut Kang Fadil di dialog.*

  *Wisuda baru saja selesai di aula pesantren. Pak Misran tadi mendampingi Kang Fadil naik panggung. Surat Ar-Rahman dilantunkannya tanpa sekali pun tersendat.*
  **Kang Hasan:** Fadil, tadi merdu sekali! Pak Misran sampai menahan air mata.
  **Haji Doni:** Hari ini Bapak jadi wali yang pantas, Pak Misran. Masyaallah.
  **Kang Fadil:** Koko putih Bapak tadi mirip punya Bapak saya, kalau beliau mau berangkat ke masjid.
  **Kang Fadil:** Emak tadi ikut lihat lewat video call, Pak. Beliau menangis, sambil mengarahkan HP ke Bapak yang terbaring.
  **Pak Misran:** (Pak Misran teringat Agus. Suatu hari nanti, ia juga ingin berdiri di samping anaknya seperti ini.)
  **Kang Fadil:** Hatur nuhun, Pak. Hari ini saya nggak merasa sendirian.

*(tahap ini otomatis dianggap membantu)*

**HASIL - BANTU:**

- Reputasi: +3

  **Pop-up "Wali Wisuda"**

  Kang Fadil diwisuda sebagai hafiz 30 juz dengan Pak Misran di sampingnya. Seluruh pesantren mengenal kebaikan pemilik warung itu.

  - Kang Fadil, Kang Hasan, dan Haji Doni makin akrab dengan Pak Misran
  - +3 ulasan bintang 5 dari warga

**HASIL - TOLAK:**


  **Pop-up "Cerita Selesai"**

  Kang Fadil naik panggung wisuda seorang diri.

  - Tidak ada perubahan

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak, Emak titip salam. Katanya kalau ke Cianjur, mau mampir ke warung Bapak. / **Pak Misran:** Wah, Bapak tunggu, Kang.

---

### 4.33 Rahasia Kang Dadan

- **Syarat muncul:** Level ≥ 9 · Hari ≥ 1 · setelah quest "Istri Kang Dadan Melahirkan" selesai

#### Tahap 1 - Warung · Kang Dadan (pukul 16.00-21.00)

  *Kang Dadan berdiri di depan warung, menatap layar HP lama sekali.*
  **Kang Dadan:** Pak Misran... boleh minta tolong bacakan ini? Mata saya... eh, HP saya buram.
  **Pak Misran:** (Layar HP-nya jelas sekali.) Ini pesan dari kantor ekspedisi, Kang. Mulai bulan depan semua alamat hanya lewat aplikasi.
  **Kang Dadan:** (menghela napas) Saya nggak bisa baca, Pak. Dari dulu saya hafalkan rumah orang dari warna pagar sama nama warung.
  **Kang Dadan:** Kalau ketahuan, saya bisa diberhentikan. Anak saya masih bayi, Pak...

**Pertanyaan:**

  **Pak Misran:** (Bantu Kang Dadan belajar membaca?)
**Pilihan jawaban:**

1. **"Saya ajari tiap malam di warung"**

  **Pak Misran:** Belajar membaca nggak ada kata terlambat, Kang. Tiap malam sesudah warung tutup, kita belajar di sini.
  **Kang Dadan:** Beneran, Pak? Saya kira Bapak bakal ketawa...
  **Pak Misran:** Kita butuh buku belajar membaca. Neng Shinta pasti masih punya buku lamanya.
  *Pinjam buku belajar membaca ke Neng Shinta di SD.*

2. **"Coba minta tolong teman kantor"**

  **Kang Dadan:** Iya, Pak... nanti saya coba.

3. **"Nanti saja"**

  **Kang Dadan:** Iya, Pak. Tolong jangan bilang siapa-siapa, ya.

#### Tahap 2 - SD · Neng Shinta (pukul 07.00-22.00)

  **Pak Misran:** Neng Shinta, masih punya buku belajar membaca waktu SD dulu?
  **Neng Shinta:** Masih, Pak! Buku "Ini Budi" sama buku latihan menulis huruf. Buat siapa, Pak?
  **Pak Misran:** Buat teman Bapak. Rahasia, ya, Neng.
  **Neng Shinta:** Siap, Pak! Saya selipkan juga kartu huruf buatan saya. Bilang ke temannya: semangat!
  *Temui Kang Dadan di depan warung.*

*(tahap ini otomatis lanjut ke tahap berikutnya)*

#### Tahap 3 - Warung · Kang Dadan (pukul 07.00-22.00)

  *Sejak itu Kang Dadan rajin belajar huruf demi huruf sesudah warung tutup. Hari ini ia ingin menunjukkan hasilnya.*
  **Kang Dadan:** Pak... coba dengar. "I-ni Bu-di. I-ni i-bu Bu-di."
  **Pak Misran:** Lancar, Kang! Sekarang coba yang ini.
  *Pak Misran menunjuk tulisan di kertas kado kecil yang dibawa Kang Dadan.*
  **Kang Dadan:** "Un-tuk... Mis-bah." Misbah... Itu nama anak saya, Pak.
  **Kang Dadan:** Saya baru pertama kali bisa membaca nama anak saya sendiri...
  **Pak Misran:** Nanti kalau Misbah sudah besar, Kang Dadan yang bacakan dongeng sebelum tidur, ya.
  **Kang Dadan:** (tertawa sambil mengusap mata) Insyaallah, Pak. Insyaallah.

*(tahap ini otomatis dianggap membantu)*

**HASIL - BANTU:**

- Reputasi: +2

  **Pop-up "Kang Dadan Bisa Membaca"**

  Kang Dadan kini bisa membaca alamat di aplikasi sendiri. Rahasianya aman bersama Pak Misran dan Neng Shinta.

  - Kang Dadan dan Neng Shinta makin akrab dengan Pak Misran
  - +2 ulasan bintang 5 dari warga

**HASIL - TOLAK:**


  **Pop-up "Cerita Selesai"**

  Kang Dadan berhenti jadi kurir dan bekerja sebagai kuli angkut di pasar.

  - Tidak ada perubahan

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak, tadi saya baca papan nama warung Bapak dari jauh. Sekarang semua tulisan kelihatan, hehe. / **Pak Misran:** Hebat, Kang! Nanti kita lanjut belajar menulis.
- **Warga:** Pak, teman rahasia Bapak sudah lancar membaca? Kartu hurufnya berguna, kan? / **Pak Misran:** Berguna sekali, Neng. Katanya terima kasih.



### 4.34 Kampung Kita

- **Syarat muncul:** Level ≥ 10 · Hari ≥ 1

#### Tahap 1 - Rumah Warga · Pak RT (pukul 08.00-20.00)

  *Pak RT memegang selembar surat berkop kecamatan. Wajahnya pucat.*
  **Pak RT:** Pak Misran, ini surat dari kecamatan. Ada rencana jalan tol baru, dan jalurnya lewat kampung kita.
  **Pak RT:** Rumah warga, masjid, sawah Abah Karta... warung Bapak juga. Semua masuk peta pembebasan lahan.
  **Pak Misran:** Ya Allah... Pak RT, kampung ini sudah ada sejak zaman kakek kita.
  **Pak RT:** Masih ada jalan, Pak. Kecamatan membuka musyawarah. Kalau seluruh warga asli sepakat dan mengusulkan jalur lain lewat lahan kosong di utara, usulan kita wajib dipertimbangkan.
  **Pak RT:** Tapi tanda tangannya harus sebanyak mungkin. Makin sedikit yang setuju, makin lemah usulan kita.
  **Pak RT:** Saya harus mengurus surat ke kecamatan. Bapak paling dekat dengan warga... maukah Bapak menemui mereka satu per satu?

**Pertanyaan:**

  **Pak Misran:** (Menemui seluruh warga kampung dan meminta persetujuan mereka?)
**Pilihan jawaban:**

1. **"Saya temui semuanya, Pak RT"**

  **Pak Misran:** Saya temui semuanya, Pak RT. Warung tutup sebentar pun nggak apa-apa.
  **Pak RT:** Bawa lembar tanda tangan ini. Semoga Allah memudahkan.
  *Temui setiap warga bertanda "!" di seluruh kampung (Rumah Warga, Warung, Masjid, Sawah, SD, Pesantren, dan Bu Ida di Pasar) dan minta tanda tangan mereka.*

2. **"Saya tidak mau ikut campur"**

  **Pak RT:** ...Begitu, ya, Pak. Baiklah, biar saya dan warga lain yang berkeliling.

3. **"Beri saya waktu berpikir"**

  **Pak RT:** Jangan terlalu lama, Pak. Batas waktunya tidak panjang.

#### Tahap 2 - ? · ? (pukul 07.00-22.00)

*(tahap ini otomatis lanjut ke tahap berikutnya)*

#### Tahap 3 - Rumah Warga · Pak RT (pukul 07.00-22.00)

  **Pak RT:** Lengkap, Pak? ...Semuanya?
  **Pak Misran:** Semuanya, Pak RT. Sampai Ucup ikut menggambar.
  **Pak RT:** (membalik lembar demi lembar) Ya Allah... Musyawarahnya di masjid. Bapak harus ikut bicara di sana.
  *Datang ke musyawarah di masjid.*

*(tahap ini otomatis lanjut ke tahap berikutnya)*

#### Tahap 4 - Masjid · Haji Doni (pukul 07.00-22.00)

  *Warga berkumpul di halaman masjid. Dua petugas kecamatan menunggu di serambi.*
  **Haji Doni:** Bapak-bapak dari kecamatan, ini tanda tangan seluruh warga asli. Tidak ada satu pun yang menolak.
  *Petugas kecamatan membuka lembar demi lembar. Di halaman terakhir ada gambar warung kecil buatan Ucup.*
  **Haji Doni:** Pak Misran, silakan. Bapak yang menemui semua warga.
  **Pak Misran:** Bapak-bapak... saya cuma pemilik warung kecil. Saya nggak paham soal peta dan jalan tol.
  **Pak Misran:** Tapi saya tahu, di kampung ini kalau ada yang sakit, tetangga datang bawa bubur. Kalau ada yang tersesat, warga bergantian menjaga.
  **Pak Misran:** Kampung ini bukan sekadar tanah, Pak. Ini keluarga. Tolong jangan pisahkan kami.
  *Halaman masjid hening. Lalu warga maju satu per satu: Abah Karta, Nenek Sumi, Kang Dadan, dan Ucup.*
  *Tidak lama kemudian, surat dari kecamatan datang: jalur tol dipindahkan ke lahan kosong di utara kampung.*
  **Pak RT:** (lewat telepon) Pak Misran! Kita berhasil! Kampung kita tetap berdiri!

*(tahap ini otomatis dianggap membantu)*

**HASIL - BANTU:**

- Reputasi: +5
- Pesan WA: Pak RT: "Bapak-Ibu, alhamdulillah! Kecamatan resmi memindahkan jalur tol ke utara. Terima kasih seluruh warga, terutama Pak Misran yang mengetuk pintu kita satu per satu."

  **Pop-up "Kampung Kita Tetap Berdiri"**

  Jalur tol dipindahkan. Seluruh warga tahu siapa yang mengetuk pintu mereka satu per satu. Warung Pak Misran kini benar-benar jadi jantung kampung.

  - Semua warga yang ditemui makin akrab dengan Pak Misran
  - +5 ulasan bintang 5 dari warga

**HASIL - TOLAK:**

- Reputasi: -2

  **Pop-up "Cerita Selesai"**

  Pak RT dan warga mengumpulkan tanda tangan sendiri. Kampung selamat, tapi warga bertanya-tanya kenapa Pak Misran diam saja.

  - 2 ulasan bintang 1 dari warga

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Surat dari kecamatan itu saya bingkai, Pak. Saya pajang di pos ronda. / **Pak Misran:** Biar anak cucu tahu ceritanya, ya, Pak RT.
- **Warga:** Pak Misran, gambar Ucup dipajang di kecamatan, lho! Kata warga, Ucup pahlawan kecil. / **Pak Misran:** Memang betul, Cup. Pahlawan kampung kita.
- **Warga:** Nenek sekarang tidur nyenyak, Misran. Rumah ini tetap rumah Nenek sampai akhir hayat. / **Pak Misran:** Insyaallah, Nek.
- **Warga:** Untung saya nggak tergoda ganti rugi itu, Pak. Tetangga seperti ini nggak bisa dibeli. / **Pak Misran:** Betul, Bu. Kita saling jaga.

---


### Balas Budi Warga

Warga yang pernah kamu bantu di quest bisa membalas budi. Yang dihitung sebagai penolong: NPC tipe itu, kecuali Fariz, Agus, dan Preman. Tiap bentuk balas budi maksimal **sekali per 14 hari**, kecuali patungan sewa yang punya aturan sendiri (lihat di bawah).

- **Sewa kios menunggak**: pada minggu ke-2, penolong patungan **15% tunggakan per orang** (maksimal **50%**, dibulatkan ke atas ke kelipatan Rp1.000). Mulai v1.0 bantuan ini dibatasi: maksimal **2 kali seumur simpanan** dan jarak antar bantuan minimal **60 hari**. Kalau jatahnya habis, warga tidak bisa patungan sewa lagi. Kalau lunas, hitungan minggu tunggakan direset; kalau belum, kamu dapat tambahan waktu seminggu.
- **Preman nongkrong**: durasi kejadian dipotong **15% per penolong**, dengan batas bawah 40 menit.

Jadi membantu warga menaikkan reputasi, dan efeknya terasa saat sewa menunggak atau ada preman.

---


### 4.35 Dompet Kang Asep

- **Syarat muncul:** Level ≥ 7 · Hari ≥ 1

#### Tahap 1 - Rumah Warga · Nenek Sumi (pukul 08.00-16.00)

  **Nenek Sumi:** Misran, sini sebentar. Tadi Nenek menemukan ini di jalan dekat pos ronda.
  *Nenek Sumi menyerahkan dompet kulit cokelat yang sudah lusuh.*
  **Pak Misran:** (Isinya uang Rp300 ribu dan STNK motor atas nama Asep.) Ini dompet Kang Asep, Nek.
  **Nenek Sumi:** Mata Nenek sudah lamur, nggak bisa baca. Kamu saja yang kembalikan, ya. Nenek percaya sama kamu.

**Pertanyaan:**

  **Pak Misran:** (Bawa dompet itu ke Kang Asep?)
**Pilihan jawaban:**

1. **"Saya antar ke Kang Asep"**

  **Pak Misran:** Iya, Nek. Sore nanti Kang Asep biasanya mangkal di depan SD.
  *Temui Kang Asep di depan SD sore hari.*

2. **"Nanti saja"**

  **Nenek Sumi:** Jangan lama-lama, ya. Kasihan, pasti dia lagi bingung.

#### Tahap 2 - Depan SD · Kang Asep (pukul 07.00-22.00)

  **Kang Asep:** Pak Misran! Saya dari pagi bolak-balik nyari dompet. Itu... itu dompet saya, Pak?
  **Pak Misran:** Nenek Sumi yang menemukan di dekat pos ronda.
  **Kang Asep:** Alhamdulillah! STNK-nya ada. Uangnya... masih ada, Pak? Itu buat bayar cicilan motor besok.

**Pertanyaan:**

  **Pak Misran:** (Apa yang Pak Misran katakan?)
**Pilihan jawaban:**

1. **"Lengkap, Kang. Silakan dihitung"** *(jujur)*

  **Kang Asep:** Tiga ratus ribu... pas! Ya Allah, Pak. Saya nggak tahu harus bilang apa.
  **Pak Misran:** Bilang terima kasih ke Nenek Sumi saja, Kang. Beliau yang menemukan.
  **Kang Asep:** Siap, Pak. Mulai hari ini, kalau Bapak perlu antar barang, saya yang antar. Gratis!

2. **"Isinya tinggal Rp100 ribu, Kang"** *(ambil uang)*

  *Pak Misran menyerahkan dompet itu. Dua lembar seratus ribuan sudah pindah ke saku bajunya.*
  **Kang Asep:** Cuma seratus...? Ya sudah, Pak. Mungkin jatuh waktu saya buru-buru.
  **Kang Asep:** Yang penting STNK-nya selamat. Makasih, Pak Misran.
  *Kang Asep tersenyum, tapi matanya sempat menatap Pak Misran agak lama.*

3. **"Lengkap. Tapi boleh minta uang rokok?"** *(imbalan)*

  **Kang Asep:** Oh... iya, Pak, tentu. Ini lima puluh ribu.
  *Kang Asep menyerahkan uangnya sambil tersenyum kaku.*

**HASIL - JUJUR:**

- Reputasi: +2
- Pesan WA: Kang Asep: "Pak Misran, dompet saya kembali utuh. Saya cerita ke penumpang semua. Makasih, Pak!"
- Kang Asep sekarang percaya penuh. Di **Minimarket di Ujung Jalan** dan **Siapa Pegang Kas Kampung?** ia membela Pak Misran di depan warga.

  **Pop-up "Dompet Kembali Utuh"**

  Kang Asep bercerita ke semua penumpangnya: dompetnya kembali utuh berkat Pak Misran dan Nenek Sumi.

  - Kang Asep makin akrab dengan Pak Misran
  - +2 ulasan bintang 5 dari warga

**HASIL - AMBIL UANG:**

- Uang: **+Rp200.000**
- Reputasi: 0

  **Pop-up "Dompet Kembali"**

  Kang Asep menerima dompetnya. Rp200 ribu masuk ke laci warung. Tidak ada yang tahu... untuk sekarang.

  - +Rp200.000

**HASIL - MINTA IMBALAN:**

- Uang: **+Rp50.000**
- Reputasi: -1

  **Pop-up "Dompet Kembali"**

  Kang Asep berterima kasih, tapi di pangkalan ojek ia bercerita bahwa Pak Misran minta imbalan.

  - +Rp50.000
  - 1 ulasan bintang 3 dari warga

**Sapaan warga setelah cerita selesai:**

*Cabang jujur:*

- **Kang Asep:** Pak Misran, dompet saya sekarang saya ikat tali ke celana. Nggak mau kejadian lagi, hehe. / **Pak Misran:** Bagus, Kang. Tapi kalau jatuh lagi, insyaallah kembali.

*Cabang ambil uang:*

- **Kang Asep:** Pak, saya masih heran. Pagi itu saya yakin isinya tiga ratus ribu... / **Pak Misran:** (Pak Misran pura-pura sibuk menghitung kembalian.)

*Cabang minta imbalan:*

- **Kang Asep:** Pak Misran, sehat? Saya buru-buru, ada penumpang. / **Pak Misran:** (Kang Asep sekarang jarang mengobrol lama.)

---

### 4.36 Ucup dan Sebatang Cokelat

- **Syarat muncul:** Level ≥ 7 · Hari ≥ 1

#### Tahap 1 - Warung · Ucup (pukul 16.00-19.00)

  *Dari balik etalase, Pak Misran melihat Ucup memasukkan sebatang cokelat ke saku celananya.*
  **Pak Misran:** Cup, sini sebentar.
  **Ucup:** (kaget) A-apa, Pak? Ucup cuma lihat-lihat...
  **Pak Misran:** Saku kamu kenapa menggembung?
  **Ucup:** (menunduk lama) ...Maaf, Pak. Ucup pengin kasih hadiah ulang tahun buat adik. Uang jajan Ucup nggak cukup.

**Pertanyaan:**

  **Pak Misran:** (Apa yang Pak Misran lakukan?)
**Pilihan jawaban:**

1. **"Bapak antar kamu ke rumah, bilang ke ibumu"** *(lapor)*

  **Ucup:** Jangan, Pak... nanti Ucup dimarahi...
  *Sore itu ibu Ucup datang ke warung membayar cokelat itu. Ucup bersembunyi di belakang ibunya, matanya merah.*

2. **"Ambil saja. Anggap hadiah dari Bapak"** *(maaf)*

  **Pak Misran:** Ya sudah, bawa untuk adikmu. Tapi lain kali bilang dulu, ya.
  **Ucup:** Beneran, Pak? Makasih, Pak Misran! Ucup janji nggak gitu lagi!
  *Ucup berlari pulang. Pak Misran tidak yakin apakah keputusannya benar.*

3. **"Bantu Bapak angkat kardus, cokelatnya jadi upahmu"** *(kerja)*

  **Pak Misran:** Cokelat itu harus dibayar, Cup. Tapi bayarnya boleh pakai tenaga. Sejam bantu Bapak susun kardus, setuju?
  **Ucup:** Setuju, Pak!
  *Satu jam kemudian, Ucup berkeringat tapi tersenyum lebar memegang cokelat yang sekarang benar-benar miliknya.*
  **Ucup:** Pak, kalau Ucup butuh uang lagi, boleh bantu-bantu di sini lagi?

**HASIL - LAPOR:**

- Reputasi: 0

  **Pop-up "Cerita Selesai"**

  Ibu Ucup membayar cokelat itu dan berterima kasih karena diberi tahu.

  - Ucup jadi agak takut ke warung

**HASIL - MAAFKAN:**

- Reputasi: 0

  **Pop-up "Cerita Selesai"**

  Ucup pulang membawa cokelat untuk adiknya.

  - Ucup makin akrab dengan Pak Misran

**HASIL - KERJA (paling disarankan):**

- Reputasi: 0
- Membantu Ucup memakan waktu game **60 menit**

  **Pop-up "Upah Pertama Ucup"**

  Ucup belajar bahwa sesuatu yang berharga harus diusahakan. Sejak hari itu ia sering menawarkan bantuan.

  - Ucup makin akrab dengan Pak Misran
  - Di **Agus Ingin Pulang** dan **Siapa Pegang Kas Kampung?**, Ucup ikut muncul membantu

**Sapaan warga setelah cerita selesai:**

*Cabang kerja:*

- **Ucup:** Pak Misran, ada kardus yang perlu diangkat? Ucup kuat, lho! / **Pak Misran:** Nanti sore, ya, Cup. Belajar dulu.

*Cabang maaf:*

- **Ucup:** Pak, adik Ucup suka banget cokelatnya. Katanya cokelat paling enak sedunia. / **Pak Misran:** Syukurlah, Cup.

*Cabang lapor:*

- **Ucup:** ...Siang, Pak. / **Pak Misran:** (Ucup buru-buru lewat tanpa menoleh.)

---

### 4.37 Agus Ingin Pulang

- **Syarat muncul:** Level ≥ 8 · Hari ≥ 1

#### Tahap 1 - Warung · Agus (pukul 06.00-09.00)

  *Pagi-pagi sekali, seorang pemuda berdiri di depan warung dengan ransel besar. Agus pulang naik bus malam tanpa kabar.*
  **Agus:** Pak... Agus mau ngomong sesuatu, tapi Bapak jangan marah dulu, ya.
  **Agus:** Nilai Agus semester ini turun. Agus capek, Pak. Tiap hari mikirin uang kos, uang kuliah, uang yang Bapak kirim...
  **Agus:** Agus mau berhenti kuliah. Agus bantu Bapak jaga warung saja. Biar Bapak nggak kerja sendirian.
  *Ucup lewat sambil membawa kardus, melambai ke Agus.* *(hanya kalau `ucup_belajar`)*
  **Agus:** Tuh, Pak. Ucup saja bisa bantu Bapak. Masa anak sendiri nggak? *(hanya kalau `ucup_belajar`)*

**Pertanyaan:**

  **Pak Misran:** (Apa jawaban Pak Misran?)
**Pilihan jawaban:**

1. **"Lanjutkan kuliahmu. Biar Bapak yang kerja"** *(kuliah)*

  **Pak Misran:** Gus, Bapak buka warung ini supaya kamu bisa jadi lebih dari Bapak. Jangan berhenti di tengah jalan.
  **Agus:** Tapi, Pak...
  **Pak Misran:** Nilai turun itu biasa. Yang penting kamu bangkit lagi. Bapak percaya sama kamu.
  **Agus:** (diam lama) ...Iya, Pak. Agus balik ke kota sore ini. Agus janji semester depan lebih baik.

2. **"Cuti dulu. Istirahat dan bantu Bapak beberapa hari"** *(cuti)*

  **Pak Misran:** Kamu capek, Gus. Bapak juga pernah capek. Istirahat di sini dulu, bantu Bapak beberapa hari.
  **Pak Misran:** Nanti kalau pikiranmu sudah jernih, baru kita putuskan bareng.
  **Agus:** Makasih, Pak. Agus kira Bapak bakal marah besar...
  *Untuk pertama kalinya setelah sekian lama, Agus tertawa lepas di depan warung.*

3. **"Bapak kerja keras buat kamu, kok malah mau berhenti?!"** *(marah)*

  **Pak Misran:** Bapak bangun subuh, tutup malam, semua buat kamu! Kamu malah mau berhenti?!
  **Agus:** ...Agus ngerti, Pak. Maaf sudah bikin Bapak kecewa.
  *Agus kembali ke kota siang itu juga. Pesan Wasap-nya sejak hari itu jadi pendek-pendek.*

**HASIL - KULIAH:**

  **Pop-up "Agus Kembali Kuliah"**

  Agus berangkat ke kota dengan semangat baru.

  - Agus semangat kuliah lagi
- Pesan WA: Agus: "Pak, Agus sudah sampai. Makasih ya, Pak. Agus nggak akan nyerah."

**HASIL - CUTI:**

- Agus membantu di warung **3 hari** (mulai besok)
- Saat **Minimarket di Ujung Jalan** muncul, Agus masih di kampung dan ikut bertanya ke warga

  **Pop-up "Agus di Rumah"**

  Agus istirahat di kampung dan membantu Pak Misran beberapa hari.

  - Agus membantu di warung 3 hari (mulai besok)

**HASIL - MARAH:**

  **Pop-up "Agus Kembali ke Kota"**

  Agus pergi dengan hati berat.
- Pesan WA: Agus: "Agus sudah sampai kos, Pak."

---

### 4.38 Minimarket di Ujung Jalan

- **Syarat muncul:** Level ≥ 9 · Hari ≥ 1

#### Tahap 1 - Rumah Warga · Pak RT (pukul 08.00-17.00)

  **Pak RT:** Pak Misran, ada kabar penting. Perusahaan minimarket mau sewa lahan kosong di ujung jalan.
  **Pak RT:** Mereka minta tanda tangan warga. Katanya tiap rumah yang tanda tangan dapat uang Rp300 ribu.
  **Pak Misran:** Minimarket? Di kampung kita?
  **Pak RT:** Warga pada nanya ke saya: Pak Misran setuju atau tidak? Warung Bapak yang paling kena dampaknya.
  **Pak RT:** Kang Asep bilang dia ikut Pak Misran saja. Katanya orang jujur pasti mikirin kampung. *(hanya kalau `asep_utang_budi`)*
  **Pak RT:** Agus juga sudah keliling minta pendapat anak-anak muda, Pak. Rajin anak Bapak. *(hanya kalau `agus_cuti`)*

**Pertanyaan:**

  **Pak Misran:** (Apa sikap Pak Misran?)
**Pilihan jawaban:**

1. **"Saya tidak setuju. Mari ajak warga menolak"** *(tolak)*

  **Pak Misran:** Warung kecil di kampung ini bukan cuma warung saya, Pak RT. Ada Bu Ida, ada pedagang pasar.
  **Pak RT:** Saya sepakat. Nanti malam kita kumpul di masjid.

2. **"Usul: boleh buka, asal produk warga dititip di sana"** (baru terbuka kalau warga sudah cukup percaya, kepercayaan 2 ke atas)

  **Pak Misran:** Bagaimana kalau kita minta syarat: kerupuk Bu Ida, gula aren Abah Karta, semua dititip di rak mereka.
  **Pak RT:** Wah, itu ide bagus! Warga pasti percaya kalau Pak Misran yang usul.
  *Perusahaan setuju. Minimarket dibuka dengan rak khusus produk kampung.*

3. **"Setuju saja. Kampung butuh kemajuan"** *(setuju)*

  **Pak RT:** Oh... baik, Pak. Kalau Pak Misran setuju, warga lain juga pasti ikut.
  *Seminggu kemudian, papan nama minimarket berwarna terang berdiri di ujung jalan.*

**HASIL - TOLAK:**

- Reputasi: +2
- Keramaian warung: **+2%**

  **Pop-up "Kampung Menolak"**

  Malam itu warga sepakat menolak. Lahan kosong di ujung jalan dijadikan lapangan voli.

  - Warung sedikit lebih ramai
  - +2 ulasan bintang 5 dari warga

**HASIL - KOMPROMI:**

- Reputasi: +3
- Keramaian warung: **+1%**

  **Pop-up "Rak Produk Kampung"**

  Minimarket buka, tapi produk warga ikut terjual di sana. Warga bangga, dan tetap belanja harian di warung Pak Misran.

  - Warung sedikit lebih ramai
  - +3 ulasan bintang 5 dari warga

**HASIL - SETUJU:**

- Uang: **+Rp300.000**
- Keramaian warung: **-3%**

  **Pop-up "Minimarket Buka"**

  Pak Misran menerima uang tanda tangan. Sebagian pembeli sekarang belanja di minimarket.

  - +Rp300.000
  - Warung sedikit lebih sepi

---

### 4.39 Siapa Pegang Kas Kampung?

- **Syarat muncul:** Level ≥ 9 · Hari ≥ 1 · **setelah cerita "Dompet Kang Asep" selesai**, apa pun pilihanmu di sana

#### Tahap 1 - Masjid · Pak RT (pukul 16.00-21.00)

  **Pak RT:** Pak Misran, warga sudah mengumpulkan Rp5 juta untuk memperbaiki pos ronda dan lampu jalan.
  **Pak RT:** Kami butuh bendahara: orang yang pegang uangnya dan belanja bahannya. Banyak warga menyebut nama Bapak.
  *Kang Asep yang sedang duduk di teras masjid langsung berdiri.* *(hanya kalau `asep_utang_budi`)*
  **Kang Asep:** Saya setuju, Pak RT! Dompet saya dulu kembali utuh, sampai ke receh-recehnya. *(hanya kalau `asep_utang_budi`)*
  *Kang Asep yang sedang duduk di teras masjid menatap Pak Misran, lalu berbisik pada Pak RT.* *(hanya kalau `ambil_uang_asep`)*
  **Pak RT:** (pelan) Pak Misran... Kang Asep bilang uang di dompetnya dulu kurang dua ratus ribu. Itu cuma salah paham, kan? *(hanya kalau `ambil_uang_asep`)*
  *Dari jauh, Ucup mengacungkan jempol. "Ucup bantu angkat semen, Pak!"* *(hanya kalau `ucup_belajar`)*

**Pertanyaan:**

  **Pak Misran:** (Apa jawaban Pak Misran?)
**Pilihan jawaban:**

1. **"Saya bersedia, Pak RT"** (hanya ada kalau Pak Misran tidak pernah mengambil uang Kang Asep)

  **Pak RT:** Alhamdulillah. Saya umumkan di grup, ya.
  *Dua minggu kemudian, pos ronda dicat ulang dan lampu jalan menyala terang sampai ujung gang.*

2. **"Sebelumnya saya mau mengaku sesuatu..."** (hanya ada kalau Pak Misran pernah mengambil uang Kang Asep)

  **Pak Misran:** Kang Asep benar. Waktu itu saya ambil dua ratus ribu dari dompetnya. Saya khilaf.
  *Pak Misran mengembalikan uang itu ke tangan Kang Asep. Masjid mendadak sunyi.*
  **Kang Asep:** ...Saya hargai kejujuran Bapak. Nggak semua orang berani ngaku di depan warga.
  **Pak RT:** Kalau begitu saya tetap minta Bapak jadi bendahara. Orang yang berani mengaku salah, insyaallah amanah.

3. **"Itu salah paham. Saya tetap bersedia"** (hanya ada kalau Pak Misran pernah mengambil uang Kang Asep)

  **Pak RT:** ...Begitu, ya. Saya rundingkan dulu dengan warga.
  *Malamnya, di grup warga, Pak RT mengumumkan bendahara baru: Haji Doni.*

4. **"Biar yang lain saja, Pak RT"**

  **Pak RT:** Baik, Pak. Kami cari orang lain. Tapi kalau berubah pikiran, kabari saya.

**HASIL - BENDAHARA:**

- Reputasi: +3

  **Pop-up "Bendahara Kampung"**

  Pak Misran dipercaya memegang kas kampung. Pos ronda dan lampu jalan selesai diperbaiki.

  - +3 ulasan bintang 5 dari warga
- Pesan WA: Pak RT: "Bapak-Ibu, pos ronda & lampu jalan sudah beres. Laporan belanja lengkap dari Pak Misran sudah saya tempel di pos. Hatur nuhun!"

**HASIL - MENGAKU:**

- Uang: **-Rp200.000** (dikembalikan ke Kang Asep)
- Reputasi: +1

  **Pop-up "Berani Mengaku"**

  Pak Misran mengembalikan uang Kang Asep di depan warga. Pak RT tetap mempercayakan kas kampung kepadanya.

  - -Rp200.000 dikembalikan ke Kang Asep
  - +1 ulasan bintang 5 dari warga

**HASIL - MENGELAK:**

- Reputasi: -2

  **Pop-up "Warga Mulai Curiga"**

  Haji Doni menjadi bendahara. Beberapa warga mulai berbisik tentang Pak Misran.

  - 2 ulasan bintang 1 dari warga

**HASIL - MENOLAK:**

  **Pop-up "Cerita Selesai"**

  Haji Doni menjadi bendahara kas kampung.

---

### 4.40 Cerita Brand Unilever (v1.4)

Empat cerita baru (6 Des 2026) yang membuka **kerja sampingan brand**. Semua syarat: **Level ≥ 1**, bisa muncul mulai hari 1 (kecuali Molto mulai hari 2). Hasil "tolong" memberi **+3 reputasi** dan membuat beberapa tipe pelanggan lebih sering datang. Hasil apa pun (tolong/tolak) tetap membuka kerja sampingannya.

#### Lantai Masjid Kang Hasan (`wipol_kang_hasan`)

- **Syarat muncul:** Level ≥ 1 · Hari ≥ 1

#### Tahap 1 - Masjid · Kang Hasan (07.00-17.00)

  *Semalam hujan deras, got di samping masjid meluap. Serambi penuh lumpur, dan beberapa tikus got ikut naik ke dalam. Kang Hasan mengepel sendirian dengan seember air biasa.*
  **Pak Misran:** Assalamualaikum, Kang Hasan. Masyaallah, masjidnya kebanjiran?
  **Kang Hasan:** Waalaikumsalam, Pak Misran. Iya, Pak, airnya baru surut subuh tadi. Padahal nanti malam ada pengajian akbar, Kiai minta masjid sudah bersih sebelum Magrib.
  **Kang Hasan:** Dipel air biasa lantainya tetap kusam, Pak. Tikusnya juga lari-lari di serambi. Kalau begini, jamaah bisa nggak betah.
  **Pak Misran:** Pakai pembersih lantai, Kang. Di warung ada Wipol. Lantai kinclong lagi, serangga dan tikus juga malas mampir.
  **Kang Hasan:** Wah, kas DKM lagi tipis, Pak. Uang saya juga pas-pasan...

**Pertanyaan:**

  **Pak Misran:** (Bawakan Wipol dari warung dan bantu Kang Hasan ngepel?)
**Pilihan jawaban:**

1. **"Bawakan Wipol & bantu ngepel (Rp10.000)"**

  **Pak Misran:** Tunggu sebentar, Kang. Bapak ambilkan Wipol di warung, nanti kita pel bareng.
  *Pak Misran kembali membawa Wipol. Satu kemasan dituang ke ember, lalu mereka mengepel serambi dari ujung ke ujung.*
  **Kang Hasan:** Masyaallah, Pak, kinclong! Lumpurnya hilang, wangi lagi, tikusnya pada kabur.
  **Kang Hasan:** Pak, kalau Bapak ada waktu pagi-pagi, bantu saya ngepel lagi, ya. Habis hujan pasti becek lagi. Nanti saya mintakan upah dari kas DKM.
  **Pak Misran:** Insyaallah, Kang. Panggil saja Bapak.

2. **"Maaf, belum sempat"**

  **Pak Misran:** Maaf, Kang, Bapak harus jaga warung. Bapak doakan masjidnya cepat bersih sebelum pengajian.
  **Kang Hasan:** Iya, Pak. Kalau nanti Bapak ada waktu pagi-pagi, bantu saya ngepel, ya. Ada upah dari kas DKM.

3. **"Nanti saja"**

  **Pak Misran:** Kang, Bapak ke warung dulu sebentar, ya.
  **Kang Hasan:** Iya, Pak. Saya ngepel di sini sampai sore. Jangan lama-lama, ya, Pak, keburu Magrib.

**HASIL - BANTU:**

- Biaya membantu: Rp10.000
- Reputasi: +3
- Pelanggan: Kang Hasan 1,3x lebih sering, Kang Fadil 1,2x lebih sering

  **Pop-up "Masjid Kinclong"**

  Lumpur sisa banjir hilang, serambi masjid kinclong dan wangi, tikusnya pun kabur. Kang Hasan mengajak Pak Misran ngepel masjid bareng pagi-pagi.

  - Kerja sampingan baru: Pel masjid pakai Wipol bareng Kang Hasan (pagi)
  - Santri lebih sering belanja di warung
  - +3 ulasan bintang 5 dari warga

**HASIL - TOLAK:**

  **Pop-up "Cerita Selesai"**

  Kang Hasan membersihkan sisa banjir sendirian, tapi tetap mengajak Pak Misran membantu kapan-kapan.

  - Kerja sampingan baru: Pel masjid pakai Wipol bareng Kang Hasan (pagi)

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Warga:** Pak, jamaah pada nanya lantai masjid pakai apa. Habis kebanjiran malah lebih wangi, katanya. / **Pak Misran:** Wipol, Kang. Ada di warung.

---

#### Baju Bola Ucup (`rinso_ucup`)

- **Syarat muncul:** Level ≥ 1 · Hari ≥ 1 · **setelah** quest "Ucup Ingin Sekolah" selesai (hasil apa pun)

#### Tahap 1 - Rumah Warga · Ucup & Nenek Sumi (15.00-18.00)

  *Ucup pulang dari lapangan. Kaos merahnya belepotan lumpur dan noda rumput, Nenek Sumi geleng-geleng kepala.*
  **Ucup:** Pak Misran! Tadi Ucup cetak dua gol! Tapi... jatuh di lumpur, hehe.
  **Nenek Sumi:** Aduh, Cup. Itu kaos satu-satunya buat turnamen hari Minggu. Sudah Nenek kucek pakai sabun batangan, nodanya nggak mau hilang.
  **Ucup:** Kalau kaosnya kotor, nanti Ucup malu, Pak. Kaos teman-teman bagus semua...
  **Pak Misran:** Pakai Rinso, Nek. Noda lumpur dan rumput bisa hilang, wangi lagi.
  **Nenek Sumi:** Rinso? Nenek belum pernah coba, Nak. Uang Nenek juga lagi pas buat beli tepung rengginang...

**Pertanyaan:**

  **Pak Misran:** (Bawakan Rinso dari warung dan bantu kucek kaos Ucup?)
**Pilihan jawaban:**

1. **"Bawakan Rinso & bantu kucek (Rp2.000)"**

  **Pak Misran:** Tunggu sebentar, Nek. Bapak ambilkan Rinso di warung, kita kucek bareng.
  *Pak Misran kembali membawa Rinso. Kaos merah Ucup direndam di baskom berbusa, lalu dikucek pelan-pelan.*
  **Ucup:** Wah, merahnya terang lagi, Pak! Wangi juga!
  **Nenek Sumi:** Masyaallah, bersih betul. Nak Misran, kalau sempat pagi-pagi, bantu Nenek nyuci, ya. Cucian Ucup tiap hari begini. Nanti Nenek kasih upah.
  **Pak Misran:** Insyaallah, Nek. Hari Minggu Bapak nonton Ucup main, ya, Cup.
  **Ucup:** Siap, Pak! Ucup cetak gol buat Bapak!

2. **"Maaf, belum sempat"**

  **Pak Misran:** Maaf, Nek, Bapak harus jaga warung. Coba direndam dulu semalaman.
  **Nenek Sumi:** Iya, Nak. Kalau nanti sempat pagi-pagi, bantu Nenek nyuci, ya. Ada upahnya.

3. **"Nanti saja"**

  **Pak Misran:** Nek, Bapak ke warung dulu sebentar, ya.
  **Nenek Sumi:** Iya, Nak. Nenek di sini sampai sore.

**HASIL - BANTU:**

- Biaya membantu: Rp2.000
- Reputasi: +3
- Pelanggan: Ucup 1,3x lebih sering, Nenek Sumi 1,3x lebih sering

  **Pop-up "Kaos Juara Ucup"**

  Kaos merah Ucup bersih dan wangi lagi. Nenek Sumi mengajak Pak Misran membantu mencuci pagi-pagi.

  - Kerja sampingan baru: Kucek baju Ucup (pagi)
  - Ucup & Nenek Sumi lebih sering belanja
  - +3 ulasan bintang 5 dari warga

**HASIL - TOLAK:**

  **Pop-up "Cerita Selesai"**

  Nenek Sumi merendam kaos Ucup semalaman. Nodanya masih sedikit membekas.

  - Kerja sampingan baru: Kucek baju Ucup (pagi)

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Pak Misran:** Cup, kaosmu bersih dan wangi sekali. Pakai apa? / **Warga:** Pakai Rinso, Pak! Kata Nenek, wanginya awet seharian walau Ucup main bola.
- **Warga:** Pak! Hari Minggu Ucup cetak gol, kaos Ucup paling bersih di lapangan! / **Pak Misran:** Masyaallah, Cup. Bapak bangga.
- **Pak Misran:** Nek, jemuran Nenek wangi sampai ke jalan. Pakai apa? / **Warga:** Rinso, Nak Misran. Bersih, wanginya juga tahan lama.

---

#### Piring Pengajian Haji Doni (`sunlight_haji_doni`)

- **Syarat muncul:** Level ≥ 1 · Hari ≥ 1

#### Tahap 1 - Masjid · Haji Doni (16.00-21.00)

  *Sesudah pengajian, tumpukan piring, gelas, dan wajan bekas masak menggunung di dapur masjid. Minyaknya lengket semua.*
  **Haji Doni:** Pak Misran, alhamdulillah jamaahnya ramai. Tapi lihat dapur ini... ibu-ibu sudah pulang, piringnya belum ada yang cuci.
  **Haji Doni:** Dicuci pakai sabun colek, minyak wajannya malah licin ke mana-mana. Besok pagi mau dipakai masak sarapan santri.
  **Pak Misran:** Pakai Sunlight jeruk nipis, Pak Haji. Sedikit saja, lemaknya langsung terangkat. Wanginya juga segar.
  **Haji Doni:** Wah, boleh dicoba. Tapi tangan saya lagi pegal habis angkat karpet...

**Pertanyaan:**

  **Pak Misran:** (Bawakan Sunlight dari warung dan bantu cuci piring?)
**Pilihan jawaban:**

1. **"Bawakan Sunlight & bantu cuci (Rp2.000)"**

  **Pak Misran:** Sebentar, Pak Haji. Saya ambilkan Sunlight di warung, kita cuci bareng.
  *Pak Misran kembali membawa Sunlight. Satu per satu piring dan wajan berminyak dicuci sampai kinclong.*
  **Haji Doni:** Masyaallah, wajannya kesat, wanginya segar jeruk nipis. Cepat sekali, Pak.
  **Haji Doni:** Pak Misran, kalau pagi piring bekas pengajian semalam masih menumpuk, bantu saya cuci di sini, ya. Ada upah dari kas masjid.
  **Pak Misran:** Insyaallah, Pak Haji. Kabari saja.

2. **"Maaf, belum sempat"**

  **Pak Misran:** Maaf, Pak Haji, warung belum ada yang jaga. Coba direndam air panas dulu.
  **Haji Doni:** Iya, Pak. Kalau pagi-pagi sempat, bantu saya cuci piring di sini, ya. Ada upahnya.

3. **"Nanti saja"**

  **Pak Misran:** Pak Haji, saya ke warung dulu sebentar, ya.
  **Haji Doni:** Silakan, Pak. Saya masih di sini sampai Isya.

**HASIL - BANTU:**

- Biaya membantu: Rp2.000
- Reputasi: +3
- Pelanggan: Haji Doni 1,3x lebih sering, Bu Ida 1,2x lebih sering

  **Pop-up "Dapur Masjid Kinclong"**

  Piring dan wajan pengajian bersih dan wangi jeruk nipis. Haji Doni mengajak Pak Misran membantu cuci piring pagi hari.

  - Kerja sampingan baru: Cuci piring masjid bareng Haji Doni (pagi)
  - Haji Doni & ibu-ibu lebih sering belanja
  - +3 ulasan bintang 5 dari warga

**HASIL - TOLAK:**

  **Pop-up "Cerita Selesai"**

  Haji Doni merendam piringnya semalaman. Minyak wajannya masih sedikit lengket.

  - Kerja sampingan baru: Cuci piring masjid bareng Haji Doni (pagi)

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Pak Misran:** Pak Haji, dapur masjid sekarang wangi jeruk nipis. Pakai apa? / **Warga:** Sunlight, Pak Misran. Minyak wajan sekali usap hilang, wanginya segar sampai pagi.
- **Warga:** Santri pada bilang piring sarapannya kesat dan wangi. Alhamdulillah. / **Pak Misran:** Alhamdulillah, Pak Haji. Ikut senang.
- **Pak Misran:** Bu, piring di dapur masjid tadi wangi jeruk nipis. Ibu-ibu pakai apa? / **Warga:** Sunlight, Pak! Kata Haji Doni, sedikit saja lemaknya langsung hilang. Saya juga beli satu, ah.

---

#### Laundry Wangi Mewah (`molto_giska`)

- **Syarat muncul:** Level ≥ 1 · Hari ≥ 2 · **setelah** quest "Laundry Mba Giska" selesai (hasil apa pun)

#### Tahap 1 - Rumah Warga · Mba Giska (09.00-18.00)

  *Di teras rumah Mba Giska, tumpukan baju laundry menggunung. Mesin cucinya berputar tanpa henti.*
  **Mba Giska:** Pak Misran, laundry saya makin ramai. Tapi ada pelanggan yang protes, katanya bajunya bersih tapi baunya apek kalau dijemur pas mendung.
  **Mba Giska:** Saya mau pelanggan saya pulang bawa baju yang wanginya beda. Yang bikin orang nanya, 'pakai apa sih?'
  **Pak Misran:** Coba Molto Luxury Parfum yang Red Diamond Rose, Mba. Wanginya mewah, kayak parfum. Awet sampai sore.
  **Mba Giska:** Wah, boleh! Tapi saya kewalahan, Pak. Baju putih sama baju warna harus dipisah dulu, salah sedikit bisa luntur.

**Pertanyaan:**

  **Pak Misran:** (Bawakan Molto dari warung dan bantu Mba Giska mencuci?)
**Pilihan jawaban:**

1. **"Bawakan Molto & bantu cuci (Rp500)"**

  **Pak Misran:** Sebentar, Mba. Saya ambilkan Molto di warung, kita cuci bareng.
  *Pak Misran memasukkan baju ke mesin cuci, lalu menuang Molto ke laci pewangi. Teras jadi wangi mewah.*
  **Mba Giska:** Ya ampun, wanginya mewah banget, Pak! Kayak baru keluar dari toko baju.
  **Mba Giska:** Pak Misran, kalau pagi-pagi sempat, bantu saya cuci, ya. Nanti saya kasih upah. Deal?
  **Pak Misran:** Deal, Mba. Kabari saja.

2. **"Maaf, warung lagi ramai"**

  **Pak Misran:** Maaf, Mba, warung lagi ramai. Molto-nya nanti dibeli di warung saja, ya.
  **Mba Giska:** Oke, Pak. Kalau pagi-pagi sempat, bantu saya cuci, ya. Ada upahnya.

3. **"Nanti saja"**

  **Pak Misran:** Mba, saya ke warung dulu sebentar, ya.
  **Mba Giska:** Siap, Pak. Mesinnya masih muter kok.

**HASIL - BANTU:**

- Biaya membantu: Rp500
- Reputasi: +3
- Pelanggan: Mba Giska 1,3x lebih sering, Kang Fadil 1,1x lebih sering, Pak Rudi 1,1x lebih sering

  **Pop-up "Laundry Wangi Mewah"**

  Baju dari laundry Mba Giska sekarang wangi mewah Molto. Mba Giska mengajak Pak Misran membantu mencuci pagi-pagi.

  - Kerja sampingan baru: Bantu laundry Mba Giska (pagi)
  - Mba Giska, santri & pekerja kantoran lebih sering belanja
  - +3 ulasan bintang 5 dari warga

**HASIL - TOLAK:**

  **Pop-up "Cerita Selesai"**

  Mba Giska mencuci sendiri sampai sore. Bajunya bersih, tapi belum wangi.

  - Kerja sampingan baru: Bantu laundry Mba Giska (pagi)

**Sapaan warga setelah cerita selesai:**

*Cabang bantu:*

- **Pak Misran:** Kang, baju kokonya wangi mewah. Pakai apa? / **Warga:** Dari laundry Mba Giska, Pak. Katanya pakai Molto. Teman sekamar sampai pinjam baju saya, hehe.
- **Pak Misran:** Mas, kemejanya wangi sekali. Pakai apa? / **Warga:** Molto, Pak, dari laundry Mba Giska. Wanginya mewah, awet dari pagi sampai pulang kantor. Teman kantor pada nanya.
- **Warga:** Pak, pelanggan laundry saya nambah terus. Katanya wanginya bikin nagih, hehe. / **Pak Misran:** Alhamdulillah, Mba. Stok Molto saya siapkan terus.

---

Catatan: `laundry_giska` (cerita lama "Laundry Mba Giska") sekarang terbuka **Level 1** (dulu Level 6) dan dialognya memakai Rinso & Sunlight, bukan "sabun & deterjen" (detailnya di 4.23).

### 4.41 Parkir Gratis

- Tahap 1 di Toserba: "Tanya ke Suster Wati" lanjut, "Tidak ikut campur" tolak, "Nanti saja" tunda.
- Tahap 2: tanya Suster Wati di Puskesmas dalam pukul 07.00-22.00, lanjut otomatis.
- Tahap 3 di Toserba pukul 07.00-22.00.

**HASIL - Tata jalur darurat bersama (+45 menit):**

- Reputasi +3, Mang Jaja makin akrab, +3 ulasan bintang 5

  **Pop-up "Jalur yang Selalu Kosong"**

**HASIL - Ceritakan ke para pembeli (+20 menit):**

- Reputasi +2, Mang Jaja makin akrab, +2 ulasan bintang 5

  **Pop-up "Mereka Cuma Belum Tahu"**

**HASIL - TOLAK:**

- "Tidak ikut campur": Mang Jaja tetap menggeser motor sendirian sampai toserba tutup; tidak ada perubahan

### 4.42 Matahari dan Bulan

- Tahap 1 di Puskesmas dalam: "Tengok Nenek Sumi" lanjut, "Sarankan Suster istirahat" tolak, "Nanti saja" tunda.
- Tahap 2 di Rumah Nenek Sumi pukul 07.00-22.00, dengan dua cara menyelesaikan gambar.
- Tahap 3: kabari Suster Wati di Puskesmas dalam pukul 07.00-22.00.

**HASIL - Ajak Ucup menggambar di bungkusnya (+20 menit):**

Lanjut ke tahap 3 dengan cabang gambar.

- Reputasi +3, Nenek Sumi 1,3x dan Ucup/anak 1,2x lebih sering belanja, Suster Wati makin akrab, +3 ulasan bintang 5

  **Pop-up "Matahari dan Bulan"**

**HASIL - Ikat karet kuning dan karet hitam (+10 menit):**

Lanjut ke tahap 3 dengan cabang karet.

- Reputasi +2, Nenek Sumi 1,3x lebih sering belanja, Suster Wati makin akrab, +2 ulasan bintang 5

  **Pop-up "Karet Kuning, Karet Hitam"**

**HASIL - TOLAK:**

- "Sarankan Suster istirahat": cerita selesai di tahap 1. Suster Wati tetap mampir ke rumah Nenek Sumi tiap malam; kopinya sekarang empat gelas. Tidak ada perubahan

### 4.43 Selisih Lima Puluh Ribu

- Tahap 1 di Toserba dalam: "Bantu periksa struknya" lanjut (+20 menit), "Maaf, saya buru-buru" tolak, "Nanti saja" tunda.
- Tahap 2: tanya Kang Dadan di depan warung pukul 07.00-22.00, lanjut otomatis.
- Tahap 3 di Toserba dalam pukul 07.00-22.00.

**HASIL - Jujur ke atasan, saya temani (+20 menit):**

- Reputasi +3, Teh Aat makin akrab, +3 ulasan bintang 5

  **Pop-up "Kotak Susu Teh Aat"**

**HASIL - Catat di Buku Hutang saya (Pak Misran membayar Rp50.000):**

- Reputasi +1, utang Kang Dadan Rp50.000 dicatat di Buku Hutang dan dibayar 5 hari lagi, +1 ulasan bintang 5

  **Pop-up "Dicatat, Bukan Diberi"**

**HASIL - Ganti uangnya Rp50.000 (bayar Rp50.000):**

- Reputasi +1, Teh Aat makin akrab, +1 ulasan bintang 5

  **Pop-up "Kasnya Pas Lagi"**

**HASIL - TOLAK:**

- "Maaf, saya buru-buru": Teh Aat menutup kekurangannya dari gajinya sendiri lagi; tidak ada perubahan

### 4.44 Sambal Ibu

- Tahap 1 di Angkringan: "Bantu Cak Slamet" lanjut, "Maaf, saya harus ke warung" tolak, "Nanti saja" tunda.
- Tahap 2: minta cabai segar ke Abah Karta di sawah pukul 07.00-22.00, lanjut otomatis.
- Tahap 3 di Angkringan pukul 16.00-22.00.

**HASIL - Terima Rp250.000:**

- Uang +Rp250.000, reputasi +1, Cak Slamet makin akrab, +1 ulasan bintang 5

  **Pop-up "Sambal Ibu"**

**HASIL - Ambil separuh, sisanya buat Ibu:**

- Uang +Rp125.000, reputasi +3, Cak Slamet makin akrab, +3 ulasan bintang 5

  **Pop-up "Buat Jajan Ibu"**

**HASIL - Jadi pemasok bahan angkringan:**

- Uang +Rp100.000, warung sedikit lebih ramai, reputasi +1, +1 ulasan bintang 5

  **Pop-up "Pemasok Angkringan"**

**HASIL - TOLAK:**

- "Maaf, saya harus ke warung": pesanan jadi juga dengan sambal beli jadi; seorang ibu tua hanya makan sedikit lalu pulang tanpa bilang apa-apa. Tidak ada perubahan

### 4.45 Puisi Pak Galeh

- Tahap 1 di SD Negeri Sukamaju: "Cari di kertas bungkus warung" lanjut, "Sarankan minta murid menulis lagi" tolak, "Nanti saja" tunda.
- Tahap 2: cari puisi bersama Neng Shinta di depan warung pukul 07.00-22.00, lanjut otomatis.
- Tahap 3 di SD Negeri Sukamaju pukul 07.00-22.00.

**HASIL - Telepon Agus malam ini:**

- Reputasi +2, dapat chat dari Agus (puisi itu masih ada; Lebaran Agus pulang dan mematikan lampu warung), Pak Galeh makin akrab, +2 ulasan bintang 5

  **Pop-up "Lampu yang Padam Terakhir"**

**HASIL - Pajang puisi anak-anak di warung (+20 menit):**

- Reputasi +2, warung sedikit lebih ramai, pelanggan siswi 1,2x dan anak 1,2x, Pak Galeh makin akrab, +2 ulasan bintang 5

  **Pop-up "Dinding Puisi"**

**HASIL - TOLAK:**

- "Sarankan minta murid menulis lagi": Pak Galeh mencari sampai sore lalu pulang dengan tangan kosong; besoknya ia membuka kardus baru. Tidak ada perubahan

### 4.46 Surat untuk Bumi

- Hanya muncul kalau Puisi Pak Galeh selesai dengan hasil tolong, mulai besoknya, sekali saja.
- Tanpa pilihan. Pak Galeh menunjukkan puisinya sendiri "Surat Terbuka Asteroid kepada Bumi" karya Galeh Pramudianto (pernah terbit di Jurnal Sastra dan Bahasa Stanford University, tautan https://mantis.stanford.edu/galeh-pramudianto).
- Tidak ada perubahan reputasi, pelanggan, atau akrab.

> **Fun Fact: Pak Galeh di dunia nyata**
> Menurut kreator, Pak Galeh aslinya guru beneran di dunia nyata dan dia kakaknya Mba Giska. Puisi "Surat Terbuka Asteroid kepada Bumi" yang muncul di game adalah karya aslinya, dimasukkan dengan izin beliau, dan ada di website Stanford University. Menurut kreator, beliau satu-satunya orang Indonesia yang puisinya ada di sana.

### 4.47 Bravy Minta Maaf

- Tahap 1 di depan warung pukul 18.00-22.00.
- Pilihan tunda: "Beri saya waktu berpikir", cerita bisa disapa lagi.

**HASIL - Maafkan, ajak jaga warung:**

- Reputasi +3, dapat Rp100.000, chat dari Pak RT. Bravy berhenti memalak selamanya dan pencurian malam jauh lebih jarang. Sesudah itu Bravy berdiri di depan warung pukul 18.00-22.00 dan bisa disapa

  **Pop-up "Penjaga Malam"**

**HASIL - TOLAK:**

- "Belum bisa memaafkan": Bravy berhenti memalak dan tidak mengganggu warung lagi. Kesempatan kedua muncul 14 hari kemudian sebagai Bravy Datang Lagi

  **Pop-up "Belum Sekarang"**

### 4.48 Bravy Datang Lagi

- Muncul 14 hari setelah Bravy Minta Maaf ditolak, diundang Pak RT lewat pesan. Lokasi dan jam sama, depan warung pukul 18.00-22.00.
- Pilihan tunda: "Beri saya waktu berpikir", cerita bisa disapa lagi.

**HASIL - Maafkan, ajak jaga warung:**

- Hasil sama seperti di atas (reputasi +3, Rp100.000, Bravy jaga warung)

**HASIL - TOLAK:**

- "Tetap belum bisa": cerita selesai permanen. Bravy tetap bekerja di pasar; kadang ia lewat di depan warung, mengangguk, lalu jalan terus. Bravy tetap tidak memalak

  **Pop-up "Jalan Masing-masing"**

### 4.49 Dokter Push Rank

- Tahap 1 di warung hari Minggu pukul 09.00-16.00: "Boleh, tiap Minggu juga boleh" lanjut, "Nanti saja, Dok" tunda. Tidak ada pilihan tolak di tahap ini.
- Tahap 2: Minggu berikutnya, otomatis lanjut.
- Tahap 3: Minggu berikutnya, dr. Ferry keselek mie.

**HASIL - Tolong dr. Ferry:**

- Reputasi +1, dapat vitamin (energi turun 15% lebih lambat selama 7 hari), vitamin bisa dibeli Rp35.000 di Puskesmas, +1 ulasan bintang 5

  **Pop-up "Vitamin dari dr. Ferry"**

**HASIL - TOLAK:**

- "Diam saja": tanpa reputasi dan tanpa vitamin gratis; vitamin tetap bisa dibeli Rp35.000 di Puskesmas

  **Pop-up "Cerita Selesai"**
## 6. Daftar Kejadian Acak

Kejadian-kejadian yang bisa terjadi secara acak di warung. Mulai hari ke-2, tiap siang diundi apakah ada satu kejadian (peluang 45% per hari). Kalau ada, satu kejadian dipilih dari kejadian yang memenuhi syarat hari itu (jam, tanggal, level), dan kolom Bobot Undian menentukan mana yang paling sering muncul: angka besar = lebih sering.

| Kejadian | Mulai Hari | Bobot Undian | Dampak | Cara Mengatasi |
|---|---|---|---|---|
| Listrik padam | Hari 2 | 2 | Minuman tidak laris | Beli genset |
| Rombongan datang | Hari 2 | 2.5 | Lebih ramai, air mineral/teh/ciki laris | - |
| Palak preman | Hari 2 | 1.5 → **2.6** (v1.4) | Setoran Rp10.000-20.000, sekarang bisa dilawan duel 3 ronde | Beli CCTV atau lawan preman |
| Borongan | Hari 2 | 2.5 | Pesanan 2-3 jenis, 3-8 unit, reputasi +2 | - |
| Gajian (tanggal muda) | Hari 2 | 4 | Pelanggan datang lebih sering, belanja lebih banyak | - |
| Arisan | Hari 2 | 2 | Pesanan 2-4 jenis, 3-6 unit, tip Rp5.000-15.000, reputasi +1 | - |
| Preman nongkrong | Sesudah menolak palak / kalah duel | - | Warung sangat sepi, dia betah 3-4 jam (2 jam sesudah kalah duel) | Dibantu warga, dia bisa lebih cepat pergi |
| Pencurian | 5 | - | Kehilangan barang (maks Rp40.000) | Beli CCTV |
| Uang palsu | 8 | - | Ketahuan saat tutup, hanya uang tunai | Beli QRIS |
| Tikus | 6 | - | Makan barang (beras, gula, rengginang, biskuit, roti) | Neo minimal Tetangga akrab |

**Catatan undian:** Gajian paling sering muncul (bobot 4). Sejak v1.4 bobot palak preman **naik dari 1.5 ke 2.6**, kira-kira **10% per hari buka biasa** (dulu 6,4%), **7,5%** di tanggal muda, **12%** di awal game sebelum arisan, dan **3,5%** kalau punya CCTV. Kejadian bertanda "-" (preman nongkrong, pencurian, uang palsu, tikus) tidak ikut undian bobot; mereka dicek terpisah tiap hari dengan peluang sendiri: pencurian 8%, tikus 7%, uang palsu 5%.

**Angka pelengkap:**

- Palak preman: bobot turun jadi 0,78 kalau punya CCTV (2,6 × 0,3). Selama preman kapok 14 hari sesudah kalah duel, bobot palak jadi **0**, preman sama sekali tidak datang memalak. Setoran Rp10.000 mulai hari 1, Rp15.000 mulai hari 4, Rp20.000 mulai hari 6.
- Pencurian: dengan CCTV turun dari 8% jadi 2% per hari (×0,25). Paling banyak 2 jenis, 3 unit, nilai maksimal Rp40.000.
- Uang palsu: hanya dicek kalau uang tunai hari itu minimal Rp50.000. Dengan QRIS turun dari 5% jadi 3,5% (×0,7). Yang hilang Rp20.000, atau Rp50.000 kalau uang tunai hari itu Rp150.000 ke atas (peluang 50%). Peluangnya juga bisa mengecil kalau kamu baru saja berinfak atau memilih doa supaya dijauhkan dari musibah.
- Tikus: kalau Neo sudah akrab minimal Tetangga, turun dari 7% jadi 1,4% per hari (×0,2). Paling banyak 2 jenis, 2 unit.
- Jam mulai kejadian siang: listrik padam 09.00-15.00, rombongan 09.00-12.00, palak 10.00-16.00, borongan 09.00-15.00, gajian 09.00-09.30, arisan 16.00-17.00. Kalau jatuh Jumat jam 11.00-13.00, digeser 2 jam.

### Detail kejadian

**Listrik padam:** Kulkas mati, minumannya tidak dingin. Tidak ada yang beli minuman sampai listrik menyala lagi. Genset langsung menyala jika ada.

**Rombongan datang:** Bapak-bapak kerja bakti. Bolak-balik mampir beli minum dan camilan. Siapkan air mineral dan kopi!

**Palak preman:** Preman memalak. Setoran Rp10.000 (hari 1), Rp15.000 (hari 4), Rp20.000 (hari 6). Kalau menolak, reputasi -1. CCTV mengurangi kejadian.

**Borongan:** Pesanan borongan (air mineral, teh botol, kopi susu, soda, ciki, biskuit, permen, mie goreng, mie rebus). 2-3 jenis, 3-8 unit. Reputasi +2.

**Gajian:** Hari gajian pabrik. Warga lebih ramai belanja dan belanjanya lebih banyak. Hanya tanggal 25 s.d. 3 (tanggal muda).

**Arisan:** Pesanan arisan (ciki, biskuit, rengginang, teh botol, permen, roti). 2-4 jenis, 3-6 unit. Tip Rp5.000-15.000 (peluang 50%). Reputasi +1. *(v1.4: daftar barang dipangkas: "kerupuk" diganti rengginang, "kopi bubuk" diganti roti.)*

**Preman nongkrong:** Dia tidak muncul karena undian harian. Preman nongkrong di depan warung kalau kamu **menolak setoran palak** (biasanya 3-4 jam) atau sesudah **kalah duel** melawannya (2 jam). Selama dia masih di situ, warung sepi sekali dan pembeli pada kabur. Kalau warga datang membantu mengusirnya, dia bisa lebih cepat pergi, paling sebentar 40 menit. CCTV berpengaruh tidak langsung saja: palak lebih jarang datang, jadi kesempatan nongkrongnya ikut berkurang.

**Pencurian:** Kehilangan barang. Mulai hari 5. CCTV membantu. Maks 2 jenis, 3 unit, Rp40.000.

**Uang palsu:** Mulai hari 8. Ketahuan saat tutup, hanya uang tunai. QRIS mengurangi kejadian.

**Tikus:** Mulai hari 6. Malam hari, ketahuan saat buka. Jarang kalau Neo minimal Tetangga akrab. Makan beras, gula, rengginang, biskuit, roti. *(v1.4: "kerupuk" dihapus dari daftar.)*

**Preman bisa dilawan (v1.4):** saat preman minta uang keamanan, pilih lawan lewat **duel 3 ronde** (mini-game ketuk). Menang = tidak bayar dan reputasi aman; kalah = tetap setor. CCTV tetap menurunkan peluang preman datang.

## 7. Karakter Kasbon (Hutang)

Pembeli bisa berutang di kasir. Utangnya dicatat di Buku Hutang, lalu ditagih kalau lewat janji. Bagian ini merangkum cara kerja sistem kasbon dan siapa saja yang bisa minta utang, disusun dari analisis data game v0.40 dan diperbarui untuk v1.2.

### Kapan pembeli minta ngutang

Kasbon tidak muncul karena uang pembeli kurang. Undiannya acak setiap kali kamu menekan Layani: game memutuskan apakah pembeli ini "dompetnya ketinggalan", lalu kamu pilih Kasih atau Tolak.

Syarat agar permintaan kasbon bisa muncul:

- Sudah hari ke-2 atau lebih. Hari pertama tidak ada kasbon.
- Bukan mode latihan, dan tutorial sudah selesai.
- Maksimal 2 permintaan kasbon per hari.
- Maksimal 4 utang aktif sekaligus, dan hanya 1 utang per tipe warga.
- Peluang 10% per pembeli. Kalau ini permintaan pertama hari itu dan sudah lewat jam 12.00, peluangnya naik jadi 35%.
- Hanya 8 tipe pembeli yang bisa minta kasbon (tabel di bawah). Tipe lain tidak pernah minta utang di kasir.
- Mulai v1.0, pembeli yang datang membawa tawaran tip (bertanda bintang) tidak minta kasbon.
- Mulai v1.2, **utang paling sedikit Rp10.000** (warga tidak lagi ngutang receh), dan utang baru bisa **dicicil kalau Rp20.000 ke atas**.

Kalau kamu kasih, barang tetap keluar dari rak dan tercatat terjual, tapi uangnya tidak masuk kas. Nilainya dicatat sebagai utang sebesar total belanjaannya.

### Karakter yang bisa kasbon

| Tipe pembeli | Warga bernama | Varian tanpa nama |
|---|---|---|
| kantoran | Pak Rudi | Pak Hendra, Kang Yayan, Pak Engkus, Kang Dede, Kang Oding |
| ojek | Kang Asep | - |
| ibu_rumah_tangga | Bu Ida, Bu Eni | Bu Imas, Ceu Iis, Bu Enok |
| nenek | Nenek Sumi | Nini Onah, Nini Eha, Nini Cucu |
| tukang | Mang Ujang | - |
| petani | Abah Karta | - |
| giska | Mba Giska | - |
| pak_rt | Pak RT | - |

Yang menentukan bukan nama, tapi tipe pembeli. Varian pakaian mewarisi sifat tipe asalnya, jadi Bu Imas atau Nini Onah bisa ikut minta kasbon. Tipe di luar tabel (pelajar, siswi, anak, santri, kurir, haji) tidak pernah minta utang di kasir. Kang Dadan hanya berutang lewat quest cerita, bukan di kasir.

### Yang tidak mengembalikan

Tidak ada karakter yang selalu kabur. Peluang gagal bayar diundi per utang, bukan per nama.

- 10% utang langsung ditandai "susah bayar" begitu kamu memberikannya. Warga ini tidak datang pada hari janji.
- Kalau tidak ditagih sampai lewat 3 hari dari hari janji, statusnya otomatis jadi "Diikhlaskan" dan uangmu hangus.
- Penagihan dilakukan lewat Buku Hutang, sekali sehari per utang. Peluang berhasil: Halus 45%, Tegas 80%. Tiap percobaan menambah 15%, dan tagihan ketiga pasti berhasil.
- Kasus paling parah: pembeli tanpa nama dengan utang Rp50.000 ke atas. Saat kamu tagih pertama kali, ada 50% peluang dia "pindah rumah" dan utangnya hilang permanen, tidak bisa ditagih lagi. Warga bernama tidak bisa pindah rumah.

### Yang mengembalikan

Mayoritas bayar sendiri tanpa perlu ditagih.

- 90% utang dibayar pada hari janji, yaitu 1-2 hari setelah kasbon dan digeser ke hari buka berikutnya kalau warung libur. Dia datang ke warung antara jam 10.00 dan 15.30.
- Kalau telat lalu datang setelah ditagih, ada tiga pilihan: lunasi penuh (akrab -2), cicil separuh (akrab +2, sisa tetap di buku), atau ikhlaskan (akrab +6 dan dapat ulasan bintang 5).
- Semua utang dari quest warga dijamin lunas, tidak pernah kena undian 10% gagal bayar. Daftar questnya ada di bagian 5. Quest Warga.

| Quest | Karakter | Jumlah | Jatuh tempo |
|---|---|---|---|
| Kasbon Bu Ida | Bu Ida | Rp60.000 | 14 hari |
| Motor Kang Asep Mogok | Kang Asep | Rp120.000 | 3 hari |
| Istri Kang Dadan Melahirkan | Kang Dadan | Rp150.000 | 5 hari |
| Perkakas Mang Ujang | Mang Ujang | Rp100.000 | 4 hari |
| Hama Wereng di Sawah | Abah Karta | Rp200.000 | 6 hari |
| Dimas Masuk SMK | Dimas | Rp75.000 | 7 hari |

### Buku Hutang

Catatan kuning di kamar Pak Misran. Isinya kolom Nama, Jumlah, Tgl, dan Keterangan.

- Janji bayar 12 Nov: belum jatuh tempo.
- Mau datang bayar: sudah janji datang setelah ditagih.
- Telat 3 hari!: lewat janji dan belum ditagih.
- Lunas 13 Nov: sudah dibayar penuh.
- Diikhlaskan: utang dihapus, uang tidak kembali.
- Pindah rumah, hilang: pembeli tanpa nama kabur, utang hangus permanen.

### Efek ke hubungan

- Kasih kasbon: akrab +4 dan dapat ulasan bintang 5.
- Tolak kasbon: akrab -6, dan tipe pembeli itu 65% lebih jarang datang selama 7 hari.
- Tagih tegas: akrab -3 untuk warga bernama, dan 30% peluang dapat ulasan jelek ("ditagih kayak debt collector").
- Lunasi penuh setelah ditagih: akrab -2. Cicil: +2. Ikhlaskan: +6.

### Tips kasbon

- Kasbon bagus untuk menarik pelanggan, bukan untuk menambal kas. Uang keluar dulu, baru kembali 1-2 hari kemudian.
- Jangan biarkan 4 slot utang aktif penuh. Selama penuh, permintaan kasbon lain otomatis tidak muncul.
- Pembeli tanpa nama dengan belanja Rp50.000 ke atas adalah risiko terbesar. Kalau mau aman, tolak yang nominalnya besar.
- Tagih di hari telat pertama, jangan menunggu. Tagihan ketiga pasti berhasil, dan gaya tegas paling cepat.
- Warga bernama tidak bisa "pindah rumah", jadi utang mereka selalu bisa dikejar sampai lunas.

## 8. Daftar Harga

Daftar harga jual semua barang, ikan, dan buah di Pasar. Modal = harga beli, Jual = harga jual ke pelanggan.

**Perubahan v1.4.2:** modal 26 barang turun (misalnya mie goreng Rp2.500 → Rp2.250, galon Rp6.000 → Rp5.500). Harga jual Granita Teh Tarik dan Granita Cappucino ikut turun Rp3.000 → Rp2.000, untungnya tinggal Rp500 per botol. Harga jual barang lain tidak berubah.

### 8.1 Harga Barang


| Nama Barang | Modal | Jual | Keuntungan | Peluang |
|---|---|---|---|---|
| <img class="ikon" src="assets/img/game/barang/mi-goreng.webp" alt=""> Mie goreng | Rp2.250 | Rp3.500 | Rp1.250 | 10 |
| <img class="ikon" src="assets/img/game/barang/mi-rebus.webp" alt=""> Mie rebus | Rp2.250 | Rp3.500 | Rp1.250 | 8 |
| <img class="ikon" src="assets/img/game/barang/minyak-goreng.webp" alt=""> Minyak goreng 1 L → **Minyak Segitiga Emas 1L** | Rp18.750 | Rp20.000 | Rp1.250 | 6 |
| <img class="ikon" src="assets/img/game/barang/galon.webp" alt=""> Galon isi ulang | Rp5.500 | Rp8.000 | Rp2.500 | 4 |
| <img class="ikon" src="assets/img/game/barang/lpg.webp" alt=""> LPG 3 kg | Rp17.000 | Rp22.000 | Rp5.000 | 3 |
| <img class="ikon" src="assets/img/game/barang/beras.webp" alt=""> Beras 1 kg | Rp12.500 | Rp15.000 | Rp2.500 | 4 |
| <img class="ikon" src="assets/img/game/barang/telur.webp" alt=""> Telur | Rp1.900 | Rp2.500 | Rp600 | 6 |
| <img class="ikon" src="assets/img/game/barang/ciki.webp" alt=""> Ciki | Rp1.250 | Rp2.500 | Rp1.250 | 8 |
| <img class="ikon" src="assets/img/game/barang/permen.webp" alt=""> Permen | Rp100 | Rp500 | Rp400 | 6 |
| <img class="ikon" src="assets/img/game/barang/biskuit.webp" alt=""> Biskuit | Rp1.750 | Rp3.000 | Rp1.250 | 6 |
| <img class="ikon" src="assets/img/game/barang/air-mineral.webp" alt=""> Air mineral 600 ml | Rp2.100 | Rp4.000 | Rp1.900 | 7 |
| <img class="ikon" src="assets/img/game/barang/teh-botol.webp" alt=""> Teh manis botol → **Granita Teh Tarik** | Rp1.500 | Rp2.000 | Rp500 | 6 |
| <img class="ikon" src="assets/img/game/barang/kopi-susu.webp" alt=""> Kopi susu botol → **Granita Cappucino** | Rp1.500 | Rp2.000 | Rp500 | 4 |
| <img class="ikon" src="assets/img/game/barang/soda.webp" alt=""> Minuman soda kaleng | Rp4.500 | Rp7.000 | Rp2.500 | 4 |
| <img class="ikon" src="assets/img/game/barang/minuman-energi.webp" alt=""> Minuman energi | Rp4.500 | Rp7.000 | Rp2.500 | 4 |
| <img class="ikon" src="assets/img/game/barang/sachet.webp" alt=""> Kopi sachet | Rp900 | Rp1.500 | Rp600 | 6 |
| <img class="ikon" src="assets/img/game/barang/molto.webp" alt=""> Kerupuk → **Molto** (sachet) | Rp350 | Rp500 | Rp150 | 5 |
| <img class="ikon" src="assets/img/game/barang/sayur.webp" alt=""> Sayuran (cabai, bawang, tomat) | Rp3.750 | Rp5.000 | Rp1.250 | 5 |
| <img class="ikon" src="assets/img/game/barang/obat.webp" alt=""> Obat warung | Rp2.250 | Rp3.500 | Rp1.250 | 3 |
| <img class="ikon" src="assets/img/game/barang/wipol.webp" alt=""> Buku tulis → **Wipol** (pembersih lantai) | Rp4.000 | Rp5.000 | Rp1.000 | 3 |
| <img class="ikon" src="assets/img/game/barang/rengginang.webp" alt=""> Rengginang Nenek Sumi | Rp2.500 | Rp5.000 | Rp2.500 | 4 |
| <img class="ikon" src="assets/img/game/barang/makanan-kucing.webp" alt=""> Makanan kucing | Rp5.500 | Rp8.000 | Rp2.500 | 3 |
| <img class="ikon" src="assets/img/game/barang/gula.webp" alt=""> Gula pasir 1/2 kg | Rp8.100 | Rp10.000 | Rp1.900 | 5 |
| <img class="ikon" src="assets/img/game/barang/garam.webp" alt=""> Teh celup → **Garam Segitiga Emas** 250 g | Rp2.100 | Rp2.500 | Rp400 | 3 |
| <img class="ikon" src="assets/img/game/barang/sunlight.webp" alt=""> Sabun mandi → **Sunlight** (cuci piring) | Rp1.500 | Rp2.000 | Rp500 | 4 |
| <img class="ikon" src="assets/img/game/barang/rinso.webp" alt=""> Deterjen bubuk → **Rinso** (sachet) | Rp800 | Rp1.000 | Rp200 | 5 |
| <img class="ikon" src="assets/img/game/barang/susu-kotak.webp" alt=""> Susu kotak | Rp3.100 | Rp5.000 | Rp1.900 | 4 |
| <img class="ikon" src="assets/img/game/barang/es-krim.webp" alt=""> Es krim | Rp2.500 | Rp5.000 | Rp2.500 | 4 |
| <img class="ikon" src="assets/img/game/barang/kurma.webp" alt=""> Kurma 250 g | Rp11.250 | Rp15.000 | Rp3.750 | 3 |
| <img class="ikon" src="assets/img/game/barang/sirup.webp" alt=""> Sirup botol | Rp12.250 | Rp16.000 | Rp3.750 | 3 |
| <img class="ikon" src="assets/img/game/barang/roti.webp" alt=""> Roti | Rp2.750 | Rp4.000 | Rp1.250 | 4 |
| <img class="ikon" src="assets/img/game/barang/jamu.webp" alt=""> Jamu kunyit asam | Rp3.100 | Rp5.000 | Rp1.900 | 3 |
| Top-up Saldo E-Wallet Rp10.000 → **Top-up DANA Rp50.000** | Rp50.000 | Rp52.000 | Rp2.000 | 1 |
| Paket data 2 GB | Rp12.000 | Rp14.000 | Rp2.000 | 3 |
| Paket data 5 GB | Rp25.000 | Rp28.000 | Rp3.000 | 2 |
| Paket data 10 GB | Rp45.000 | Rp49.000 | Rp4.000 | 1 |
| <img class="ikon" src="assets/img/game/barang/token-listrik.webp" alt=""> Token listrik Rp20.000 | Rp20.000 | Rp22.000 | Rp2.000 | 2 |



---



**Jam laris (barang lebih sering diminta di jam tertentu):**
- Air mineral 600 ml: jam 11-15
- Granita Teh Tarik: jam 11-16
- Granita Cappucino: jam 6-9
- Minuman soda kaleng: jam 16-21
- Minuman energi: jam 10-16
- Kopi sachet: jam 6-10
- Molto: jam 7-11 (x1,4)
- Sayuran (cabai, bawang, tomat): jam 6-10
- Wipol: jam 6-9 (x1,5)
- Wipol: jam 15-17 (x1,3)
- Rengginang Nenek Sumi: jam 15-18
- Gula pasir 1/2 kg: jam 6-10
- Gula pasir 1/2 kg: jam 15-18
- Garam Segitiga Emas: jam 6-10
- Sunlight: jam 15-19
- Rinso: jam 7-11
- Susu kotak: jam 6-9
- Susu kotak: jam 12-15
- Es krim: jam 11-16
- Roti: jam 6-10
- Roti: jam 15-18
- Jamu kunyit asam: jam 6-9
- Jamu kunyit asam: jam 15-18

### 8.2 Harga Ikan

Ikan hasil mini-game memancing di area sawah. Disimpan di Tas dan dijual di Pasar. Harga per ekor.

| Ikan | Harga jual (Rp) | Zona lemparan | Jendela ketuk (detik) | Keterangan |
|---|---|---|---|---|
| <img class="ikon" src="assets/img/game/ikan/wader.webp" alt=""> Ikan wader | 500 | Dekat | 0,95 | Biasa, tenang |
| <img class="ikon" src="assets/img/game/ikan/sepat.webp" alt=""> Ikan sepat | 700 | Dekat | 0,93 | **Baru v1.4**, tenang |
| <img class="ikon" src="assets/img/game/ikan/betok.webp" alt=""> Ikan betok | 1200 | Dekat, Tengah | 0,9 | **Baru v1.4**, sentak |
| <img class="ikon" src="assets/img/game/ikan/mujair.webp" alt=""> Ikan mujair | 1500 | Dekat, Tengah | 0,9 | Biasa, tenang |
| <img class="ikon" src="assets/img/game/ikan/nila.webp" alt=""> Ikan nila | 2000 | Dekat, Tengah, Jauh | 0,85 | Biasa, sentak |
| <img class="ikon" src="assets/img/game/ikan/lele.webp" alt=""> Ikan lele | **2100** (dulu 3000) | Tengah, Jauh | 0,8 | Biasa, berat |
| <img class="ikon" src="assets/img/game/ikan/tawes.webp" alt=""> Ikan tawes | 2500 | Tengah, Jauh | 0,84 | **Baru v1.4**, campur |
| <img class="ikon" src="assets/img/game/ikan/gabus.webp" alt=""> Ikan gabus | **3500** (dulu 5000) | Tengah, Jauh | 0,75 | Langka, sentak |
| <img class="ikon" src="assets/img/game/ikan/belut.webp" alt=""> Belut sawah | 4000 | Tengah, Jauh | 0,78 | **Baru v1.4**, berat |
| <img class="ikon" src="assets/img/game/ikan/baung.webp" alt=""> Ikan baung | **7000** (dulu 10000) | Jauh | 0,7 | Langka, campur |
| <img class="ikon" src="assets/img/game/ikan/gurame.webp" alt=""> Ikan gurame | 7500 | Jauh | 0,72 | **Baru v1.4**, campur |
| <img class="ikon" src="assets/img/game/ikan/dewa.webp" alt=""> Ikan dewa | 100000 | Jauh | 0,3 | Legendaris |
| <img class="ikon" src="assets/img/game/ikan/mustika-naga.webp" alt=""> Ikan Mustika Naga | 250000 | Jauh | 0,2 | **Baru v1.4**, naga, hanya 18.00-20.00, maks 1/hari |

Zona mengikuti meter jarak saat melempar: **Dekat** 0,06-0,28, **Tengah** 0,40-0,62, **Jauh** 0,75-0,97. Ikan di luar zona kail tidak akan menyambar. Bobot per zona (makin besar makin sering):

| Zona | Bobot ikan |
|---|---|
| Dekat | wader 72, mujair 26, sepat 10, betok 6, nila 2 |
| Tengah | nila 40, mujair 38, lele 20, tawes 8, betok 6, belut 4, gabus 2 |
| Jauh | nila 40, lele 38, gabus 18, tawes 6, belut 6, baung 4, gurame 3 |

Tiap kali masuk area mancing, muncul 3 ikan (satu per zona) dan kadang 1 ikan tambahan di zona acak (peluang 60%). Kalau ikan tersisa kurang dari 3, kolam diisi lagi dengan 3 ikan baru (plus kemungkinan 1 tambahan). Jendela = detik untuk mengetuk setelah ikan menyambar; ikan langka lebih gesit. Ikan dewa dan Mustika Naga tidak ikut undian bobot zona: keduanya hanya diundi saat ikan muncul di zona **Jauh** dan setelah lemparan pertama sesi (jadi tidak muncul di 3 ikan awal). Peluangnya 0,6% (dewa) dan 0,3% (Mustika Naga) per kemunculan ikan di zona Jauh, diundi terpisah sebelum ikan biasa, dan tidak ikut digandakan iklan x2. Sifat ikan di tabel: **tenang** = paling gampang, **sentak** = menyambar-nyambar, **berat** = tarikan rata tapi kuat, **campur** = campuran tenang dan sentak; dewa dan naga paling kuat.

**Perubahan v1.4:** 6 ikan baru ditambahkan dan **harga lele, gabus, baung turun 30%** karena memancing seharian dulu terlalu untung. Energi per lemparan naik dari 3% jadi **5%**, waktu 3 menit per lemparan. Ikan Mustika Naga bercahaya (ungu) hanya muncul pukul **18.00-20.00**, maksimal 1 ekor per hari, dan penampakannya diundi terpisah seperti ikan dewa. *(Catatan: komentar data menyebut "Bu Ida beli maks Rp300.000/hari", tapi batas itu **tidak ada di skrip game (dicek hingga v2.0)**. Fungsi `jual_hasil_alam()` menjual semua isi Tas tanpa plafon. Anggap tidak ada batas.)*



### 8.3 Harga Buah
Buah hasil mini-game petik buah di area sawah. Disimpan di Tas dan dijual di Pasar. Harga per buah.

| Buah | Harga jual (Rp) | Kemungkinan muncul | Keterangan |
|---|---|---|---|
| <img class="ikon" src="assets/img/game/buah/jambu.webp" alt=""> Jambu air | 500 | 45 | Biasa |
| <img class="ikon" src="assets/img/game/buah/sawo.webp" alt=""> Sawo | 700 | 25 | **Tidak bisa dipetik lagi**, pohon sawo dihapus di v1.4 (diganti kelapa); hanya sisa stok Tas lama yang masih bisa dijual |
| <img class="ikon" src="assets/img/game/buah/mangga.webp" alt=""> Mangga | 1000 | 20 | Biasa |
| <img class="ikon" src="assets/img/game/buah/alpukat.webp" alt=""> Alpukat | 2000 | 10 | Langka |
| <img class="ikon" src="assets/img/game/buah/kelapa.webp" alt=""> Kelapa | 1500 | 0 | Tidak muncul acak (dapat dari pohon) |

Catatan: makin kecil angka = makin langka. Kelapa tidak muncul acak di mini-game petik; didapat dari pohon kelapa yang tumbuh di area sawah. Jumlah buah di tiap pohon dan hari tumbuhnya ada di **Detail Pohon Buah** (bab 10), buah matang menunggu dipanen, tidak busuk.

### 8.4 Harga Beli, Belanja Online vs Grosir

Dua cara mengisi stok warung: **Belanja Online** (aplikasi HP, lewat agen) dan **Grosir** (kios Haji Maman di pasar). Harga keduanya berubah setiap hari, tapi mekanismenya berbeda. Tabel perbandingan harga satuan Online, Pasar, dan Toserba ada di [8.12 Perbandingan Harga Online, Pasar, dan Toserba](#812-perbandingan-harga-online-pasar-dan-toserba).

<img class="ikon" src="assets/img/game/potret/agen.webp" alt=""> **Belanja Online**

- Harga dasarnya = harga beli (kolom Modal di 8.1).
- Setiap pagi, 1-3 barang kebagian **promo harian** dengan diskon acak **10%, 15%, atau 20%**. Diumumkan lewat chat "Sales Grosir" (mis. *Promo khusus hari ini: beras 15%, telur 10%*).
- Barang **khas agen**, yaitu barang yang terbuka karena cerita warga **ditolak** (mis. Susu Sekolah setelah menolak "Ucup Ingin Sekolah") harganya **10% lebih mahal** dari harga dasar.
- Harga akhir dibulatkan ke kelipatan Rp100.
- Mulai v1.0, daftar barang di aplikasi diurutkan dari **stok paling sedikit** (stok di rak + kiriman yang sedang jalan), jadi barang yang hampir habis muncul paling atas.
- Peringatan **stok menipis** muncul kalau stok barang (termasuk kiriman) tinggal **5 atau kurang** (sebelumnya 2).
- Mulai v1.2, stok tiap barang paling banyak **100**. Stok lama yang lebih dari 100 tetap aman dan bisa dijual.
- Aplikasi punya filter **Stok di bawah 5** dan **Diskon**; keduanya bisa dipakai bersamaan. Tampilan juga lebih lega, jadi lebih banyak barang terlihat sekaligus. Saldo QRIS tampil di layar belanja.

**Grosir (Haji Maman)**

- Kiosnya di pasar, di antara kios toples dan kios buah.
- Harganya **acak setiap hari**, tapi ada patokan tetap:
  - **45%** kemungkinan lebih murah: **85%-90%** dari harga modal Belanja Online.
  - **55%** kemungkinan lebih mahal: **105%-120%** dari modal.
  - Pembulatan: kelipatan Rp50 untuk harga di bawah Rp1.000, kelipatan Rp100 untuk Rp1.000 ke atas.
- Barang yang sedang dapat promo harian tidak dijual di grosir.
- Barang yang dibeli masuk ke **Tas** dulu, baru ditata ke rak warung. Sejak v1.4.1 **1 kotak Tas muat 15 barang** (dulu 10).
- Salah pencet bisa dibatalkan satu-satu lewat tombol **"Batal 1"** (v0.39): barang kembali ke Tas, uang dikembalikan, total belanja dikurangi.

**Perbedaan utamanya**

- Tidak ada selisih harga tetap di antara dua kanal. Keduanya berubah tiap hari.
- Di aplikasi Belanja Online, diskon promo yang sedang aktif selalu terlihat (label "PROMO -x%").
- Barang khas agen selalu minimal 10% di atas harga belinya.
- Semua harga dihitung di dalam game, jadi tidak butuh internet; internet hanya untuk cek lisensi, cek versi, kode redeem, papan online, dan pengiriman data.

### 8.5 Atur Harga Jual

Harga jual tiap barang bisa diubah sendiri lewat aplikasi **Harga Jual** di HP, atau tombol **− / +** di panel belanja stok. Kolom Jual di tabel 8.1 adalah harga disarankan, bukan harga mati.

- Langkah perubahan Rp100 untuk barang di bawah Rp10.000, dan Rp500 untuk barang Rp10.000 ke atas.
- Batas bawah: harga modal + Rp100 (tidak bisa jual rugi), kecuali harga pasaran sedang di bawah itu, maka batas bawahnya ikut pasaran.
- Batas atas: **130%** dari harga disarankan (dibulatkan ke langkah harga), atau minimal harga pasaran kalau pasaran sedang lebih tinggi.
- Angka berhenti tepat di harga disarankan dan harga pasaran, jadi tidak ada harga yang "nyangkut" di antaranya.
- Mulai v1.2, harga jual yang terlalu mahal **lebih sering ditolak pembeli**.
- Di atas pasaran: untung per barang lebih besar, tapi pembeli mulai mengeluh. Peluang mengeluh naik dari 0% (harga = pasaran) sampai 90% di batas atas 130%. Dari yang mengeluh, seperempatnya tetap membeli (ulasan bintang 2), tiga perempatnya batal dan menulis ulasan bintang 1.
- Di bawah pasaran: untung lebih kecil, tapi warung lebih ramai dan pembeli lebih sabar. Efeknya dihitung dari rata-rata selisih semua barang: maksimal 20% lebih murah = sekitar 30% lebih ramai dan 20% lebih sabar.
- Harga pasaran mulai dilaporkan di **Level 2** lewat chat "Info Harga Pasaran" tiap Senin. Nilainya bergerak 80%-125% dari harga disarankan, 3-5 barang berubah tiap minggu, dan selisihnya menyusut separuh tiap minggu kalau tidak berubah lagi.
- Kalau harga terlalu mahal, pembeli bisa mengeluh lewat pop-up dan game menawarkan langsung membuka aplikasi Harga Jual di barang yang dimaksud.

### 8.6 Kurir & Ongkir

Saat checkout di Belanja Online, barang bisa dikirim lewat tiga pilihan kurir. Ongkir dibayar sekali saat memilih kurir dan berlaku untuk seluruh belanja hari itu; kurir yang sudah dipakai tidak bisa diganti sampai besok.

| Kurir | Waktu sampai | Ongkir | Keterangan |
|---|---|---|---|
| Reguler | ±30 detik | Rp10.000 | Gratis sampai Level 2 |
| Cepat | ±20 detik | Rp20.000 | - |
| Instan | Langsung sampai | Gratis | Berlaku 2 hari: hari ini dan besok |

- Kurir Instan didapat gratis kalau sudah punya Tanpa Iklan, atau dengan menonton 1 iklan. Selama masih aktif, pilihan kurir lain terkunci.
- Patokan durasi kirim dari reputasi = 20 detik. Upgrade **Langganan kurir cepat** memotong waktu antar 30%, dan motor dari Wishlist membuat waktu kirim ×0,6.
- Pilihan kurir tersimpan per hari. Kalau sudah memakai Reguler atau Cepat, belanja berikutnya di hari yang sama tetap memakai kurir itu tanpa ongkir tambahan.
- Reputasi tinggi dan upgrade kurir juga mempercepat antaran.
- **Stok minimum buka warung**: tiap barang yang sudah terbuka harus punya minimal **2 stok** (kecuali gas dan galon titipan pangkalan, yang baru boleh dijual setelah izin agen keluar). Barang yang masih dikirim kurir belum dihitung. Di Belanja Online ada tombol **Lengkapi stok** untuk membeli semua kekurangan sekaligus.

### 8.7 Saldo Layanan

Barang bertipe **layanan** (e-wallet, paket data, token listrik) tidak memakai stok rak, tapi **saldo layanan**. Saldo awalnya **Rp50.000** dan bisa diisi lewat tombol **Isi +50.000** di Belanja Online, panel belanja, atau Warga Bank.

- Kalau pembeli meminta layanan sementara saldo kurang, game otomatis mengisi Rp50.000 dari laci berulang sampai cukup, asal uang laci masih minimal Rp50.000 per pengisian.
- Penjualan layanan memotong saldo, bukan jumlah barang di rak.
- Kalau saldo tetap di bawah modal, barang layanan tidak bisa dijual dan pembeli akan bilang saldonya kurang.

### 8.8 Barang Titipan Sales (Roti & Jamu)

Selain dibeli sendiri, **roti** dan **jamu** datang sebagai titipan sales. Roti dititipkan Kang Dede, jamu Kang Oding. Barang ini tidak bisa dibeli lewat Belanja Online.

- Kunjungan pertama hari ke-3 (jamu satu hari lebih lambat), setelah itu tiap 4-7 hari. Kalau stok habis, sales bisa dipanggil lagi hari itu juga.
- **Jam datang sales:** kalau stok habis, **09.10-09.45**; kalau stok masih ada, **10.00-15.00**. Kalau kehabisan siang hari, sales dijadwalkan ulang **10-25 menit game** kemudian (sekitar 7-16 detik nyata di kecepatan Normal). Syaratnya masih ada **>20 menit** sebelum jam tutup wajib: kios milik tutup 24.00 (Kamis ronda 22.00), jadi lewat **23.40** (atau **21.40** Kamis) tidak dijadwalkan lagi - tunggu besok pagi. Buka sampai tengah malam tidak membuat sales datang lebih awal.
- Jumlah titip per kunjungan: **10** (Level 1-4), **20** (Level 5-7), **30** (Level 8 ke atas).
- Roti basi setelah **7 hari** dan stoknya berkurang otomatis; jamu tidak basi.
- Saat sales datang, kamu membayar barang yang sudah laku × modal: roti Rp2.750, jamu Rp3.100. Kalau uang tidak cukup, selisihnya jadi tunggakan.

### 8.9 Kondisi Pasaran

Harga pasaran (Lihat 8.5) tidak bergerak acak murni di Casual. Ada tiga kondisi:

| Kondisi | Syarat | Efek |
|---|---|---|
| Susah | 25+ hari di level yang sama, atau bantuan > 0,3, atau (Level 3+ dan hari/level ≥ 35) | Barang yang harganya di bawah pasaran direset ke 100%. Barang terpilih naik 5%-20%. |
| Normal | Tidak memenuhi syarat di atas | Perubahan 5%-20% acak. |
| Lancar | Level 3+ dan (hari/level ≤ 12 atau uang ≥ Rp1.500.000) | 1-2 barang naik 5%-10%, sisanya turun 5%-15%. |

Tiap minggu 3-5 barang berubah, kelipatan 5%, dan selisih lama menyusut separuh kalau tidak berubah lagi.

### 8.10 Saldo QRIS / DANA & Tarik Sebagian

Uang dari pelanggan yang membayar lewat QRIS masuk ke **saldo DANA**, bukan langsung ke laci (v1.4: dulu "saldo digital"). Saldo ini otomatis dipakai kalau uang laci kurang saat belanja online.

Saldo bisa ditarik ke laci **sebagian**, tidak harus semuanya:

- Pilih nominal **Rp50.000** atau **Rp100.000**, atau tarik **semua** saldo.
- Tombol tarik ada di aplikasi **DANA** (v1.4: tarik ke neobank), atau **Warga Bank** untuk versi lama.
- Penarikan semua memakai konfirmasi singkat supaya tidak terpencet tanpa sengaja.

### 8.11 Harga Dus Toserba

Harga per dus di Toserba **berubah tiap hari** karena potongannya ikut harga grosir Haji Maman hari itu. Potongan dasarnya 3%-10% dari modal online, tetapi batas atasnya mengikuti harga grosir hari itu sehingga beberapa barang bisa di bawah 10% (mis. Molto 3%-8%). **Rinso** selalu promo 30%. Angka di bawah memakai modal dasar 8.1 tanpa promo harian/agen; harga dus di layar bisa beda tipis kalau barang sedang promo atau kena harga agen. Satu dus masuk Tas Dagangan (kapasitas 16 kotak), stoknya baru masuk warung setelah Pak Misran masuk. Detail belanja dus ada di [17.3 Belanja di Toserba](#173-belanja-di-toserba-dus-tas-joran-umpan-akuarium).

Roti dan Jamu kunyit asam tidak dijual di Toserba karena hanya lewat titipan sales; LPG dan Galon juga tidak dijual di Toserba.

| Barang | Isi per dus | Modal satuan | Harga dus (kisaran) | Potongan |
|---|---:|---:|---:|---:|
| Rinso | 36 | Rp800 | Rp20.160 | 30% |
| Permen | 50 | Rp100 | Rp4.500 | 3%-10% |
| Molto | 36 | Rp350 | Rp11.520-Rp11.880 | 3%-8% |
| Kopi sachet | 40 | Rp900 | Rp32.400-Rp34.800 | 3%-10% |
| Ciki | 40 | Rp1.250 | Rp44.000-Rp48.000 | 3%-10% |
| Granita Teh Tarik | 24 | Rp1.500 | Rp32.400-Rp34.800 | 3%-10% |
| Granita Cappucino | 24 | Rp1.500 | Rp32.400-Rp34.800 | 3%-10% |
| Sunlight | 24 | Rp1.500 | Rp32.400-Rp34.800 | 3%-10% |
| Biskuit | 24 | Rp1.750 | Rp37.200-Rp39.600 | 3%-10% |
| Telur | 30 | Rp1.900 | Rp51.000-Rp54.000 | 3%-10% |
| Air mineral 600 ml | 24 | Rp2.100 | Rp44.400-Rp48.000 | 3%-9,7% |
| Garam Segitiga Emas | 24 | Rp2.100 | Rp45.600-Rp48.000 | 3%-9,5% |
| Mie goreng | 40 | Rp2.250 | Rp80.000-Rp86.000 | 3%-10% |
| Mie rebus | 40 | Rp2.250 | Rp80.000-Rp86.000 | 3%-10% |
| Obat warung | 24 | Rp2.250 | Rp48.000-Rp51.600 | 3%-10% |
| Rengginang Nenek Sumi | 20 | Rp2.500 | Rp45.000-Rp48.000 | 3%-10% |
| Es krim | 24 | Rp2.500 | Rp54.000-Rp57.600 | 3%-10% |
| Susu kotak | 24 | Rp3.100 | Rp66.000-Rp72.000 | 3%-9,8% |
| Sayuran (cabai, bawang, tomat) | 20 | Rp3.750 | Rp67.000-Rp72.000 | 3%-10% |
| Wipol | 12 | Rp4.000 | Rp43.200-Rp46.200 | 3%-10% |
| Minuman soda kaleng | 24 | Rp4.500 | Rp97.200-Rp104.400 | 3%-10% |
| Minuman energi | 24 | Rp4.500 | Rp97.200-Rp104.400 | 3%-10% |
| Makanan kucing | 12 | Rp5.500 | Rp59.400-Rp63.600 | 3%-10% |
| Gula pasir 1/2 kg | 20 | Rp8.100 | Rp145.000-Rp157.000 | 3%-9,9% |
| Kurma 250 g | 12 | Rp11.250 | Rp121.200-Rp130.800 | 3%-10% |
| Sirup botol | 12 | Rp12.250 | Rp132.000-Rp142.200 | 3%-10% |
| Beras 1 kg | 10 | Rp12.500 | Rp112.500-Rp121.000 | 3%-10% |
| Minyak Segitiga Emas 1L | 12 | Rp18.750 | Rp217.200-Rp217.800 | 3%-3,3% |

Harga satuan per biji di dalam dus = harga dus dibagi isi, dibulatkan ke Rp10 (modal di bawah Rp1.000) atau Rp50 (modal Rp1.000 ke atas). Contoh: Kerupuk/Molto isi 36, harga dus Rp11.520-Rp11.880 (Rp320-Rp330 per sachet, online Rp350).

### 8.12 Perbandingan Harga Online, Pasar, dan Toserba

Tabel ini membandingkan harga satuan barang yang sama di tiga kanal. Harga **Online** adalah modal dasar 8.1 sebelum promo harian atau barang khas agen. Harga **Pasar** adalah kisaran grosir Haji Maman hari itu. Harga **Toserba** adalah kisaran harga satuan dan harga per dus di Toserba Cianjur.

| Barang | Online (per pcs) | Pasar (per pcs) | Toserba (per pcs) | Toserba (per dus) |
|---|---:|---:|---:|---:|
| Permen | Rp100 | Rp50-Rp150 | Rp90 | Rp4.500 (isi 50) |
| Molto | Rp350 | Rp300-Rp400 | Rp320-Rp330 | Rp11.520-Rp11.880 (isi 36) |
| Rinso | Rp800 | Rp700-Rp950 | Rp560 | Rp20.160 (isi 36) |
| Kopi sachet | Rp900 | Rp750-Rp1.100 | Rp810-Rp870 | Rp32.400-Rp34.800 (isi 40) |
| Ciki | Rp1.250 | Rp1.100-Rp1.500 | Rp1.100-Rp1.200 | Rp44.000-Rp48.000 (isi 40) |
| Granita Cappucino | Rp1.500 | Rp1.300-Rp1.800 | Rp1.350-Rp1.450 | Rp32.400-Rp34.800 (isi 24) |
| Granita Teh Tarik | Rp1.500 | Rp1.300-Rp1.800 | Rp1.350-Rp1.450 | Rp32.400-Rp34.800 (isi 24) |
| Sunlight | Rp1.500 | Rp1.300-Rp1.800 | Rp1.350-Rp1.450 | Rp32.400-Rp34.800 (isi 24) |
| Biskuit | Rp1.750 | Rp1.500-Rp2.100 | Rp1.550-Rp1.650 | Rp37.200-Rp39.600 (isi 24) |
| Telur | Rp1.900 | Rp1.600-Rp2.300 | Rp1.700-Rp1.800 | Rp51.000-Rp54.000 (isi 30) |
| Air mineral 600 ml | Rp2.100 | Rp1.800-Rp2.500 | Rp1.850-Rp2.000 | Rp44.400-Rp48.000 (isi 24) |
| Garam Segitiga Emas | Rp2.100 | Rp1.800-Rp2.500 | Rp1.900-Rp2.000 | Rp45.600-Rp48.000 (isi 24) |
| Mie goreng | Rp2.250 | Rp1.900-Rp2.700 | Rp2.000-Rp2.150 | Rp80.000-Rp86.000 (isi 40) |
| Mie rebus | Rp2.250 | Rp1.900-Rp2.700 | Rp2.000-Rp2.150 | Rp80.000-Rp86.000 (isi 40) |
| Obat warung | Rp2.250 | Rp1.900-Rp2.700 | Rp2.000-Rp2.150 | Rp48.000-Rp51.600 (isi 24) |
| Es krim | Rp2.500 | Rp2.100-Rp3.000 | Rp2.250-Rp2.400 | Rp54.000-Rp57.600 (isi 24) |
| Rengginang Nenek Sumi | Rp2.500 | Rp2.100-Rp3.000 | Rp2.250-Rp2.400 | Rp45.000-Rp48.000 (isi 20) |
| Susu kotak | Rp3.100 | Rp2.600-Rp3.700 | Rp2.750-Rp3.000 | Rp66.000-Rp72.000 (isi 24) |
| Sayuran (cabai, bawang, tomat) | Rp3.750 | Rp3.200-Rp4.500 | Rp3.350-Rp3.600 | Rp67.000-Rp72.000 (isi 20) |
| Wipol | Rp4.000 | Rp3.400-Rp4.800 | Rp3.600-Rp3.850 | Rp43.200-Rp46.200 (isi 12) |
| Minuman energi | Rp4.500 | Rp3.800-Rp5.400 | Rp4.050-Rp4.350 | Rp97.200-Rp104.400 (isi 24) |
| Minuman soda kaleng | Rp4.500 | Rp3.800-Rp5.400 | Rp4.050-Rp4.350 | Rp97.200-Rp104.400 (isi 24) |
| Makanan kucing | Rp5.500 | Rp4.700-Rp6.600 | Rp4.950-Rp5.300 | Rp59.400-Rp63.600 (isi 12) |
| Gula pasir 1/2 kg | Rp8.100 | Rp6.900-Rp9.700 | Rp7.250-Rp7.850 | Rp145.000-Rp157.000 (isi 20) |
| Kurma 250 g | Rp11.250 | Rp9.600-Rp13.500 | Rp10.100-Rp10.900 | Rp121.200-Rp130.800 (isi 12) |
| Sirup botol | Rp12.250 | Rp10.400-Rp14.700 | Rp11.000-Rp11.850 | Rp132.000-Rp142.200 (isi 12) |
| Beras 1 kg | Rp12.500 | Rp10.600-Rp15.000 | Rp11.250-Rp12.100 | Rp112.500-Rp121.000 (isi 10) |
| Minyak Segitiga Emas 1L | Rp18.750 | Rp15.900-Rp22.500 | Rp18.100-Rp18.150 | Rp217.200-Rp217.800 (isi 12) |

Catatan:

- Harga Pasar mengikuti patokan 8.4: 45% peluang lebih murah (85%-90% modal) dan 55% peluang lebih mahal (105%-120% modal), lalu dibulatkan. Untuk barang murah seperti Permen, pembulatan dan batas minimal membuat kisarannya jadi Rp50-Rp150.
- Barang yang sedang dapat promo harian tidak dijual di Pasar.
- Harga Toserba per pcs di tabel selalu di bawah modal Online, tetapi promo harian Online (diskon 10%, 15%, atau 20%) bisa membuat Online lebih murah untuk barang yang sedang promo.
- LPG 3 kg dan Galon isi ulang hanya lewat Belanja Online; Roti dan Jamu kunyit asam hanya lewat titipan sales.

## 9. Daftar Upgrade


Daftar upgrade warung. Level = level tugas yang dibutuhkan. Harga = harga beli (sekali beli, permanen). **Mulai v1.2, semua harga upgrade naik 25% kecuali etalase (di v2.0 bernama Etalase kayu).**

| Nama | Level | Harga | Biaya/hari |
|---|---|---|---|
| <img class="ikon" src="assets/img/game/upgrade/etalase.webp" alt=""> Etalase kayu | 1 | Rp425.000 | - |
| <img class="ikon" src="assets/img/game/upgrade/kipas.webp" alt=""> Kipas angin | 2 | Rp520.000 | Rp1.000 |
| <img class="ikon" src="assets/img/game/upgrade/lampu.webp" alt=""> Lampu LED terang | 2 | Rp620.000 | Rp1.000 |
| <img class="ikon" src="assets/img/game/upgrade/spanduk.webp" alt=""> Spanduk baru | 3 | Rp830.000 | - |
| <img class="ikon" src="assets/img/game/upgrade/bangku.webp" alt=""> Bangku tunggu | 3 | Rp940.000 | - |
| <img class="ikon" src="assets/img/game/upgrade/kurir-cepat.webp" alt=""> Langganan kurir cepat | 4 | Rp1.040.000 | - |
| <img class="ikon" src="assets/img/game/upgrade/radio.webp" alt=""> Radio | 5 | Rp1.245.000 | Rp500 |
| <img class="ikon" src="assets/img/game/upgrade/qris.webp" alt=""> QRIS Soundbox DANA | 6 | Rp1.455.000 | Rp500 |
| <img class="ikon" src="assets/img/game/upgrade/cctv.webp" alt=""> CCTV | 7 | Rp2.490.000 | Rp1.000 |
| <img class="ikon" src="assets/img/game/upgrade/genset.webp" alt=""> Genset | 8 | Rp2.075.000 | Rp1.500 |
| TV warung | 9 | Rp3.190.000 | Rp2.000 |
| <img class="ikon" src="assets/img/game/upgrade/wifi.webp" alt=""> WiFi gratis | 10 | Rp1.105.000 | Rp3.000 |
| Motor (Wishlist) | - | Cicilan | Bensin Rp12.000 sekali tangki penuh (cukup untuk 10 order) |


**Detail tiap upgrade:**

- **Etalase kayu** (level 1, Rp425.000): Etalase kayu berisi jajanan di depan Pak Misran (sejak v2.0 mejanya sudah ada di gambar latar warung, model 3D etalase dihilangkan). Wajib dibeli di hari pertama (modal awal sudah termasuk). Waktu melayani +1 detik, 5% lebih sering memesan beberapa barang. Pembeli 6% lebih ramai.
- **Kipas angin** (level 2, Rp520.000 + biaya harian Rp1.000): Warung jadi sejuk. Semua pelanggan 25% lebih sabar, dan tidak ada lagi keluhan "gerah" di ulasan. Pembeli 6% lebih ramai. Listrik +Rp1.000/hari.
- **Lampu LED terang** (level 2, Rp620.000 + biaya harian Rp1.000): Warung terang benderang, menarik pembeli sore dan malam. Pembeli 5% lebih ramai sepanjang hari (mulai pukul 15.00 +20% lagi), dan tidak ada lagi keluhan "lampu redup" di ulasan. Listrik +Rp1.000/hari.
- **Spanduk baru** (level 3, Rp830.000): Spanduk mencolok di bawah papan nama warung. Sepanjang hari pembeli 8% lebih ramai.
- **Bangku tunggu** (level 3, Rp940.000): Bangku untuk pelanggan yang menunggu giliran. Antrean bisa lebih panjang (+1 orang) dan pelanggan yang mengantre 25% lebih sabar. Tidak ada lagi keluhan "ngantre sambil berdiri" di ulasan. Pembeli 5% lebih ramai.
- **Radio** (level 5, Rp1.245.000 + biaya harian Rp500): Lagu dangdut menemani pelanggan. Pelanggan yang puas 50% lebih sering menulis ulasan bagus. Tidak ada lagi keluhan "warungnya sepi" di ulasan. Pembeli 4% lebih ramai. Listrik +Rp500/hari.
- **WiFi gratis** (level 10, Rp1.105.000 + biaya harian Rp3.000): Router WiFi untuk pembeli. Anak muda dan tukang ojek senang mampir sambil online: sepanjang hari pembeli 6% lebih ramai. Internet +Rp3.000/hari.
- **Langganan kurir cepat** (level 4, Rp1.040.000): Supplier memakai kurir langganan: waktu antar kurir reguler dan cepat 30% lebih singkat. Pembeli 3% lebih ramai.
- **QRIS Soundbox DANA** (level 6, Rp1.455.000 + biaya harian Rp500): Soundbox DANA dengan kode QR di meja warung. Sekitar 1 dari 3 pelanggan bayar pakai scan QR, uangnya masuk **saldo DANA** (tarik ke laci lewat neobank di aplikasi DANA; sejak v1.0 bisa sebagian - lihat 8.10). Di v1.4.2 namanya "Pembayaran QRIS DANA". Waktu melayani +2 detik, peluang tip +10%, tidak ada lagi keluhan "belum bisa QRIS" di ulasan. Pembeli 2% lebih ramai. Biaya layanan QRIS Rp500/hari.
- **Genset** (level 8, Rp2.075.000 + biaya harian Rp1.500): Listrik cadangan. Saat mati listrik, warung tetap terang dan kulkas tetap dingin. Pembeli 2% lebih ramai. Bensin & perawatan Rp1.500/hari.
- **CCTV** (level 7, Rp2.490.000 + biaya harian Rp1.000): Kamera pengawas. Kejadian buruk (pencurian, palak) jauh berkurang. Pembeli 1% lebih ramai. Listrik +Rp1.000/hari.
- **TV warung** (level 9, Rp3.190.000 + biaya harian Rp2.000): TV tabung di atas meja kecil: pembeli betah menunggu sambil menonton. Kesabaran saat antre +30% dan antrean boleh 1 orang lebih panjang. Listrik +Rp2.000/hari.

- **Motor** (Wishlist, cicilan): Motor untuk narik ojek (OjekKampung). Beli di aplikasi Wishlist, bisa dicicil (uang muka + cicilan bulanan). Matel (debt collector) datang kalau telat bayar, motor bisa disita. Kalau motor disita, OjekKampung tidak bisa dipakai sampai beli/cicil motor lagi.

**Isi aplikasi Wishlist:**

| Barang | Terbuka | Harga | Cara bayar |
|---|---|---|---|
| HP baru | Level 1 | Rp6.000.000 | Tunai |
| Motor | Level 3 | Rp12.000.000 | Tunai atau cicilan |
| Rumah baru | Level 6 | Rp18.000.000 | Tunai |
| Naik Haji Plus | Level 6 | Rp250.000.000 | Tunai (dibantu Agus 30%) |

- Motor dicicil: uang muka Rp2.000.000, sisanya Rp10.000.000 dibagi 10 angsuran Rp1.000.000, jatuh tempo tiap 30 hari.
- Telat bayar angsuran: matel datang (pukul **11.00**, tidak saat hujan), motor ditarik, dan uang cicilan yang sudah dibayar hangus. Motor harus dibeli atau dicicil ulang. Selama uang belum cukup, penarikan bisa **ditunda maksimal 3 kali** (`MAKS_TUNDA_MOTOR`).
- Punya motor membuat kurir mengantar barang 40% lebih cepat (waktu kirim ×0,6), selain membuka OjekKampung.
- Rumah baru membuat semua pengurasan energi berkurang 15%.

Catatan: efek total upgrade maksimal +50% keramaian dan +85% kesabaran.

## 10. Panduan Mini-Game

### Mini-Game Mancing (Ikan)

Lokasi: area sawah. Setiap lemparan memakai **5% energi** (v1.4; sebelumnya 3%; tiap lemparan = 3 menit game), tanpa batas waktu, jadi bisa berhenti kapan saja lewat tombol **Selesai**. Rata-rata sekali mancing menghasilkan sekitar Rp10.000. Jam mancing: **05.00-22.00** (v1.4.2; langit ikut berubah: fajar pukul 05.00-06.15, senja menjelang malam, lalu gelap dan mancing berhenti sendiri).

Cara main (sesuai panduan di layar):
1. **Tahan** di layar: arah kail mengikuti posisi jari ke kiri-kanan, meter tenaga naik-turun. **Lepas** saat tenaga pas dengan jarak ikan, karena kail jatuh sejauh tenaga yang tersisa. Lemparan jauh membuat senar lebih panjang, jadi tarik-menariknya lebih lama.
2. Kail jatuh di air. Kalau tidak ada ikan dalam jangkauan, energi tetap hangus dan muncul pesan "lempar lebih dekat ke bulatan".
3. Ikan mengintip ditandai riak kecil dan getaran. **Jangan ketuk saat ini**, karena ikan kabur dan hilang; ikan pengganti muncul saat ikan tersisa kurang dari 3.
4. Ikan menyambar: muncul tanda seru, cipratan, dan getaran HP. **Ketuk** sebelum jendela ketuk ikan itu habis (0,2-0,95 detik), kalau telat ikannya lepas.
5. **Tahan untuk menggulung**, lepas sebentar kalau ikan berontak. Senar di atas 84% selama 0,8 detik akan **putus**; senar di bawah 12% selama 1,5 detik membuat tali **kendur** dan ikan lepas. Ikan tenang (wader, mujair, sepat) paling gampang, ikan sentak (nila, gabus, betok) menyambar-nyambar, ikan berat (lele, belut) tarikannya rata tapi kuat, ikan campur (tawes, baung, gurame) campuran tenang dan sentak; ikan dewa dan Mustika Naga paling kuat.
6. Ikan yang didapat masuk ke Tas. Kalau Tas penuh, ikan dilepas lagi dan kamu tidak bisa melempar sampai menjualnya ke Bu Ida.

Target skor **5**. Kalau menangkap **10 ikan** dalam satu sesi, dapat bonus **Rp3.000** sekali per hari (`BONUS_SKOR_GANDA`). Bonus ini terpisah dari iklan x2.

Jendela ketuk (detik): ikan langka lebih gesit (waktu lebih pendek).

Bonus:
- Zona Jauh berisi ikan lebih mahal dan satu-satunya zona tempat ikan legendaris bisa muncul (setelah lemparan pertama sesi)
- Iklan x2 = menggandakan jumlah ikan biasa (kecuali ikan dewa dan Mustika Naga)
- Ikan dewa: legendaris, hanya di zona Jauh, peluang 0,6% per kemunculan ikan di zona Jauh, diundi terpisah sebelum ikan biasa
- Ikan Mustika Naga (v1.4): legendaris bercahaya ungu, hanya di zona Jauh, peluang 0,3% per kemunculan ikan di zona Jauh, **hanya bisa dipancing pukul 18.00-20.00 waktu game** (di luar jam itu tidak akan muncul), maksimal 1 ekor per hari, diundi terpisah (`"jam": [18.0, 20.0]`, `"maks_hari": 1` di `hasil_alam.json`)
- **Pengaruh umpan dan joran (v2.0):** umpan menaikkan peluang ikan legendaris sampai **2,5x** (Udang Emas: Mustika Naga **0,75%**, Ikan Dewa **1,50%**). Joran **tidak** menaikkan peluang muncul, hanya memperlebar waktu ketuk (Mustika Naga: 0,20 sampai 0,30 detik) dan memperkuat senar. Tabel lengkap di bawah.
- 5 ikan baru v1.4 lainnya ikut undian biasa: **Ikan sepat** (Rp700), **Ikan betok** (Rp1.200), **Ikan tawes** (Rp2.500), **Belut sawah** (Rp4.000), **Ikan gurame** (Rp7.500). Harga, peluang, dan jendela ketuk lengkap di [8.2 Harga Ikan](#82-harga-ikan).

#### Peluang Tiap Ikan per Zona

Ikan biasa diundi dengan bobot `ZONA` di `mg_mancing.gd`; satu ikan muncul per zona tiap kolam diisi (3 ikan, plus 60% peluang 1 tambahan di zona acak). Angka di bawah = peluang ikan itu muncul **di zona tersebut** (bobot/total bobot zona).

| Ikan | Harga | Dekat | Tengah | Jauh |
|---|---:|---:|---:|---:|
| Ikan wader | Rp500 | **62,1%** (72/116) | - | - |
| Ikan sepat | Rp700 | 8,6% (10/116) | - | - |
| Ikan betok | Rp1.200 | 5,2% (6/116) | 5,1% (6/118) | - |
| Ikan mujair | Rp1.500 | 22,4% (26/116) | 32,2% (38/118) | - |
| Ikan nila | Rp2.000 | 1,7% (2/116) | 33,9% (40/118) | 34,8% (40/115) |
| Ikan lele | Rp2.100 | - | 16,9% (20/118) | 33,0% (38/115) |
| Ikan tawes | Rp2.500 | - | 6,8% (8/118) | 5,2% (6/115) |
| Ikan gabus | Rp3.500 | - | 1,7% (2/118) | 15,7% (18/115) |
| Belut sawah | Rp4.000 | - | 3,4% (4/118) | 5,2% (6/115) |
| Ikan baung | Rp7.000 | - | - | 3,5% (4/115) |
| Ikan gurame | Rp7.500 | - | - | 2,6% (3/115) |

**Ikan legendaris** (diundi terpisah, hanya saat spawn di zona **Jauh** dan setelah lemparan pertama sesi):

| Ikan | Harga | Peluang per spawn Jauh | Syarat | Jendela ketuk |
|---|---:|---:|---|---:|
| Ikan dewa | Rp100.000 | 0,6% | - | 0,3 detik |
| Ikan Mustika Naga | Rp250.000 | 0,3% | jam 18.00-20.00, maks 1 ekor/hari | 0,2 detik |

Rata-rata harga ikan biasa per kemunculan (belum termasuk legendaris): **Dekat ±Rp803**, **Tengah ±Rp1.942**, **Jauh ±Rp2.716**. Jadi zona Jauh paling cuan (lebih dari 3× Dekat) dan satu-satunya tempat ikan legendaris.

#### Rate Umpan untuk Semua Ikan

Umpan **tidak** mengubah peluang ikan biasa di Dekat dan Tengah. Umpan hanya mengalikan undian ikan legendaris di zona Jauh dan mempercepat ikan datang (pengali tunggu). Undian legendaris jalan lebih dulu, jadi jatah ikan biasa di Jauh berkurang sedikit. Angka di bawah = peluang dapat ikan itu tiap satu ikan muncul di zona **Jauh**, sesudah lemparan pertama dan pukul 18.00-20.00 (Dewa dan Mustika sama-sama aktif). Di luar jam itu Mustika tidak diundi, jadi angka ikan biasa naik tipis (selisih di bawah 0,5 poin persen).

| Ikan | Tanpa umpan | Cacing 1,15x | Pelet Wangi 1,6x | Udang Emas 2,5x |
|---|---:|---:|---:|---:|
| Ikan nila | 34,5% | 34,4% | 34,3% | 34,0% |
| Ikan lele | 32,7% | 32,7% | 32,6% | 32,3% |
| Ikan gabus | 15,5% | 15,5% | 15,4% | 15,3% |
| Ikan tawes | 5,2% | 5,2% | 5,1% | 5,1% |
| Belut sawah | 5,2% | 5,2% | 5,1% | 5,1% |
| Ikan baung | 3,5% | 3,4% | 3,4% | 3,4% |
| Ikan gurame | 2,6% | 2,6% | 2,6% | 2,6% |
| Ikan dewa | 0,60% | 0,69% | 0,96% | 1,50% |
| Ikan Mustika Naga | 0,30% | 0,345% | 0,48% | 0,75% |

Rate umpan menurut kode (`UMPAN` di `game_state.gd` dan `_ikan_baru` di `mg_mancing.gd`):

| Umpan | Harga (isi 10) | Pengali legendaris | Pengali tunggu ikan | Efek |
|---|---:|---:|---:|---|
| Tanpa umpan | - | 1,0x | 1,0x | Tidak ada |
| Cacing | Rp1.500 | 1,15x | 0,88x | Ikan lebih cepat datang, legendaris naik 15% |
| Pelet Wangi | Rp4.000 | 1,6x | 0,76x | Ikan lebih cepat datang, legendaris naik 60% |
| Udang Emas | Rp10.000 | 2,5x | 0,65x | Ikan paling cepat datang, legendaris naik 2,5x |

Satu lemparan memakai satu umpan. Ikan di Dekat dan Tengah peluangnya tetap sama seperti tabel zona di atas, mau pakai umpan apa pun.

#### Rate Joran

Joran **tidak** mengubah persentase ikan sama sekali. Joran hanya memperlebar jendela ketuk saat ikan menyambar dan memperkuat senar (angka `UPGRADE_PANCING` di `game_state.gd`). Waktu ketuk di bawah dalam detik.

| Joran | Harga | Pengali jendela | Wader | Ikan nila | Ikan gabus | Ikan dewa | Mustika Naga | Kekuatan senar |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Joran Bambu (bawaan) | Gratis | 1,0x | 0,95 | 0,85 | 0,75 | 0,30 | 0,20 | 1,0x |
| Joran Fiber | Rp50.000 | 1,15x | 1,09 | 0,98 | 0,86 | 0,35 | 0,23 | 1,2x |
| Joran Karbon | Rp125.000 | 1,3x | 1,24 | 1,11 | 0,98 | 0,39 | 0,26 | 1,45x |
| Joran Juragan | Rp300.000 | 1,5x | 1,43 | 1,28 | 1,13 | 0,45 | 0,30 | 1,75x |

Joran dan umpan dibeli di Toserba, lihat [17.3 Belanja di Toserba](#173-belanja-di-toserba-dus-tas-joran-umpan-akuarium).

#### Trik Mancing

- **Bidik Jauh untuk hasil terbesar.** Tahan sampai meter tenaga tinggi supaya kail jatuh di jarak 0,75-0,97, lalu arahkan ke gelembung ikan di zona Jauh. Peluang terbesar di Jauh: nila 34,8%, lele 33,0%, gabus 15,7%.
- **Cari ikan tertentu sesuai tabel.** Gurame hanya 2,6% dan baung 3,5% di Jauh; gabus paling sering di Jauh (15,7%); wader paling gampang di Dekat (62,1%). Lempar ke dekat ikan yang gerakannya kamu incar.
- **Kejar legendaris dengan memancing ulang.** Legendaris tidak pernah ada di 3 ikan awal sesi. Lempar sekali dulu, lalu tangkap atau biarkan ikan kabur supaya kolam isi ulang saat ikan tersisa kurang dari 3; tiap spawn di zona Jauh dapat undian 0,6% dewa dan 0,3% Mustika. Untuk Mustika, main pukul 18.00-20.00.
- **Ketuk tepat saat ikan menyambar.** Jendela ketuk dewa cuma 0,3 detik dan Mustika 0,2 detik; wader paling longgar 0,95 detik. Jangan ketuk riak kecil saat ikan mengintip, karena ikan kabur dan hilang.
- **Jaga senar di tengah saat menggulung.** Tahan untuk menarik, lepas sebentar saat ikan berontak lalu tahan lagi. Senar di atas 84% selama 0,8 detik putus; di bawah 12% selama 1,5 detik ikan lepas. Ikan dewa dan Mustika paling kuat dan makin dekat makin sulit.
- **Jangan lempar sembarangan.** Tiap lempar tetap memakai 5% energi dan 3 menit walau kail tidak dapat ikan; energi penuh cukup untuk 20 lemparan. Berhenti otomatis pukul 22.00, dan mancing tidak bisa dimulai saat hujan.
- **Manfaatkan layar hasil.** Iklan x2 menggandakan semua ikan biasa (dewa dan Mustika tidak ikut). Menangkap 10 ikan dalam satu sesi memberi bonus Rp3.000 sekali sehari. Jual hasilnya ke Bu Ida di Pasar; tidak ada plafon penjualan harian.

### Mini-Game Petik Buah

Lokasi: area sawah. Memetik buah tidak memakai energi. Rata-rata sekali petik menghasilkan sekitar Rp9.000.

Cara main:
1. Pilih pohon buah
2. Ketuk buah yang matang
3. Buah yang didapat masuk ke Tas

Buah yang bisa didapat: jambu air, mangga, alpukat, kelapa. (Sawo tidak bisa dipetik lagi sejak v1.4, pohonnya diganti kelapa; sawo hanya tersisa dari Tas versi lama.)
Kelapa tidak muncul acak; didapat dari pohon kelapa yang tumbuh di area sawah.


### Detail Pohon Buah

| Buah | Jumlah di pohon | Hari tumbuh (matang) |
|---|---|---|
| Kelapa | 5 | 4 hari |
| Jambu air | 8 | 2 hari |
| Mangga | 5 | 4 hari |
| Alpukat | 4 | 5 hari |

### Aturan Mini-Game

- Mancing: energi **-5% per lempar** (v1.4; sebelumnya -3%), 3 menit game per lempar, jam **05.00-22.00** (v1.4.2). Getaran HP saat ikan menyambar lebih terasa.
- Petik buah: 20 menit game, energi -0%, jam 06.00-18.00
- Buah matang menunggu dipanen (tidak busuk)
- Tas: ikan dan buah maksimal 5 per kotak (v0.39). **v0.40**: Tas kini muat **10 barang sejenis** per kotak (ikan, buah, dan barang grosir), **diganti di v1.4.1 menjadi 15 barang sejenis per kotak** (angka dari kode: `ISI_KOTAK_ALAM` dan `ISI_KOTAK_GROSIR` = 15; tidak diumumkan di layar "Yang Baru"). Kalau Tas penuh, ikan lebihan dilepas kembali ke sungai dan buah yang tidak muat tidak terambil. Jual ke Bu Ida di Pasar perlu diketuk dua kali supaya tidak terjual tanpa sengaja.

### Mini-Game Kerja Sampingan

Tiap kerja sampingan punya mini-game sendiri, durasi 20 detik. Skor dibanding target menentukan upah: 90% ke atas dapat upah penuh, makin rendah makin turun sampai separuh.

| Kerjaan | Cara main | Target |
|---|---|---|
| Panen padi (Abah Karta) | Geser jari di atas padi **kuning** untuk menebas. Padi hijau jangan ikut ditebas. | 34 |
| Bikin rengginang (Nenek Sumi) | Yang **matang** ke tampah, yang **setengah matang** digoreng lagi di wajan lalu diangkat sebelum gosong, yang **gosong** dibuang ke ember. | 12 |
| Angkut material (Mang Ujang) | Ketuk untuk menjatuhkan sak semen. Minimal separuh sak harus menapak; tumpukan terlalu miring bisa ambruk. | 10 |
| Bersih-bersih masjid (Kang Fadil) | Tahan dan gosok tiap noda di sajadah dengan sikat sampai bersih. | 18 |
| Pel masjid pakai Wipol (Kang Hasan, **v1.4**) | Tahan terus untuk mengepel lantai sampai bersih (ada lalat/tikus yang mengganggu). | 100 (% lantai bersih) |
| Kucek baju Ucup pakai Rinso (Nenek Sumi, **v1.4**) | Tuang Rinso sekali, lalu usap jejak noda mengikuti arahnya. Meleset sedikit dari jalur masih ditoleransi (v1.4.2). | 7 |
| Cuci piring masjid pakai Sunlight (Haji Doni, **v1.4**) | Gosok piring dan wajan sampai minyak hilang sebelum waktu habis. | 35 |
| Laundry wangi Mba Giska pakai Molto (**v1.4**) | Pilah baju putih dan baju warna ke dua mesin, tahan laci untuk menuang Molto (lepas di zona hijau), lalu nyalakan mesin. | 24 |

**Kerja sampingan brand (v1.4):** empat kerja baru dari kisah Unilever: **Wipol** (pel lantai masjid, Kang Hasan, pagi), **Rinso** (kucek baju Ucup, Nenek Sumi, pagi), **Sunlight** (cuci piring masjid, Haji Doni, pagi/malam), dan **Molto** (laundry Mba Giska, pagi). Upahnya **Rp5.000 lebih besar** dari kerja sampingan biasa. Kerja ini terbuka setelah menyelesaikan cerita pembukanya (semua bisa muncul mulai Level 1), dan namanya diumumkan di grup Wasap tiap pagi bersama kerja biasa. Setiap hari tetap ada 2 jadwal kerja (satu pagi, satu malam) yang bergiliran. **Hari Jumat ada 4 kerjaan (v1.4.2):** satu kerja pagi tambahan (harus selesai sebelum 11.30 supaya tidak bentrok Jumatan), ditambah rengginang pagi (10.00-12.00), nasi kotak Jumat berkah siang (upah 1,25x), dan bagi sembako sore (upah 1,5x).

**Detail mini-game brand (semua durasi 20 detik, energi 10 poin):**

| Mini-game | Cara main | Nilai & penalti |
|---|---|---|
| **Pembersih lantai Wipol** (Kang Hasan) | Tahan ember untuk menuang: lepas saat takaran di **60-84%** biar dapat takaran pas. Salah takaran cuma melemahkan kuas 20%. Setelah itu tahan dan gosok jari di lantai sampai bersih. | Target **100% bersih** (6 petak, selesai di 98,5%). Ada **2 lalat per petak** dan **tikus** di petak 3 dan 5 yang mengotori lagi. |
| **Kucek baju Rinso** (Nenek Sumi) | Tuang Rinso sekali ke baskom (kalau meleset dihitung salah), lalu **seret jari** mengikuti jejak noda. | Target **7**. Ada **20 rintangan**; keluar jalur jauh atau salah tuang mengurangi skor, meleset sedikit masih ditoleransi (v1.4.2). |
| **Cuci piring Sunlight** (Haji Doni) | Tahan spons untuk menuang sabun (takaran pas **60-84%**), lalu gosok benda yang melambung. Piring/kuali berminyak butuh **2 kali usap**. | Target **35**. Piring 1, gelas/tumbler 1, **panci dan kuali 3**. Gosok gelas kotor terus bisa **pecah** (skor -1). Ada 9% benda berminyak berlabel "panci/wajan penuh lemak". |
| **Laundry Molto** (Mba Giska) | Pilah baju: putih ke mesin **PUTIH**, warna ke mesin **BERWARNA** (salah mesin = skor -1). Tahan laci Molto sampai **60-84%**, pilih wangi **mawar, manis, atau segar** sesuai permintaan pelanggan (salah wangi = skor -1), lalu nyalakan mesin. | Target **24**. Ada **10 pelanggan**, tiap orang 3 baju. Pelanggan protes kalau salah wangi atau salah mesin. |

Mulai v1.0, padi hijau di mini-game panen perlahan **menguning** (sekitar 3-6 detik), dan selalu dijamin ada **minimal 8 rumpun kuning**, jadi tidak mungkin lagi semuanya hijau.

Empat kerjaan lain (antar pesanan, packing, sembako, nasi kotak) memakai mini-game mencocokkan:

| Kerjaan | Cara main | Target |
|---|---|---|
| Antar pesanan (Kang Asep) | Baca nama di kresek, klik rumah tujuannya. | 15 |
| Packing (Mba Giska) | Pilih kardus yang pas: kecil, sedang, atau besar sesuai barangnya. | 14 |
| Bagi sembako (Pak RT) | Lihat kartu warga, klik namanya di daftar. | 13 |
| Nasi kotak (Haji Doni) | Baca daftar isi kotak, klik lauk yang diminta. | 15 |

**Tampilan tiap mini-game kerja:**

<div class="galeri lebar">
<figure><img src="assets/img/game/kerja/panen.webp" alt="Panen padi" loading="lazy" width="640" height="360"><figcaption>Panen padi</figcaption></figure>
<figure><img src="assets/img/game/kerja/rengginang.webp" alt="Bikin rengginang" loading="lazy" width="640" height="360"><figcaption>Bikin rengginang</figcaption></figure>
<figure><img src="assets/img/game/kerja/angkut.webp" alt="Angkut material" loading="lazy" width="640" height="360"><figcaption>Angkut material</figcaption></figure>
<figure><img src="assets/img/game/kerja/masjid.webp" alt="Bersih-bersih masjid" loading="lazy" width="640" height="360"><figcaption>Bersih masjid</figcaption></figure>
<figure><img src="assets/img/game/kerja/antar.webp" alt="Antar pesanan" loading="lazy" width="640" height="360"><figcaption>Antar pesanan</figcaption></figure>
<figure><img src="assets/img/game/kerja/packing.webp" alt="Packing" loading="lazy" width="640" height="360"><figcaption>Packing</figcaption></figure>
<figure><img src="assets/img/game/kerja/sembako.webp" alt="Bagi sembako" loading="lazy" width="640" height="360"><figcaption>Bagi sembako</figcaption></figure>
</div>

Kalau bermain sebagai Bu Eni setelah epilog, tiga kerjaan memakai versi lain: angkut jadi "masak sarapan tukang", antar jadi "siapkan pesanan", dan bersih masjid pakai sajadah saf perempuan.

---

### Mini-Game OjekKampung (Ride-Hailing)

Mini-game mengantar penumpang atau barang naik motor, tersedia setelah warung tutup (sore-malam). Butuh motor sendiri (beli di aplikasi Wishlist, terbuka di Level Warung tertentu).

**Syarat main:**
- Punya motor (beli di Wishlist, bisa dicicil)
- Warung sudah tutup (sore-malam)
- Buka aplikasi OjekKampung di HP
- Energi minimal 15 poin

**Aturan & batas:**

- Mulai v1.2 **tidak ada lagi batas 5 order per malam**: semua order hari itu bisa diambil sampai habis, dan **hari Jumat order dua kali lebih banyak**. Plafon penghasilan per malam tetap **acak antara Rp50.000 dan Rp100.000** per hari (kelipatan Rp5.000, cenderung di batas bawah). **Diganti di v1.4.1 menjadi Rp120.000-Rp160.000 per malam** (`NGOJOL_TOTAL_MIN` / `NGOJOL_TOTAL_MAKS`; Jumat dua kali lipat). Maksimal **8 order per malam** (sebelumnya 5). Kalau plafon tercapai, muncul pesan "Order malam ini sudah sepi". Yang ditampilkan sekaligus maksimal 3 order.
- Tarif di kartu order adalah **uang yang kamu terima** (bukan lagi sebelum potongan).
- Tiap order memakan **30 menit** waktu game dan **10 poin energi**.
- Ongkos per jarak: **Rp5.000-10.000**, **Rp12.000-20.000**, atau **Rp22.000-30.000**. Order "buru-buru" tambah Rp5.000; hujan ×1,25. Plafon tarif **Rp35.000 per order**, tip bintang maksimal Rp5.000.
- **Koin tip (v1.4):** tiap koin **Rp500**, maksimal **12 koin (Rp6.000)** per order, hanya kalau tarif lebih dari 0. Jadi satu order bisa dapat tarif + tip bintang + tip koin.
- Sejak v1.3.1, tip maksimal **Rp5.000** hanya muncul kalau tarif lebih dari 0 dan skor nyetir minimal **60%**. Nilainya dibulatkan per **Rp500**.
- Skor nyetir = 40% progres perjalanan + 60% kenyamanan. Ongkos ikut skor, minimum 50% dari nilai order.
- Jam buka: mulai 07.00 saat hari libur (Jumat), atau jam tutup warung (17.00; 19.00 saat Ramadan). Tutup pukul 22.00, kecuali Kamis pukul 21.30. Mulai v1.2, sesudah kios dibeli ojek bisa narik lagi **17.00-23.30**, dan khusus **Jumat bisa dari pagi sampai malam**.

**Baru di v1.4 (Ngojol):** jalan sekarang **3 lajur** dengan kendaraan warna-warni di lajur kiri, ada **koin tip Rp500** (maks 12 koin/Rp6.000 per order) yang bisa dikumpulkan di jalan, penumpang/barang terlihat di motor, roda berputar, dan sisa jarak tertulis. Mengambil koin tip menambah penghasilan di luar ongkos.

**Cara nyetir v1.4.2:** sekarang memakai **joystick** seperti jalan-jalan, geser joystick di kiri layar untuk pindah lajur, gas berjalan sendiri. Di kanan ada **tuas REM**: tahan untuk pelan, misalnya saat polisi tidur atau mau menyalip. Makin ngebut, guncangan barang makin terasa. Tampilannya **layar penuh** dengan kamera lebih tinggi, jadi jalan terlihat lebih lega.

<div class="galeri">
<figure><img src="assets/img/game/ui/tuas-rem.webp" alt="Tuas REM ngojol" loading="lazy" width="480" height="189"><figcaption>Tuas REM</figcaption></figure>
<figure><img src="assets/img/game/ui/tuas-rem-tekan.webp" alt="Tuas REM ditekan" loading="lazy" width="480" height="189"><figcaption>Tuas REM ditekan</figcaption></figure>
</div>

**Cara main:**
1. Ambil order dari aplikasi OjekKampung
2. Antar penumpang/barang ke tujuan (Sawah Abah Karta, Terminal kecamatan, Puskesmas, Toko Haji Maman, Rumah Bu Ida, dll.)
3. Mini-game nyetir: geser joystick kiri untuk pindah lajur, tahan tuas REM untuk pelan di polisi tidur, hindari lubang dan kendaraan lawan
4. Ongkos + tip masuk ke uang warung

**Reward:**
- Ongkos Rp5.000-35.000 per antaran + tip
- Hujan: ongkos +25%, tapi jalan licin
- Energi: tiap order = sekali antar, ongkos langsung masuk

**Barang titipan (delivery):** Nasi bungkus, Galon air, Paket online, Kue pesanan, Telur 2 kg, Gas melon, yaitu barang-barang yang diantar ke tujuan tertentu (Rumah Kang Dadan, Warung Bu Enok, Apotek desa, Rumah Bu Ida, dll.)

**Cicilan motor:**
- Motor bisa dicicil (uang muka + cicilan bulanan)
- Kalau telat bayar, matel (debt collector) datang dan motor bisa disita
- Kalau motor disita, OjekKampung tidak bisa dipakai sampai beli/cicil motor lagi

### Mini-Game Bungkus Rapi (Packing)

Mini-game membungkus barang. v0.40: barang bisa diseret lagi (bug fix). Misi yang ditunda (Neng Shinta, Mas Fariz) selalu muncul sesuai daftar misi. Item baru: **Nasi bungkus**.

### Mini-Game Tip Pelanggan

Sekali sehari, kira-kira antara pukul 09.00 dan 16.30, muncul pembeli khusus yang menawarkan tip. Tawarannya keluar saat pembeli itu sampai di kasir, jadi warung harus sedang buka dan belum lewat pukul 17.00.

Jenis mini-game-nya diundi per hari, satu jenis per hari. Tip dihitung dari hasil mini-game: maksimal **Rp12.000** untuk hitung kembalian, **Rp10.000** untuk bungkus rapi, **Rp15.000** untuk tebak langganan (v1.4.1; dulu Rp6.000 / Rp5.000 / Rp6.000). Hasil di bawah 30% tidak dapat tip; di atas itu nilainya dibulatkan ke Rp500 terdekat.

Mulai v1.0, plafon tip juga mengikuti **total belanja pembeli**: dibulatkan ke bawah ke kelipatan Rp500 (minimal Rp1.000), tanpa melewati plafon mini-game di atas. Sejak v1.2, tip **tidak pernah lebih besar dari total belanjaannya** (misalnya pembeli permen tidak mungkin memberi tip Rp5.000). Pembeli pembawa tip juga membawa pesanan yang lebih besar dari biasanya, dan tidak akan minta kasbon.

| Mini-game | Waktu | Target | Cara main |
|---|---|---|---|
| Hitung kembalian | 24 detik | 7 | Klik uang di laci sampai isi baki sama dengan kembalian, pakai lembar sesedikit mungkin. Isi laci terbatas. |
| Bungkus rapi | 22 detik | 18 | Seret belanjaan ke kardus: yang berat di sekat bawah, yang mudah pecah di sekat atas. Salah tempat skor −1. Tiap sekat muat 3 barang; kardus penuh diganti baru. |
| Tebak langganan | 34 detik | 14 | Hafalkan barang yang biasa dibeli tipe pembeli itu, lalu klik barang yang sama di rak. Jumlah barang yang harus diingat bertambah tiap ronde. |

### Mini-Game Cek QRIS

Setelah punya upgrade QRIS (level 6), pelanggan bisa minta mini-game "Cek QRIS" saat membayar. Mulai v1.2 mini-game ini muncul **paling banyak sekali sehari** (sebelumnya 3 kali), supaya jualan tidak sering terpotong. Muncul pagi-siang hanya saat warung buka dan belum lewat pukul 17.00. Pembeli yang dapat mini-game ini bukan pembeli yang sama dengan pembawa tip.

Cara mainnya: seret HP pembeli ke kode QRIS, lalu putuskan **TERIMA** atau **TOLAK**. Terima hanya kalau notifikasinya berhasil, nominalnya pas, nama warungnya benar, dan buktinya bukan palsu. Selain itu tolak. Durasi 39 detik dengan target **4** (v1.0; sebelumnya 7), tip maksimal Rp15.000.

Mulai v1.0 lebih mudah dibaca: HP pembeli **diperbesar 1,45×** saat mengambil keputusan, area penting disorot, dan kalau HP dilepas dalam jarak dekat langsung otomatis memindai. Kalau salah menerima/menolak, alasannya ditampilkan singkat (2,5 detik) supaya bisa belajar dari kesalahan.

### Catatan OjekKampung

- Cicilan lunas: motor jadi milik sendiri, matel berhenti menagih.
- Status di aplikasi: SIAP NARIK atau OFFLINE, sisa order malam ini, dan jam narik.

**Perubahan v1.0: rintangan di jalan**

- Komposisi rintangan: **polisi tidur 22%**, **koin 12%**, **lubang 28%**, **kendaraan lawan 38%**. Hewan (ayam/kucing), batu, bola, dan genangan dihapus.
- Lubang lebih sering mengincar: 55% muncul dekat posisi pemain, dan separuh rintangan lubang/kendaraan membawa **lubang kedua** di lajur seberang.
- Polisi tidur punya celah lebih lebar, dan 70% dicarikan celah yang tidak tepat di posisi pemain, lebih adil, tapi tetap harus rem.
- Kendaraan lawan (mobil, motor, angkot, pikap) hadir dengan warna berbeda-beda; motor lebih sering muncul, dan motor dari depan kadang berpindah lajur vertikal.
- Kecepatan jalan naik bertahap sampai **+30%** di akhir perjalanan (sebelumnya +22%); order "buru-buru" tetap lebih cepat.

**Perubahan v1.0: tampilan**

- Penumpang dan barang titipan sekarang **terlihat di motor**: penumpang duduk (warga perempuan duduk menyamping), barang berupa kardus.
- Roda berputar, kendaraan warna-warni, dan **sisa jarak** ditulis dalam meter/kilometer.


---

## 11. Kalender

### Hari & Waktu

- **Hari sekolah**: Senin-Sabtu (bukan Minggu)
- **Jam buka warung**: buka 09.00, tutup 17.00 (5 sore); selama Ramadan boleh sampai 19.00 (7 sore). Setelah kios milik (v1.0): buka kapan saja dan tutup bebas sampai 24.00, khusus Kamis ikut ronda wajib tutup 22.00.
- **Hari libur warung**: mulai v1.0 hanya **Jumat** (sebelumnya Senin dan Jumat). Pagi Jumat bebas jalan keliling kampung, sekitar jam 12.30 Pak Misran jalan sendiri ke Masjid Al-Ikhlas untuk Jumatan (jalan otomatisnya bisa dihentikan dengan joystick). Event khusus (janji ketemu warga) hanya muncul di hari libur warung, maksimal **3 janji** per libur. Setelah kios milik, warung tidak libur lagi; Jumat pun boleh buka, tapi janji warga tetap muncul.
- **Pasar (lapak Bu Ida)**: buka **05.00-21.00** (juga saat Ramadan; sejak v1.3 ikut jam bangun Pak Misran), **libur Selasa & Kamis**. Ikan dan buah dari Tas bisa dijual ke Bu Ida hanya saat pasar buka. Angkot dari pos ronda Rp2.000 sekali jalan, ±30 menit, jalan 05.00-21.00.
- **Malam**: pukul 21.00 boleh pulang tidur (hari berganti); sesudah 21.00 energi turun lebih cepat. Ronda malam Jumat (malam Kamis) kumpul di pos ronda mulai 21.00.
- **Ramadan**: selama Ramadan, beberapa event tidak muncul; warung boleh buka sampai 19.00, buka puasa sekali sehari sesudah Maghrib (18.00), tarawih 19.30-21.00.
- **Hari besar berulang (v1.4)**: **Ramadan, Lebaran, 17 Agustus, malam tahun baru (31 Des), dan tahun baru (1 Jan)** sekarang datang **setiap tahun game**, bukan sekali di bab awal. Jadi pemain yang sudah naik kios tetap dapat suasana puasa, takbiran, dan lomba 17an tiap tahun.
- **Gajian (tanggal muda)**: tanggal 25 s.d. 3 (hari gajian pabrik). Warung lebih ramai.
- **Warung baru masih sepi**: keramaian hari pertama cuma **40%**, naik **6% per hari**, penuh di **hari ke-11**.
- **Jam ramai**: 09.00-10.00 dan 15.30-17.00. **Jam sepi**: 13.00-15.30.
- **Kecepatan waktu** di Pengaturan: **Lambat 1,04 / Normal 1,52 / Cepat 2,4** menit game per detik nyata. Jam buka 09.00-17.00 = 480 menit game, jadi sekitar **7,7 / 5,3 / 3,3 menit nyata**. Waktu (dan semua orang) berhenti saat HP atau jendela lain terbuka.

### Jam Operasional Tempat

Ringkasan jam tiap tempat. Tempat tanpa jam khusus tetap bisa didatangi saat jalan-jalan; yang diatur jamnya biasanya orang atau layanannya di dalam tempat itu.

| Tempat | Jam | Libur / catatan |
|---|---|---|
| Warung | 09.00-17.00 (Ramadan sampai 19.00) | Sesudah kios milik buka kapan saja sampai 24.00; Kamis ronda wajib tutup 22.00; sebelum kios milik libur Jumat |
| Pasar (Bu Ida, grosir Haji Maman) | 05.00-21.00 | Libur Selasa & Kamis. Angkot dari pos ronda juga jalan 05.00-21.00 |
| Toserba Cianjur | 07.00-22.00 | Libur Senin & Rabu |
| Angkringan Pecel Ayam | 16.00-24.00 | Libur Jumat |
| Puskesmas | Tidak ada jam buka gedung khusus | Suster libur Sabtu; dokter libur Minggu dan istirahat Senin, Rabu, Kamis pukul 12.00-14.00 |
| Masjid Al-Ikhlas | Pintu selalu terbuka | Jumat sekitar 12.30 Pak Misran jalan sendiri ke masjid untuk Jumatan |
| SD | Tidak ada jam buka khusus | Misi di SD berlangsung pagi hari, sekitar 08.00-13.00 |
| Pesantren | Tidak ada jam buka khusus | Misi Kang Fadil berlangsung 08.00-17.00 |
| Sawah (mancing) | 05.00-22.00 | Sesudah 22.00 sudah gelap, mancing berhenti sampai besok pagi |
| Alun-alun, Saung, Pos Ronda | Terbuka, tidak ada jam khusus | Datang kapan saja saat jalan-jalan |

### Motor ke Pasar (v1.3)

Kalau sudah punya motor sendiri (Wishlist, terbuka Level 3), dekati motor yang diparkir di **samping warung** lalu pilih **Naik motor ke Pasar**.

- **Gratis** dan lebih cepat: **±15 menit** perjalanan (angkot Rp2.000, ±30 menit).
- Motor diparkir di **depan lapak Bu Ida** selama belanja; pilih **Naik motor pulang** untuk kembali ke warung.
- Kalau motor ketinggalan, ada warga yang membawanya pulang ke samping warung.
- Pasar tetap buka 05.00-21.00 dan libur Selasa & Kamis.

### Musim

- **Pagi**: 05.00-10.00 (pelanggan sedikit, tenang). Sejak v1.3 Pak Misran bangun 05.00 dan energi baru berkurang 07.00, jadi 05.00-07.00 waktu bebas tanpa biaya energi.
- **Siang**: 10.00-15.00 (ramai)
- **Sore**: 15.00-18.00 (ramai, pulang sekolah/kerja)
- **Malam**: 18.00-22.00 (sepi, kecuali event khusus)

### Hujan

Hujan mulai bisa muncul dari hari 2. Tiap minggu ada 1 hari hujan (30%), 2 hari (45%), atau 3 hari (25%). Peluangnya 35% jadi hujan seharian; kalau tidak, hujan mulai acak antara pukul 09.00 dan 16.00 dan berlangsung 150-210 menit. Hujan seharian minimal jarak 2 hari dari hujan seharian sebelumnya. Game menyiapkan ramalan cuaca untuk hari berikutnya, dan kadang Pak RT mengirim chat mendung lebih dulu (40%).

Saat hujan:

- Jeda kedatangan pembeli ×1,2, jadi warung lebih sepi. Permintaan minuman ×0,5, tapi mi rebus ×4, kopi susu ×2,5, sachet ×2,5, dan obat ×1,5.
- Tampilan jadi lebih redup.
- Tidak bisa mancing dan tidak bisa petik buah; tanah tetap basah sampai hari berganti.
- Tidak ada keluhan "gerah", jadi kipas tidak diperlukan untuk menghindari ulasan itu.
- Preman dan Fariz tidak keluar saat hujan, jadi quest yang melibatkan mereka menunggu. Warga lain tetap muncul.
- Kejadian palak dan preman nongkrong tidak aktif saat hujan.
- Di OjekKampung, ongkos +25%, tapi jalan licin, hindari lubang, ayam, genangan, dan polisi tidur.

### Kalender Hadiah (v1.2)

Aplikasi **Hadiah** di HP menampilkan kalender absen 30 hari. Bisa dibuka kapan saja, termasuk saat warung tutup. Absen **sekali per hari nyata** (tanggal WIB), dan baru terbuka setelah tutorial selesai.

| Hari | Hadiah |
|---|---|
| Hari biasa | Rp15.000 |
| 4 | Rp100.000 |
| 8 | Rp150.000 |
| 12 | Rp200.000 |
| 16 | Rp250.000 |
| 20 | Rp300.000 |
| 24 | Rp350.000 |
| 26 | Tanpa Iklan 1 hari (jadi Rp100.000 kalau sudah punya) |
| 28 | Rp400.000 |
| 30 | Baju **Kaos & sarung** (jadi Rp500.000 kalau sudah punya) |

- Butuh internet: tanggal diambil dari jam server (header HTTP), jadi jam HP yang dimajukan tidak menipu.
- Hari yang terlewat **tidak mengulang** kalender (tidak bisa dikejar besoknya).
- Sesudah hari ke-30, besoknya kalender mulai lagi dari hari 1 (siklus baru).

### Banjir (v1.2)

Sesekali datang saat **hujan seharian**. Tanda-tandanya muncul lewat chat warga dan ramalan cuaca ("waspada banjir siang hari").

Syarat & jadwal:

- Baru bisa mulai **hari ke-10**.
- Jarak minimal **14 hari** dari banjir terakhir.
- Peluang **40%** pada hari hujan yang memenuhi syarat di atas.
- Air naik acak antara pukul **10.00-13.00**, jalan sudah ditutup **20 menit sebelum** air naik.
- Air surut pukul **17.00**.
- Banjir hanya jadi kalau Pak Misran **sedang di warung** saat air mulai naik. Kalau tidak di warung, hari itu banjir batal.

Saat banjir:

- Tidak ada pembeli dan kendaraan.
- Pak Misran **tidak bisa keluar warung**, tidak bisa jalan-jalan keliling kampung, dan tidak bisa berangkat kerja sampingan.
- Kurir/supplier tidak datang, jadi stok tidak bisa diisi selama air masih tinggi.
- Ada tombol **Lewati sampai air surut** yang mempercepat waktu sampai pukul 17.00.

### Infak, Zakat & THR

Semua transaksi ini lewat aplikasi **Warga Bank** di HP. Sejak v1.4.1 aplikasinya bernama **Neobank**.

- **Infak masjid**: Rp20.000 / Rp50.000 / Rp100.000, sekali sehari. Efeknya +1 ulasan bintang 5 dari Haji Doni, plus **berkah**: selama hari itu dan besoknya, kejadian sial (palak preman dan listrik padam) **5% / 10% / 15%** lebih jarang muncul sesuai nominal infak.
- **Zakat fitrah**: Rp45.000, bisa dibayar mulai hari ke-81 sampai hari ke-84 (Lebaran hari ke-85). Membayar lebih awal memberi +1 ulasan bintang 5 dari Haji Doni; kalau terlewat sampai hari Lebaran, muncul ulasan bintang 2.
- **THR untuk Agus**: Rp100.000 / Rp200.000 / Rp300.000, sekali, hanya hari ke-78 s.d. 84. Kalau dikirim, Agus membantu warung lebih lama saat mudik (2 hari tambahan).

### Tarawih

Selama Ramadan, tarawih bisa diikuti pukul 19.30-21.00, **1 kali sehari**.

- Waktu game maju 60 menit dan energi berkurang 4 poin.
- Akrab Haji Doni dan Kang Fadil masing-masing +8.
- Peluang 50% mendapat ulasan bintang 5 dari jamaah masjid.

### Jajan di Pasar

Nini Onah di pasar menjual makanan yang memulihkan energi. Tiap menu bisa dibeli **1 kali sehari**, tidak bisa dipesan kalau energi sudah ≥99%, dan diblokir sebelum Maghrib (18.00) saat Ramadan.

| Menu | Harga | Energi | Waktu |
|---|---|---|---|
| Gorengan | Rp2.000 | +4 | 5 menit |
| Teh manis hangat | Rp3.000 | +6 | 5 menit |
| Kue lapis | Rp5.000 | +9 | 5 menit |
| Lontong sayur | Rp7.500 | +12 | 10 menit |
| Nasi pecel | Rp10.000 | +16 | 15 menit |

### Kerja Sampingan

Selain berjualan, Pak Misran bisa mengambil kerja sampingan dari warga (ada tanda Rp hijau di atas kepala mereka). Tiap hari biasanya hanya muncul satu kerjaan pagi dan satu kerjaan malam, bergiliran, ditambah kerjaan khusus hari libur.

| Kerjaan | Pemberi | Jam | Durasi | Upah |
|---|---|---|---|---|
| Bantu panen | Abah Karta (sawah) | 07.00-09.00 | 75 menit | Dasar |
| Bikin rengginang | Nenek Sumi (Jumat) | 10.00-12.00 | 75 menit | Dasar |
| Angkut material | Mang Ujang | 07.00-09.00 | 75 menit | Dasar |
| Antar pesanan | Kang Asep | 19.00-21.30 | 90 menit | Dasar |
| Bersih-bersih masjid | Kang Fadil | 19.00-21.30 | 90 menit | Dasar |
| Packing pesanan | Mba Giska | 19.00-21.30 | 90 menit | Dasar |
| Pel masjid Wipol (**v1.4**) | Kang Hasan | 07.00-09.00 | 75 menit | Dasar + Rp5.000 |
| Kucek baju Ucup Rinso (**v1.4**) | Nenek Sumi | 07.00-09.00 | 75 menit | Dasar + Rp5.000 |
| Cuci piring Sunlight (**v1.4**) | Haji Doni | 07.00-09.00 | 75 menit | Dasar + Rp5.000 |
| Laundry Molto (**v1.4**, pindah jam di **v1.4.2**) | Mba Giska | 07.00-09.00 | 75 menit | Dasar + Rp5.000 |
| Bagi sembako | Pak RT (Jumat) | 16.00-17.00 | 180 menit | Dasar × 1,5 |
| Nasi kotak Jumat | Haji Doni (Jumat) | 13.00-16.00 | 120 menit | Dasar × 1,25 |

- Upah dasar tergantung level warung: **Rp35.000** (level 1-3), **Rp40.000** (level 4-6), **Rp50.000** (level 7-10). Upah bersamaan pengali kerjaan, lalu dibulatkan ke ribuan.
- Bantu panen baru muncul setelah cerita beras Abah Karta selesai, dan bikin rengginang setelah surat Nenek Sumi. Kalau syaratnya belum selesai, kerjaan itu tidak ada di daftar.
- Menguras 10 poin energi dan butuh energi minimal 15 poin. Waktu game ikut maju sesuai durasi kerjaan.
- Hasil mini-game menentukan upah: skor 90% ke atas dapat upah penuh, lalu turun sampai separuh kalau skornya rendah.
- Dua kerjaan pertama tiap hari gratis. Kerjaan ketiga dan seterusnya harus menonton iklan dulu; kalau sudah punya Tanpa Iklan, syarat ini hilang. Sesudah kerja, ada pilihan menonton iklan lagi untuk menambah upah sebesar upah kerjaan itu (total dua kali).
- Tiap kerjaan menambah keakraban +8 dengan pemberi kerjanya.
- Di malam Kamis, kerjaan malam berhenti pukul 20.30. Selama Ramadan, kerjaan malam pindah ke 21.00-22.00 dan tidak ada kerjaan malam di malam Kamis.
- **Hari Jumat ada 4 kerja sampingan (v1.4.2):** satu kerja pagi tambahan (selesai sebelum 11.30), ditambah rengginang, nasi kotak Jumat berkah, dan bagi sembako. Laundry Molto sekarang pagi (**07.00-09.00**, dulu 09.00-11.30), jadi pagi hari punya 6 pilihan kerjaan.

### Biaya Harian & Bangkrut

- Saat menutup hari, biaya harian dipotong otomatis: **Rp10.000** (Casual) atau **Rp20.000** (Hard), ditambah biaya harian tiap upgrade yang dimiliki (lihat bagian 9).
- Kalau Pak Misran sakit, biaya harian hari itu tidak dipotong.
- Uang laci yang minus saat tutup hari dihitung satu hari minus. **Tiga hari minus berturut-turut** (Casual) atau **satu hari minus** (Hard) membuat warung bangkrut.
- Bangkrut berarti permainan berakhir dan slot itu diarsipkan; pemain memulai dari slot baru.
- Sewa kios ditagih tiap Minggu (hari ke-7, 14, 21, dan seterusnya) pukul 18.00 ke Pak Haji Rasyid. Tunggakan dibawa ke minggu berikutnya tanpa denda. **Tiga minggu menunggak** membuat kios diambil kembali dan warung bangkrut.

### Cicilan Sewa

Lewat Warga Bank (kini **Neobank**, v1.4.1), sewa bisa dicicil **Rp25.000** atau **Rp50.000** sekali bayar. Uang cicilan dipakai untuk melunasi tunggakan lebih dulu; kalau tunggakan habis, hitungan minggu tunggakan direset. Sisanya baru dipakai untuk sewa minggu ini. Ada juga tombol bayar sekarang dan tunda pada saat tagihan datang. Mulai v1.2, kalau uang di laci kurang, pembayaran sewa **otomatis memakai saldo QRIS** lebih dulu.

### Kecelakaan & Sakit

Pak Misran bisa tertabrak saat menyeberang. Kali pertama, warga patungan **Rp100.000** untuk biaya dokter. Untuk kecelakaan berikutnya, biaya Rp100.000 diambil dari laci; kalau uangnya kurang, sisanya dicatat sebagai **utang dokter** dan dipotong otomatis dari uang warung setiap tutup hari.

- Setelah tertabrak, game menjalankan dua kali tidur berturut-turut, lalu Pak Misran bangun pukul 07.00.
- Saat sakit, biaya harian tidak dipotong dan uang minus tidak menambah hitungan hari minus, jadi tidak langsung bangkrut.
- Perban muncul di kaki, lengan, atau kepala; letaknya berubah tiap kecelakaan.

### Energi

- Energi mulai 100% tiap hari. Berjalan biasa tidak memakai energi; berlari memakai 0,42% per detik (v1.0; sebelumnya 0,5%).
- Energi juga turun sendiri seiring waktu: sekitar 0,039% per menit sebelum pukul 21.00, dan 0,099% per menit sesudahnya (v1.0 lebih hemat ±17%; sebelumnya 0,047% dan 0,119%). Ramai atau sepinya warung tidak berpengaruh. **Sejak v1.3 energi tidak berkurang sebelum pukul 07.00**, jadi waktu 05.00-07.00 gratis.
- Mancing: −5% per lemparan (v1.4; sebelumnya −3% di v1.0; tiap lemparan = 3 menit game). Petik buah: tanpa biaya energi. Kerja sampingan: −10%.
- **Ngopi**: +30% (v1.0; sebelumnya +50%), 1 kali sehari, butuh stok sachet / kopi susu / minuman energi, dan memakan 10 menit. Harus jeda 2 jam sebelum istirahat lagi.
- **Makan mi rebus** (baru di v1.0): +30%, 1 kali sehari, butuh stok mi rebus, dan memakan 20 menit. Terpisah dari ngopi, jadi keduanya bisa dipakai di hari yang sama.
- Saat Ramadan, ngopi dan makan mi rebus diganti opsi **buka puasa** (sekali sehari, sesudah Maghrib 18.00). Semua isi energi ditolak kalau energi sudah ≥99%.
- **Tonton iklan**: energi langsung penuh, 1 kali sehari.
- Di bawah 30%: lelah. Jalan 25% lebih pelan dan jendela melayani 15% lebih pendek.
- Di bawah 20%: tidak bisa berlari dan tidak bisa membuka warung.
- 0%: pingsan. Warga membawanya pulang, bayar mantri maksimal Rp20.000, dan besok bangun pukul 10.00.
- **Tidur**: energi penuh lagi. Jam bangun tergantung jam tidur: sebelum 22.00 bangun **05.00**, sebelum 24.00 bangun **06.00**, sebelum 01.00 bangun **07.00**, lebih dari itu bangun **08.00** (v1.3; sebelumnya 07.00/08.00/09.00/10.00).
- Rumah baru dari Wishlist membuat semua pengurasan energi 15% lebih kecil.

### Sholat Tahajud & Doa Malam Ini (v1.3)

Seminggu sekali (hari dipilih acak), Pak Misran bangun pukul **03.00**, sholat tahajud di sajadah kamar, lalu membuka menu **Doa Malam Ini**. Energi berkurang **5 poin**. Pilih **satu doa**; efeknya berlaku mulai hari berikutnya.

| Doa | Efek |
|---|---|
| Semoga warung ramai pembeli besok | Pembeli lebih ramai **+25%** di hari buka berikutnya |
| Semoga 3 hari ini tidak ada yang berhutang dulu | 3 hari tidak ada warga yang minta berhutang |
| Semoga dijauhkan dari musibah 3 hari ini | 3 hari kejadian buruk **×0,2** (turun 80%) |
| Semoga diringankan bayar sewa kios | Sewa kios berikutnya **setengah harga** (sekali; tidak tersedia kalau kios sudah milik sendiri) |
| Semoga makin akrab dengan warga besok | Semua warga akrab penuh di hari buka berikutnya (sekali) |
| Semoga warga yang berhutang segera membayar | Warga yang berhutang datang membayar di hari buka berikutnya; kalau lunas di hari itu dapat tip acak **Rp1.000/Rp2.000/Rp3.000** |
| Semoga badan sehat dan kuat besok | Energi berkurang lebih lambat seharian besok (**×0,6**, hemat 40%) |
| Semoga negeri ini baik-baik saja | Semua warga lebih ramah **+25 keakraban** selama **3 hari** (sejak v2.0) |

**Hitungan lengkap semua doa (dari kode v2.0 build 67):**

| Doa | Angka kode | Efek hitungan | Lama |
|---|---|---|---|
| Ramai | `RAMAI_DOA=1,25`; jeda ×`1/1,25=0,8` | Pembeli datang **+25%** | 1 hari buka |
| Tanpa hutang | `tawar_hutang()` → `false` | Peluang minta hutang jadi **0** | 3 hari |
| Nasib | `NASIB_DOA=0,2`; `pengali_sial()×0,2` | **Semua kejadian buruk ×0,2** | 3 hari |
| Negeri (ramah) | `AKRAB_DOA_RAMAH=25,0` | Keakraban semua warga **+25** | 3 hari |
| Sewa | `ceil(sewa/2/1000)×1000` | Sewa **setengah harga** | sekali |
| Akrab | `akrab()=100` → `pengali_akrab=1+0,6×100/100` | Peluang tiap warga **×1,6 (+60%)** | 1 hari, sekali |
| Hutang lancar | `tempo=besok`, `tak_bayar=false` | Hutang "belum" **pasti dibayar besok**; tip `TIP_DOA_HUTANG` Rp1.000-3.000 kalau lunas hari itu | 1 hari |
| Sehat | `PENGALI_DOA_SEHAT=0,6` | Energi berkurang **×0,6 (hemat 40%)** | 1 hari |

**Doa ramai - detail.** Pengali `1/1,25=0,8` dikalikan paling akhir ke rumus jeda, jadi **bertumpuk** dengan promosi, upgrade ramai, dan faktor lain. Contoh (Casual, tanpa faktor lain):

| Jam | Tanpa doa | Dengan doa | Tambah |
|---|---|---|---|
| 09.00-10.00 (pengali jam 0,55) | 3,85-8,47 dtk, rata 6,16 → **9,74 pembeli/menit** | 3,08-6,78 dtk, rata 4,93 → **12,17/menit** | +2,43/menit |
| 13.00-15.30 (pengali jam 1,3) | 9,10-20,02 dtk, rata 14,56 → **4,12/menit** | 7,28-16,02 dtk, rata 11,65 → **5,15/menit** | +1,03/menit |
| 21.00-24.00 (pengali jam 3,5) | 24,5-53,9 dtk, rata 39,2 → **1,53/menit** | 19,6-43,12 dtk, rata 31,36 → **1,91/menit** | +0,38/menit |

Efeknya **+25% relatif**, bukan +25 pembeli. Makin ramai jamnya, makin besar tambahan mutlaknya. Berlaku **1 hari buka berikutnya**; kalau besoknya Jumat/libur, geser ke hari buka setelahnya.

**Doa musibah (Nasib) - detail.** Pengali sial 0,2 dikalikan ke peluang kejadian buruk:

| Kejadian | Normal | Dengan doa | + sholat 5 waktu (×0,9) |
|---|---|---|---|
| Pencurian | 8% | **1,6%** | 1,44% |
| Uang palsu | 5% | **1%** | 0,9% |
| Tikus | 7% | **1,4%** | 1,26% |
| Warga tak bayar hutang | 10% | **2%** | 1,8% |
| Palak (bobot) | ×1 | **×0,2** | ×0,18 |

Bertumpuk dengan infak: Rp20rb/50rb/100rb → ×0,95/0,90/0,85. Contoh doa + infak 100rb: pencurian 8% × 0,2 × 0,85 = **1,36%**.

**Doa negeri - detail.** Sejak v2.0, doa "Semoga negeri ini baik-baik saja" tidak lagi memakai pengali musibah. Efeknya semua warga (kecuali Neo) mendapat **+25 keakraban** selama 3 hari, dibatasi maksimal 100.

**Doa sewa - detail.** Setengah harga, dibulatkan ke Rp1.000 atas: Rp500.000→**Rp250.000** (Level 9-10), Rp400.000→Rp200.000, Rp300.000→Rp150.000, Rp200.000→Rp100.000, Rp100.000→Rp50.000. Tidak muncul kalau kios sudah milik sendiri.

**Doa akrab - detail.** `akrab()=100` → tingkat "Sudah seperti keluarga" → `×1,6`. Bonus peran ikut: kurir & Haji Doni `0,05 × (tingkat-1) = 0,15` → kurir **15% lebih cepat**, Haji Doni **+15%**.

**Doa sehat - detail.** 09.00-21.00 = 720 menit × 0,039 = 28,08 poin → dengan doa **16,85 poin** (hemat 11,23). Kalau rumah renovasi: 0,85 × 0,6 = **0,51** (hemat 49%).

**Tampilan v2.0:** judul "Doa malam ini", kartu lebih ringkas, label "Sekali pakai", tiap doa punya nama pendek, dan tulisan "Aamiin, ya rabbal alamin." Saat tahajud ada cahaya bulan di jendela kamar plus partikel debu lembut.

Teks di game tidak menampilkan angka-angka ini - semuanya dari dekompilasi.

## 12. Tips & Trik

### Tips Pemula

Untuk pemain baru, dari hari pertama sampai kebiasaan harian (disesuaikan dengan logic v2.0).

**Membuka warung (hari 1)**

- Modal awal Rp630.000. Beli **etalase kayu (Rp425.000)** dulu lewat tombol Upgrade warung, ini wajib sebelum bisa belanja stok. Sisanya **Rp205.000** untuk belanja stok. *(Catatan: teks peringatan di game masih menulis "sudah termasuk Rp500.000 untuk etalase", tapi potongan aslinya Rp425.000.)*
- Klik HP, buka Belanja Online, lalu beli mie goreng, mie rebus, telur, biskuit, air mineral, kopi sachet, ciki, dan permen (minimal 2 masing-masing; yang sudah terbuka wajib minimal 2 stok untuk bisa buka warung) sebelum warung dibuka.
- 2 tabung gas dan 3 galon sudah dititipkan di rak, tapi belum boleh dijual sebelum izin penyalur gas dan agen air galon keluar.

**Misi utama**

- Kirim uang ke Agus lewat HP (aplikasi Wasap). Ini misi utama sekaligus salah satu tugas level, jadi dahulukan.
- Bab 1: kumpulkan Rp150.000 dalam 12 hari. Lunas membuka **Granita Teh Tarik** (untung Rp500 per botol di v1.4.2) dan **Garam Segitiga Emas**. Lewat batas bab kena denda 10% dan dialog terlambat.

**Sewa kios**

- Sewa ke Pak Haji Rasyid tiap Minggu malam: **Rp100.000 di level 1-2**, naik Rp100.000 tiap 2 level sampai **Rp500.000 di level 9-10** (mulai v1.2 sewa tetap, tidak ikut omzet). Sisakan uangnya dari omzet.

**Kebiasaan harian**

- Cek chat "Sales Grosir" tiap pagi: 1-3 barang kebagian promo 10-20%. Isi stok pas promo, hemat modal.
- Bandingkan dua kanal belanja (Belanja Online dan kios grosir Haji Maman). Harga keduanya berubah tiap hari, tidak ada yang selalu lebih murah; beli yang lebih murah hari itu.
- Isi ulang yang laris: mie goreng, mie rebus, air mineral, ciki, biskuit, telur (peluang tinggi, modal murah).
- Sesuaikan stok dengan jam laris: Granita Cappucino, susu kotak, dan jamu di pagi hari (06.00-09.00; susu kotak juga 12.00-15.00); air mineral dan Granita Teh Tarik di siang hari (11.00-16.00); soda di sore-malam (16.00-21.00).
- Ambil **kerja sampingan** tiap hari: 1 kerja pagi (07.00-09.00) dan 1 kerja malam (19.00-21.30) bergiliran, 2 kerjaan pertama tiap hari gratis (setelah itu iklan). Energi −10, butuh energi minimal 15. Upahnya Rp35.000 di Level 1-3, Rp40.000 di Level 4-6, Rp50.000 di Level 7+. Kerja brand (Wipol, Rinso, Sunlight, Molto) terbuka sejak Level 1 sesudah cerita pembukanya dan upahnya **+Rp5.000**.
- Manfaatkan **pukul 05.00-07.00**: energi belum berkurang sebelum pukul 07.00, jadi waktu itu gratis untuk ke Pasar (buka 05.00), keliling kampung, atau kerja pagi. Pasar libur **Selasa & Kamis**, jual ikan/buah hasil mancing dan petik ke Bu Ida di luar hari itu.
- Stok barang brand v1.4 untuk yang tepat: Molto, Wipol, Sunlight, Rinso, dan Garam disukai ibu rumah tangga, nenek, santri, dan Mba Giska. Pelajar, anak kecil, dan siswi sama sekali tidak tertarik pada Molto dan Wipol. Dulu kerupuk dan buku tulis memang untuk mereka.
- Saat membayar tagihan besar (sewa, cicilan motor, rumah sakit, belanja HP), sekarang bisa **pilih cara bayar: neobank, DANA, atau DANA+**. Kartu yang saldonya kurang tidak bisa dipilih, pilih yang cukup, atau **Gabungan** kalau ketiganya digabung baru cukup (detailnya di 14.12).
- Kalau Agus sedang membantu jaga warung (09.00-13.00), warung tetap berjualan meski Pak Misran jalan-jalan keluar. Tetap jaga stok barang laris: Agus hanya melayani paling banyak 70 pembeli sehari, dan hanya barang yang stok atau saldo layanannya cukup.
- Manfaatkan mancing yang sekarang buka **05.00-22.00**: pagi-pagi sebelum energi berkurang pun sudah bisa melempar kail. Hari Jumat ambil **4 kerja sampingan** selagi ada.

**Hindari dulu**

- Level 1-3 fokus jualan dulu. Kipas dan lampu baru terbuka di level 2, spanduk dan bangku di level 3. CCTV, genset, dan QRIS baru penting setelah kejadian acak mulai sering (mulai hari ke-2, 45% per hari).
- Jangan membayar Rp1.000.000 ke Fariz (Program Bantuan Warung). Itu jebakan, uangnya tidak kembali.
- Jangan mancing tiap hari: tiap lempar memakan **5%** energi (bar di atas layar) dan 3 menit waktu game. Petik buah tidak memotong energi, jadi selang-selingkan keduanya.

**Sering dilupakan**

- Buka tab jalan-jalan tiap hari. Cerita warga non-acak muncul di lokasi dan jam tertentu; membantu warga menaikkan reputasi dan membuka barang baru.
- Baca dialog warga sebelum memilih. Membantu dan menolak membuka jalur berbeda, contoh: menolak "Ucup Ingin Sekolah" membuka jalur Susu Sekolah (setelah "Hadiah Lomba HUT Sekolah" selesai).
- CCTV memangkas pencurian (peluang 8% per hari turun jadi 2%) dan mengurangi palak preman. Kalau preman tetap datang memalak, kamu juga bisa melawannya lewat duel 3 ronde (butuh energi minimal 40), lihat Tips Preman di bawah. Untuk tikus, yang membantu adalah hubungan dengan Neo (kucing Bu Ida) di aplikasi HP: minimal "Tetangga akrab". CCTV tidak banyak menolong untuk tikus.

---

### Tips dari Pemain Leaderboard

Tips dari komunitas, dikumpulkan dari [posting Threads](https://www.threads.com/@khaillatunissa_abqariah/post/Dfw_dfbI9f_) oleh @khaillatunissa_abqariah. Ini pengalaman main dari pemain, bukan aturan resmi dari developer.

1. Jangan pelit kasih hutang.
2. Kalau tidak dibayar, ikhlasin saja.
3. Tonton iklan agar dapat uang lebih banyak; kalau bisa, beli versi Tanpa Iklan.
4. Ikuti semua quest harian.
5. Ajak ngobrol semua warga, termasuk Neo.
6. Saat libur dagang, cek setiap tempat untuk menyelesaikan quest cerita.
7. Siapkan stok belanjaan sebelum buka warung.
8. Tolong warga yang meminta bantuan, karena berpengaruh pada reputasi warung.
9. Promosikan tokomu setiap 2 hari sekali agar semakin banyak yang datang membeli.

---

### Tips Umum

- **Fokus upgrade**: beli etalase (level 1) dan kipas (level 2) dulu untuk meningkatkan pelanggan.
- **Stok**: selalu isi stok barang yang laris (mie goreng, Granita Teh Tarik, air mineral, ciki).
- **Reputasi**: bantu warga untuk meningkatkan reputasi dan mendapat ulasan bintang 5.
- **Iklan**: aktifkan iklan untuk mendapat bonus (x2 ikan, dll). Mode pengembang bisa dimatikan dengan kode khusus.
- **Pindah HP**: progress bisa dipindah ke HP baru lewat kode transfer. Pembelian "Tanpa Iklan" ikut pindah (diverifikasi ke toko). Kalau belum ikut, buka game sekali di HP lama (versi terbaru, dengan internet) lalu buat kode lagi, atau tekan "Pulihkan Pembelian" kalau memakai akun Google yang sama.
- **Hemat energi**: jangan mancing tiap hari (tiap lempar **−5%** sejak v1.4.1); petik buah tidak memakai energi, jadi aman diulang. Ngopi (+30%) dan makan mi rebus (+30%) bisa dipakai di hari yang sama.
- **Pak Misran nyangkut?** Di luar warung Pak Misran bisa nyangkut saat jalan-jalan. Menu jeda > Pengaturan > **"Pak Misran nyangkut? Pindahkan"**.
- **Tombol uang selalu konfirmasi**: semua tombol yang mengeluarkan uang bertanya dulu (**Batal / Ya, bayar**), jadi uang tidak hilang karena kepencet.
- **Suara terpisah**: atur Musik, Efek Suara, dan Suara Sekitar sendiri-sendiri di Pengaturan.
- **Isi Tas bisa dibuang**: pilih barangnya, tentukan jumlahnya, lalu ketuk **Buang**.
- **Mini-game bisa dijeda**: semua mini-game punya tombol **Jeda**.

### Iklan Harian

Iklan dipakai di beberapa tempat. Kalau sudah punya **Tanpa Iklan**, semua aksi ini jadi gratis otomatis, tetapi batas harian tertentu tetap berlaku.

| Tempat | Batas / syarat | Hasil |
|---|---|---|
| Bar energi | 1 kali sehari | Energi langsung 100% |
| Kerja sampingan | 2 kerjaan pertama gratis; setelah itu wajib iklan | Bisa kerja lagi |
| Kerja sampingan, setelah selesai | 1 iklan pilihan | Upah berlipat (total 2×) |
| Kurir Instan | 1 iklan | Gratis 2 hari: hari ini dan besok |
| Upgrade | Maksimal 6 iklan per upgrade, tidak untuk etalase | Diskon 10% per iklan |
| Promosi warung | Bisa tiap 2 hari (jeda 2 hari) | Pembeli **+20%** selama 2 hari |
| Hasil mini-game | 1 iklan di layar hasil | Hasil tangkapan ×2 (kecuali ikan dewa & Mustika Naga) |
| Ganti nama warung | Gratis untuk pertama kali, setelah itu iklan | Nama warung berubah |

Catatan upgrade: diskon 10% per iklan bertumpuk sampai batas 6 iklan. Diskon naik jadi 30% setelah 30 hari di satu level, dan 40% saat level sudah macet. Mulai v1.2, potongan harga upgrade dari iklan dibatasi **paling banyak 60%**.

### Tips Omzet

- **Level 1-3**: fokus jual barang warung, jangan terlalu banyak upgrade.
- **Level 4-6**: tambah upgrade (spanduk, bangku, QRIS), mulai jual hasil alam.
- **Level 7-9**: upgrade mahal (CCTV, genset, TV), fokus reputasi tinggi.
- **Level 10**: WiFi terbuka di level ini. Sesudahnya Level 11 masih "Coming Soon", kejar endgame-nya: kios milik sendiri (bab 3) dan Naik Haji Plus di Wishlist (mulai Level 6).

### Tips Quest Warga

- **Baca dialog dengan teliti**: pilihan membantu atau menolak menentukan quest selanjutnya.
- **Ucup Ingin Sekolah**: membantu membuka Ucup Juara Kelas; menolak membuka Susu Sekolah (muncul setelah "Hadiah Lomba HUT Sekolah" selesai).
- **Program Bantuan Warung (Fariz)**: JANGAN bayar Rp1.000.000! Ini jebakan (tipu_fariz).
- **Janji**: hanya hari libur warung. Event khusus hanya muncul di hari libur.

### Tips Mini-Game (v1.0-v1.4.1)
- **OjekKampung**: ambil order sore-malam setelah warung tutup. Butuh motor (beli di Wishlist). Hujan: ongkos +25% tapi jalan licin. Hindari lubang dan polisi tidur; kendaraan lawan bisa pindah lajur. Plafon malam **Rp120.000-Rp160.000** (Jumat ×2), maksimal **8 order**. Kalau plafon tercapai muncul "Order malam ini sudah sepi".
- **Bungkus Rapi**: barang bisa diseret lagi (bug fix). Misi yang ditunda selalu muncul.
- **Tas**: muat **15 barang sejenis per kotak** (ikan, buah, barang grosir) sejak v1.4.1, naik dari 10.
- **Mancing**: bisa sampai pukul **22.00** dengan suasana senja (sejak v1.4.2; pagi 05.00 sudah bisa); energi per lempar **5%**. Ikan Mustika Naga hanya muncul 18.00-20.00, maksimal 1 ekor/hari.
- **Cek QRIS**: cukup 4 pembayaran, HP pembeli diperbesar saat mengambil keputusan. Baca nominal, nama warung, dan notifikasi sebelum TERIMA.
- **Panen padi**: padi hijau akan menguning sendiri; tunggu sebentar, selalu ada minimal 8 rumpun kuning.

### Tips Adu Laris (v1.3-v1.4.1)

- Duel resmi **10 kali sehari**, butuh energi minimal **15**, dan berhenti pukul **23.30**.
- Satu duel **60 detik** berisi **40 pembeli** dengan pola borongan kecil, kecil, sedang, sedang, besar. Tiap barang bernilai **Rp6.500**.
- Layani cepat: tip **Rp100 per detik** sisa kesabaran. Kesabaran mulai 13 detik dan menyusut sampai 8 detik di akhir duel.
- Beruntun **3×** menaikkan nilai pesanan **×1,1**, beruntun **6×** jadi **×1,2**. Pesanan gagal mereset beruntun.
- Menang **+3 trofi**, seri **+1**, kalah **0**. Omzet di atas **Rp1.250.000** dianggap tidak wajar dan tidak masuk papan.
- Lawan mengikuti level warungmu (±1 level) plus beruntunmu, jadi beruntun panjang membuat lawan lebih kuat.
- **Mode Latihan** bisa kapan saja dan tidak memakai jatah 10×; pakai untuk pemanasan.

### Tips Preman (v1.4)

- Sejak v1.4 preman bisa **dilawan** saat minta uang keamanan: duel **3 ronde** ketuk.
- Butuh energi minimal **40**. Menang = tidak bayar, reputasi aman, preman **kapok 14 hari**, tapi energi terkuras **separuh**.
- Kalah = tetap setor **Rp50.000** (atau seluruh uang kalau kurang) dan preman **nongkrong 120 menit**.
- Peluang preman datang naik di v1.4 (bobot 1,5 → 2,6): kira-kira **10%** per hari buka biasa, **7,5%** tanggal muda, **12%** sebelum arisan, **3,5%** kalau punya CCTV.
- CCTV tetap cara termurah menekan frekuensi; duel hanya untuk yang siap kehilangan energi.

### Tips Kerja Brand (v1.4)

- Empat kerja baru: **Wipol** (pel masjid, Kang Hasan), **Rinso** (kucek baju, Nenek Sumi), **Sunlight** (cuci piring, Haji Doni), **Molto** (laundry, Mba Giska).
- Upah **Rp5.000 lebih besar** dari kerja sampingan biasa. Jadwal pagi, 75 menit, terbuka setelah menyelesaikan cerita pembukanya.
- Takaran pas di **60-84%** untuk Wipol, Sunlight, dan Molto. Salah takaran tidak menggagalkan, cuma melemahkan alat **20%**; salah mesin atau salah wangi Molto mengurangi skor 1.
- Rinso: tuang sekali, lalu seret jari mengikuti jejak noda tanpa keluar jalur (target 7, ada 20 rintangan).
- Molto: pilah putih ke mesin PUTIH dan warna ke mesin BERWARNA, lalu pilih wangi sesuai permintaan pelanggan.

### Tips Mancing v1.4

- Energi per lempar naik dari 3% jadi **5%**, waktu tetap 3 menit. Petik buah tetap gratis, jadi selang-seling.
- **Mustika Naga** (Rp250.000) hanya muncul **18.00-20.00**, maksimal **1 ekor/hari**, diundi terpisah seperti ikan dewa (hanya di zona Jauh, setelah lemparan pertama).
- **Ikan dewa** peluang **0,6%** per kemunculan ikan di zona Jauh (setelah lemparan pertama) dan **tidak ikut iklan ×2**.
- Kumpulkan **10 ikan** dalam satu sesi untuk bonus **Rp3.000** sekali per hari; ini bonus skor, terpisah dari iklan ×2.
- Harga lele, gabus, baung turun **30%** di v1.4, jadi jangan andalkan ketiganya sebagai sumber utama.

### Tips Piala & Lemari (v1.4)

- Piala mingguan dihitung **Senin-Minggu**: top **100** = emas, top **10.000** = perak, top **100.000** = perunggu.
- Piala tampil di **lemari piala** di kamar dan di papan peringkat.
- Lemari baju berisi **6 kostum**: bawaan, kaos & sarung, batik Mega Mendung, Kemeja Discord, Juragan Emas, koko putih. Cara buka tiap kostum ada di bab 15.

### Tips Pembayaran (v1.3.1)
- Pembayaran yang belum lunas kini membuka panduan bayar di game. Pilih **QRIS**, **Transfer bank (VA)**, atau **Indomaret / Alfamart** untuk melihat langkahnya.
- Paling aman dan langsung aktif: **DANA, GoPay, OVO, ShopeePay, pulsa, kartu**.
- QRIS, VA, dan minimarket harus dilunasi sebelum batas waktu. Kalau telat atau ada gangguan, **Google membatalkan** pembelian dan uang dikembalikan otomatis oleh bank atau e-wallet.
- Kalau memilih QRIS, **Unduh atau screenshot kode QR** dulu sebelum menutup halaman Google Play.
- Tekan **Sudah bayar, cek lagi**. Game memeriksa ulang ke Google Play dan memberi status setelah **6 detik**.
- Hadiah atau Tanpa Iklan tetap belum masuk? Isi **form Bantuan**.
- "Tanpa Iklan" diperiksa ke toko dan ikut Pindah HP.

### Tips Supporter
- Dukung developer untuk dapat Lencana ★ Pendukung Awal dan nama emas di papan peringkat.
- Pembeli Tanpa Iklan dapat Gelar ★ Warga Baik Hati.
- Dukungan besar Rp99.000 dapat Gelar ★ Warga Peduli (platinum).


### Belanja Grosir (Haji Maman)

- Belanja barang grosiran di Haji Maman. Kalau salah pesan, tekan tombol "Batal 1": barang dikembalikan ke Tas dan uangnya dikembalikan, total belanja grosir dikurangi.

### Buku Hutang

- Kalau warga belanja kasbon atau meminjam, jumlahnya dicatat di Buku Hutang, yang tampil seperti buku catatan asli dengan tulisan tangan tinta warna.
- Setiap hutang punya tanggal jatuh tempo (misalnya "dikembalikan 14 hari lagi").
- Kalau lewat jatuh tempo, muncul tanda "Telat X hari!".
- Tekan "Tagih!" untuk menagih pembayaran.
- Setelah dibayar, tercatat "Lunas ✓".
- Kalau warganya pindah rumah, hutangnya hilang ("Pindah rumah, hilang").

---

### Save & Akun (Cloud)

Sejak v0.40 simpanan warung bisa disimpan di cloud (akun Google) dan dipulihkan di HP baru. Di v1.0 fiturnya diperluas: akun Apple/Google di iPhone, proteksi simpanan yang lebih maju, dan menu utama yang lebih jelas.

- Jangan hapus game untuk update, cukup tekan Update di toko aplikasi.

### Kode Warung & Cadangan Otomatis (v1.2)

- Warung **otomatis dicadangkan ke server tanpa perlu login**. Kodenya ada di **menu jeda** (ketuk untuk menyalin), formatnya `W-xxxx-xxxx`.
- Ganti HP atau game terhapus? Tekan **MULAI > Pulihkan warung lama**, lalu ketik kodenya.
- Butuh internet saat memeriksa dan memulihkan kode. Kalau kode salah, muncul "Kode warung tidak ditemukan".
- **Satu kode milik satu HP.** Kalau kode itu dipakai memulihkan warung di HP lain, warung di HP ini jadi terpisah dan mendapat Kode Warung baru. Supaya tidak bingung, main di satu HP saja.
- Simpanan dari **versi game lebih baru** tidak bisa dibuka versi lama: update game dulu, kodenya tetap berlaku.
- Kalau data cadangan rusak, gunakan form **Bantuan**.
- Warung **tersimpan otomatis selama bermain**, jadi jualan tidak hilang kalau game tiba-tiba tertutup atau HP mati.
- Kalau akun Google di HP ikut mencadangkan, hapus lalu pasang lagi game di HP yang sama akan memunculkan **"Warungmu ditemukan!"**.
- Main di dua HP lebih aman: game menanyakan dulu simpanan mana yang mau dipakai. Kode Pindah HP tidak hangus kalau gagal dipakai.
- Ada peringatan kalau simpanan cloud **lebih lama** dari warung di HP ini, supaya warung tidak tertimpa tanpa sengaja (lihat Proteksi Simpanan Cloud).

### Tautkan Akun Google
- Buka Pengaturan > Akun & simpanan cloud
- Tautkan akun Google (tidak wajib, game tetap bisa dimainkan tanpa akun)
- Bonus Rp100.000 sekali per akun (masuk begitu membuka permainan)
- Simpanan dikirim otomatis ke cloud tiap beberapa menit saat bermain, dan saat game ditutup

### Pulihkan Simpanan Lama
- Load Save > Pulihkan simpanan lama: kembalikan warung dari cadangan yang masih ada di HP
- Slot-based: simpanan yang rusak di satu slot bisa dipulihkan dari slot lain

### Akun di iPhone (v1.0)

- Di iPhone, tautkan akun lewat **Masuk dengan Apple** atau **Masuk dengan Google** (Pengaturan > Akun & simpanan cloud). Bonus Rp100.000 sekali per akun, tidak wajib.
- Pindahan dari Android? Pilih **Masuk dengan Google** memakai akun yang sama, lalu ambil simpanan warung dari cloud.

### Proteksi Simpanan Cloud (v1.0)

- Cloud tidak otomatis menimpa simpanan di HP yang **lebih maju**. Simpanan HP dianggap lebih maju kalau levelnya lebih tinggi, atau (level sama) harinya lebih jauh.
- Kalau simpanan cloud ternyata lebih tua dari yang di HP (level lebih rendah, atau hari tertinggal lebih dari 3), game menahan pengiriman dan menampilkan **kartu perbandingan**: dua kotak berisi nama warung, level, hari, dan uang. Yang lebih jauh ditandai **★ Lebih jauh**. Pemain yang memilih mau pakai simpanan cloud atau simpanan HP.
- Tujuannya supaya progres yang sudah jauh tidak hilang tertimpa simpanan lama.

### Menu Utama & Slot (v1.0)

- Tombol **MULAI** hanya muncul untuk pemain yang belum punya simpanan; kalau sudah pernah main, tombolnya **LANJUTKAN**.
- Mau main baru di slot lain: lewat **Load Save**, pilih slot kosong bertanda **"+ Main baru di sini"**.
- Slot yang rusak tidak lagi tampil kosong saja: muncul dialog dengan pilihan **pulihkan dari cloud** atau kirim laporan lewat form bantuan.
- Simpanan dari game versi lama tidak bisa dibuka (harus update game dulu)

### Penjaga Ibu (Season 2)

Season 2 memakai penjaga **Bu Eni** sebagai pengganti tokoh utama (label Season 1 = Pak Misran Level 1-10, Season 2 = Bu Eni Level 11-20, tampil di akhir epilog).

- **Latar ceritanya berbeda**: suami Bu Eni sudah meninggal dunia; Bu Eni membesarkan Agus, anak satu-satunya, seorang diri, dan semua biaya sekolah/kuliah Agus ia tanggung sendiri. Agus tinggal di kos di kota.
- Karena itu dialog versi Ibu diganti di banyak tempat (ada 31 bagian dialog yang khusus diganti untuk versi Ibu): misalnya tidak ada lagi latar "bercerai" atau ibu Agus ikut turun dari kendaraan, yang ada oleh-oleh dari kota untuk Agus.
- **Tanpa Jumatan dan ronda**: momen itu tidak ada di versi Ibu.
- **Kerja sampingan versi Ibu**: tiga kerja memakai mini-game lain, angkut material menjadi "masak sarapan tukang", antar pesanan menjadi "siapkan pesanan", dan bersih-bersih masjid memakai mode ibu (sajadah saf perempuan). Detailnya di bab 10.

### Pindah HP
- Buat kode di HP lama (Pengaturan > Pindah HP)
- Ketik kode di HP baru dalam 7 hari
- Data di HP lama tidak dihapus
- Simpanan di HP lama tetap dicadangkan
- "Tanpa Iklan" ikut pindah (diperiksa ke toko)

---

## 13. Papan Peringkat & Supporter Badge

Papan peringkat ("Peringkat Warung") ada di aplikasi smartphone dalam game, menampilkan top 50 warung dengan pembeli terbanyak. Data dikirim otomatis dari HP kamu beberapa kali setiap menit saat bermain, jadi tidak perlu melakukan apa-apa agar masuk papan. Mulai v1.0, membuka Peringkat di HP langsung menampilkan papan lebar.

**Panel komunitas (live):**

Panel di bawah menampilkan papan **langsung dari server resmi game** (Supabase), data yang sama dengan yang tampil di dalam game. Ada 3 tab: Sepanjang Masa, Mingguan, dan Bulanan, sama seperti di game. Sejak v1.4 di dalam game ada tab keempat **Adu Laris** (Juara Duel, Paling Laris, Riwayat).

<div id="papanWidget"></div>

*Catatan: papan Sepanjang Masa menumpuk sejak warung pertama dibuka. Papan Mingguan dan Bulanan mulai dari nol lagi saat periodenya berganti, jadi peringkat di ketiga tab bisa berbeda.*

### Papan Lebih Adil (v1.3)

- Warung dengan **data tidak wajar** (misalnya uang bertambah tanpa penjualan) atau hasil **jasa suntik uang** dikeluarkan dari Papan Peringkat.
- Warung yang dikeluarkan tidak bisa ikut duel resmi Adu Laris; mode **Latihan** tetap boleh.
- **Kode Warung** dan **Kode Pindah HP** kini tampil **tersamar** di layar, jadi aman saat live atau saat layar dibagikan.

### Foto Profil (v1.2)

Pilih foto tokoh untuk warungmu. Fotonya tampil di **papan peringkat** dan **Adu Laris**.

Pilihan yang tersedia: **Pak Misran, Agus, Pak RT, Mba Giska, Pak Rudi, Dimas, Neng Shinta, Bu Ida, Nenek Sumi, Ucup, Kang Asep, Abah Karta, Mang Ujang, Kang Fadil, Kang Hasan, dan Kang Dadan**.

### ADU LARIS (v1.3)

Duel jualan **1 menit** melawan warung **pemain asli**. Lawan diambil dari cuplikan Papan Peringkat; kalau tidak ada lawan online, game memakai warung bot. Sejak v1.3 Adu Laris bisa dimainkan **kapan saja**, tidak harus sesudah warung tutup. Ada **papan Adu Laris mingguan**, dan **mode Latihan** yang bisa dimainkan kapan saja. Papan itu bisa dilihat langsung di wiki: halaman **Papan Peringkat** punya tab **Adu Laris** dengan dua daftar live, **Juara Duel** (poin) dan **Paling Laris** (rata-rata omzet 3 duel terbaik minggu ini), masing-masing top 100 mingguan.

- Duel resmi boleh dimainkan selama bukan tutorial/latihan dan belum pukul **23.30**.
- Batas **10 kali sehari** (v1.3; sebelumnya 5). Sesudah habis, ada hitungan waktu sampai terbuka lagi.
- Butuh energi minimal **15**.
- Lawan bot memakai nama warung kampung (mis. Warung Barokah, Toko Sumber Rejeki, Kios Mang Dadang).
- Hasil duel: **menang / kalah / seri**, plus hitungan **beruntun** dan **trofi**.
- **Musim Adu Laris 1.3** mereset trofi, menang, kalah, seri, dan beruntun dari musim sebelumnya.
- Warung yang dikeluarkan dari Papan Peringkat karena data tidak wajar tidak bisa ikut duel resmi; mode Latihan tetap boleh.

Cara main & skor:

- Satu duel **60 detik**, berisi **40 pembeli** dengan pola borongan **kecil, kecil, sedang, sedang, besar**.
- Tiap barang dihargai **Rp6.500**, jadi satu pesanan bernilai jumlah barang × Rp6.500 (toleransi ±5%).
- Kerjakan pesanan sebelum kesabaran pembeli habis: kesabaran mulai **13 detik** dan menyusut sampai **8 detik** di akhir duel. Pesanan **borong/besar** dapat +6 detik, dan tiap barang di atas 2 menambah +0,8 detik.
- Pelanggan yang dilayani cepat memberi **tip Rp100 per detik sisa kesabaran**.
- Beruntun **3 kali** menaikkan nilai pesanan ×1,1; beruntun **6 kali** jadi ×1,2. Pesanan yang gagal mereset beruntun.
- Skor akhir = total omzet. **Menang** kalau omzetmu lebih besar dari lawan; omzet di atas **Rp1.250.000** dianggap tidak wajar dan tidak masuk papan.
- Trofi: **+3** menang, **+1** seri, **0** kalah. Beruntun hanya naik saat menang.
- Kekuatan lawan mengikuti level warungmu (±1 level) plus beruntunmu, dengan kecenderungan jago 25%-92%.

<div class="galeri lebar">
<figure><img src="assets/img/game/adu/adu-laris.webp" alt="Adu Laris" loading="lazy" width="235" height="206"><figcaption>Mode Adu Laris</figcaption></figure>
<figure><img src="assets/img/game/adu/pita-menang.webp" alt="Pita menang" loading="lazy" width="220" height="119"><figcaption>Menang</figcaption></figure>
<figure><img src="assets/img/game/adu/pita-kalah.webp" alt="Pita kalah" loading="lazy" width="220" height="85"><figcaption>Kalah</figcaption></figure>
<figure><img src="assets/img/game/adu/pita-seri.webp" alt="Pita seri" loading="lazy" width="200" height="92"><figcaption>Seri</figcaption></figure>
</div>

### Papan Juara Kerja Sampingan (v1.2)

Tiap kerja sampingan punya **papan juara mingguan** yang tampil saat kamu diajak kerja. Isinya peringkat, **skor**, dan **waktu (detik)**. Kalau belum ada yang main, muncul "Belum ada juara minggu ini. Jadilah yang pertama!".

Mini-game **tidak lagi berhenti di 2x target**, jadi skormu bisa setinggi-tingginya. Catatan: bonus "capai 2x target" tetap memberi uang tambahan dan mengakhiri permainan lebih cepat kalau diinginkan. Skor yang dikirim diperiksa dulu sebelum masuk papan.

### Piala Mingguan (v1.4)

Tiga piala untuk warung teratas, dihitung **Senin-Minggu**: top 100 = **emas**, top 10.000 = **perak**, top 100.000 = **perunggu**. Piala tampil di **lemari piala** di kamar dan di papan peringkat.

<div class="galeri">
<figure><img src="assets/img/game/piala/piala-emas.webp" alt="Piala emas" loading="lazy" width="224" height="400"><figcaption>Emas (top 100)</figcaption></figure>
<figure><img src="assets/img/game/piala/piala-perak.webp" alt="Piala perak" loading="lazy" width="224" height="400"><figcaption>Perak (top 10.000)</figcaption></figure>
<figure><img src="assets/img/game/piala/piala-perunggu.webp" alt="Piala perunggu" loading="lazy" width="224" height="400"><figcaption>Perunggu (top 100.000)</figcaption></figure>
<figure><img src="assets/img/game/piala/medali.webp" alt="Medali" loading="lazy" width="96" height="96"><figcaption>Medali</figcaption></figure>
<figure><img src="assets/img/game/piala/mahkota.webp" alt="Mahkota" loading="lazy" width="96" height="96"><figcaption>Mahkota juara</figcaption></figure>
</div>

### Jempol & Lapor Nama

Di papan dalam game, kamu bisa memberi jempol ke warung lain. Batasnya **1 kali per warung per hari** dan maksimal **10 jempol per hari**, dengan syarat ID perangkat minimal 16 karakter. Tombol **⚑** dipakai untuk melaporkan nama warung yang tidak pantas; nama warung juga disaring dari kata terlarang, termasuk penyamarannya dengan angka atau simbol (mis. `0` untuk `o`, `@` untuk `a`).

### Bagikan Capaian

Tombol **Bagikan (+Rp100.000)** di kartu capaian memberi Rp100.000 sekali per simpanan. Setelah dipakai, tombolnya hilang. Mode latihan tidak mendapat hadiah ini.

### Supporter Badge (v0.40)

Sejak v0.40 papan peringkat menandai warung milik supporter. Panel di atas ikut menampilkan tanda itu, dengan warna yang sama seperti di dalam game.

- **★ Pendukung Awal**: nama **emas** untuk siapa pun yang sudah mendukung developer.
- **★ Warga Baik Hati**: pembeli Tanpa Iklan (Rp29.000) atau dukungan besar, nama tetap **emas**.
- **★ Warga Peduli**: dukungan besar Rp99.000 (`dukung_game_100`; di iOS Rp129.000), nama **platinum**.

Tingkatan dukungan di game: **Segelas kopi** Rp15.000 (`dukung_esteh`), **Makan siang tim** Rp35.000 (`dukung_nasipadang`), **Dukung update berikutnya** Rp60.000 (`dukung_game_45`, bonus bebas iklan), **Dukungan besar** Rp99.000 (`dukung_game_100`, bonus bebas iklan). Harga iOS bisa berbeda (esteh Rp19.000, nasipadang Rp49.000, game_45 Rp79.000).

Hadiah lain: ucapan terima kasih dari developer di genteng warungmu.

Papan di server diperbarui tiap 30 menit, dan angka jempol di atas 1.000 ditulis ringkas (1k) di dalam game.

*Cara wiki tahu: server menyimpan dua daftar kode warung: satu untuk pendukung (emas), satu untuk Warga Peduli (platinum). Kode tiap warung di papan dicocokkan dengan daftar itu, jadi warnanya bukan tebakan.*

## 14. Fitur Baru v2.0

Ringkasan resmi "Yang Baru" di game untuk v1.4, v1.4.1, v1.4.2, dan v2.0, ditambah catatan dari data gameplay APK. Ringkasan v1.4.2 ada di 14.12; bagian 14.1-14.11 adalah ringkasan v1.4/v1.4.1; rincian v2.0 ada di Bab 17.

### 14.1 Ringkasan dari game

**Fitur baru**
- 4 kerja sampingan baru bareng warga: pel lantai masjid pakai Wipol, cuci baju Ucup pakai Rinso, cuci piring masjid pakai Sunlight, dan laundry wangi Mba Giska pakai Molto.
- Aplikasi DANA dan neobank di HP: top up DANA gratis, saldo DANA+ yang bertambah tiap hari, dan DANA CICIL 0% untuk biaya rumah sakit, belanja grosir, atau pembeli yang mau nyicil.
- Naik Haji Plus di Wishlist (mulai Level 6): ikuti perjalanan haji Pak Misran selama 25 hari. Ramadan, Lebaran, dan 17 Agustus kini datang setiap tahun.
- Lemari baju baru: piala mingguan untuk warung teratas, baju batik Mega Mendung, Kemeja Discord, dan baju event Juragan Emas.
- Mancing baru dari mata Pak Misran dengan 6 ikan baru, termasuk ikan legendaris bercahaya Ikan Mustika Naga. Ngojol juga baru: 3 lajur, hindari kendaraan, dan kumpulkan koin tip.
- Preman minta uang keamanan? Sekarang Pak Misran bisa melawan lewat duel 3 ronde. Grup Warga RT juga bisa dibalas, dan ada Kotak Pesan baru di HP.

**Lebih baik**
- Tampilan baru: jendela, mini-game, papan peringkat, menu jeda, pengaturan, dan rak warung memakai kartu biru berpita. Musik dan efek suara juga baru.

**Perbaikan**
- Simpanan lebih aman: ada cadangan kedua, dan warung tidak hilang kalau HP mati saat menyimpan. Kalender Hadiah ikut saat Pindah HP, dan banyak perbaikan kecil lainnya.

Versi terpasang: `com.neopawstudio.warunglife` versionName **1.4.2**, versionCode **64** (12 Desember 2026). Build sebelumnya yang jadi dasar wiki ini: v1.4.1 (versionCode 60).

Catatan: layar **Yang Baru** di game punya entri sendiri untuk **1.4.2** (daftarnya di 14.12). Poin-poin 1.4 di atas tetap berlaku di 1.4.2.

### 14.2 DANA & Neobank

Dua aplikasi baru di HP Pak Misran:

| Aplikasi | Fungsi |
|---|---|
| **DANA** | Saldo DANA, isi saldo (top up) dari neobank gratis tanpa biaya admin, tarik ke neobank, dan **DANA+** (saldo yang bertambah tiap hari). |
| **Neobank (Tabungan NOW)** | Tempat uang warung + tabungan. Kirim uang ke Agus, bayar sewa, dan setor tarik DANA. |

- **DANA CICIL 0%**: cicilan tanpa bunga untuk biaya rumah sakit, belanja grosir Haji Maman, dan pembeli yang mau nyicil barang. Dipotong otomatis tiap **2 minggu**: saldo DANA dulu, kurangnya dari neobank/uang warung. Yang telat dipotong paling banyak **setengah saldo tiap pagi**.
- **QRIS**: sekitar 1 dari 3 pelanggan bayar pakai scan QR; uangnya masuk saldo DANA. Biaya layanan **Rp500/hari**. Kelebihan: peluang tip +10%, tidak kena uang palsu.
- Top-up DANA sekarang **Rp50.000** (dulu e-wallet Rp10.000), untung Rp2.000, peluang dipesan 1. ID barangnya tetap `danda` supaya simpanan lama aman. Menu isi saldo DANA menyediakan pilihan **Rp50.000 / Rp100.000 / Rp500.000** (`DANA_PILIHAN_NOMINAL`).
- Nama lama **"Neo Bank"** diganti **"Neobank"** di v1.4.1; simpanan lama tetap aman (`NAMA_LAMA_NEOBANK`).

**Angka pasti dari kode (dibongkar dari APK v1.4.1):**

| Hal | Nilai |
|---|---|
| Bunga DANA+ | **0,08%-0,12% per hari** (mulai 0,1%; bergeser pelan +/-0,004% tiap hari; game sendiri menyebut penambahannya hanya simulasi) |
| Batas saldo yang ditumbuhkan | **Rp50.000.000** (kelebihannya tidak berbunga) |
| Pencairan DANA+ | Cair sebagian, modal ikut dipotong proporsional, jadi untung tetap terhitung benar |
| Limit DANA CICIL | **Rp500.000 + Rp100.000 x (level-1)**, maksimal **Rp2.000.000** |
| Tenor DANA CICIL | **4 angsuran**, jatuh tempo tiap **14 hari**; minimal belanja grosir **Rp50.000** |
| Telat cicilan | Sisa ditandai telat; tiap pagi dipotong otomatis **paling banyak setengah** dari (uang laci + saldo DANA) |
| Riwayat DANA | 40 entri terakhir |
| Tidak bisa DANA CICIL | Petani, tukang, semua varian Nenek (Nini Onah, Nini Eha, Nini Cucu), Haji Maman (krem), Kang Wawan (pemuda kuning), dan Kang Oding (sales jamu), pembeli lain bisa |

### 14.3 Naik Haji Plus (endgame baru)

- Terbuka di **Wishlist** HP mulai **Level Warung 6**. Harga di Wishlist **Rp250.000.000**.
- Ikuti perjalanan haji Pak Misran **25 hari**: asrama haji, Madinah (Nabawi, Raudhah, Quba), miqat Bir Ali, umrah (tawaf, sa'i, tahallul), Masjidil Haram, Arafah, Muzdalifah, Mina, Idul Adha, tawaf ifadah, tawaf wada', lalu pulang.
- **Pak Misran menabung 70% dulu (Rp175.000.000)**; begitu uang mencapai angka itu di Level 6 ke atas, **Agus datang menanggung 30% sisanya (Rp75.000.000)**. Jadi yang dibayar Pak Misran Rp175.000.000, bukan Rp75.000.000. (Koreksi: `HAJI_PERSEN_AGUS = 0.7` adalah porsi yang **harus ditabung pemain**; `bantuan_agus_haji() = harga - harga x 0,7` = Rp75.000.000.)
- Setelah pulang: warga memanggil **Pak Haji Misran**, dan **baju koko putih** terbuka di lemari baju kamar.
- Ramadan, Lebaran, 17 Agustus, malam tahun baru, dan tahun baru kini datang **setiap tahun** (bukan sekali di bab awal), jadi perjalanan panjang tetap punya hari besar.

### 14.4 Lemari Baju & Kostum

Dekati lemari di kamar, lalu ketuk **Lemari baju**. Ada tombol **Lihat Piala** juga di lemari yang sama. Daftar lengkap kostum, cara membukanya, dan gambar tiap baju ada di halaman **15. Lemari Baju & Kostum**; gambar piala ada di **13. Papan Peringkat**.

### 14.5 Teman, Chat & Adu Laris Online

**Teman & Chat**
- Tambah teman lewat **Kode teman** 6 huruf/angka. Bisa kirim permintaan, hapus teman, dan blokir (blokir = tidak berteman lagi dan tidak bisa saling kirim pesan).
- Ada daftar teman, jendela chat, dan penanda pesan belum dibaca. Kalau daftar teman penuh, permintaan baru ditolak. Batas teman bawaan **100 orang** (`Temanmu (x/100)`).
- Chat punya **8 stiker** dan **4 alasan lapor** (kata kasar, menipu/jualan mencurigakan, minta data pribadi, lainnya). Teman yang dilaporkan bisa diblokir. Chat hanya memakai kalimat siap pakai (tidak bisa mengetik bebas).

**Adu Laris online**
- Duel jualan **1 menit** melawan warung pemain asli, bisa dimainkan kapan saja, **10x sehari** (sesudah warung tutup untuk duel resmi).
- **Poin**: menang **+3**, seri **+1**. Latihan tidak dicatat; poin hanya dari duel resmi.
- Riwayat duel tersimpan di HP (lawan, omzet, poin), latihan tidak masuk riwayat.
- Ajakan duel dikirim ke teman; kalau teman sedang sibuk/Adu Laris/offline, game memberi tahu dan kapan bisa diajak lagi. Ajakan menunggu **7 detik** untuk tersambung, lawan punya **10 detik** untuk menjawab (sisa waktu balasan diperpanjang 5 detik), dan jeda ajak-ulang diatur server (ditampilkan dalam menit).
- Duel resmi: **40 pembeli**, tip **Rp100/detik**, energi minimal **15%**, berakhir pukul **23.30**, dan kesempatan **10x/hari** direset pukul **00.00 WIB**.
- Papan Adu Laris mingguan, piala di lemari. Warung yang dikeluarkan dari Papan Peringkat tidak bisa ikut duel resmi (latihan tetap boleh).

### 14.6 Grup Wasap & Kotak Pesan

- **Grup Wasap RT** sekarang punya obrolan sendiri: kabar hujan, kerja sampingan pagi, lelucon warga, dan obrolan hari besar (17an, malam tahun baru, tahun baru).
- **37 obrolan grup** (data `obrolan_grup.json`) dari Pak RT, Ucup, Nenek Sumi, Kang Asep, Mba Giska, dan warga lain. Tiap obrolan punya **3 pilihan balasan**; akrab bertambah **+1 sampai +3** sesuai pilihan. Sebagian balasan menaikkan permintaan barang pada jam tertentu, misalnya sachet kopi ramai pukul 07.00-12.00. Ada juga **9 lelucon** warga di luar obrolan.
- Pilihan balasan terbaik biasanya yang menawarkan dagangan warung, bukan yang menjawab seadanya.

Sebagian balasan punya efek langsung ke warung hari itu (sisanya hanya menambah akrab +1 sampai +3). Obrolan yang punya efek:

| Obrolan | Pengirim | Efek pilihan tertentu |
|---|---|---|
| ronda_kopi | Pak RT | Kopi sachet ×2,5 (07.00-12.00) |
| ucup_pr | Ucup | Anak ×2,5 lebih sering (13.00-15.00) |
| hujan_jemuran | Nenek Sumi | Mie rebus ×2,5 (10.00-16.00) |
| pengajian_konsumsi | Pak Slamet | Warung lebih ramai (jeda ×0,75) + minuman ×1,5 (16.00-17.00) |
| mang_ujang_proyek | Mang Ujang | Minuman ×1,5 (11.00-13.30) |
| hasan_bola | Kang Hasan | Minuman ×1,6 (16.00-17.00) |
| bu_yati_resep | Bu Yati | Minyak Segitiga Emas ×2,5 (08.00-12.00) |
| ningsih_arisan | Bu Ningsih | Ciki, biskuit, rengginang ×2,0 (14.00-17.00) |
| ucup_layangan | Ucup | Anak ×2,5 lebih sering (13.00-17.00) |
| garam_ikan_asin | Bu Ida | Garam Segitiga Emas ×2,5 (14.00-17.00) |
| garam_dapur_pesantren | Kang Hasan | Garam Segitiga Emas ×3,0 (12.00-14.00) |
| minyak_keruh | Bu Halimah | Minyak Segitiga Emas ×2,5 (08.00-12.00) |
| topup_dana_gratis | Mas Fajar | Top-up DANA ×2,5 (09.00-15.00) |
| granita_habis_kerja | Mang Ujang | Granita Teh Tarik ×3,0 + Granita Cappucino ×1,5 (15.00-17.00) |
- **Warga juga mengobrol saat disapa** (v1.4.1): mulai hari ke-3, peluang **70%** tiap sapaan memicu obrolan tambahan; game mengingat **15 obrolan** dan **6 lelucon** terakhir supaya tidak diulang (`PELUANG_OBROLAN`, `OBROLAN_INGAT`, `LELUCON_INGAT`).
- **Grup Warga RT bisa dibalas** (dulu hanya bisa dibaca), dan ada **Kotak Pesan baru di HP** untuk pesan penting. Kotak Pesan menampung maksimal **20 pesan**, mengambil pesan baru tiap **3 jam** (`JEDA_AMBIL`, `BATAS_PESAN`).
- Notifikasi kerja sampingan hari ini selalu diumumkan lewat grup tiap pagi.

### 14.7 Preman Bisa Dilawan

- Saat palak, preman bisa dilawan lewat **duel 3 ronde** (mini-game ketuk). Menang = tidak setor; kalah = tetap bayar.
- **Cara duel:** preman memunculkan titik pukulan (badan, dua tangan, dua kaki). Ketuk titik itu sebelum lingkarannya habis. Ronde 1/2/3 minta **10/11/12 pukulan**, minimal **8/9/10** harus kena, jeda makin rapat (**0,85 / 0,7 / 0,58 detik**), jendela ketuk makin sempit (**0,13 / 0,12 / 0,105 detik**). Ketukan paling pas (selisih di bawah **0,05 detik**) dapat tanda **PAS**.
- Kamu punya **3 nyawa**. Tiga kali meleset = kalah duel. Menang duel cukup **2 ronde** dari 3.
- **Catatan v2.0:** mini-game duel ketuk di atas diganti **duel tinju** (lihat [17.6](#176-tinju-menggantikan-duel-preman)). Angka-angka duel ketuk di bagian ini adalah versi 1.4.2.
- **Butuh energi minimal 40** untuk melawan. Menang: energi terkuras **separuh**, preman **kapok 14 hari** (`PREMAN_KAPOK_HARI`). Kalah: setor **Rp50.000** (atau seluruh uang kalau kurang) dan preman **nongkrong 120 menit** (`PREMAN_DENDA_KALAH`, `PREMAN_NONGKRONG_KALAH`).
<div class="galeri">
<figure><img src="assets/img/game/preman-duel/preman-diam.webp" alt="Preman diam" loading="lazy" width="139" height="360"><figcaption>Preman diam</figcaption></figure>
<figure><img src="assets/img/game/preman-duel/preman-marah.webp" alt="Preman marah" loading="lazy" width="270" height="360"><figcaption>Preman marah</figcaption></figure>
<figure><img src="assets/img/game/preman-duel/preman-kena.webp" alt="Preman kena pukul" loading="lazy" width="191" height="360"><figcaption>Preman kena pukul</figcaption></figure>
</div>

- Peluang preman datang **naik**: bobot undian 1,5 → **2,6** (kira-kira 10% per hari buka biasa, 7,5% tanggal muda, 12% sebelum arisan, 3,5% kalau punya CCTV).
- CCTV tidak sepenuhnya menahan palak: bobot undiannya dipotong ×0,3, tapi kalau palak terpilih saat kamu punya CCTV, ada peluang 1/3 (`PREMAN_NEKAT_CCTV`) preman tetap nekat datang. Preman nongkrong adalah kejadian terpisah yang juga bisa terjadi sesudah kalah duel (nongkrong 120 menit).

### 14.8 Harga, Ikan & Keseimbangan

- **Harga perlengkapan warung naik 25%** kecuali etalase kaca (sudah berlaku sejak v1.3.1; harga di [9. Daftar Upgrade](#9-daftar-upgrade) sudah angka baru).
- **Harga beli kios dari Pak Haji Rasyid Rp30 juta** (Bab 10).
- **Sewa kios flat** Rp100.000-Rp500.000 per minggu, naik hanya di Level 3, 5, 7, dan 9; kerja sampingan tidak lagi menaikkan sewa. Sewa bisa ditunggak (tanpa denda) atau didenda kalau tidak dibayar.
- **Stok tiap barang maksimal 100** (stok lama di atas 100 tetap aman dan bisa dijual).
- **Utang minimal Rp10.000**, cicilan minimal Rp20.000.
- **Ikan**: 6 ikan baru, harga lele/gabus/baung turun 30%, energi mancing 5%. Detail di [8.2 Harga Ikan](#82-harga-ikan). *(Batas jual Bu Ida Rp300.000/hari yang disebut komentar data tidak ada di skrip; penjualan tanpa plafon.)*
- **Motor**: cicilan tidak langsung disita kalau matel belum sempat menagih karena hujan atau Pak Misran sakit.
- **Mini-game**: bisa dijeda, dan capai skor 2x target = langsung selesai + uang tambahan.

### 14.9 Barang yang Diganti (v1.4)

Nama lama **tetap ditulis** supaya pemain versi lama tidak bingung; yang dipakai sekarang adalah kolom "Sekarang". **ID internal tidak berubah**, jadi simpanan lama tetap aman.

| ID | Dulu | Sekarang (v1.4) | Catatan |
|---|---|---|---|
| `kerupuk` | Kerupuk | **Molto** (sachet) | Brand Unilever, 6 Des 2026 |
| `buku_tulis` | Buku tulis | **Wipol** | Brand Unilever, 6 Des 2026 |
| `sabun` | Sabun mandi | **Sunlight** | Brand Unilever, 6 Des 2026 |
| `deterjen` | Deterjen bubuk | **Rinso** (sachet) | Brand Unilever, 6 Des 2026 |
| `teh_botol` | Teh manis botol | **Granita Teh Tarik** | Harga turun |
| `kopi_susu` | Kopi susu botol | **Granita Cappucino** | Harga turun |
| `minyak_goreng` | Minyak goreng 1 L | **Minyak Segitiga Emas 1L** | Modal naik |
| `kopi_bubuk` | Kopi bubuk → teh celup | **Garam Segitiga Emas** 250 g | Brand, 4 Des 2026 |
| `danda` | Top-up e-wallet Rp10.000 | **Top-up DANA Rp50.000** | Untung tetap Rp2.000 |

Konsekuensi untuk pemain: barang rumah tangga (Molto, Wipol, Sunlight, Rinso, Garam) sekarang jadi barang warung yang **disukai ibu rumah tangga, nenek, santri, dan Mba Giska**, bukan pelajar/anak. Kalau dulu stok kerupuk/buku tulis untuk pelajar, sekarang pelajar hampir tidak membelinya (nilai suka 0).

### 14.10 Tampilan Baru

- Jendela, mini-game, papan peringkat, menu jeda, pengaturan, dan rak warung memakai **kartu biru berpita**.
- Pop up, naik level, hasil misi, dan menu utama bergaya **emas**.
- Musik dan efek suara baru; pengaturan suara dipisah **Musik / Efek Suara / Suara Sekitar**.
- Ikon aplikasi baru (lebih cerah, mengilap, berbayang).
- Panel Misi bisa diketuk untuk melihat lokasi warga (gambar tempat, hari, jam, apakah bisa ditemui sekarang).

### 14.11 Angka Pasti Hasil Bongkar Kode v1.4.1

Bagian ini diambil langsung dari skrip game (`.gdc` yang didekompilasi), jadi angkanya pasti, bukan perkiraan. Sebagian angka sudah ada di bagian lain; di sini dikumpulkan supaya mudah dicek.

**Wishlist**

| Barang | Harga | Syarat level |
|---|---|---|
| Rumah | Rp18.000.000 | 6 |
| Motor | Rp12.000.000 | 3 |
| HP | Rp6.000.000 | 1 |
| Naik Haji Plus | Rp250.000.000 | 6 |

**Energi & waktu**

| Hal | Nilai |
|---|---|
| Energi turun siang | 0,039 per menit game |
| Energi turun malam | 0,099 per menit game |
| Batas lelah | 30 (di bawahnya lambat) |
| Jeda istirahat | 120 detik |
| Tidur / jam batas hari | pukul 26.00 (02.00 dini hari) |
| Sholat | 10 menit game |
| Angkot ke Pasar | 30 menit, Rp2.000 |
| Jalan kaki | 90 menit; motor 15 menit |

**Adu Laris**

| Hal | Nilai |
|---|---|
| Durasi | 60 detik |
| Kesempatan | 10x/hari, reset 00.00 WIB |
| Pembeli per duel | 40 |
| Tip | Rp100/detik |
| Energi minimal | 15% |
| Jam terakhir duel resmi | 23.30 |
| Poin | menang +3, seri +1 |
| Batas omzet wajar | Rp1.250.000 (di atas itu dianggap tidak wajar) |
| Piala | emas top 100, perak top 10.000, perunggu top 100.000, mingguan Senin-Minggu |

**Ekonomi warung**

| Hal | Nilai |
|---|---|
| Harga jual maksimal | 130% harga normal (di atas itu pembeli makin sering menolak) |
| Diskon promo | 10% / 15% / 20% |
| Potongan harga upgrade dari iklan | maksimal 60% |
| Kios turun harga per batas | 6%, maksimal 60% |
| Bensin eceran | Rp12.000 (isi penuh tangki = 10) |
| Biaya tertabrak | Rp100.000 |
| Biaya pingsan | Rp20.000 |
| Kiriman warga | tiap 5 hari |
| Promosi ramai | +20% pembeli selama 2 hari, jeda 2 hari |
| Stok menipis (peringatan) | 5 |
| Preman paling sebentar nongkrong | 40 menit, walau warga sudah membantu mengusirnya |
| Tas per kotak | 15 barang sejenis (v1.4.1; dulu 10) |
| Plafon Ngojol per malam | Rp120.000-Rp160.000 (Jumat x2), maks 8 order |
| Tip hitung kembalian | maks Rp12.000 |
| Tip bungkus rapi | maks Rp10.000 |
| Tip tebak langganan | maks Rp15.000 |
| Tip Cek QRIS | maks Rp15.000 |
| Bonus akrab peran | kurir & Haji Doni: +5%/tingkat di atas Baru kenal |

**Biaya kesulitan (kalau main mode ini)**

| Mode | Biaya harian | Batas hari minus |
|---|---|---|
| Casual | Rp10.000 | 3 |
| Hard | Rp20.000 | 1 |

**Kalender Hadiah (persis dari kode)**

- Absen harian **Rp15.000**.
- Hadiah besar: hari 4 Rp100.000 · 8 Rp150.000 · 12 Rp200.000 · 16 Rp250.000 · 20 Rp300.000 · 24 Rp350.000 · **26 Tanpa Iklan 1 hari** · 28 Rp400.000 · 30 baju Kaos & sarung.
- Kalau hadiahnya sudah dimiliki: hari **26** diganti **Rp100.000**, hari **30** diganti **Rp500.000** (`UANG_PENGGANTI_IKLAN`, `UANG_PENGGANTI_BAJU`). Siklus kalender 30 hari.

**Server & akun (bukan angka gameplay, tapi berguna saat lapor bug)**

- Data online lewat Supabase `vfeihrxdwynivqcksxwl.supabase.co` (RPC `rest/v1/rpc/`, realtime WebSocket untuk Teman & duel).
- Cek versi: `neopawstudio.github.io/versi.json`; papan publik: `papan.neopawstudio.com/papan.json`.
- Kode build Android **64**, iOS **62**.
- Verifikasi pembelian (Tanpa Iklan/Dukungan) lewat edge function `verifikasi-pembelian`; kode promo & kode pendukung juga diverifikasi server.

### 14.12 Ringkasan v1.4.2

Ringkasan resmi dari layar **Yang Baru** di game (versi terpasang **1.4.2**, build Android 64):

**Baru**
- **Mancing bisa dari jam 05.00 sampai 22.00** (dulu 06.00-20.00). Pukul 05.00-06.15 langit masih fajar. Detailnya di [10. Panduan Mini-Game](#10-panduan-mini-game).
- **Agus ikut jaga warung pukul 09.00-13.00**, juga saat Pak Misran jalan-jalan, lengkap dengan hitung mundur jam jaganya. Detailnya di bab 1.
- **Pilihan cara bayar** untuk banyak tagihan (lihat bawah).
- **Bayar kios bisa memakai semua sumber uang**: saldo gabungan neobank, cadangan/QRIS, dan DANA+.
- **Kotak Pesan bisa berisi hadiah** dari Tim NeoPaw Studio, ketuk **Klaim**, hadiah langsung masuk (lihat bawah).

**Lebih baik**
- Untung jualan kembali seperti versi 1.3.
- **Ngojol layar penuh**, kamera lebih tinggi, memakai **joystick** dan **tuas REM** (detail di bab 10).
- Kertas pesanan selalu di tengah antara rak kiri dan kanan dengan tulisan lebih besar; pesanan yang banyak dibagi dua kolom.
- **Molto kembali pagi** (07.00-09.00), **hari Jumat ada 4 kerja sampingan**, dan harga grosir banyak barang lebih murah (modal 26 barang turun, lihat bab 8).
- Grup RT punya tombol **Kirim obrolan ringan** dengan obrolan-obrolan baru; Granita Teh Tarik dan Cappucino kini beda warna; ulasan pembeli lebih beragam.
- Ukuran game lebih kecil, unduhan lebih cepat (total split sekitar 251 MB, dulu sekitar 324 MB di v1.4.1).

**Perbaikan**
- Adu Laris lawan teman tidak lagi macet di "Menunggu temanmu siap...", dan misi Tol Bu Ida tetap ada sampai pukul 22.00.
- Keyboard kini muncul di Daftar Teman, Pengaturan tidak lagi melebar keluar layar, dan Konter Pulsa tidak menimpa rak.
- Tautkan akun Google lebih jarang macet di HP Xiaomi dan POCO (Android).

#### Pilih cara bayar (neobank, DANA, atau DANA+)

Untuk tagihan-tagihan ini, game sekarang menanyakan dulu mau bayar dari mana: **sewa kios** (bayar, cicil, dan tunggakan), **cicilan dan pelunasan motor**, **DANA CICIL**, **biaya rumah sakit** (penuh atau cicilan), **zakat**, **infak**, **THR Agus**, **belanja HP**, dan kejadian acak yang menagih uang.

- Ada tiga kartu pilihan: **neobank** (uang di laci), **DANA**, dan **DANA+**, masing-masing tertulis saldonya. Kartu yang saldonya kurang tidak bisa dipilih.
- Kalau sendiri-sendiri kurang tetapi total ketiganya cukup, muncul pilihan **Gabungan**: game mengambil gabungan saldo neobank, cadangan/QRIS, dan DANA+.
- Sewa kios dan tagihan otomatis memakai gabungan, jadi tidak perlu khawatir satu saldo kurang.

<div class="galeri">
<figure><img src="assets/img/game/ikon/neobank-logo-teks-putih.webp" alt="Logo neobank" loading="lazy"><figcaption>Neobank</figcaption></figure>
<figure><img src="assets/img/game/ikon/dana-logo-putih.webp" alt="Logo DANA" loading="lazy"><figcaption>DANA</figcaption></figure>
<figure><img src="assets/img/game/ikon/dana-plus-putih.webp" alt="Logo DANA+" loading="lazy"><figcaption>DANA+</figcaption></figure>
</div>

#### Hadiah Kotak Pesan

Pesan di **Kotak Pesan** (aplikasi HP) sekarang bisa berisi hadiah dari **Tim NeoPaw Studio**: uang, saldo DANA, saldo DANA+, energi, baju, atau barang stok.

- Ketuk **Klaim** pada kartu pesan; kalau ada lebih dari satu hadiah yang belum diklaim, ada tombol **Klaim semua hadiah**.
- Berhasilnya muncul kabar "Hadiah sudah masuk!" beserta rinciannya.
- Klaim perlu internet dan hanya berlaku untuk warung yang menerimanya; warung yang baru berjualan kurang dari 3 hari belum bisa klaim.

## 15. Lemari Baju & Kostum

Dekati lemari di kamar, lalu ketuk **Lemari baju**. Di lemari yang sama ada tombol **Lihat Piala** untuk melihat piala mingguan yang sudah kamu dapat (gambarnya di **13. Papan Peringkat**).

**Gambar semua kostum** (sprite asli game v1.4.1; versi "tanpa sandal" tidak ditampilkan):

<div class="galeri">
<figure><img src="assets/img/game/kostum/baju-bawaan.webp" alt="Baju bawaan Pak Misran" loading="lazy" width="420" height="720"><figcaption>Baju bawaan</figcaption></figure>
<figure><img src="assets/img/game/kostum/baju-sarung.webp" alt="Kaos & sarung" loading="lazy" width="420" height="720"><figcaption>Kaos & sarung</figcaption></figure>
<figure><img src="assets/img/game/kostum/baju-koko.webp" alt="Baju koko putih" loading="lazy" width="420" height="720"><figcaption>Baju koko putih</figcaption></figure>
<figure><img src="assets/img/game/kostum/baju-batik.webp" alt="Kemeja batik Mega Mendung" loading="lazy" width="420" height="720"><figcaption>Batik Mega Mendung</figcaption></figure>
<figure><img src="assets/img/game/kostum/baju-discord.webp" alt="Kemeja Discord" loading="lazy" width="420" height="720"><figcaption>Kemeja Discord</figcaption></figure>
<figure><img src="assets/img/game/kostum/baju-juragan.webp" alt="Baju Juragan Emas" loading="lazy" width="420" height="720"><figcaption>Juragan Emas</figcaption></figure>
<figure><img src="assets/img/game/kostum/baju-pantai.webp" alt="Kemeja pantai Pak Misran" width="420" height="720" loading="lazy"><figcaption>Kemeja pantai (v2.0)</figcaption></figure>
</div>

| Kostum | Cara membuka |
|---|---|
| Baju bawaan | Otomatis (bawaan Pak Misran) |
| Kaos & sarung | **Hadiah tester**, untuk pemain yang ikut uji coba sebelum rilis (versi "tanpa sandal" juga ada di rumah) |
| Kemeja batik Mega Mendung | **Layani sejumlah pembeli** (dihitung server mulai update 1.4, bukan dari awal main; perlu internet supaya bertambah). Target bawaan di kode **50.000 pembeli**, tapi angka finalnya dikirim server dan bisa berbeda |
| Kemeja Discord | **Kode promo** dari server Discord NeoPaw Studio → Pengaturan > Kode promo |
| Baju Juragan Emas | **Baju event mingguan**: masuk **Top 10.000** papan mingguan (dari 7 Des 2026; dicek server) |
| Kemeja pantai | **Top 100.000 warung sepanjang 2026**, mulai dikirim ke Kotak Pesan **1 Januari 2027** sesudah peringkat dicek. Ketuk kartunya di lemari untuk membaca info ini (build 68). Sejak build 68 masuk daftar baju hadiah server, bersama Juragan, Batik, dan Discord |
| Baju koko putih | **Sesudah naik haji** |

Catatan:
- Tiap baju punya versi **"tanpa sandal"** untuk Pak Misran di rumah. Berkas aset mengonfirmasi 5 kostum utama: `baju_batik`, `baju_discord`, `baju_juragan`, `baju_koko`, `baju_pantai`, masing-masing + versi `_tanpa_sandal`, plus `baju_sarung` dan `baju_bawaan`. Di mini-game cuci baju (Rinso/Molto) ada sprite pakaian warga: blus polkadot, daster, kardigan, rok, tunik.
- Item yang belum terbuka tampil redup dengan ikon gembok dan keterangan syaratnya (mis. **"Hadiah tester"**, **"Top 10.000 mingguan"**, **"Sesudah naik haji"**, **"Anggota Discord"**, **"Top 100.000 di 2026"**). Siluet "?" dengan **"Segera hadir"** hanya dipakai untuk item yang belum punya gambar.
- Koleksi tersimpan di server (`lemari-server`), jadi ikut akun dan tidak hilang saat pindah HP.
- **Piala mingguan**: top 100 = emas, top 10.000 = perak, top 100.000 = perunggu, dihitung **Senin-Minggu**. Piala tampil di lemari piala dan di papan peringkat.

## 16. Change Log

### v2.0 (build 68, 24 Desember 2026)

Diverifikasi dari APK resmi `com.neopawstudio.warunglife` versionName **2.0**, versionCode **68** (iOS 66), terpasang 24 Desember 2026. Rilis susulan kedua di hari yang sama. Versi di dalam game tetap "2.0".

**Fitur baru**
- **Kemeja pantai jelas syaratnya**: kartu di lemari berlabel "Top 100.000 di 2026" (gambar kemeja redup + ikon gembok, bukan lagi "Segera hadir"); kalau diketuk muncul info bahwa kemeja ini hadiah untuk 100.000 warung teratas sepanjang 2026 dan mulai dikirim ke Kotak Pesan **1 Januari 2027** sesudah peringkat dicek. Sejak build 68 `pantai` masuk daftar baju hadiah server (bersama Juragan, Batik, Discord).
- **Pintu warung tutup**: saat pintu ditutup, karakter dan efek di depan pintu tidak lagi terpotong oleh objek latar versi pintu terbuka, baik di dalam warung maupun saat dilihat dari jalan (peta kedalaman warung versi tutup). Gambar warung tutupnya sendiri sudah ada sejak sebelumnya.

**Perubahan**
- **Cerita Bravy diperjelas**: Bravy adalah anak buah YB; sejak Marapthon season 3 selesai kerjaannya sepi lalu ia mulai malak ke warung-warung (dulu disebut anak Pak Lurah). Kesempatan kedua juga menyebut ia menunggu kerjaan ramai lagi sambil mengangkut barang di pasar. Syarat, pilihan, dan hadiah tidak berubah.
- **Rincian biaya harian**: kartu "Profit bersih hari ini" menampilkan baris "Biaya harian Rp..." kalau ada biaya harian; teks di aplikasi Kalender menyebut "(listrik, iuran, perlengkapan)" dan menghitung biaya dasar + biaya harian upgrade.
- **Peta dan tabrakan**: 198 poligon tabrakan baru ditambahkan di 15 area (warung, masjid, rumah, kamar, kamar baru, sawah, pasar, puskesmas, puskesmas dalam, toserba, toserba dalam, angkringan, alun-alun, SD, pesantren), terbanyak di alun-alun (90). Spanduk atap pendukung di peta warung (tulisan "Terima kasih, Warung ...") digeser ke kanan bawah dan sedikit diperkecil; titik muncul kanan alun-alun digeser sedikit.
- **Tampilan HUD**: label DANA/QRIS sekarang menyesuaikan tata letak atas saat muncul/hilang; lencana peringkat turun supaya tidak menimpanya.
- **Terjemahan Inggris**: 13 teks baru ditambahkan untuk perubahan di atas (tidak ada teks lama yang diubah).

### v2.0 (build 67, 24 Desember 2026)

Diverifikasi dari APK resmi `com.neopawstudio.warunglife` versionName **2.0**, versionCode **67** (iOS 65), terpasang 24 Desember 2026 19.37 WIB. Rilis susulan di hari yang sama. Base APK identik dengan build 65 kecuali nomor build (versionCode 65 menjadi 67); semua perubahan ada di assetpack (naik sekitar 2,6 MB). Versi di dalam game tetap tertulis "2.0".

**Fitur baru**
- **Rekap 2026**: tombol di menu utama (sebelah Yang Baru) dan di layar Peringkat Warung (kanan atas, kecuali saat duel/latihan). Isinya nama warung, umur warung, omzet total, jumlah hutang lunas, jumlah pembeli, dan ajakan "Kalau warungmu, sudah sejauh mana?". Gambar 1080x1350 disimpan sebagai `rekap_warung_2026.png` lalu dibagikan; popup dalam game 690x650 dengan tombol "Bagikan rekapku".
  - Syarat muncul: sudah melayani minimal 1 pembeli dan tanggal masih sebelum 16 Januari 2027.
  - Kalau warung dibuat 8 Desember 2026 sampai sebelum 1 Januari 2027, umur ditulis "N Desember / warung pertama kali buka"; di luar itu "Hari ke-N / umur warung".
- **8 gaya rak** lewat Atur Rak, tab "Gaya rak": Kaca Bening (bawaan), Solid, Tanpa Rak, Kotak Kecil, Papan Kayu, Rak Kayu, Anyaman Bambu, Etalase Kaca. Kartu pilihan 4 kolom. Gaya hanya mengubah tampilan saat berjualan, panel saat jalan-jalan tetap sama. Kaca Bening otomatis buram kalau RAM HP di bawah 7 GB.
- **Baju koko putih untuk bapak**: model 3D baru (pakai sandal dan tanpa sandal), dipakai bapak saat wisuda Fadil dan sesudah naik haji; potret cerita ikut.
- **Layar Yang Baru 2.0** dirombak jadi 7 kotak gambar (Tampilan Baru, Map Baru, NPC Baru, Story Baru, Fitur Baru, Rekap 2026, Gaya Rak) dengan tombol "Oke, ayo jualan!". Kotak Rekap 2026 disembunyikan setelah 16 Januari 2027.
- **Hadiah foto profil**: panel "BONUS GRATIS!" Rp100.000 dan tombol "Pakai & ambil bonus" untuk pemain yang belum pernah memilih foto.
- **Konfirmasi baru**: "Keluar warung untuk narik ojek?" di aplikasi ojol dan konfirmasi "Isi bensin motor".
- **Lampu bulan saat sholat tahajud**: gambar bulan di jendela kamar (lama dan baru) plus partikel debu lembut.

**Perubahan**
- **Doa Malam Ini dirombak**: tampilan baru (kolom kanan 540 px, judul "Doa malam ini", kartu 64 px, label "Sekali pakai", tulisan "Aamiin, ya rabbal alamin."), tiap doa punya nama pendek. Angka berubah: peluang "nasib" 0,5 menjadi 0,2; efek "ramai" 1,05 menjadi 1,25; pengali "sehat" 0,75 menjadi 0,6. Doa "Negeri baik-baik saja" sekarang membuat semua warga lebih ramah (+25 keakraban) selama 3 hari. Doa "Utang dibayar" memberi tip acak Rp1.000/Rp2.000/Rp3.000 kalau utang dilunasi di hari yang sama.
- **Ngojol dan parkir motor**: motor diparkir di depan rumah Pak Misran. Narik ojek bisa dari mana saja asal motor ada di tempat yang sama; kalau beda tempat muncul alasan "Datangi dulu motornya". Ruang dalam (kamar, puskesmas dalam, toserba dalam) dihitung mengikuti tempat luarnya.
- **Bab 9 (Cek Kesehatan Bapak) kembali ke Klinik Sehat Kampung**: nama penerima, balasan pelunasan, kontak "klinik" (ikon "K"), dan foto cerita tidak lagi memakai Puskesmas Sukamaju/dr. Ferry.
- **Jadwal warga**: dokter beli di toserba Minggu sepanjang hari plus Senin/Rabu/Kamis 12.00-14.00; kasir toserba dan tukang parkir libur saat toserba libur; Pak Galeh Minggu 14.00-24.00; Suster Wati libur Sabtu. Dokter punya jeda 1 hari antar-kunjungan.
- **Peta**: papan nama warung diperbesar, zebra cross dipindah, parkiran motor pindah ke depan rumah Pak Misran, pedagang pasar dipisah, alun-alun lebih lebar pandangannya (800 menjadi 900) dan kamera diangkat, titik muncul baru untuk puskesmas/toserba, layar TV kamar disesuaikan.
- **Minigame**: Bersih-bersih dapat gelembung, tanda centang dan kilau, hitungan "Sisa noda: N", noda lebih pekat; sajadah diganti versi baru. Molto memakai gambar bunga. Ikan legendaris yang tidak memenuhi syarat langsung kabur saat kail dilempar. Sunlight overlay lebih tebal (0,45 menjadi 0,72). Panah akrab jadi lencana "Makin akrab!" plus peringkat.
- **Toserba**: total belanja dihitung dari jumlah pembelian, bukan selisih uang awal.
- **Jual pasar**: teks pasar tutup berubah dari jam 7 malam menjadi jam 9 malam.
- **Tampilan**: kotak pesan warung pindah ke area kiri dock, tombol Atur Rak masuk dock, huruf papan nama warung lebih besar, TV cuaca lebih jelas, papan peringkat dan papan online dirapikan, lengan Salim dan pose pukul Iseng Kampung diperbaiki.
- **TV kamar**: bingkai dan ketajaman layar TV dirapikan.

**Perbaikan**
- Matel hanya menandai hari penagihan setelah Pak Misran memilih bayar atau motor disita, jadi matel tidak hilang kalau dialog ditutup.
- Iklan klakson kendaraan tetap berbunyi saat mau menyeberang walau belum pernah tertabrak; peringatan AWAS tetap muncul setelah pernah tertabrak.
- Kewajiban ronda dicek setelah jam kumpul ronda; tidur tidak dobel saat sedang istirahat.
- Cerita warga: biaya pilihan baru dipotong setelah dialog selesai; warga yang sedang membawa barang melepas barangnya setelah misi selesai; NPC tidak muncul di jam malam untuk event.
- Motor: naik motor tidak bisa dobel; bayangan motor muncul di peta; label jadwal Minggu menulis "Hari Minggu depan" kalau hari ini Minggu.
- Foto profil, login harian, papan nama, dan beberapa teks kecil dirapikan.

### v2.0 (build 65, 24 Desember 2026)

Diverifikasi dari APK resmi `com.neopawstudio.warunglife` versionName **2.0**, versionCode **65** (iOS 63), terpasang 24 Desember 2026 10.50 WIB. Ini rilis resmi pertama 2.0. Ukuran assetpack naik dari sekitar 172 MB (1.4.2) ke sekitar 230 MB (+57,8 MB). Base APK 14,18 MB.

**Fitur baru**
- **Tempat baru**: Puskesmas (bisa masuk), Toserba Cianjur (buka 07.00-22.00, libur Senin & Rabu), Angkringan Pecel Ayam (buka 16.00-24.00, libur Jumat), dan alun-alun.
- **Warga baru**: dr. Ferry, Suster Wati, Teh Aat (kasir toserba), penjaga angkringan, Mang Jaja (tukang parkir), Pak Galeh (guru SD), Bravy, Fariz, dan matel leasing.
- **Cerita warga sampai Level 10**: 9 event baru, termasuk Bravy Minta Maaf, Dokter Push Rank, Matahari dan Bulan, Parkir Gratis, puisi Pak Galeh, Surat untuk Bumi, Sambal Ibu, dan Selisih Lima Puluh Ribu.
- **Toserba**: belanja kardusan (diskon 3-10% sesuai jumlah, dus Rinso promo 30%), alat pancing (Joran Fiber/Karbon/Juragan), umpan (cacing, pelet, udang emas), dan akuarium Rp200.000 untuk 10 ikan di kamar.
- **Sawah sendiri** di Wishlist: Rp150.000.000, panen tiap 7 hari Rp1.800.000-2.200.000.
- **Vitamin dr. Ferry**: Rp35.000, energi turun 15% lebih lambat selama 7 hari (terbuka setelah event Dokter Push Rank).
- **Duel tinju** menggantikan duel preman lama: tangkis lalu balas, menang 2 dari 3 ronde.
- **Atur Rak**: tukar posisi barang di rak yang sama; **3 gaya warna rak** (biru, hitam, coklat) dan HUD bergaya kaca.
- **Bangku panjang**: pelanggan dan Pak Misran bisa duduk.
- **Hadiah Harian kalender kedua** (30 hari): hadiah uang, umpan, barang, vitamin, bebas iklan, dan bingkai Warung Rajin di hari ke-30.
- **Malam tahun baru di alun-alun**: kumpul 21.00, hitung mundur, kembang api.
- **Iseng kampung**: bedug, kentongan, petik mangga, saung, dan NPC belanja ke Toserba.
- **Pengingat HP**: notifikasi saat warung lama tidak dibuka (hari ke-7, 14, 21, 30, 45 jam 19.30); bisa dimatikan di Pengaturan.
- **Jajan angkringan**: es teh Rp5.000, es jeruk Rp7.000, pecel lele Rp18.000, pecel ayam Rp22.000.
- **Foto profil**: 9 tokoh baru, termasuk dr. Ferry, Bravy, Suster Wati, Pak Galeh, Mang Jaja, dan Neo si kucing.

**Perubahan**
- **Cerita tamat ditulis ulang**: Agus pulang sendiri naik mobil, tidak lagi ikut ibu membawa rantang; "Gaji Pertama Agus" menjadi "Hasil Kerja Agus".
- **Modal awal**: etalase kaca menjadi **etalase kayu Rp500.000**.
- **Upgrade berganti nama/model**: Etalase kayu (model 3D dihilangkan), QRIS Soundbox DANA, bangku panjang, TV meja.
- **Simpanan lama yang tertimpa** bisa dibuka lagi dari Load Save.
- **DANA+** dipakai otomatis kalau saldo lain kurang.
- **Peta dan latar digambar ulang**: semua area punya 4 suasana (siang, malam, basah, malam basah); warung bisa ditutup dari menu dan Pak Misran keluar lewat pintu.
- **Musik dan suara baru**: 6 lagu latar siang, musik malam, ambience baru, dan suara baru di seluruh game; logo baru.
- **Kotak pesan HP** dan pengelompokan chat Wasap (penting/Agus dulu); aplikasi DANA bisa ketik nominal bebas.
- **Hujan**: suara hujan ikut ambience; Wipol laku saat habis hujan.

**Perbaikan**
- Berbagai perbaikan kecil pada tampilan, peta, dan alur cerita; ukuran game diklaim lebih kecil (assetpack justru naik karena 101 latar 3D baru).

### Ringkasan Fitur & Perubahan v1.4.2

**Fitur baru**
- **Agus jaga warung 09.00-13.00**: pulang kampung ikut melayani pembeli otomatis, juga saat Pak Misran keluar; ada hitung mundur jam jaganya, maksimal 70 pembeli sehari (detail di bab 1).
- **Pilih cara bayar**: neobank, DANA, atau DANA+ untuk sewa, cicilan motor, DANA CICIL, rumah sakit, zakat, infak, THR, dan belanja HP; bayar kios bisa memakai semua sumber uang (detail di 14.12).
- **Kotak Pesan berisi hadiah** dari Tim NeoPaw Studio: ketuk Klaim, hadiah langsung masuk.
- **Mancing 05.00-22.00** (dulu 06.00-20.00).

**Perubahan**
- **Ngojol**: joystick + tuas REM, layar penuh, kamera lebih tinggi.
- **Molto kembali pagi** (07.00-09.00); **Jumat 4 kerja sampingan**; modal 26 barang turun, harga jual Granita Teh Tarik dan Cappucino Rp3.000 → Rp2.000 (daftar lengkap di bab 8).
- Grup RT: tombol **Kirim obrolan ringan**; kertas pesanan di tengah dan dua kolom; ukuran game lebih kecil (sekitar 251 MB).

**Perbaikan**
- Adu Laris lawan teman tidak macet; misi Tol Bu Ida tetap ada sampai 22.00; keyboard Daftar Teman, Pengaturan, Konter Pulsa, dan tautan Google di Xiaomi/POCO diperbaiki.

### v1.4.2 (build 64, 12 Desember 2026)

Diverifikasi dari APK resmi `com.neopawstudio.warunglife` versionName **1.4.2**, versionCode **64** (iOS 62), terpasang 12 Desember 2026. Selisih dengan v1.4.1: cara bayar multi-saldo, Agus jaga pagi, ngojol joystick + REM + layar penuh, jam mancing 05.00-22.00, hadiah Kotak Pesan, modal 26 barang turun, Molto pagi, dan Jumat 4 kerja sampingan. Ukuran total split turun dari sekitar 324 MB ke sekitar 251 MB.

### Ringkasan Fitur & Perubahan v1.4.1

**Fitur baru**
- **DANA & neobank** di HP: top up DANA gratis, **DANA+** bertambah tiap hari, **DANA CICIL 0%** (rumah sakit, grosir Haji Maman, pembeli nyicil).
- **Naik Haji Plus** di Wishlist mulai Level 6: harga Rp250.000.000, perjalanan haji 25 hari; **pemain menabung 70% (Rp175.000.000)**, lalu **Agus menanggung 30% (Rp75.000.000)**. (Versi lama wiki salah tulis 30%; lihat koreksi di 14.3.)
- **Lemari baju**: piala mingguan, batik Mega Mendung (layani pembeli), Kemeja Discord (kode promo), Juragan Emas (event), koko putih (sesudah haji), kaos & sarung (hadiah tester).
- **4 kerja sampingan brand**: Wipol, Rinso, Sunlight, Molto (upah +Rp5.000 dari kerja biasa).
- **Mancing**: 6 ikan baru termasuk **Mustika Naga** (Rp250.000, 18.00-20.00, maks 1/hari).
- **Ngojol**: 3 lajur, hindari kendaraan, koin tip.
- **Teman & Chat**: kode teman 6 karakter; **Adu Laris online** 1 menit, 10x sehari, menang +3 poin seri +1.
- **Grup Wasap** bisa dibalas, **Kotak Pesan** baru di HP.
- **Preman bisa dilawan** duel 3 ronde; peluang palak naik (bobot 1,5 → 2,6).

**Keseimbangan**
- Mancing: energi per lempar 3% → **5%**; harga lele/gabus/baung **-30%**. (Catatan: batas jual Bu Ida Rp300.000/hari tidak ada di skrip v1.4.1.)
- Barang diganti brand Unilever (lihat [14.9](#149-barang-yang-diganti-v14)); DANA top-up Rp50.000.
- Utang minimal Rp10.000, cicilan minimal Rp20.000; stok maksimal 100; harga kios Rp30 juta.

**Perbaikan**
- Simpanan cadangan kedua, aman kalau HP mati saat menyimpan; Kalender Hadiah ikut Pindah HP.
- Mini-game baru: pel masjid Wipol, kucek baju Rinso, cuci piring Sunlight, laundry Molto.
- Tampilan kartu biru berpita, gaya emas untuk pop up/menu, musik & efek suara baru.

### v1.4.1 (build 60, 9 Desember 2026)

Diverifikasi dari APK `com.neopawstudio.warunglife` versionName **1.4.1**, versionCode **60**, terpasang 9 Desember 2026 (versi sebelumnya di perangkat: v1.0 `id.tanggaltua.game`). Sejak v1.4 game memakai **Godot 3D** penuh (bukan lagi web/Capacitor): seluruh data gameplay ada di `data/*.json` dalam asset pack `split_assetPackInstallTime.apk`.

- **Perbaikan v1.4.1**: layar TV di kamar baru (rumah upgrade) memakai masker terpisah supaya tidak "mati"; tombol kode (Pindah HP, kode promo, ganti nama) selalu bisa diketik; neobank tidak melebar keluar layar; perbaikan game keluar sendiri di beberapa HP.
- **Perubahan diam-diam v1.4.1** (tidak tertulis di layar "Yang Baru", ketahuan dari kode): Tas **10 → 15 barang per kotak**; plafon Ngojol **Rp75.000-100.000 → Rp120.000-160.000** per malam, maks **8 order**; tip mini-game naik (**kembalian Rp12.000, bungkus Rp10.000, langganan & QRIS Rp15.000**); **bonus akrab peran** kurir & Haji Doni 5%/tingkat; **obrolan warga** 70% sejak hari ke-3; "Neo Bank" → **"Neobank"**; preman dilawan butuh energi **40**, menang kapok **14 hari** + energi separuh, kalah setor **Rp50.000**; bonus mancing 10 ikan = **Rp3.000**; kalender hari 26/30 diganti uang Rp100.000/Rp500.000 kalau hadiah sudah dimiliki. Catatan: batas jual ikan Rp300.000/hari di komentar data **tidak ada di skrip**, jadi dihapus dari klaim.
- **Berkas baru**: `obrolan_grup.json` (grup Wasap), 14 skrip baru (adegan_haji, lemari_piala, teman_ajak/chat/duel/online, kotak_pesan, bar_ruas, pita_ll, gaya_ll, teks_loading, awan_gelut, langsung).
- **Aset baru**: 463 berkas, termasuk 6 kostum di `assets/ui/lemari/`, model `karakter_bapak_sarung`, tekstur baju kotor/bersih untuk mini-game Rinso & Molto, 186 UI baru, 50 suara, 12 ikon DANA/neobank, 6 ikan baru.

### Ringkasan Fitur & Perubahan v1.3.1

**Panduan bayar lebih jelas**
- Panduan bayar baru untuk QRIS, transfer bank (VA), dan Indomaret / Alfamart, lengkap dengan tombol cek ulang.
- Menu Pengaturan dapat tombol **Aturan Main**. Peringatan sita uang dan pencabutan Tanpa Iklan punya tombol **Baca Aturan Main**.

**Perubahan kecil**
- Setelah pembayaran lunas, game sekali mengajak ulasan Play Store di Android.
- OjekKampung memberi tip saat skor nyetir minimal 60% dan tarif lebih dari 0.
- Tombol pembelian diberi jeda **3 detik** supaya ketukan ganda tidak membuka dua pembayaran.

**Perbaikan**
- Kartu Tanpa Iklan dan Dukung Kami lebih lebar, daftar belanja tidak tersendat saat data berubah.
- Penanganan shader GPU diperketat, paksaan iklan anti-cheat tidak aktif di iOS.
- Catatan v1.3 di game memangkas kalimat "energi baru mulai berkurang 07.00". Mekanik energi 07.00 tetap ada di kode dan tetap dicatat di wiki.

### v1.3.1 (build 53, Desember 2026)

Diverifikasi dari APK `com.neopawstudio.warunglife` versionName **1.3.1**, versionCode **53**, terpasang 1 Desember 2026. Data gameplay JSON identik dengan v1.3 selain `terjemahan_en.json`, jadi harga, jam, quest, dan cerita tidak berubah. iOS tetap memakai kode build **51**.

**Fitur UI**
- **Panduan bayar** muncul otomatis saat pembayaran Google Play masih tertunda. Pilih **QRIS**, **Transfer bank (VA)**, atau **Indomaret / Alfamart** untuk melihat langkahnya. Ada tombol **Sudah bayar, cek lagi** dan pengecekan ulang selama **6 detik**.
- **Aturan Main** ada di menu Pengaturan, berdampingan dengan Kebijakan Privasi. Kartu hadiah dan peringatan anti-cheat menyediakan tombol **Baca Aturan Main**.
- Ajakan **ulasan Play Store** muncul sekali setelah pembelian lunas di Android, dengan pilihan "Nanti saja" atau "Beri ulasan".

**Perubahan kecil**
- Tip OjekKampung muncul kalau tarif lebih dari 0 dan skor nyetir minimal **60%**. Tip maksimal **Rp5.000**, dibulatkan per **Rp500**.
- Teks `CATATAN["1.3"]` tidak lagi memuat kalimat "energi baru mulai berkurang 07.00". Ini hanya penyuntingan catatan, bukan perubahan mekanik.

**Perbaikan**
- Ketukan ganda pada tombol beli dijeda **3 detik** supaya Google Play tidak menerima dua permintaan.
- Pembaruan HUD, HP, dan panel belanja dijadwalkan supaya tidak tersendat saat banyak data berubah.
- Rentang GPU yang memakai workaround shader dipersempit, dan paksaan iklan anti-cheat tidak aktif di iOS.

### Ringkasan Fitur & Perubahan v1.3

**Fitur baru**
- **Pagi lebih panjang**: Pak Misran bangun 05.00, Pasar buka 05.00, energi baru berkurang 07.00.
- **Sholat tahajud** seminggu sekali pukul 03.00, lalu pilih satu **Doa Malam Ini**.
- **Motor ke Pasar**: gratis, ±15 menit, motor diparkir di depan lapak Bu Ida.
- **Obrolan baru** tetangga dan **Grup Warga RT 05**; titipan roti/jamu diantar lebih cepat.

**Perubahan & keseimbangan**
- **Adu Laris** melawan pemain asli, bisa kapan saja, **10 kali sehari**, musim 1.3 mereset trofi.
- **Kios milik sendiri bisa dibuka lagi** sesudah ditutup sampai 24.00.
- **Papan Peringkat lebih adil**: data tidak wajar / suntik uang dikeluarkan; kode Warung & Pindah HP tersamar.

**Perbaikan**
- Tanpa Iklan dan Dukung Kami lebih andal; saran metode bayar lain kalau ditolak Google Play.
- Kalender Hadiah tidak terkunci, layar hitam sesudah iklan, dan crash di beberapa HP.

### v1.3 (build 52, November 2026)

Diverifikasi dari APK `com.neopawstudio.warunglife` versionName **1.3**, versionCode **52**, terpasang 27 November 2026. Changelog diambil dari `yang_baru.gd` (`CATATAN["1.3"]`) dan dicek silang dengan `game_state.gd`, `jelajah.gd`, `adu_laris.gd`, `papan_online.gd`, serta data `peta.json`/`warga.json`.

**Fitur baru**
- **Pagi lebih panjang**: Pak Misran bangun **05.00**, Pasar ikut buka **05.00**, dan energi baru mulai berkurang **07.00**. Pagi bisa dipakai ke pasar, keliling kampung, atau kerja sampingan.
- **Sholat tahajud**: seminggu sekali Pak Misran bangun pukul **03.00**, sholat di sajadah kamar, lalu memilih satu doa di menu **Doa Malam Ini**.
- **Motor ke Pasar**: naik motor dari samping warung, **gratis, ±15 menit**. Motor diparkir di depan lapak Bu Ida dan bisa dinaiki pulang.
- **Titipan roti dan jamu** yang habis diantar sales lebih cepat.
- **Obrolan lucu baru** dari tetangga dan **Grup Warga RT 05**.

**Lebih baik**
- **Adu Laris** tampil baru bergaya duel melawan **pemain asli**, bisa dimainkan **kapan saja**, **10 kali sehari**.
- **Kios milik sendiri** bisa dibuka lagi sesudah ditutup, sampai pukul **24.00**.
- **Papan Peringkat lebih adil**: warung dengan data tidak wajar atau hasil **jasa suntik uang** dikeluarkan dari papan.
- **Kode Warung** dan **Kode Pindah HP** tampil **tersamar**, aman saat live.

**Perbaikan**
- Tombol **Tanpa Iklan** dan **Dukung Kami** lebih jarang gagal. Kalau pembayaran ditolak Google Play, game menyarankan mencoba metode pembayaran lain.
- **Kalender Hadiah** tidak terkunci lagi.
- **Layar hitam** sesudah menonton iklan diperbaiki.
- Perbaikan game yang keluar sendiri di beberapa HP.

### Ringkasan Fitur & Perubahan v1.2

**Fitur baru**
- **Kalender Hadiah**: absen harian Rp15.000, hadiah besar tiap 4 hari sampai Rp400.000, baju Kaos & sarung di hari ke-30.
- **Kode Warung**: cadangan otomatis tanpa login; pulihkan lewat MULAI > Pulihkan warung lama.
- **ADU LARIS**: duel jualan 1 menit, papan mingguan, dan mode Latihan.
- **Foto profil**, **Papan Juara** kerja sampingan, **Lemari baju** di kamar.
- **Banjir** saat hujan seharian, lengkap dengan tombol Lewati sampai surut.
- **Filter Belanja Online** (Stok di bawah 5 dan Diskon), **buang isi Tas**, **Jeda mini-game**, **pengaturan suara terpisah**, dan **tampilan emas**.

**Ekonomi & keseimbangan**
- Harga upgrade naik **25%** (Etalase kaca tetap); kios Rp30 juta; sewa tetap Rp100.000-Rp500.000 dan hanya naik di Level 3, 5, 7, 9.
- Stok tiap barang maksimal **100**; utang minimal **Rp10.000** (cicil mulai Rp20.000).
- Ikan mahal jauh lebih langka; tip tidak melebihi total belanja.
- Cek QRIS **sekali sehari**; ojek Jumat dua kali lebih banyak; potongan upgrade maksimal **60%**.

### v1.2 (build 49, November 2026)

Diverifikasi dari APK `com.neopawstudio.warunglife` versionName **1.2**, versionCode **49**. APK ditandatangani skema v2+v3.

*Catatan sumber:* `yang_baru.gd` (`CATATAN`) memisahkan sebagian perubahan di bawah ke rilis **v1.1**: sewa tetap Rp100.000-Rp500.000, harga upgrade +25%, kios Rp30 juta, stok maksimal 100, kasbon minimal Rp10.000, ikan langka, Cek QRIS sekali sehari, tanggal emas, suara terpisah, jeda mini-game, filter/Buang Tas, ojek malam 17.00-23.30, dan plafon keringanan 60%. Wiki menggabungkannya di entri v1.2 karena build yang terpasang adalah 49.

**Fitur baru**
- **Kalender Hadiah**: absen sekali sehari dapat Rp15.000. Setiap 4 hari hadiah besar sampai Rp400.000, dan baju **Kaos & sarung** di hari ke-30. Bisa dibuka kapan saja lewat aplikasi **Hadiah** di HP.
- **Kode Warung**: warung otomatis dicadangkan ke server tanpa login. Kodenya ada di menu jeda (ketuk untuk menyalin). Ganti HP atau game terhapus? Tekan **MULAI > Pulihkan warung lama**, lalu ketik kodenya.
- **Cadangan otomatis**: warung tersimpan selama bermain, jadi jualan tidak hilang kalau game tiba-tiba tertutup atau HP mati. Simpanan cloud juga tidak lagi tertinggal diam-diam.
- **Cadangan akun Google HP**: kalau game dihapus lalu dipasang lagi di HP yang sama, game langsung menawarkan **"Warungmu ditemukan!"**.
- **ADU LARIS**: duel jualan 1 menit melawan warung lain di depan warung, sesudah warung tutup. Ada papan Adu Laris mingguan dan mode **Latihan** yang bisa dimainkan kapan saja.
- **Foto profil**: pilih foto tokoh untuk warungmu. Fotonya tampil di papan peringkat dan Adu Laris.
- **Papan Juara mingguan** untuk tiap kerja sampingan, tampil saat diajak kerja. Mini-game tidak lagi berhenti di 2x target, jadi skor bisa setinggi-tingginya.
- **Banjir**: sesekali datang saat hujan seharian. Tidak ada pembeli dan kendaraan, Pak Misran tidak bisa keluar warung, dan ada tombol **Lewati sampai air surut** pukul 17.00.
- **Lemari baju** di kamar: dekati lemari, lalu ketuk **Lemari baju**. Tester uji coba sudah bisa memakai Kaos & sarung; baju lain menyusul.
- **Buang isi Tas**: pilih barangnya, tentukan jumlahnya, lalu ketuk **Buang**.
- **Filter Belanja Online**: **Stok di bawah 5** dan **Diskon**, bisa dipakai bersamaan.
- **Pengaturan suara terpisah**: Musik, Efek Suara, dan Suara Sekitar.
- **Jeda mini-game** lewat tombol Jeda.
- **Tampilan emas** untuk pop up, naik level, hasil misi, dan menu utama; ikon aplikasi HP baru lebih cerah dan berbayang.
- **Tombol konfirmasi uang**: semua tombol yang mengeluarkan uang bertanya dulu (Batal / Ya, bayar).
- **"Pak Misran nyangkut? Pindahkan"** di menu jeda > Pengaturan.

**Perubahan & keseimbangan**
- **Harga perlengkapan warung naik 25%** (Etalase kaca tetap). Harga beli kios dari Pak Haji Rasyid menjadi **Rp30 juta**.
- **Sewa kios tetap dan lebih ringan**: Rp100.000 sampai Rp500.000. Sewa hanya naik di **Level 3, 5, 7, dan 9**, dan Pak Haji Rasyid memberi tahu alasannya. Kerja sampingan tidak lagi membuat sewa naik.
- **Stok tiap barang paling banyak 100**. Stok lama di atas 100 tetap aman dan bisa dijual.
- **Kasbon**: utang paling sedikit **Rp10.000**; baru bisa dicicil kalau **Rp20.000** ke atas.
- **Ikan mahal jauh lebih langka**, dan harga jual yang terlalu mahal lebih sering ditolak pembeli.
- **Tip** tidak lagi lebih besar dari total belanja pembeli.
- **Cek QRIS** muncul **sekali sehari** (sebelumnya 3 kali).
- **OjekKampung**: tarif di kartu order adalah uang yang diterima; order hari itu bisa diambil sampai habis; **Jumat order dua kali lebih banyak**; aplikasi berwarna biru.
- Sesudah kios dibeli, **ojek bisa narik lagi 17.00-23.30**; hari Jumat bisa dari pagi sampai malam.
- Harga kios tidak lagi turun terlalu jauh: keringanannya pelan dan **paling banyak 60%**.
- Potongan harga upgrade dari iklan **paling banyak 60%**.
- **Bayar sewa otomatis memakai saldo QRIS** kalau uang di laci kurang.
- **Belanja Online lebih lega**; saldo QRIS tampil di layar warung dan layar utama HP.
- **Motor cicilan** tidak langsung disita kalau matel belum sempat menagih karena hujan atau Pak Misran sakit.
- **Ikan dan buah** yang sudah didapat tetap masuk Tas walau game tertutup di tengah mini-game.
- Misi di panel kiri bisa diketuk untuk melihat lokasi warga, hari, jam, dan apakah bisa ditemui sekarang.
- Cerita **Takjil Masjid** dan **Agus Pulang** tetap bisa diselesaikan walau tanggalnya lewat; selalu ada pilihan **Nanti dulu** kalau uang belum cukup.
- **Menu lebih jelas**: MULAI hanya untuk pemain baru, sesudah itu cukup LANJUTKAN. Main baru di slot lain lewat Load Save (slot kosong).

**Perbaikan**
- Barang yang dipesan sesudah warung tutup, atau dari HP saat jalan-jalan, tetap diantar kurir.
- Tanpa Iklan lebih andal: bayar QRIS atau transfer saat game tertutup tetap aktif sendiri. Tautkan akun Google tidak macet lagi.
- Game tidak lagi keluar sendiri di beberapa HP (Infinix Note 40 Pro 5G, Redmi Note 14 5G, POCO M7 Pro 5G) dan saat berpindah tempat.
- Panel Misi tidak lagi menutupi Belanja Online; warga tidak membeli dagangannya sendiri; tanda "!" tidak muncul di tempat kosong.
- Panel Stok dengan daftar panjang tidak lagi terpotong di layar HP.
- Mini-game sekarang bisa dijeda.
- Penumpang ojek duduk membonceng dengan benar, termasuk Mang Ujang dan Abah Karta.
- Ajakan bagi sembako Pak RT tidak lagi bilang warung libur kalau kios sudah milik sendiri.
- Simpanan cloud yang lebih lama memberi peringatan supaya warung tidak tertimpa tanpa sengaja.
- Perbaikan kecil teks dan tampilan lainnya.

### v1.0 (build 45, November 2026)

Rilis publik pertama, game keluar dari masa uji coba. Progres pemain lama **tidak direset**.

**Fitur baru**
- **Menu lebih jelas**: MULAI hanya untuk pemain baru, sesudah itu cukup LANJUTKAN. Main baru di slot lain lewat Load Save (slot kosong "+ Main baru di sini"). Slot rusak punya dialog pemulihan sendiri.
- **Kalkulator di HP**: aplikasi baru untuk menghitung kembalian dan belanja (angka sampai 15 digit, ada tombol 00/000 dan persen).
- **Akun di iPhone**: Masuk dengan Apple atau Google; pindahan dari Android cukup masuk dengan akun Google yang sama lalu ambil simpanan dari cloud.
- **Tarik saldo QRIS sebagian**: pilih Rp50.000, Rp100.000, atau semua, lewat Warga Bank.
- **Makan mi rebus**: isi energi baru +30% (20 menit, sekali sehari), terpisah dari ngopi.
- **Warga membalas sapaan**: jawaban sesuai waktu, hujan, atau setelah hujan reda.
- **Penumpang dan barang terlihat di motor OjekKampung**: roda berputar, kendaraan warna-warni, sisa jarak dalam m/km.

**Lebih baik**
- **Libur hanya Jumat** (sebelumnya Senin dan Jumat). Sesudah kios dibeli dari Pak Haji Rasyid, jam buka bebas sampai pukul 24.00 (Kamis 22.00 karena ronda), termasuk hari Jumat.
- **Energi ±20% lebih awet**: turun lebih lambat siang dan malam, lari lebih hemat. Ngopi turun jadi +30% tapi ada tambahan makan mi rebus +30%.
- **Janji ketemu** naik jadi maksimal 3 per hari libur.
- **Sembako Pak RT pindah ke Jumat sore** (16.00-17.00), setelah nasi kotak Jumat berkah.
- **OjekKampung lebih menantang**: plafon malam acak Rp50.000-100.000 per hari, lubang lebih sering dan kadang berpasangan, hewan/batu/bola/genangan dihapus, kendaraan lawan bisa pindah lajur, kecepatan akhir +30%.
- **Cek QRIS lebih mudah**: cukup 4 pembayaran (sebelumnya 7), HP pembeli diperbesar 1,45×, lepas dekat kode langsung memindai, alasan salah ditampilkan.
- **Panen padi**: padi hijau perlahan menguning, minimal 8 rumpun kuning dijamin.
- **Mancing lebih hemat**: energi per lempar turun dari 5% jadi 3%, getaran HP lebih terasa.
- **Tip pelanggan mengikuti total belanja** (kelipatan Rp500, min Rp1.000); pembeli tip membawa pesanan lebih besar dan tidak minta kasbon.
- **Balas budi sewa dibatasi**: patungan maksimal 50% tunggakan, 2 kali seumur simpanan, jeda 60 hari.
- **Belanja Online** mengurutkan barang dari stok tersedikit; peringatan stok menipis mulai dari 5 barang.
- **Keluhan "kemahalan"** bisa dimatikan sehari lewat "Jangan ingatkan lagi hari ini".
- **Proteksi cloud**: simpanan HP yang lebih maju tidak tertimpa simpanan cloud lama; ada kartu perbandingan ★ Lebih jauh.
- **Peringkat di HP** langsung membuka papan lebar. Pilihan penjaga berlabel Season 1 (Level 1-10) dan Season 2 (Level 11-20).

**Perbaikan**
- Sewa tidak tertagih dua kali; sesudah dibayar, cicilan berikutnya langsung untuk minggu depan.
- Kurir yang macet otomatis diterima setelah 12 detik.
- Nota pesanan tidak bergetar/bergeser, barang di bawahnya tetap bisa diklik.
- Rating ditampilkan satu desimal dibulatkan ke bawah, tidak lagi dibulatkan ke atas.
- Animasi bicara Agus diperbaiki; Pak Misran memakai baju putih saat hari wisuda Kang Fadil.

### v0.40 (15 November 2026)

**Fitur baru**
- **OjekKampung**: mini-game mengantar penumpang/barang naik motor setelah warung tutup. Ambil order di aplikasi OjekKampung, antar ke tujuan (Sawah Abah Karta, Terminal, Puskesmas, Toko Haji Maman, Rumah Bu Ida, dll.). Ongkos Rp5.000-35.000 per antaran + tip. Butuh motor sendiri (beli di Wishlist, bisa dicicil). Hujan: ongkos +25%, tapi jalan licin.
- **Save & Akun**: tautkan akun Google, simpanan aman di cloud, cadangan otomatis, pulihkan simpanan lama dari HP. Bonus Rp100.000 sekali per akun.
- **Pembayaran Google Play**: pembayaran dilacak (belum lunas, lunas, dibatalkan), reminder pembayaran yang belum lunas, metode: pulsa, e-wallet, kartu, QRIS, minimarket.
- **Epilog "Tiga tahun kemudian..."**: Pak Misran menyerahkan warung ke Bu Eni, Agus jadi guru TIK SD, Neo sudah tua. Scene sinematik dengan musik pamit.
- **Supporter Badge**: Lencana ★ Pendukung Awal (nama emas di papan peringkat), Gelar ★ Warga Baik Hati (pembeli Tanpa Iklan), Gelar ★ Warga Peduli (platinum untuk dukungan Rp100.000).
- **Inventory 10 per kotak**: Tas kini muat 10 barang sejenis per kotak (ikan, buah, barang grosir). *(v1.4.1: 15 per kotak.)*
- **Bungkus Rapi**: barang bisa diseret lagi (bug fix). Misi yang ditunda selalu muncul sesuai daftar.
- **Cicilan motor**: beli motor bisa dicicil. Matel (debt collector) datang kalau telat bayar, motor bisa disita.

**Perbaikan (bug fix)**
- Tertabrak saat uang menipis tidak lagi langsung membuat warung bangkrut.
- Pak Misran tidak lagi macet di pagar atau depan pintu rumah.
- Papan peringkat besar selalu bisa ditutup.
- Token listrik dan barang di bawah kertas pesanan bisa diklik.
- Jumatan bisa dihentikan dengan joystick, tidak tertabrak kendaraan.
- Titik merah aplikasi HP hilang setelah dibuka. Misi Susu Sekolah dan cerita warga selalu muncul.
- Daftar yang digeser tidak ikut memencet +5.
- Roti & jamu titipan diantar lagi hari itu juga, kurir tidak macet lagi.
- Papan peringkat diperbarui tiap 30 menit. Jempol di atas 1.000 ditulis ringkas (1k).
- Kotak kode Pindah HP, kode promo, dan ganti nama selalu bisa diketik (keyboard muncul).
- Warga Bank tidak lagi melebar keluar layar.
- Daftar misi tidak menampilkan cerita yang tidak kamu pilih.

**Lainnya**
- Pancing bisa sampai pukul 20.00 (sebelumnya 18.30), dengan suasana senja.
- Tampilan baru untuk Pengaturan, Dukung Kami, rak, misi, dan notifikasi.
- NPC baru: Bu Eni (pengganti Pak Misran di warung), Raka (kasir baru), Kang Dedi.
- Barang baru di OjekKampung: Nasi bungkus, Galon air, Paket online, Kue pesanan, Telur 2 kg, Gas melon.

### v0.39 (13 November 2026)

**Fitur baru**

- **Jumat resmi libur warung**: warung tutup, jadi pagi Jumat bebas keliling kampung. Mulai jam 12.30, Pak Misran berangkat sendiri ke Masjid Al-Ikhlas untuk Jumatan.
- **Jumatan dipoles**: jalan otomatis bisa dihentikan dengan joystick, Pak Misran tidak lagi ketabrak kendaraan, dan Jumatan tidak lagi muncul di hari Minggu. Sholat mulai begitu sampai di depan masjid (sebelum 13.00).
- **Pindah HP**: progres bisa dipindah ke HP baru lewat kode transfer. Pembelian "Tanpa Iklan" diperiksa langsung ke toko dan ikut pindah. Kalau belum ikut, buka game sekali di HP lama (versi terbaru, dengan internet) lalu buat kode lagi, atau tekan "Pulihkan Pembelian" kalau memakai akun Google yang sama.
- **Buku Hutang dirombak**: tampil seperti buku catatan asli dengan tulisan tangan tinta warna. Tiap hutang punya tanggal jatuh tempo, tanda "Telat X hari!", tombol "Tagih!", tanda "Lunas ✓", dan hutang hangus kalau warganya pindah rumah ("Pindah rumah, hilang").
- **Grosir "Batal 1"**: belanja grosir di Haji Maman salah pencet? Tekan "Batal 1": barang kembali ke Tas, uang dikembalikan, total belanja grosir dikurangi.
- **Tas terbatas**: ikan dan buah maksimal 5 per kotak. Kalau Tas penuh, ikan lebihan dilepas kembali ke sungai dan buah yang tidak muat tidak terambil. Jual ke Bu Ida di Pasar perlu diketuk dua kali supaya tidak terjual tanpa sengaja.
- **Misi Susu Sekolah**: sekarang baru muncul setelah quest "Hadiah Lomba HUT Sekolah" selesai.

**Perbaikan (bug fix)**

- Token listrik dan barang yang tertutup kertas pesanan sekarang selalu bisa diklik.
- Titik merah aplikasi HP hilang setelah dibuka. Misi Susu Sekolah dan cerita warga yang berjalan selalu muncul.
- Menyentuh daftar yang sedang digeser tidak lagi ikut memencet tombol +5.

**Lainnya (tidak terlihat langsung saat main)**

- Posisi dan hadap NPC di 6 event digeser: Hadiah Lomba HUT Sekolah, Motor Kang Asep, Pangkalan Gas, Susu Sekolah, Rahasia Rudi (tahap 2), dan Dadan Membaca (tahap 2).
- Font baru PatrickHand dipakai untuk tulisan tangan di Buku Hutang.

### v0.38 (versi dasar wiki ini)

Wiki ini pertama kali ditulis untuk versi 0.38, jadi sebagian besar bagian di atas menggambarkan kondisi game saat v0.38, lengkap dengan pembaruan v0.39, v0.40, dan v1.0 yang disebut di halaman ini. Riwayat perubahan lengkap v0.38 terhadap versi sebelumnya tidak bisa direkonstruksi dari file yang tersedia, karena build v0.37 tidak tersedia untuk dibandingkan.
## 17. Rincian Fitur Baru v2.0

Bagian ini ditulis dari APK resmi **v2.0 (build 68, versionCode 68, iOS 66)** yang terpasang 24 Desember 2026. Rilis 2.0 sudah resmi; build 65, 67, dan 68 dirilis di hari yang sama. Inti jualan, harga barang, misi level, dan angka mini-game lama tidak berubah, yang baru adalah tempat, cerita, belanja di Toserba, beberapa perubahan tampilan, dan penyempurnaan di build 67 (lihat 17.14) serta build 68 (lihat 17.15).

### 17.1 Ringkasan resmi dari game

Layar **Yang Baru** di game menulis 8 hal untuk 2.0:

- Peta kampung lebih ramai: jalan-jalan ke puskesmas, alun-alun, angkringan, dan Toserba dengan banyak warga baru.
- Cerita warga baru sampai Level 10, termasuk Pak Galeh dan puisinya, dr. Ferry di puskesmas, dan Bravy yang datang meminta maaf.
- Impian baru di Wishlist: beli sawah sendiri dan nikmati hasil panennya.
- Hadiah Harian punya kalender kedua dengan hadiah baru, termasuk bingkai Warung Rajin di hari ke-30.
- Belanja kardusan di Toserba lebih hemat, dan satu dus Rinso sedang promo 30%.
- Tampilan mini-game dan kerja sampingan dibuat baru, lebih rapi dan lebih nyata.
- Lagu piano baru yang santai, suara baru di seluruh game, dan logo baru.
- Simpanan lama yang tertimpa bisa dibuka lagi dari Load Save, ukuran game lebih kecil, dan banyak perbaikan lainnya.

### 17.2 Tempat dan warga baru

- **Puskesmas** (bisa masuk ke ruang dalam): ada loket dan ranjang pasien. Di sini dr. Ferry dan Suster Wati berjaga.
- **Toserba Cianjur** (bisa masuk ke dalam): buka **07.00-22.00**, libur **Senin dan Rabu**. Di dalamnya ada rak minuman dan kasir.
- **Angkringan Pecel Ayam**: buka **16.00-24.00**, libur **Jumat**. Penjaganya Cak Slamet; bisa jajan di sini (lihat 17.8).
- **Alun-Alun Cianjur**: tempat berkumpul, terutama malam tahun baru (lihat 17.7).
- Semua tempat lama kini juga punya tampilan malam-basah sesudah hujan.

<div class="galeri peta">
<figure><img src="assets/img/game/peta/alun-alun.webp" alt="Alun-Alun Cianjur" width="760" height="365" loading="lazy"><figcaption>Alun-Alun Cianjur</figcaption></figure>
<figure><img src="assets/img/game/peta/angkringan.webp" alt="Angkringan Pecel Ayam" width="760" height="365" loading="lazy"><figcaption>Angkringan Pecel Ayam</figcaption></figure>
<figure><img src="assets/img/game/peta/puskesmas.webp" alt="Puskesmas" width="760" height="365" loading="lazy"><figcaption>Puskesmas</figcaption></figure>
<figure><img src="assets/img/game/peta/toserba.webp" alt="Toserba Cianjur" width="760" height="365" loading="lazy"><figcaption>Toserba Cianjur</figcaption></figure>
</div>

Warga/tokoh baru yang ditemui di jalan: **dr. Ferry**, **Suster Wati** (perawat puskesmas), **Teh Aat** (kasir Toserba), **Cak Slamet** (penjaga angkringan), **Pak Galeh** (guru SD di **SD Negeri Sukamaju**, area sekolah di peta jalan-jalan), dan **Mang Jaja** (tukang parkir Toserba). Ada juga penagih **matel** yang berkaitan dengan cicilan motor. Foto kesembilan tokoh ini juga baru bisa dipilih sebagai foto profil (lihat 17.9).

### 17.3 Belanja di Toserba (dus, tas, joran, umpan, akuarium)

Di dalam Toserba ada tiga tab belanja. Toserba tutup di luar jam di atas; belanja di sini juga bisa dicicil pakai DANA CICIL.

Tab Kardusan: beli barang per dus, lebih murah daripada beli satuan online:

- Isi per dus: permen 50, kerupuk 36, deterjen 36, sachet 40, ciki 40, teh botol 24, kopi susu 24, dan barang dus lain.
- Harga per biji dipotong **3%-10%** dari harga online, makin banyak makin besar potongannya. Dus yang dibeli **promo 30%: deterjen (Rinso)**.
- Barang dus masuk **Tas Dagangan** <img class="ikon" src="assets/img/game/barang/kardus.webp" alt=""> (kapasitas 16 kotak). Tas bisa di-upgrade: Tas Ransel Rp75.000 (+4 kotak), Tas Keranjang Motor Rp175.000 (+4), Tas Jumbo Rp350.000 (+8). Begitu masuk warung, isi dus langsung menjadi stok.
- Syarat: etalase kayu sudah dibeli dulu.

Tab Tas, joran, akuarium: sekali beli, dipakai seterusnya, dibeli berurutan dari atas:

- Joran pancing: <img class="ikon" src="assets/img/game/barang/pancing-1.webp" alt=""> Joran Fiber Rp50.000, <img class="ikon" src="assets/img/game/barang/pancing-2.webp" alt=""> Joran Karbon Rp125.000, <img class="ikon" src="assets/img/game/barang/pancing-3.webp" alt=""> Joran Juragan Rp300.000 (senar makin kuat, waktu menarik ikan lebih lama, berpengaruh di mini-game mancing). Tas juga bisa di-upgrade: <img class="ikon" src="assets/img/game/barang/tas-1.webp" alt=""> Tas Ransel, <img class="ikon" src="assets/img/game/barang/tas-2.webp" alt=""> Tas Keranjang Motor, <img class="ikon" src="assets/img/game/barang/tas-3.webp" alt=""> Tas Jumbo.
- **Akuarium Rp200.000** <img class="ikon" src="assets/img/game/barang/akuarium.webp" alt="">, ditaruh di kamar, muat **10 ikan** dari Tas. Ikan di akuarium **tidak ikut terjual** di Pasar. Akuarium terkunci sampai punya Tanpa Iklan **atau** Hadiah Harian sampai hari ke-30.

Tab Umpan: 1 bungkus isi 10, satu lemparan memakai satu umpan, stok paling banyak 200. Umpan dipasang saat mancing di sawah:

| Umpan | Harga | Efek |
|---|---|---|
| <img class="ikon" src="assets/img/game/barang/umpan-cacing.webp" alt=""> Cacing | Rp1.500 | Ikan lebih cepat datang |
| <img class="ikon" src="assets/img/game/barang/umpan-pelet.webp" alt=""> Pelet Wangi | Rp4.000 | Ikan langka mulai tertarik |
| <img class="ikon" src="assets/img/game/barang/umpan-udang.webp" alt=""> Udang Emas | Rp10.000 | Kesukaan ikan dewa dan Ikan Mustika Naga |

**Angka pasti peluang Umpan (per ikan di zona Jauh, sesudah lemparan pertama):**

| Umpan | Pengali | Tunggu ikan | Ikan Dewa (dasar 0,60%) | Mustika Naga (dasar 0,30%, 18.00-20.00) |
|---|---|---|---|---|
| Tanpa umpan | 1,0x | 100% | 0,60% (~1/167) | 0,30% (~1/333) |
| Cacing (Rp1.500/10) | 1,15x | 0,88x | 0,69% (~1/145) | 0,345% (~1/290) |
| Pelet Wangi (Rp4.000/10) | 1,6x | 0,76x | 0,96% (~1/104) | 0,48% (~1/208) |
| Udang Emas (Rp10.000/10) | 2,5x | 0,65x | 1,50% (~1/67) | 0,75% (~1/133) |

**Angka pasti Joran (tidak menaikkan peluang muncul, hanya waktu ketuk dan kekuatan senar):**

| Joran | Harga | Pengali jendela ketuk | Waktu ketuk Mustika Naga (dasar 0,20 dtk) | Kekuatan senar |
|---|---|---|---|---|
| Joran Bambu (bawaan) | Gratis | 1,0x | 0,20 detik | 1,0x |
| Joran Fiber | Rp50.000 | 1,15x | 0,23 detik | 1,2x |
| Joran Karbon | Rp125.000 | 1,3x | 0,26 detik | 1,45x |
| Joran Juragan | Rp300.000 | 1,5x | 0,30 detik | 1,75x |

### 17.4 Vitamin dr. Ferry

Cerita Dokter Push Rank terbuka mulai **Level Warung minimal 4** dan **hari ke-7**. Pada hari **Minggu pukul 09.00-16.00**, dr. Ferry muncul di warung (duduk numpang Wi-Fi sambil main HP); ajak bicara beliau untuk memulai. Cerita berjalan **3 tahap**, masing-masing hanya pada hari Minggu pukul 09.00-16.00 di warung, jadi selesai kurang lebih dalam 3 hari Minggu. Sesudah cerita selesai, vitamin bisa dibeli dari dr. Ferry di Puskesmas seharga **Rp35.000**. Efeknya: **energi turun 15% lebih lambat selama 7 hari**. Vitamin tidak bisa dibeli lagi selagi efeknya masih bekerja. Ini hanya menekan boros energi karena waktu berjalan dan lari, potongan energi tetap (kerja sampingan, ojek, lemparan pancing) tidak ikut dikurangi.

### 17.5 Sawah milik sendiri (Wishlist baru)

- Harga **Rp150.000.000**, terbuka mulai **Level 6**, di aplikasi Wishlist.
- Sesudah punya sawah, Abah Karta yang menggarapnya: tiap **7 hari** padi dipanen dan hasil **Rp1.800.000-Rp2.200.000** langsung disetor ke Pak Misran.
- Hati-hati lewat sawah: menginjak padi berkali-kali membuat Abah marah dan menurunkan keakraban dengan Abah Karta. Lewatlah di jalan/pematang.

### 17.6 Tinju menggantikan duel preman

Mini-game duel ketuk melawan preman **diganti duel tinju** (melawan Bravy):
Lihat arah pukulan lawan, **geser** ke arah itu untuk menangkis, lalu **ketuk** untuk membalas. Menang **2 dari 3 ronde**. Satu duel 30 detik sungguhan berisi 12 pukulan yang makin lama makin cepat. Cara duel lama ada di 14.7.

Sesudah tiga kali menang melawan preman (dan mencapai Level 6), cerita **Bravy Minta Maaf** bisa muncul: kalau ditolong, reputasi naik, diberi Rp100.000, dan Bravy berhenti memalak, ia bahkan ikut menjaga warung malam hari. Kalau ditolak, ia datang lagi 14 hari kemudian untuk kesempatan kedua. Di build 68 ceritanya diperjelas: Bravy adalah anak buah YB, sejak Marapthon season 3 selesai kerjaannya sepi lalu ia mulai malak ke warung-warung (syarat dan hadiah tidak berubah).
- **CCTV dan preman:** setelah pernah menang duel, selama cerita Bravy Minta Maaf belum muncul, preman yang datang selalu nekat walau warung punya CCTV (CCTV tidak menurunkan peluang dan tetap dimintai uang). Sesudah cerita Bravy dimulai, palak preman berhenti.

### 17.7 Malam tahun baru dan iseng kampung

- **Malam tahun baru di alun-alun:** warga berkumpul mulai pukul 21.00, hitung mundur bersama pukul 00.00, lalu kembang api. Datanglah ke Alun-Alun pada malam tahun baru untuk melihatnya.
- **Iseng di kampung:** saat jalan-jalan ada kejadian kecil yang bisa dilakukan, memukul **bedug** masjid (ditegur Pak Haji Doni karena bedug adalah tanda waktu sholat), memukul **kentongan** (untuk tanda bahaya; ditegur Pak RT), memetik **mangga**, bersantai di **saung**, sampai warga yang belanja masuk Toserba. Tiap jenis terbatas per hari.

### 17.8 Jajan di angkringan, atur rak, dan duduk di bangku

- **Jajan di Angkringan Pecel Ayam** (sekali per jenis per hari): <img class="ikon" src="assets/img/game/barang/jajan-ak-teh.webp" alt=""> es teh manis Rp5.000, <img class="ikon" src="assets/img/game/barang/jajan-ak-jeruk.webp" alt=""> es jeruk Rp7.000, <img class="ikon" src="assets/img/game/barang/jajan-ak-lele.webp" alt=""> pecel lele + nasi Rp18.000, <img class="ikon" src="assets/img/game/barang/jajan-ak-ayam.webp" alt=""> pecel ayam + nasi Rp22.000. Menu jajan lama di warung tidak berubah: <img class="ikon" src="assets/img/game/barang/jajan-gorengan.webp" alt=""> gorengan, <img class="ikon" src="assets/img/game/barang/jajan-teh-manis.webp" alt=""> teh manis, <img class="ikon" src="assets/img/game/barang/jajan-kue.webp" alt=""> kue, <img class="ikon" src="assets/img/game/barang/jajan-lontong.webp" alt=""> lontong sayur, <img class="ikon" src="assets/img/game/barang/jajan-pecel.webp" alt=""> nasi pecel.
- **Atur rak** (tombol baru di dock warung): klik satu barang lalu klik barang lain untuk bertukar tempat, hanya bisa **di rak yang sama**, barang yang masih terkunci belum bisa dipindah. Tab **Gaya rak** berisi 8 pilihan: Kaca Bening (bawaan), Solid, Tanpa Rak, Kotak Kecil, Papan Kayu, Rak Kayu, Anyaman Bambu, dan Etalase Kaca. Gaya hanya mengubah tampilan saat berjualan; panel saat jalan-jalan tetap sama. Kaca Bening otomatis buram kalau RAM HP di bawah 7 GB.
- **Bangku panjang**: pelanggan yang mengantre kini bisa duduk di bangku (model bangku diperbarui), dan Pak Misran juga bisa duduk di bangku.

### 17.9 Hadiah Harian kalender kedua, foto profil, dan bingkai

Hadiah Harian kini punya **kalender kedua 30 hari** di samping kalender pertama. Isinya bergantian: uang Rp25.000-Rp50.000, umpan (cacing/pelet/udang ×5), barang (sachet/mi rebus/teh botol/mi_goreng ×10), vitamin di hari ke-6/13/20/27, bebas iklan di hari ke-14/28, hadiah besar di hari ke-7 (Rp150.000), 21 (Rp300.000), dan 28. Hari ke-30: **bingkai Warung Rajin** untuk foto profil.

Kostum baru **Kemeja pantai** ada di lemari (lihat Bab 15). Sejak build 68 kartunya berlabel **"Top 100.000 di 2026"**; kalau diketuk muncul info: kemeja ini hadiah untuk 100.000 warung teratas sepanjang 2026 dan mulai dikirim ke Kotak Pesan 1 Januari 2027 sesudah peringkatnya dicek. Foto profil juga bertambah 9 tokoh (dr. Ferry, Bravy, Teh Aat, Cak Slamet, Suster Wati, Pak Galeh, Mang Jaja, Haji Doni, Mas Fariz, dan Neo). Bingkai yang bisa dipilih: Polos, Discord, dan Rajin. Pemain yang belum pernah memilih foto mendapat bonus **Rp100.000** lewat panel "BONUS GRATIS!" dan tombol "Pakai & ambil bonus".

### 17.10 Kejadian dan permintaan baru

- **Borongan khusus (25% dari borongan):** Mba Giska memesan 25 deterjen untuk cucian laundry yang menumpuk, Kang Hasan 20 deterjen untuk cuci karpet masjid, Bu RT 30 deterjen untuk kerja bakti cuci selimut.
- **Buku tulis laris habis hujan:** sesudah hujan, buku tulis diburu warga (2,5× lebih laris), dialog permintaannya khusus menyebut lantai becek dan semut masuk rumah.
- **Motor pakai bensin:** sebelum berkendara kini ada pilihan tujuan dan bar bensin; bensin habis bisa beli bensin eceran, dan motor yang mogok bisa didorong pulang (60 menit).
- Cerita warga baru (selain Bravy di 17.6 dan dr. Ferry di 17.4): **Puisi Pak Galeh** (mulai Level 3, hari ke-5; temui Pak Galeh di SD Negeri Sukamaju pukul 08.00-16.00) dan **Surat untuk Bumi** (isi puisi Pak Galeh sendiri; ketemu beliau di SD pada jam yang sama), **Parkir Gratis** (Mang Jaja di Toserba), **Matahari dan Bulan** (obat Nenek Sumi dibantu Suster Wati), **Sambal Ibu** (Level 10), dan **Selisih Lima Puluh Ribu** (Teh Aat menutup selisih kas Toserba dari gajinya). Rincian pilihan dan akibat tiap cerita ada di 17.16.

### 17.11 Energi, mini-game, dan Adu Laris (tetap seperti v1.4.2)

Angka energi dan waktu mini-game **tidak berubah** dari v1.4.2; rinciannya di 10 dan 12. Pengingat pentingnya untuk 2.0:

- Mini-game **tidak memajukan jam game** dari dalam permainannya. Energi dan menit dipotong oleh aktivitasnya sesudah selesai: kerja sampingan (energi tetap 10 + menit kerja 75-180, upah Rp35.000-Rp50.000 menurut level × pengali hasil mini-game 25%-100%, gratis 2× sehari), ojek (energi tetap 10 per order + menit menurut jarak), mancing (5 energi dan 3 menit per lemparan, jam 05.00-22.00), petik buah (0 energi, 20 menit).
- **Adu Laris tidak mengganggu jam permainan:** duel resmi 60 detik itu tidak memotong energi maupun menit, omzetnya tidak masuk kas (hanya trofi menang 3/seri 1), dan kuotanya **10× sehari mengikuti jam nyata (reset tengah malam WIB)**, bukan hari game. Syarat mulai: jam game sebelum 23.30 dan energi minimal 15 (hanya syarat, tidak dipotong). Latihan bebas tanpa kuota.
- Skor 2× target di mini-game memberi bonus Rp3.000 dan permainan dilanjutkan.

### 17.12 Pengingat, HP, dan simpanan

- **Pengingat warung (baru):** bila warung lama tidak dibuka, game bisa mengirim pengingat ke HP pukul **19.30** (sesudah 7/14/21/30/45 hari tidak bermain; teksnya bergilir, termasuk dari Neo). Izin ditanyakan paling banyak 2 kali. Bisa dimatikan kapan saja di Pengaturan.
- Aplikasi DANA kini punya **papan angka** untuk mengetik nominal bebas (selain pilihan nominal cepat), dan DANA+ dipakai otomatis bila saldo lain kurang untuk membayar (ada kabarnya di layar).
- Daftar chat Wasap dikelompokkan (penting/Agus, lalu neobank, lalu lainnya).
- **Simpanan lama yang tertimpa bisa dibuka lagi dari Load Save**, ada peringatan bila simpanan cloud lebih baru dari warung di HP, jadi warung tidak tertimpa tanpa sengaja.
- Etalase menjadi **etalase kayu** (meja sudah ada di gambar latar), upgrade QRIS menjadi **QRIS Soundbox DANA** <img class="ikon" src="assets/img/game/upgrade/soundbox-dana.webp" alt="">, dan TV menjadi TV meja. Harga dan efek ketiganya sama seperti v1.4.2.

### 17.13 Cerita utama yang berubah

- Bab 8 berganti nama dan isi: bukan lagi gaji pertama dari kafe, melainkan **hasil kerja freelance Agus** (lihat Bab 3).
- Adegan tamat berubah: yang turun dari bus hanya Agus (membawa tas ransel dan sekotak oleh-oleh); ibu Agus tidak ikut turun lagi.
- Bab 9 (cek kesehatan Rp1.500.000, Level 9) kembali memakai **Klinik Sehat Kampung** seperti v1.4.2. Di build 65 sempat diganti ke Puskesmas Sukamaju/dr. Ferry, lalu dikembalikan di build 67 (termasuk balasan pelunasan, kontak "klinik" dengan ikon "K", dan foto cerita).
- Musik dan suara baru di seluruh game (termasuk 6 lagu latar siang baru, musik malam, bunyi hujan, kembang api, pintu, bedug, kentongan, dan efek tinju), semua latar punya versi malam-basah, dan logo game diperbarui.

### 17.14 Perubahan build 67 (24 Desember 2026)

Rilis susulan di hari yang sama dengan build 65. Nomor build naik dari 65 ke 67; semua perubahan ada di assetpack.

- **Rekap 2026**: tombol di menu utama (sebelah Yang Baru) dan di kanan atas layar Peringkat Warung (kecuali saat duel/latihan). Isinya nama warung, umur warung, omzet total, jumlah hutang lunas, jumlah pembeli, dan ajakan "Kalau warungmu, sudah sejauh mana?". Tampil kalau sudah melayani minimal 1 pembeli dan tanggal masih sebelum **16 Januari 2027**. Warung yang dibuat 8 Desember 2026 sampai sebelum 1 Januari 2027 ditulis "N Desember / warung pertama kali buka"; di luar itu "Hari ke-N / umur warung". Gambar 1080x1350 disimpan sebagai `rekap_warung_2026.png`, tombol "Bagikan rekapku".
- **Layar Yang Baru 2.0** jadi 7 kotak gambar (Tampilan Baru, Map Baru, NPC Baru, Story Baru, Fitur Baru, Rekap 2026, Gaya Rak) dengan tombol "Oke, ayo jualan!". Kotak Rekap 2026 hilang setelah 16 Januari 2027.
- **Doa Malam Ini dirombak**: judul "Doa malam ini", kartu lebih ringkas, label "Sekali pakai", tulisan "Aamiin, ya rabbal alamin.", tiap doa punya nama pendek. Angka berubah: peluang "nasib" 0,5 menjadi 0,2; efek "ramai" 1,05 menjadi 1,25; pengali "sehat" 0,75 menjadi 0,6. Doa "Negeri baik-baik saja" membuat semua warga lebih ramah (+25 keakraban) selama 3 hari. Doa "Utang dibayar" memberi tip acak Rp1.000/Rp2.000/Rp3.000 kalau utang dilunasi di hari yang sama. Saat sholat tahajud ada cahaya bulan di jendela kamar (lama dan baru) plus partikel debu lembut.
- **Ngojol dan parkir motor**: motor diparkir di depan rumah Pak Misran. Narik ojek bisa dari mana saja asal motor ada di tempat yang sama; kalau beda tempat muncul alasan "Datangi dulu motornya". Ruang dalam (kamar, puskesmas dalam, toserba dalam) dihitung mengikuti tempat luarnya. Aplikasi ojol menanyakan "Keluar warung untuk narik ojek?", dan isi bensin pakai konfirmasi "Isi bensin motor".
- **Baju koko putih untuk bapak**: model 3D baru (pakai sandal dan tanpa sandal), dipakai bapak saat wisuda Fadil dan sesudah naik haji; potret cerita ikut.
- **Jadwal warga**: dr. Ferry beli di Toserba Minggu sepanjang hari plus Senin/Rabu/Kamis 12.00-14.00 (jeda 1 hari antar-kunjungan); Teh Aat dan Mang Jaja libur saat Toserba libur; Pak Galeh Minggu 14.00-24.00; Suster Wati libur Sabtu.
- **Peta dan tampilan**: papan nama warung diperbesar, zebra cross dipindah, parkiran motor pindah ke depan rumah Pak Misran, pedagang pasar dipisah, alun-alun lebih lebar pandangannya (800 menjadi 900) dan kamera diangkat, titik muncul baru untuk puskesmas/toserba, TV kamar lebih tajam, TV cuaca lebih jelas, kotak pesan warung pindah ke kiri dock, tombol Atur Rak masuk dock, papan peringkat dan papan online dirapikan, lengan Salim dan pose pukul Iseng Kampung diperbaiki.
- **Minigame**: Bersih-bersih dapat gelembung, tanda centang dan kilau, hitungan "Sisa noda: N", noda lebih pekat, sajadah versi baru. Molto memakai gambar bunga. Ikan legendaris yang tidak memenuhi syarat langsung kabur saat kail dilempar. Overlay Sunlight lebih tebal (0,45 menjadi 0,72). Panah akrab jadi lencana "Makin akrab!" plus peringkat.
- **Lain-lain**: total belanja Toserba dihitung dari jumlah pembelian; teks pasar tutup berubah dari jam 7 malam menjadi jam 9 malam; iklan klakson kendaraan tetap berbunyi walau belum pernah tertabrak (peringatan AWAS tetap setelah pernah tertabrak); matel baru menandai hari penagihan setelah pilih bayar/sita; biaya pilihan cerita dipotong setelah dialog selesai; kewajiban ronda dicek setelah jam kumpul ronda; lagu latar siang mengecil dari 1,49 MB ke 0,86 MB.

### 17.15 Perubahan build 68 (24 Desember 2026)

Rilis susulan kedua di hari yang sama. Nomor build naik dari 67 ke 68 (iOS 66); base APK hanya beda nomor versi, perubahan ada di assetpack.

- **Kemeja pantai**: syaratnya kini terang, hadiah untuk **100.000 warung teratas sepanjang 2026**, dikirim ke Kotak Pesan mulai **1 Januari 2027** sesudah peringkat dicek. Kartunya di lemari berlabel "Top 100.000 di 2026", gambarnya redup dengan ikon gembok (bukan lagi "Segera hadir"), dan bisa diketuk untuk baca info. `pantai` juga masuk daftar baju hadiah server; model 3D dan gambarnya sudah ada sejak build 67.
- **Pintu warung tutup**: gambar warung saat pintu ditutup sudah ada sejak sebelumnya. Build 68 menambah peta kedalaman (penentu objek yang menutupi karakter) versi tutup untuk warung di dalam dan dari jalan, jadi karakter/efek di depan pintu tidak lagi terpotong oleh objek latar versi pintu terbuka.
- **Cerita Bravy**: Bravy disebut sebagai anak buah YB yang mulai malak karena kerjaannya sepi setelah Marapthon season 3 selesai; dialog kesempatan kedua juga disesuaikan. Syarat dan hadiah tetap.
- **Biaya harian lebih jelas**: kartu profit di warung menampilkan "Biaya harian Rp..." kalau ada; aplikasi Kalender menyebut listrik/iuran/perlengkapan dan menjumlah biaya dasar + biaya harian upgrade.
- **Peta**: 198 poligon tabrakan baru ditambahkan di 15 area (warung, masjid, rumah, kamar, kamar baru, sawah, pasar, puskesmas, puskesmas dalam, toserba, toserba dalam, angkringan, alun-alun, SD, pesantren), terbanyak di alun-alun (90). Spanduk atap pendukung di peta warung (tulisan "Terima kasih, Warung ...") digeser ke kanan bawah dan sedikit diperkecil; titik muncul kanan alun-alun digeser sedikit.
- **HUD**: label DANA/QRIS menyesuaikan tata letak atas saat muncul/hilang; lencana peringkat turun supaya tidak menimpanya.



### 17.16 Percabangan 9 cerita warga baru v2.0

Rincian lengkap pilihan dan cabang 9 cerita warga baru v2.0 ada di halaman Quest Warga, bagian [4.41 Parkir Gratis](#441-parkir-gratis) sampai 4.49 Dokter Push Rank. Ringkasnya, pilihan yang menolong menyelesaikan cerita dengan hasil baik, pilihan yang menolak menutup cerita tanpa perubahan, dan "Nanti saja" menunda sehingga cerita bisa disapa lagi.
