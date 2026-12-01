/* =========================================
   بيانات مشتركة - مِرفاق
========================================= */

// أسماء الصلوات بالترتيب
const PRAYERS = [
    { key: "fajr",    name: "الفجر" },
    { key: "sunrise", name: "الشروق" },
    { key: "dhuhr",   name: "الظهر" },
    { key: "asr",     name: "العصر" },
    { key: "maghrib", name: "المغرب" },
    { key: "isha",    name: "العشاء" },
];

// الصلوات الخمس المفروضة فقط (بدون الشروق)
const OBLIGATORY = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

// مدن مصرية بإحداثياتها (حساب الأوقات يتم على الجهاز بدون إنترنت)
const CITIES = [
    { name: "بني سويف",        lat: 29.066,  lon: 31.099 },
    { name: "القاهرة",         lat: 30.044,  lon: 31.236 },
    { name: "الجيزة",          lat: 30.013,  lon: 31.209 },
    { name: "الإسكندرية",      lat: 31.200,  lon: 29.919 },
    { name: "المنيا",          lat: 28.110,  lon: 30.750 },
    { name: "أسيوط",           lat: 27.181,  lon: 31.184 },
    { name: "سوهاج",           lat: 26.557,  lon: 31.695 },
    { name: "قنا",             lat: 26.155,  lon: 32.716 },
    { name: "الأقصر",          lat: 25.687,  lon: 32.640 },
    { name: "أسوان",           lat: 24.089,  lon: 32.900 },
    { name: "المنصورة",        lat: 31.041,  lon: 31.378 },
    { name: "طنطا",            lat: 30.787,  lon: 31.002 },
    { name: "الزقازيق",        lat: 30.588,  lon: 31.502 },
    { name: "بورسعيد",         lat: 31.265,  lon: 32.302 },
    { name: "السويس",          lat: 29.967,  lon: 32.550 },
    { name: "الإسماعيلية",     lat: 30.596,  lon: 32.271 },
    { name: "دمياط",           lat: 31.417,  lon: 31.814 },
    { name: "الفيوم",          lat: 29.308,  lon: 30.843 },
    { name: "مدينة الشروق",    lat: 30.130,  lon: 31.625 },
    { name: "مكة المكرمة",     lat: 21.389,  lon: 39.858 },

    // 2.7+: مدن إضافية (مصر أولاً ثم العالم). تُضاف في الآخر ليبقى ترتيب الاختيار المحفوظ كما هو
    { name: "بنها", lat: 30.466, lon: 31.185 },
    { name: "شبين الكوم", lat: 30.559, lon: 31.012 },
    { name: "كفر الشيخ", lat: 31.111, lon: 30.940 },
    { name: "دمنهور", lat: 31.034, lon: 30.468 },
    { name: "المحلة الكبرى", lat: 30.970, lon: 31.167 },
    { name: "كفر الدوار", lat: 31.133, lon: 30.130 },
    { name: "دسوق", lat: 31.135, lon: 30.648 },
    { name: "رشيد", lat: 31.404, lon: 30.417 },
    { name: "مرسى مطروح", lat: 31.353, lon: 27.237 },
    { name: "العلمين", lat: 30.833, lon: 28.955 },
    { name: "العريش", lat: 31.132, lon: 33.800 },
    { name: "رفح", lat: 31.297, lon: 34.244 },
    { name: "الطور", lat: 28.241, lon: 33.623 },
    { name: "شرم الشيخ", lat: 27.915, lon: 34.330 },
    { name: "دهب", lat: 28.495, lon: 34.514 },
    { name: "نويبع", lat: 29.030, lon: 34.660 },
    { name: "الغردقة", lat: 27.258, lon: 33.812 },
    { name: "سفاجا", lat: 26.730, lon: 33.936 },
    { name: "القصير", lat: 26.104, lon: 34.278 },
    { name: "مرسى علم", lat: 25.063, lon: 34.896 },
    { name: "إدفو", lat: 24.978, lon: 32.874 },
    { name: "كوم أمبو", lat: 24.476, lon: 32.935 },
    { name: "إسنا", lat: 25.293, lon: 32.554 },
    { name: "نجع حمادي", lat: 26.049, lon: 32.241 },
    { name: "دشنا", lat: 26.128, lon: 32.466 },
    { name: "أبو تيج", lat: 27.043, lon: 31.318 },
    { name: "ملوي", lat: 27.731, lon: 30.841 },
    { name: "دير مواس", lat: 27.639, lon: 30.842 },
    { name: "مغاغة", lat: 28.646, lon: 30.842 },
    { name: "بني مزار", lat: 28.500, lon: 30.800 },
    { name: "سمالوط", lat: 28.312, lon: 30.710 },
    { name: "الواسطى", lat: 29.340, lon: 31.205 },
    { name: "ناصر", lat: 29.150, lon: 31.150 },
    { name: "سمسطا", lat: 29.300, lon: 31.240 },
    { name: "إهناسيا", lat: 29.080, lon: 30.930 },
    { name: "ببا", lat: 29.075, lon: 31.100 },
    { name: "الفشن", lat: 28.822, lon: 30.898 },
    { name: "أبشواي", lat: 29.360, lon: 30.680 },
    { name: "سنورس", lat: 29.410, lon: 30.860 },
    { name: "طامية", lat: 29.470, lon: 30.960 },
    { name: "إطسا", lat: 29.236, lon: 30.790 },
    { name: "العياط", lat: 29.620, lon: 31.250 },
    { name: "6 أكتوبر", lat: 29.957, lon: 30.927 },
    { name: "الشيخ زايد", lat: 30.019, lon: 30.972 },
    { name: "حلوان", lat: 29.850, lon: 31.334 },
    { name: "مدينة نصر", lat: 30.056, lon: 31.330 },
    { name: "مصر الجديدة", lat: 30.090, lon: 31.320 },
    { name: "التجمع الخامس", lat: 30.008, lon: 31.430 },
    { name: "العاصمة الإدارية", lat: 30.020, lon: 31.760 },
    { name: "العبور", lat: 30.200, lon: 31.480 },
    { name: "العاشر من رمضان", lat: 30.300, lon: 31.750 },
    { name: "بدر", lat: 30.140, lon: 31.710 },
    { name: "15 مايو", lat: 29.760, lon: 31.300 },
    { name: "القناطر الخيرية", lat: 30.190, lon: 31.130 },
    { name: "الخانكة", lat: 30.215, lon: 31.365 },
    { name: "قليوب", lat: 30.180, lon: 31.205 },
    { name: "شبرا الخيمة", lat: 30.128, lon: 31.242 },
    { name: "أبو كبير", lat: 30.727, lon: 31.670 },
    { name: "بلبيس", lat: 30.420, lon: 31.568 },
    { name: "منيا القمح", lat: 30.520, lon: 31.350 },
    { name: "فاقوس", lat: 30.727, lon: 31.797 },
    { name: "القنطرة", lat: 30.855, lon: 32.320 },
    { name: "بور فؤاد", lat: 31.250, lon: 32.318 },
    { name: "الواحات الداخلة", lat: 25.500, lon: 29.160 },
    { name: "الخارجة", lat: 25.440, lon: 30.550 },
    { name: "سيوة", lat: 29.203, lon: 25.519 },
    { name: "الرياض", lat: 24.713, lon: 46.675 },
    { name: "جدة", lat: 21.485, lon: 39.192 },
    { name: "المدينة المنورة", lat: 24.470, lon: 39.612 },
    { name: "الدمام", lat: 26.420, lon: 50.088 },
    { name: "دبي", lat: 25.205, lon: 55.271 },
    { name: "أبوظبي", lat: 24.453, lon: 54.377 },
    { name: "الدوحة", lat: 25.286, lon: 51.531 },
    { name: "الكويت", lat: 29.376, lon: 47.977 },
    { name: "المنامة", lat: 26.228, lon: 50.586 },
    { name: "مسقط", lat: 23.588, lon: 58.383 },
    { name: "عمّان", lat: 31.954, lon: 35.910 },
    { name: "القدس", lat: 31.768, lon: 35.214 },
    { name: "بيروت", lat: 33.894, lon: 35.502 },
    { name: "دمشق", lat: 33.513, lon: 36.292 },
    { name: "بغداد", lat: 33.312, lon: 44.361 },
    { name: "الخرطوم", lat: 15.500, lon: 32.560 },
    { name: "طرابلس", lat: 32.887, lon: 13.191 },
    { name: "تونس", lat: 36.806, lon: 10.181 },
    { name: "الجزائر", lat: 36.753, lon: 3.059 },
    { name: "الرباط", lat: 34.020, lon: -6.841 },
    { name: "الدار البيضاء", lat: 33.573, lon: -7.589 },
    { name: "إسطنبول", lat: 41.008, lon: 28.978 },
    { name: "لندن", lat: 51.507, lon: -0.128 },
    { name: "باريس", lat: 48.857, lon: 2.352 },
    { name: "برلين", lat: 52.520, lon: 13.405 },
    { name: "روما", lat: 41.903, lon: 12.496 },
    { name: "مدريد", lat: 40.417, lon: -3.704 },
    { name: "أمستردام", lat: 52.368, lon: 4.904 },
    { name: "نيويورك", lat: 40.713, lon: -74.006 },
    { name: "تورنتو", lat: 43.653, lon: -79.383 },
    { name: "لوس أنجلوس", lat: 34.052, lon: -118.244 },
    { name: "شيكاغو", lat: 41.878, lon: -87.630 },
    { name: "سيدني", lat: -33.869, lon: 151.209 },
    { name: "كوالالمبور", lat: 3.139, lon: 101.687 },
    { name: "جاكرتا", lat: -6.209, lon: 106.846 },
    { name: "إسلام آباد", lat: 33.684, lon: 73.048 },
    { name: "كراتشي", lat: 24.861, lon: 67.001 },
    { name: "دكا", lat: 23.810, lon: 90.413 },
];

