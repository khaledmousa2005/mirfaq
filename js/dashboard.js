/* =========================================
   الصفحة الرئيسية - الصلوات والعد التنازلي
========================================= */

const PRAYER_ICONS = { fajr: "moon", sunrise: "sun", dhuhr: "sun", asr: "sun", maghrib: "crescent_star", isha: "star" };

/* زر "قضيت" يظهر فقط لمن لديه صلوات فائتة مسجلة (خطة قضاء) */
function hasQadaPlan() {
    try {
        const m = JSON.parse(localStorage.getItem("mirfaq.missedPrayers") || "{}");
        return ["fajr", "dhuhr", "asr", "maghrib", "isha"].some((k) => (m[k] || 0) > 0);
    } catch (e) { return false; }
}

/* ---------- بناء كروت الصلاة ---------- */
function renderPrayerCards() {
    const container = document.getElementById("prayer-cards");
    if (!container) return;
    const { times, next } = getCurrentAndNext();

    container.innerHTML = "";
    const showQada = hasQadaPlan();
    const todayLog = (loadLog() || {})[todayKey()] || {};
    PRAYERS.forEach((p) => {
        const t = times[p.key];
        if (!t) return;
        const card = document.createElement("div");
        card.className = "prayer-card" + (next === p.key ? " next" : "");
        card.dataset.prayer = p.key;

        const isSunrise = p.key === "sunrise"; const women = !!loadSettings().womenMode;
        card.innerHTML =
            '<h3><span class="p-ico">' + mirfaqIcon(PRAYER_ICONS[p.key] || "star", 18) + '</span>' + p.name + '</h3>' +
            '<p class="prayer-time">' + formatTime(t) + '</p>' +
            '<p class="countdown">--</p>' +
            ((isSunrise || women)
                ? '<div class="prayer-buttons"><small style="opacity:.7">' + (women && !isSunrise ? 'وضع العذر' : 'وقت الشروق') + '</small></div>'
                : '<div class="prayer-buttons">' +
                  '<button class="prayed-btn">صليت</button>' +
                  ((showQada || todayLog[p.key] === "قضيت") ? '<button class="qada-btn">قضيت</button>' : '') +
                  '</div>');
        container.appendChild(card);
    });

    restoreTodayButtons();
}

/* ---------- العد التنازلي ---------- */
function updateCountdowns() {
    const { times, next } = getCurrentAndNext();
    const now = new Date();

    document.querySelectorAll(".prayer-card").forEach((card) => {
        const key = card.dataset.prayer;
        const el = card.querySelector(".countdown");
        if (!el) return;
        if (next === key) {
            const t = times[key];
            let diff = t - now;
            if (diff < 0) diff = 0;
            el.textContent = "متبقي " + formatDiff(diff);
        } else {
            const t = times[key];
            el.textContent = t <= now ? "دخل وقتها" : "";
        }
    });

    // فجر الغد
    if (next === "fajrTomorrow") {
        const el = document.querySelector('.prayer-card[data-prayer="fajr"] .countdown');
        if (el) {
            let diff = times.fajrTomorrow - now;
            el.textContent = "متبقي " + formatDiff(diff);
        }
    }

    // البانر العلوي + الوقت المتبقي لخروج وقت الصلاة الحالية
    const { current } = getCurrentAndNext();
    const nextEl = document.getElementById("next-prayer-banner");
    const tNext = prayerTimeOf(next);
    const diffNext = tNext - now;
    if (nextEl) {
        nextEl.textContent = "الصلاة القادمة: " + prayerName(next) + " " + formatTime(tNext) +
            " (بعد " + formatDiff(diffNext) + ")";
    }

    // بطاقة البطل
    const hn = document.getElementById("hero-name");
    if (hn) {
        hn.textContent = prayerName(next);
        document.getElementById("hero-time").textContent = formatTime(tNext);
        document.getElementById("hero-count").textContent = formatDiff(diffNext);
        const ring = document.getElementById("ring-fg");
        if (ring) {
            const prev = current ? prayerTimeOf(current) : null;
            const span = prev ? (tNext - prev) : 6 * 3600000;
            const frac = Math.min(1, Math.max(0, 1 - diffNext / span));
            ring.style.strokeDashoffset = String(326.7 * (1 - frac));
        }
    }
    updateTodayProgress();

    const leftEl = document.getElementById("time-left-banner");
    if (leftEl && current) {
        leftEl.textContent = "المتبقي لخروج وقت " + prayerName(current) + ": " + formatDiff(diffNext);
        leftEl.style.color = diffNext < 30 * 60000 ? "#e74c3c" : (diffNext < 60 * 60000 ? "#e67e22" : "");
        const curCard = document.querySelector('.prayer-card[data-prayer="' + current + '"]');
        if (curCard && current !== "sunrise") {
            curCard.classList.toggle("leaving", diffNext < 60 * 60000 && diffNext >= 30 * 60000);
            curCard.classList.toggle("leaving-late", diffNext < 30 * 60000);
        }
    }
}

