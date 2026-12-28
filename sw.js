const APP_CACHE = 'prismpack-2-app-v224-finish-review';
const ASSET_CACHE = 'prism-gallery-assets-v25';
const SET_IMG_CACHE = 'prismpack-2-set-imgs-v1';
const BGM_CACHE = 'prismpack-2-bgm-v1';
const ACTIVE_CACHES = new Set([APP_CACHE, ASSET_CACHE, SET_IMG_CACHE, BGM_CACHE]);
const MAX_SET_IMAGE_ENTRIES = 600;
const SET_IMG_TRIM_BUFFER = 40;
const SET_IMG_TRIM_STRIDE = 16;
const MAX_BGM_ENTRIES = 12;
const CATALOG_PATH_SUFFIX = '/data/catalog.json';

let allowedAssetOriginPromise = null;
const trimInFlight = new Map();
const writeCounters = new Map();

function scheduleCacheTrim(cacheName, maxEntries, buffer = 0, stride = 1) {
  const count = (writeCounters.get(cacheName) || 0) + 1;
  writeCounters.set(cacheName, count);
  if (count % stride !== 0 || trimInFlight.has(cacheName)) return;
  const job = caches
    .open(cacheName)
    .then(async (cache) => {
      const keys = await cache.keys();
      if (keys.length <= maxEntries + buffer) return;
      const overflow = keys.length - maxEntries;
      await Promise.all(keys.slice(0, overflow).map((req) => cache.delete(req)));
    })
    .catch(() => {})
    .finally(() => {
      trimInFlight.delete(cacheName);
    });
  trimInFlight.set(cacheName, job);
}

function putBoundedMedia(cacheName, request, response) {
  return caches
    .open(cacheName)
    .then((cache) => cache.put(request, response))
    .then(() => {
      if (cacheName === SET_IMG_CACHE) {
        scheduleCacheTrim(SET_IMG_CACHE, MAX_SET_IMAGE_ENTRIES, SET_IMG_TRIM_BUFFER, SET_IMG_TRIM_STRIDE);
      } else if (cacheName === BGM_CACHE) {
        scheduleCacheTrim(BGM_CACHE, MAX_BGM_ENTRIES, 0, 1);
      }
    })
    .catch(() => {});
}

function extractAssetOrigin(catalog) {
  const raw = catalog && typeof catalog.assetBaseUrl === 'string' ? catalog.assetBaseUrl.trim() : '';
  if (!raw) return null;
  try {
    return new URL(raw).origin;
  } catch {
    return null;
  }
}

function updateAllowedOriginFromResponse(res) {
  try {
    res
      .clone()
      .json()
      .then((data) => {
        const origin = extractAssetOrigin(data);
        allowedAssetOriginPromise = Promise.resolve(origin);
      })
      .catch(() => {});
  } catch {
    // Ignore non-JSON or disturbed streams
  }
}

