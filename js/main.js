/* =========================================
   السلوكيات المشتركة - مِرفاق
   (الوضع الليلي، الساعة، الأذان، تسجيل PWA)
========================================= */

/* ---------- الوضع الليلي ---------- */
(function initTheme() {
    const s = loadSettings();
    if (s.theme === "dark") document.body.classList.add("dark");
})();

function setupThemeButton() {
    const btn = document.getElementById("dark-light-btn");
    if (!btn) return;
    const sync = () => {
        const dark = document.body.classList.contains("dark");
        btn.innerHTML = dark ? mirfaqIcon("sun") + " <span>" + T("الوضع النهاري") + "</span>" : mirfaqIcon("moon") + " <span>" + T("الوضع الليلي") + "</span>";
    };
    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const s = loadSettings();
        s.theme = document.body.classList.contains("dark") ? "dark" : "light";
        saveSettings(s);
        sync();
    });
    sync();
}

/* ---------- أوضاع العرض ---------- */
function setupViewModes() {
    const simpleBtn = document.getElementById("simple-mode-btn");
    const focusBtn = document.getElementById("focus-mode-btn");
    simpleBtn?.addEventListener("click", () => {
        simpleBtn.classList.toggle("active-mode", document.body.classList.toggle("simple-mode"));
    });
    focusBtn?.addEventListener("click", () => {
        focusBtn.classList.toggle("active-mode", document.body.classList.contains("focus-mode"));
    });
}

/* ---------- التاريخ والوقت ---------- */
function startClock() {
    const dateEl = document.querySelector(".current-date");
    const timeEl = document.querySelector(".current-time");
    if (!dateEl && !timeEl) return;
    const update = () => {
        const now = new Date();
        const hijri = hijriDate();
        const greg = now.toLocaleDateString(mfLocale(), {
            weekday: "long", year: "numeric", month: "long", day: "numeric",
        });
        if (dateEl) dateEl.textContent = greg + " | " + hijri;
        if (timeEl) timeEl.textContent = formatClock(now);
    };
    update();
    setInterval(() => { if (!document.hidden) update(); }, 1000);
}

/* ---------- مشغل الأذان ---------- */
let adhanAudio = null;

function playAdhan(key, modeOverride) {
    stopAdhan();
    const conf = key ? prayerConf(key) : { mode: "full" };
    const mode = modeOverride || conf.mode;
    if (mode === "silent") return;
    // داخل تطبيق الأندرويد الأذان يُشغَّل من الخدمة الأصلية على قناة المنبه (حتى لا يتكرر الصوت)
    if (typeof isNativeApp === "function" && isNativeApp()) return;
    adhanAudio = new Audio(adhanSrcFor(mode, key));
    adhanAudio.play().catch(() => {
        // بعض المتصفحات تمنع التشغيل التلقائي قبل تفاعل المستخدم
    });
}

function stopAdhan() {
    try { if (typeof isNativeApp === "function" && isNativeApp() && window.MirfaqAndroid.stopAdhan) window.MirfaqAndroid.stopAdhan(); } catch (e) {}
    if (adhanAudio) {
        adhanAudio.pause();
        adhanAudio.currentTime = 0;
        adhanAudio = null;
    }
}

/* ---------- مراقبة دخول وقت الصلاة + التنبيه المسبق ---------- */
let lastPrayerMinute = null;
let lastReminderMinute = null;

function startAdhanWatcher(onPrayer, onReminder) {
    const check = () => {
        const settings = loadSettings();
        const { times } = getCurrentAndNext();
        const now = new Date();
        const minuteId = (t, tag) => tag + t.getDate() + ":" + t.getHours() + ":" + t.getMinutes();

        for (const p of PRAYERS) {
            const t = times[p.key];
            if (!t) continue;

            // التنبيه المسبق قبل الأذان
            const preMin = prayerConf(p.key).pre;
            if (preMin > 0 && p.key !== "sunrise" && prayerConf(p.key).on) {
                const rt = new Date(t.getTime() - preMin * 60000);
                if (rt <= now && now < new Date(rt.getTime() + 60000) && lastReminderMinute !== minuteId(t, "rem")) {
                    lastReminderMinute = minuteId(t, "rem");
                    if (typeof onReminder === "function") onReminder(p.key, preMin);
                }
            }

            // دخول الوقت
            if (settings.adhanOnPrayer && p.key !== "sunrise") {
                const sameMinute =
                    t.getFullYear() === now.getFullYear() &&
                    t.getMonth() === now.getMonth() &&
                    t.getDate() === now.getDate() &&
                    t.getHours() === now.getHours() &&
                    t.getMinutes() === now.getMinutes();
                if (sameMinute && lastPrayerMinute !== minuteId(t, "prayer")) {
                    lastPrayerMinute = minuteId(t, "prayer");
                    if (typeof onPrayer === "function") onPrayer(p.key);
                }
            }
        }
    };
    setInterval(check, 5000);
    check();
}

/* ---------- الواجهة الديناميكية حسب وقت اليوم ---------- */
function applyDynamicSky() {
    const s = loadSettings();
    if (s.theme === "dark") return; // الليلي له الأولوية
    const h = new Date().getHours();
    let cls = "sky-night";
    if (h >= 4 && h < 6) cls = "sky-fajr";
    else if (h >= 6 && h < 11) cls = "sky-morning";
    else if (h >= 11 && h < 16) cls = "sky-noon";
    else if (h >= 16 && h < 18) cls = "sky-sunset";
    document.body.classList.remove("sky-fajr", "sky-morning", "sky-noon", "sky-sunset", "sky-night");
    document.body.classList.add(cls);
}

/* ---------- إشعارات ---------- */
function notify(title, body) {
    const s = loadSettings();
    if (!s.notifications) return;
    if (!("Notification" in window)) return;
    if (Notification.permission === "granted") {
        new Notification(title, { body: body, icon: "icons/icon-192.png" });
    } else if (Notification.permission !== "denied") {
        Notification.requestPermission();
    }
}

/* ---------- تسجيل Service Worker (يعمل عند الاستضافة فقط) ---------- */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").catch(() => {});
    });
}

/* ---------- تشغيل ---------- */
document.addEventListener("DOMContentLoaded", () => {
    setupThemeButton();
    setupViewModes();
    startClock();
    applyDynamicSky();
    setInterval(applyDynamicSky, 300000);

    // زر إيقاف الأذان إن ظهر
    document.getElementById("stop-adhan")?.addEventListener("click", () => {
        stopAdhan();
        document.getElementById("adhan-modal").style.display = "none";
    });
});
