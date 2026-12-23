// Service worker lama GitHub Pages: bersihkan cache lalu arahkan ke Vercel.
const TUJUAN = "https://wls-wiki.vercel.app";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;
  const url = new URL(event.request.url);
  const sisa = url.pathname.replace(/^\/warung-life-simulator-wiki/, "") || "/";
  event.respondWith(Response.redirect(TUJUAN + sisa + url.search, 302));
});
