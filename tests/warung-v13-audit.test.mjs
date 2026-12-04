import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (p) => readFileSync(join(root, p), "utf8");

// Halaman yang memang ada dan dipakai. Dua halaman zombie sudah dihapus.
const pages = [
  "index.html", "cerita-utama.html", "change-log.html",
  "daftar-harga.html", "daftar-kejadian-acak.html",
  "daftar-npc-pelanggan.html", "daftar-upgrade.html", "epilog.html",
  "kalender.html", "karakter-kasbon.html", "leaderboard.html",
  "panduan-mini-game.html", "pengaturan.html", "quest-level.html",
  "quest-warga.html", "tips-trik.html"
];

test("halaman zombie daftar-barang dan daftar-harga-ikan sudah dihapus", () => {
  for (const gone of ["daftar-barang.html", "daftar-harga-ikan.html"]) {
    assert.equal(existsSync(join(root, gone)), false, `${gone} masih ada`);
    assert.equal(read("sw.js").includes(`./${gone}`), false, `${gone} masih di precache`);
  }
  for (const file of readdirSync(join(root, "tests"))) {
    if (!file.endsWith(".mjs") || file === "warung-v13-audit.test.mjs") continue;
    const src = readFileSync(join(root, "tests", file), "utf8");
    assert.equal(src.includes("daftar-barang.html"), false, `${file} masih menyebut daftar-barang.html`);
    assert.equal(src.includes("daftar-harga-ikan.html"), false, `${file} masih menyebut daftar-harga-ikan.html`);
  }
});

test("setiap GUIDE_PAGE unik dan terdaftar di app.js", () => {
  const app = read("assets/js/app.js");
  for (const page of pages) {
    const html = read(page);
    const found = [...html.matchAll(/window\.GUIDE_PAGE = "([^"]+)"/g)].map((m) => m[1]);
    assert.ok(found.length >= 1, `${page} tidak punya GUIDE_PAGE`);
    assert.equal(new Set(found).size, found.length, `${page} punya GUIDE_PAGE ganda`);
    for (const key of found) {
      assert.ok(app.includes(`"${key}"`), `${page}: kunci "${key}" tidak ada di app.js`);
    }
  }
});

test("quick-stats menunjuk berkas halaman yang benar-benar ada", () => {
  for (const page of pages) {
    const html = read(page);
    for (const m of html.matchAll(/class="stat-card" href="([^"]+)"/g)) {
      const target = m[1];
      assert.ok(target.endsWith(".html"), `${page}: stat-card "${target}" bukan berkas halaman`);
      assert.ok(existsSync(join(root, target)), `${page}: stat-card "${target}" tidak ada`);
    }
  }
});

