/* =========================================================
   مِرفاق — تعدد اللغات (واجهة التطبيق فقط)
   الأذكار والأدعية والآيات والأحاديث ونصوص الفقه الطويلة تبقى بالعربية
   إضافة لغة جديدة: أضف سطراً في MF_LANGS ثم عموداً في MF_DICT
========================================================= */
const MF_LANGS = [
    { code: "ar", name: "العربية", dir: "rtl", locale: "ar-EG-u-nu-latn", col: 0 },
    { code: "en", name: "English", dir: "ltr", locale: "en-GB", col: 1 },
    { code: "fr", name: "Français", dir: "ltr", locale: "fr-FR", col: 2 },
    { code: "es", name: "Español", dir: "ltr", locale: "es-ES", col: 3 },
    { code: "tr", name: "Türkçe", dir: "ltr", locale: "tr-TR", col: 4 },
];
const MF_LANG_KEY = "mirfaq.lang";

function mfLang() {
    const c = localStorage.getItem(MF_LANG_KEY) || "ar";
    return MF_LANGS.find((l) => l.code === c) || MF_LANGS[0];
}
function mfHijriLocale() { const c = mfLang().code; return (c === "ar" ? "ar-SA" : c) + "-u-ca-islamic-umalqura" + (c === "ar" ? "-nu-latn" : ""); }
function mfLocale() { return mfLang().locale; }
function mfSetLang(code) { localStorage.setItem(MF_LANG_KEY, code); location.reload(); }

