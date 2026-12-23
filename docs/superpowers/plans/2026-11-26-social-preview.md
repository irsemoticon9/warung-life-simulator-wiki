# Social Preview Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tampilkan thumbnail branding + judul yang rapi saat tautan wiki dibagikan ke Threads dan platform lain.

**Architecture:** Satu gambar PNG 1200×630 ditambahkan ke aset statis. Tag Open Graph dan Twitter Card disuntikkan ke `<head>` ke-17 halaman oleh script sekali jalan, memakai judul/deskripsi existing halaman dan URL absolut GitHub Pages. Service worker memasukkan gambar ke precache dan versi cache dinaikkan, lalu perubahan diupload lewat BrowserOS neo.

**Tech Stack:** HTML statis, Node.js `node:test`, Python + Pillow untuk gambar, GitHub Pages, BrowserOS neo.

**Spec:** `docs/superpowers/specs/2026-11-26-social-preview-design.md`

## Global Constraints

- Tanpa backend, database, build tool, atau layanan pihak ketiga.
- URL pada `og:image`, `twitter:image`, dan `og:url` wajib absolut: `https://irsemoticon9.github.io/warung-life-simulator-wiki/...`.
- Gambar wajib PNG tepat 1200×630 px dan memakai satu file bersama untuk semua halaman.
- Versi cache wajib menjadi tepat `warung-wiki-v1.3-20261126`.
- Folder kerja bukan git repository; "commit" berarti upload ke GitHub lewat BrowserOS neo pada Task 5.
- Setiap perubahan HTML/CSS/JS/gambar wajib menaikkan versi cache — sudah dipenuhi oleh Task 3 untuk perubahan ini.

## Review Focus

- Deep link ke halaman selain `index.html`: `og:url` harus absolut dan unik per halaman → test Task 2 langkah 1.
- Scraper hanya membaca `index.html`: semua 17 halaman harus punya tag lengkap → test Task 2 langkah 1.
- Judul mengandung `&` (mis. "Tips & Trik"): nilai atribut harus escaped sebagai `&amp;` → test Task 2 langkah 1.
- Gambar tidak bisa diambil atau ukurannya bukan 1200×630 → test PNG header Task 1 + fetch 200 Task 5.
- Pengunjung lama masih memakai cache v1.2 sehingga gambar baru tidak muncul → test versi dan precache Task 3.

---

### Task 1: Aset gambar preview 1200×630

**Files:**
- Create: `assets/img/og-preview.png`
- Create: `.superpowers/sdd/2026-11-26-social-preview/make-preview.py`
- Test: `tests/pwa-social-preview.test.mjs`

**Interfaces:**
- Consumes: `assets/img/warung-life-logo.png` (referensi logo existing).
- Produces: `assets/img/og-preview.png`, dipakai oleh Task 2 sebagai nilai `og:image`/`twitter:image` dan oleh Task 3 sebagai entri precache.

- [ ] **Step 1: Tulis test gagal untuk gambar**

Buat `tests/pwa-social-preview.test.mjs` berisi konstanta `root` (memakai `fileURLToPath(new URL("../", import.meta.url))`), `baseUrl = "https://irsemoticon9.github.io/warung-life-simulator-wiki/"`, dan daftar `pages` 17 nama file HTML seperti di `tests/pwa-assets.test.mjs`. Tambahkan test:

```js
test("og-preview.png berukuran 1200x630 PNG", () => {
  const buf = readFileSync(join(root, "assets/img/og-preview.png"));
  assert.equal(buf.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(buf.readUInt32BE(16), 1200);
  assert.equal(buf.readUInt32BE(20), 630);
});
```

- [ ] **Step 2: Jalankan test sampai gagal**

Run: `node --test tests/pwa-social-preview.test.mjs`
Expected: FAIL karena file belum ada.

- [ ] **Step 3: Buat script pembuat gambar dan jalankan**

Tulis `.superpowers/sdd/2026-11-26-social-preview/make-preview.py` memakai Pillow: kanvas RGB 1200×630, latar `#161008`, logo `assets/img/warung-life-logo.png` di sisi kiri, teks besar "WARUNG LIFE" + "SIMULATOR WIKI" dan tagline "Panduan quest, barang, dan upgrade" dengan font sistem yang tersedia, kontras terang. Simpan ke `assets/img/og-preview.png`. Jalankan:

