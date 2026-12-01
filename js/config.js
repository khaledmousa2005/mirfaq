/* لوحة التحكم عن بُعد: يقرأ config.json (من GitHub Pages) عند توفر الإنترنت،
   ويحفظ آخر نسخة سليمة، ويعمل بدونه بالقيم الافتراضية. لا ينفّذ أي كود قادم من الملف،
   النصوص تُعرض كنص عادي والروابط https أو صفحات التطبيق فقط. */
(function () {
  const MF_CONFIG_URL = "https://khaledmousa2005.github.io/mirfaq-config/config.json"; // غيّره لرابط الملف الفعلي
  const KEY = "mirfaq.remoteConfig", DISMISS = "mirfaq.bannerDismissed";
  const PAGE_ID = { "index.html": "home", "qibla.html": "qibla", "quran.html": "quran", "khatmah.html": "khatmah", "cards.html": "cards", "hijri.html": "hijri", "ramadan.html": "ramadan", "mood.html": "mood", "hajj.html": "hajj", "tasbih.html": "tasbih", "azkar.html": "azkar", "names.html": "names", "stats.html": "stats", "achievements.html": "achievements", "missed-prayers.html": "missed", "missed-fasting.html": "fasting", "nawafel.html": "nawafel", "wudu.html": "wudu", "fiqh.html": "fiqh", "settings.html": "settings", "about.html": "about" };
  const DEFAULTS = {
    donate: {
      on: true,
      closedMessage: { ar: "نعمل على صيانة هذا القسم، وسيعود قريباً بإذن الله." },
      intro: { ar: "الخالد تك بتجمع تبرعات الحملات دي وبتشتري بيها وتوصّل المساعدات للمستحقين بنفسها، من غير ما تقتطع أي مبلغ لنفسها." },
      campaigns: [{"id": "iftar", "name": "إفطار صائم", "code": "إفطار", "desc": "ساهم في وجبة إفطار كاملة لصائم."}, {"id": "clothes", "name": "الملابس", "code": "ملابس", "desc": "هدوم تستر محتاج."}, {"id": "blanket", "name": "الغطا والدفا", "code": "غطا", "desc": "غطاء وبطاطين تدفّي كل محتاج في برد الشتا."}],
      methods: {
        fawry: { on: true, number: "5078086707280876", name: "" },
        etisalat: { on: true, number: "01148223698", name: "" }
      }
    }
  };
  function withDefaults(c) {
    c = (c && typeof c === "object") ? c : {};
    const d = DEFAULTS.donate, s = c.donate || {}, sm = s.methods || {};
    return Object.assign({}, c, { donate: Object.assign({}, d, s, { campaigns: Array.isArray(s.campaigns) ? s.campaigns : d.campaigns, methods: {
      fawry: Object.assign({}, d.methods.fawry, sm.fawry || {}),
      etisalat: Object.assign({}, d.methods.etisalat, sm.etisalat || {})
    } }) });
  }
  try { if (/[?&]mfreset=1/.test(location.search)) { ["mirfaq.bannerDismissed", "mirfaq.popupSeen", "mirfaq.updateDismissed"].forEach((k) => localStorage.removeItem(k)); } } catch (e) {}
  let cfg = {};
  try { cfg = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { cfg = {}; }
  cfg = withDefaults(cfg);
  window.mfRemote = cfg;
  const lang = () => { try { return localStorage.getItem("mirfaq.lang") || "ar"; } catch (e) { return "ar"; } };
  window.mfFeatureOn = (id) => !(cfg.features && cfg.features[id] === false) || id === "settings" || id === "home";
  function safeLink(u) {
    if (typeof u !== "string") return null;
    if (/^https:\/\//i.test(u)) return u;
    if (/^[a-z0-9-]+\.html$/i.test(u)) return u;
    return null;
  }
  function inWindow(b) {
    const n = Date.now();
    if (b.start && Date.parse(b.start) > n) return false;
    if (b.end && Date.parse(b.end) < n) return false;
    return true;
  }
  const pick = (v) => (v && typeof v === "object") ? (v[lang()] || v.ar || v.en || "") : (typeof v === "string" ? v : "");
  function show() {
    const page = location.pathname.split("/").pop() || "index.html";
    const id = PAGE_ID[page];
    const main = document.querySelector("main");
    if (cfg.maintenance && cfg.maintenance.on && main) {
      main.innerHTML = "";
      const d = document.createElement("div"); d.className = "card mf-maint"; d.textContent = pick(cfg.maintenance.message) || "التطبيق تحت الصيانة مؤقتاً";
      main.appendChild(d); return;
    }
    if (id && !window.mfFeatureOn(id) && main) {
      main.innerHTML = ""; const d = document.createElement("div"); d.className = "card mf-maint"; d.textContent = "هذا القسم غير متاح حالياً"; main.appendChild(d);
    }
    document.querySelectorAll(".tabbar a.tab, .more-item").forEach((a) => {
      const h = (a.getAttribute("href") || ""); const k = PAGE_ID[h]; if (k && !window.mfFeatureOn(k)) a.style.display = "none";
    });
    const b = cfg.banner;
    if (b && b.on && b.id && inWindow(b) && page === "index.html" && main) {
      let dis = []; try { dis = JSON.parse(localStorage.getItem(DISMISS) || "[]"); } catch (e) {}
      if (b.dismissible !== false && dis.includes(b.id)) { try { const st = JSON.parse(localStorage.getItem("mirfaq.cfgStatus") || "{}"); st.b = "مخفي: أغلقتَه بزر × من قبل"; localStorage.setItem("mirfaq.cfgStatus", JSON.stringify(st)); } catch (e) {} return; }
      if (document.getElementById("mf-banner")) return;
      const el = document.createElement("div"); el.id = "mf-banner"; el.className = "mf-banner " + (["gold", "alert"].includes(b.style) ? b.style : "");
      const img = b.image && /^https:\/\//i.test(b.image) ? b.image : null;
      if (img) { el.classList.add("has-img"); const i = document.createElement("img"); i.src = img; i.alt = ""; i.loading = "lazy"; i.onerror = () => { i.remove(); el.classList.remove("has-img"); }; el.appendChild(i); }
      const t = document.createElement("div"); t.className = "t"; t.textContent = pick(b.text); el.appendChild(t);
      const href = b.button && safeLink(b.button.link);
      if (href) { const a = document.createElement("a"); a.className = "b"; a.href = href; if (/^https/i.test(href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; } a.textContent = pick(b.button.label) || "فتح"; el.appendChild(a); }
      if (b.dismissible !== false) { const x = document.createElement("button"); x.className = "x"; x.type = "button"; x.setAttribute("aria-label", "إغلاق"); x.textContent = "×"; x.onclick = () => { dis.push(b.id); localStorage.setItem(DISMISS, JSON.stringify(dis.slice(-30))); el.remove(); }; el.appendChild(x); }
      main.insertBefore(el, main.firstChild);
      try { const st = JSON.parse(localStorage.getItem("mirfaq.cfgStatus") || "{}"); st.b = "ظاهر"; localStorage.setItem("mirfaq.cfgStatus", JSON.stringify(st)); } catch (e) {}
      if (!window.__mfBannerGuard && window.MutationObserver) {
        window.__mfBannerGuard = true;
        let n = 0;
        new MutationObserver(() => { if (n < 6 && !document.getElementById("mf-banner") && cfg.banner && cfg.banner.on) { let d2 = []; try { d2 = JSON.parse(localStorage.getItem(DISMISS) || "[]"); } catch (e) {} if (!d2.includes(cfg.banner.id)) { n++; show(); } } }).observe(main, { childList: true });
      }
    }

    const pp = cfg.popup;
    if (pp && pp.on && pp.id && inWindow(pp) && page === "index.html" && !document.getElementById("mf-popup")) {
      let seen = []; try { seen = JSON.parse(localStorage.getItem("mirfaq.popupSeen") || "[]"); } catch (e) {}
      if (!(pp.once !== false && seen.includes(pp.id))) {
        const ov = document.createElement("div"); ov.id = "mf-popup"; ov.className = "mf-pop-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
        const box = document.createElement("div"); box.className = "mf-pop";
        const pimg = pp.image && /^https:\/\//i.test(pp.image) ? pp.image : null;
        if (pimg) { const i = document.createElement("img"); i.src = pimg; i.alt = ""; box.appendChild(i); }
        if (pick(pp.title)) { const h = document.createElement("h3"); h.textContent = pick(pp.title); box.appendChild(h); }
        const t = document.createElement("p"); t.textContent = pick(pp.text); box.appendChild(t);
        const close = () => { if (pp.once !== false) { seen.push(pp.id); localStorage.setItem("mirfaq.popupSeen", JSON.stringify(seen.slice(-30))); } ov.remove(); };
        const ph = pp.button && safeLink(pp.button.link);
        if (ph) { const a = document.createElement("a"); a.className = "b"; a.href = ph; if (/^https/i.test(ph)) { a.target = "_blank"; a.rel = "noopener noreferrer"; } a.textContent = pick(pp.button.label) || "فتح"; a.onclick = () => setTimeout(close, 50); box.appendChild(a); }
        const x = document.createElement("button"); x.type = "button"; x.className = "x2"; x.textContent = "إغلاق"; x.onclick = close; box.appendChild(x);
        ov.appendChild(box); ov.addEventListener("click", (e) => { if (e.target === ov) close(); }); document.body.appendChild(ov);
      }
    }
    const up = cfg.update;
    if (up && up.on && up.id && page === "index.html" && main && !document.getElementById("mf-update")) {
      const native = typeof window.MirfaqAndroid !== "undefined" && window.MirfaqAndroid.isNative && window.MirfaqAndroid.isNative();
      let need = true;
      if (typeof up.latestVersionCode === "number") {
        // إشعار تحديث التطبيق: فقط داخل تطبيق الأندرويد، وفقط إذا كان المثبّت أقدم
        need = native && (window.MirfaqAndroid.versionCode ? window.MirfaqAndroid.versionCode() : 0) < up.latestVersionCode;
      }
      let sd = []; try { sd = JSON.parse(localStorage.getItem("mirfaq.updateDismissed") || "[]"); } catch (e) {}
      if (need && !sd.includes(up.id)) {
        const href = safeLink(up.link);
        const el = document.createElement("div"); el.id = "mf-update"; el.className = "mf-banner gold";
        const t = document.createElement("div"); t.className = "t"; t.textContent = pick(up.text) || "يتوفر تحديث جديد"; el.appendChild(t);
        if (href) { const a = document.createElement("a"); a.className = "b"; a.href = href; a.rel = "noopener noreferrer"; a.textContent = pick(up.button) || "تحديث"; el.appendChild(a); }
        if (up.force !== true) { const x = document.createElement("button"); x.className = "x"; x.type = "button"; x.setAttribute("aria-label", "إغلاق"); x.textContent = "×"; x.onclick = () => { sd.push(up.id); localStorage.setItem("mirfaq.updateDismissed", JSON.stringify(sd.slice(-30))); el.remove(); }; el.appendChild(x); }
        main.insertBefore(el, main.firstChild);
      }
    }
  }
  function valid(c) { return c && typeof c === "object" && !Array.isArray(c) && (c.version === undefined || typeof c.version === "number"); }
  function why(c) {
    const out = [];
    const chk = (n, o) => { if (!o) { out.push(n + ": لا يوجد"); return; } if (!o.on) out.push(n + ": مغلق"); else if (!o.id) out.push(n + ": بلا معرّف"); else if (!inWindow(o)) out.push(n + ": خارج التاريخ"); else out.push(n + ": مفعّل"); };
    chk("الإعلان", c.banner); chk("البوب أب", c.popup); return out.join(" | ");
  }
  function status(r, extra) {
    try { localStorage.setItem("mirfaq.cfgStatus", JSON.stringify({ t: Date.now(), r: r, v: (cfg && cfg.version) || 0, w: why(cfg || {}), x: extra || "" })); } catch (e) {}
  }
  window.mfCfgStatus = () => { try { return JSON.parse(localStorage.getItem("mirfaq.cfgStatus") || "null"); } catch (e) { return null; } };
  function apply(c, how) {
    if (!valid(c)) { status("ملف غير صالح", how); return false; }
    localStorage.setItem(KEY, JSON.stringify(c)); cfg = withDefaults(c); window.mfRemote = cfg;
    try { window.dispatchEvent(new Event("mfconfig")); } catch (e) {}
    status("تم التحميل ✓", how); show(); return true;
  }
  function viaXhr() {
    return new Promise((res, rej) => {
      try {
        const x = new XMLHttpRequest(); x.open("GET", MF_CONFIG_URL + "?t=" + Date.now()); x.timeout = 8000;
        x.onload = () => { if (x.status === 200) { try { res(JSON.parse(x.responseText)); } catch (e) { rej("JSON"); } } else rej("HTTP " + x.status); };
        x.onerror = () => rej("XHR شبكة"); x.ontimeout = () => rej("XHR مهلة"); x.send();
      } catch (e) { rej("XHR " + (e && e.name)); }
    });
  }
  function fetchRemote() {
    // لا نعتمد على navigator.onLine: يكون خاطئاً أحياناً داخل WebView
    const ctl = ("AbortController" in window) ? new AbortController() : null; const to = setTimeout(() => ctl && ctl.abort(), 8000);
    status("جارٍ التحميل...");
    fetch(MF_CONFIG_URL + "?t=" + Date.now(), { cache: "no-store", signal: ctl ? ctl.signal : undefined })
      .then((r) => r.ok ? r.json() : Promise.reject("HTTP " + r.status))
      .then((c) => { apply(c, "fetch"); })
      .catch((e1) => {
        viaXhr().then((c) => { apply(c, "xhr بعد فشل fetch (" + (e1 && e1.name || e1) + ")"); })
          .catch((e2) => { status("فشل التحميل", "fetch: " + (e1 && e1.name || e1) + " / " + e2 + (navigator.onLine ? "" : " (الجهاز يقول أوفلاين)")); });
      }).finally(() => clearTimeout(to));
  }
  window.mfFetchConfig = fetchRemote;
  window.mfResetAds = () => { ["mirfaq.bannerDismissed", "mirfaq.popupSeen", "mirfaq.updateDismissed"].forEach((k) => localStorage.removeItem(k)); };
  document.addEventListener("DOMContentLoaded", () => { setTimeout(show, 0); setTimeout(show, 400); fetchRemote(); });
})();
