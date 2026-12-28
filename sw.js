const CACHE_NAME = "abuk-lual-v1";

const FILES = [
  "/Street-rush-/",
  "/Street-rush-/index.html",
  "/Street-rush-/manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES))
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method === "GET") {
    event.respondWith(
      caches.match(event.request).then(cached => {
        return cached || fetch(event.request);
      })
    );
  }
});