function getAllowedAssetOrigin() {
  if (allowedAssetOriginPromise) return allowedAssetOriginPromise;
  const catalogUrl = new URL('data/catalog.json', self.registration.scope).href;
  allowedAssetOriginPromise = caches
    .open(APP_CACHE)
    .then(async (cache) => {
      const keys = await cache.keys();
      const cachedReq = keys.find((req) => {
        try {
          return new URL(req.url).pathname.endsWith(CATALOG_PATH_SUFFIX);
        } catch {
          return false;
        }
      });
      const hit = cachedReq ? await cache.match(cachedReq) : null;
      if (hit) return extractAssetOrigin(await hit.json());
      const res = await fetch(catalogUrl, { cache: 'no-store' });
      if (!res || res.status !== 200) return null;
      return extractAssetOrigin(await res.json());
    })
    .catch(() => {
      allowedAssetOriginPromise = null;
      return null;
    });
  return allowedAssetOriginPromise;
}

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => /^(prism-gallery-|prismpack-2-(app|assets)-|mistpost-(app|assets)-)/.test(k) && !ACTIVE_CACHES.has(k))
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isImageExt =
    url.pathname.endsWith('.webp') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.jpg');
  const isSetImgPath = isImageExt && url.pathname.includes('/assets/sets/');
  const isBgmPath = /\.mp3$/i.test(url.pathname) && (url.pathname.includes('/assets/bgm/') ||
    (url.origin === self.location.origin && url.pathname.includes('/music/')));

  // Cross-origin Cache-First exclusively for CORS card-set images & BGM on the configured asset host
  if (url.origin !== self.location.origin) {
    if (!isSetImgPath && !isBgmPath) return;
    const mediaCache = isSetImgPath ? SET_IMG_CACHE : BGM_CACHE;
    event.respondWith(
      getAllowedAssetOrigin().then((allowedOrigin) => {
        if (!allowedOrigin || url.origin !== allowedOrigin) {
          return fetch(event.request);
        }
        return caches.open(mediaCache).then((cache) =>
          cache.match(event.request).then((cached) => {
            if (cached) return cached;
            return fetch(event.request).then((res) => {
              // Cache only verified CORS 200 responses so WebGL textures never hit opaque cache poisoning
              if (res && res.status === 200 && res.type === 'cors') {
                event.waitUntil(putBoundedMedia(mediaCache, event.request, res.clone()));
              }
              return res;
            });
          })
        );
      })
    );
    return;
  }

  const isHtmlNav =
    event.request.mode === 'navigate' ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('/');

  if (isHtmlNav) {
    // Network-First for HTML shell so new deployments update immediately in WeChat
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(APP_CACHE).then((c) => c.put(event.request, clone));
          }
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Network-First for tiny catalog.json so assetBaseUrl cutovers apply on the very next reload
  if (url.pathname.endsWith(CATALOG_PATH_SUFFIX)) {
    event.respondWith(
      caches.open(APP_CACHE).then((cache) =>
        fetch(event.request)
          .then((res) => {
            if (res && res.status === 200) {
              cache.put(event.request, res.clone());
              updateAllowedOriginFromResponse(res);
            }
            return res;
          })
          .catch(() => cache.match(event.request))
      )
    );
    return;
  }

  // Stale-While-Revalidate for per-set JSON payloads (0ms instant switch + silent refresh)
  if (url.pathname.endsWith('.json') && !/\/prints\/[0-9a-f]{16}\.json$/.test(url.pathname)) {
    event.respondWith(
      caches.open(APP_CACHE).then((cache) =>
        cache.match(event.request).then((cached) => {
          const networkPromise = fetch(event.request)
            .then((res) => {
              if (res && res.status === 200) {
                cache.put(event.request, res.clone());
              }
              return res;
            })
            .catch(() => cached);
          return cached || networkPromise;
        })
      )
    );
    return;
  }

  // Dedicated bounded caches for same-origin card-set images & BGM; immutable core assets stay protected
  if (isSetImgPath || isBgmPath) {
    const mediaCache = isSetImgPath ? SET_IMG_CACHE : BGM_CACHE;
    event.respondWith(
      caches.open(mediaCache).then((cache) =>
        cache.match(event.request).then((cached) => {
          if (cached) return cached;
          return fetch(event.request).then((res) => {
            if (res && res.status === 200 && res.type === 'basic') {
              event.waitUntil(putBoundedMedia(mediaCache, event.request, res.clone()));
            }
            return res;
          });
        })
      )
    );
    return;
  }

  const isCoreMedia =
    isImageExt ||
    url.pathname.endsWith('.woff2') ||
    url.pathname.endsWith('.woff') ||
    url.pathname.endsWith('.glb') ||
    url.pathname.endsWith('.mp3') ||
    url.pathname.endsWith('.wav');
  const targetCache = isCoreMedia ? ASSET_CACHE : APP_CACHE;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(targetCache).then((c) => c.put(event.request, clone));
        }
        return res;
      });
    })
  );
});
