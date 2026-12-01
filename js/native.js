/* =========================================
   جسر تطبيق الأندرويد - أذان في الخلفية
   يعمل فقط داخل تطبيق مِرفاق APK
========================================= */

function isNativeApp() {
    return typeof window.MirfaqAndroid !== "undefined" && window.MirfaqAndroid.isNative();
}

/* شهر هجري (أم القرى) لتاريخ معيّن مع ضبط الفرق */
function hijriMonthOf(date) {
    try {
        const d = new Date(date.getTime() + (loadSettings().hijriOffset || 0) * 86400000);
        return parseInt(new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { month: "numeric" }).format(d), 10);
    } catch (e) { return 0; }
}

/* يجمع مواقيت ٥ أيام قادمة ويرسلها للتطبيق لجدولتها كمنبهات نظام (بالوقت الفعلي، فلا تتأثر بتغيير الصيفي/الشتوي) */
/* شاشة الأذان: اختيار الشكل (تلقائي حسب الصلاة / عشوائي / ثابت) وبناء رابط الصفحة */
const MF_ADHAN_STYLES = [["fajr", "فجر"], ["maghrib", "مغرب"], ["isha", "عشاء"], ["geo", "هندسي أخضر وذهبي"], ["dunes", "كثبان"], ["calli", "خط عربي"]];
function adhanScreenPage(key, time, date) {
    const s = loadSettings(), a = s.ads || {};
    if (!a.on) return "";
    let st = a.style || "auto";
    const AUTO = { fajr: "fajr", dhuhr: "geo", asr: "dunes", maghrib: "maghrib", isha: "isha" };
    if (st === "auto") st = (key === "dhuhr" && date && date.getDay() === 5) ? "calli" : (AUTO[key] || "fajr");
    else if (st === "random") st = MF_ADHAN_STYLES[Math.floor(Math.random() * MF_ADHAN_STYLES.length)][0];
    const hh = time ? String(time.getHours()).padStart(2, "0") + ":" + String(time.getMinutes()).padStart(2, "0") : "";
    const c = (typeof prayerConf === "function") ? prayerConf(key) : {};
    return "adhan-screen.html?style=" + st + (key === "dhuhr" && date && date.getDay() === 5 ? "&fri=1" : "") + "&k=" + key + (hh ? "&t=" + hh : "") + "&iq=" + (c.iqama > 0 ? c.iqama : (s.iqamaDefault || 0));
}
function pushNativeAlarms() {
    if (!isNativeApp()) return;
    const s = loadSettings();
    const alarms = [];
    const names = { fajr: "الفجر", dhuhr: "الظهر", asr: "العصر", maghrib: "المغرب", isha: "العشاء" };
    const fut = (t) => t && t.getTime() > Date.now();
    const extra = (title, text, t, open, more) => { if (fut(t)) alarms.push(Object.assign({ name: title, title: title, text: text, time: t.getTime(), reminder: true, extra: true, open: open || "" }, more || {})); };
    const DAYS = 10;
    const VX = s.voiceX || {};
    const vx = (k) => (s.voice && VX[k] ? { clip: "v_" + s.voice + "_" + k } : {});
    const nlog = loadLog();
    for (let d = 0; d < DAYS; d++) {
        const date = new Date(Date.now() + d * 86400000);
        const pt = computePrayerTimes(date);
        const nx = computePrayerTimes(new Date(date.getTime() + 86400000));
        const ramadan = hijriMonthOf(pt.fajr || date) === 9 || hijriMonthOf(pt.maghrib || date) === 9;
        if (s.adhanOnPrayer) {
            Object.keys(names).forEach((key) => {
                const t = pt[key];
                const c = prayerConf(key);
                if (!t || !c.on) return;
                if (fut(t)) {
                    alarms.push(Object.assign({ name: names[key], key: key, time: t.getTime(), reminder: false, mode: c.mode, sound: c.sound, vol: ((s.x || {}).vol || {})[key] || 100, screen: adhanScreenPage(key, t, t) }, (c.mode === "voice" && s.voice) ? { clip: "v_" + s.voice + "_now_" + key } : {}));
                }
                const cu = (s.cue || {})[key];
                if (s.voice && cu && cu.style && cu.min > 0) extra("تنبيه صوتي", (cu.style === "near" ? "اقتربت صلاة " : "بعد قليل صلاة ") + names[key], new Date(t.getTime() - cu.min * 60000), "", { clip: "v_" + s.voice + "_" + cu.style + "_" + key });
                const X = s.x || {};
                if (X.ready > 0) extra("استعد للصلاة", "استعد لصلاة " + names[key], new Date(t.getTime() - X.ready * 60000), "", s.voice ? { clip: "v_" + s.voice + "_ready" } : { pre: true });
                if (X.iqSoon > 0 && c.iqama > X.iqSoon && c.mode !== "silent") extra("الإقامة", "اقتربت إقامة صلاة " + names[key], new Date(t.getTime() + (c.iqama - X.iqSoon) * 60000), "", s.voice ? { clip: "v_" + s.voice + "_iqama_soon" } : { tone: true });
                if (c.pre > 0) extra("تذكير بالصلاة", "استعد لصلاة " + names[key], new Date(t.getTime() - c.pre * 60000), "", { pre: true });
                if (c.iqama > 0 && c.mode !== "silent") extra("الإقامة", "اقتربت إقامة صلاة " + names[key], new Date(t.getTime() + c.iqama * 60000), "", Object.assign({ tone: true }, (s.voice && (s.voiceX || {}).iqama) ? { clip: "v_" + s.voice + "_iqama" } : {}));
                if (c.nag > 0) {
                    const dk = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
                    if (!((nlog[dk] || {})[key])) extra("هل صليت " + names[key] + "؟", "تذكير بالصلاة", new Date(t.getTime() + c.nag * 60000), "", { nag: true, key: key, day: dk, pname: names[key] });
                }
                if (s.postAzkarMin > 0) extra("أذكار بعد الصلاة", "حان وقت أذكار ما بعد صلاة " + names[key], new Date(t.getTime() + s.postAzkarMin * 60000), "azkar.html");
            });
        }
        if (s.voice && VX.sunrise > 0 && pt.sunrise) extra("الشروق", "الشمس ستشرق بعد قليل", new Date(pt.sunrise.getTime() - VX.sunrise * 60000), "", { clip: "v_" + s.voice + "_sunrise" });
        const XR = s.x || {};
        const atT = (hhmm) => { const m = /^(\d+):(\d+)/.exec(hhmm || ""); if (!m) return null; const z = new Date(date); z.setHours(+m[1], +m[2], 0, 0); return z; };
        if (s.extraDuha && pt.sunrise) {
            let dt = new Date(pt.sunrise.getTime() + (XR.duhaMin == null ? 20 : XR.duhaMin) * 60000);
            if (XR.duhaRule === "fixed") dt = atT(XR.duhaT || "09:00");
            extra("صلاة الضحى", "دخل وقت صلاة الضحى", dt, "", vx("duha"));
        }
        if (s.extraFriday && date.getDay() === 5 && pt.sunrise) extra("يوم الجمعة", "أكثروا من الصلاة على النبي ﷺ، ولا تنسوا سورة الكهف", new Date(pt.sunrise.getTime() + 90 * 60000), "quran.html", vx("friday"));
        const X2 = s.x || {};
        const at = (hhmm) => { const m = /^(\d+):(\d+)/.exec(hhmm || ""); if (!m) return null; const z = new Date(date); z.setHours(+m[1], +m[2], 0, 0); return z; };
        const op = X2.azOpen === false ? "" : "azkar.html";
        if (X2.azM) extra("أذكار الصباح", "حان وقت أذكار الصباح", at(X2.azMT || "06:30"), op);
        if (X2.azE) extra("أذكار المساء", "حان وقت أذكار المساء", at(X2.azET || "17:30"), op);
        if (X2.azS) extra("أذكار النوم", "حان وقت أذكار النوم", at(X2.azST || "22:30"), op);
        if (X2.sal && (X2.salDays === "all" || date.getDay() === 5)) {
            const cnt = Math.max(1, X2.salN || 3), a = X2.salFrom == null ? 9 : X2.salFrom, b = Math.max(a + 1, X2.salTo == null ? 21 : X2.salTo);
            for (let i = 0; i < cnt; i++) { const z = new Date(date); z.setHours(a, 0, 0, 0); extra("الصلاة على النبي ﷺ", "اللهم صلِّ وسلِّم على نبينا محمد", new Date(z.getTime() + ((b - a) * 3600000) * (i + 0.5) / cnt), "", s.voice ? { clip: "v_" + s.voice + "_salawat" } : { tone: true }); }
        }
        if (X2.kahf && date.getDay() === 5) extra("سورة الكهف", "لا تنسَ قراءة سورة الكهف اليوم", at(X2.kahfT || "09:00"), "quran.html", s.voice ? { clip: "v_" + s.voice + "_kahf" } : { tone: true });
        if (X2.fl) {
            const cnt = Math.min(8, Number(X2.flLv) >= 20 ? 8 : Number(X2.flLv) >= 14 ? 8 : Number(X2.flLv) >= 7 ? 5 : 2);
            const L = ["سبحان الله وبحمده، سبحان الله العظيم", "أستغفر الله وأتوب إليه", "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير", "اللهم صلِّ وسلِّم على نبينا محمد", "لا حول ولا قوة إلا بالله", "حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم"];
            for (let i = 0; i < cnt; i++) { const z = new Date(date); z.setHours(8, 0, 0, 0); extra("ذكر", L[(i + d) % L.length], new Date(z.getTime() + 13 * 3600000 * (i + 0.5) / cnt), "azkar.html"); }
        }
        if (s.extraQiyam) {
            let q = pt.lastThird || (pt.maghrib && nx.fajr ? new Date(nx.fajr.getTime() - (nx.fajr - pt.maghrib) / 3) : null);
            let qt = "بدأ الثلث الأخير من الليل، وقت الدعاء والاستغفار";
            if (XR.qRule === "mid" && pt.maghrib && nx.fajr) { q = new Date(pt.maghrib.getTime() + (nx.fajr - pt.maghrib) / 2); qt = "منتصف الليل، وقت قيام الليل"; }
            else if (XR.qRule === "fixed") { q = atT(XR.qT || "03:00"); qt = "حان موعد قيام الليل الذي حددته"; }
            if (q) extra("قيام الليل", qt, q, "", vx("qiyam"));
        }
        if (s.fajrAlarm && pt.fajr && fut(new Date(pt.fajr.getTime() + (s.fajrOffset || 0) * 60000))) {
            alarms.push({ name: "الفجر", key: "fajrAlarm", time: pt.fajr.getTime() + (s.fajrOffset || 0) * 60000, reminder: false, fajrAlarm: true, challenge: s.fajrChallenge || "math", mode: "full", sound: prayerConf("fajr").sound });
        }
        if (ramadan) {
            if (s.ramadanSuhoor > 0 && pt.fajr) extra("السحور", "اقترب وقت الإمساك (الفجر)", new Date(pt.fajr.getTime() - s.ramadanSuhoor * 60000), "tools.html");
            if (s.ramadanIftar > 0 && pt.maghrib) extra("الإفطار", "اقترب أذان المغرب، جهّز إفطارك وادعُ الله", new Date(pt.maghrib.getTime() - s.ramadanIftar * 60000));
        }
    }
    if (alarms.length === 0) {
        if (isNativeApp()) { /* لا شيء للجدولة */ }
        window.MirfaqAndroid.cancelAlarms();
        return;
    }
    alarms.sort((a, b) => a.time - b.time);
    window.MirfaqAndroid.scheduleAlarms(JSON.stringify({
        sound: s.adhanSound,
        enabled: true,
        silence: s.silenceAfterMin || 0,
        ongoing: !!(s.x || {}).ongoing,
        flip: !!s.flipSilence,
        alarms: alarms,
    }));
}