/* ---------- أزرار صليت / قضيت ---------- */
function setupPrayerButtons() {
    document.getElementById("prayer-cards")?.addEventListener("click", (e) => {
        const btn = e.target.closest(".prayed-btn, .qada-btn");
        if (!btn) return;
        const card = btn.closest(".prayer-card");
        const key = card.dataset.prayer;
        const status = btn.classList.contains("prayed-btn") ? "صليت" : "قضيت";

        const log = loadLog();
        const day = todayKey();
        if (!log[day]) log[day] = {};
        log[day][key] = status;
        saveLog(log);
        if (typeof isNativeApp === "function" && isNativeApp()) { try { MirfaqAndroid.markPrayerDone(day, key); } catch (e) {} if (typeof pushNativeAlarms === "function") pushNativeAlarms(); }

        // "قضيت" تنقص عدّاد الصلوات الفائتة لنفس الصلاة
        if (status === "قضيت") {
            try {
                const m = JSON.parse(localStorage.getItem("mirfaq.missedPrayers") || "{}");
                if ((m[key] || 0) > 0) {
                    m[key] -= 1;
                    localStorage.setItem("mirfaq.missedPrayers", JSON.stringify(m));
                }
            } catch (err) {}
        }

        // تعطيل الزرين معاً بعد التسجيل
        card.querySelectorAll(".prayed-btn, .qada-btn").forEach((b) => {
            b.disabled = true;
            if (b === btn) { b.innerHTML = mirfaqIcon("check", 18) + " " + status; b.classList.add("done-state"); }
        });

        const modal = document.getElementById("star-modal");
        if (modal) modal.style.display = "flex";
    });

    document.getElementById("close-star-modal")?.addEventListener("click", () => {
        document.getElementById("star-modal").style.display = "none";
    });
}

function restoreTodayButtons() {
    const log = loadLog();
    const day = todayKey();
    if (!log[day]) return;
    document.querySelectorAll(".prayer-card").forEach((card) => {
        const key = card.dataset.prayer;
        const status = log[day][key];
        if (!status) return;
        card.querySelectorAll(".prayed-btn, .qada-btn").forEach((b) => {
            b.disabled = true;
            if ((b.classList.contains("prayed-btn") && status === "صليت") ||
                (b.classList.contains("qada-btn") && status === "قضيت")) {
                b.innerHTML = mirfaqIcon("check", 18) + " " + status; b.classList.add("done-state");
            }
        });
    });
}

/* ---------- نصيحة اليوم ---------- */
function setupTips() {
    const tipBtn = document.getElementById("new-tip-btn");
    const tipText = document.getElementById("daily-tip-text");
    if (!tipBtn || !tipText) return;
    // نصيحة ثابتة لليوم
    const dayIdx = Math.floor(Date.now() / 86400000) % TIPS.length;
    tipText.textContent = TIPS[dayIdx];
    tipBtn.addEventListener("click", () => {
        const random = Math.floor(Math.random() * TIPS.length);
        tipText.textContent = TIPS[random];
    });
}

/* ---------- تنبيه الصيام ---------- */
function setupFastingAlert() {
    const btn = document.getElementById("smart-fasting-btn");
    const modal = document.getElementById("fasting-modal");
    if (!btn || !modal) return;
    btn.addEventListener("click", () => {
        modal.style.display = "flex";
        notify(T("مِرفاق"), T("تذكير: صيام غداً"));
    });
    modal.querySelector(".close")?.addEventListener("click", () => {
        modal.style.display = "none";
    });
    document.getElementById("fasting-count")?.addEventListener("change", (e) => {
        const log = JSON.parse(localStorage.getItem("mirfaq.missedFasting") || "{}");
        log.planned = Number(e.target.value) || 0;
        localStorage.setItem("mirfaq.missedFasting", JSON.stringify(log));
    });
}

/* ---------- الأذان عند دخول الوقت ---------- */
function onPrayerTime(key) {
    if (!prayerConf(key).on) return;
    playAdhan(key);
    const modal = document.getElementById("adhan-modal");
    if (modal) {
        modal.querySelector(".adhan-prayer-name").textContent = mfFmt("adhanNow", { p: prayerName(key) });
        modal.style.display = "flex";
    }
    notify(T("مِرفاق"), mfFmt("adhanNow", { p: prayerName(key) }));
}

/* ---------- تشغيل ---------- */
document.addEventListener("DOMContentLoaded", () => {
    renderPrayerCards();
    updateCountdowns();
    setInterval(() => { if (!document.hidden) updateCountdowns(); }, 1000);
    // تحديث الكروت كل دقيقة (لانتقال "القادمة")
    setInterval(renderPrayerCards, 60000);

    setupPrayerButtons();
    setupTips();
    setupFastingAlert();
    startAdhanWatcher(onPrayerTime, onPreReminder);
    renderQibla();
    renderSeasonal();
    setupFocusOverlay();

    // اسم المدينة الحالية
    const locEl = document.getElementById("current-location");
    if (locEl) locEl.innerHTML = mirfaqIcon("compass", 18) + " " + getLocation().name;
});

