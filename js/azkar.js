/* =========================================
   صفحة الأذكار - بحث وفلترة
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("search-input");
    const filter = document.getElementById("filter-select");
    const sections = document.querySelectorAll("section[data-azkar-type]");

    function apply() {
        const q = (input?.value || "").trim();
        const type = filter?.value || "all";

        sections.forEach((sec) => {
            const secType = sec.dataset.azkarType;
            const groups = sec.querySelectorAll(".azkar-group[data-azkar-type]");

            // الفلتر "التسبيح": يظهر مجموعات التسبيح داخل الصباح والمساء فقط
            if (type === "tasbeeh") {
                if (groups.length === 0) { sec.style.display = "none"; return; }
                sec.style.display = "";
                sec.querySelectorAll(".azkar-group").forEach((g) => {
                    const isTasbeeh = g.dataset.azkarType === "tasbeeh";
                    const textMatch = q === "" || g.textContent.includes(q);
                    g.style.display = isTasbeeh && textMatch ? "" : "none";
                });
                return;
            }

            // باقي الفلاتر
            sec.querySelectorAll(".azkar-group").forEach((g) => { g.style.display = ""; });
            const typeMatch = type === "all" || secType === type;
            const textMatch = q === "" || sec.textContent.includes(q);
            sec.style.display = typeMatch && textMatch ? "" : "none";
        });

        const empty = document.getElementById("no-results");
        if (empty) {
            const anyVisible = Array.from(sections).some((s) => s.style.display !== "none");
            empty.style.display = anyVisible ? "none" : "block";
        }
    }

    input?.addEventListener("input", apply);
    filter?.addEventListener("change", apply);
    apply();
});
