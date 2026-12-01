/* Service worker شفاخانه رهنورد — برای کار کردن بدون اینترنت
   اگر ساختار را تغییر دادید، شماره VERSION را بالا ببرید */
const VERSION = "rw-v9";
const CORE = ["./", "index.html", "data.js", "health-diseases.js", "health-diet.js", "health-diet-i18n.js", "health-sexual.js", "logo.png", "building.jpg", "splash.jpg", "daily-data.js", "extras.js", "facts-2.js", "doctor.png", "icon-maskable-512.png", "apple-touch-icon.png", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (/\.(mp3|m4a|ogg|wav|aac)$/i.test(url.pathname)) return; // صدا را کش نکن (ریج درخواست‌ها) // فونت و تلگرام: بدون تغییر

  const isCode = req.mode === "navigate" || /\.(html|js|webmanifest)$/.test(url.pathname) || url.pathname.endsWith("/");
  if (isCode) {
    // اول اینترنت (تا تغییرات data.js فوراً بیاید)، اگر نبود کش
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match("index.html")))
    );
  } else {
    // عکس‌ها: اول کش
    e.respondWith(
      caches.match(req).then((r) => r || fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
        return res;
      }))
    );
  }
});

importScripts("daily-data.js");
self.addEventListener("periodicsync", (e) => {
  if (e.tag !== "rw-daily") return;
  e.waitUntil((async () => {
    let n = "دوست";
    try { const r = await (await caches.open("rw-user")).match("name"); if (r) n = await r.text(); } catch (x) {}
    const m = RW_MSGS[Math.floor(Date.now() / 864e5) % RW_MSGS.length];
    return self.registration.showNotification("شفاخانه رهنورد", { body: "سلام " + n + " جان، " + m, icon: "icon-192.png", tag: "rw-daily" });
  })());
});
self.addEventListener("notificationclick", (e) => { e.notification.close(); e.waitUntil(clients.openWindow("./")); });
