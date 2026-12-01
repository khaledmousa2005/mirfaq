/* =========================================
   الصلوات الفائتة + الصيام الفائت
========================================= */

const MISSED_KEY = "mirfaq.missedPrayers";
const FAST_KEY = "mirfaq.missedFasting";

function loadMissed() {
    try {
        return Object.assign({ fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 },
            JSON.parse(localStorage.getItem(MISSED_KEY) || "{}"));
    } catch (e) {
        return { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
    }
}

function saveMissed(m) {
    localStorage.setItem(MISSED_KEY, JSON.stringify(m));
}

/* ---------- الصلوات الفائتة ---------- */
document.addEventListener("DOMContentLoaded", () => {
    const list = document.getElementById("missed-list");
    if (list) {
        let missed = loadMissed();

        function total() {
            return OBLIGATORY.reduce((sum, k) => sum + (missed[k] || 0), 0);
        }

        function render() {
            list.innerHTML = "";
            OBLIGATORY.forEach((key) => {
                const row = document.createElement("div");
                row.className = "counter-row";
                row.innerHTML =
                    '<span class="label">' + prayerName(key) + '</span>' +
                    '<div class="counter-controls">' +
                    '<button class="btn small neutral" data-act="dec">−</button>' +
                    '<span class="count">' + (missed[key] || 0) + '</span>' +
                    '<button class="btn small" data-act="inc">+</button>' +
                    '<button class="btn small warn" data-act="qada">قضيت واحدة</button>' +
                    '</div>';
                row.querySelector('[data-act="inc"]').addEventListener("click", () => {
                    missed[key] = (missed[key] || 0) + 1;
                    saveMissed(missed); render();
                });
                row.querySelector('[data-act="dec"]').addEventListener("click", () => {
                    missed[key] = Math.max(0, (missed[key] || 0) - 1);
                    saveMissed(missed); render();
                });
                row.querySelector('[data-act="qada"]').addEventListener("click", () => {
                    if ((missed[key] || 0) > 0) {
                        missed[key]--;
                        saveMissed(missed); render();
                        const modal = document.getElementById("star-modal");
                        if (modal) modal.style.display = "flex";
                    }
                });
                list.appendChild(row);
            });
            document.getElementById("missed-total").textContent = total();
        }

        document.getElementById("qada-plan-btn")?.addEventListener("click", () => {
            const rate = Math.max(1, Number(document.getElementById("qada-rate").value) || 5);
            const t = total();
            const res = document.getElementById("qada-plan-result");
            if (t === 0) { res.textContent = T("ما شاء الله، لا توجد صلوات فائتة"); return; }
            const days = Math.ceil(t / rate);
            const end = new Date(Date.now() + days * 86400000);
            res.innerHTML = mfFmt("plan", { r: "<strong>" + rate + "</strong>", d: "<strong>" + days + "</strong>", e: "<strong>" + end.toLocaleDateString(mfLocale(), { year: "numeric", month: "long", day: "numeric" }) + "</strong>" });
        });

        document.getElementById("missed-reset")?.addEventListener("click", () => {
            missed = { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
            saveMissed(missed); render();
        });

        document.getElementById("close-star-modal")?.addEventListener("click", () => {
            document.getElementById("star-modal").style.display = "none";
        });

        render();
    }

    /* ---------- الصيام الفائت ---------- */
    const fastCount = document.getElementById("fast-missed-count");
    if (fastCount) {
        let fast = {};
        try { fast = JSON.parse(localStorage.getItem(FAST_KEY) || "{}"); } catch (e) {}
        if (typeof fast.missed !== "number") fast.missed = 0;

        const doneEl = document.getElementById("fast-done-count");
        if (typeof fast.done !== "number") fast.done = 0;

        function renderFast() {
            fastCount.textContent = fast.missed;
            if (doneEl) doneEl.textContent = fast.done;
            localStorage.setItem(FAST_KEY, JSON.stringify(fast));
        }

        document.getElementById("fast-inc")?.addEventListener("click", () => { fast.missed++; renderFast(); });
        document.getElementById("fast-dec")?.addEventListener("click", () => { fast.missed = Math.max(0, fast.missed - 1); renderFast(); });
        document.getElementById("fast-qada")?.addEventListener("click", () => {
            if (fast.missed > 0) {
                fast.missed--;
                fast.done++;
                renderFast();
                const modal = document.getElementById("star-modal");
                if (modal) modal.style.display = "flex";
            }
        });
        document.getElementById("close-star-modal")?.addEventListener("click", () => {
            document.getElementById("star-modal").style.display = "none";
        });

        renderFast();
    }
});