Run: `python .superpowers/sdd/2026-11-26-social-preview/make-preview.py`
Expected: file PNG 1200×630 dibuat tanpa error.

- [ ] **Step 4: Jalankan test sampai lulus**

Run: `node --test tests/pwa-social-preview.test.mjs`
Expected: PASS untuk test gambar.

- [ ] **Step 5: Simpan hasil**

Catat PATH lengkap gambar untuk dipakai Task 2 dan Task 3. Belum upload ke GitHub.

### Task 2: Tag Open Graph dan Twitter Card di 17 halaman

**Files:**
- Create: `.superpowers/sdd/2026-11-26-social-preview/inject-meta.mjs`
- Modify: 17 file `*.html` di root (memakai `<title>` dan `<meta name="description">` yang sudah ada)
- Test: `tests/pwa-social-preview.test.mjs`

**Interfaces:**
- Consumes: `assets/img/og-preview.png` dari Task 1; `baseUrl` dan `pages` dari test Task 1.
- Produces: meta tag di semua halaman; tidak ada fungsi/API baru untuk task lain.

- [ ] **Step 1: Tambah test gagal untuk meta tag**

Tambahkan ke `tests/pwa-social-preview.test.mjs`:

```js
const escapeHtml = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const imageUrl = baseUrl + "assets/img/og-preview.png";

test("setiap halaman punya tag Open Graph dan Twitter Card yang absolut", () => {
  for (const page of pages) {
    const html = readFileSync(join(root, page), "utf8");
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title, `${page} tidak punya <title>`);
    const pageUrl = page === "index.html" ? baseUrl : baseUrl + page;
    for (const needle of [
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="Warung Life Simulator Wiki">',
      `<meta property="og:title" content="${escapeHtml(title)}">`,
      `<meta property="og:url" content="${pageUrl}">`,
      `<meta property="og:image" content="${imageUrl}">`,
      '<meta property="og:image:type" content="image/png">',
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta name="twitter:card" content="summary_large_image">',
      `<meta name="twitter:image" content="${imageUrl}">`
    ]) assert.ok(html.includes(needle), `${page} kehilangan ${needle}`);
    assert.ok(html.includes('<meta property="og:description"'), `${page} kehilangan og:description`);
    assert.ok(html.includes('<meta name="twitter:description"'), `${page} kehilangan twitter:description`);
  }
});
```

- [ ] **Step 2: Jalankan test sampai gagal**

Run: `node --test tests/pwa-social-preview.test.mjs`
Expected: FAIL pada assertions meta tag (test gambar tetap PASS).

- [ ] **Step 3: Tulis script penyuntik tag**

Tulis `.superpowers/sdd/2026-11-26-social-preview/inject-meta.mjs`: untuk tiap halaman, baca teks UTF-8, ambil isi `<title>` dan `<meta name="description" ... content="...">`, escape `&`, `"`, `<`, `>` untuk nilai atribut, lalu sisipkan blok meta sebelum `  </head>` memakai gaya indentasi dua spasi dan ganti akhir baris asli (LF/CRLF) tetap dipertahankan. URL halaman = base untuk `index.html`, base + nama file untuk sisanya. Task harus idempoten: menjalankan script dua kali tidak menduplikasi tag (hapus blok lama yang ditandai komentar `<!-- social preview -->` sebelum menyisip).

- [ ] **Step 4: Jalankan script dan test**

Run: `node .superpowers/sdd/2026-11-26-social-preview/inject-meta.mjs` lalu `node --test tests/*.test.mjs`
Expected: script selesai tanpa error; 29 test lulus (27 lama + test gambar + test meta).

- [ ] **Step 5: Jalankan ulang script untuk cek idempoten**

Run: `node .superpowers/sdd/2026-11-26-social-preview/inject-meta.mjs` lalu `node --test tests/*.test.mjs`
Expected: PASS, jumlah tag tidak berlipat.

### Task 3: Precache dan versi service worker

**Files:**
- Modify: `sw.js:3`, `sw.js:5-40`
- Test: `tests/pwa-social-preview.test.mjs`

**Interfaces:**
- Consumes: `assets/img/og-preview.png` dari Task 1.
- Produces: `WIKI_CACHE_VERSION` baru dan entri precache untuk publish Task 5.

