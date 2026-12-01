/* بطاقات الرئيسية: ورد اليوم، اقتراح الأذكار، وضع العذر */
document.addEventListener("DOMContentLoaded", () => {
  const s = loadSettings();
  const REFS = ["2:152","2:186","2:255","2:285","3:139","3:173","4:103","7:56","13:28","14:7","16:128","17:80","18:46","20:114","25:74","29:69","33:56","39:53","40:60","51:56","59:18","64:11","65:3","93:5","94:5-6","103:1-3","112:1-4","2:153","3:159","11:88"];
  const day = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  const qv = document.getElementById("wird-qv"); if (qv) qv.dataset.q = REFS[day % REFS.length];
  const dh = document.getElementById("wird-dhikr"); if (dh) dh.textContent = "ذكر اليوم: " + ADHKAR[day % ADHKAR.length] + " (100 مرة)";
  const K = "mirfaq.khatmah";
  const kl = () => { try { return Object.assign({ start: todayKey(), days: 30, read: 0, byDay: {}, finished: 0 }, JSON.parse(localStorage.getItem(K) || "{}")); } catch (e) { return { start: todayKey(), days: 30, read: 0, byDay: {}, finished: 0 }; } };
  const draw = () => { const k = kl(), el = document.getElementById("wird-khatmah"); if (!el) return; const per = Math.ceil(604 / k.days); el.textContent = "وردك من الختمة: " + arDigits(per) + " صفحة يومياً. قرأت اليوم " + arDigits(k.byDay[todayKey()] || 0) + " (المجموع " + arDigits(k.read) + " من 604)"; };
  const add = (n) => { const k = kl(); const m = Math.min(n, 604 - k.read); if (m <= 0) return; k.read += m; k.byDay[todayKey()] = (k.byDay[todayKey()] || 0) + m; k.last = m; if (k.read >= 604) { k.finished++; k.read = 0; k.start = todayKey(); k.byDay = {}; } localStorage.setItem(K, JSON.stringify(k)); draw(); };
  document.getElementById("wird-p1")?.addEventListener("click", () => add(1));
  document.getElementById("wird-p5")?.addEventListener("click", () => add(5));
  draw();
  // وضع العذر
  if (s.womenMode) {
    document.getElementById("women-banner").style.display = "";
    try { const ex = JSON.parse(localStorage.getItem("mirfaq.excused") || "{}"); ex[todayKey()] = 1; localStorage.setItem("mirfaq.excused", JSON.stringify(ex)); } catch (e) {}
  }
  // اقتراح الأذكار
  if (s.autoAzkarPrompt) {
    try {
      const pt = computePrayerTimes(new Date()), now = new Date();
      let kind = null;
      if (now >= pt.fajr && now < new Date(pt.sunrise.getTime() + 3 * 3600000)) kind = "morning";
      else if (now >= pt.asr && now < pt.isha) kind = "evening";
      const dk = "mirfaq.azkarSeen." + todayKey() + "." + kind;
      if (kind && !localStorage.getItem(dk)) {
        const box = document.getElementById("azkar-prompt");
        document.getElementById("azkar-prompt-t").textContent = kind === "morning" ? "حان وقت أذكار الصباح" : "حان وقت أذكار المساء";
        box.style.display = "";
        document.getElementById("azkar-prompt-x").onclick = () => { localStorage.setItem(dk, "1"); box.style.display = "none"; };
      }
    } catch (e) {}
  }
});