/* [عربي, English, Français, Español, Türkçe] */
const MF_DICT = [
["مِرفاق","Mirfaq","Mirfaq","Mirfaq","Mirfaq"],
["الرئيسية","Home","Accueil","Inicio","Ana sayfa"],
["الأذكار","Azkar","Adhkar","Adhkar","Zikirler"],
["السبحة","Tasbih","Tasbih","Tasbih","Tesbih"],
["الصلوات الفائتة","Missed prayers","Prières manquées","Oraciones perdidas","Kaza namazları"],
["الفائتة","Missed","Manquées","Perdidas","Kaza"],
["المزيد","More","Plus","Más","Daha"],
["الإعدادات","Settings","Paramètres","Ajustes","Ayarlar"],
["الصيام الفائت","Missed fasting","Jeûne manqué","Ayuno perdido","Kaza orucu"],
["سجل الإنجازات","Achievements","Succès","Logros","Başarılar"],
["الإحصائيات","Statistics","Statistiques","Estadísticas","İstatistikler"],
["السبحة الإلكترونية","Digital tasbih","Tasbih numérique","Tasbih digital","Dijital tesbih"],
["السنن والنوافل","Sunnah & voluntary prayers","Sunna et prières surérogatoires","Sunnah y oraciones voluntarias","Sünnet ve nafile namazlar"],
["الوضوء والمسح على الخفين","Wudu & wiping over socks","Ablutions et essuyage des chaussettes","Wudu y pasar la mano sobre los calcetines","Abdest ve mestler üzerine mesh"],
["تعلّم فقه الصلاة","Learn prayer fiqh","Apprendre le fiqh de la prière","Aprender el fiqh de la oración","Namaz fıkhını öğren"],
["عن مِرفاق","About Mirfaq","À propos de Mirfaq","Acerca de Mirfaq","Mirfaq hakkında"],
["خاص بالمطور","Developer","Développeur","Desarrollador","Geliştirici"],
["صفحة المطور","Developer page","Page du développeur","Página del desarrollador","Geliştirici sayfası"],
["بني سويف","Beni Suef","Beni Souef","Beni Suef","Beni Suef"],
["مِرفاق.. خيرُ رفيقٍ لخيرِ طريق.","Mirfaq.. the best companion on the best path.","Mirfaq.. le meilleur compagnon pour le meilleur chemin.","Mirfaq.. el mejor compañero para el mejor camino.","Mirfaq.. en hayırlı yolun en hayırlı yoldaşı."],
["الوضع الليلي","Night mode","Mode nuit","Modo noche","Gece modu"],
["الوضع النهاري","Day mode","Mode jour","Modo día","Gündüz modu"],
["وضع مبسط","Simple mode","Mode simple","Modo simple","Basit mod"],
["وضع التركيز","Focus mode","Mode concentration","Modo enfoque","Odak modu"],
["خروج من وضع التركيز","Exit focus mode","Quitter le mode concentration","Salir del modo enfoque","Odak modundan çık"],
["الصلاة القادمة","Next prayer","Prochaine prière","Próxima oración","Sonraki namaz"],
["الوقت المتبقي","Time remaining","Temps restant","Tiempo restante","Kalan süre"],
["صلوات اليوم","Today's prayers","Prières du jour","Oraciones de hoy","Bugünün namazları"],
["الصلوات اليومية","Daily prayers","Prières quotidiennes","Oraciones diarias","Günlük namazlar"],
["الفجر","Fajr","Fajr","Fajr","Sabah"],
["الشروق","Sunrise","Lever du soleil","Amanecer","Güneş"],
["الظهر","Dhuhr","Dhuhr","Dhuhr","Öğle"],
["العصر","Asr","Asr","Asr","İkindi"],
["المغرب","Maghrib","Maghrib","Maghrib","Akşam"],
["العشاء","Isha","Icha","Isha","Yatsı"],
["دخل وقتها","Time has started","L'heure est entrée","Ya entró la hora","Vakti girdi"],
["وقت الشروق","Sunrise time","Heure du lever du soleil","Hora del amanecer","Güneş doğuş vakti"],
["صليت","Prayed","J'ai prié","Recé","Kıldım"],
["قضيت","Made up (qada)","Rattrapée (qada)","Recuperada (qada)","Kaza ettim"],
["نصيحة اليوم","Tip of the day","Conseil du jour","Consejo del día","Günün tavsiyesi"],
["نصيحة جديدة","New tip","Autre conseil","Otro consejo","Yeni tavsiye"],
["نبهني لصيام غداً","Remind me to fast tomorrow","Me rappeler de jeûner demain","Recuérdame ayunar mañana","Yarın oruç tutmamı hatırlat"],
["اتجاه القبلة","Qibla direction","Direction de la Qibla","Dirección de la Quibla","Kıble yönü"],
["استخدم بوصلة الهاتف","Use phone compass","Utiliser la boussole du téléphone","Usar la brújula del teléfono","Telefon pusulasını kullan"],
["البوصلة تعمل - وجّه الهاتف حتى يشير السهم","Compass is on. Turn your phone until the arrow points up.","La boussole est active. Tournez le téléphone jusqu'à ce que la flèche pointe vers le haut.","La brújula está activa. Gira el teléfono hasta que la flecha apunte arriba.","Pusula açık. Ok yukarıyı gösterene kadar telefonu çevirin."],
["إيقاف الأذان","Stop adhan","Arrêter l'adhan","Detener el adhan","Ezanı durdur"],
["تقبل الله منا ومنك صالح الأعمال","May Allah accept our good deeds and yours","Qu'Allah accepte nos bonnes œuvres et les vôtres","Que Allah acepte nuestras buenas obras y las tuyas","Allah bizden ve sizden hayırlı amelleri kabul etsin"],
["تم ضبط تذكير صيام الغد بإذن الله","Reminder set for tomorrow's fast, God willing","Rappel du jeûne de demain enregistré, si Dieu le veut","Recordatorio del ayuno de mañana guardado, si Dios quiere","Yarınki oruç hatırlatıcısı kuruldu, inşallah"],
["عدد الأيام التي تنوي صيامها:","Number of days you intend to fast:","Nombre de jours que vous comptez jeûner :","Número de días que piensas ayunar:","Tutmayı düşündüğünüz gün sayısı:"],
["متبقي","Left","Reste","Falta","Kalan"],
["تم تطوير هذا التطبيق بواسطة م. خالد عبدالعليم","Developed by م. خالد عبدالعليم (Eng. Khaled Abdelalim)","Développé par م. خالد عبدالعليم (Ing. Khaled Abdelalim)","Desarrollado por م. خالد عبدالعليم (Ing. Khaled Abdelalim)","Geliştiren: م. خالد عبدالعليم (Müh. Khaled Abdelalim)"],
["البريد الإلكتروني","Email","E-mail","Correo electrónico","E-posta"],
["يوتيوب","YouTube","YouTube","YouTube","YouTube"],
["موقع الشركة","Company website","Site de l'entreprise","Sitio de la empresa","Şirket sitesi"],
["تيك توك","TikTok","TikTok","TikTok","TikTok"],
["جميع الحقوق محفوظة لدى الخالد تك ©2026","All rights reserved to El Khaled Tech ©2026","Tous droits réservés à El Khaled Tech ©2026","Todos los derechos reservados a El Khaled Tech ©2026","Tüm hakları El Khaled Tech'e aittir ©2026"],
["ابدأ يومك بصلاتك، ولا تنسَ الدعاء لما يوفقنا به الله.","Start your day with your prayer, and remember to make dua.","Commencez votre journée par votre prière et n'oubliez pas d'invoquer Allah.","Empieza tu día con tu oración y no olvides hacer dua.","Gününüze namazla başlayın ve dua etmeyi unutmayın."],
["هذا العمل خالص لوجه الله ولا يتم التربح منه.","This work is purely for the sake of Allah and is not for profit.","Ce travail est fait uniquement pour la face d'Allah et sans but lucratif.","Este trabajo es solo por la complacencia de Allah y sin ánimo de lucro.","Bu çalışma yalnızca Allah rızası içindir ve kâr amacı taşımaz."],
/* الأذكار: واجهة فقط */
["ابحث عن ذكر معين","Search for a dhikr","Rechercher un dhikr","Buscar un dhikr","Bir zikir ara"],
["فلتر حسب النوع:","Filter by type:","Filtrer par type :","Filtrar por tipo:","Türe göre filtrele:"],
["الكل","All","Tout","Todo","Tümü"],
["أذكار بعد الصلاة","After-prayer azkar","Adhkar après la prière","Adhkar después de la oración","Namaz sonrası zikirler"],
["أذكار بعد الصلاة المفروضة","Azkar after the obligatory prayer","Adhkar après la prière obligatoire","Adhkar después de la oración obligatoria","Farz namaz sonrası zikirler"],
["أذكار الصباح","Morning azkar","Adhkar du matin","Adhkar de la mañana","Sabah zikirleri"],
["أذكار المساء","Evening azkar","Adhkar du soir","Adhkar de la tarde","Akşam zikirleri"],
["التسبيح والاستغفار","Tasbih & istighfar","Tasbih et istighfar","Tasbih e istighfar","Tesbih ve istiğfar"],
["القرآن الكريم","The Holy Quran","Le Saint Coran","El Sagrado Corán","Kur'an-ı Kerim"],
["لا توجد نتائج مطابقة","No matching results","Aucun résultat","Sin resultados","Eşleşen sonuç yok"],
["@placeholder:اكتب كلمة للبحث...","Type a word to search...","Tapez un mot à rechercher...","Escribe una palabra para buscar...","Aramak için bir kelime yazın..."],
["ابدأ يومك بصلاتك، واجعل القلوب مرتاحة.","Start your day with prayer and let hearts find rest.","Commencez votre journée par la prière et apaisez les cœurs.","Empieza tu día con la oración y deja que los corazones descansen.","Güne namazla başlayın, gönüller huzur bulsun."],
/* السبحة */
["اضغط على الدائرة للتسبيح","Tap the circle to count","Touchez le cercle pour compter","Toca el círculo para contar","Saymak için daireye dokunun"],
["إجمالي التسبيحات","Total count","Total des tasbih","Total de tasbih","Toplam tesbih"],
["جولات مكتملة","Completed rounds","Tours terminés","Rondas completas","Tamamlanan turlar"],
["اختر الذكر:","Choose the dhikr:","Choisissez le dhikr :","Elige el dhikr:","Zikri seçin:"],
["الهدف لكل جولة:","Target per round:","Objectif par tour :","Objetivo por ronda:","Tur başına hedef:"],
["تصفير الجولة الحالية","Reset current round","Réinitialiser le tour","Reiniciar la ronda actual","Geçerli turu sıfırla"],
/* الفوائت */
["سجّل الصلوات التي فاتتك، وكلما قضيت صلاة اضغط \"قضيت واحدة\" حتى ينتهي العدد بإذن الله.","Enter the prayers you missed. Each time you make one up, tap \"Made up one\" until the count reaches zero, God willing.","Saisissez les prières manquées. Chaque fois que vous en rattrapez une, touchez « J'en ai rattrapé une » jusqu'à zéro, si Dieu le veut.","Anota las oraciones que perdiste. Cada vez que recuperes una, toca «Recuperé una» hasta llegar a cero, si Dios quiere.","Kaçırdığınız namazları girin. Her kaza ettiğinizde \"Bir tane kıldım\"a dokunun, inşallah sayı sıfırlanana kadar."],
["قضيت واحدة","Made up one","J'en ai rattrapé une","Recuperé una","Bir tane kıldım"],
["الإجمالي المتبقي:","Total remaining:","Total restant :","Total restante:","Toplam kalan:"],
["تصفير الكل","Reset all","Tout réinitialiser","Reiniciar todo","Tümünü sıfırla"],
["خطة القضاء","Make-up plan","Plan de rattrapage","Plan de recuperación","Kaza planı"],
["كم صلاة ستقضي يومياً؟","How many prayers will you make up per day?","Combien de prières rattraperez-vous par jour ?","¿Cuántas oraciones recuperarás por día?","Günde kaç namaz kaza edeceksiniz?"],
["احسب الخطة","Calculate plan","Calculer le plan","Calcular el plan","Planı hesapla"],
["ما شاء الله، لا توجد صلوات فائتة","Mashallah, you have no missed prayers","Machaallah, aucune prière manquée","Mashallah, no tienes oraciones perdidas","Maşallah, kaza namazınız yok"],
["عدد أيام الصيام الفائتة عليك:","Number of missed fasting days:","Nombre de jours de jeûne manqués :","Número de días de ayuno perdidos:","Kaza orucu gün sayısı:"],
["قضيت يوماً","I made up a day","J'ai rattrapé un jour","Recuperé un día","Bir gün kaza ettim"],
["أيام قضيتها:","Days made up:","Jours rattrapés :","Días recuperados:","Kaza edilen günler:"],
/* النوافل */
["السنن الرواتب (12 ركعة في اليوم)","Regular Sunnah prayers (12 rak'ahs a day)","Sunna rawatib (12 rak'at par jour)","Sunnah rawatib (12 rakaat al día)","Revatib sünnetler (günde 12 rekât)"],
["ركعتان قبل الفجر","Two rak'ahs before Fajr","Deux rak'at avant Fajr","Dos rakaat antes del Fajr","Sabahtan önce iki rekât"],
["أربع قبل الظهر وركعتان بعدها","Four before Dhuhr and two after","Quatre avant Dhuhr et deux après","Cuatro antes del Dhuhr y dos después","Öğleden önce dört, sonra iki rekât"],
["ركعتان بعد المغرب","Two rak'ahs after Maghrib","Deux rak'at après Maghrib","Dos rakaat después del Maghrib","Akşamdan sonra iki rekât"],
["ركعتان بعد العشاء","Two rak'ahs after Isha","Deux rak'at après Icha","Dos rakaat después del Isha","Yatsıdan sonra iki rekât"],
["صلاة الضحى","Duha prayer","Prière du Duha","Oración del Duha","Duha namazı"],
["يبدأ وقتها اليوم تقريباً بعد","Its time starts today at about","Son heure commence aujourd'hui vers","Su hora empieza hoy hacia las","Vakti bugün yaklaşık şu saatte başlar:"],
["قيام الليل والوتر","Night prayer & Witr","Prière de la nuit et Witr","Oración nocturna y Witr","Teheccüd ve Vitir"],
["يبدأ الثلث الأخير من الليل الليلة:","The last third of the night begins tonight at:","Le dernier tiers de la nuit commence ce soir à :","El último tercio de la noche empieza esta noche a las:","Gecenin son üçte biri bu gece şu saatte başlar:"],
["مخطط ختم القرآن","Quran completion planner","Planificateur de khatm du Coran","Planificador para completar el Corán","Hatim planlayıcısı"],
["في كام يوم تريد الختم؟","In how many days do you want to finish?","En combien de jours voulez-vous terminer ?","¿En cuántos días quieres terminar?","Kaç günde bitirmek istiyorsunuz?"],
/* الوضوء */
["سجل الوضوء","Wudu log","Journal des ablutions","Registro de wudu","Abdest kaydı"],
["لم تسجل وضوءاً بعد","No wudu logged yet","Aucune ablution enregistrée","Aún no has registrado wudu","Henüz abdest kaydedilmedi"],
["توضأت الآن","I just made wudu","Je viens de faire mes ablutions","Acabo de hacer wudu","Şimdi abdest aldım"],
["انتقض وضوئي","My wudu broke","Mes ablutions sont annulées","Mi wudu se anuló","Abdestim bozuldu"],
["المسح على الخفين","Wiping over socks","Essuyage des chaussettes","Pasar la mano sobre los calcetines","Mestler üzerine mesh"],
["بدأت المسح (مقيم)","Started wiping (resident)","Début de l'essuyage (résident)","Empecé a pasar la mano (residente)","Meshe başladım (mukim)"],
["بدأت المسح (مسافر)","Started wiping (traveler)","Début de l'essuyage (voyageur)","Empecé a pasar la mano (viajero)","Meshe başladım (yolcu)"],
["إنهاء","End","Terminer","Terminar","Bitir"],
["تذكير: نواقض الوضوء","Reminder: what breaks wudu","Rappel : ce qui annule les ablutions","Recordatorio: qué anula el wudu","Hatırlatma: abdesti bozanlar"],
["متبقي على انتهاء مدة المسح:","Time left for the wiping period:","Temps restant de la période d'essuyage :","Tiempo restante del periodo:","Mesh süresinden kalan:"],
/* الفقه (العناوين فقط) */
["لماذا هذا الوقت الآن؟","Why is it this prayer time now?","Pourquoi cette heure de prière maintenant ?","¿Por qué es esta hora de oración ahora?","Şu an neden bu namaz vakti?"],
["طرق حساب المواقيت ببساطة","Calculation methods, simply","Méthodes de calcul en bref","Métodos de cálculo, en breve","Hesaplama yöntemleri, kısaca"],
["الهيئة المصرية العامة للمساحة","Egyptian General Authority of Survey","Autorité générale égyptienne de topographie","Autoridad General Egipcia de Topografía","Mısır Genel Etüt Kurumu"],
["رابطة العالم الإسلامي","Muslim World League","Ligue islamique mondiale","Liga Mundial Musulmana","İslam Dünyası Birliği"],
["أم القرى (مكة)","Umm al-Qura (Makkah)","Oumm al-Qura (La Mecque)","Umm al-Qura (La Meca)","Ümmü'l-Kurâ (Mekke)"],
["جامعة كراتشي","University of Karachi","Université de Karachi","Universidad de Karachi","Karaçi Üniversitesi"],
["أمريكا الشمالية (ISNA)","North America (ISNA)","Amérique du Nord (ISNA)","Norteamérica (ISNA)","Kuzey Amerika (ISNA)"],
["أوقات النهي اليوم","Prohibited prayer times today","Heures où la prière est déconseillée aujourd'hui","Horas en que se desaconseja rezar hoy","Bugün namaz kılınması mekruh vakitler"],
["مصحح الأخطاء الشائعة","Common mistakes","Erreurs courantes","Errores comunes","Sık yapılan hatalar"],
["في الركوع","In ruku' (bowing)","Dans le ruku' (inclinaison)","En el ruku' (inclinación)","Rükûda"],
["في السجود","In sujud (prostration)","Dans le sujud (prosternation)","En el sujud (postración)","Secdede"],
["المسبوق","The latecomer","Le retardataire","El que llega tarde","Mesbuk (cemaate geç yetişen)"],
["متابعة الإمام","Following the imam","Suivre l'imam","Seguir al imam","İmama uymak"],
["قاموس ألفاظ الصلاة","Prayer terms glossary","Glossaire de la prière","Glosario de la oración","Namaz terimleri sözlüğü"],
["دعاء الاستفتاح","Opening supplication","Invocation d'ouverture","Súplica de apertura","Sübhaneke duası"],
["التحيات","At-Tahiyyat","At-Tahiyyat","At-Tahiyyat","Ettehiyyatü"],
["الصلاة الإبراهيمية","Ibrahimiyya prayer (salawat)","Prière ibrahimienne (salawat)","Oración ibrahimí (salawat)","Salli-Barik duaları"],
["التعوذ","Seeking refuge","Ta'awwudh","Ta'awwudh","Euzü"],
["سجود السهو","Prostration of forgetfulness","Prosternation de l'oubli","Postración del olvido","Sehiv secdesi"],
["صلوات خاصة","Special prayers","Prières spéciales","Oraciones especiales","Özel namazlar"],
["الجمعة","Friday (Jumu'ah)","Vendredi (Joumou'a)","Viernes (Yumu'a)","Cuma"],
["العيدان","The two Eids","Les deux Aïd","Los dos Eid","İki bayram"],
["الكسوف والخسوف","Eclipses","Éclipses","Eclipses","Güneş ve ay tutulması"],
["الجنازة","Funeral prayer","Prière funéraire","Oración fúnebre","Cenaze namazı"],
["الاستسقاء","Rain prayer","Prière de la pluie","Oración de la lluvia","Yağmur duası namazı"],
["هذا المحتوى للتعليم العام المبسط، وعند الخلاف الفقهي أو الحالات الخاصة يُرجع لأهل العلم.","This content is simplified general education. For juristic differences or special cases, ask qualified scholars.","Ce contenu est une éducation générale simplifiée. En cas de divergence juridique ou de cas particulier, consultez des savants qualifiés.","Este contenido es educación general simplificada. Ante diferencias jurídicas o casos especiales, consulta a eruditos cualificados.","Bu içerik basitleştirilmiş genel eğitim amaçlıdır. Fıkhî ihtilaflarda veya özel durumlarda ehil âlimlere danışın."],
["الفرق غالباً دقائق معدودة. الأفضل اتباع التوقيت المعتمد في بلدك ومسجدك.","The difference is usually a few minutes. It is best to follow the timing used in your country and mosque.","La différence n'est généralement que de quelques minutes. Il vaut mieux suivre l'horaire en usage dans votre pays et votre mosquée.","La diferencia suele ser de unos minutos. Lo mejor es seguir el horario de tu país y tu mezquita.","Fark genellikle birkaç dakikadır. Ülkenizde ve camide uygulanan vakti takip etmek en iyisidir."],
/* الإحصائيات */
["ملخصك","Your summary","Votre résumé","Tu resumen","Özetiniz"],
["أيام كاملة متتالية","Consecutive full days","Jours complets consécutifs","Días completos seguidos","Art arda tam günler"],
["إجمالي الصلوات المسجلة","Total prayers logged","Total des prières enregistrées","Total de oraciones registradas","Kaydedilen toplam namaz"],
["أيام كاملة (5/5)","Full days (5/5)","Jours complets (5/5)","Días completos (5/5)","Tam günler (5/5)"],
["صلوات فائتة متبقية","Missed prayers remaining","Prières manquées restantes","Oraciones perdidas pendientes","Kalan kaza namazları"],
["آخر ٧ أيام","Last 7 days","7 derniers jours","Últimos 7 días","Son 7 gün"],
["هذا الشهر","This month","Ce mois-ci","Este mes","Bu ay"],
["أيام فيها تسجيل","Days with entries","Jours avec saisie","Días con registros","Kayıt olan günler"],
["صلوات هذا الشهر","Prayers this month","Prières ce mois-ci","Oraciones este mes","Bu ayki namazlar"],
["متوسط الالتزام","Average commitment","Assiduité moyenne","Compromiso medio","Ortalama devam"],
["شارات تفتح تلقائياً مع مواظبتك على الصلاة والذكر بإذن الله.","Badges unlock automatically as you keep up your prayers and dhikr, God willing.","Les badges se débloquent automatiquement avec votre assiduité dans la prière et le dhikr, si Dieu le veut.","Las insignias se desbloquean al mantener tus oraciones y dhikr, si Dios quiere.","Namaz ve zikirde devam ettikçe rozetler kendiliğinden açılır, inşallah."],
["البداية","The start","Le début","El comienzo","Başlangıç"],
["سجل أول صلاة","Log your first prayer","Enregistrez votre première prière","Registra tu primera oración","İlk namazınızı kaydedin"],
["يوم كامل","A full day","Un jour complet","Un día completo","Tam bir gün"],
["5 صلوات في يوم واحد","5 prayers in one day","5 prières en un jour","5 oraciones en un día","Bir günde 5 namaz"],
["٣ أيام متتالية","3 days in a row","3 jours de suite","3 días seguidos","Art arda 3 gün"],
["سلسلة أيام كاملة","A streak of full days","Une série de jours complets","Una racha de días completos","Tam günlerden oluşan seri"],
["أسبوع كامل","A full week","Une semaine complète","Una semana completa","Tam bir hafta"],
["٧ أيام متتالية كاملة","7 full days in a row","7 jours complets de suite","7 días completos seguidos","Art arda 7 tam gün"],
["١٠٠ تسبيحة","100 tasbih","100 tasbih","100 tasbih","100 tesbih"],
["مجموع التسبيح","Total tasbih","Total des tasbih","Total de tasbih","Toplam tesbih"],
["١٠٠٠ تسبيحة","1000 tasbih","1000 tasbih","1000 tasbih","1000 tesbih"],
["قضاء الفوائت","Made up missed prayers","Prières manquées rattrapées","Oraciones perdidas recuperadas","Kaza namazları tamam"],
["أنهيت كل الصلوات الفائتة","You finished all missed prayers","Vous avez rattrapé toutes les prières manquées","Terminaste todas las oraciones perdidas","Tüm kaza namazlarını bitirdiniz"],
["قضاء يوم صيام","Made up a fasting day","Un jour de jeûne rattrapé","Un día de ayuno recuperado","Bir oruç günü kaza"],
["قضيت يوماً من الصيام الفائت","You made up a missed fasting day","Vous avez rattrapé un jour de jeûne manqué","Recuperaste un día de ayuno perdido","Kaçırdığınız bir oruç gününü kaza ettiniz"],
/* أيام الأسبوع */
["الاثنين","Monday","Lundi","Lunes","Pazartesi"],["الثلاثاء","Tuesday","Mardi","Martes","Salı"],["الأربعاء","Wednesday","Mercredi","Miércoles","Çarşamba"],["الخميس","Thursday","Jeudi","Jueves","Perşembe"],["السبت","Saturday","Samedi","Sábado","Cumartesi"],["الأحد","Sunday","Dimanche","Domingo","Pazar"],
/* الإعدادات */
["الموقع وحساب المواقيت","Location & prayer times","Lieu et calcul des horaires","Ubicación y cálculo de horarios","Konum ve vakit hesabı"],
["المواقيت تُحسب على جهازك مباشرة (بدون إنترنت). اختر مدينتك أو أدخل إحداثيات مخصصة.","Prayer times are calculated on your device (no internet needed). Pick your city or enter custom coordinates.","Les horaires sont calculés sur votre appareil (sans internet). Choisissez votre ville ou saisissez des coordonnées.","Los horarios se calculan en tu dispositivo (sin internet). Elige tu ciudad o introduce coordenadas.","Vakitler cihazınızda hesaplanır (internet gerekmez). Şehrinizi seçin veya koordinat girin."],
["المدينة:","City:","Ville :","Ciudad:","Şehir:"],
["القاهرة","Cairo","Le Caire","El Cairo","Kahire"],["الجيزة","Giza","Gizeh","Guiza","Giza"],["الإسكندرية","Alexandria","Alexandrie","Alejandría","İskenderiye"],["المنيا","Minya","Minya","Minya","Minya"],["أسيوط","Asyut","Assiout","Asiut","Asyut"],["سوهاج","Sohag","Sohag","Sohag","Sohag"],["قنا","Qena","Qena","Qena","Kına"],["الأقصر","Luxor","Louxor","Luxor","Luksor"],["أسوان","Aswan","Assouan","Asuán","Asvan"],["المنصورة","Mansoura","Mansourah","Mansura","Mansure"],["طنطا","Tanta","Tanta","Tanta","Tanta"],["الزقازيق","Zagazig","Zagazig","Zagazig","Zagazig"],["بورسعيد","Port Said","Port-Saïd","Port Said","Port Said"],["السويس","Suez","Suez","Suez","Süveyş"],["الإسماعيلية","Ismailia","Ismaïlia","Ismailía","İsmailiye"],["دمياط","Damietta","Damiette","Damieta","Dımyat"],["الفيوم","Faiyum","Fayoum","Fayún","Fayyum"],["مدينة الشروق","Al-Shorouk City","Ville d'Al-Shorouk","Ciudad de Al-Shorouk","Şuruk Şehri"],["مكة المكرمة","Makkah","La Mecque","La Meca","Mekke"],
["خط العرض (اختياري - يلغي اختيار المدينة):","Latitude (optional, overrides city):","Latitude (facultatif, remplace la ville) :","Latitud (opcional, anula la ciudad):","Enlem (isteğe bağlı, şehri geçersiz kılar):"],
["خط الطول (اختياري):","Longitude (optional):","Longitude (facultatif) :","Longitud (opcional):","Boylam (isteğe bağlı):"],
["طريقة الحساب:","Calculation method:","Méthode de calcul :","Método de cálculo:","Hesaplama yöntemi:"],
["المذهب (لحساب العصر):","School (for Asr):","École (pour Asr) :","Escuela (para el Asr):","Mezhep (ikindi için):"],
["الجمهور (شافعي/مالكي/حنبلي)","Majority (Shafi'i/Maliki/Hanbali)","Majorité (chaféite/malikite/hanbalite)","Mayoría (shafi'í/malikí/hanbalí)","Cumhur (Şafii/Maliki/Hanbeli)"],
["حنفي","Hanafi","Hanafite","Hanafí","Hanefi"],
["الأذان والتنبيهات","Adhan & alerts","Adhan et alertes","Adhan y alertas","Ezan ve uyarılar"],
["صوت الأذان:","Adhan sound:","Son de l'adhan :","Sonido del adhan:","Ezan sesi:"],
["أذان ١","Adhan 1","Adhan 1","Adhan 1","Ezan 1"],["أذان ٢","Adhan 2","Adhan 2","Adhan 2","Ezan 2"],["أذان ٣","Adhan 3","Adhan 3","Adhan 3","Ezan 3"],
["تجربة الأذان","Test adhan","Tester l'adhan","Probar el adhan","Ezanı dene"],
["إيقاف","Stop","Arrêter","Detener","Durdur"],
["تشغيل الأذان عند دخول وقت الصلاة (أثناء فتح التطبيق)","Play adhan at prayer time (while the app is open)","Jouer l'adhan à l'heure de la prière (application ouverte)","Reproducir el adhan a la hora de oración (con la app abierta)","Namaz vaktinde ezan çal (uygulama açıkken)"],
["إشعارات التنبيه (تحتاج إذن المتصفح)","Alert notifications (needs browser permission)","Notifications d'alerte (autorisation du navigateur requise)","Notificaciones de alerta (requiere permiso del navegador)","Uyarı bildirimleri (tarayıcı izni gerekir)"],
["تنبيه قبل الأذان بـ:","Alert before adhan by:","Alerte avant l'adhan de :","Aviso antes del adhan de:","Ezandan önce uyar:"],
["بدون تنبيه","No alert","Sans alerte","Sin aviso","Uyarı yok"],
["5 دقائق","5 minutes","5 minutes","5 minutos","5 dakika"],["10 دقائق","10 minutes","10 minutes","10 minutos","10 dakika"],["15 دقيقة","15 minutes","15 minutes","15 minutos","15 dakika"],["30 دقيقة","30 minutes","30 minutes","30 minutos","30 dakika"],
["ضبط التاريخ الهجري:","Hijri date adjustment:","Ajustement de la date hégirienne :","Ajuste de la fecha hégira:","Hicri tarih düzeltmesi:"],
["يوم أقل","One day less","Un jour de moins","Un día menos","Bir gün geri"],["بدون تعديل","No change","Aucun ajustement","Sin ajuste","Değişiklik yok"],["يوم زيادة","One day more","Un jour de plus","Un día más","Bir gün ileri"],
["المظهر:","Appearance:","Apparence :","Apariencia:","Görünüm:"],["نهاري","Light","Clair","Claro","Aydınlık"],["ليلي","Dark","Sombre","Oscuro","Karanlık"],
["حفظ الإعدادات","Save settings","Enregistrer","Guardar ajustes","Ayarları kaydet"],
["تم الحفظ ✓","Saved ✓","Enregistré ✓","Guardado ✓","Kaydedildi ✓"],
["أذان في الخلفية (تطبيق أندرويد)","Background adhan (Android app)","Adhan en arrière-plan (application Android)","Adhan en segundo plano (app Android)","Arka planda ezan (Android uygulaması)"],
["لكي يرنّ الأذان والتطبيق مغلق، فعّل الأذونات التالية. تُجدول المنبهات من مواقيت جهازك، وتُعاد جدولتها بعد إعادة التشغيل.","For the adhan to ring while the app is closed, enable the permissions below. Alarms are scheduled from your device's prayer times and rescheduled after a restart.","Pour que l'adhan sonne application fermée, activez les autorisations ci-dessous. Les alarmes sont planifiées d'après les horaires de votre appareil et replanifiées après un redémarrage.","Para que el adhan suene con la app cerrada, activa los permisos de abajo. Las alarmas se programan con los horarios de tu dispositivo y se reprograman tras reiniciar.","Uygulama kapalıyken ezanın çalması için aşağıdaki izinleri açın. Alarmlar cihazınızdaki vakitlerle kurulur ve yeniden başlatmadan sonra tekrar kurulur."],
["المنبهات الدقيقة:","Exact alarms:","Alarmes exactes :","Alarmas exactas:","Tam zamanlı alarmlar:"],
["ضبط المنبهات الدقيقة","Set exact alarms","Régler les alarmes exactes","Configurar alarmas exactas","Tam alarmları ayarla"],
["الإشعارات:","Notifications:","Notifications :","Notificaciones:","Bildirimler:"],
["السماح بالإشعارات","Allow notifications","Autoriser les notifications","Permitir notificaciones","Bildirimlere izin ver"],
["البطارية:","Battery:","Batterie :","Batería:","Pil:"],
["استثناء من تحسين البطارية","Exclude from battery optimization","Exclure de l'optimisation de la batterie","Excluir de la optimización de batería","Pil optimizasyonundan hariç tut"],
["مسموح ✓","Allowed ✓","Autorisé ✓","Permitido ✓","İzinli ✓"],["غير مسموح ✗","Not allowed ✗","Non autorisé ✗","No permitido ✗","İzin yok ✗"],["مستثنى ✓","Excluded ✓","Exclu ✓","Excluida ✓","Hariç ✓"],["تحسين البطارية مفعّل (قد يمنع الأذان)","Battery optimization is on (may block the adhan)","L'optimisation de la batterie est active (peut bloquer l'adhan)","La optimización de batería está activa (puede bloquear el adhan)","Pil optimizasyonu açık (ezanı engelleyebilir)"],
["يتحكم خيار «تشغيل الأذان عند دخول الوقت» أعلاه في تفعيل الأذان أو إيقافه. بعض هواتف (شاومي/سامسونج/أوبو) تحتاج أيضاً السماح بالتشغيل التلقائي.","The option \"Play adhan at prayer time\" above turns the adhan on or off. Some phones (Xiaomi/Samsung/Oppo) also need auto-start to be allowed.","L'option « Jouer l'adhan à l'heure de la prière » ci-dessus active ou coupe l'adhan. Certains téléphones (Xiaomi/Samsung/Oppo) demandent aussi d'autoriser le démarrage automatique.","La opción «Reproducir el adhan a la hora de oración» activa o desactiva el adhan. Algunos teléfonos (Xiaomi/Samsung/Oppo) también requieren permitir el inicio automático.","Yukarıdaki \"Namaz vaktinde ezan çal\" seçeneği ezanı açar veya kapatır. Bazı telefonlar (Xiaomi/Samsung/Oppo) ayrıca otomatik başlatmaya izin vermeyi ister."],
["البيانات","Data","Données","Datos","Veriler"],
["كل بياناتك محفوظة على جهازك فقط، ولا تُرسل لأي مكان.","All your data stays on your device only and is never sent anywhere.","Toutes vos données restent sur votre appareil et ne sont envoyées nulle part.","Todos tus datos se guardan solo en tu dispositivo y no se envían a ningún sitio.","Tüm verileriniz yalnızca cihazınızda kalır, hiçbir yere gönderilmez."],
["مسح كل البيانات","Erase all data","Effacer toutes les données","Borrar todos los datos","Tüm verileri sil"],
["سيتم مسح كل البيانات المحفوظة (سجل الصلوات، السبحة، الفوائت، الإعدادات). هل أنت متأكد؟","All saved data (prayer log, tasbih, missed prayers, settings) will be erased. Are you sure?","Toutes les données enregistrées (journal, tasbih, prières manquées, paramètres) seront effacées. Êtes-vous sûr ?","Se borrarán todos los datos guardados (registro, tasbih, oraciones perdidas, ajustes). ¿Seguro?","Kayıtlı tüm veriler (namaz kaydı, tesbih, kazalar, ayarlar) silinecek. Emin misiniz?"],
["@placeholder:مثال: 29.066","e.g. 29.066","ex. 29.066","p. ej. 29.066","örn. 29.066"],["@placeholder:مثال: 31.099","e.g. 31.099","ex. 31.099","p. ej. 31.099","örn. 31.099"],
["اللغة","Language","Langue","Idioma","Dil"],
["لغة الواجهة:","Interface language:","Langue de l'interface :","Idioma de la interfaz:","Arayüz dili:"],
["الأذكار والأدعية والآيات والأحاديث ونصوص الفقه الطويلة تبقى بالعربية دون ترجمة.","Azkar, supplications, Quran verses, hadiths and long fiqh texts stay in Arabic, untranslated.","Les adhkar, invocations, versets, hadiths et longs textes de fiqh restent en arabe, sans traduction.","Los adhkar, súplicas, versículos, hadices y textos largos de fiqh permanecen en árabe, sin traducir.","Zikirler, dualar, ayetler, hadisler ve uzun fıkıh metinleri Arapça kalır, çevrilmez."],
/* حول */
["تطبيق يساعدك على المواظبة على الصلاة والذكر: مواقيت الصلاة محسوبة على جهازك، تنبيه بالأذان، أذكار الصباح والمساء وبعد الصلاة، سبحة إلكترونية، متابعة الصلوات والصيام الفائت، وإحصائيات وإنجازات تشجعك على الاستمرار.","An app that helps you stay consistent with prayer and dhikr: prayer times calculated on your device, adhan alerts, morning, evening and after-prayer azkar, a digital tasbih, tracking of missed prayers and fasting, and statistics and achievements to keep you going.","Une application pour rester régulier dans la prière et le dhikr : horaires calculés sur votre appareil, alertes d'adhan, adhkar du matin, du soir et après la prière, tasbih numérique, suivi des prières et jeûnes manqués, statistiques et succès pour vous encourager.","Una app para mantener la constancia en la oración y el dhikr: horarios calculados en tu dispositivo, avisos de adhan, adhkar de la mañana, la tarde y tras la oración, tasbih digital, seguimiento de oraciones y ayunos perdidos, y estadísticas y logros para motivarte.","Namaz ve zikirde devamlılığa yardım eden bir uygulama: cihazınızda hesaplanan vakitler, ezan uyarıları, sabah, akşam ve namaz sonrası zikirler, dijital tesbih, kaza namaz ve oruç takibi, devam etmenizi sağlayan istatistik ve başarılar."],
["يعمل بالكامل بدون إنترنت بعد أول تحميل، وكل بياناتك محفوظة على جهازك فقط.","Works fully offline after the first load, and all your data stays on your device.","Fonctionne entièrement hors ligne après le premier chargement ; toutes vos données restent sur votre appareil.","Funciona totalmente sin conexión tras la primera carga, y todos tus datos quedan en tu dispositivo.","İlk yüklemeden sonra tamamen çevrimdışı çalışır; tüm verileriniz yalnızca cihazınızda kalır."],
["عن المطور","About the developer","À propos du développeur","Sobre el desarrollador","Geliştirici hakkında"],
["تم تطوير هذا التطبيق بواسطة","This app was developed by","Cette application a été développée par","Esta app fue desarrollada por","Bu uygulamayı geliştiren:"],
["م. خالد عبدالعليم","م. خالد عبدالعليم (Eng. Khaled Abdelalim)","م. خالد عبدالعليم (Ing. Khaled Abdelalim)","م. خالد عبدالعليم (Ing. Khaled Abdelalim)","م. خالد عبدالعليم (Müh. Khaled Abdelalim)"],
["ضمن أعمال","as part of the work of","dans le cadre des travaux de","dentro de los trabajos de","çalışmaları kapsamında"],
["الخالد تك (El Khaled Tech)","El Khaled Tech","El Khaled Tech","El Khaled Tech","El Khaled Tech"],
["— شركة متخصصة في التقنية والمحتوى.","— a company specialized in technology and content.","— une entreprise spécialisée dans la technologie et le contenu.","— una empresa especializada en tecnología y contenido.","— teknoloji ve içerik alanında uzman bir şirket."],
["هذا العمل خالص لوجه الله ولا يتم التربح منه. يسعدنا تواصلك ودعمك المعنوي والمادي.","This work is purely for the sake of Allah and is not for profit. We are glad to hear from you and welcome your moral and financial support.","Ce travail est fait uniquement pour Allah et sans but lucratif. Nous serons heureux de vous lire et d'accueillir votre soutien moral et financier.","Este trabajo es solo por Allah y sin ánimo de lucro. Nos alegra tu contacto y agradecemos tu apoyo moral y económico.","Bu çalışma yalnızca Allah rızası içindir, kâr amacı taşımaz. Sizden haber almaktan memnun oluruz; manevi ve maddi desteğinizi memnuniyetle karşılarız."],
["قناة الخالد تك على يوتيوب","El Khaled Tech on YouTube","El Khaled Tech sur YouTube","El Khaled Tech en YouTube","YouTube'da El Khaled Tech"],
["المصادر والشكر","Sources & thanks","Sources et remerciements","Fuentes y agradecimientos","Kaynaklar ve teşekkür"],
["حساب مواقيت الصلاة: مكتبة adhan من batoulapps (رخصة MIT، مفتوحة المصدر).","Prayer time calculation: the adhan library by batoulapps (MIT license, open source).","Calcul des horaires : bibliothèque adhan de batoulapps (licence MIT, open source).","Cálculo de horarios: biblioteca adhan de batoulapps (licencia MIT, código abierto).","Vakit hesabı: batoulapps'ın adhan kütüphanesi (MIT lisansı, açık kaynak)."],
["أصوات الأذان: من المكتبة الصوتية المجانية على islamcan.com.","Adhan audio: from the free audio library on islamcan.com.","Sons de l'adhan : bibliothèque audio gratuite d'islamcan.com.","Audios del adhan: de la biblioteca de audio gratuita de islamcan.com.","Ezan sesleri: islamcan.com'daki ücretsiz ses kütüphanesinden."],
["الخطوط: Cairo و Almarai من Google Fonts (رخصة الخطوط المفتوحة OFL).","Fonts: Cairo and Almarai from Google Fonts (Open Font License, OFL).","Polices : Cairo et Almarai de Google Fonts (licence OFL).","Fuentes: Cairo y Almarai de Google Fonts (licencia OFL).","Yazı tipleri: Google Fonts'tan Cairo ve Almarai (OFL lisansı)."],
["الأذكار: من الأذكار النبوية المأثورة.","Azkar: from the authentic prophetic supplications.","Adhkar : issus des invocations prophétiques rapportées.","Adhkar: de las súplicas proféticas transmitidas.","Zikirler: nakledilen nebevî zikirlerden."],
/* مناسبات */
["يستحب صيام الاثنين والخميس","Fasting Monday and Thursday is recommended","Il est recommandé de jeûner le lundi et le jeudi","Se recomienda ayunar lunes y jueves","Pazartesi ve perşembe orucu müstehaptır"],
["شهر رمضان المبارك","The blessed month of Ramadan","Le mois béni de Ramadan","El bendito mes de Ramadán","Mübarek Ramazan ayı"],
["الأيام البيض - يستحب صيامها","The White Days: fasting is recommended","Les jours blancs : le jeûne est recommandé","Los Días Blancos: se recomienda ayunar","Eyyam-ı Biyd: oruç tutmak müstehaptır"],
["باقي على الإمساك (الفجر):","Time until imsak (Fajr):","Avant l'imsak (Fajr) :","Para el imsak (Fajr):","İmsaka kalan (sabah):"],
["باقي على الإفطار (المغرب):","Time until iftar (Maghrib):","Avant l'iftar (Maghrib) :","Para el iftar (Maghrib):","İftara kalan (akşam):"],
["تقبل الله صيامكم","May Allah accept your fast","Qu'Allah accepte votre jeûne","Que Allah acepte vuestro ayuno","Allah orucunuzu kabul etsin"],
["القبلة:","Qibla:","Qibla :","Quibla:","Kıble:"],
["من الشمال باتجاه عقارب الساعة","from north, clockwise","du nord, sens horaire","desde el norte, en sentido horario","kuzeyden saat yönünde"],
];