/* حالة الأذونات للعرض في الإعدادات */
function nativePermissionStatus() {
    if (!isNativeApp()) return null;
    return {
        exact: window.MirfaqAndroid.canScheduleExact(),
        notifications: window.MirfaqAndroid.notificationsGranted(),
        batteryOk: !window.MirfaqAndroid.batteryOptimized(),
        sdk: window.MirfaqAndroid.sdkVersion(),
    };
}

/* تشخيص الأذان: يعرض آخر جدولة وآخر انطلاق وسجل الأحداث داخل الإعدادات */
function renderAdhanDiag() {
    if (!isNativeApp() || !window.MirfaqAndroid.adhanDiag) return;
    let d = {};
    try { d = JSON.parse(window.MirfaqAndroid.adhanDiag() || "{}"); } catch (e) { return; }
    const el = document.getElementById("perm-sched");
    if (!el) return;
    const hm = (t) => t ? new Date(t).toLocaleString("ar-EG", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: true }) : "—";
    el.textContent = d.enabled === false
        ? "متوقفة"
        : (d.future > 0 ? (d.future + " منبه قادم، القادم " + (d.nextName || "") + " " + hm(d.nextAt)) : "مفيش منبهات مجدولة");
    const det = document.getElementById("perm-sched-detail");
    if (det) {
        const bits = [];
        bits.push("آخر جدولة: " + hm(d.lastSched));
        bits.push("آخر انطلاق: " + (d.lastFire ? hm(d.lastFire) + " — " + (d.lastResult || "") : "ولا مرة"));
        bits.push("نوع الجدولة: " + (d.schedExact ? "دقيقة ✓" : "تقديرية (النظام مش سامح بالدقيقة)"));
        bits.push("صوت المنبه: " + (d.alarmVol != null ? d.alarmVol + "/" + d.alarmVolMax : "—") + (d.ringer === 0 ? " — الهاتف صامت" : ""));
        det.textContent = bits.join(" · ");
    }
    const ce = document.getElementById("perm-cfg");
    if (ce && window.mfCfgStatus) {
        const c = window.mfCfgStatus();
        ce.textContent = c ? (c.r + " · " + new Date(c.t).toLocaleString("ar-EG", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: true }) + " · نسخة الملف " + c.v + (c.x ? " · " + c.x : "") + " · " + c.w + (c.b ? " · الإعلان الآن: " + c.b : "")) : "لم يُحاول بعد";
    }
    const og = document.getElementById("perm-ongoing");
    if (og) og.textContent = !d.ongoingPref ? "مقفول في الإعدادات (فعّله من تبويب التذكيرات ثم احفظ)" : (d.notifOk === false ? "مفعّل لكن إشعارات التطبيق مقفولة من إعدادات الموبايل ✗" : (d.ongoingShown ? "ظاهر الآن ✓" : (d.future > 0 ? "مفعّل لكن لم يظهر بعد: افتح التطبيق مرة" : "مفيش صلاة قادمة مجدولة")));
    const je = document.getElementById("perm-jserr");
    if (je) { let a = []; try { a = JSON.parse(localStorage.getItem("mirfaq.jsErrors") || "[]"); } catch (e) {} je.textContent = a.length ? a.join(" | ") : "لا أخطاء ✓"; }
    const logEl = document.getElementById("diag-log");
    if (logEl) logEl.textContent = d.log || "—";
}