test("judul bagian memakai nomor yang cocok dengan induknya", () => {
  const guide = read("data/guide.md");
  const sections = [...guide.matchAll(/^## (\d+)\.\s*(.+)$/gm)].map((m) => ({
    number: m[1], title: m[2], index: m.index
  }));
  for (let i = 0; i < sections.length; i++) {
    const start = sections[i].index;
    const end = i + 1 < sections.length ? sections[i + 1].index : guide.length;
    const block = guide.slice(start, end);
    const subs = [...block.matchAll(/^### (\d+)\.(\d+)\s/gm)].map((m) => m[1]);
    for (const sub of subs) {
      assert.equal(sub, sections[i].number,
        `"${sections[i].number}. ${sections[i].title}" berisi sub-bagian bernomor ${sub}.x`);
    }
  }
});

test("panduan memuat seluruh 39 quest warga", () => {
  const guide = read("data/guide.md");
  const quests = [
    "Ucup Ingin Sekolah", "Beras Abah Karta", "Persiapan Pengajian", "Surat untuk Emak",
    "Layangan Dimas", "Si Neo Hilang", "Hadiah Lomba HUT Sekolah", "Kasbon Bu Ida",
    "Surat dari Cucu", "Program Bantuan Warung", "Snack Rapat Pak Rudi", "Motor Kang Asep Mogok",
    "Istri Kang Dadan Melahirkan", "Perkakas Mang Ujang", "Kitab Kang Fadil",
    "Lampu Kedip Zebra Cross", "Izin Agen Air Galon", "Pangkalan Gas Resmi",
    "Pesanan Arisan Ibu-Ibu", "Ucup Juara Kelas", "Susu Sekolah", "Hama Wereng di Sawah",
    "Laundry Mba Giska", "Loket Token Listrik", "Dimas Masuk SMK", "Freezer Es Krim",
    "Umrah untuk Ibunda", "Agus Pulang", "Takjil Masjid", "Abah Karta Tersesat",
    "Rahasia Pak Rudi", "Wali Wisuda Kang Fadil", "Rahasia Kang Dadan", "Kampung Kita",
    "Dompet Kang Asep", "Ucup dan Sebatang Cokelat", "Agus Ingin Pulang",
    "Minimarket di Ujung Jalan", "Siapa Pegang Kas Kampung?"
  ];
  for (const title of quests) {
    assert.ok(guide.includes(`### 5.`), "penomoran quest warga belum 5.x");
    assert.ok(guide.includes(title), `quest hilang: ${title}`);
  }
  const headings = [...guide.matchAll(/^### 5\.(\d+) /gm)].map((m) => Number(m[1]));
  assert.equal(headings.length, 39, `jumlah quest ${headings.length}, harusnya 39`);
  assert.deepEqual(headings, Array.from({ length: 39 }, (_, i) => i + 1), "nomor quest tidak berurutan");
});

test("quick jump pakai display:none dan anchor berfungsi", () => {
  const js = read("assets/js/app.js");
  const body = js.match(/function showOnlyCurrentSection\(\)[\s\S]*?\n  \}/)?.[0] || "";
  assert.ok(/display = "none"/.test(body), "bagian tidak lagi disembunyikan");
  assert.ok(body.includes('if (cur === "beranda")'), "beranda tidak dikenali");
});

test("halaman Pengaturan mendokumentasikan seluruh menu", () => {
  const guide = read("data/guide.md");
  for (const item of [
    "Kualitas grafik", "Cara melayani", "Hemat baterai", "Data anonim",
    "Kode promo", "Pulihkan pembelian", "Kirim masukan", "Ulangi tutorial",
    "Ganti nama warung", "Bahasa", "Kebijakan privasi", "Aturan Main",
    "Pak Misran nyangkut? Pindahkan"
  ]) {
    assert.ok(guide.includes(item), `Pengaturan: "${item}" belum terdokumentasi`);
  }
  assert.ok(read("pengaturan.html").includes('window.GUIDE_PAGE = "pengaturan"'), "halaman pengaturan belum ada");
});

test("placeholder Kampung Kita sudah diisi", () => {
  const guide = read("data/guide.md");
  assert.equal(guide.includes("Tahap 2 - ? · ?"), false, "placeholder Kampung Kita masih ada");
  assert.ok(guide.includes("Misi: minta tanda tangan seluruh warga"), "tahap 2 tanpa penjelasan");
  assert.ok(guide.includes("14 warga"), "jumlah warga yang ditemui belum dicatat");
});

test("bullet mancing tidak nyasar di Tips Supporter", () => {
  const guide = read("data/guide.md");
  const start = guide.indexOf("### Tips Supporter");
  const end = guide.indexOf("### Belanja Grosir", start);
  assert.ok(start >= 0 && end > start, "bagian Tips Supporter tidak ketemu");
  const block = guide.slice(start, end);
  assert.equal(block.includes("**Mancing**"), false, "bullet mancing masih di Tips Supporter");
});

test("doa sekali pakai memakai label game", () => {
  const guide = read("data/guide.md");
  assert.ok(guide.includes("★ Sekali pakai"), "label ★ Sekali pakai belum dipakai");
  assert.equal(guide.includes("(**sekali**)"), false, "Penulisan lama (**sekali**) masih ada");
});

test("aset gambar in-game tersedia untuk barang, ikan, buah, dan NPC", () => {
  const manifest = JSON.parse(read("assets/img/game/manifest.json"));
  const barang = [
    "mi_goreng", "mi_rebus", "minyak_goreng", "galon", "lpg", "beras", "telur", "ciki",
    "permen", "biskuit", "air_mineral", "teh_botol", "kopi_susu", "soda", "minuman_energi",
    "sachet", "kerupuk", "sayur", "obat", "buku_tulis", "rengginang", "makanan_kucing",
    "gula", "kopi_bubuk", "sabun", "deterjen", "susu_kotak", "es_krim", "kurma", "sirup",
    "roti", "jamu", "danda", "data_2gb", "data_5gb", "data_10gb", "token_listrik"
  ];
  for (const id of barang) assert.ok(manifest.barang.includes(id), `gambar barang ${id} tidak ada`);
  for (const id of ["wader", "mujair", "nila", "lele", "gabus", "baung", "dewa"]) {
    assert.ok(manifest.ikan.includes(id), `gambar ikan ${id} tidak ada`);
  }
  for (const id of ["jambu", "sawo", "mangga", "kelapa", "alpukat"]) {
    assert.ok(manifest.buah.includes(id), `gambar buah ${id} tidak ada`);
  }
  for (const id of ["misran", "agus", "fariz", "agen", "warga_anak", "warga_giska",
    "warga_ibu_rumah_tangga", "warga_kantoran", "warga_kurir", "warga_nenek", "warga_ojek",
    "warga_pak_rt", "warga_pelajar", "warga_petani", "warga_santri_hitam",
    "warga_santri_putih", "warga_siswi", "warga_tukang"]) {
    assert.ok(manifest.potret.includes(id), `potret ${id} tidak ada`);
  }
  for (const folder of ["barang", "potret"]) {
    for (const file of readdirSync(join(root, "assets/img/game", folder))) {
      if (!file.endsWith(".webp")) continue;
      const bytes = readFileSync(join(root, "assets/img/game", folder, file));
      assert.equal(bytes.subarray(0, 4).toString("ascii"), "RIFF", `${folder}/${file} bukan WebP`);
    }
  }
});

test("gambar in-game muncul di halaman yang tepat", () => {
  const guide = read("data/guide.md");
  assert.ok(guide.includes("assets/img/game/barang/beras.webp"), "ikon barang belum dipakai");
  assert.ok(guide.includes("assets/img/game/ikan/lele.webp"), "ikon ikan belum dipakai");
  assert.ok(guide.includes("assets/img/game/buah/mangga.webp"), "ikon buah belum dipakai");
  assert.ok(guide.includes("assets/img/game/potret/misran.webp"), "potret NPC belum dipakai");
  const markup = read("assets/css/style.css");
  assert.ok(markup.includes(".guide-content table img"), "CSS ikon barang belum ada");
});

test("angka di beranda cocok dengan data", () => {
  const index = read("index.html");
  // CERITA_BERCABANG_AKTIF = false di v1.3.1: 5 cerita tambahan dimatikan kode.
  assert.ok(index.includes("34 aktif + 5 terkunci"), "beranda belum menyebut 34 aktif + 5 terkunci");
  const guide = read("data/guide.md");
  assert.ok(guide.includes("**Jumlah cerita warga yang bisa dimainkan di v1.3.1: 34**"), "guide belum menyebut 34 cerita aktif");
  assert.equal(/<b>39<\/b><small>Quest Warga<\/small>/.test(index), false, "stat-card masih menulis 39");
});
