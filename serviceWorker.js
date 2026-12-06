const CACHE_VERSION = 'v0.0.0';
const CACHE_NAME = `${registration.scope}!${CACHE_VERSION}`;

// キャッシュするファイル
const urlsToCache = [
	'.', //index.html
	'jquery-4.0.0.min.js',
	'script.js',
	'water.css'
];

self.addEventListener('install', (event) => {
	event.waitUntil(
		caches.open(CACHE_NAME)
		.then((cache) => {
			return cache.addAll(urlsToCache);
		})
	);
});

self.addEventListener('activate', (event) => {
	event.waitUntil(
		caches.keys().then((cacheNames) => {
			return cachesNames.filter((cacheName) => {
				// このスコープに所属していて且つCACHE_NAMEではないキャッシュを探す
				return cacheName.startsWith(`${registration.scope}!`) && cacheName !== CACHE_NAME;
			});
		}).then((cachesToDelete) => {
			return Promise.all(cachesToDelete.map((cacheName) => {
				return caches.delete(cacheName);
			}));
		})
	);
});