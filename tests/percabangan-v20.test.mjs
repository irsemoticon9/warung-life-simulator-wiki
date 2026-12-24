import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const guide = readFileSync(fileURLToPath(new URL("../data/guide.md", import.meta.url)), "utf8");

test("guide memuat 9 cerita warga baru v2.0 di halaman Quest Warga", () => {
  assert.ok(guide.includes("### 17.16 Percabangan 9 cerita warga baru v2.0"));
  for (const heading of [
    "### 4.41 Parkir Gratis",
    "### 4.42 Matahari dan Bulan",
    "### 4.43 Selisih Lima Puluh Ribu",
    "### 4.44 Sambal Ibu",
    "### 4.45 Puisi Pak Galeh",
    "### 4.46 Surat untuk Bumi",
    "### 4.47 Bravy Minta Maaf",
    "### 4.48 Bravy Datang Lagi",
    "### 4.49 Dokter Push Rank"
  ]) {
    assert.ok(guide.includes(heading), `subbagian ${heading} hilang`);
  }
  const bab5 = guide.slice(guide.indexOf("## 5. Quest Warga"), guide.indexOf("## 6. Daftar Kejadian Acak"));
  assert.ok(bab5.includes("Cerita warga baru v2.0"), "ringkasan tabel tidak ada di Bab 5");
});

test("cabang penting tiap cerita baru tercatat", () => {
  for (const needle of [
    "Sarankan Suster istirahat",
    "Ajak Ucup menggambar di bungkusnya",
    "Ikat karet kuning dan karet hitam",
    "Catat di Buku Hutang saya",
    "Ambil separuh, sisanya buat Ibu",
    "Jadi pemasok bahan angkringan",
    "Telepon Agus malam ini",
    "Pajang puisi anak-anak di warung",
    "Surat Terbuka Asteroid kepada Bumi",
    "Tetap belum bisa",
    "Tolong dr. Ferry",
    "Diam saja",
    "Tata jalur darurat bersama",
    "Ceritakan ke para pembeli",
    "Jujur ke atasan, saya temani"
  ]) {
    assert.ok(guide.includes(needle), `cabang hilang: ${needle}`);
  }
});

test("halaman Fitur Baru v2.0 hanya menampilkan bagian 17, bukan bagian 14 (v1.4.2)", () => {
  const app = readFileSync(fileURLToPath(new URL("../assets/js/app.js", import.meta.url)), "utf8");
  const line = app.split(/\r?\n/).find((l) => l.includes('"fitur-1-4": (h) =>'));
  assert.ok(line, "PAGE_MATCH fitur-1-4 tidak ditemukan");
  assert.ok(line.includes("^17\\."), "harus mencocokkan bagian 17");
  assert.ok(!line.includes("^14\\."), "tidak boleh mencocokkan bagian 14");
});
