const HJ_EVENTS = [
 [1,1,"رأس السنة الهجرية"],[1,9,"تاسوعاء (يُستحب صيامه)"],[1,10,"عاشوراء (يُستحب صيامه)"],
 [3,12,"12 ربيع الأول: ذكرى مولد النبي ﷺ على المشهور"],
 [7,27,"27 رجب: ذكرى الإسراء والمعراج على المشهور (وفي تعيين ليلتها خلاف بين أهل العلم)"],
 [9,1,"أول رمضان"],[10,1,"عيد الفطر"],[12,9,"يوم عرفة (يُستحب صيامه لغير الحاج)"],[12,10,"عيد الأضحى"],[12,11,"أيام التشريق (11 و12 و13)"],
];
const HJ_MONTHS = ["محرم","صفر","ربيع الأول","ربيع الآخر","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];
const HJ_MONTHS_EN = ["Muharram","Safar","Rabi' al-awwal","Rabi' al-thani","Jumada al-ula","Jumada al-akhira","Rajab","Sha'ban","Ramadan","Shawwal","Dhu al-Qi'dah","Dhu al-Hijjah"];
function hjOf(d) {
  const off = (loadSettings().hijriOffset || 0) * 86400000;
  const f = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" });
  const p = {}; f.formatToParts(new Date(d.getTime() + off)).forEach((x) => (p[x.type] = x.value));
  return { d: +p.day, m: +p.month, y: +p.year };
}
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("cal-grid"), dow = document.getElementById("cal-dow"), title = document.getElementById("cal-title"), ev = document.getElementById("cal-events");
  if (!grid) return;
  const ar = mfLang().code === "ar";
  const dnames = new Intl.DateTimeFormat(mfLocale(), { weekday: "short" });
  const sun = new Date(2023, 0, 7); // السبت أول الأسبوع (عُرف مصر)
  const wd = []; for (let i = 0; i < 7; i++) { wd.push(dnames.format(new Date(2023, 0, 7 + i))); }
  dow.innerHTML = wd.map((x) => "<span class='cal-dow'>" + x + "</span>").join("");
  let anchor = new Date(); anchor.setHours(12, 0, 0, 0);
  function render() {
    const h = hjOf(anchor);
    const start = new Date(anchor); start.setDate(start.getDate() - (h.d - 1));
    const days = [];
    for (let i = 0; i < 31; i++) { const dt = new Date(start); dt.setDate(start.getDate() + i); const x = hjOf(dt); if (x.m !== h.m) break; days.push({ dt, x }); }
    title.textContent = (ar ? HJ_MONTHS : HJ_MONTHS_EN)[h.m - 1] + " " + h.y + (ar ? " هـ" : " AH");
    const today = new Date(); let html = "";
    for (let i = 0; i < (start.getDay() + 1) % 7; i++) html += "<span></span>";
    const evs = [];
    days.forEach(({ dt, x }) => {
      const e = HJ_EVENTS.filter((v) => v[0] === x.m && v[1] === x.d);
      const white = [13, 14, 15].includes(x.d);
      if (e.length) e.forEach((v) => evs.push(x.d + ": " + T(v[2])));
      const isT = dt.toDateString() === today.toDateString();
      html += "<button type='button' data-i='" + (days.indexOf(days.find((z) => z.x.d === x.d))) + "' class='cal-day" + (isT ? " today" : "") + (e.length ? " event" : "") + (white ? " white" : "") + "'><b>" + x.d + "</b><small>" + dt.getDate() + "/" + (dt.getMonth() + 1) + "</small></button>";
    });
    if (h.m !== 9) evs.push(T("13 و14 و15 من كل شهر: الأيام البيض (يُستحب صيامها)"));
    if (h.m === 12) evs.unshift(T("من 1 إلى 9 ذو الحجة: أيام العشر، «ما من أيام العمل الصالح فيهن أحب إلى الله من هذه الأيام» (رواه البخاري)"));
    if (h.m === 9) evs.push(T("شهر رمضان: ‏ راجع إمساكية رمضان من صفحة رمضان"));
    const gf = new Intl.DateTimeFormat(mfLocale(), { month: "long", year: "numeric" });
    const g1 = gf.format(days[0].dt), g2 = gf.format(days[days.length - 1].dt);
    title.title = g1 + (g1 === g2 ? "" : " - " + g2);
    const gl = document.getElementById("cal-greg"); if (gl) gl.textContent = g1 + (g1 === g2 ? "" : " - " + g2);
    window.__hjDays = days;
    grid.innerHTML = html;
    ev.innerHTML = ""; evs.forEach((t) => { const li = document.createElement("li"); li.textContent = t; ev.appendChild(li); });
    document.dispatchEvent(new Event("mf-rendered"));
  }
  document.getElementById("cal-next").addEventListener("click", () => { anchor.setDate(anchor.getDate() + 30); const h = hjOf(anchor); anchor.setDate(anchor.getDate() - (h.d - 1) + 14); render(); });
  document.getElementById("cal-prev").addEventListener("click", () => { const h = hjOf(anchor); anchor.setDate(anchor.getDate() - h.d - 14); render(); });
  document.getElementById("cal-today").addEventListener("click", () => { anchor = new Date(); anchor.setHours(12,0,0,0); render(); });
  grid.addEventListener("click", (e) => {
    const b = e.target.closest(".cal-day"); if (!b) return;
    const z = (window.__hjDays || [])[+b.dataset.i]; if (!z) return;
    const det = document.getElementById("cal-detail"); if (!det) return;
    const hm = (ar ? HJ_MONTHS : HJ_MONTHS_EN)[z.x.m - 1];
    const es = HJ_EVENTS.filter((v) => v[0] === z.x.m && v[1] === z.x.d).map((v) => T(v[2]));
    det.textContent = z.x.d + " " + hm + " " + z.x.y + " = " + z.dt.toLocaleDateString(mfLocale(), { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + (es.length ? " | " + es.join(" - ") : "");
  });
  // محوّل التاريخ: ميلادي إلى هجري، وهجري إلى ميلادي
  const gi = document.getElementById("cv-greg"), cr = document.getElementById("cv-out"), hy = document.getElementById("cv-hy"), hm2 = document.getElementById("cv-hm"), hd = document.getElementById("cv-hd");
  if (gi && cr) {
    gi.value = new Date().toISOString().slice(0, 10);
    HJ_MONTHS.forEach((n, i) => { const o = document.createElement("option"); o.value = i + 1; o.textContent = n; hm2.appendChild(o); });
    const upd1 = () => { if (!gi.value) return; const d = new Date(gi.value + "T12:00:00"); const x = hjOf(d); cr.textContent = x.d + " " + HJ_MONTHS[x.m - 1] + " " + x.y + " هـ"; };
    gi.addEventListener("change", upd1); upd1();
    document.getElementById("cv-go").addEventListener("click", () => {
      const y = +hy.value, m = +hm2.value, d = +hd.value; if (!y || !m || !d) return;
      const approx = new Date(Math.round(((y - 1) * 354.367 + (m - 1) * 29.53 + d) * 86400000 - 1948439.5 * 0 + Date.UTC(622, 6, 16)));
      let best = null;
      for (let k = -40; k <= 40; k++) { const t = new Date(approx.getTime() + k * 86400000); t.setUTCHours(12); const x = hjOf(t); if (x.y === y && x.m === m && x.d === d) { best = t; break; } }
      document.getElementById("cv-out2").textContent = best ? best.toLocaleDateString(mfLocale(), { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "تاريخ خارج النطاق أو غير صحيح";
    });
  }
  render();
});
