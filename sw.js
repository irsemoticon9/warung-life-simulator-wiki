// Warung Life Wiki service worker.
// Naikkan WIKI_CACHE_VERSION setiap kali HTML, CSS, JS, gambar, font, atau data/guide.md berubah.
const WIKI_CACHE_VERSION = "warung-wiki-v1.4.2-20261224r";

const PRECACHE = [
  "./",
  "./index.html",
  "./cerita-utama.html",
  "./change-log.html",
  "./daftar-barang.html",
  "./daftar-harga-ikan.html",
  "./daftar-harga.html",
  "./daftar-kejadian-acak.html",
  "./daftar-npc-pelanggan.html",
  "./daftar-upgrade.html",
  "./epilog.html",
  "./fitur-1-4.html",
  "./kalender.html",
  "./karakter-kasbon.html",
  "./leaderboard.html",
  "./lemari-baju.html",
  "./panduan-mini-game.html",
  "./quest-level.html",
  "./quest-warga.html",
  "./tips-trik.html",
  "./manifest.json",
  "./assets/css/fonts.css",
  "./assets/css/style.css",
  "./assets/fonts/dm-sans-latin.woff2",
  "./assets/fonts/space-grotesk-latin.woff2",
  "./assets/img/favicon.png",
  "./assets/img/game/adu/adu-laris.webp",
  "./assets/img/game/adu/pita-kalah.webp",
  "./assets/img/game/adu/pita-menang.webp",
  "./assets/img/game/adu/pita-seri.webp",
  "./assets/img/game/barang/air-mineral.webp",
  "./assets/img/game/barang/akuarium.webp",
  "./assets/img/game/barang/beras.webp",
  "./assets/img/game/barang/biskuit.webp",
  "./assets/img/game/barang/ciki.webp",
  "./assets/img/game/barang/es-krim.webp",
  "./assets/img/game/barang/galon.webp",
  "./assets/img/game/barang/garam.webp",
  "./assets/img/game/barang/gula.webp",
  "./assets/img/game/barang/jajan-ak-ayam.webp",
  "./assets/img/game/barang/jajan-ak-jeruk.webp",
  "./assets/img/game/barang/jajan-ak-lele.webp",
  "./assets/img/game/barang/jajan-ak-teh.webp",
  "./assets/img/game/barang/jajan-gorengan.webp",
  "./assets/img/game/barang/jajan-kue.webp",
  "./assets/img/game/barang/jajan-lontong.webp",
  "./assets/img/game/barang/jajan-pecel.webp",
  "./assets/img/game/barang/jajan-teh-manis.webp",
  "./assets/img/game/barang/jamu.webp",
  "./assets/img/game/barang/kardus.webp",
  "./assets/img/game/barang/kopi-susu.webp",
  "./assets/img/game/barang/kurma.webp",
  "./assets/img/game/barang/lpg.webp",
  "./assets/img/game/barang/makanan-kucing.webp",
  "./assets/img/game/barang/mi-goreng.webp",
  "./assets/img/game/barang/mi-rebus.webp",
  "./assets/img/game/barang/minuman-energi.webp",
  "./assets/img/game/barang/minyak-goreng.webp",
  "./assets/img/game/barang/molto.webp",
  "./assets/img/game/barang/obat.webp",
  "./assets/img/game/barang/pancing-1.webp",
  "./assets/img/game/barang/pancing-2.webp",
  "./assets/img/game/barang/pancing-3.webp",
  "./assets/img/game/barang/permen.webp",
  "./assets/img/game/barang/rengginang.webp",
  "./assets/img/game/barang/rinso.webp",
  "./assets/img/game/barang/roti.webp",
  "./assets/img/game/barang/sachet.webp",
  "./assets/img/game/barang/sayur.webp",
  "./assets/img/game/barang/sirup.webp",
  "./assets/img/game/barang/soda.webp",
  "./assets/img/game/barang/sunlight.webp",
  "./assets/img/game/barang/susu-kotak.webp",
  "./assets/img/game/barang/tas-1.webp",
  "./assets/img/game/barang/tas-2.webp",
  "./assets/img/game/barang/tas-3.webp",
  "./assets/img/game/barang/teh-botol.webp",
  "./assets/img/game/barang/telur.webp",
  "./assets/img/game/barang/token-listrik.webp",
  "./assets/img/game/barang/umpan-cacing.webp",
  "./assets/img/game/barang/umpan-pelet.webp",
  "./assets/img/game/barang/umpan-udang.webp",
  "./assets/img/game/barang/wipol.webp",
  "./assets/img/game/buah/alpukat.webp",
  "./assets/img/game/buah/jambu.webp",
  "./assets/img/game/buah/kelapa.webp",
  "./assets/img/game/buah/mangga.webp",
  "./assets/img/game/buah/sawo.webp",
  "./assets/img/game/ikan/baung.webp",
  "./assets/img/game/ikan/belut.webp",
  "./assets/img/game/ikan/betok.webp",
  "./assets/img/game/ikan/dewa.webp",
  "./assets/img/game/ikan/gabus.webp",
  "./assets/img/game/ikan/gurame.webp",
  "./assets/img/game/ikan/lele.webp",
  "./assets/img/game/ikan/mujair.webp",
  "./assets/img/game/ikan/mustika-naga.webp",
  "./assets/img/game/ikan/nila.webp",
  "./assets/img/game/ikan/sepat.webp",
  "./assets/img/game/ikan/tawes.webp",
  "./assets/img/game/ikan/wader.webp",
  "./assets/img/game/ikon/dana-logo-putih.webp",
  "./assets/img/game/ikon/dana-plus-putih.webp",
  "./assets/img/game/ikon/neobank-logo-teks-putih.webp",
  "./assets/img/game/kerja/angkut.webp",
  "./assets/img/game/kerja/antar.webp",
  "./assets/img/game/kerja/masjid.webp",
  "./assets/img/game/kerja/packing.webp",
  "./assets/img/game/kerja/panen.webp",
  "./assets/img/game/kerja/rengginang.webp",
  "./assets/img/game/kerja/sembako.webp",
  "./assets/img/game/kostum/baju-batik.webp",
  "./assets/img/game/kostum/baju-bawaan.webp",
  "./assets/img/game/kostum/baju-discord.webp",
  "./assets/img/game/kostum/baju-juragan.webp",
  "./assets/img/game/kostum/baju-koko.webp",
  "./assets/img/game/kostum/baju-pantai.webp",
  "./assets/img/game/kostum/baju-sarung.webp",
  "./assets/img/game/peta/alun-alun.webp",
  "./assets/img/game/peta/angkringan.webp",
  "./assets/img/game/peta/peta-desa.webp",
  "./assets/img/game/piala/mahkota.webp",
  "./assets/img/game/piala/medali.webp",
  "./assets/img/game/piala/piala-emas.webp",
  "./assets/img/game/piala/piala-perak.webp",
  "./assets/img/game/piala/piala-perunggu.webp",
  "./assets/img/game/potret/agen.webp",
  "./assets/img/game/potret/agus.webp",
  "./assets/img/game/potret/fariz.webp",
  "./assets/img/game/potret/misran.webp",
  "./assets/img/game/preman-duel/preman-diam.webp",
  "./assets/img/game/preman-duel/preman-kena.webp",
  "./assets/img/game/preman-duel/preman-marah.webp",
  "./assets/img/game/ui/tuas-rem-tekan.webp",
  "./assets/img/game/ui/tuas-rem.webp",
  "./assets/img/game/upgrade/bangku.webp",
  "./assets/img/game/upgrade/cctv.webp",
  "./assets/img/game/upgrade/etalase.webp",
  "./assets/img/game/upgrade/genset.webp",
  "./assets/img/game/upgrade/kipas.webp",
  "./assets/img/game/upgrade/kurir-cepat.webp",
  "./assets/img/game/upgrade/lampu.webp",
  "./assets/img/game/upgrade/qris.webp",
  "./assets/img/game/upgrade/radio.webp",
  "./assets/img/game/upgrade/soundbox-dana.webp",
  "./assets/img/game/upgrade/spanduk.webp",
  "./assets/img/game/upgrade/wifi.webp",
  "./assets/img/game/warga/anak.webp",
  "./assets/img/game/warga/dokter.webp",
  "./assets/img/game/warga/giska.webp",
  "./assets/img/game/warga/haji-doni.webp",
  "./assets/img/game/warga/ibu-rumah-tangga.webp",
  "./assets/img/game/warga/kantoran.webp",
  "./assets/img/game/warga/kasir-toserba.webp",
  "./assets/img/game/warga/kucing.webp",
  "./assets/img/game/warga/kurir.webp",
  "./assets/img/game/warga/nenek.webp",
  "./assets/img/game/warga/ojek.webp",
  "./assets/img/game/warga/pak-galeh.webp",
  "./assets/img/game/warga/pak-rt.webp",
  "./assets/img/game/warga/pelajar.webp",
  "./assets/img/game/warga/penjaga-angkringan.webp",
  "./assets/img/game/warga/petani.webp",
  "./assets/img/game/warga/preman.webp",
  "./assets/img/game/warga/santri-hitam.webp",
  "./assets/img/game/warga/santri-putih.webp",
  "./assets/img/game/warga/siswi.webp",
  "./assets/img/game/warga/suster-puskesmas.webp",
  "./assets/img/game/warga/tukang-parkir.webp",
  "./assets/img/game/warga/tukang.webp",
  "./assets/img/icons/apple-touch-icon-180.png",
  "./assets/img/icons/icon-192.png",
  "./assets/img/icons/icon-512.png",
  "./assets/img/icons/icon-maskable-512.png",
  "./assets/img/og-preview.png",
  "./assets/img/warung-life-hero.png",
  "./assets/img/warung-life-logo.png",
  "./assets/js/app.js",
  "./assets/vendor/marked.min.js",
  "./assets/vendor/purify.min.js",
  "./assets/video/wls-2-0-klip-1.mp4",
  "./assets/video/wls-2-0-klip-2.mp4",
  "./data/guide.md"
  "./assets/img/game/peta/puskesmas.webp",
  "./assets/img/game/peta/toserba.webp",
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
