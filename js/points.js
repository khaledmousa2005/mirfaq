/* =========================================================
   مِرفاق — النقاط والمراتب والشارات
   كل الحساب محلي على الجهاز من سجلات المستخدم فقط
========================================================= */

/* جدول النقاط (قابل للتعديل من مكان واحد) */
const PT = {
    prayer: 10,        // كل صلاة فرض تُسجَّل "صليت"
    qada: 6,           // كل صلاة تُقضى (أقل من الحاضرة، تشجيعاً على القضاء لا على التأخير)
    fullDay: 25,       // مكافأة يوم كامل 5/5
    streakPerDay: 5,   // لكل يوم متتالٍ كامل
    streakCap: 35,     // أقصى مكافأة سلسلة يومياً
    tasbihPer10: 1,    // نقطة لكل 10 تسبيحات
    fastDay: 10,       // قضاء يوم صيام
    clearedMissed: 50, // إتمام قضاء كل الفوائت
};

/* المراتب */
const RANKS = [
    { key: "beginner", ar: "بداية الطريق", icon: "seedling", min: 0 },
    { key: "steady", ar: "المثابر", icon: "star", min: 150 },
    { key: "committed", ar: "الملتزم", icon: "flame", min: 400 },
    { key: "consistent", ar: "المواظب", icon: "gem", min: 900 },
    { key: "companion", ar: "رفيق الدرب", icon: "mosque", min: 1800 },
    { key: "mirfaq", ar: "رفيق مِرفاق", icon: "trophy", min: 3500 },
];

const BADGE_KEY = "mirfaq.badges";

function ptLoadJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); }
    catch (e) { return fallback; }
}

/* يحسب كل شيء مرة واحدة من السجلات */
function computeStats() {
    const log = loadLog();
    const tasbih = ptLoadJSON("mirfaq.tasbih", {});
    const missed = ptLoadJSON("mirfaq.missedPrayers", null);
    const fast = ptLoadJSON("mirfaq.missedFasting", { done: 0 });

    let prayed = 0, qada = 0, fullDays = 0, fajrDays = 0;
    Object.keys(log).forEach((day) => {
        const s = statsFor(log, day);
        prayed += s.prayed;
        qada += s.qada;
        if (s.prayed === 5) fullDays++;
        if ((log[day] || {}).fajr === "صليت") fajrDays++;
    });

    const streak = currentStreak(log);
    const tasbihTotal = tasbih.total || 0;
    const fastDone = fast.done || 0;
    const missedTotal = missed ? OBLIGATORY.reduce((s, k) => s + (missed[k] || 0), 0) : 0;
    const hadMissed = missed !== null;
    const clearedMissed = hadMissed && missedTotal === 0 && qada > 0;

    const parts = [
        { key: "prayers", label: "الصلوات المسجلة", points: prayed * PT.prayer },
        { key: "qada", label: "قضاء الفوائت", points: qada * PT.qada },
        { key: "fullDays", label: "أيام كاملة", points: fullDays * PT.fullDay },
        { key: "streak", label: "سلسلة الأيام", points: Math.min(fullDays, streak) * PT.streakPerDay },
        { key: "tasbih", label: "التسبيح", points: Math.floor(tasbihTotal / 10) * PT.tasbihPer10 },
        { key: "fasting", label: "قضاء الصيام", points: fastDone * PT.fastDay },
        { key: "cleared", label: "إتمام الفوائت", points: clearedMissed ? PT.clearedMissed : 0 },
    ];
    const total = parts.reduce((s, p) => s + p.points, 0);

    return { log, prayed, qada, fullDays, fajrDays, streak, tasbihTotal, fastDone, missedTotal, clearedMissed, total, parts };
}

function rankFor(points) {
    let idx = 0;
    RANKS.forEach((r, i) => { if (points >= r.min) idx = i; });
    const cur = RANKS[idx];
    const next = RANKS[idx + 1] || null;
    const span = next ? next.min - cur.min : 1;
    const done = next ? points - cur.min : 1;
    return { rank: cur, next, progress: next ? Math.min(1, done / span) : 1, toNext: next ? next.min - points : 0, index: idx };
}

/* الشارات: معيار كل شارة واضح ومحسوب من السجلات */
function badgeList(s) {
    return [
        { id: "first", icon: "seedling", title: "البداية", desc: "سجل أول صلاة", ok: s.prayed > 0 },
        { id: "fullday", icon: "star", title: "يوم كامل", desc: "5 صلوات في يوم واحد", ok: s.fullDays >= 1 },
        { id: "streak3", icon: "flame", title: "٣ أيام متتالية", desc: "سلسلة 3 أيام كاملة", ok: s.streak >= 3 },
        { id: "streak7", icon: "trophy", title: "أسبوع كامل", desc: "سلسلة 7 أيام كاملة", ok: s.streak >= 7 },
        { id: "streak30", icon: "mosque", title: "شهر كامل", desc: "سلسلة 30 يوماً كاملاً", ok: s.streak >= 30 },
        { id: "fajr3", icon: "moon", title: "فجر ثلاث ليالٍ", desc: "سجلت الفجر في وقته 3 أيام", ok: s.fajrDays >= 3 },
        { id: "tasbih100", icon: "beads", title: "١٠٠ تسبيحة", desc: "مجموع التسبيح", ok: s.tasbihTotal >= 100 },
        { id: "tasbih1000", icon: "gem", title: "١٠٠٠ تسبيحة", desc: "مجموع التسبيح", ok: s.tasbihTotal >= 1000 },
        { id: "qada10", icon: "clock", title: "قاضٍ ١٠ صلوات", desc: "قضيت 10 صلوات فائتة", ok: s.qada >= 10 },
        { id: "cleared", icon: "check", title: "إتمام الفوائت", desc: "أنهيت كل الصلوات الفائتة", ok: s.clearedMissed },
        { id: "fast", icon: "calendar", title: "قضاء يوم صيام", desc: "قضيت يوماً من الصيام الفائت", ok: s.fastDone >= 1 },
        { id: "points500", icon: "chart", title: "٥٠٠ نقطة", desc: "اجمع 500 نقطة", ok: s.total >= 500 },
    ];
}

/* يفتح الشارات الجديدة ويحفظ تاريخ الفتح، ويرجع الجديد لتنبيه المستخدم */
function syncBadges(s) {
    const saved = ptLoadJSON(BADGE_KEY, {});
    const fresh = [];
    const list = badgeList(s);
    const today = todayKey();
    list.forEach((b) => {
        if (b.ok && !saved[b.id]) { saved[b.id] = today; fresh.push(b); }
    });
    localStorage.setItem(BADGE_KEY, JSON.stringify(saved));
    return { list, saved, fresh };
}

function ptToast(text, icon) {
    let el = document.getElementById("pt-toast");
    if (!el) {
        el = document.createElement("div");
        el.id = "pt-toast";
        document.body.appendChild(el);
    }
    el.innerHTML = mirfaqIcon(icon || "trophy", 22) + " <span>" + text + "</span>";
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 3800);
}

function arNum(x) {
    return typeof arDigits === "function" ? arDigits(x) : String(x);
}