// نصائح اليوم
const TIPS = [
    "حافظ على الصلاة في وقتها، فهي أحب الأعمال إلى الله.",
    "اذكر الله تطمئن القلوب.",
    "لا يرد القضاء إلا الدعاء، فأكثر من الدعاء.",
    "ابدأ يومك بالفجر يبارك الله لك في يومك.",
    "الصلاة نور في الدنيا والآخرة.",
    "من حافظ على الصلوات الخمس كانت له نوراً وبرهاناً ونجاةً يوم القيامة.",
    "أقرب ما يكون العبد من ربه وهو ساجد، فأكثر الدعاء.",
    "الاستغفار يفتح أبواب الرزق والفرج.",
    "سبحان الله وبحمده، سبحان الله العظيم، كلمتان خفيفتان على اللسان ثقيلتان في الميزان.",
    "صلِّ على النبي ﷺ، فإن صلاتك تُعرض عليه.",
    "قراءة آية الكرسي بعد كل صلاة سبب لدخول الجنة.",
    "الصدقة تطفئ الخطيئة كما يطفئ الماء النار.",
    "من قال: لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، مئة مرة، كانت له عدل عشر رقاب.",
    "بادروا بالأعمال الصالحات، فالعمر قصير.",
    "الوضوء نور يوم القيامة، فأحسن وضوءك.",
];

