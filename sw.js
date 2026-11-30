const CACHE = "frise-v5";
const FILES = ["./", "index.html", "style.css?v=5", "app.js?v=5", "data.js?v=5", "manifest.json", "icon.svg",
  "images/fountain-stieglitz.jpg", "images/black-square.jpg"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(file => new Request(file, { cache: "reload" }))))));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("frise-v") && k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener("fetch", e => e.respondWith(
  fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: e.request.mode === "navigate" }))));
