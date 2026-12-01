(function () {
  const K = "mirfaq.profile", $ = (i) => document.getElementById(i);
  const AV = ["seedling", "star", "flame", "gem", "mosque", "trophy", "beads", "book"];
  const load = () => { try { return JSON.parse(localStorage.getItem(K) || "{}") || {}; } catch (e) { return {}; } };
  document.addEventListener("DOMContentLoaded", () => {
    let p = load(); let av = AV.includes(p.avatar) ? p.avatar : "seedling";
    const picks = $("p-picks");
    AV.forEach((a) => { const b = document.createElement("button"); b.type = "button"; b.className = "av" + (a === av ? " on" : ""); b.innerHTML = mirfaqIcon(a, 24); b.setAttribute("aria-label", a);
      b.onclick = () => { av = a; picks.querySelectorAll(".av").forEach((x) => x.classList.remove("on")); b.classList.add("on"); draw(); }; picks.appendChild(b); });
    $("p-in").value = p.name || "";
    $("g-pr").value = p.goalPrayers || 5; $("g-ts").value = p.goalTasbih === undefined ? 100 : p.goalTasbih;
    function draw() {
      const s = computeStats(), r = rankFor(s.total);
      $("p-av").innerHTML = mirfaqIcon(av, 34);
      $("p-name").textContent = ($("p-in").value.trim() || "ضيف مِرفاق");
      $("p-rank").textContent = T("مرتبتك") + ": " + T(r.rank.ar);
      $("p-bar").style.width = Math.round(r.progress * 100) + "%";
      $("p-pts").textContent = s.total + " " + T("نقطة") + (r.next ? " · " + r.toNext + " " + T("للمرتبة التالية") : "");
      const day = statsFor(loadLog(), todayKey()); let ts = 0;
      try { const t = JSON.parse(localStorage.getItem("mirfaq.tasbih") || "{}"); ts = (t.byDay && t.byDay[todayKey()]) || 0; } catch (e) {}
      $("g-today").textContent = "اليوم: " + day.prayed + " من " + ($("g-pr").value || 5) + " صلوات" + (ts ? " · " + ts + " تسبيحة" : "");
    }
    $("p-in").addEventListener("input", draw);
    $("p-save").onclick = () => { p = load(); p.name = $("p-in").value.trim(); p.avatar = av; localStorage.setItem(K, JSON.stringify(p)); const o = $("p-ok"); o.style.display = ""; setTimeout(() => (o.style.display = "none"), 1800); draw(); };
    $("g-save").onclick = () => { p = load(); p.goalPrayers = Math.max(1, Math.min(5, +$("g-pr").value || 5)); p.goalTasbih = Math.max(0, +$("g-ts").value || 0); localStorage.setItem(K, JSON.stringify(p)); draw(); };
    $("b-exp").onclick = () => {
      const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith("mirfaq.") && k !== "mirfaq.remoteConfig") o[k] = localStorage.getItem(k); }
      const blob = new Blob([JSON.stringify({ app: "mirfaq", v: 2, at: new Date().toISOString(), data: o })], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "mirfaq-backup-" + todayKey() + ".json"; a.click();
      $("b-msg").textContent = "تم إنشاء ملف النسخة الاحتياطية.";
    };
    $("b-imp").onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader();
      rd.onload = async () => {
        try {
          const j = JSON.parse(rd.result);
          if (j.app !== "mirfaq" || typeof j.data !== "object") throw 0;
          const keys = Object.keys(j.data).filter((k) => k.startsWith("mirfaq.") && typeof j.data[k] === "string");
          if (!keys.length) throw 0;
          if (!(await mfUI.confirm("سيتم استبدال بياناتك الحالية بالنسخة المستوردة. متابعة؟", { danger: true, okText: "استبدال" }))) return;
          keys.forEach((k) => { try { JSON.parse(j.data[k]); } catch (er) { if (k !== "mirfaq.lang") return; } localStorage.setItem(k, j.data[k]); });
          $("b-msg").textContent = "تم الاستيراد (" + keys.length + " عنصر). أعد فتح التطبيق."; setTimeout(() => location.reload(), 1200);
        } catch (er) { $("b-msg").textContent = "الملف غير صالح لمِرفاق."; }
      };
      rd.readAsText(f);
    };
    draw();
  });
})();
