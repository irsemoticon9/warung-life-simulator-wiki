// Warung Life Wiki service worker.
// Naikkan WIKI_CACHE_VERSION setiap kali HTML, CSS, JS, gambar, font, atau data/guide.md berubah.
const WIKI_CACHE_VERSION = "warung-wiki-v1.3.1-20261204b";

const PRECACHE = [
  "./",
  "./index.html",
  "./cerita-utama.html",
  "./change-log.html",
  "./daftar-harga.html",
  "./daftar-kejadian-acak.html",
  "./daftar-npc-pelanggan.html",
  "./daftar-upgrade.html",
  "./epilog.html",
  "./kalender.html",
  "./karakter-kasbon.html",
  "./leaderboard.html",
  "./panduan-mini-game.html",
  "./pengaturan.html",
  "./quest-level.html",
  "./quest-warga.html",
  "./tips-trik.html",
  "./manifest.json",
  "./assets/css/fonts.css",
  "./assets/css/style.css",
  "./assets/img/favicon.png",
  "./assets/img/warung-life-hero.png",
  "./assets/img/warung-life-logo.png",
  "./assets/img/og-preview.png",
  "./assets/img/icons/apple-touch-icon-180.png",
  "./assets/img/icons/icon-192.png",
  "./assets/img/icons/icon-512.png",
  "./assets/img/icons/icon-maskable-512.png",
  "./assets/js/app.js",
  "./assets/vendor/marked.min.js",
  "./assets/vendor/purify.min.js",
  "./assets/fonts/dm-sans-latin.woff2",
  "./assets/fonts/space-grotesk-latin.woff2",
  "./assets/img/game/barang/air_mineral.webp",
  "./assets/img/game/barang/beras.webp",
  "./assets/img/game/barang/biskuit.webp",
  "./assets/img/game/barang/buku_tulis.webp",
  "./assets/img/game/barang/ciki.webp",
  "./assets/img/game/barang/danda.webp",
  "./assets/img/game/barang/data_10gb.webp",
  "./assets/img/game/barang/data_2gb.webp",
  "./assets/img/game/barang/data_5gb.webp",
  "./assets/img/game/barang/deterjen.webp",
  "./assets/img/game/barang/es_krim.webp",
  "./assets/img/game/barang/galon.webp",
  "./assets/img/game/barang/gula.webp",
  "./assets/img/game/barang/jamu.webp",
  "./assets/img/game/barang/kerupuk.webp",
  "./assets/img/game/barang/kopi_bubuk.webp",
  "./assets/img/game/barang/kopi_susu.webp",
  "./assets/img/game/barang/kurma.webp",
  "./assets/img/game/barang/lpg.webp",
  "./assets/img/game/barang/makanan_kucing.webp",
  "./assets/img/game/barang/mi_goreng.webp",
  "./assets/img/game/barang/mi_rebus.webp",
  "./assets/img/game/barang/minuman_energi.webp",
  "./assets/img/game/barang/minyak_goreng.webp",
  "./assets/img/game/barang/obat.webp",
  "./assets/img/game/barang/permen.webp",
  "./assets/img/game/barang/rengginang.webp",
  "./assets/img/game/barang/roti.webp",
  "./assets/img/game/barang/sabun.webp",
  "./assets/img/game/barang/sachet.webp",
  "./assets/img/game/barang/sayur.webp",
  "./assets/img/game/barang/sirup.webp",
  "./assets/img/game/barang/soda.webp",
  "./assets/img/game/barang/susu_kotak.webp",
  "./assets/img/game/barang/teh_botol.webp",
  "./assets/img/game/barang/telur.webp",
  "./assets/img/game/barang/token_listrik.webp",
  "./assets/img/game/buah/alpukat.webp",
  "./assets/img/game/buah/jambu.webp",
  "./assets/img/game/buah/kelapa.webp",
  "./assets/img/game/buah/mangga.webp",
  "./assets/img/game/buah/sawo.webp",
  "./assets/img/game/ikan/baung.webp",
  "./assets/img/game/ikan/dewa.webp",
  "./assets/img/game/ikan/gabus.webp",
  "./assets/img/game/ikan/lele.webp",
  "./assets/img/game/ikan/mujair.webp",
  "./assets/img/game/ikan/nila.webp",
  "./assets/img/game/ikan/wader.webp",
  "./assets/img/game/potret/agen.webp",
  "./assets/img/game/potret/agus.webp",
  "./assets/img/game/potret/fariz.webp",
  "./assets/img/game/potret/misran.webp",
  "./assets/img/game/potret/warga_anak.webp",
  "./assets/img/game/potret/warga_giska.webp",
  "./assets/img/game/potret/warga_ibu_rumah_tangga.webp",
  "./assets/img/game/potret/warga_kantoran.webp",
  "./assets/img/game/potret/warga_kurir.webp",
  "./assets/img/game/potret/warga_nenek.webp",
  "./assets/img/game/potret/warga_ojek.webp",
  "./assets/img/game/potret/warga_pak_rt.webp",
  "./assets/img/game/potret/warga_pelajar.webp",
  "./assets/img/game/potret/warga_petani.webp",
  "./assets/img/game/potret/warga_santri_hitam.webp",
  "./assets/img/game/potret/warga_santri_putih.webp",
  "./assets/img/game/potret/warga_siswi.webp",
  "./assets/img/game/potret/warga_tukang.webp",
  "./assets/img/game/manifest.json",
  "./data/guide.md"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(WIKI_CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith("warung-wiki-") && key !== WIKI_CACHE_VERSION)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(WIKI_CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request, { ignoreSearch: true }).then((cached) => cached || caches.match("./index.html")))
    );
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      if (cached) {
        fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              caches.open(WIKI_CACHE_VERSION).then((cache) => Promise.all([
                cache.put(cached.url, response.clone()),
                cache.put(request, response)
              ]));
            }
          })
          .catch(() => {});
        return cached;
      }
      return fetch(request).then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(WIKI_CACHE_VERSION).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
