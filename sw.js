const CACHE_NAME = "peace-phone-ps4-1252-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./run.html",
  "./payloads.html",
  "./auto.html",
  "./run_poops.html",
  "./run_lapse.html",
  "./chain_poops.js",
  "./chain_lapse.js",
  "./core.js",
  "./mem.js",
  "./int64.js",
  "./ps4_offsets.js",
  "./rpc_worker.js",
  "./payload.bin",
  "./logo_raw.png",
  "./patches/1250.bin"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
