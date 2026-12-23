# Desain: Thumbnail wiki saat dibagikan ke media sosial

Tanggal: 2026-11-26
Lokasi: `warung/warung-life-simulator-wiki-main`

## Maksud dan alasan

Pemilik wiki sering membagikan tautan panduan ke Threads (Meta). Saat tautan ditempel, platform pembaca (Threads, WhatsApp, Facebook, X, Discord, Telegram) mengambil judul, deskripsi, dan gambar dari tag Open Graph / Twitter Card di `<head>`. Wiki saat ini hanya punya `description` dan `theme-color`, sehingga gambar preview diambil sembarangan dari halaman dan tampilannya tidak konsisten. Pemilik ingin thumbnail yang rapi dan jelas sebagai wiki.

## Tujuan

- Tautan wiki menampilkan gambar preview 1200×630 yang berisi branding Warung Life + judul wiki + tagline singkat.
- Tag Open Graph dan Twitter Card lengkap sehingga Threads dan platform lain menampilkan judul, deskripsi, dan gambar yang sama.
- Berlaku untuk 17 halaman wiki, termasuk saat halaman tertentu dibagikan.
- Perubahan tidak merusak PWA yang sudah ada: offline, manifest, dan versi cache tetap konsisten.

## Bukan tujuan

- Mengubah isi panduan, navigasi, atau tampilan halaman wiki.
- Membuat preview berbeda untuk setiap halaman (satu gambar dipakai bersama).
- Menambah backend, build tool, atau layanan pihak ketiga.
- Mengirim/posting ke Threads; hanya menyiapkan tautan agar previewnya bagus saat dibagikan manual.

## Anti-tujuan (yang membuat ini gagal meski technical jalan)

- Gambar preview tidak bisa diakses publik atau URL-nya relatif, sehingga scraper tidak menemukannya.
- Meta tag hanya ditambahkan di `index.html`, jadi halaman lain tetap preview acak.
- Gambar baru tidak masuk precache service worker atau versi cache tidak dinaikkan, sehingga pengunjung lama mendapat versi lama.
- Gambar dibuat terlalu kecil atau penuh teks sampai tidak terbaca pada ukuran thumbnail chat.

## Keadaan sekarang dan batasan

- Wiki adalah 17 file HTML statis yang dideploy dari root ke `https://irsemoticon9.github.io/warung-life-simulator-wiki/`, tanpa build step.
- Setiap `<head>` sudah memuat `theme-color` dan `description`, serta `manifest.json`, tetapi belum ada tag `og:*` atau `twitter:*`.
- Aset existing: `assets/img/warung-life-logo.png`, `assets/img/warung-life-hero.png`, dan ikon PWA di `assets/img/icons/`.
- Folder lokal bukan git repository; publish tetap lewat BrowserOS neo ke `irsemoticon9/warung-life-simulator-wiki`.
- Preview Threads tidak bisa diverifikasi dari mesin ini tanpa posting sungguhan; verifikasi dilakukan lewat pemeriksaan tag, gambar publik, dan (jika memungkinkan) debugger Open Graph.

## Pendekatan yang dipertimbangkan

1. **Gambar preview khusus (dipilih).** Buat satu PNG 1200×630 dengan branding + judul + tagline, lalu tambahkan tag OG/Twitter di semua halaman. Hasil paling konsisten dan sesuai permintaan.
2. **Pakai aset existing.** Cepat, tapi hero/logo tidak dikomposisi untuk rasio 1200×630 dan teks bisa terpotong di thumbnail.
3. **Meta tags saja.** Ringan, tapi gambar tetap diambil dari halaman secara acak.

## Keputusan desain

### Aset gambar

- Tambah `assets/img/og-preview.png`, tepat **1200×630 px**, format PNG.
- Komposisi: latar gelap sesuai tema wiki (`#161008`), logo Warung Life di sisi kiri/atas, judul besar **Warung Life Simulator Wiki**, dan tagline singkat tentang panduan quest, barang, dan upgrade.
- Teks dibuat besar dan kontras supaya masih terbaca saat diperkecil di chat. Tidak menyertakan URL panjang atau QR.
- Cara pembuatan gambar terserah pembuat (boleh memakai aset logo existing sebagai referensi), asal ukuran dan komposisi sesuai di atas.

### Meta tag

- Tambahkan di `<head>` **semua 17 halaman**:
  - `og:type=website`, `og:site_name=Warung Life Simulator Wiki`
  - `og:title` dan `og:description` mengikuti judul/deskripsi halaman masing-masing (jika ada), supaya deep link tetap descriptif.
  - `og:url` absolut ke URL halaman tersebut di GitHub Pages.
  - `og:image` absolut: `https://irsemoticon9.github.io/warung-life-simulator-wiki/assets/img/og-preview.png`
  - `og:image:type=image/png`, `og:image:width=1200`, `og:image:height=630`, `og:image:alt`.
  - `twitter:card=summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image` (URL absolut yang sama).
- URL harus absolut karena scraper tidak menyelesaikan path relatif terhadap halaman.
- Satu gambar dipakai bersama; tidak membuat gambar per halaman.

### PWA dan cache

- Masukkan `assets/img/og-preview.png` ke daftar precache `sw.js`.
- Naikkan `WIKI_CACHE_VERSION` dari `warung-wiki-v1.2-20261126` menjadi `warung-wiki-v1.3-20261126`.
- Perubahan ini tidak mengubah perilaku pop-up install, tombol iOS, atau strategi network-first/cache-first.

### Verifikasi

- Cek otomatis: tambah test Node yang memastikan semua file HTML punya tag wajib dengan URL absolut, gambar ada dan berukuran 1200×630 (dibaca dari header PNG), serta `sw.js` memuat gambar dan versi cache baru.
- Cek manual via `fetch`: `og-preview.png`, `manifest.json`, dan halaman dengan tag baru semuanya 200 di GitHub Pages.
- Cek opsional: masukkan URL ke debugger Open Graph pihak ketiga untuk melihat card; hasilnya boleh gagal kalau layanan itu memblokir, dan itu akan dinyatakan sebagai belum teruji.
- Preview sungguhan di Threads hanya bisa dikonfirmasi dengan membagikan tautan dari akun pemilik; tidak akan diklaim sudah teruji dari mesin ini.

### Publish

- Upload file yang berubah ke repo GitHub yang sama lewat BrowserOS neo, dengan commit per folder agar struktur path tetap benar.
- Setelah commit, verifikasi ulang lewat GitHub API dan URL GitHub Pages sebelum menyatakan selesai.

## Diserahkan ke pembuat

- Detail visual (warna aksen, posisi logo, font) terserah pembuat selama sesuai branding dan terbaca sebagai thumbnail.
- Cara menyuntik tag ke 17 halaman (script sekali jalan atau manual) terserah pembuat, asal semua halaman dapat tag yang sama konsistenya.
