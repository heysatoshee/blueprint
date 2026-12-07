// Service worker: lets Blueprint open offline and install as an app.
//
// Course files: try the network first, so updates arrive as soon as you are online.
//   If the network is slow (over 3 s) or offline, use the saved copy.
// The TypeScript compiler (vendor/): saved once, then read from the cache. Its path changes when it updates.
// Fonts, icons and the editor from CDNs: use the saved copy, and refresh it in the background.

const APP_CACHE = "blueprint-app";
const VENDOR_CACHE = "blueprint-vendor";
const CDN_CACHE = "blueprint-cdn";
const NETWORK_TIMEOUT = 3000;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    if (url.pathname.includes("/vendor/")) return e.respondWith(cacheFirst(req, VENDOR_CACHE));
    return e.respondWith(networkFirst(req));
  }
  const cdn = ["fonts.googleapis.com", "fonts.gstatic.com", "cdnjs.cloudflare.com", "unpkg.com", "cdn.jsdelivr.net"];
  if (cdn.includes(url.hostname)) return e.respondWith(staleWhileRevalidate(req));
});

async function networkFirst(req) {
  const cache = await caches.open(APP_CACHE);
  const fromNetwork = fetch(req, { cache: "no-cache" }).then((res) => {
    if (res.ok) cache.put(req, res.clone());
    return res;
  });
  const timeout = new Promise((resolve) => setTimeout(resolve, NETWORK_TIMEOUT));
  try {
    const res = await Promise.race([fromNetwork, timeout]);
    if (res) return res;
  } catch (err) {}
  const cached = await cache.match(req, { ignoreSearch: true });
  if (cached) return cached;
  return fromNetwork; // nothing saved yet: wait for the network after all
}

async function cacheFirst(req, name) {
  const cache = await caches.open(name);
  const cached = await cache.match(req);
  if (cached) return cached;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(CDN_CACHE);
  const cached = await cache.match(req);
  const fresh = fetch(req)
    .then((res) => {
      if (res.ok || res.type === "opaque") cache.put(req, res.clone());
      return res;
    })
    .catch(() => cached);
  return cached || fresh;
}