// أصوات الأذان المتوفرة داخل التطبيق
/* حزم الأصوات المنطوقة المضمّنة (تُملأ بعد اعتماد الأصوات). المقاطع: v_<id>_near_<صلاة> ، v_<id>_little_<صلاة> ، v_<id>_sunrise ، v_<id>_qiyam ، v_<id>_duha ، v_<id>_friday ، v_<id>_iqama */
const VOICE_PACKS = [{ id: "orus", name: "صوت رجل (Orus)" }];
const ADHAN_SOUNDS = [
    { id: "adhan_eg01", name: "أذان مصري ١", reciter: "Cairo Abdul Baset", group: "EG", src: "audio/adhan_eg01.ogg" },
    { id: "adhan_eg02", name: "أذان مصري ٢", reciter: "Cairo Al Hosari", group: "EG", src: "audio/adhan_eg02.ogg" },
    { id: "adhan_eg03", name: "أذان مصري ٣", reciter: "Cairo AlFajr", group: "EG", src: "audio/adhan_eg03.ogg" },
    { id: "adhan_eg04", name: "أذان مصري ٤", reciter: "Cairo Mohammed Al Banna", group: "EG", src: "audio/adhan_eg04.ogg" },
    { id: "adhan_eg05", name: "أذان مصري ٥", reciter: "Cairo Shuaisha", group: "EG", src: "audio/adhan_eg05.ogg" },
    { id: "adhan_eg06", name: "أذان مصري ٦", reciter: "Egypt", group: "EG", src: "audio/adhan_eg06.ogg" },
    { id: "adhan_eg07", name: "أذان مصري ٧", reciter: "Egypt 2", group: "EG", src: "audio/adhan_eg07.ogg" },
    { id: "adhan_eg08", name: "أذان مصري ٨", reciter: "حسن عبد الستار", group: "EG", src: "audio/adhan_eg08.ogg" },
    { id: "adhan_eg09", name: "أذان مصري ٩", reciter: "حسين رجب", group: "EG", src: "audio/adhan_eg09.ogg" },
    { id: "adhan_eg10", name: "أذان مصري ١٠", reciter: "حسين عفيفي1", group: "EG", src: "audio/adhan_eg10.ogg" },
    { id: "adhan_eg11", name: "أذان مصري ١١", reciter: "حسين عفيفي2", group: "EG", src: "audio/adhan_eg11.ogg" },
    { id: "adhan_eg12", name: "أذان مصري ١٢", reciter: "سامي ديولي1", group: "EG", src: "audio/adhan_eg12.ogg" },
    { id: "adhan_eg13", name: "أذان مصري ١٣", reciter: "سامي ديولي2", group: "EG", src: "audio/adhan_eg13.ogg" },
    { id: "adhan_eg14", name: "أذان مصري ١٤", reciter: "عبدالمطلب نجدي", group: "EG", src: "audio/adhan_eg14.ogg" },
    { id: "adhan_eg15", name: "أذان مصري ١٥", reciter: "عبدالملك النعمان", group: "EG", src: "audio/adhan_eg15.ogg" },
    { id: "adhan_eg16", name: "أذان مصري ١٦", reciter: "فيصل عبدالملك النعمان", group: "EG", src: "audio/adhan_eg16.ogg" },
    { id: "adhan_eg17", name: "أذان مصري ١٧", reciter: "عصام بخاري1", group: "EG", src: "audio/adhan_eg17.ogg" },
    { id: "adhan_eg18", name: "أذان مصري ١٨", reciter: "عصام بخاري2", group: "EG", src: "audio/adhan_eg18.ogg" },
    { id: "adhan_eg19", name: "أذان مصري ١٩", reciter: "عصام بخاري3", group: "EG", src: "audio/adhan_eg19.ogg" },
    { id: "adhan_eg20", name: "أذان مصري ٢٠", reciter: "عمر يوسف كمال", group: "EG", src: "audio/adhan_eg20.ogg" },
    { id: "adhan_eg21", name: "أذان مصري ٢١", reciter: "ماجد حكيم", group: "EG", src: "audio/adhan_eg21.ogg" },
    { id: "adhan_eg22", name: "أذان مصري ٢٢", reciter: "محمد ماجد حكيم", group: "EG", src: "audio/adhan_eg22.ogg" },
    { id: "adhan_eg23", name: "أذان مصري ٢٣", reciter: "كامل نجدي", group: "EG", src: "audio/adhan_eg23.ogg" },
    { id: "adhan_eg24", name: "أذان مصري ٢٤", reciter: "Z Adhaan", group: "EG", src: "audio/adhan_eg24.ogg" },
    { id: "adhan_eg25", name: "أذان مصري ٢٥", reciter: "Z Adhaan 2", group: "EG", src: "audio/adhan_eg25.ogg" },
    { id: "adhan_sa01", name: "أذان سعودي ١", reciter: "1st Haram Makkah best", group: "SA", src: "audio/adhan_sa01.ogg" },
    { id: "adhan_sa02", name: "أذان سعودي ٢", reciter: "2nd Fajr Haram Makkah best", group: "SA", src: "audio/adhan_sa02.ogg" },
    { id: "adhan_sa03", name: "أذان سعودي ٣", reciter: "3rd Haram Makkah", group: "SA", src: "audio/adhan_sa03.ogg" },
    { id: "adhan_sa04", name: "أذان سعودي ٤", reciter: "4th Haram Makkah by Mulla", group: "SA", src: "audio/adhan_sa04.ogg" },
    { id: "adhan_sa05", name: "أذان سعودي ٥", reciter: "5th Haram Makkah", group: "SA", src: "audio/adhan_sa05.ogg" },
    { id: "adhan_aq01", name: "أذان المسجد الأقصى ١", reciter: "Al-Aqsa Masjid (Naaji Qazzaaz)", group: "PS", src: "audio/adhan_aq01.ogg" },
    { id: "adhan_aq02", name: "أذان المسجد الأقصى ٢", reciter: "Al-Aqsa Masjid (Naaji Qazzaaz 2)", group: "PS", src: "audio/adhan_aq02.ogg" },
    { id: "adhan_aq03", name: "أذان المسجد الأقصى ٣", reciter: "Al-Aqsa", group: "PS", src: "audio/adhan_aq03.ogg" },
    { id: "adhan_sa06", name: "أذان سعودي ٦ (الحرم المكي)", reciter: "Haram Makkah best 2", group: "SA", src: "audio/adhan_sa06.ogg" },
    { id: "adhan_sa07", name: "أذان سعودي ٧ (الحرم المكي)", reciter: "Haram Makkah best 3", group: "SA", src: "audio/adhan_sa07.ogg" },
    { id: "adhan_sa08", name: "أذان المغرب في المسجد الحرام (2012)", reciter: "Maghrib Adhan Masjid al-Haram, Wikimedia Commons CC BY 3.0", group: "SA", src: "audio/adhan_sa08.ogg" },
    { id: "adhan_om01", name: "أذان عُماني", reciter: "Oman", group: "OM", src: "audio/adhan_om01.ogg" },
    { id: "adhan_tn01", name: "أذان تونسي", reciter: "Tunisia", group: "TN", src: "audio/adhan_tn01.ogg" },
    { id: "adhan_ae01", name: "أذان عجمان (الإمارات)", reciter: "Ajman UAE", group: "AE", src: "audio/adhan_ae01.ogg" },
    { id: "adhan_ae02", name: "أذان الفجر - أم القيوين", reciter: "AlFajr Umm alQaiwain", group: "AE", src: "audio/adhan_ae02.ogg" },
    { id: "adhan_mv01", name: "أذان جزر المالديف", reciter: "Maldive Islands", group: "MV", src: "audio/adhan_mv01.ogg" },
    { id: "adhan_my01", name: "أذان الفجر - ماليزيا", reciter: "Malaysia Al Fajr", group: "MY", src: "audio/adhan_my01.ogg" },
    { id: "adhan_tr01", name: "أذان إسطنبول", reciter: "Adhan in Istanbul, Wikimedia Commons CC0", group: "TR", src: "audio/adhan_tr01.ogg" },
];