- [ ] **Step 1: Tambah test gagal untuk service worker**

```js
test("service worker memuat gambar preview dengan versi cache baru", () => {
  const sw = readFileSync(join(root, "sw.js"), "utf8");
  assert.ok(sw.includes('const WIKI_CACHE_VERSION = "warung-wiki-v1.3-20261126";'));
  assert.ok(sw.includes('"./assets/img/og-preview.png"'));
  assert.ok(sw.includes('key.startsWith("warung-wiki-")'));
});
```

- [ ] **Step 2: Jalankan test sampai gagal**

Run: `node --test tests/pwa-social-preview.test.mjs`
Expected: FAIL pada versi cache.

- [ ] **Step 3: Ubah `sw.js`**

Ubah konstanta menjadi `warung-wiki-v1.3-20261126` dan tambahkan `"./assets/img/og-preview.png"` ke `PRECACHE` setelah entri `assets/img/warung-life-logo.png`. Jangan ubah strategi fetch atau logika cleanup cache.

- [ ] **Step 4: Jalankan seluruh test**

Run: `node --test tests/*.test.mjs`
Expected: 30 test lulus (29 dari Task 2 + 1 baru).

### Task 4: Dokumentasi README

**Files:**
- Modify: `README.md`
- Test: `tests/pwa-readme.test.mjs`

**Interfaces:**
- Consumes: versi cache dari Task 3.
- Produces: tidak ada.

- [ ] **Step 1: Tambah test gagal**

Tambahkan ke `tests/pwa-readme.test.mjs` test yang memastikan README memuat `og-preview.png`, `warung-wiki-v1.3-20261126`, dan `Open Graph`.

- [ ] **Step 2: Jalankan test sampai gagal**

Run: `node --test tests/pwa-readme.test.mjs`
Expected: FAIL.

- [ ] **Step 3: Update README**

Tambah bagian singkat "Preview saat dibagikan" yang menjelaskan file `assets/img/og-preview.png`, tag OG/Twitter di semua halaman, dan kewajiban naikkan versi cache bila gambar berubah.

- [ ] **Step 4: Jalankan seluruh test**

Run: `node --test tests/*.test.mjs`
Expected: 31 test lulus.

### Task 5: Publish dan verifikasi

**Files:**
- Upload: `assets/img/og-preview.png`, 17 file HTML, `sw.js`, `README.md`, `tests/pwa-social-preview.test.mjs`, `tests/pwa-readme.test.mjs`, `.superpowers/sdd/2026-11-26-social-preview/*`, `docs/superpowers/specs/2026-11-26-social-preview-design.md`, `docs/superpowers/plans/2026-11-26-social-preview.md`
- Tidak ada perubahan kode baru.

**Interfaces:**
- Consumes: semua task sebelumnya.
- Produces: perubahan live di `irsemoticon9/warung-life-simulator-wiki` dan GitHub Pages.

- [ ] **Step 1: Cek state lokal terakhir**

Run: `node --test tests/*.test.mjs`
Expected: 31 test lulus.

- [ ] **Step 2: Upload ke GitHub lewat BrowserOS neo**

Buka `https://github.com/irsemoticon9/warung-life-simulator-wiki/upload/main/<folder>` per folder/root, pilih file sesuai daftar di atas, isi commit summary yang deskriptif, commit langsung ke `main`. Tunggu tiap commit selesai sebelum lanjut.

- [ ] **Step 3: Verifikasi GitHub API**

Run (lewat `fetch`): `GET /git/trees/main?recursive=1` dan pastikan semua path yang diupload ada; `GET /commits?per_page=8` dan pastikan commit baru muncul.

Expected: tidak ada path yang hilang.

- [ ] **Step 4: Verifikasi GitHub Pages**

Fetch `https://irsemoticon9.github.io/warung-life-simulator-wiki/`, `/assets/img/og-preview.png`, dan `/sw.js`.

Expected: status 200 untuk ketiganya; HTML mengandung `og:image` dengan URL absolut; `sw.js` mengandung `warung-wiki-v1.3-20261126`.

- [ ] **Step 5: Tutup tab browser task** dan laporkan hasil beserta caveat bahwa preview Threads sungguhan belum teruji tanpa posting manual.
