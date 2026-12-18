/* Service worker شفاخانه رهنورد — کار آفلاین + اعلان روزانه (در دستگاه‌هایی که پشتیبانی می‌کنند)
   اگر ساختار فایل‌ها را تغییر دادید، شمارهٔ VERSION را بالا ببرید */
importScripts("daily-msgs.js");
const VERSION = "rw-v23-abbr";
const CORE = ["./", "index.html", "data.js", "daily-msgs.js", "tips.js", "health-diseases.js", "health-diet.js", "health-diet-i18n.js", "health-sexual.js", "health-beauty.js", "quiz.js", "med-abbr.js",
  "foods.webp", "logo.png", "building.jpg", "welcome-splash.png", "lab-sheet.jpg", "imaging-form.jpg", "qr-telegram.png", "qr-web.png", "manifest.webmanifest", "icon-192.png", "icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (/\.(mp3|m4a|ogg|wav|aac)$/i.test(url.pathname)) return; // صدا را کش نکن
  const isCode = req.mode === "navigate" || /\.(html|js|webmanifest)$/.test(url.pathname) || url.pathname.endsWith("/");
  if (isCode) {
    e.respondWith(fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })
      .catch(() => caches.match(req).then((r) => r || caches.match("index.html"))));
  } else {
    e.respondWith(caches.match(req).then((r) => r || fetch(req).then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })));
  }
});

/* ---------- اعلان روزانه (Periodic Background Sync؛ فقط Chrome اندروید با اپ نصب‌شده) ---------- */
function idbGet(keys) {
  return new Promise((resolve) => {
    try {
      const r = indexedDB.open("rwdb", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("kv");
      r.onerror = () => resolve({});
      r.onsuccess = () => {
        const out = {}; let n = keys.length; if (!n) return resolve(out);
        const st = r.result.transaction("kv").objectStore("kv");
        keys.forEach((k) => { const q = st.get(k); q.onsuccess = () => { out[k] = q.result; if (--n === 0) resolve(out); }; q.onerror = () => { if (--n === 0) resolve(out); }; });
      };
    } catch (e) { resolve({}); }
  });
}
async function notifyDaily() {
  const p = await idbGet(["name", "lang"]), lang = p.lang || "fa";
  const M = self.DAILY_MSGS, row = M[self.rwDailyIndex(0)];
  const body = self.rwGreet(lang, p.name || "") + row[lang === "ps" ? 1 : lang === "en" ? 2 : 0];
  const title = lang === "en" ? "Rahnaward International Hospital" : lang === "ps" ? "د رهنورد نړیوال روغتون" : "شفاخانه بین المللی رهنورد";
  return self.registration.showNotification(title, { body, icon: "icon-192.png", badge: "icon-192.png", tag: "rw-daily", renotify: true, vibrate: [120, 60, 120], lang, dir: lang === "en" ? "ltr" : "rtl" });
}
self.addEventListener("periodicsync", (e) => { if (e.tag === "rw-daily") e.waitUntil(notifyDaily()); });
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((cs) => (cs.length ? cs[0].focus() : clients.openWindow("./"))));
});
