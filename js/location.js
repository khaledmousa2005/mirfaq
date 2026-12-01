/* تحديد الموقع: GPS من النظام (أندرويد) أو المتصفح، مع بدائل وحفظ آخر موقع، وأقرب مدينة للاسم */
(function () {
  const near = (lat, lon) => {
    let best = null, bd = 1e9;
    CITIES.forEach((c) => { const d = mfKm(lat, lon, c.lat, c.lon); if (d < bd) { bd = d; best = c; } });
    return { city: best, km: bd };
  };
  window.mfKm = function (a, b, c, d) {
    const R = 6371, r = Math.PI / 180, dl = (c - a) * r, dn = (d - b) * r;
    const x = Math.sin(dl / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(dn / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  };
  /* يحفظ موقعاً ويعيد جدولة المنبهات. fix = {lat,lon,acc,src} */
  window.mfSaveFix = function (fix, name) {
    const s = loadSettings();
    const n = near(fix.lat, fix.lon);
    s.customLat = Math.round(fix.lat * 10000) / 10000;
    s.customLon = Math.round(fix.lon * 10000) / 10000;
    s.customName = name || (n.km <= 30 ? "قرب " + n.city.name : "موقعي (GPS)");
    s.customAcc = fix.acc > 0 ? fix.acc : null;
    s.customAt = Date.now();
    s.locSrc = "gps";
    saveSettings(s);
    try { __ptCache.clear(); } catch (e) {}
    if (typeof pushNativeAlarms === "function") pushNativeAlarms();
    return s;
  };
  window.mfPickCity = function (i) {
    const s = loadSettings();
    s.cityIndex = i; s.customLat = null; s.customLon = null; s.customName = null; s.customAcc = null; s.customAt = null; s.locSrc = "city";
    saveSettings(s);
    try { __ptCache.clear(); } catch (e) {}
    if (typeof pushNativeAlarms === "function") pushNativeAlarms();
  };
  /* mfLocate({onFix(fix, final), onError(code)}) code: denied | off | timeout | unsupported */
  window.mfLocate = function (cb) {
    let best = null, finished = false;
    const fin = () => { if (finished) return; finished = true; cb.onDone && cb.onDone(best); };
    const take = (fix) => {
      if (!best || (fix.acc > 0 && (best.acc <= 0 || fix.acc < best.acc)) || fix.src === "live" && best.src === "last") best = fix;
      cb.onFix && cb.onFix(fix);
    };
    if (typeof isNativeApp === "function" && isNativeApp() && window.MirfaqAndroid.requestLocation) {
      window.__mfLoc = take;
      window.__mfLocDone = fin;
      window.__mfLocErr = (c) => { finished = true; cb.onError && cb.onError(c); };
      window.MirfaqAndroid.requestLocation();
      return;
    }
    if (!navigator.geolocation) { cb.onError && cb.onError("unsupported"); return; }
    let hi = null, tmr = null;
    const ok = (p) => { take({ lat: p.coords.latitude, lon: p.coords.longitude, acc: Math.round(p.coords.accuracy || -1), src: "live", age: 0 }); if (p.coords.accuracy && p.coords.accuracy < 150) { stop(); fin(); } };
    const stop = () => { if (hi != null) navigator.geolocation.clearWatch(hi); clearTimeout(tmr); };
    const err = (e) => { stop(); if (best) fin(); else cb.onError && cb.onError(e && e.code === 1 ? "denied" : "timeout"); };
    hi = navigator.geolocation.watchPosition(ok, (e) => {
      if (e && e.code === 1) return err(e);
      // بديل: دقة منخفضة (شبكة) إن لم يتوفر GPS
      navigator.geolocation.getCurrentPosition((p) => { ok(p); fin(); }, err, { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 });
    }, { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 });
    tmr = setTimeout(() => { stop(); if (best) fin(); else navigator.geolocation.getCurrentPosition((p) => { ok(p); fin(); }, err, { enableHighAccuracy: false, timeout: 10000, maximumAge: 3600000 }); }, 25000);
  };
})();