/* ---------- تنبيه ما قبل الأذان ---------- */
function onPreReminder(key, mins) {
    const beep = new Audio("audio/beep.mp3");
    beep.play().catch(() => {});
    notify(T("مِرفاق"), mfFmt("soon", { m: mins, p: prayerName(key) }));
}

/* ---------- القبلة ---------- */
function renderQibla() {
    const degEl = document.getElementById("qibla-deg");
    if (!degEl) return;
    const deg = qiblaDegrees();
    degEl.textContent = mfFmt("deg", { d: Math.round(deg) });
    const arrow = document.getElementById("qibla-arrow");
    if (arrow) arrow.style.transform = "translate(-50%, -100%) rotate(" + deg + "deg)";
    // بوصلة الجهاز إن وُجدت (تتطلب إذن على iOS)
    const btn = document.getElementById("qibla-compass-btn");
    if (btn) { btn.textContent = "فتح البوصلة"; btn.addEventListener("click", () => { location.href = "qibla.html"; }); }
    if (false) {
        btn.addEventListener("click", () => {
            const start = () => {
                window.addEventListener("deviceorientationabsolute", rotateWithCompass, true);
                window.addEventListener("deviceorientation", rotateWithCompass, true);
                btn.textContent = mfFmt("compass");
            };
            if (typeof DeviceOrientationEvent.requestPermission === "function") {
                DeviceOrientationEvent.requestPermission().then((r) => { if (r === "granted") start(); });
            } else start();
        });
    } else if (btn) {
        btn.style.display = "none";
    }
}

function rotateWithCompass(e) {
    let heading = e.webkitCompassHeading != null ? e.webkitCompassHeading : (e.alpha != null ? 360 - e.alpha : null);
    if (heading == null) return;
    const deg = qiblaDegrees() - heading;
    const arrow = document.getElementById("qibla-arrow");
    if (arrow) arrow.style.transform = "translate(-50%, -100%) rotate(" + deg + "deg)";
}

/* ---------- المناسبات الموسمية ---------- */
function renderSeasonal() {
    const box = document.getElementById("seasonal-banner");
    if (!box) return;
    const events = seasonalInfo();
    if (events.length === 0) { box.style.display = "none"; return; }
    box.innerHTML = events.map((e) => "<p>" + e.text + "</p>").join("");

    // في رمضان: عداد الإفطار والسحور
    if (events.some((e) => e.type === "ramadan")) {
        const { times } = getCurrentAndNext();
        const now = new Date();
        const line = document.createElement("p");
        const fmt = (ms) => {
            const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000);
            return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
        };
        if (now < times.fajr) line.textContent = T("باقي على الإمساك (الفجر):") + " " + fmt(times.fajr - now);
        else if (now < times.maghrib) line.textContent = T("باقي على الإفطار (المغرب):") + " " + fmt(times.maghrib - now);
        else line.textContent = T("تقبل الله صيامكم");
        box.appendChild(line);
    }
}

/* ---------- وضع التركيز ---------- */
function setupFocusOverlay() {
    const overlay = document.getElementById("focus-overlay");
    if (!overlay) return;
    document.getElementById("focus-mode-btn")?.addEventListener("click", () => {
        overlay.style.display = "flex";
        document.body.classList.remove("focus-mode");
        updateFocusOverlay();
    });
    document.getElementById("close-focus-overlay")?.addEventListener("click", () => {
        overlay.style.display = "none";
    });
}

function updateFocusOverlay() {
    const clockEl = document.getElementById("focus-clock");
    if (!clockEl) return;
    const tick = () => {
        clockEl.textContent = formatClock(new Date());
        const { next } = getCurrentAndNext();
        const nEl = document.getElementById("focus-next");
        if (nEl) nEl.textContent = mfFmt("next", { p: prayerName(next), t: formatTime(prayerTimeOf(next)) });
        const qEl = document.getElementById("focus-qibla");
        if (qEl) qEl.textContent = mfFmt("qibla", { d: Math.round(qiblaDegrees()) });
    };
    tick();
    setInterval(() => {
        if (document.getElementById("focus-overlay").style.display === "flex") tick();
    }, 1000);
}


/* ---------- تقدم اليوم ---------- */
function updateTodayProgress() {
    const txt = document.getElementById("progress-text");
    if (!txt) return;
    let done = 0;
    const day = (loadLog() || {})[todayKey()] || {};
    ["fajr", "dhuhr", "asr", "maghrib", "isha"].forEach((k) => { if (day[k]) done++; });
    txt.textContent = arDigits(done) + " / " + arDigits(5);
    const f = document.getElementById("progress-fill");
    if (f) f.style.width = (done / 5 * 100) + "%";
}