// أذكار السبحة
const ADHKAR = [
    "سُبْحَانَ الله",
    "الْحَمْدُ لِلَّه",
    "اللهُ أَكْبَر",
    "لَا إِلَهَ إِلَّا الله",
    "أَسْتَغْفِرُ الله",
    "سُبْحَانَ اللهِ وَبِحَمْدِه",
    "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِالله",
    "اللَّهُمَّ صَلِّ عَلَى مُحَمَّد",
];

/* =========================================
   الإعدادات (localStorage)
========================================= */
const DEFAULT_SETTINGS = {
    cityIndex: 0,          // بني سويف
    customLat: null,
    customLon: null,
    method: "Egyptian",    // الهيئة المصرية العامة للمساحة
    madhab: "Shafi",       // الشافعي (العصر)
    adhanSound: "adhan_eg01",
    adhanOnPrayer: true,   // تشغيل الأذان عند دخول الوقت (أثناء فتح الصفحة)
    preReminder: 10,       // تنبيه قبل الأذان بدقائق (0 = بدون)
    notifications: false,
    theme: "light",        // light | dark
    extraDuha: false,      // تذكير صلاة الضحى (بعد الشروق بقرابة 20 دقيقة)
    extraQiyam: false,     // تذكير بداية الثلث الأخير من الليل
    extraFriday: false,    // تذكير يوم الجمعة (الصلاة على النبي وسورة الكهف)
    hijriOffset: 0,        // ضبط فرق يوم الهجري (-1 / 0 / +1)
    // --- 2.7: مرونة أكثر ---
    dstMode: "auto",       // auto = ساعة الجهاز | egypt = توقيت القاهرة بقاعدة الصيفي المصري | plus = +ساعة | minus = -ساعة (للعرض فقط)
    highLat: "auto",       // قاعدة خطوط العرض العالية: auto | MiddleOfTheNight | SeventhOfTheNight | TwilightAngle
    fajrAngle: null,       // زاوية فجر مخصصة (اختياري)
    ishaAngle: null,       // زاوية عشاء مخصصة (اختياري)
    adj: { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 }, // تعديل بالدقائق لكل صلاة
    adhanMode: "full",     // full | takbeer | tone | silent (الافتراضي لكل الصلوات)
    adhanSoundFajr: "",    // أذان مختلف للفجر ("" = نفس الأذان)
    prayerCfg: {},         // {fajr:{on:true,mode:"",iqama:0}, ...} تخصيص كل صلاة
    iqamaDefault: 0,       // دقائق بين الأذان والإقامة (0 = بدون)
    postAzkarMin: 0,       // تنبيه أذكار بعد الصلاة بعد كذا دقيقة من الأذان (0 = بدون)
    silenceAfterMin: 0,    // كتم الهاتف بعد الأذان بكذا دقيقة (يحتاج إذن عدم الإزعاج)
    flipSilence: false,    // قلب الهاتف لإيقاف الأذان
    fajrAlarm: false,      // منبه الفجر الذكي
    fajrChallenge: "math", // math | shake
    fajrOffset: 0,         // دقائق بعد الأذان
    womenMode: false,      // وضع العذر (إيقاف تتبع الصلوات والفوائت مؤقتاً)
    womenSince: null,
    ramadanSuhoor: 0,      // منبه السحور: دقائق قبل الفجر (0 = بدون)
    ramadanIftar: 0,       // تنبيه قبل الإفطار بدقائق (0 = بدون)
    autoAzkarPrompt: false,
    volumeTasbih: true,
    voice: "",             // حزمة الصوت المنطوق ("" = بدون)
    cue: {},               // {fajr:{style:"near|little", min:5}, ...}
    voiceX: { sunrise: 0, qiyam: false, duha: false, friday: false, iqama: false },
    nagMin: 10,            // تذكير "هل صليت؟" بعد الأذان بكذا دقيقة (0 = بدون)
};

function loadSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem("mirfaq.settings") || "{}");
        return Object.assign({}, DEFAULT_SETTINGS, saved);
    } catch (e) {
        return Object.assign({}, DEFAULT_SETTINGS);
    }
}

function saveSettings(s) {
    const str = JSON.stringify(s);
    window.__mfSaveErr = null;
    try {
        localStorage.setItem("mirfaq.settings", str);
        // قراءة عكسية للتأكد أن الحفظ تم فعلاً
        if (localStorage.getItem("mirfaq.settings") !== str) window.__mfSaveErr = "لم يثبت الحفظ في تخزين الجهاز";
    } catch (e) { window.__mfSaveErr = "تخزين الجهاز ممتلئ أو مقفول (" + (e && e.name) + ")"; }
    // نسخة احتياطية في ذاكرة التطبيق نفسه (خارج الـ WebView)
    try { if (window.MirfaqAndroid && window.MirfaqAndroid.saveBackup) window.MirfaqAndroid.saveBackup(str); } catch (e) {}
    return !window.__mfSaveErr;
}
/* سجل أخطاء الصفحات لعرضها في تشخيص الإعدادات */
window.addEventListener("error", (ev) => {
    try {
        const a = JSON.parse(localStorage.getItem("mirfaq.jsErrors") || "[]");
        a.unshift(new Date().toLocaleTimeString("en-GB") + " " + String(ev.message || "").slice(0, 90) + " @" + String(ev.filename || "").split("/").pop() + ":" + (ev.lineno || 0));
        localStorage.setItem("mirfaq.jsErrors", JSON.stringify(a.slice(0, 8)));
    } catch (e) {}
});

