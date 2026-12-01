/* =========================================
   الإحصائيات + سجل الإنجازات
========================================= */

function dayKeyOffset(offset) {
    const d = new Date(Date.now() + offset * 86400000);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function dayName(offset) {
    return new Date(Date.now() + offset * 86400000).toLocaleDateString(mfLocale(), { weekday: "short" });
}

function statsFor(log, day) {
    const entry = log[day] || {};
    let prayed = 0, qada = 0;
    OBLIGATORY.forEach((k) => {
        if (entry[k] === "صليت") prayed++;
        if (entry[k] === "قضيت") qada++;
    });
    return { prayed, qada };
}

function currentStreak(log) {
    let streak = 0;
    let ex = {}; try { ex = JSON.parse(localStorage.getItem("mirfaq.excused") || "{}"); } catch (e) {}
    for (let i = 0; i > -400; i--) {
        const s = statsFor(log, dayKeyOffset(i));
        if (ex[dayKeyOffset(i)] && s.prayed < 5) continue; // يوم عذر لا يقطع السلسلة
        if (s.prayed === 5) streak++;
        else if (i < 0) break; // اليوم غير مكتمل لا يكسر السلسلة
        else if (s.prayed + s.qada === 0 && i === 0) continue;
        else break;
    }
    return streak;
}

/* ---------- صفحة الإحصائيات ---------- */
document.addEventListener("DOMContentLoaded", () => {
    const barsEl = document.getElementById("week-bars");
    if (!barsEl) return;

    const s = computeStats();
    const log = s.log;

    // المرتبة
    const rk = rankFor(s.total);
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.innerHTML = v; };
    set("rank-icon", mirfaqIcon(rk.rank.icon, 32));
    set("rank-title", T(rk.rank.ar));
    set("rank-points", arNum(s.total));
    const fill = document.getElementById("rank-bar-fill");
    if (fill) fill.style.width = Math.round(rk.progress * 100) + "%";
    set("rank-next-label", rk.next ? mfFmt("toNextLabel", { r: T(rk.next.ar) }) : T("أعلى مرتبة"));
    set("rank-to-next", rk.next ? mfFmt("toNextPts", { n: arNum(rk.toNext) }) : "");
    const ladder = document.getElementById("rank-ladder");
    if (ladder) {
        ladder.innerHTML = RANKS.map((r, i) =>
            '<div class="rank-step' + (i <= rk.index ? " on" : "") + '">' + mirfaqIcon(r.icon, 20) + T(r.ar) + '</div>'
        ).join("");
    }
    // تفصيل النقاط
    const bd = document.getElementById("points-breakdown");
    if (bd) {
        bd.innerHTML = s.parts.map((p) =>
            '<div class="row"><span>' + T(p.label) + '</span><b>' + (p.points > 0 ? "+" : "") + arNum(p.points) + '</b></div>'
        ).join("") + '<div class="row"><span><strong>' + T("الإجمالي") + '</strong></span><b><strong>' + arNum(s.total) + '</strong></b></div>';
    }

    // آخر 7 أيام
    for (let i = -6; i <= 0; i++) {
        const d = statsFor(log, dayKeyOffset(i));
        const item = document.createElement("div");
        item.className = "bar-item";
        const n = d.prayed + d.qada;
        const heightPct = Math.round((n / 5) * 100);
        item.innerHTML =
            '<div class="bar" style="height:' + Math.max(6, heightPct * 1.3) + 'px" title="' + n + '/5"></div>' +
            '<div class="bar-label">' + dayName(i) + '<br>' + arNum(n) + '/5</div>';
        barsEl.appendChild(item);
    }

    const today = statsFor(log, dayKeyOffset(0));
    set("stat-today", arNum(today.prayed + today.qada) + "/5");
    set("stat-total", arNum(s.prayed + s.qada));
    set("stat-full-days", arNum(s.fullDays));
    set("stat-streak", arNum(s.streak));
    set("stat-tasbih", arNum(s.tasbihTotal));
    set("stat-missed", arNum(s.missedTotal));

    // هذا الشهر
    const prefix = dayKeyOffset(0).slice(0, 7);
    let mDays = 0, mPrayers = 0;
    Object.keys(log).forEach((day) => {
        if (!day.startsWith(prefix)) return;
        const d = statsFor(log, day);
        if (d.prayed + d.qada > 0) mDays++;
        mPrayers += d.prayed + d.qada;
    });
    const dayOfMonth = new Date().getDate();
    set("month-days", arNum(mDays));
    set("month-prayers", arNum(mPrayers));
    set("month-avg", (dayOfMonth > 0 ? Math.round((mPrayers / (dayOfMonth * 5)) * 100) : 0) + "%");

    // شجرة العادة + رسوم 30 يوماً و8 أسابيع
    try { drawHabit(log, s); } catch (e) {}

    // شارات جديدة
    const { fresh } = syncBadges(s);
    if (fresh.length) ptToast("شارة جديدة: " + T(fresh[0].title), fresh[0].icon);
});

