/* =========================================
   السبحة الإلكترونية
========================================= */

const TASBIH_KEY = "mirfaq.tasbih";

function loadTasbih() {
    try {
        return Object.assign({ total: 0, current: 0, dhikrIndex: 0, target: 33, rounds: 0 },
            JSON.parse(localStorage.getItem(TASBIH_KEY) || "{}"));
    } catch (e) {
        return { total: 0, current: 0, dhikrIndex: 0, target: 33, rounds: 0 };
    }
}

function saveTasbih(t) {
    localStorage.setItem(TASBIH_KEY, JSON.stringify(t));
}

document.addEventListener("DOMContentLoaded", () => {
    const circle = document.getElementById("tasbih-circle");
    if (!circle) return;

    const dhikrEl = document.getElementById("tasbih-dhikr");
    const countEl = document.getElementById("tasbih-count");
    const totalEl = document.getElementById("tasbih-total");
    const roundsEl = document.getElementById("tasbih-rounds");
    const targetSelect = document.getElementById("tasbih-target");
    const dhikrSelect = document.getElementById("tasbih-dhikr-select");
    const resetBtn = document.getElementById("tasbih-reset");
    const fill = document.getElementById("tasbih-progress");

    let state = loadTasbih();

    // تعبئة قائمة الأذكار
    ADHKAR.forEach((d, i) => {
        const opt = document.createElement("option");
        opt.value = i;
        opt.textContent = d;
        dhikrSelect.appendChild(opt);
    });
    dhikrSelect.value = state.dhikrIndex;
    targetSelect.value = state.target;

    function render() {
        dhikrEl.textContent = ADHKAR[state.dhikrIndex];
        countEl.textContent = state.current;
        totalEl.textContent = state.total;
        roundsEl.textContent = state.rounds;
        fill.style.width = Math.min(100, (state.current / eff()) * 100) + "%";
        const tg = document.getElementById("tasbih-goal"); if (tg) tg.textContent = state.mode === "seq" ? (state.current + " / " + eff() + "  (المرحلة " + ((state.seqStep || 0) + 1) + " من 3)") : (state.current + " / " + eff());
        const cu = document.getElementById("tasbih-custom"); if (cu && document.activeElement !== cu) cu.value = state.target;
    }

    // وضع التسلسل: تسبيح ما بعد الصلاة 33 + 33 + 34 مع انتقال تلقائي
    const SEQ = [[0, 33], [1, 33], [2, 34]];
    const eff = () => (state.mode === "seq" ? SEQ[state.seqStep || 0][1] : state.target);
    const buzz = (p) => { if (state.haptic === false) return; try { if (window.MirfaqAndroid && MirfaqAndroid.vibrate) MirfaqAndroid.vibrate(Array.isArray(p) ? 120 : p); else if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
    function tap(delta) {
        if (delta < 0) {
            if (state.current > 0) { state.current--; state.total = Math.max(0, state.total - 1); const dk = todayKey(); if (state.byDay && state.byDay[dk]) state.byDay[dk]--; saveTasbih(state); render(); }
            return;
        }
        circle.classList.remove("tapped"); void circle.offsetWidth; circle.classList.add("tapped");
        state.current++;
        state.total++;
        state.byDay = state.byDay || {}; const dk = todayKey(); state.byDay[dk] = (state.byDay[dk] || 0) + 1;
        Object.keys(state.byDay).sort().slice(0, -60).forEach((k) => delete state.byDay[k]);
        buzz(20);
        if (state.current >= eff()) {
            circle.classList.add("completed");
            setTimeout(() => circle.classList.remove("completed"), 2000);
            state.current = 0;
            if (state.mode === "seq") {
                if ((state.seqStep || 0) >= SEQ.length - 1) { state.seqStep = 0; state.rounds++; }
                else state.seqStep = (state.seqStep || 0) + 1;
                state.dhikrIndex = SEQ[state.seqStep][0];
                dhikrSelect.value = state.dhikrIndex;
            } else state.rounds++;
            buzz([60, 60, 60]);
        }
        saveTasbih(state);
        render();
    }
    circle.addEventListener("click", () => tap(1));
    const undo = document.getElementById("tasbih-undo");
    if (undo) undo.addEventListener("click", () => tap(-1));
    // أزرار الصوت (أندرويد)
    window.__mfVol = () => tap(1);
    const volOn = () => { try { if (window.MirfaqAndroid && MirfaqAndroid.captureVolume) MirfaqAndroid.captureVolume(loadSettings().volumeTasbih !== false); } catch (e) {} };
    volOn();
    window.addEventListener("pagehide", () => { try { if (window.MirfaqAndroid && MirfaqAndroid.captureVolume) MirfaqAndroid.captureVolume(false); } catch (e) {} });
    const modeSel = document.getElementById("tasbih-mode");
    if (modeSel) {
        modeSel.value = state.mode || "single";
        modeSel.addEventListener("change", () => {
            state.mode = modeSel.value; state.current = 0; state.seqStep = 0;
            if (state.mode === "seq") { state.dhikrIndex = 0; dhikrSelect.value = 0; }
            saveTasbih(state); render();
        });
    }
    const hap = document.getElementById("tasbih-haptic");
    if (hap) { hap.checked = state.haptic !== false; hap.addEventListener("change", () => { state.haptic = hap.checked; saveTasbih(state); }); }
    const custom = document.getElementById("tasbih-custom");
    if (custom) custom.addEventListener("change", () => {
        const v = Math.round(Number(custom.value));
        if (v >= 1 && v <= 100000) { state.target = v; targetSelect.value = ["33", "100", "1000"].includes(String(v)) ? v : targetSelect.value; state.current = 0; saveTasbih(state); render(); }
    });

    dhikrSelect.addEventListener("change", () => {
        if (state.mode === "seq") { state.mode = "single"; const m = document.getElementById("tasbih-mode"); if (m) m.value = "single"; }
        state.dhikrIndex = Number(dhikrSelect.value);
        state.current = 0;
        saveTasbih(state);
        render();
    });

    targetSelect.addEventListener("change", () => {
        state.target = Number(targetSelect.value);
        state.current = 0;
        saveTasbih(state);
        render();
    });

    resetBtn.addEventListener("click", () => {
        state.current = 0;
        state.rounds = 0;
        state.seqStep = 0;
        saveTasbih(state);
        render();
    });

    render();
});
