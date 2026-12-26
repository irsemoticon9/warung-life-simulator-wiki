# Design — Warung Life Simulator Wiki (Fanmade)

Dokumen arah desain situs. Ditulis 10 Des 2026 mengikuti rebrand cerah
(mockup opsi 3 yang dipilih pemilik). Berkas ini sumber kebenaran arah
visual; `assets/css/style.css` adalah implementasinya.

## Bacaan desain

Situs dokumentasi permainan untuk pemain Indonesia, mayoritas membaca
di HP sambil memainkan game. Bahasa visualnya sehari-hari warung:
krem hangat, navy dan biru royal dari logo, kuning stiker harga. Bukan
bahasa SaaS.
Dial: **ENERGY 2 / RHYTHM 1 / MOTION 1** — sambutan jelas tapi tenang,
ritme seragam yang disengaja untuk situs referensi, gerak hanya
transisi halaman dan hover seperlunya.

## Keputusan dan alasannya

- **Tema terang (cerah) adalah default.** Pemain membuka wiki di sela
  bermain di siang hari; krem dan navy langsung senada dengan logo resmi
  game dan thumbnail sosial medianya. Tema gelap tetap tersedia lewat
  tombol tema, sebagai varian biru malam yang senada, bukan cokelat lama.
- **Palet (tone logo, 26 Des 2026):** krem `#fff6e3` sebagai latar,
  navy `#0a2a66` untuk header, biru royal `#0f4db5` untuk kepala tabel
  dan aksen penting, kuning `#ffc61a` untuk pil aktif dan penanda versi,
  oranye `#f26b1d`/`#b84f0d` untuk aksen tipis dan kode. Satu aksen utama
  per tema; warna status (hijau/merah) hanya untuk hasil terima/tolak dan
  papan peringkat. Mode gelap memakai navy dalam `#07162e` dengan aksen
  biru terang `#8fb8ff` dan kuning `#ffc61a`.
- **Tipografi:** Space Grotesk untuk judul dan angka (karakter geometris
  yang dekat dengan logo game), DM Sans untuk isi (mudah dibaca panjang).
  Ukuran lantai label chrome 10-11px; isi panduan 14px.
- **Galeri polaroid:** bingkai putih miring tipis meniru foto yang
  ditempel pemilik warung; rekaman layar game memang foto, jadi bingkai
  foto terasa jujur. Kemiringan dimatikan di HP kecil dan reduced-motion.
- **Dialog tetap grid nama/ucapan**, bukan gelembung chat. Dialog quest
  bisa puluhan baris; kolom nama yang lurus jauh lebih cepat dipindai.
- **Sidebar dipertahankan** (bukan navbar atas): 19 halaman panduan
  yang saling dirujuk, berpindah bab harus satu ketukan dari mana pun.
  Ikon emoji nav diganti titik penanda karena emoji sistem tampil beda
  antar HP dan paling kecil di sidebar.
- **Bayangan keras tipis** hanya di kartu statistik dan kartu navigasi
  Beranda, sebagai penanda "bisa ditekan" ala stiker harga. Komponen
  lain datar.
- **Aksesibilitas adalah lantai, bukan poles:** kontras teks kecil
  minimal AA di kedua tema, target sentuh 44px untuk kontrol baris
  utama, fokus keyboard terlihat di semua kontrol, reduced-motion
  memperlambat indikator loading alih-alih mematikannya.

## Verifikasi visual

Terakhir diperiksa manual: screenshot desktop 1280px dan mobile 390px
(Beranda terang, Lemari Baju, Daftar Harga) setelah rebrand.

## Fase layout (10 Des 2026, mockup 3)

Pemilik memilih mockup cerah, lalu menyetujui fase layout-nya: header
atas hijau dengan navigasi horizontal yang bisa digeser di HP,
menggantikan sidebar. Isi panduan dan dialog tidak berubah bentuknya.
Alasannya: mockup 3 memang dirancang sebagai header penuh, dan versi
lebangnya (sidebar + kulit cerah) terasa setengah hati setelah
dibandingkan. Batas adaptasi yang disengaja: dialog tetap grid
nama/ucapan (gelembung chat kalah enak untuk dialog puluhan baris)
dan rail "Di halaman ini" tetap ada untuk halaman panjang.

## Revisi navigasi (10 Des 2026)

Percobaan nav satu baris yang digeser gagal di desktop maupun HP:
17 halaman tidak muat, dan geseran horizontal tidak terdiscover.
Navigasi sekarang berkelompok: Panduan, Cerita & Warga, Warung,
Main, Versi sebagai dropdown, Papan Peringkat langsung. Di desktop
dropdown terbuka saat diarahkan kursor atau diklik dan bisa ditutup
Esc; di HP semua kelompok tampil sebagai daftar di panel menu yang
dibuka tombol hamburger di header. Search tetap di topbar.

## Revisi tone (26 Des 2026)

Layout, tipografi, dan komponen tidak berubah. Hanya token warna yang
diganti mengikuti logo resmi game: header navy, aksen biru royal, pil
aktif dan penanda versi kuning, garis aksen oranye, latar tetap krem.
Versi gelap ikut disesuaikan ke navy malam. `theme-color` halaman dan
`manifest.json` memakai navy header, sedangkan `background_color`
memakai krem.