MF_DICT.push(["تذكير: صيام غداً","Reminder: fasting tomorrow","Rappel : jeûne demain","Recordatorio: ayuno mañana","Hatırlatma: yarın oruç"]);
MF_DICT.push(["البوصلة تعمل","Compass on","Boussole active","Brújula activa","Pusula açık"]);

const MF_TPL = {
    adhanNow: ["حان الآن وقت صلاة {p}", "It is now time for {p} prayer", "C'est l'heure de la prière de {p}", "Es la hora de la oración de {p}", "{p} namazı vakti girdi"],
    soon: ["باقي {m} دقيقة على أذان {p} - استعد بالوضوء", "{m} minutes until the {p} adhan. Get ready for wudu.", "Plus que {m} minutes avant l'adhan de {p}. Préparez vos ablutions.", "Faltan {m} minutos para el adhan de {p}. Prepárate para el wudu.", "{p} ezanına {m} dakika kaldı. Abdest için hazırlanın."],
    plan: ["بمعدل {r} يومياً تنتهي خلال {d} يوم — بمشيئة الله في {e}", "At {r} per day you will finish in {d} days, God willing, on {e}", "À {r} par jour, vous aurez terminé dans {d} jours, si Dieu le veut, le {e}", "A {r} por día terminarás en {d} días, si Dios quiere, el {e}", "Günde {r} ile {d} günde biter, inşallah {e} tarihinde"],
    toNextLabel: ["المرتبة التالية: {r}", "Next rank: {r}", "Rang suivant : {r}", "Siguiente rango: {r}", "Sonraki rütbe: {r}"],
    toNextPts: ["باقي {n} نقطة", "{n} points to go", "{n} points restants", "Faltan {n} puntos", "{n} puan kaldı"],
    next: ["الصلاة القادمة: {p} {t}", "Next prayer: {p} {t}", "Prochaine prière : {p} {t}", "Próxima oración: {p} {t}", "Sonraki namaz: {p} {t}"],
    qibla: ["القبلة: {d}°", "Qibla: {d}°", "Qibla : {d}°", "Quibla: {d}°", "Kıble: {d}°"],
    deg: ["{d}° من الشمال باتجاه عقارب الساعة", "{d}° from north, clockwise", "{d}° du nord, sens horaire", "{d}° desde el norte, en sentido horario", "Kuzeyden saat yönünde {d}°"],
    compass: ["البوصلة تعمل - وجّه الهاتف حتى يشير السهم", "Compass is on. Turn your phone until the arrow points up.", "La boussole est active. Tournez le téléphone jusqu'à ce que la flèche pointe vers le haut.", "La brújula está activa. Gira el teléfono hasta que la flecha apunte arriba.", "Pusula açık. Ok yukarıyı gösterene kadar telefonu çevirin."],
};
function mfFmt(key, v) {
    const row = MF_TPL[key];
    let s = row[mfLang().col] || row[0];
    Object.keys(v || {}).forEach((k) => { s = s.replace("{" + k + "}", v[k]); });
    return s;
}

