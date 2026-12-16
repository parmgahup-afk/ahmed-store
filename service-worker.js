const CACHE_NAME = "ahmed-store-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./details.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./favicon.svg",
    "./images/samsung-a55.jpg",
    "./images/iphone-13.jpg",
    "./images/redmi-note-13.jpg",
    "./images/samsung-s22.jpg"
];

self.addEventListener("install", function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function (cache) {
            return cache.addAll(FILES_TO_CACHE);
        })
    );
});

self.addEventListener("fetch", function (event) {
    event.respondWith(
        caches.match(event.request).then(function (response) {
            return response || fetch(event.request);
        })
    );
});