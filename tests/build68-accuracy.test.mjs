import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (f) => readFileSync(join(root, f), "utf8");
const readBuild = (f) => readFileSync(`C:/Users/IRSE/Documents/Default Project/tanggaltua/v2.0-build68/extracted-full/${f}`, "utf8");
const guide = read("data/guide.md");
const css = read("assets/css/style.css");
const schedule = guide.slice(guide.indexOf("### Jam Operasional Tempat"), guide.indexOf("### Motor ke Pasar"));

test("Susu Sekolah membedakan kutipan hari libur lama dari aturan Jumat saat ini", () => {
  const block = guide.slice(guide.indexOf("### 4.21 Susu Sekolah"), guide.indexOf("### 4.22"));
  assert.match(block, /Senin\/Jumat/);
  assert.match(block, /Kutipan aturan lama/i);
  assert.match(block, /hari libur warung hanya Jumat/i);
  assert.match(block, /Catatan v1\.0: hari libur warung kini hanya Jumat/i);
});

test("peluang palak dan pencurian menjelaskan faktor situasional build 68", () => {
  const events = guide.slice(guide.indexOf("**Catatan undian:**"), guide.indexOf("### Detail kejadian"));
  assert.match(events, /bobot palak preman.*2\.6/i);
  assert.match(events, /0,78.*bobot/i);
  assert.match(events, /tidak berlaku universal/i);
  assert.match(events, /peluang dasar.*8%/i);
  assert.ok(events.includes("faktor pengali 0,25"));
  assert.match(events, /2% sebelum faktor situasional/);
  assert.match(events, /penjagaan Bravy dan faktor sial/i);
  const profile = readBuild("scripts/game_state.gd");
  assert.match(profile, /const PENGALI_CURI_BRAVY: = 0\.25/);
  assert.match(profile, /float\(d\.get\("pengali_cctv", 0\.25\)\) if cctv else 1\.0/);
  assert.match(profile, /PENGALI_CURI_BRAVY if bravy_jaga\(\) else 1\.0/);
  assert.match(profile, /\* pengali_sial\(\)/);
});

test("jumlah foto profil baru konsisten sepuluh tokoh", () => {
  assert.match(guide, /Foto profil.*10 tokoh baru/);
  assert.match(guide, /Foto profil juga bertambah 10 tokoh/);
  assert.match(guide, /dr\. Ferry, Bravy, Teh Aat, Cak Slamet, Suster Wati, Pak Galeh, Mang Jaja, Haji Doni, Mas Fariz, dan Neo/);
  const profileSource = readBuild("scripts/foto_profil.gd");
  assert.equal((profileSource.match(/^\s*\["(?:warga_dokter|warga_preman|warga_kasir_toserba|warga_penjaga_angkringan|warga_suster_puskesmas|warga_pak_galeh|warga_tukang_parkir|warga_haji_doni|fariz|warga_kucing)"/gm) || []).length, 10);
});

test("ringkasan tips tidak mengulang peluang palak sebagai persentase tetap", () => {
  const tips = guide.slice(guide.indexOf("### Tips Preman (v1.4)"), guide.indexOf("### Tips Kerja Brand"));
  assert.match(tips, /bobot tidak sama dengan peluang/i);
  assert.doesNotMatch(guide, /3,5% kalau punya CCTV/);
});

test("jadwal tempat utama konsisten dengan fakta build 68", () => {
  assert.match(schedule, /Warung.*libur Jumat/);
  assert.match(schedule, /Toserba Cianjur \| 07\.00-22\.00 \| Libur Senin & Rabu/);
  assert.match(schedule, /Angkringan Pecel Ayam \| 16\.00-24\.00 \| Libur Jumat/);
  assert.match(schedule, /Sawah \(mancing\) \| 05\.00-22\.00/);
});

test("tabel mobile punya ukuran baca minimum dan gulir horizontal lokal", () => {
  assert.match(css, /\.guide-table-scroll\s*\{[^}]*overflow-x:\s*auto/s);
  assert.match(css, /\.guide-content table\{[^}]*min-width:max-content[^}]*font-size:12px/s);
  assert.match(read("assets/js/app.js"), /wrapGuideTables\(\)/);
});

test("teks muted tema gelap memenuhi rasio kontras minimum 4.5:1", () => {
  const rootTokens = css.match(/:root\{([^}]+)\}/)?.[1];
  assert.ok(rootTokens, "root theme token block exists");
  const token = (name) => rootTokens.match(new RegExp(`${name}:(#[0-9a-fA-F]{6})`))?.[1];
  const fg = token("--muted2");
  const bg = token("--panel");
  assert.ok(fg && bg, "muted and panel tokens exist");
  const lum = (hex) => {
    const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  };
  const [high, low] = [lum(fg), lum(bg)].sort((a, b) => b - a);
  assert.ok((high + 0.05) / (low + 0.05) >= 4.5, `${fg} on ${bg} must reach 4.5:1`);
});
