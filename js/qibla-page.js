/* صفحة القبلة: بوصلة أصلية (متجه الدوران + الانحراف المغناطيسي) أو حساس المتصفح، مع تنعيم دائري وتلميح معايرة وبديل بالاتجاه الثابت */
document.addEventListener("DOMContentLoaded", () => {
  const loc = getLocation(), q = qiblaDegrees(), arrow = document.getElementById("qibla-arrow");
  const $ = (id) => document.getElementById(id);
  const ar = (x) => (typeof arDigits === "function" ? arDigits(x) : String(x));
  const KAABA = { lat: 21.4225, lon: 39.8262 };
  const rad = (d) => d * Math.PI / 180;
  const dist = (() => {
    const dLat = rad(KAABA.lat - loc.lat), dLon = rad(KAABA.lon - loc.lon);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(loc.lat)) * Math.cos(rad(KAABA.lat)) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  })();
  const dirName = (d) => ["الشمال", "الشمال الشرقي", "الشرق", "الجنوب الشرقي", "الجنوب", "الجنوب الغربي", "الغرب", "الشمال الغربي"][Math.round(d / 45) % 8];
  $("qibla-deg").textContent = (mfFmt ? mfFmt("deg", { d: Math.round(q) }) : Math.round(q) + "°");
  $("qibla-city").textContent = loc.name;
  const info = document.createElement("div");
  info.className = "cal-note"; info.style.marginTop = "6px";
  info.innerHTML = "المسافة إلى الكعبة: <b>" + ar(Math.round(dist).toLocaleString("en")) + " كم</b><br>الاتجاه: " + ar(Math.round(q)) + "° من الشمال الحقيقي (" + dirName(q) + ")<br>إحداثيات الموقع: " + ar(loc.lat.toFixed(3)) + "، " + ar(loc.lon.toFixed(3));
  $("qibla-city").insertAdjacentElement("afterend", info);
  const st = document.createElement("p");
  st.id = "qibla-status"; st.style.cssText = "margin-top:8px;font-weight:700;min-height:1.4em";
  info.insertAdjacentElement("afterend", st);
  const hint = document.createElement("p");
  hint.className = "cal-note"; hint.style.display = "none";
  hint.textContent = "دقة الحساس منخفضة. حرّك الهاتف في الهواء على شكل رقم 8 عدة مرات وابتعد عن المعادن والمغناطيس.";
  st.insertAdjacentElement("afterend", hint);
  const setArrow = (r) => { arrow.style.transform = "translate(-50%, -100%) rotate(" + r + "deg)"; };
  setArrow(q);
  const btn = $("qibla-compass-btn");

  let heading = null, smooth = null, aligned = false;
  const feed = (h, pre) => {
    // تنعيم دائري (جيب/جيب التمام) للمسار غير الأصلي؛ الأصلي منعّم مسبقاً
    if (pre) smooth = { x: Math.cos(rad(h)), y: Math.sin(rad(h)) };
    else if (!smooth) smooth = { x: Math.cos(rad(h)), y: Math.sin(rad(h)) };
    else { smooth.x += 0.15 * (Math.cos(rad(h)) - smooth.x); smooth.y += 0.15 * (Math.sin(rad(h)) - smooth.y); }
    heading = (Math.atan2(smooth.y, smooth.x) * 180 / Math.PI + 360) % 360;
    let diff = ((q - heading + 540) % 360) - 180; // موجب = يميناً
    setArrow(q - heading);
    const ok = Math.abs(diff) <= 3;
    if (ok !== aligned) {
      aligned = ok;
      arrow.classList.toggle("aligned", ok);
      if (ok) { try { if (window.MirfaqAndroid && MirfaqAndroid.vibrate) MirfaqAndroid.vibrate(40); else if (navigator.vibrate) navigator.vibrate(40); } catch (e) {} }
    }
    st.textContent = ok ? "أنت باتجاه القبلة ✓" : (diff > 0 ? "در يميناً " : "در يساراً ") + ar(Math.round(Math.abs(diff))) + "°";
    st.style.color = ok ? "#1b7f4f" : "";
  };
  window.__mfCompass = (h) => feed(h, true);
  window.__mfCompassAcc = (a) => { hint.style.display = a < 2 ? "block" : "none"; };

  const native = typeof isNativeApp === "function" && isNativeApp() && window.MirfaqAndroid && MirfaqAndroid.startCompass;
  const web = (e) => {
    let h = null;
    if (e.webkitCompassHeading != null) h = e.webkitCompassHeading;
    else if (e.alpha != null && (e.absolute || e.type === "deviceorientationabsolute")) h = (360 - e.alpha) % 360;
    if (h == null) return;
    feed(h, false);
  };
  const startWeb = () => {
    window.addEventListener("deviceorientationabsolute", web, true);
    window.addEventListener("deviceorientation", web, true);
    btn.textContent = "البوصلة تعمل";
    btn.disabled = true;
    hint.style.display = "block";
    setTimeout(() => { if (heading == null) { st.textContent = "لم يصل قراءة من حساس هذا الجهاز. استخدم الاتجاه الثابت أعلاه: وجّه الشمال الحقيقي ثم در بمقدار الدرجة المذكورة."; } }, 3000);
  };
  const start = () => {
    if (native) {
      let ok = false;
      try { ok = MirfaqAndroid.startCompass(loc.lat, loc.lon); } catch (e) {}
      if (ok) { btn.textContent = "البوصلة تعمل"; btn.disabled = true; return; }
    }
    if (!("DeviceOrientationEvent" in window)) { st.textContent = "هذا الجهاز بلا حساس اتجاه. اتبع الدرجة والاتجاه المكتوبين أعلاه."; btn.style.display = "none"; return; }
    if (typeof DeviceOrientationEvent.requestPermission === "function") DeviceOrientationEvent.requestPermission().then((r) => { if (r === "granted") startWeb(); }).catch(() => {}); else startWeb();
  };
  btn.addEventListener("click", start);
  // تشغيل تلقائي في التطبيق الأصلي
  if (native) start();
  window.addEventListener("pagehide", () => { try { if (native) MirfaqAndroid.stopCompass(); } catch (e) {} });
  document.addEventListener("visibilitychange", () => { try { if (native) { if (document.hidden) MirfaqAndroid.stopCompass(); else MirfaqAndroid.startCompass(loc.lat, loc.lon); } } catch (e) {} });
});
