(function () {
  const K = "mirfaq.khatmah", PAGES = 604, $ = (i) => document.getElementById(i);
  const day = () => todayKey();
  const load = () => { try { return Object.assign({ start: day(), days: 30, read: 0, byDay: {}, finished: 0 }, JSON.parse(localStorage.getItem(K) || "{}")); } catch (e) { return { start: day(), days: 30, read: 0, byDay: {}, finished: 0 }; } };
  const save = (s) => localStorage.setItem(K, JSON.stringify(s));
  function draw() {
    const s = load(); const pct = Math.min(100, Math.round(s.read / PAGES * 100));
    $("k-pct").textContent = pct + "%"; $("k-bar").style.width = pct + "%";
    $("k-line").textContent = s.read + " / " + PAGES + " صفحة";
    $("k-days").value = s.days;
    const per = Math.ceil(PAGES / s.days);
    const elapsed = Math.max(0, Math.round((new Date(day()) - new Date(s.start)) / 86400000));
    const should = Math.min(PAGES, per * (elapsed + 1));
    $("k-target").textContent = "وردك اليومي: " + per + " صفحة تقريباً" + (s.read >= should ? " (أنت في الموعد)" : " (متأخر " + (should - s.read) + " صفحة عن الخطة)");
    $("k-today").textContent = "قرأت اليوم: " + (s.byDay[day()] || 0) + " صفحة";
    $("k-done").textContent = s.finished ? "ختمات مكتملة: " + s.finished : "";
  }
  function add(n) {
    const s = load(); const add = Math.min(n, PAGES - s.read); if (add <= 0) return;
    s.read += add; s.byDay[day()] = (s.byDay[day()] || 0) + add; s.last = add;
    if (s.read >= PAGES) { s.finished++; s.read = 0; s.start = day(); s.byDay = {}; }
    save(s); draw();
  }
  document.addEventListener("DOMContentLoaded", () => {
    $("k-p1").onclick = () => add(1); $("k-p5").onclick = () => add(5); $("k-p20").onclick = () => add(20);
    $("k-undo").onclick = () => { const s = load(); const n = Math.min(s.last || 0, s.read, s.byDay[day()] || 0); if (!n) return; s.read -= n; s.byDay[day()] -= n; s.last = 0; save(s); draw(); };
    $("k-days").addEventListener("change", () => { const s = load(); s.days = Math.max(1, Math.min(365, +$("k-days").value || 30)); save(s); draw(); });
    $("k-new").onclick = async () => { if (await mfUI.confirm("بدء ختمة جديدة يمسح تقدم الختمة الحالية. متابعة؟", { danger: true })) { const s = load(); s.read = 0; s.start = day(); s.byDay = {}; save(s); draw(); } };
    draw();
  });
})();
