/* =========================================
   مِرفاق - Service Worker
   يخزن كل ملفات التطبيق للعمل بدون إنترنت
========================================= */

const CACHE_VERSION = "mirfaq-v3.8.1";

const ASSETS = [
  "img/charity/aburish.webp", "img/charity/clothing.webp", "img/charity/efb.webp", "img/charity/kasr.webp", "img/charity/lifemakers.webp", "img/charity/mersal.webp", "img/charity/myf.webp", "img/charity/orman.webp", "img/charity/rc.webp", "img/charity/resala.webp", "img/charity/zahrawan.webp", "img/charity/zakat.webp",
    "./",
    "index.html",
    "azkar.html",
    "tasbih.html",
    "missed-prayers.html",
    "missed-fasting.html",
    "nawafel.html",
    "wudu.html",
    "fiqh.html",
    "stats.html",
    "achievements.html",
    "settings.html",
    "about.html",
    "tools.html","cards.html","js/cards.js","khatmah.html","js/khatmah.js","js/azkar-cats.js","profile.html","js/profile.js","quran.html","data/quran-uthmani.txt","fonts/amiri-quran.ttf","js/quran.js","js/quran-surahs.js","hijri.html","names.html","qibla.html","js/hub.js","js/hijri.js","js/names.js","js/names-data.js","js/qibla-page.js","js/ui.js","js/extra-pages.js","ramadan.html","mood.html","hajj.html","audio/adhan_takbeer.ogg","audio/tone_soft.ogg","js/config.js","help.html","adhan-screen.html","js/settings-extra.js",
    "manifest.webmanifest",
    "Mirfaq.png",
    "donate.html",
    "js/donate.js",
    "js/location.js",
    "js/home2.js",
    "js/settings-layout.js",
    "css/home2.css",
    "ek-mark.png",
    "ek-logo-full.jpg",
    "css/fonts.css",
    "css/style.css",
    "css/header.css",
    "css/dashboard.css",
    "css/azkar.css",
    "css/cards.css",
    "css/animations.css",
    "css/v2.css",
    "js/adhan.umd.js",
    "js/data.js",
    "js/icons.js",
    "js/shell.js",
    "js/i18n.js",
    "js/native.js",
    "js/main.js",
    "js/dashboard.js",
    "js/azkar.js",
    "js/tasbih.js",
    "js/missed.js",
    "js/points.js",
    "js/stats.js",
    "js/settings.js",
    "fonts/cairo-ar.woff2",
    "fonts/cairo-latin.woff2",
    "fonts/almarai-400-ar.woff2",
    "fonts/almarai-700-ar.woff2",
    "fonts/almarai-400-latin.woff2",
    "fonts/almarai-700-latin.woff2",
    "audio/beep.mp3",
    "audio/v_orus_near_dhuhr.ogg",
    "audio/adhan_eg01.ogg",
    "audio/adhan_eg02.ogg",
    "audio/adhan_eg03.ogg",
    "audio/adhan_eg04.ogg",
    "audio/adhan_eg05.ogg",
    "audio/adhan_eg06.ogg",
    "audio/adhan_eg07.ogg",
    "audio/adhan_eg08.ogg",
    "audio/adhan_eg09.ogg",
    "audio/adhan_eg10.ogg",
    "audio/adhan_eg11.ogg",
    "audio/adhan_eg12.ogg",
    "audio/adhan_eg13.ogg",
    "audio/adhan_eg14.ogg",
    "audio/adhan_eg15.ogg",
    "audio/adhan_eg16.ogg",
    "audio/adhan_eg17.ogg",
    "audio/adhan_eg18.ogg",
    "audio/adhan_eg19.ogg",
    "audio/adhan_eg20.ogg",
    "audio/adhan_eg21.ogg",
    "audio/adhan_eg22.ogg",
    "audio/adhan_eg23.ogg",
    "audio/adhan_eg24.ogg",
    "audio/adhan_eg25.ogg",
    "audio/adhan_sa01.ogg",
    "audio/adhan_sa02.ogg",
    "audio/adhan_sa03.ogg",
    "audio/adhan_sa04.ogg",
    "audio/adhan_sa05.ogg",
    "audio/adhan_aq01.ogg",
    "audio/adhan_aq02.ogg",
    "audio/adhan_aq03.ogg",
    "audio/adhan_sa06.ogg",
    "audio/adhan_sa07.ogg",
    "audio/adhan_sa08.ogg",
    "audio/adhan_om01.ogg",
    "audio/adhan_tn01.ogg",
    "audio/adhan_ae01.ogg",
    "audio/adhan_ae02.ogg",
    "audio/adhan_mv01.ogg",
    "audio/adhan_my01.ogg",
    "audio/adhan_tr01.ogg",
    "icons/icon-192.png","icons/logo-small.svg","icons/logo.svg",
    "icons/icon-512.png",
    "icons/icon-maskable-512.png",
    "icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

// صفحات وسكربتات وأنماط: الشبكة أولاً (فيصل أي تحديث فوراً) ثم الكاش أوفلاين. بقية الملفات الثقيلة: كاش أولاً
self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;
    const u = new URL(event.request.url);
    if (u.origin !== self.location.origin) return;
    const fresh = event.request.mode === "navigate" || /\.(html|js|css|json)$/.test(u.pathname) || u.pathname.endsWith("/");
    if (fresh) {
        event.respondWith(
            fetch(event.request, { cache: "no-cache" }).then((res) => {
                if (res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then((c) => c.put(event.request, copy)); }
                return res;
            }).catch(() => caches.match(event.request, { ignoreSearch: true }).then((c) => c || caches.match("index.html")))
        );
        return;
    }
    event.respondWith(
        caches.match(event.request, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;
            return fetch(event.request).then((res) => {
                if (res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, copy)); }
                return res;
            }).catch(() => caches.match("index.html"));
        })
    );
});
