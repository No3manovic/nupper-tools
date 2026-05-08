const CACHE_NAME = 'rpm-v2';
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
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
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