/* صلوات سجّلها المستخدم من إشعار "صليت" أثناء إغلاق التطبيق */
function drainNativeLogs() {
    if (!isNativeApp() || !window.MirfaqAndroid.takePendingLogs) return;
    try {
        const arr = JSON.parse(window.MirfaqAndroid.takePendingLogs() || "[]");
        if (!arr.length) return;
        const log = loadLog();
        arr.forEach((o) => { if (!log[o.day]) log[o.day] = {}; if (!log[o.day][o.key]) log[o.day][o.key] = "صليت"; });
        saveLog(log);
    } catch (e) {}
}
document.addEventListener("DOMContentLoaded", () => {
    if (!isNativeApp()) return;
    // لو فُقدت الإعدادات من تخزين الـ WebView نرجعها من النسخة الاحتياطية الأصلية
    try {
        if (!localStorage.getItem("mirfaq.settings") && window.MirfaqAndroid.loadBackup) {
            const bk = window.MirfaqAndroid.loadBackup();
            if (bk && bk.length > 2) { JSON.parse(bk); localStorage.setItem("mirfaq.settings", bk); location.reload(); return; }
        } else if (localStorage.getItem("mirfaq.settings") && window.MirfaqAndroid.saveBackup) {
            window.MirfaqAndroid.saveBackup(localStorage.getItem("mirfaq.settings"));
        }
    } catch (e) {}
    drainNativeLogs();
    document.body.classList.add("native-app");
    pushNativeAlarms();

    // قسم أذونات الأندرويد في صفحة الإعدادات
    const box = document.getElementById("native-alarms-card");
    if (box) {
        box.style.display = "";
        const refresh = () => {
            const st = nativePermissionStatus();
            document.getElementById("perm-exact").textContent = st.exact ? "مسموح ✓" : "غير مسموح ✗";
            document.getElementById("perm-notif").textContent = st.notifications ? "مسموح ✓" : "غير مسموح ✗";
            document.getElementById("perm-battery").textContent = st.batteryOk ? "مستثنى ✓" : "تحسين البطارية مفعّل (قد يمنع الأذان)";
            try { renderAdhanDiag(); } catch (e) {}
        };
        document.getElementById("btn-perm-exact")?.addEventListener("click", () => {
            window.MirfaqAndroid.openExactAlarmSettings();
        });
        document.getElementById("btn-perm-notif")?.addEventListener("click", () => {
            window.MirfaqAndroid.requestNotifications();
            setTimeout(refresh, 1000);
        });
        document.getElementById("btn-perm-oem")?.addEventListener("click", () => { try { window.MirfaqAndroid.openOemAutostart(); } catch (e) {} });
        document.getElementById("btn-perm-battery")?.addEventListener("click", () => {
            window.MirfaqAndroid.openBatterySettings();
        });
        document.getElementById("save-settings")?.addEventListener("click", () => {
            setTimeout(() => { try { if (!window.MirfaqAndroid.notificationsGranted()) window.MirfaqAndroid.requestNotifications(); } catch (e) {} }, 700);
            setTimeout(pushNativeAlarms, 300);
            setTimeout(() => { try { window.MirfaqAndroid.refreshOngoing(); } catch (e) {} }, 900);
            setTimeout(refresh, 1200);
        });
        document.getElementById("btn-test-alarm")?.addEventListener("click", () => {
            const ok = window.MirfaqAndroid.testAlarmIn(60);
            const msg = document.getElementById("test-alarm-msg");
            if (msg) {
                msg.style.display = "";
                msg.textContent = ok
                    ? "تم جدولة منبه حقيقي بعد دقيقة. اقفل الشاشة أو سيبه في الخلفية، والأذان لازم يرن. لو مجاش، ابعتلي صورة من «سجل الأذان» تحت."
                    : "مقدرتش أجدول الاختبار. جرّب تفتح صلاحية المنبهات الدقيقة فوق.";
            }
            setTimeout(refresh, 4000);
            setTimeout(refresh, 75000);
        });
        refresh();
    }
});

