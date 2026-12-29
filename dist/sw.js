const CACHE_NAME = 'mahjong-imperial-pwa-dcfefafe';
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./icon.svg",
  "./manifest.json",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-128.png",
  "./icons/icon-144.png",
  "./icons/icon-192.png",
  "./icons/icon-384.png",
  "./icons/icon-512.png",
  "./icons/icon-72.png",
  "./icons/icon-96.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./assets/index-B7ws4m0T.js",
  "./assets/index-YnSQW8sU.css"
];

// Limpia flag 'redirected' para que Chrome nunca rechace respuestas en navegaciones PWA
async function cleanResponse(res) {
  if (!res || !res.redirected) return res;
  const body = await res.blob();
  return new Response(body, {
    status: res.status,
    statusText: res.statusText,
    headers: res.headers
  });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map(async (assetUrl) => {
          const res = await fetch(assetUrl, { cache: 'reload' });
          if (res && res.ok) {
            const clean = await cleanResponse(res);
            await cache.put(assetUrl, clean);
          }
        })
      );
      await self.skipWaiting();
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cachedIndex =
          (await caches.match('./index.html', { ignoreSearch: true })) ||
          (await caches.match('./', { ignoreSearch: true }));
        if (cachedIndex) return cachedIndex;

        try {
          const netRes = await fetch(req);
          const clean = await cleanResponse(netRes);
          const cache = await caches.open(CACHE_NAME);
          await cache.put('./index.html', clean.clone());
          return clean;
        } catch {
          return (
            (await caches.match('./index.html', { ignoreSearch: true })) ||
            Response.error()
          );
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(req, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const netRes = await fetch(req);
        if (netRes && netRes.status === 200) {
          const clean = await cleanResponse(netRes);
          const cache = await caches.open(CACHE_NAME);
          await cache.put(req, clean.clone());
          return clean;
        }
        return netRes;
      } catch {
        return (
          (await caches.match('./index.html', { ignoreSearch: true })) ||
          Response.error()
        );
      }
    })()
  );
});