MF_DICT.push(["مرتبتك","Your rank","Votre rang","Tu rango","Rütbeniz"]);
MF_DICT.push(["بداية الطريق","The beginning","Le début","El comienzo","Yolun başı"]);
MF_DICT.push(["المثابر","Steady","Persévérant","Constante","Azimli"]);
MF_DICT.push(["الملتزم","Committed","Assidu","Comprometido","Bağlı"]);
MF_DICT.push(["المواظب","Consistent","Régulier","Constante","Devamlı"]);
MF_DICT.push(["رفيق الدرب","Companion of the path","Compagnon du chemin","Compañero del camino","Yol arkadaşı"]);
MF_DICT.push(["رفيق مِرفاق","Mirfaq's companion","Le compagnon de Mirfaq","El compañero de Mirfaq","Mirfaq'ın yoldaşı"]);
MF_DICT.push(["نقطة","points","points","puntos","puan"]);
MF_DICT.push(["المرتبة التالية","Next rank","Rang suivant","Siguiente rango","Sonraki rütbe"]);
MF_DICT.push(["أعلى مرتبة","Top rank","Rang le plus élevé","Rango máximo","En yüksek rütbe"]);
MF_DICT.push(["من أين جاءت النقاط","Where the points come from","D'où viennent les points","De dónde vienen los puntos","Puanlar nereden geliyor"]);
MF_DICT.push(["الإجمالي","Total","Total","Total","Toplam"]);
MF_DICT.push(["الصلوات المسجلة","Logged prayers","Prières enregistrées","Oraciones registradas","Kayıtlı namazlar"]);
MF_DICT.push(["قضاء الفوائت","Made-up prayers","Prières rattrapées","Oraciones recuperadas","Kaza namazları"]);
MF_DICT.push(["أيام كاملة","Full days","Jours complets","Días completos","Tam günler"]);
MF_DICT.push(["سلسلة الأيام","Day streak","Série de jours","Racha de días","Gün serisi"]);
MF_DICT.push(["التسبيح","Tasbih","Tasbih","Tasbih","Tesbih"]);
MF_DICT.push(["قضاء الصيام","Made-up fasting","Jeûne rattrapé","Ayuno recuperado","Kaza orucu"]);
MF_DICT.push(["إتمام الفوائت","All missed prayers cleared","Toutes les prières rattrapées","Todas las perdidas recuperadas","Tüm kazalar tamam"]);
MF_DICT.push(["شارة جديدة: ","New badge: ","Nouveau badge : ","Nueva insignia: ","Yeni rozet: "]);
MF_DICT.push(["شهر كامل","A full month","Un mois complet","Un mes completo","Tam bir ay"]);
MF_DICT.push(["سلسلة 30 يوماً كاملاً","30 full days in a row","30 jours complets de suite","30 días completos seguidos","Art arda 30 tam gün"]);
MF_DICT.push(["فجر ثلاث ليالٍ","Three Fajr nights","Trois nuits de Fajr","Tres noches de Fajr","Üç sabah namazı"]);
MF_DICT.push(["سجلت الفجر في وقته 3 أيام","You prayed Fajr on time on 3 days","Vous avez prié Fajr à l'heure 3 jours","Rezaste Fajr a tiempo 3 días","3 gün Fajr'ı vaktinde kıldınız"]);
MF_DICT.push(["قاضٍ ١٠ صلوات","Ten prayers made up","Dix prières rattrapées","Diez oraciones recuperadas","On kaza namazı"]);
MF_DICT.push(["قضيت 10 صلوات فائتة","You made up 10 missed prayers","Vous avez rattrapé 10 prières","Recuperaste 10 oraciones perdidas","10 kaza namazı kıldınız"]);
MF_DICT.push(["٥٠٠ نقطة","500 points","500 points","500 puntos","500 puan"]);
MF_DICT.push(["اجمع 500 نقطة","Collect 500 points","Collectez 500 points","Consigue 500 puntos","500 puan toplayın"]);

