import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (f) => readFileSync(join(root, f), "utf8");
const pages = readdirSync(root).filter((f) => f.endsWith(".html")).sort();

test("jumlah Quest Warga seragam 49 di beranda, deskripsi, dan README", () => {
  assert.ok(read("index.html").includes("<b>Quest Warga</b><small>49 quest warga</small>"));
  assert.ok(!read("index.html").includes("34 quest warga"));
  const quest = read("quest-warga.html");
  assert.equal((quest.match(/49 cerita warga/g) || []).length, 3);
  assert.ok(!quest.includes("41 cerita warga"));
  assert.ok(read("README.md").includes("- Quest Warga (49 cerita)"));
});

test("judul, label breadcrumb, dan h1 halaman isi memakai nama halaman", () => {
  const app = read("assets/js/app.js");
  assert.ok(app.includes('"papan-peringkat": "Warung Life Simulator Wiki: Papan Peringkat v2.0"'));
  assert.ok(app.includes('"fitur-1-4": "Warung Life Simulator Wiki: Fitur Baru v2.0"'));
  assert.ok(app.includes('"epilog": "Epilog: Tiga Tahun Kemudian"'));
  assert.ok(app.includes('"karakter-kasbon": "Karakter Kasbon (Hutang)"'));
  assert.ok(app.includes("guideH1.textContent = PAGE_LABELS[cur]"));
  assert.ok(app.includes("crumb.textContent = PAGE_LABELS[cur] || cur"));
  assert.ok(app.includes('brand.setAttribute("href", isBeranda ? "#top" : "index.html")'));
  const board = read("leaderboard.html");
  assert.ok(board.includes("<title>Warung Life Simulator Wiki: Papan Peringkat v2.0</title>"));
});

test("beranda menyembunyikan artikel kosong dan rail daftar isi", () => {
  const app = read("assets/js/app.js");
  assert.ok(app.includes('const layout = document.querySelector(".content-layout")'));
  assert.ok(app.includes('layout.style.display = isBeranda ? "none" : ""'));
  assert.ok(app.includes('guideLead.style.display = "none"'));
});

test("beranda menautkan 16 kartu termasuk empat halaman yang dulu hilang", () => {
  const home = read("index.html");
  assert.equal((home.match(/class="nav-card"/g) || []).length, 16);
  for (const href of ["epilog.html", "karakter-kasbon.html", "fitur-1-4.html", "lemari-baju.html"]) {
    assert.ok(home.includes(`class="nav-card" href="${href}"`), `kartu ${href} hilang`);
  }
});

test("halaman isi memakai brand ke beranda, tanpa quick-stats, dan app.js v89", () => {
  for (const page of pages) {
    const html = read(page);
    assert.ok(html.includes("assets/js/app.js?v=89"), `${page} belum v89`);
    if (page === "index.html") continue;
    assert.ok(html.includes('class="brand" href="index.html"'), `${page} logo belum ke beranda`);
    assert.ok(!html.includes('class="quick-stats"'), `${page} masih punya quick-stats`);
  }
});

test("halaman lama diarahkan ke bagian Daftar Harga yang tepat", () => {
  assert.ok(read("daftar-barang.html").includes('<meta http-equiv="refresh" content="0; url=daftar-harga.html#81-harga-barang">'));
  assert.ok(read("daftar-harga-ikan.html").includes('<meta http-equiv="refresh" content="0; url=daftar-harga.html#82-harga-ikan">'));
});
