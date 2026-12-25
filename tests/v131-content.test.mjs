import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (path) => readFileSync(join(root, path), "utf8");

const pages = [
  "index.html", "cerita-utama.html", "change-log.html", "daftar-barang.html",
  "daftar-harga-ikan.html", "daftar-harga.html", "daftar-kejadian-acak.html",
  "daftar-npc-pelanggan.html", "daftar-upgrade.html", "epilog.html",
  "kalender.html", "karakter-kasbon.html", "leaderboard.html",
  "lemari-baju.html", "fitur-1-4.html", "panduan-mini-game.html", "quest-level.html", "quest-warga.html",
  "tips-trik.html"
];

function includesAll(text, needles, label) {
  for (const needle of needles) {
    assert.ok(text.includes(needle), `${label} kehilangan: ${needle}`);
  }
}

test("guide.md mendokumentasikan rilis v2.0", () => {
  const guide = read("data/guide.md");
  includesAll(guide, [
    "# Warung Life Simulator Wiki - Fanmade (v2.0)",
    "### v2.0 (build 68, 24 Desember 2026)",
    "### v2.0 (build 67, 24 Desember 2026)",
    "### v2.0 (build 65, 24 Desember 2026)",
    "### v1.4.2 (build 64, 12 Desember 2026)",
    "### v1.4.1 (build 60, 9 Desember 2026)",
    "### v1.3.1 (build 53, Desember 2026)",
    "### v1.3 (build 52, November 2026)"
  ], "guide.md");
  const changelog = guide.slice(guide.indexOf("## 16. Change Log"));
  const versions = [...changelog.matchAll(/^### v\d[^\r\n]*/gm)].map((m) => m[0]);
  assert.equal(versions[0], "### v2.0 (build 68, 24 Desember 2026)");
  assert.equal(versions[1], "### v2.0 (build 67, 24 Desember 2026)");
  assert.equal(versions[2], "### v2.0 (build 65, 24 Desember 2026)");
  assert.equal(versions[3], "### v1.4.2 (build 64, 12 Desember 2026)");
});

test("panduan pembayaran v1.3.1 menjelaskan metode berisiko dan cek ulang", () => {
  const guide = read("data/guide.md");
  includesAll(guide, [
    "QRIS",
    "Transfer bank (VA)",
    "Indomaret / Alfamart",
    "DANA, GoPay, OVO, ShopeePay, pulsa, kartu",
    "Unduh atau screenshot kode QR",
    "Sudah bayar, cek lagi",
    "6 detik",
    "form Bantuan",
    "Google membatalkan"
  ], "panduan pembayaran");
});

test("guide.md mencatat tip ojek v1.3.1 dengan batas yang benar", () => {
  const guide = read("data/guide.md");
  includesAll(guide, [
    "tip maksimal **Rp5.000**",
    "skor nyetir minimal **60%**",
    "dibulatkan per **Rp500**"
  ], "aturan tip ojek");
});

test("changelog v1.3.1 mencatat UI, pembelian, dan penyesuaian teks", () => {
  const guide = read("data/guide.md");
  const start = guide.indexOf("### v1.3.1 (build 53, Desember 2026)");
  const block = guide.slice(
    start,
    guide.indexOf("### Ringkasan Fitur & Perubahan v1.3", start + 1)
  );
  includesAll(block, [
    "Aturan Main",
    "Baca Aturan Main",
    "ulasan Play Store",
    "**3 detik**",
    "energi baru mulai berkurang 07.00"
  ], "blok v1.3.1");
});

test("seluruh halaman HTML memakai versi dan query aset terbaru", () => {
  for (const page of pages) {
    const html = read(page);
    includesAll(html, [
      "Guide v2.0",
      "VERSION 2.0",
      "Update v2.0",
      "assets/js/app.js?v=89",
      "assets/css/style.css?v=66",
      "favicon.png?v=42",
      "warung-life-logo.png?v=42",
      "assets/img/game/peta/peta-desa.webp",
      "og-preview.png?v=136"
    ], page);
    assert.ok(!html.includes("v1.3.1.1"), `${page} masih punya versi dobel`);
  }
});

test("app.js memetakan judul soft navigation ke v2.0", () => {
  const app = read("assets/js/app.js");
  for (const title of [
    "Warung Life Simulator Wiki: Panduan v2.0",
    "Warung Life Simulator Wiki: Quest Warga v2.0",
    "Warung Life Simulator Wiki: Change Log v2.0"
  ]) assert.ok(app.includes(title), `judul belum ada: ${title}`);
  assert.ok(app.includes("if (first) { details.open = true; first = false; }"), "blok changelog pertama tidak dibuka");
});

test("cache PWA dan README memakai versi v2.0", () => {
  includesAll(read("sw.js"), ['const WIKI_CACHE_VERSION = "warung-wiki-v2.0-20261225h"'], "sw.js");
  includesAll(read("README.md"), ["warung-wiki-v2.0-20261225h"], "README.md");
});

test("tabel perbandingan harga Online, Pasar, dan Toserba konsisten dengan 8.11", () => {
  const guide = read("data/guide.md");
  const start = guide.indexOf("### 8.12 Perbandingan Harga Online, Pasar, dan Toserba");
  assert.ok(start > -1, "bagian 8.12 hilang");
  const block = guide.slice(start, guide.indexOf("## 9. Daftar Upgrade", start));
  const rows = block.split(/\r?\n/).filter((line) => /^\| .+ \|$/.test(line) && !line.startsWith("| Barang ") && !line.startsWith("|---"));
  assert.equal(rows.length, 28);
  for (const row of [
    "| Permen | Rp100 | Rp50-Rp150 | Rp90 | Rp4.500 (isi 50) |",
    "| Molto | Rp350 | Rp300-Rp400 | Rp320-Rp330 | Rp11.520-Rp11.880 (isi 36) |",
    "| Rinso | Rp800 | Rp700-Rp950 | Rp560 | Rp20.160 (isi 36) |",
    "| Minyak Segitiga Emas 1L | Rp18.750 | Rp15.900-Rp22.500 | Rp18.100-Rp18.150 | Rp217.200-Rp217.800 (isi 12) |"
  ]) assert.ok(block.includes(row), `baris tabel salah: ${row}`);
  const toserba = guide.slice(guide.indexOf("### 8.11 Harga Dus Toserba"), start);
  assert.ok(toserba.includes("| Molto | 36 | Rp350 | Rp11.520-Rp11.880 | 3%-8% |"));
  assert.ok(!toserba.includes("| Roti |"), "Roti tidak dijual di Toserba");
  assert.ok(!toserba.includes("| Jamu kunyit asam |"), "Jamu tidak dijual di Toserba");
});