/* مفاتيح للبحث السريع */
const MF_MAP = (function () {
    const m = new Map();
    MF_DICT.forEach((r) => m.set(r[0], r));
    return m;
})();

function T(ar) {
    const l = mfLang();
    if (l.col === 0) return ar;
    const r = MF_MAP.get(ar);
    return r && r[l.col] ? r[l.col] : ar;
}

/* بادئات ديناميكية: النص بعد البادئة (وقت/رقم) يبقى كما هو */
const MF_PREFIXES = ["يبدأ وقتها اليوم تقريباً بعد", "يبدأ الثلث الأخير من الليل الليلة:", "متبقي على انتهاء مدة المسح:", "متبقي"];

function mfTranslateText(raw) {
    const l = mfLang();
    if (l.col === 0) return null;
    const s = raw.trim();
    if (!s) return null;
    const r = MF_MAP.get(s);
    if (r && r[l.col]) return raw.replace(s, r[l.col]);
    for (const p of MF_PREFIXES) {
        if (s.startsWith(p) && MF_MAP.get(p)) {
            const rest = s.slice(p.length);
            return raw.replace(s, MF_MAP.get(p)[l.col] + rest);
        }
    }
    // "- 3 مرات" ، "(3 مرات)"
    let m = s.match(/^- (\d+) (مرة|مرات)$/);
    if (m) return raw.replace(s, "- " + m[1] + " " + ({ en: "times", fr: "fois", es: "veces", tr: "kez" }[l.code]));
    return null;
}

