/* =========================================
   هيكل الجوال: شريط تبويب سفلي + قائمة "المزيد"
========================================= */
(function () {
    const TABS = [
        { href: "index.html", icon: "mosque", label: "الرئيسية" },
        { href: "azkar.html", icon: "book", label: "الأذكار" },
        { href: "tasbih.html", icon: "beads", label: "السبحة" },
        { href: "settings.html", icon: "gear", label: "الإعدادات" },
    ];
    const MORE = [
        { href: "tools.html", icon: "star", label: "كل الأدوات" },
        { href: "missed-prayers.html", icon: "clock", label: "الصلوات الفائتة" },
        { href: "donate.html", icon: "hands", label: "الصدقة والتبرع" },
        { href: "quran.html", icon: "quran", label: "المصحف الشريف" },
        { href: "qibla.html", icon: "compass", label: "اتجاه القبلة" },
        { href: "hijri.html", icon: "calendar", label: "التقويم الهجري" },
        { href: "ramadan.html", icon: "moon", label: "إمساكية رمضان" },
        { href: "mood.html", icon: "star", label: "دعاء على قدر حالك" },
        { href: "hajj.html", icon: "kaaba", label: "دليل الحج والعمرة" },
        { href: "names.html", icon: "star", label: "أسماء الله الحسنى" },
        { href: "profile.html", icon: "trophy", label: "ملفي وأهدافي" },
        { href: "stats.html", icon: "chart", label: "الإحصائيات" },
        { href: "achievements.html", icon: "trophy", label: "سجل الإنجازات" },
        { href: "nawafel.html", icon: "moon", label: "السنن والنوافل" },
        { href: "wudu.html", icon: "drop", label: "الوضوء والمسح على الخفين" },
        { href: "fiqh.html", icon: "quran", label: "تعلّم فقه الصلاة" },
        { href: "missed-fasting.html", icon: "calendar", label: "الصيام الفائت" },
        { href: "about.html", icon: "info", label: "عن مِرفاق" },
    ];
    const page = (location.pathname.split("/").pop() || "index.html") || "index.html";

    document.addEventListener("DOMContentLoaded", () => {
        const bar = document.createElement("nav");
        bar.className = "tabbar";
        bar.setAttribute("aria-label", "التنقل");
        let moreActive = MORE.some((m) => m.href === page);
        bar.innerHTML = TABS.map((t) =>
            '<a href="' + t.href + '" class="tab' + (t.href === page ? " active" : "") + '">' +
            mirfaqIcon(t.icon, 24) + '<span>' + t.label + '</span></a>'
        ).join("") +
            '<button class="tab more-tab' + (moreActive ? " active" : "") + '" id="more-tab" type="button">' +
            mirfaqIcon("star", 24) + '<span>المزيد</span></button>';
        document.body.appendChild(bar);

        const sheet = document.createElement("div");
        sheet.className = "more-sheet";
        sheet.id = "more-sheet";
        sheet.innerHTML = '<div class="more-backdrop"></div><div class="more-panel"><div class="more-grip"></div>' +
            MORE.map((m) =>
                '<a href="' + m.href + '" class="more-item' + (m.href === page ? " active" : "") + '">' +
                mirfaqIcon(m.icon, 22) + '<span>' + m.label + '</span></a>'
            ).join("") + '</div>';
        document.body.appendChild(sheet);

        const close = () => sheet.classList.remove("open");
        document.getElementById("more-tab").addEventListener("click", () => sheet.classList.toggle("open"));
        sheet.querySelector(".more-backdrop").addEventListener("click", close);
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

        // تذييل موحّد لكل الصفحات (يستبدل أي تذييل قديم)
        document.querySelectorAll("footer.site-footer, footer.mf-footer").forEach((f) => f.remove());
        if (page !== "adhan-screen.html" && page !== "donate-embed.html") {
            const ft = document.createElement("footer");
            ft.className = "mf-footer";
            ft.innerHTML =
                '<div class="mf-f-brand"><img src="ek-mark.png" alt="" width="44" height="44"><div><strong>الخالد تك</strong><small>El Khaled Tech</small></div></div>' +
                '<p class="mf-f-tag">مِرفاق.. خيرُ رفيقٍ لخيرِ طريق.</p>' +
                '<div class="mf-f-links">' +
                '<a href="https://youtube.com/channel/UCqdxwGAeGjSD1ouSl4U3-Rg" target="_blank" rel="noopener">يوتيوب</a>' +
                '<a href="https://www.tiktok.com/@elkhaled_tech" target="_blank" rel="noopener">تيك توك</a>' +
                '<a href="https://khaledmousa2005.github.io/" target="_blank" rel="noopener">موقع الشركة</a>' +
                '<a href="mailto:elkhaledtech@gmail.com">البريد</a></div>' +
                '<a class="mf-f-donate" id="mf-f-donate" href="donate.html">' + mirfaqIcon("hands", 20) + ' الصدقة والتبرع</a>' +
                '<p class="mf-f-note">خالص لوجه الله، بلا إعلانات، وبياناتك تبقى على جهازك.</p>' +
                '<p class="mf-f-copy">&copy; 2026 الخالد تك &middot; مِرفاق 3.9 &middot; <a href="about.html">عن مِرفاق</a> &middot; <a href="help.html">مساعدة</a></p>';
            const tb = document.querySelector(".tabbar");
            document.body.insertBefore(ft, tb || null);
        }

        // زر إعدادات سريع في الشريط العلوي على الجوال
        const nav = document.querySelector(".navbar");
        if (nav) {
            const g = document.createElement("a");
            g.href = "settings.html";
            g.className = "nav-gear";
            g.setAttribute("aria-label", "الإعدادات");
            g.innerHTML = mirfaqIcon("gear", 24);
            nav.appendChild(g);
        }
    });
})();
