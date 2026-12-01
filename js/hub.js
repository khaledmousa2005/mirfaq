/* شاشة الأدوات: كل قسم هنا يُفعَّل/يُعطَّل من config.json عن بُعد (المفتاح id) */
const MF_HUB = [
  { id: "home", href: "index.html", icon: "clock", label: "أوقات الصلاة" },
  { id: "quran", href: "quran.html", icon: "quran", label: "المصحف الشريف" },
  { id: "khatmah", href: "khatmah.html", icon: "quran", label: "متابعة الختمة" },
  { id: "cards", href: "cards.html", icon: "gem", label: "بطاقات التهنئة" },
  { id: "qibla", href: "qibla.html", icon: "compass", label: "اتجاه القبلة" },
  { id: "hijri", href: "hijri.html", icon: "calendar", label: "التقويم الهجري" },
  { id: "ramadan", href: "ramadan.html", icon: "moon", label: "إمساكية رمضان" },
  { id: "mood", href: "mood.html", icon: "star", label: "دعاء على قدر حالك" },
  { id: "hajj", href: "hajj.html", icon: "kaaba", label: "دليل الحج والعمرة" },
  { id: "tasbih", href: "tasbih.html", icon: "beads", label: "السبحة" },
  { id: "azkar", href: "azkar.html", icon: "book", label: "الأذكار" },
  { id: "names", href: "names.html", icon: "star", label: "أسماء الله الحسنى" },
  { id: "stats", href: "stats.html", icon: "chart", label: "الإحصائيات" },
  { id: "achievements", href: "achievements.html", icon: "trophy", label: "سجل الإنجازات" },
  { id: "missed", href: "missed-prayers.html", icon: "clock", label: "الصلوات الفائتة" },
  { id: "fasting", href: "missed-fasting.html", icon: "moon", label: "الصيام الفائت" },
  { id: "nawafel", href: "nawafel.html", icon: "moon", label: "السنن والنوافل" },
  { id: "wudu", href: "wudu.html", icon: "drop", label: "الوضوء" },
  { id: "fiqh", href: "fiqh.html", icon: "quran", label: "فقه الصلاة" },
  { id: "profile", href: "profile.html", icon: "trophy", label: "ملفي وأهدافي" },
  { id: "mosques", href: "https://www.google.com/maps/search/%D9%85%D8%B3%D8%AC%D8%AF", icon: "kaaba", label: "المساجد القريبة (يحتاج إنترنت)" },
  { id: "help", href: "help.html", icon: "info", label: "الأذان لا يعمل؟" },
  { id: "settings", href: "settings.html", icon: "gear", label: "الإعدادات" },
  { id: "about", href: "about.html", icon: "info", label: "عن مِرفاق" },
];
document.addEventListener("DOMContentLoaded", () => {
  const off = (window.mfFeatureOn || (() => true));
  const box = document.getElementById("hub");
  if (!box) return;
  box.innerHTML = MF_HUB.filter((h) => off(h.id)).map((h) =>
    '<a class="hub-item" href="' + h.href + '"><span class="hub-ic">' + mirfaqIcon(h.icon, 30) + '</span><span class="hub-lb">' + h.label + '</span></a>').join("");
  if (window.mfApply) mfApply(box);
});
