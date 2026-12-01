/* صفحات إضافية: دعاء حسب الحال، إمساكية رمضان وسجل الصيام */
document.addEventListener("DOMContentLoaded", () => {
  // --- دعاء على قدر حالك ---
  const chips = document.getElementById("mood-chips");
  if (chips) chips.addEventListener("click", (e) => {
    const b = e.target.closest(".mood-chip"); if (!b) return;
    chips.querySelectorAll(".mood-chip").forEach((x) => x.classList.toggle("on", x === b));
    document.querySelectorAll(".mood-sec").forEach((s) => { s.style.display = s.dataset.m === b.dataset.m ? "" : "none"; });
  });
  // --- رمضان ---
  const tbl = document.getElementById("ram-body");
  if (tbl) {
    const ar = (x) => arDigits(x);
    const dayMs = 86400000;
    // أقرب أول رمضان قادم أو جارٍ
    const hj = (d) => hjOf(d);
    let probe = new Date(); probe.setHours(12, 0, 0, 0);
    let first = null;
    for (let k = -30; k <= 400 && !first; k++) { const t = new Date(probe.getTime() + k * dayMs); const x = hj(t); if (x.m === 9 && x.d === 1) first = t; }
    if (!first) { tbl.innerHTML = "<tr><td>تعذر الحساب</td></tr>"; return; }
    const hy = hj(first).y;
    document.getElementById("ram-title").textContent = "رمضان " + ar(hy) + " هـ";
    const key = "mirfaq.ramadan." + hy;
    let log = {}; try { log = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) {}
    const loc = getLocation();
    const imsakMin = loadSettings().imsakMin || 10;
    const fmt = (t) => formatTime(t);
    const todayStr = todayKey();
    let html = "";
    for (let i = 0; i < 30; i++) {
      const dt = new Date(first.getTime() + i * dayMs);
      if (hj(dt).m !== 9) break;
      const pt = computePrayerTimes(dt);
      const ks = dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
      const isT = ks === todayStr;
      html += "<tr" + (isT ? " class='ram-today'" : "") + "><td>" + ar(i + 1) + "</td><td>" + dt.toLocaleDateString(mfLocale(), { weekday: "short", day: "numeric", month: "numeric" }) + "</td><td>" + fmt(new Date(pt.fajr.getTime() - imsakMin * 60000)) + "</td><td>" + fmt(pt.fajr) + "</td><td>" + fmt(pt.maghrib) + "</td><td><input type='checkbox' class='ram-fast' data-d='" + (i + 1) + "'" + (log[i + 1] ? " checked" : "") + " aria-label='صمت'></td></tr>";
    }
    tbl.innerHTML = html;
    const upd = () => { const n = Object.keys(log).filter((k) => log[k]).length; document.getElementById("ram-count").textContent = ar(n) + " يوماً من 30"; };
    tbl.addEventListener("change", (e) => { const c = e.target.closest(".ram-fast"); if (!c) return; log[c.dataset.d] = c.checked; localStorage.setItem(key, JSON.stringify(log)); upd(); });
    upd();
    document.getElementById("ram-loc").textContent = loc.name + " (الإمساك احتياطاً قبل الفجر بـ " + ar(imsakMin) + " دقائق، والصيام يبدأ بأذان الفجر)";
    const t = tbl.querySelector(".ram-today"); if (t) t.scrollIntoView({ block: "center" });
  }
});
