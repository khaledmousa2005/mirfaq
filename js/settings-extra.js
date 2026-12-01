/* مِرفاق 2.9: تنبيهات إضافية (صلاة على النبي، الكهف، أذكار، أذكار عائمة كإشعارات)، نسخ احتياطي */
document.addEventListener("DOMContentLoaded", () => {
  const anchor = document.getElementById("voice-card") || document.querySelector("main .card:last-of-type");
  if (!anchor) return;
  const s = loadSettings(), x = s.x || {};
  const sel = (id, opts, v) => '<select id="' + id + '">' + opts.map((o) => '<option value="' + o[0] + '"' + (String(o[0]) === String(v) ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select>";
  const chk = (id, label, v) => '<label style="display:flex;align-items:center;gap:8px;margin:10px 0"><input type="checkbox" id="' + id + '" style="width:auto;margin:0"' + (v ? " checked" : "") + "> " + label + "</label>";
  const tm = (id, v) => '<input type="time" id="' + id + '" value="' + v + '">';
  const n = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => [a + i, a + i]);
  const hours = Array.from({ length: 24 }, (_, i) => [i, String(i).padStart(2, "0") + ":00"]);
  const A = s.ads || {}, AC = Object.assign({ btn: true, swipe: true, tap: false, auto: true, delay: 10, stop: false }, A.close || {});
  const adsHtml = "<h3>شاشة الأذان</h3>" + chk("a-on", "إظهار شاشة الأذان مع الصوت", A.on) +
    "<label>الشكل</label>" + sel("a-style", [["auto", "تلقائي حسب الصلاة"], ["random", "عشوائي"]].concat((typeof MF_ADHAN_STYLES !== "undefined" ? MF_ADHAN_STYLES : []).map((x) => [x[0], x[1]])), A.style || "auto") +
    "<label>طريقة الإغلاق</label>" + chk("a-c-btn", "زر الإغلاق ×", AC.btn) + chk("a-c-swipe", "السحب لأسفل", AC.swipe) + chk("a-c-tap", "الضغط في أي مكان", AC.tap) +
    chk("a-c-auto", "إغلاق تلقائي بعد انتهاء الأذان", AC.auto) + "<label>الإغلاق التلقائي بعد (ثواني)</label>" + sel("a-c-delay", [[0, "فوراً"], [5, 5], [10, 10], [20, 20], [30, 30], [60, 60]], AC.delay) +
    chk("a-c-stop", "الإغلاق يوقف صوت الأذان أيضاً", AC.stop) +
    "<button class='btn' id='a-test' type='button'>تجربة الصوت وشاشة الأذان</button><p class='cal-note'>التجربة تشغّل أذان الصلاة المختار حالياً (أذان الفجر إن اخترت) مع الشكل المحدد. تعمل في التطبيق بالصوت الكامل، وفي المتصفح بمقطع الأذان.</p>";
  const card = document.createElement("div");
  card.className = "card"; card.id = "extra-card";
  card.innerHTML = "<h2><i data-icon='bell'></i> شاشة الأذان وتنبيهات إضافية</h2>" + adsHtml +
    "<h3>الصلاة على النبي ﷺ</h3>" + chk("x-sal", "تفعيل تذكير الصلاة على النبي ﷺ", x.sal) +
    "<label>الأيام</label>" + sel("x-sal-days", [["fri", "يوم الجمعة فقط"], ["all", "كل الأيام"]], x.salDays || "fri") +
    "<label>عدد مرات التذكير في اليوم</label>" + sel("x-sal-n", n(1, 7), x.salN || 3) +
    "<label>من الساعة</label>" + sel("x-sal-from", hours, x.salFrom == null ? 9 : x.salFrom) + "<label>إلى الساعة</label>" + sel("x-sal-to", hours, x.salTo == null ? 21 : x.salTo) +
    "<h3>سورة الكهف</h3>" + chk("x-kahf", "تذكير بقراءة سورة الكهف يوم الجمعة", x.kahf) + "<label>الميعاد</label>" + tm("x-kahf-t", x.kahfT || "09:00") +
    "<h3>الاستعداد والإقامة</h3>" +
    "<label>تنبيه «استعد للصلاة» قبل الأذان بـ (دقائق، 0 = بدون)</label>" + sel("x-ready", [[0, "بدون"], [5, 5], [10, 10], [15, 15], [20, 20]], x.ready || 0) +
    "<label>تنبيه اقتراب الإقامة قبلها بـ (دقائق، يعمل لو الإقامة مفعّلة)</label>" + sel("x-iq-soon", [[0, "بدون"], [1, 1], [2, 2], [3, 3], [5, 5]], x.iqSoon || 0) +
    "<h3>صلاة الضحى وقيام الليل</h3>" +
    "<label>وقت الضحى</label>" + sel("x-duha-rule", [["after", "بعد الشروق بعدد دقائق"], ["fixed", "وقت ثابت أحدده"]], x.duhaRule || "after") +
    "<label>دقائق بعد الشروق</label>" + sel("x-duha-min", [[15, 15], [20, 20], [30, 30], [45, 45], [60, 60]], x.duhaMin == null ? 20 : x.duhaMin) +
    "<label>أو الوقت الثابت</label>" + tm("x-duha-t", x.duhaT || "09:00") +
    "<label>وقت قيام الليل</label>" + sel("x-q-rule", [["third", "بداية الثلث الأخير من الليل"], ["mid", "منتصف الليل"], ["fixed", "وقت ثابت أحدده"]], x.qRule || "third") +
    "<label>الوقت الثابت للقيام</label>" + tm("x-q-t", x.qT || "03:00") +
    "<p class='cal-note'>فعّل تنبيه الضحى وقيام الليل من الأعلى ليعمل التنبيه حسب اختيارك.</p>" +
    "<h3>مستوى صوت الأذان لكل صلاة</h3>" +
    [["fajr", "الفجر"], ["dhuhr", "الظهر"], ["asr", "العصر"], ["maghrib", "المغرب"], ["isha", "العشاء"]].map((r) => "<label>" + r[1] + "</label>" + sel("x-vol-" + r[0], [[100, "100%"], [80, "80%"], [60, "60%"], [40, "40%"], [20, "20%"]], (x.vol || {})[r[0]] || 100)).join("") +
    "<p class='cal-note'>يعمل على الأذان داخل التطبيق، فوق مستوى صوت المنبه في الهاتف.</p>" +
    "<h3>إشعار دائم بالصلاة القادمة</h3>" + chk("x-ongoing", "إشعار ثابت بعدّاد تنازلي للصلاة القادمة (خفيف على البطارية)", x.ongoing) +
    "<h3>الأذكار</h3>" + chk("x-az-open", "عند الضغط على تنبيه الأذكار افتح شاشة الأذكار", x.azOpen !== false) +
    chk("x-az-m", "تنبيه أذكار الصباح", x.azM) + tm("x-az-m-t", x.azMT || "06:30") +
    chk("x-az-e", "تنبيه أذكار المساء", x.azE) + tm("x-az-e-t", x.azET || "17:30") +
    chk("x-az-s", "تنبيه أذكار النوم", x.azS) + tm("x-az-s-t", x.azST || "22:30") +
    "<h3>أذكار منبّهة خلال اليوم (إشعارات منبثقة)</h3>" + chk("x-fl", "تفعيل", x.fl) +
    sel("x-fl-lv", [["20", "عالي: 20 فأكثر يومياً (يُجدوَل 8 يومياً على أندرويد)"], ["14", "متوسط: 11-17"], ["7", "منخفض: 5-10"], ["2", "نادر: 1-3"]], x.flLv || "7") +
    "<p class='cal-note'>إشعارات عادية بأذكار قصيرة، بدون إذن «العرض فوق التطبيقات».</p>" +
    "<h3>نسخ احتياطي</h3><button class='btn' id='x-bk' type='button'>نسخ بياناتي</button> <button class='btn' id='x-rs' type='button'>استعادة من نسخة</button>" +
    "<p class='cal-note'>النسخة نص تحفظه عندك (رسالة لنفسك مثلاً). كل البيانات تبقى على جهازك، ولا يُرسَل شيء لأي خادم.</p>" +
    "<p class='cal-note'>رقم الإصدار: 3.9</p>";
  anchor.parentNode.insertBefore(card, anchor);
  const $ = (id) => document.getElementById(id);
  document.getElementById("save-settings").addEventListener("click", () => {
    const c = loadSettings();
    c.x = { sal: $("x-sal").checked, salDays: $("x-sal-days").value, salN: Number($("x-sal-n").value), salFrom: Number($("x-sal-from").value), salTo: Number($("x-sal-to").value),
      kahf: $("x-kahf").checked, kahfT: $("x-kahf-t").value, ready: Number($("x-ready").value), iqSoon: Number($("x-iq-soon").value), azOpen: $("x-az-open").checked,
      azM: $("x-az-m").checked, azMT: $("x-az-m-t").value, azE: $("x-az-e").checked, azET: $("x-az-e-t").value, azS: $("x-az-s").checked, azST: $("x-az-s-t").value,
      fl: $("x-fl").checked, flLv: $("x-fl-lv").value,
      duhaRule: $("x-duha-rule").value, duhaMin: Number($("x-duha-min").value), duhaT: $("x-duha-t").value, qRule: $("x-q-rule").value, qT: $("x-q-t").value,
      ongoing: $("x-ongoing").checked, vol: { fajr: Number($("x-vol-fajr").value), dhuhr: Number($("x-vol-dhuhr").value), asr: Number($("x-vol-asr").value), maghrib: Number($("x-vol-maghrib").value), isha: Number($("x-vol-isha").value) } };
    c.ads = { on: $("a-on").checked, style: $("a-style").value, close: { btn: $("a-c-btn").checked, swipe: $("a-c-swipe").checked, tap: $("a-c-tap").checked, auto: $("a-c-auto").checked, delay: Number($("a-c-delay").value), stop: $("a-c-stop").checked } };
    saveSettings(c);
    if (typeof pushNativeAlarms === "function") pushNativeAlarms();
  });
  $("a-test").onclick = () => {
    // تُحفظ الإعدادات الحالية للشاشة أولاً ثم تُشغَّل التجربة بنفس الشكل
    const c = loadSettings();
    c.ads = { on: true, style: $("a-style").value, close: { btn: $("a-c-btn").checked, swipe: $("a-c-swipe").checked, tap: $("a-c-tap").checked, auto: $("a-c-auto").checked, delay: Number($("a-c-delay").value), stop: $("a-c-stop").checked } };
    saveSettings(c);
    const kk = "dhuhr", d = new Date();
    let page = adhanScreenPage(kk, d, new Date(d.getTime() + 0));
    const sid = c.adhanSound || "adhan_eg01";
    if (isNativeApp() && window.MirfaqAndroid.testAdhanScreen) { window.MirfaqAndroid.testAdhanScreen(sid, page); return; }
    const snd = (ADHAN_SOUNDS.find((a) => a.id === sid) || ADHAN_SOUNDS[0]).src;
    location.href = page + "&demo=1&snd=" + encodeURIComponent(snd);
  };
  $("x-bk").onclick = () => {
    const o = {}; Object.keys(localStorage).filter((k) => k.startsWith("mirfaq.")).forEach((k) => { o[k] = localStorage.getItem(k); });
    const t = JSON.stringify({ app: "mirfaq", v: 3.9, data: o });
    let ok = false; try { navigator.clipboard.writeText(t); ok = true; } catch (e) {}
    mfUI.prompt(ok ? "تم نسخ بياناتك. الصقها في مكان آمن:" : "انسخ هذا النص واحفظه:", t);
  };
  $("x-rs").onclick = async () => {
    const t = await mfUI.prompt("الصق نص النسخة الاحتياطية هنا:", "");
    if (!t) return;
    try {
      const j = JSON.parse(t);
      if (j.app !== "mirfaq" || !j.data) throw 0;
      if (!(await mfUI.confirm("سيتم استبدال بياناتك الحالية بالنسخة. متابعة؟", { danger: true }))) return;
      Object.keys(j.data).filter((k) => k.startsWith("mirfaq.")).forEach((k) => localStorage.setItem(k, j.data[k]));
      location.reload();
    } catch (e) { mfUI.alert("النص غير صالح كنسخة مِرفاق."); }
  };
  if (window.mfApply) mfApply(card);
  if (window.mfUIScan) window.mfUIScan();
});