const MF_AR = /[\u0600-\u06FF]/;

function mfApply(root) {
    const l = mfLang();
    if (l.col === 0) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach((node) => {
        const p = node.parentElement;
        if (!p || ["SCRIPT", "STYLE"].includes(p.tagName) || p.closest("[data-noi18n]")) return;
        const tr = mfTranslateText(node.textContent);
        if (tr !== null) {
            node.textContent = tr;
        } else if (MF_AR.test(node.textContent) && !p.closest("[dir='rtl']")) {
            // نص عربي باقٍ كما هو (ذكر، آية…): يُعرض من اليمين لليسار
            p.setAttribute("dir", "rtl");
            if (["P", "DIV", "LI", "H2", "H3", "SMALL"].includes(p.tagName)) p.style.textAlign = "right";
        }
    });
    root.querySelectorAll && root.querySelectorAll("[placeholder],[title],[aria-label]").forEach((e) => {
        ["placeholder", "title", "aria-label"].forEach((a) => {
            const v = e.getAttribute(a);
            if (!v) return;
            const r = MF_MAP.get("@" + a + ":" + v) || MF_MAP.get(v);
            if (r && r[l.col]) e.setAttribute(a, r[l.col]);
        });
    });
}

/* اتجاه الصفحة فوراً */
(function () {
    const l = mfLang();
    document.documentElement.lang = l.code;
    document.documentElement.dir = l.dir;
    document.documentElement.classList.add("lang-" + l.code);
})();

