/* =========================================
   الإعدادات
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const citySelect = document.getElementById("set-city");
    if (!citySelect) return;

    const methodSelect = document.getElementById("set-method");
    const madhabSelect = document.getElementById("set-madhab");
    const soundSelect = document.getElementById("set-adhan-sound");
    const adhanToggle = document.getElementById("set-adhan-on");
    const notifToggle = document.getElementById("set-notifications");
    const themeSelect = document.getElementById("set-theme");
    const preReminderSelect = document.getElementById("set-pre-reminder");
    const hijriSelect = document.getElementById("set-hijri");
    const latInput = document.getElementById("set-lat");
    const lonInput = document.getElementById("set-lon");
    const testBtn = document.getElementById("test-adhan");
    const stopBtn = document.getElementById("stop-adhan-test");
    const saveBtn = document.getElementById("save-settings");
    const resetBtn = document.getElementById("reset-data");
    const msg = document.getElementById("settings-saved");

    // تعبئة المدن
    CITIES.forEach((c, i) => {
        const opt = document.createElement("option");
        opt.value = i;
        opt.textContent = c.name;
        citySelect.appendChild(opt);
    });

    // تعبئة أصوات الأذان
    [["EG", "أذان مصري"], ["SA", "أذان سعودي"], ["PS", "المسجد الأقصى"], ["OM", "عُمان"], ["AE", "الإمارات"], ["TN", "تونس"], ["MV", "المالديف"], ["MY", "ماليزيا"], ["TR", "تركيا"]].forEach(([g, title]) => {
        const grp = document.createElement("optgroup");
        grp.label = title;
        ADHAN_SOUNDS.filter((a) => a.group === g).forEach((a) => {
            const opt = document.createElement("option");
            opt.value = a.id;
            opt.textContent = a.name + (a.reciter ? " - " + a.reciter.replace(/\(www\.alqurantranslation\.com\)/i, "").trim() : "");
            grp.appendChild(opt);
        });
        soundSelect.appendChild(grp);
    });

    // قيم محفوظة
    const s = loadSettings();
    citySelect.value = s.cityIndex;
    methodSelect.value = s.method;
    madhabSelect.value = s.madhab;
    soundSelect.value = s.adhanSound; if (!soundSelect.value) soundSelect.selectedIndex = 0;
    adhanToggle.checked = s.adhanOnPrayer;
    notifToggle.checked = s.notifications;
    themeSelect.value = s.theme;
    preReminderSelect.value = s.preReminder;
    hijriSelect.value = s.hijriOffset;
    document.getElementById('set-x-duha').checked = !!s.extraDuha;
    document.getElementById('set-x-qiyam').checked = !!s.extraQiyam;
    document.getElementById('set-x-fri').checked = !!s.extraFriday;
    if (s.customLat !== null) latInput.value = s.customLat;
    if (s.customLon !== null) lonInput.value = s.customLon;

    const $ = (id) => document.getElementById(id);
    const PR = [["fajr", "الفجر"], ["dhuhr", "الظهر"], ["asr", "العصر"], ["maghrib", "المغرب"], ["isha", "العشاء"]];
    // قائمة أذان الفجر
    ADHAN_SOUNDS.forEach((a) => { const o = document.createElement("option"); o.value = a.id; o.textContent = a.name; $("set-adhan-fajr").appendChild(o); });
    // جدول كل صلاة
    const pc = $("prayer-cfg");
    const sel = (cls, opts, val) => '<select class="' + cls + '">' + opts.map((o) => '<option value="' + o[0] + '"' + (String(o[0]) === String(val) ? " selected" : "") + ">" + o[1] + "</option>").join("") + "</select>";
    const adjOpts = Array.from({ length: 61 }, (_, i) => [i - 30, (i - 30 > 0 ? "+" : "") + (i - 30)]);
    PR.forEach(([k, nm]) => {
        const c = (s.prayerCfg || {})[k] || {};
        const adj = (s.adj || {})[k] || 0;
        const d = document.createElement("div");
        d.className = "pcfg"; d.dataset.k = k;
        d.style.cssText = "border:1px solid rgba(128,128,128,.25);border-radius:12px;padding:10px;margin:8px 0";
        d.innerHTML = '<label style="display:flex;align-items:center;gap:8px;font-weight:700"><input type="checkbox" class="c-on" style="width:auto;margin:0"' + (c.on === false ? "" : " checked") + "> " + nm + "</label>" +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px">' +
            "<div><small>النوع</small>" + sel("c-mode", [["", "الافتراضي"], ["full", "كامل"], ["takbeer", "تكبير"], ["tone", "نغمة"], ["silent", "صامت"]].concat(VOICE_PACKS.length ? [["voice", "صوت ناطق"]] : []), c.mode || "") + "</div>" +
            "<div><small>تنبيه قبل</small>" + sel("c-pre", [["", "الافتراضي"], [0, "بدون"], [5, "5 د"], [10, "10 د"], [15, "15 د"], [30, "30 د"]], typeof c.pre === "number" ? c.pre : "") + "</div>" +
            "<div><small>إقامة بعد</small>" + sel("c-iq", [["", "الافتراضي"], [0, "بدون"]].concat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20, 25, 30, 35, 40, 45, 60].map((x) => [x, x + " د"])), typeof c.iqama === "number" ? c.iqama : "") + "</div>" +
            "<div><small>تعديل (دقائق)</small>" + sel("c-adj", adjOpts, adj) + "</div></div>";
        pc.appendChild(d);
    });
    const sunAdj = document.createElement("div");
    sunAdj.style.cssText = "margin:8px 0";
    sunAdj.innerHTML = "<small>تعديل الشروق (دقائق)</small>" + sel("", adjOpts, (s.adj || {}).sunrise || 0).replace("<select class=\"\"", "<select id=\"c-adj-sunrise\"");
    pc.appendChild(sunAdj);
    if (VOICE_PACKS.length) {
        $("voice-card").style.display = "";
        VOICE_PACKS.forEach((v) => { const o = document.createElement("option"); o.value = v.id; o.textContent = v.name; $("set-voice").appendChild(o); });
        $("set-voice").value = s.voice || "";
        const vc = $("voice-cfg");
        PR.forEach(([k, nm]) => {
            const c = (s.cue || {})[k] || {};
            const d = document.createElement("div"); d.className = "vcfg"; d.dataset.k = k;
            d.innerHTML = "<small>" + nm + "</small><div style='display:grid;grid-template-columns:1fr 1fr;gap:8px'>" + sel("v-style", [["", "بدون"], ["near", "اقتربت صلاة..."], ["little", "صلاة... بعد قليل"]], c.style || "") + sel("v-min", [5, 10, 15, 20, 30].map((x) => [x, "قبل " + x + " د"]), c.min || 10) + "</div>";
            vc.appendChild(d);
        });
        const vx = s.voiceX || {};
        $("set-vx-sunrise").value = vx.sunrise || 0;
        ["qiyam", "duha", "friday", "iqama"].forEach((k) => { $("set-vx-" + k).checked = !!vx[k]; });
        $("voice-test").onclick = () => { const v = VOICE_PACKS.find((x) => x.id === $("set-voice").value); if (!v) return; stopAdhan(); adhanAudio = new Audio("audio/v_" + v.id + "_near_dhuhr.ogg"); adhanAudio.play().catch(() => {}); };
    }
    $("set-dst").value = s.dstMode || "auto";
    $("set-highlat").value = s.highLat || "auto";
    $("set-fajr-angle").value = s.fajrAngle || "";
    $("set-isha-angle").value = s.ishaAngle || "";
    $("set-adhan-mode").value = s.adhanMode || "full";
    $("set-adhan-fajr").value = s.adhanSoundFajr || "";
    $("set-iqama").value = s.iqamaDefault || 0;
    $("set-nag").value = typeof s.nagMin === "number" ? s.nagMin : 10;
    $("set-post-azkar").value = s.postAzkarMin || 0;
    $("set-auto-azkar").checked = !!s.autoAzkarPrompt;
    $("set-silence").value = s.silenceAfterMin || 0;
    $("set-flip").checked = !!s.flipSilence;
    $("set-fajr-alarm").checked = !!s.fajrAlarm;
    $("set-fajr-ch").value = s.fajrChallenge || "math";
    $("set-fajr-off").value = s.fajrOffset || 0;
    $("set-suhoor").value = s.ramadanSuhoor || 0;
    $("set-iftar").value = s.ramadanIftar || 0;
    $("set-women").checked = !!s.womenMode;
    $("set-voltasbih").checked = s.volumeTasbih !== false;
    // ملاحظة التوقيت الصيفي
    (function () {
        const y = new Date().getFullYear(), i = egyptDstInfo(y), f = (d) => d.toLocaleDateString(mfLocale(), { day: "numeric", month: "long", timeZone: "UTC" });
        const now = Date.now(), inDst = now >= i.start.getTime() && now < i.end.getTime();
        $("dst-note").textContent = "القاعدة المصرية: تُقدَّم الساعة 60 دقيقة من آخر جمعة في أبريل (" + f(i.start) + ") حتى آخر خميس في أكتوبر (" + f(i.end) + ") هذا العام. الآن: " + (inDst ? "التوقيت الصيفي" : "التوقيت الشتوي") + ".";
    })();
    if (isNativeApp()) {
        const B = window.MirfaqAndroid;
        try { if (!B.hasDndAccess()) $("dnd-note").style.display = "block"; } catch (e) {}
        $("dnd-open").onclick = (e) => { e.preventDefault(); try { B.openDndSettings(); } catch (x) {} };
        $("fs-open").onclick = (e) => { e.preventDefault(); try { B.openFullScreenSettings(); } catch (x) {} };
    } else { $("fs-open").style.display = "none"; }
    testBtn.addEventListener("click", () => {
        const mode = $("set-adhan-mode").value === "silent" ? "full" : $("set-adhan-mode").value;
        if (isNativeApp()) { try { window.MirfaqAndroid.testAdhanMode(soundSelect.value, mode); } catch (e) { window.MirfaqAndroid.testAdhan(soundSelect.value); } }
        else { stopAdhan(); adhanAudio = new Audio(mode === "takbeer" ? "audio/adhan_takbeer.ogg" : mode === "tone" ? "audio/tone_soft.ogg" : (ADHAN_SOUNDS.find((a) => a.id === soundSelect.value) || ADHAN_SOUNDS[0]).src); adhanAudio.play().catch(() => {}); }
    });
    stopBtn.addEventListener("click", () => { if (isNativeApp()) { try { window.MirfaqAndroid.stopAdhan(); } catch (e) {} } stopAdhan(); });

    saveBtn.addEventListener("click", () => { try { doSave(); } catch (e) { window.__mfSaveErr = "خطأ أثناء الحفظ: " + (e && e.message); try { msg.textContent = window.__mfSaveErr; msg.style.display = "block"; } catch (x) {} } });
    function doSave() {
        const ns = loadSettings();
        const prevCity = ns.cityIndex;
        ns.cityIndex = Number(citySelect.value);
        ns.method = methodSelect.value;
        ns.madhab = madhabSelect.value;
        ns.adhanSound = soundSelect.value;
        ns.adhanOnPrayer = adhanToggle.checked;
        ns.notifications = notifToggle.checked;
        ns.theme = themeSelect.value;
        ns.preReminder = Number(preReminderSelect.value);
        ns.hijriOffset = Number(hijriSelect.value);
        ns.extraDuha = document.getElementById('set-x-duha').checked;
        ns.extraQiyam = document.getElementById('set-x-qiyam').checked;
        ns.extraFriday = document.getElementById('set-x-fri').checked;
        if (VOICE_PACKS.length) {
            ns.voice = $("set-voice").value;
            ns.cue = {};
            document.querySelectorAll(".vcfg").forEach((d) => { const st = d.querySelector(".v-style").value; if (st) ns.cue[d.dataset.k] = { style: st, min: Number(d.querySelector(".v-min").value) }; });
            ns.voiceX = { sunrise: Number($("set-vx-sunrise").value), qiyam: $("set-vx-qiyam").checked, duha: $("set-vx-duha").checked, friday: $("set-vx-friday").checked, iqama: $("set-vx-iqama").checked };
        }
        ns.dstMode = $("set-dst").value;
        ns.highLat = $("set-highlat").value;
        const fa = parseFloat($("set-fajr-angle").value), ia = parseFloat($("set-isha-angle").value);
        ns.fajrAngle = isNaN(fa) ? null : fa;
        ns.ishaAngle = isNaN(ia) ? null : ia;
        ns.adhanMode = $("set-adhan-mode").value;
        ns.adhanSoundFajr = $("set-adhan-fajr").value;
        ns.iqamaDefault = Number($("set-iqama").value);
        ns.nagMin = Number($("set-nag").value);
        ns.postAzkarMin = Number($("set-post-azkar").value);
        ns.autoAzkarPrompt = $("set-auto-azkar").checked;
        ns.silenceAfterMin = Number($("set-silence").value);
        ns.flipSilence = $("set-flip").checked;
        ns.fajrAlarm = $("set-fajr-alarm").checked;
        ns.fajrChallenge = $("set-fajr-ch").value;
        ns.fajrOffset = Number($("set-fajr-off").value);
        ns.ramadanSuhoor = Number($("set-suhoor").value);
        ns.ramadanIftar = Number($("set-iftar").value);
        const wasW = !!ns.womenMode;
        ns.womenMode = $("set-women").checked;
        if (ns.womenMode && !wasW) ns.womenSince = new Date().toISOString().slice(0, 10);
        if (!ns.womenMode) ns.womenSince = null;
        ns.volumeTasbih = $("set-voltasbih").checked;
        const clamp = (v) => Math.max(-30, Math.min(30, Math.round(Number(v) || 0)));
        ns.adj = { fajr: 0, sunrise: clamp($("c-adj-sunrise").value), dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
        ns.prayerCfg = {};
        document.querySelectorAll(".pcfg").forEach((d) => {
            const k = d.dataset.k, c = {};
            c.on = d.querySelector(".c-on").checked;
            const m = d.querySelector(".c-mode").value; if (m) c.mode = m;
            const pr = d.querySelector(".c-pre").value; if (pr !== "") c.pre = Number(pr);
            const iq = d.querySelector(".c-iq").value; if (iq !== "") c.iqama = Number(iq);
            ns.adj[k] = clamp(d.querySelector(".c-adj").value);
            if (!c.on || c.mode || "pre" in c || "iqama" in c) ns.prayerCfg[k] = c;
        });
        const lat = parseFloat(latInput.value);
        const lon = parseFloat(lonInput.value);
        if (!isNaN(lat) && !isNaN(lon)) {
            if (lat !== ns.customLat || lon !== ns.customLon) { ns.customName = null; ns.customAcc = null; ns.customAt = null; ns.locSrc = "manual"; }
            ns.customLat = lat;
            ns.customLon = lon;
        } else {
            ns.customLat = null;
            ns.customLon = null;
            ns.customName = null; ns.customAcc = null; ns.customAt = null; ns.locSrc = "city";
        }
        // اختيار مدينة مختلفة يلغي الموقع المحفوظ من GPS (كان يتجاهل المدينة الجديدة)
        if (ns.cityIndex !== prevCity && ns.locSrc !== "manual" && !(lat !== ns.customLat && !isNaN(lat))) {
            ns.customLat = null; ns.customLon = null; ns.customName = null; ns.customAcc = null; ns.customAt = null; ns.locSrc = "city";
        }
        saveSettings(ns);
        try { if (typeof pushNativeAlarms === 'function') pushNativeAlarms(); } catch (e) { window.__mfSaveErr = window.__mfSaveErr || ("تم الحفظ لكن جدولة المنبهات فشلت: " + (e && e.message)); }

        if (ns.notifications && "Notification" in window && Notification.permission !== "granted") {
            Notification.requestPermission();
        }

        document.body.classList.toggle("dark", ns.theme === "dark");
        msg.textContent = window.__mfSaveErr ? ("تعذّر الحفظ: " + window.__mfSaveErr) : "تم الحفظ ✓";
        msg.style.display = "block";
        setTimeout(() => { msg.style.display = "none"; }, 3500);
    }

    const sb2 = document.getElementById("save-settings-2"); if (sb2) sb2.addEventListener("click", () => saveBtn.click());
    resetBtn.addEventListener("click", async () => {
        if (await mfUI.confirm(T("سيتم مسح كل البيانات المحفوظة (سجل الصلوات، السبحة، الفوائت، الإعدادات). هل أنت متأكد؟"), { danger: true, okText: "مسح" })) {
            Object.keys(localStorage)
                .filter((k) => k.startsWith("mirfaq."))
                .forEach((k) => localStorage.removeItem(k));
            location.reload();
        }
    });
});
