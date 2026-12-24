import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (f) => readFileSync(join(root, f), "utf8");

test("guide.md bebas em dash, tanda kutip keriting, dan judul bertitik dua", () => {
  const guide = read("data/guide.md");
  for (const ch of ["\u2014", "\u2013", "\u201c", "\u201d", "\u2018", "\u2019"]) {
    assert.ok(!guide.includes(ch), `masih ada karakter ${JSON.stringify(ch)}`);
  }
  const colonHeadings = guide.split("\n").filter((l) => /^#{1,6} .*:/.test(l));
  assert.deepEqual(colonHeadings, [], "masih ada judul memakai titik dua");
});

test("gambar non-ikon di guide punya width dan height", () => {
  const guide = read("data/guide.md");
  const imgs = guide.match(/<img[^>]*>/g) || [];
  const missing = imgs.filter((t) => !t.includes("ikon") && !(t.includes("width=") && t.includes("height=")));
  assert.deepEqual(missing, [], "gambar non-ikon tanpa dimensi");
});

test("19 halaman punya deskripsi unik dan script GUIDE_PAGE tunggal", () => {
  const pages = readdirSync(root).filter((f) => f.endsWith(".html")).sort();
  assert.equal(pages.length, 19);
  const descs = new Set();
  for (const page of pages) {
    const html = read(page);
    const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
    assert.ok(desc, `${page} tanpa meta description`);
    assert.ok(!descs.has(desc), `${page} deskripsi duplikat`);
    descs.add(desc);
    const gp = html.match(/window\.GUIDE_PAGE = "[^"]+"/g) || [];
    assert.equal(gp.length, 1, `${page} punya ${gp.length} GUIDE_PAGE`);
  }
  for (const dup of ["daftar-barang.html", "daftar-harga-ikan.html"]) {
    const html = read(dup);
    assert.ok(html.includes('rel="canonical" href="https://wls-wiki.vercel.app/daftar-harga.html"'), `${dup} tanpa canonical`);
    assert.ok(html.includes('name="robots" content="noindex, follow"'), `${dup} tanpa noindex`);
  }
});

test("app.js memuat perbaikan audit-002 (TOC accordion, tautan lintas halaman, pencarian, tab)", () => {
  const app = read("assets/js/app.js");
  for (const needle of [
    "details:not(.player-tips)",
    ":scope > summary > h3",
    "const pageById = new Map()",
    "TAG_LABELS",
    "Menampilkan 20 dari",
    "aria-selected",
    "ArrowRight"
  ]) assert.ok(app.includes(needle), `app.js kehilangan ${needle}`);
});

test("README bebas artefak tanda tanya dan CSS punya tap target 44px", () => {
  const readme = read("README.md");
  assert.ok(!readme.includes(" ? "), "README masih punya ' ? '");
  assert.ok(!readme.includes("192?192"), "README masih punya 192?192");
  const css = read("assets/css/style.css");
  assert.ok(css.includes(".theme-toggle,.install-button{min-width:44px;min-height:44px}"));
  assert.ok(css.includes("--gold:#8a580e"));
});