function getLocation() {
    const s = loadSettings();
    if (s.customLat !== null && s.customLon !== null) {
        return { lat: s.customLat, lon: s.customLon, name: s.customName || "إحداثيات مخصصة", gps: s.locSrc === "gps", acc: s.customAcc || null, at: s.customAt || null };
    }
    const c = CITIES[s.cityIndex] || CITIES[0];
    return { lat: c.lat, lon: c.lon, name: c.name };
}

/* =========================================
   حساب أوقات الصلاة على الجهاز (بدون إنترنت)
   باستخدام مكتبة adhan (batoulapps - رخصة MIT)
========================================= */
const __ptCache = new Map();
function computePrayerTimes(date) {
    const loc = getLocation();
    const s = loadSettings();
    const d0 = date || new Date();
    const ck = d0.getFullYear() + "-" + d0.getMonth() + "-" + d0.getDate() + "|" + loc.lat + "," + loc.lon + "|" + s.method + "|" + s.madhab + "|" + s.highLat + "|" + s.fajrAngle + "|" + s.ishaAngle + "|" + JSON.stringify(s.adj);
    const hit = __ptCache.get(ck); if (hit) return hit;
    if (__ptCache.size > 12) __ptCache.clear();
    const res = __computePT(date, loc, s); __ptCache.set(ck, res); return res;
}
function __computePT(date, loc, s) {
    const coordinates = new adhan.Coordinates(loc.lat, loc.lon);
    const params = adhan.CalculationMethod[s.method]
        ? adhan.CalculationMethod[s.method]()
        : adhan.CalculationMethod.Egyptian();
    params.madhab = s.madhab === "Hanafi" ? adhan.Madhab.Hanafi : adhan.Madhab.Shafi;
    if (s.highLat && s.highLat !== "auto" && adhan.HighLatitudeRule[s.highLat]) params.highLatitudeRule = adhan.HighLatitudeRule[s.highLat];
    else if (Math.abs(loc.lat) > 48) params.highLatitudeRule = adhan.HighLatitudeRule.recommended(coordinates);
    if (typeof s.fajrAngle === "number" && s.fajrAngle > 5 && s.fajrAngle < 30) params.fajrAngle = s.fajrAngle;
    if (typeof s.ishaAngle === "number" && s.ishaAngle > 5 && s.ishaAngle < 30) { params.ishaAngle = s.ishaAngle; params.ishaInterval = 0; }
    const aj = s.adj || {};
    ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"].forEach((k) => { if (typeof aj[k] === "number") params.adjustments[k] = (params.adjustments[k] || 0) + aj[k]; });
    const pt = new adhan.PrayerTimes(coordinates, date || new Date(), params);
    try { pt.lastThird = new adhan.SunnahTimes(pt).lastThirdOfTheNight; } catch (e) {}
    return pt;
}

