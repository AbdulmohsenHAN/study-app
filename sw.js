// Service Worker لحفظ التطبيق الأساسي والدروس والمراجعة والأسئلة للعمل بدون إنترنت
// لا يتم حفظ مجلد pdfs/ للحفاظ على سرعة التحميل وصغر حجم الكاش

const CACHE_NAME = "study-app-offline-v7";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./sim3d.js",
  "./manifest.json",
  "./icon.svg",
  "./data/chapters.js",
  "./data/questions.js",
  "./data/biology.js",
  "./data/chemistry.js",
  "./data/math.js",
  "./data/english.js",
  "./data/physics.js",
  "./data/subjects.js"
];

function cacheCoreAssets() {
  return caches.open(CACHE_NAME).then((cache) =>
    Promise.all(
      CORE_ASSETS.map((asset) =>
        fetch(new Request(asset, { cache: "reload" })).then((res) => {
          if (res && res.ok) {
            return cache.put(asset, res);
          }
          return undefined;
        })
      )
    )
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(cacheCoreAssets().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("study-app-offline-") && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "CACHE_CORE") {
    event.waitUntil(
      cacheCoreAssets().then(() => {
        if (event.source && typeof event.source.postMessage === "function") {
          event.source.postMessage({ type: "CACHE_READY" });
        }
      })
    );
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;

  // لا نحفظ ملفات المصادر pdfs/ بناءً على طلب المستخدم لتبقى المساحة خفيفة
  if (isSameOrigin && decodeURIComponent(url.pathname).includes("/pdfs/")) {
    return;
  }

  // تنقل الصفحة الرئيسية: من الشبكة أولاً مع تجاوز كاش الـ HTTP، وعند انقطاع النت من الكاش
  if (req.mode === "navigate" && isSameOrigin) {
    event.respondWith(
      fetch(new Request(req.url, { cache: "no-cache" }))
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./index.html", copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html", { ignoreSearch: true }))
    );
    return;
  }

  // ملفات التطبيق والبيانات المحلية: من الشبكة أولاً مع تجاوز كاش الـ HTTP، وعند انقطاع النت من الكاش
  if (isSameOrigin) {
    event.respondWith(
      fetch(new Request(req.url, { cache: "no-cache" }))
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }

  // خطوط Google Fonts ومكتبة 3D: حفظ تلقائي في الكاش بعد أول تحميل
  const isCacheableExternal =
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com" ||
    url.hostname === "cdn.jsdelivr.net";

  if (isCacheableExternal) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req)
          .then((res) => {
            if (res && (res.ok || res.type === "opaque")) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
      })
    );
  }
});