function mfBuildSwitcher() {
    // محوّل لغة في الشريط العلوي
    const nav = document.querySelector(".navbar");
    const l = mfLang();
    const sel = document.createElement("select");
    sel.className = "lang-switch";
    sel.setAttribute("aria-label", "Language");
    MF_LANGS.forEach((x) => {
        const o = document.createElement("option");
        o.value = x.code; o.textContent = x.name;
        if (x.code === l.code) o.selected = true;
        sel.appendChild(o);
    });
    sel.addEventListener("change", () => mfSetLang(sel.value));
    if (nav) {
        const gear = nav.querySelector(".nav-gear");
        nav.insertBefore(sel, gear || null);
    }
    // بطاقة اللغة في الإعدادات
    const main = document.querySelector("main.page-main") || document.querySelector("main");
    if (main && /settings\.html$/.test(location.pathname)) {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = '<h2>' + mirfaqIcon("book", 22) + ' اللغة</h2>' +
            '<label for="set-lang">لغة الواجهة:</label><select id="set-lang"></select>' +
            '<p style="font-size:.85rem;margin-top:10px;opacity:.8">الأذكار والأدعية والآيات والأحاديث ونصوص الفقه الطويلة تبقى بالعربية دون ترجمة.</p>';
        const s2 = card.querySelector("select");
        MF_LANGS.forEach((x) => {
            const o = document.createElement("option");
            o.value = x.code; o.textContent = x.name;
            if (x.code === l.code) o.selected = true;
            s2.appendChild(o);
        });
        s2.addEventListener("change", () => mfSetLang(s2.value));
        main.insertBefore(card, main.firstChild);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    // ننتظر بقية السكربتات (التي تبني DOM) ثم نترجم
    setTimeout(() => {
        mfBuildSwitcher();
        mfApply(document.body);
        if (mfLang().col !== 0) {
            document.title = mfT_title();
            // مراقبة التغييرات: تجميع على إطار واحد، وتجاهل ما نكتبه نحن (لا حلقة ترجمة كل ثانية)
            let pend = new Set(), sched = false, busy = false;
            const mo = new MutationObserver((muts) => {
                if (busy) return;
                muts.forEach((m) => m.addedNodes.forEach((nd) => {
                    if (nd.nodeType === 1) pend.add(nd);
                    else if (nd.nodeType === 3 && nd.parentElement) pend.add(nd.parentElement);
                }));
                if (pend.size && !sched) {
                    sched = true;
                    requestAnimationFrame(() => {
                        sched = false; const list = [...pend]; pend = new Set();
                        busy = true;
                        try { list.forEach((n) => { if (n.isConnected) mfApply(n); }); } finally { busy = false; mo.takeRecords(); }
                    });
                }
            });
            mo.observe(document.body, { childList: true, subtree: true });
        }
    }, 0);
});

