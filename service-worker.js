const CACHE_NAME = 'rpm-v3';
// OCR engine assets (price-tags page). Served cache-first so the recogniser is
// instant after the first visit. When the files under /ocr/<version>/ change,
// add the new version folder and bump OCR_CACHE_VERSION below: the old cache is
// dropped on activate and the new URLs are fetched once.
const OCR_CACHE_VERSION = 'v1';
const OCR_CACHE = 'nu-ocr-' + OCR_CACHE_VERSION;
const OCR_PATH_PREFIX = '/ocr/';
const STATIC_ASSETS = [
  '/index.html',
  '/dashboard.html',
  '/form.html',
  '/reports.html',
  '/submissions.html',
  '/admin.html',
  '/auth.js',
  '/manifest.json',
  '/icon-192.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME && k !== OCR_CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Only handle http/https — skip chrome-extension and others
  if (!url.protocol.startsWith('http')) return;
  if (e.request.method !== 'GET') return;
  // Skip Supabase API calls
  if (url.hostname.includes('supabase.co')) return;

  // OCR engine assets: cache-first, so a phone downloads them once
  if (url.origin === self.location.origin && url.pathname.startsWith(OCR_PATH_PREFIX)) {
    e.respondWith(
      caches.open(OCR_CACHE).then(cache =>
        cache.match(e.request).then(hit => {
          if (hit) return hit;
          return fetch(e.request).then(res => {
            if (res && res.ok) cache.put(e.request, res.clone());
            return res;
          });
        })
      )
    );
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
