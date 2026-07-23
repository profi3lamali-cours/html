const CACHE_NAME = 'hcss20-v1';

const APP_SHELL = [
  './',
  'index.html',
  'offline.html',
  'manifest.json',
  'css/style.css',
  'js/config.js',
  'js/app.js',
  'js/home.js',
  'js/lessons-data.js',
  'js/lessons-list-render.js',
  'js/lesson-render.js',
  'js/snippets-data.js',
  'js/snippets-render.js',
  'js/projects-data.js',
  'js/projects-render.js',
  'js/editor.js',
  'pages/lessons.html',
  'pages/lesson.html',
  'pages/snippets.html',
  'pages/editor.html',
  'pages/projects.html',
  'pages/certificate.html',
  'icons/icon-16.png',
  'icons/icon-32.png',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          }
          return res;
        })
        .catch(() => cached || caches.match('offline.html'));
      return cached || network;
    })
  );
});
