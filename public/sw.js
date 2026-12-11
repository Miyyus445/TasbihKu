/* Service worker TasbihKu. Ditulis tangan, tanpa library.
   shortcut: VERSION diisi manual saat rilis; naikkan angkanya supaya cache versi lama ikut terhapus. */
const VERSION = "v2";
const STATIC_CACHE = "tasbihku-static-" + VERSION;
const PAGE_CACHE = "tasbihku-pages-" + VERSION;
const KEEP = [STATIC_CACHE, PAGE_CACHE];

const PRECACHE = [
  "/",
  "/manifest.webmanifest",
  "/favicon.ico",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/sounds/alarm-genta.mp3",
  "/sounds/alarm-lonceng.mp3",
  "/sounds/alarm-embun.mp3",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => KEEP.indexOf(key) === -1)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isStaticAsset(pathname) {
  return (
    pathname.indexOf("/_next/static/") === 0 ||
    pathname.indexOf("/icons/") === 0 ||
    pathname.indexOf("/sounds/") === 0 ||
    pathname === "/favicon.ico" ||
    pathname === "/manifest.webmanifest"
  );
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Halaman: network-first supaya deploy baru langsung terpakai,
  // offline baru jatuh ke cache.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(PAGE_CACHE).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() =>
          caches.match(request).then((hit) => hit || caches.match("/"))
        )
    );
    return;
  }

  // Aset tetap (nama file ber-hash): cache-first.
  if (isStaticAsset(url.pathname)) {
    event.respondWith(
      caches.match(request).then(
        (hit) =>
          hit ||
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
      )
    );
    return;
  }

  // Sisanya (payload RSC, chunk): network-first, cache sebagai cadangan.
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(PAGE_CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request))
  );
});