window.mfPermChanged = function () { try { pushNativeAlarms(); renderAdhanDiag(); } catch (e) {} };


/* تحذير أحمر في الصفحة الرئيسية لو في شيء يمنع الأذان من الرنين */
(function mfAdhanWarn() {
    if (!/index\.html$|\/$/.test(location.pathname)) return;
    const run = () => {
        try {
            if (!window.MirfaqAndroid || !window.MirfaqAndroid.isNative || !window.MirfaqAndroid.isNative()) return;
            const d = JSON.parse(window.MirfaqAndroid.adhanDiag() || "{}");
            const bad = [];
            if (d.enabled === false) bad.push("الأذان متوقف من الإعدادات");
            if (d.notifOk === false) bad.push("إشعارات التطبيق مقفولة من إعدادات الموبايل");
            if (d.future === 0) bad.push("مفيش أي منبه مجدول، افتح الإعدادات واضغط حفظ");
            if (d.alarmVolMax > 0 && d.alarmVol === 0) bad.push("صوت المنبه على الموبايل صفر");
            if (window.MirfaqAndroid.batteryOptimized && window.MirfaqAndroid.batteryOptimized()) bad.push("البطارية بتقيّد التطبيق: من الإعدادات اختار استثناء وفتح التشغيل التلقائي");
            const old = document.getElementById("mf-adhan-warn"); if (old) old.remove();
            if (!bad.length) return;
            const main = document.querySelector("main"); if (!main) return;
            const el = document.createElement("div"); el.id = "mf-adhan-warn";
            el.style.cssText = "margin:10px 12px 0;padding:10px 14px;border-radius:14px;background:#8a2f2f;color:#fff;font-size:.9rem;line-height:1.7";
            el.textContent = "⚠ الأذان ممكن ميرنش: " + bad.join(" • ");
            el.onclick = () => { location.href = "settings.html"; };
            main.insertBefore(el, main.firstChild);
        } catch (e) {}
    };
    window.addEventListener("load", () => setTimeout(run, 1500));
})();
