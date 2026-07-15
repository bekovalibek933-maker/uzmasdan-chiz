const CACHE_NAME = 'uzmasdan-chiz-v1';
const ASSETS = [
    './',
    './index.html',
    'https://cdn.tailwindcss.com',
    'https://unpkg.com/@phosphor-icons/web',
    'https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;800;900&display=swap'
];

// Oflayn rejim uchun fayllarni saqlash
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(ASSETS);
        })
    );
});

// Internet yo'q bo'lsa, saqlangan fayllarni qaytarish
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});
