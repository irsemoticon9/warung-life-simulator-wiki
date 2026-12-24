import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const guide = readFileSync(fileURLToPath(new URL("../data/guide.md", import.meta.url)), "utf8");

test("guide memuat bagian 17.16 percabangan 9 cerita warga baru v2.0", () => {
  assert.ok(guide.includes("### 17.16 Percabangan 9 cerita warga baru v2.0"));
  for (const title of [
    "Parkir Gratis",
    "Matahari dan Bulan",
    "Selisih Lima Puluh Ribu",
    "Sambal Ibu",
    "Puisi Pak Galeh",
    "Surat untuk Bumi",
    "Bravy Minta Maaf",
    "Bravy Datang Lagi",
    "Dokter Push Rank"
  ]) {
    assert.ok(guide.includes(`#### ${title}`), `subbagian ${title} hilang`);
  }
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