// الصلاة الحالية والقادمة
function getCurrentAndNext() {
    const now = new Date();
    const today = computePrayerTimes(now);
    const times = {};
    PRAYERS.forEach((p) => { times[p.key] = today[p.key]; });

    let current = null, next = null;
    for (const p of PRAYERS) {
        if (times[p.key] && times[p.key] <= now) current = p.key;
    }
    for (const p of PRAYERS) {
        if (times[p.key] && times[p.key] > now) { next = p.key; break; }
    }
    if (!next) {
        // بعد العشاء: القادم فجر الغد
        const tomorrow = new Date(now.getTime() + 24 * 3600 * 1000);
        const t2 = computePrayerTimes(tomorrow);
        times.fajrTomorrow = t2.fajr;
        next = "fajrTomorrow";
        if (!current) current = "isha";
    }
    return { times, current, next };
}

function prayerTimeOf(key, ref) {
    const r = ref || getCurrentAndNext();
    if (key === "fajrTomorrow") return r.times.fajrTomorrow;
    return r.times[key];
}

function prayerName(key) {
    if (key === "fajrTomorrow") return T("الفجر");
    const p = PRAYERS.find((x) => x.key === key);
    return p ? T(p.name) : key;
}

// تنسيق الوقت 12 ساعة بالعربي
/* عرض الوقت: يتبع ساعة الجهاز، أو توقيت القاهرة، أو إزاحة يدوية ±ساعة (للعرض فقط، الأذان يُحسب بالوقت الفعلي) */
function mfTimeOpts(extra) {
    const m = loadSettings().dstMode;
    const o = Object.assign({ hour: "numeric", minute: "2-digit", hour12: true }, extra || {});
    if (m === "egypt") o.timeZone = "Africa/Cairo";
    return o;
}
function mfShiftMs() {
    const m = loadSettings().dstMode;
    return m === "plus" ? 3600000 : (m === "minus" ? -3600000 : 0);
}
function formatTime(date) {
    return new Date(date.getTime() + mfShiftMs()).toLocaleTimeString(mfLocale(), mfTimeOpts());
}
function formatClock(date) {
    return new Date(date.getTime() + mfShiftMs()).toLocaleTimeString(mfLocale(), mfTimeOpts({ second: "2-digit" }));
}
/* قاعدة الصيفي المصري (قانون 2023): من آخر جمعة في أبريل إلى آخر خميس في أكتوبر، +60 دقيقة */
function egyptDstInfo(year) {
    const lastDow = (y, m, dow) => { const d = new Date(Date.UTC(y, m + 1, 0)); while (d.getUTCDay() !== dow) d.setUTCDate(d.getUTCDate() - 1); return d.getUTCDate(); };
    const y = year || new Date().getFullYear();
    return { start: new Date(Date.UTC(y, 3, lastDow(y, 3, 5))), end: new Date(Date.UTC(y, 9, lastDow(y, 9, 4))) };
}

// تحويل الأرقام للأرقام العربية
function arDigits(x) {
    if (typeof mfLang === "function" && mfLang().code !== "ar") return String(x);
    return String(x).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
}

// تنسيق فارق زمني: 1س 30د 42ث بالأرقام العربية
function formatDiff(ms) {
    if (ms < 0) ms = 0;
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const p2 = (n) => String(n).padStart(2, "0");
    return p2(h) + ":" + p2(m) + ":" + p2(s);
}