function mfT_title() {
    const t = document.title.replace("مِرفاق - ", "");
    const tr = MF_MAP.get(t) ? MF_MAP.get(t)[mfLang().col] : null;
    const l = mfLang().col;
    const map = { "الصفحة الرئيسية": T("الرئيسية") };
    return "Mirfaq - " + (tr || map[t] || t);
}
MF_DICT.push(["الأدوات والمزايا","Tools & features","Outils et fonctions","Herramientas y funciones","Araçlar ve özellikler"]);
MF_DICT.push(["كل الأدوات","All tools","Tous les outils","Todas las herramientas","Tüm araçlar"]);
MF_DICT.push(["أوقات الصلاة","Prayer times","Horaires de prière","Horarios de oración","Namaz vakitleri"]);
MF_DICT.push(["اتجاه القبلة","Qibla direction","Direction de la Qibla","Dirección de la Qibla","Kıble yönü"]);
MF_DICT.push(["التقويم الهجري","Hijri calendar","Calendrier hégirien","Calendario hégira","Hicri takvim"]);
MF_DICT.push(["أسماء الله الحسنى","The Beautiful Names of Allah","Les Beaux Noms d'Allah","Los Nombres de Allah","Esmaü'l-Hüsna"]);
MF_DICT.push(["السنن والنوافل","Sunnah & nafl prayers","Sunna et prières surérogatoires","Sunnah y nafl","Sünnet ve nafile"]);
MF_DICT.push(["الوضوء","Wudu","Ablutions","Wudu","Abdest"]);
MF_DICT.push(["فقه الصلاة","Fiqh of prayer","Fiqh de la prière","Fiqh de la oración","Namaz fıkhı"]);
MF_DICT.push(["عن مِرفاق","About Mirfaq","À propos de Mirfaq","Acerca de Mirfaq","Mirfaq hakkında"]);
MF_DICT.push(["اليوم","Today","Aujourd'hui","Hoy","Bugün"]);
MF_DICT.push(["ابحث عن اسم","Search a name","Rechercher un nom","Buscar un nombre","İsim ara"]);
MF_DICT.push(["استخدم بوصلة الهاتف","Use phone compass","Utiliser la boussole","Usar la brújula","Pusulayı kullan"]);
MF_DICT.push(["هذا القسم غير متاح حالياً","This section is currently unavailable","Cette section est indisponible","Sección no disponible","Bu bölüm şu an kullanılamıyor"]);
MF_DICT.push(["أول رمضان","First of Ramadan","1er Ramadan","1 de Ramadán","Ramazan'ın ilk günü"]);
MF_DICT.push(["عيد الفطر","Eid al-Fitr","Aïd al-Fitr","Eid al-Fitr","Ramazan Bayramı"]);
MF_DICT.push(["عيد الأضحى","Eid al-Adha","Aïd al-Adha","Eid al-Adha","Kurban Bayramı"]);
MF_DICT.push(["رأس السنة الهجرية","Islamic New Year","Nouvel an hégirien","Año nuevo hégira","Hicri yılbaşı"]);
MF_DICT.push(["عاشوراء (يُستحب صيامه)","Ashura (fasting recommended)","Achoura (jeûne recommandé)","Ashura (ayuno recomendado)","Aşure (oruç tavsiye edilir)"]);
MF_DICT.push(["تاسوعاء (يُستحب صيامه)","Tasu'a (fasting recommended)","Tasou'a (jeûne recommandé)","Tasu'a (ayuno recomendado)","Tasua (oruç tavsiye edilir)"]);
MF_DICT.push(["يوم عرفة (يُستحب صيامه لغير الحاج)","Day of Arafah (fasting recommended for non-pilgrims)","Jour d'Arafat (jeûne recommandé hors pèlerins)","Día de Arafa (ayuno recomendado)","Arefe günü (hacı olmayanlara oruç tavsiye edilir)"]);
MF_DICT.push(["أيام التشريق (11 و12 و13)","Days of Tashreeq (11-13)","Jours de Tachriq (11-13)","Días de Tashriq (11-13)","Teşrik günleri (11-13)"]);
MF_DICT.push(["13 و14 و15 من كل شهر: الأيام البيض (يُستحب صيامها)","13-15 each month: White Days (fasting recommended)","13-15 de chaque mois : jours blancs (jeûne recommandé)","13-15 de cada mes: días blancos (ayuno recomendado)","Her ayın 13-15'i: Eyyam-ı bîd (oruç tavsiye edilir)"]);
MF_DICT.push(["مناسبات هذا الشهر","Events this month","Événements du mois","Eventos del mes","Bu ayın önemli günleri"]);
MF_DICT.push(["المصحف الشريف","The Holy Quran","Le Saint Coran","El Sagrado Corán","Kur'an-ı Kerim"]);
MF_DICT.push(["ابحث عن سورة أو كلمة في الآيات","Search a surah or a word","Rechercher une sourate ou un mot","Buscar sura o palabra","Sure veya kelime ara"]);
MF_DICT.push(["← السور","← Surahs","← Sourates","← Suras","← Sureler"]);
MF_DICT.push(["السورة السابقة","Previous surah","Sourate précédente","Sura anterior","Önceki sure"]);
MF_DICT.push(["السورة التالية","Next surah","Sourate suivante","Siguiente sura","Sonraki sure"]);
MF_DICT.push(["ملفي وأهدافي","My profile & goals","Mon profil et objectifs","Mi perfil y metas","Profilim ve hedeflerim"]);
MF_DICT.push(["نقطة","points","points","puntos","puan"]);
MF_DICT.push(["للمرتبة التالية","to next rank","pour le rang suivant","para el siguiente rango","sonraki rütbeye"]);
MF_DICT.push(["أذكار الصباح","Morning azkar","Adhkar du matin","Adhkar de la mañana","Sabah zikirleri"]);
MF_DICT.push(["أذكار المساء","Evening azkar","Adhkar du soir","Adhkar de la tarde","Akşam zikirleri"]);
MF_DICT.push(["النوم والاستيقاظ","Sleep & waking","Sommeil et réveil","Dormir y despertar","Uyku ve uyanış"]);
MF_DICT.push(["كل الأذكار","All azkar","Tous les adhkar","Todos los adhkar","Tüm zikirler"]);
MF_DICT.push(["التسبيح والاستغفار","Tasbih & istighfar","Tasbih et istighfar","Tasbih e istigfar","Tesbih ve istiğfar"]);
MF_DICT.push(["متابعة الختمة","Khatmah tracker","Suivi de la khatma","Seguimiento de la khatma","Hatim takibi"]);
MF_DICT.push(["تراجع","Undo","Annuler","Deshacer","Geri al"]);
MF_DICT.push(["فتح المصحف","Open the Quran","Ouvrir le Coran","Abrir el Corán","Kur'an'ı aç"]);
MF_DICT.push(["+ صفحة","+ 1 page","+ 1 page","+ 1 página","+ 1 sayfa"]);
MF_DICT.push(["+ ٥ صفحات","+ 5 pages","+ 5 pages","+ 5 páginas","+ 5 sayfa"]);
MF_DICT.push(["+ جزء (٢٠ صفحة)","+ 1 juz (20 pages)","+ 1 juz (20 pages)","+ 1 yuz (20 páginas)","+ 1 cüz (20 sayfa)"]);
MF_DICT.push(["بدء ختمة جديدة","Start a new khatmah","Nouvelle khatma","Nueva khatma","Yeni hatim başlat"]);
MF_DICT.push(["بطاقات التهنئة","Greeting cards","Cartes de vœux","Tarjetas de felicitación","Tebrik kartları"]);
MF_DICT.push(["مشاركة","Share","Partager","Compartir","Paylaş"]);
MF_DICT.push(["حفظ الصورة","Save image","Enregistrer l'image","Guardar imagen","Resmi kaydet"]);
MF_DICT.push(["تجربة الأذان الآن","Test the adhan now","Tester l'adhan","Probar el adhan","Ezanı şimdi dene"]);
MF_DICT.push(["إيقاف","Stop","Arrêter","Detener","Durdur"]);