/* ---------- صفحة الإنجازات ---------- */
function renderAchievements() {
    const grid = document.getElementById("badges-grid");
    if (!grid) return;

    const s = computeStats();
    const { list, saved, fresh } = syncBadges(s);

    grid.innerHTML = "";
    list.forEach((b) => {
        const el = document.createElement("div");
        el.className = "badge " + (b.ok ? "unlocked" : "locked");
        el.innerHTML = '<div class="emoji">' + mirfaqIcon(b.icon, 40) + '</div>' +
            '<div class="title">' + T(b.title) + '</div>' +
            '<div class="desc">' + T(b.desc) + '</div>' +
            (b.ok && saved[b.id] ? '<div class="date">' + saved[b.id] + '</div>' : '');
        grid.appendChild(el);
    });
    if (fresh.length) ptToast("شارة جديدة: " + T(fresh[0].title), fresh[0].icon);
}

document.addEventListener("DOMContentLoaded", renderAchievements);

/* ---------- شجرة العادة والرسوم البيانية ---------- */
function drawHabit(log, s) {
    const full = s.fullDays || 0, streak = s.streak || 0;
    const leaves = Math.min(60, full);
    let svg = '<svg viewBox="0 0 200 190" width="220" role="img" aria-label="شجرة العادة"><path d="M100 185 C98 150 96 130 100 96 C104 130 102 150 100 185Z" fill="#7a5a34"/>';
    svg += '<path d="M100 130 C86 118 78 112 70 104 M100 120 C114 108 124 102 132 94" stroke="#7a5a34" stroke-width="4" fill="none" stroke-linecap="round"/>';
    const rnd = (i) => { const x = Math.sin(i * 91.7 + 3.1) * 10000; return x - Math.floor(x); };
    for (let i = 0; i < leaves; i++) {
        const a = rnd(i) * Math.PI * 2, r = Math.sqrt(rnd(i + 99)) * 62;
        const cx = 100 + Math.cos(a) * r * 1.15, cy = 70 + Math.sin(a) * r * 0.85;
        svg += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (5 + rnd(i + 7) * 3).toFixed(1) + '" fill="' + (i % 7 === 0 ? "#e6c878" : (i % 2 ? "#0b6b4f" : "#2a9d78")) + '" opacity="0.92"/>';
    }
    if (!leaves) svg += '<circle cx="100" cy="92" r="5" fill="#2a9d78"/>';
    svg += "</svg>";
    document.getElementById("habit-tree").innerHTML = svg;
    document.getElementById("habit-note").textContent = leaves ? "ورقة لكل يوم أكملت فيه 5 صلوات: " + arNum(full) + " ورقة. سلسلتك الحالية " + arNum(streak) + " يوم." : "تنبت أول ورقة حين تكمل صلوات يوم كامل.";
    // 30 يوماً
    const W = 300, H = 110, n = 30, bw = W / n;
    let c = '<svg viewBox="0 0 ' + W + " " + (H + 16) + '" width="100%">';
    for (let i = -(n - 1); i <= 0; i++) {
        const d = statsFor(log, dayKeyOffset(i)), v = d.prayed + d.qada, k = i + n - 1;
        const h = v / 5 * H;
        c += '<rect x="' + (k * bw + 1.5).toFixed(1) + '" y="' + (H - h).toFixed(1) + '" width="' + (bw - 3).toFixed(1) + '" height="' + Math.max(1.5, h).toFixed(1) + '" rx="2" fill="' + (v === 5 ? "#c9a24a" : "#0b6b4f") + '" opacity="' + (v ? 1 : 0.18) + '"/>';
    }
    c += '<text x="2" y="' + (H + 13) + '" font-size="9" fill="currentColor" opacity=".6">قبل 30 يوماً</text><text x="' + (W - 2) + '" y="' + (H + 13) + '" font-size="9" text-anchor="end" fill="currentColor" opacity=".6">اليوم</text></svg>';
    document.getElementById("chart-30").innerHTML = c;
    // 8 أسابيع
    let w = '<svg viewBox="0 0 300 126" width="100%">', pts = [];
    for (let k = 7; k >= 0; k--) {
        let tot = 0;
        for (let j = 0; j < 7; j++) { const d = statsFor(log, dayKeyOffset(-(k * 7 + j))); tot += d.prayed + d.qada; }
        const pct = Math.round(tot / 35 * 100), idx = 7 - k, x = 20 + idx * 37, y = 100 - pct * 0.9;
        pts.push([x, y, pct]);
    }
    w += '<polyline fill="none" stroke="#0b6b4f" stroke-width="3" points="' + pts.map((p) => p[0] + "," + p[1]).join(" ") + '"/>';
    pts.forEach((p) => { w += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#c9a24a"/><text x="' + p[0] + '" y="' + (p[1] - 9) + '" font-size="10" text-anchor="middle" fill="currentColor">' + arNum(p[2]) + "%</text>"; });
    w += "</svg>";
    document.getElementById("chart-8w").innerHTML = w;
}
