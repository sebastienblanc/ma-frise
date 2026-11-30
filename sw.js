const CACHE = "frise-v3";
const FILES = ["./", "index.html", "style.css", "app.js?v=3", "data.js", "manifest.json", "icon.svg"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(file => new Request(file, { cache: "reload" }))))));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("frise-v") && k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener("fetch", e => e.respondWith(
  fetch(e.request).catch(() => caches.match(e.request))));