/* إعداد كل صلاة: يدمج الافتراضي العام مع التخصيص */
function prayerConf(key) {
    const s = loadSettings();
    const c = (s.prayerCfg && s.prayerCfg[key]) || {};
    return {
        on: c.on !== false,
        mode: c.mode || s.adhanMode || "full",
        pre: typeof c.pre === "number" ? c.pre : s.preReminder,
        nag: typeof c.nag === "number" ? c.nag : (s.nagMin || 0),
        iqama: typeof c.iqama === "number" ? c.iqama : (s.iqamaDefault || 0),
        sound: (key === "fajr" && s.adhanSoundFajr) ? s.adhanSoundFajr : s.adhanSound,
    };
}
function adhanSrcFor(mode, key) {
    if (mode === "takbeer") return "audio/adhan_takbeer.ogg";
    if (mode === "tone") return "audio/tone_soft.ogg";
    const id = key ? prayerConf(key).sound : loadSettings().adhanSound;
    const found = ADHAN_SOUNDS.find((a) => a.id === id);
    return (found || ADHAN_SOUNDS[0]).src;
}
function getAdhanSrc() {
    const s = loadSettings();
    const found = ADHAN_SOUNDS.find((a) => a.id === s.adhanSound);
    return (found || ADHAN_SOUNDS[0]).src;
}

/* ---------- سجل الصلوات اليومي ---------- */
const LOG_KEY = "mirfaq.prayerLog";

function loadLog() {
    try { return JSON.parse(localStorage.getItem(LOG_KEY) || "{}"); }
    catch (e) { return {}; }
}

function saveLog(log) {
    localStorage.setItem(LOG_KEY, JSON.stringify(log));
}

function todayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

/* ---------- اتجاه القبلة (درجة من الشمال) ---------- */
function qiblaDegrees() {
    const loc = getLocation();
    return adhan.Qibla(new adhan.Coordinates(loc.lat, loc.lon));
}

/* ---------- التاريخ الهجري مع ضبط فرق اليوم ---------- */
function hijriDate(offsetExtra) {
    const s = loadSettings();
    const shift = ((s.hijriOffset || 0) + (offsetExtra || 0)) * 86400000;
    const d = new Date(Date.now() + shift);
    let fmt;
    try {
        fmt = new Intl.DateTimeFormat(mfHijriLocale(), { day: "numeric", month: "long", year: "numeric" });
    } catch (e) {
        fmt = new Intl.DateTimeFormat(mfHijriLocale().replace("-umalqura",""), { day: "numeric", month: "long", year: "numeric" });
    }
    return fmt.format(d);
}

function hijriParts(offsetExtra) {
    const s = loadSettings();
    const shift = ((s.hijriOffset || 0) + (offsetExtra || 0)) * 86400000;
    const d = new Date(Date.now() + shift);
    let fmt;
    try {
        fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric", month: "numeric", year: "numeric" });
    } catch (e) {
        fmt = new Intl.DateTimeFormat("en-u-ca-islamic", { day: "numeric", month: "numeric", year: "numeric" });
    }
    const parts = {};
    fmt.formatToParts(d).forEach((p) => { parts[p.type] = p.value; });
    return { day: parseInt(parts.day, 10), month: parseInt(parts.month, 10), year: parseInt(parts.year, 10) };
}

/* ---------- المناسبات الموسمية اليوم ---------- */
function seasonalInfo() {
    const h = hijriParts();
    const events = [];
    if (h.month === 9) events.push({ id: "ramadan", text: "شهر رمضان المبارك", type: "ramadan" });
    if (h.month === 12 && h.day <= 10) events.push({ id: "dhulhijja10", text: "العشر الأوائل من ذي الحجة - أيام عظيمة", type: "season" });
    if (h.month === 12 && h.day === 9) events.push({ id: "arafa", text: "يوم عرفة - صيامه يكفر سنتين", type: "season" });
    if ([13, 14, 15].includes(h.day)) events.push({ id: "whitedays", text: "الأيام البيض - يستحب صيامها", type: "season" });
    if (h.month === 1 && h.day === 9) events.push({ id: "tasua", text: "تاسوعاء - يستحب الصيام", type: "season" });
    if (h.month === 1 && h.day === 10) events.push({ id: "ashura", text: "عاشوراء - صيامه يكفر سنة ماضية", type: "season" });
    const dow = new Date().getDay(); // 1=الاثنين 4=الخميس
    if (dow === 1 || dow === 4) events.push({ id: "monthu", text: "يستحب صيام الاثنين والخميس", type: "season" });
    if ([1, 7, 11, 12].includes(h.month)) events.push({ id: "sacred", text: "الأشهر الحرم: رجب، ذو القعدة، ذو الحجة، المحرم", type: "info" });
    return events;
}

/* ---------- ثلث الليل الأخير ---------- */
function lastThirdOfNight() {
    const now = new Date();
    const today = computePrayerTimes(now);
    const tomorrow = computePrayerTimes(new Date(now.getTime() + 86400000));
    const maghrib = today.maghrib;
    const fajr = tomorrow.fajr;
    const nightLen = fajr - maghrib;
    return new Date(fajr.getTime() - nightLen / 3);
}
