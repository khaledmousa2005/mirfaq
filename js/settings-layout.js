/* تنظيم صفحة الإعدادات: تبويبات (الموقع / الأذان / التذكيرات / عام)، بطاقة الموقع الجديدة، شريط حفظ ثابت.
   لا يغيّر أي معرّف عنصر، فكل منطق الحفظ القديم يعمل كما هو. */
document.addEventListener("DOMContentLoaded", () => {
  const main = document.getElementById("settings-main");
  if (!main || !document.getElementById("set-city")) return;
  const $ = (id) => document.getElementById(id);
  const norm = (t) => String(t || "").replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").toLowerCase();

  // 1) فصل بطاقة "شاشة الأذان وتنبيهات إضافية" إلى بطاقات صغيرة حسب العناوين
  const ex = $("extra-card");
  if (ex) {
    const kids = Array.from(ex.children);
    let cur = null; const made = [];
    kids.forEach((k) => {
      if (k.tagName === "H2") return;
      if (k.tagName === "H3") {
        cur = document.createElement("div"); cur.className = "card";
        const h = document.createElement("h2"); h.textContent = k.textContent; cur.appendChild(h); made.push(cur); return;
      }
      if (cur) cur.appendChild(k);
    });
    made.forEach((c) => main.insertBefore(c, ex));
    ex.remove();
  }

  // 2) نقل خيارات الضحى/القيام/الجمعة إلى بطاقتها، وخيارا المظهر والهجري إلى "عام"
  const cardOf = (el) => el && el.closest(".card");
  const titleOf = (c) => (c.querySelector("h2") || {}).textContent || "";
  const cards = () => Array.from(main.querySelectorAll(":scope > .card"));
  const byTitle = (kw) => cards().find((c) => titleOf(c).includes(kw));

  const timing = document.createElement("div"); timing.className = "card";
  timing.innerHTML = "<h2>صلوات التطوّع والتذكيرات الليلية</h2><p class='cal-note'>نوافل لا تُعدّ من الفرائض. تذكير الضحى وقيام الليل وجمعة الكهف.</p>";
  ["set-x-duha", "set-x-qiyam", "set-x-fri"].forEach((id) => { const l = $(id) && $(id).closest("label"); if (l) timing.appendChild(l); });
  const mainAdhan = byTitle("الأذان والتنبيهات");
  if (mainAdhan) { const n = Array.from(mainAdhan.querySelectorAll("p.cal-note")).find((p) => p.textContent.includes("هذه التذكيرات")); if (n) timing.appendChild(n); }
  const dq = byTitle("الضحى وقيام الليل");
  if (dq) { while (dq.children.length > 1) timing.appendChild(dq.children[1]); dq.remove(); timing.querySelector("h2").textContent = "الضحى وقيام الليل والجمعة"; }
  main.appendChild(timing);

  const gen = document.createElement("div"); gen.className = "card";
  gen.innerHTML = "<h2>المظهر والتاريخ</h2>";
  ["set-theme", "set-hijri"].forEach((id) => { const e = $(id); if (!e) return; const l = document.querySelector('label[for="' + id + '"]'); if (l) gen.appendChild(l); gen.appendChild(e); });
  main.appendChild(gen);

  // 3) بطاقة الموقع الجديدة
  const loc = document.createElement("div"); loc.className = "card"; loc.id = "loc";
  loc.innerHTML =
    "<h2><i data-icon='compass'></i> موقعي</h2>" +
    "<div class='loc-now' id='loc-now'></div>" +
    "<button class='btn loc-btn' id='loc-gps' type='button'><i data-icon='compass'></i> حدد موقعي تلقائياً</button>" +
    "<div class='loc-status' id='loc-status' aria-live='polite'></div>" +
    "<label for='loc-q'>أو ابحث عن مدينتك</label><input id='loc-q' type='search' placeholder='اكتب اسم المدينة، مثال: الأقصر أو دبي' autocomplete='off'>" +
    "<div class='loc-res' id='loc-res'></div>" +
    "<details class='loc-adv'><summary>اختيار من القائمة الكاملة أو إحداثيات يدوية</summary><div id='loc-adv-body'></div></details>" +
    "<p class='cal-note'>الموقع يُحفظ على جهازك فقط ولا يُرسل لأي مكان. الحساب نفسه يتم على الجهاز بدون إنترنت.</p>";
  const adv = loc.querySelector("#loc-adv-body");
  ["set-city", "set-lat", "set-lon"].forEach((id) => { const e = $(id); const l = document.querySelector('label[for="' + id + '"]'); if (l) adv.appendChild(l); adv.appendChild(e); });
  const oldLoc = byTitle("الموقع وحساب");
  if (oldLoc) { oldLoc.querySelector("h2").innerHTML = "<i data-icon='clock'></i> طريقة حساب المواقيت"; oldLoc.querySelectorAll("p").forEach((p) => p.remove()); main.insertBefore(loc, oldLoc); }
  else main.insertBefore(loc, main.firstChild);

  const fmtAge = (ms) => { const m = Math.round((Date.now() - ms) / 60000); return m < 1 ? "الآن" : m < 60 ? "قبل " + m + " دقيقة" : m < 1440 ? "قبل " + Math.round(m / 60) + " ساعة" : "قبل " + Math.round(m / 1440) + " يوم"; };
  const drawNow = () => {
    const L = getLocation();
    const how = L.gps ? ("GPS" + (L.acc ? " (دقة ~" + L.acc + " م)" : "") + (L.at ? "، " + fmtAge(L.at) : "")) : (loadSettings().locSrc === "manual" ? "إحداثيات يدوية" : "مدينة من القائمة");
    $("loc-now").innerHTML = "<strong></strong><small></small><small class='mf-ltr'></small>";
    $("loc-now").children[0].textContent = L.name; $("loc-now").children[1].textContent = "المصدر: " + how;
    $("loc-now").children[2].textContent = L.lat.toFixed(4) + ", " + L.lon.toFixed(4);
  };
  drawNow();
  const st = $("loc-status");
  const ERR = {
    denied: "لم يُسمح بالوصول للموقع. من إعدادات الهاتف > التطبيقات > مِرفاق > الأذونات > الموقع، اختر «السماح أثناء استخدام التطبيق»، أو اختر مدينتك من البحث.",
    off: "خدمة الموقع (GPS) مغلقة في هاتفك. شغّلها من الشريط العلوي أو الإعدادات ثم أعد المحاولة، أو اختر مدينتك من البحث.",
    timeout: "لم تصل إشارة موقع. جرّب في مكان مفتوح أو قرب نافذة ثم أعد المحاولة، أو اختر مدينتك من البحث.",
    unsupported: "هذا المتصفح لا يدعم تحديد الموقع. اختر مدينتك من البحث."
  };
  const syncInputs = () => { const s = loadSettings(); $("set-lat").value = s.customLat == null ? "" : s.customLat; $("set-lon").value = s.customLon == null ? "" : s.customLon; $("set-city").value = s.cityIndex; };
  let busy = false, last = null;
  $("loc-gps").onclick = () => {
    if (busy) return; busy = true; last = null;
    $("loc-gps").disabled = true; st.className = "loc-status work"; st.textContent = "جاري البحث عن إشارة GPS... قد يستغرق حتى نصف دقيقة.";
    mfLocate({
      onFix: (fix) => {
        last = fix;
        if (fix.src === "last") { st.textContent = "وجدت آخر موقع معروف" + (fix.age > 120 ? " (" + Math.round(fix.age / 60) + " دقيقة مضت)" : "") + ". أتابع البحث عن قراءة أدق..."; mfSaveFix(fix); }
        else { st.textContent = "دقة القراءة الحالية: ~" + fix.acc + " متر. أتابع..."; mfSaveFix(fix); }
        syncInputs(); drawNow();
      },
      onDone: () => { busy = false; $("loc-gps").disabled = false; st.className = "loc-status ok"; st.textContent = last ? "تم تحديد الموقع" + (last.acc > 0 ? " بدقة ~" + last.acc + " متر" : "") + " وإعادة حساب المواقيت." + (last.acc > 3000 ? " الدقة ضعيفة، جرّب مكاناً مفتوحاً أو اختر مدينتك." : "") : ""; syncInputs(); drawNow(); },
      onError: (c) => { busy = false; $("loc-gps").disabled = false; st.className = "loc-status err"; st.textContent = ERR[c] || ERR.timeout; }
    });
  };
  const res = $("loc-res");
  $("loc-q").oninput = () => {
    const q = norm($("loc-q").value.trim()); res.innerHTML = "";
    if (!q) return;
    CITIES.map((c, i) => [c, i]).filter(([c]) => norm(c.name).includes(q)).slice(0, 10).forEach(([c, i]) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "loc-chip"; b.textContent = c.name;
      b.onclick = () => { mfPickCity(i); syncInputs(); drawNow(); res.innerHTML = ""; $("loc-q").value = ""; st.className = "loc-status ok"; st.textContent = "تم اختيار " + c.name + " وإعادة حساب المواقيت."; };
      res.appendChild(b);
    });
    if (!res.children.length) { res.innerHTML = "<small class='cal-note'>لا توجد مدينة بهذا الاسم في القائمة. استخدم الإحداثيات اليدوية أو حدد موقعك بالـ GPS.</small>"; }
  };
  $("set-city").addEventListener("change", () => { $("set-lat").value = ""; $("set-lon").value = ""; });

  // فصل «بعد الأذان» عن «إعداد كل صلاة»
  const pc = byTitle("إعداد كل صلاة");
  if (pc) {
    const first = document.querySelector('label[for="set-nag"]');
    if (first) {
      const after = document.createElement("div"); after.className = "card";
      after.innerHTML = "<h2>بعد الأذان والصلاة</h2><p class='cal-note'>تذكير «هل صليت؟»، أذكار بعد الصلاة، كتم الهاتف، وقلبه لإيقاف الأذان.</p>";
      let n = first; const mv = [];
      while (n) { mv.push(n); n = n.nextElementSibling; }
      mv.forEach((e) => after.appendChild(e));
      pc.after(after);
    }
    const dm = document.querySelector('label[for="set-adhan-mode"]');
    if (dm) { const h = document.createElement("h3"); h.textContent = "الإعدادات الافتراضية لكل الصلوات"; h.style.margin = "18px 0 4px"; dm.before(h); }
    const t2 = pc.querySelector("h2"); if (t2) t2.textContent = "إعداد كل صلاة على حدة";
  }

  // 4) توزيع البطاقات على التبويبات
  const TABS = [
    ["loc", "الموقع", ["موقعي", "طريقة حساب", "ضبط متقدم", "التوقيت الصيفي"]],
    ["adhan", "الأذان", ["الأذان والتنبيهات", "إعداد كل صلاة", "بعد الأذان", "مستوى صوت", "شاشة الأذان", "الاستعداد والإقامة", "تنبيهات صوتية", "منبه الفجر", "إشعار دائم", "أذان في الخلفية"]],
    ["remind", "التذكيرات", ["الضحى وقيام", "الصلاة على النبي", "سورة الكهف", "الأذكار", "أذكار منبّهة", "رمضان"]],
    ["gen", "عام", ["المظهر والتاريخ", "نسخ احتياطي", "البيانات"]],
  ];
  const sub = {
    loc: "أين أنت وكيف تُحسب المواقيت",
    adhan: "الصوت، أوضاع الأذان، الإقامة، شاشة الأذان، صوت كل صلاة",
    remind: "الضحى، القيام، الصلاة على النبي، الأذكار، رمضان",
    gen: "المظهر والتاريخ الهجري والنسخ الاحتياطي"
  };
  const all = cards();
  const groups = {}; TABS.forEach((t) => { groups[t[0]] = []; });
  const used = new Set();
  TABS.forEach((t) => t[2].forEach((kw) => all.forEach((c) => { if (!used.has(c) && titleOf(c).includes(kw)) { used.add(c); groups[t[0]].push(c); } })));
  all.forEach((c) => { if (!used.has(c)) groups.gen.push(c); });
  const bar = document.createElement("nav"); bar.className = "set-tabs"; bar.setAttribute("role", "tablist");
  bar.innerHTML = TABS.map((t) => "<button type='button' role='tab' data-t='" + t[0] + "'>" + t[1] + "</button>").join("");
  const subEl = document.createElement("p"); subEl.className = "set-sub";
  main.insertBefore(subEl, main.firstChild); main.insertBefore(bar, main.firstChild);
  const show = (id) => {
    bar.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.t === id));
    all.forEach((c) => { c.style.display = "none"; });
    TABS.forEach((t) => groups[t[0]].forEach((c) => { c.classList.add("set-card"); main.appendChild(c); }));
    groups[id].forEach((c) => { c.style.display = ""; });
    // البطاقات المخفية أصلاً (مثل الأذان الأصلي في المتصفح) تبقى مخفية
    ["voice-card"].forEach((i) => { const e = $(i); if (e && e.dataset.hide === "1") e.style.display = "none"; });
    // بطاقة أذان الخلفية تظهر داخل التطبيق فقط (في المتصفح لا معنى لها)
    const nat = $("native-alarms-card");
    if (nat && !(window.MirfaqAndroid && window.MirfaqAndroid.isNative && window.MirfaqAndroid.isNative())) nat.style.display = "none";
    subEl.textContent = sub[id]; sessionStorage.setItem("mf.settab", id);
  };
  ["voice-card"].forEach((i) => { const e = $(i); if (e && getComputedStyle(e).display === "none") e.dataset.hide = "1"; });
  bar.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { show(b.dataset.t); window.scrollTo({ top: 0, behavior: "smooth" }); } });
  const h = (location.hash || "").replace("#", "");
  show(groups[h] ? h : (h === "loc" ? "loc" : (sessionStorage.getItem("mf.settab") || "loc")));
  if (h === "loc") show("loc");

  // بطاقة اللغة تُضاف من ملف آخر بعد هذا السكربت: نضمّها إلى تبويب «عام»
  setTimeout(() => {
    cards().forEach((c) => { if (!all.includes(c)) { all.push(c); groups.gen.unshift(c); c.classList.add("set-card"); c.style.display = bar.querySelector("button.on").dataset.t === "gen" ? "" : "none"; } });
    show(bar.querySelector("button.on").dataset.t);
  }, 400);

  // 5) شريط حفظ ثابت (يضغط زر الحفظ الأصلي)
  document.querySelectorAll("#save-settings, #save-settings-2").forEach((b) => { b.parentElement.style.display = "none"; });
  const sv = document.createElement("div"); sv.className = "set-save";
  sv.innerHTML = "<button class='btn' id='set-save-btn' type='button'>حفظ الإعدادات</button><span id='set-save-msg' aria-live='polite'></span>";
  document.body.appendChild(sv);
  $("set-save-btn").onclick = () => { window.__mfSaveErr = null; $("save-settings").click(); setTimeout(() => { let ok = !window.__mfSaveErr; try { const x = JSON.parse(localStorage.getItem("mirfaq.settings") || "null"); if (!x) ok = false; } catch (e) { ok = false; } $("set-save-msg").textContent = ok ? "تم الحفظ ✓" : ("تعذّر الحفظ: " + (window.__mfSaveErr || "لا توجد بيانات محفوظة")); setTimeout(() => { $("set-save-msg").textContent = ""; }, 4000); }, 350); };
  if (window.mfApply) mfApply(main);
  if (window.mfUIScan) window.mfUIScan();
  main.querySelectorAll("[data-icon]").forEach((el) => { if (!el.firstChild) el.innerHTML = mirfaqIcon(el.dataset.icon, el.dataset.iconSize ? Number(el.dataset.iconSize) : 20); });
});
