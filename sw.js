const CACHE = "frise-v8";
const FILES = ["./", "index.html", "style.css?v=8", "app.js?v=8", "data.js?v=8", "manifest.json", "icon.svg",
  "dm-sans.woff2", "images/dada.webp", ...[1,2,3,4,5,6,7].map(n => `images/u${n}.webp`),
  ...[5,6,7,9,11,14,16].map(n => `images/l${n}.webp`),
  "images/fountain-stieglitz.jpg", "images/black-square.jpg", "images/hugo-ball.jpg"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(file => new Request(file, { cache: "reload" }))))));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("frise-v") && k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener("fetch", e => e.respondWith(
  fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: e.request.mode === "navigate" }))));
