/* ═══════════ I18N: RU / EN / TR ═══════════ */
window.WM_I18N = (() => {
const pathLang = (location.pathname.match(/^\/(en|tr)(\/|$)/) || [])[1];
let LANG = pathLang || localStorage.getItem('wm-lang') || 'ru';
const LANGS = ['ru','en','tr'];

const T = {
ru: {
  'nav.countries':'Страны','nav.services':'Услуги','nav.clinics':'Клиники','nav.how':'Как это работает','nav.compare':'Цены','nav.contacts':'Контакты',
  'featured.kicker':'Выбор редакции','featured.title':'Рекомендуемые клиники','featured.sub':'Две клиники, которые выбирают чаще всего — по соотношению цены, качества и отзывов.','featured.badge':'★ Рекомендуем',
  'compare.kicker':'Цены','compare.title':'Сравнение услуг по странам','compare.sub':'Минимальные цены «под ключ» в каждой стране — выберите направление и посмотрите, где выгоднее.',
  'map.kicker':'География','map.title':'Клиники на карте','map.sub':'Все клиники по 5 странам — нажмите на метку для деталей.',
  'cmp.add':'Сравнить','cmp.remove':'Убрать','cmp.bar':'Выбрано: {n} из 3','cmp.open':'Сравнить','cmp.clear':'Очистить','cmp.title':'Сравнение клиник','cmp.empty':'Пока пусто — отметьте 2–3 клиники кнопкой ⇄ на карточках.',
  'cmp.price':'Цена','cmp.acc':'Аккредитация','cmp.country':'Страна','cmp.city':'Город','cmp.service':'Направление','cmp.procedures':'Процедуры','cmp.site':'Сайт','cmp.details':'Подробнее',
  'hero.kicker':'Медицина без границ',
  'hero.t1':'Найдите лучшую','hero.t2':'медицинскую помощь в мире.',
  'hero.sub':'Сравнивайте проверенные клиники, методы лечения и прозрачные цены в пяти странах. Получите персональную помощь в медицинском путешествии.',
  'hero.cta1':'Спросить ИИ','hero.cta2':'Смотреть страны',
  'hero.scroll':'Листайте',
  'stats.clinics':'клиник','stats.countries':'стран','stats.save':'экономии','stats.happy':'довольных',
  'marquee':'Онкология · Трансплантация волос · Стоматология · Офтальмология · Ортопедия · ЭКО · Пластическая хирургия · Кардиология · ',
  'countries.kicker':'Страны','countries.title':'Выберите страну','countries.sub':'Нажмите на страну — увидите все доступные там услуги и клиники.',
  'services.kicker':'Направления','services.title':'Медицинские услуги','services.sub':'От онкологии до ЭКО — то же качество, что в Европе и США, но дешевле.',
  'cd.kicker':'Страна',
  'clinics.kicker':'Каталог','clinics.title':'Клиники','clinics.sub':'Реальные клиники с официальными сайтами и контактами международных отделов. Цены уточняйте у менеджера.',
  'filters.service':'Услуга','filters.allServices':'Все услуги','filters.country':'Страна','filters.allCountries':'Все страны',
  'filters.price':'Цена','filters.allPrices':'Все цены','filters.pLow':'до $5 000','filters.pMid':'$5–10 тыс.','filters.pHigh':'от $10 000','filters.pRequest':'цена по запросу',
  'clinics.count':'клиник','clinics.package':'пакет','clinics.from':'от','clinics.more':'Подробнее →','clinics.priceOnRequest':'цена по запросу',
  'clinics.compareHint':'Совет: нажмите ⇄ на карточке клиники, чтобы сравнить 2–3 варианта бок о бок.',
  'clinics.empty':'Нет клиник по выбранным фильтрам — попробуйте изменить.',
  'how.kicker':'Процесс','how.title':'Как это работает',
  'how.s1t':'Спросите ИИ','how.s1d':'Опишите, что нужно вылечить — ассистент подберёт клиники и страны с ценами.',
  'how.s2t':'Сравните и выберите','how.s2d':'Цены «под ключ», фото клиник, цены, отзывы — всё прозрачно.',
  'how.s3t':'Свяжитесь с нами','how.s3d':'Оставьте заявку — менеджер рассчитает стоимость и поможет с визой.',
  'how.s4t':'Лечитесь и отдыхаете','how.s4d':'Прилетаете, лечитесь, восстанавливаетесь — часто совмещая с отпуском.',
  'footer.line':'Медицинский туризм: Египет · Турция · Казахстан · Вьетнам · Индия',
  'footer.legal':'© 2026 WorldMedo. Все права защищены.','footer.terms':'Условия использования','footer.contacts':'Контакты',
  'contacts.kicker':'Связь','contacts.title':'Мы на связи','contacts.sub':'Ответим в течение часа — подберём клинику и рассчитаем стоимость.',
  'modal.about':'О клинике','modal.procedures':'Процедуры и программы','modal.included':'Что включено',
  'modal.site':'Сайт клиники','modal.contact':'Связаться с менеджером','modal.ask':'Спросить ИИ об этой клинике','modal.contacts':'Контакты','modal.address':'Адрес',
  'chat.sub':'помощник по медтуризму','chat.fab':'Спросить ИИ','chat.placeholder':'Например: лечение зубов в Турции',
  'chat.welcome':'Привет! Я <b>MedAI</b> — ваш помощник по медицинскому туризму. 😊<br><br>Опишите задачу — я определю направление, покажу страны и клиники, сравню цены и помогу выбрать. Например: <i>«лечение зубов в Турции»</i>, <i>«лечение рака в Индии»</i>.<br><br>Я помогаю с выбором клиники и не ставлю диагнозы — лечение назначает врач.',
  'chat.countries':'🌍 Доступно в странах: {list}',
  'chat.compareTitle':'⚖️ Сравнение лучших вариантов',
  'chat.disclaimer':'ℹ️ MedAI помогает с навигацией и выбором клиники — он не ставит диагнозы и не назначает лечение. Окончательное решение принимает врач.',
  'chat.found':'Отличный запрос! По направлению <b>«{s}»{w}</b> у меня есть {n} проверенных клиник. Вот лучшие варианты — сравните цены и нажмите для деталей:',
  'chat.foundIn':' в {c}',
  'chat.notHere':'В {c} нет клиник по «{s}», но есть в других странах:',
  'chat.otherCountries':'✈️ {s} в других странах',
  'chat.countryHead':'{f} <b>{c}</b> — отличное направление! Вот клиники и направления, доступные там:',
  'chat.allIn':'📋 Все клиники в {c}',
  'chat.clinicInfo':'Вот что я знаю про <b>{n}</b> ({f} {city}):<br><br>{d}<br><br>💰 Пакет: <b>{p}</b>{a}<br>🔬 Направление: {icon} {s}<br><br>Нажмите на карточку ниже для полного описания процедур:',
  'chat.tapHint':'Нажмите на клинику для подробностей 👆',
  'chat.foundLabel':'🏥 {s} — найдено {n}',
  'chat.bookPrefix':'Хочу записаться в ',
  'partner.badge':'Партнёр',
},
en: {
  'nav.countries':'Countries','nav.services':'Services','nav.clinics':'Clinics','nav.how':'How it works','nav.compare':'Prices','nav.contacts':'Contacts',
  'featured.kicker':'Editors pick','featured.title':'Recommended clinics','featured.sub':'The two most chosen clinics — best value for price, quality and reviews.','featured.badge':'★ Recommended',
  'compare.kicker':'Prices','compare.title':'Service comparison by country','compare.sub':'Lowest all-inclusive prices in each country — pick a direction and see where its cheaper.',
  'map.kicker':'Geography','map.title':'Clinics on the map','map.sub':'All clinics across 5 countries — click a pin for details.',
  'cmp.add':'Compare','cmp.remove':'Remove','cmp.bar':'Selected: {n} of 3','cmp.open':'Compare','cmp.clear':'Clear','cmp.title':'Clinic comparison','cmp.empty':'Empty — mark 2–3 clinics with the ⇄ button on cards.',
  'cmp.price':'Price','cmp.acc':'Accreditation','cmp.country':'Country','cmp.city':'City','cmp.service':'Direction','cmp.procedures':'Procedures','cmp.site':'Website','cmp.details':'Details',
  'hero.kicker':'Medicine without borders',
  'hero.t1':'Find the best','hero.t2':'medical care worldwide.',
  'hero.sub':'Compare verified clinics, treatment options and transparent prices across five countries. Get personalized assistance with your medical journey.',
  'hero.cta1':'Ask the AI','hero.cta2':'Browse countries',
  'hero.scroll':'Scroll',
  'stats.clinics':'clinics','stats.countries':'countries','stats.save':'savings','stats.happy':'satisfied',
  'marquee':'Oncology · Hair transplant · Dentistry · Ophthalmology · Orthopedics · IVF · Plastic surgery · Cardiology · ',
  'countries.kicker':'Countries','countries.title':'Choose a country','countries.sub':'Click a country to see all available services and clinics there.',
  'services.kicker':'Directions','services.title':'Medical services','services.sub':'From oncology to IVF — the same quality as in Europe and the US, but cheaper.',
  'cd.kicker':'Country',
  'clinics.kicker':'Catalog','clinics.title':'Clinics','clinics.sub':'Real clinics with official websites and international desk contacts. Confirm prices with a manager.',
  'filters.service':'Service','filters.allServices':'All services','filters.country':'Country','filters.allCountries':'All countries',
  'filters.price':'Price','filters.allPrices':'All prices','filters.pLow':'under $5,000','filters.pMid':'$5–10k','filters.pHigh':'over $10,000','filters.pRequest':'price on request',
  'clinics.count':'clinics','clinics.package':'package','clinics.from':'from','clinics.more':'Details →','clinics.priceOnRequest':'price on request',
  'clinics.compareHint':'Tip: tap ⇄ on a clinic card to compare 2–3 options side by side.',
  'clinics.empty':'No clinics match your filters — try changing them.',
  'how.kicker':'Process','how.title':'How it works',
  'how.s1t':'Ask the AI','how.s1d':'Describe what you need treated — the assistant picks clinics and countries with prices.',
  'how.s2t':'Compare & choose','how.s2d':'All-inclusive prices, clinic photos, prices, reviews — fully transparent.',
  'how.s3t':'Contact us','how.s3d':'Leave a request — a manager will calculate the cost and help with your visa.',
  'how.s4t':'Get treated & relax','how.s4d':'Fly in, get treated, recover — often combined with a vacation.',
  'footer.line':'Medical tourism: Egypt · Turkey · Kazakhstan · Vietnam · India',
  'footer.legal':'© 2026 WorldMedo. All rights reserved.','footer.terms':'Terms of Use','footer.contacts':'Contacts',
  'contacts.kicker':'Contact','contacts.title':'Get in touch','contacts.sub':'We reply within an hour — we will match a clinic and calculate the cost.',
  'modal.about':'About the clinic','modal.procedures':'Procedures & programs','modal.included':'What is included',
  'modal.site':'Clinic website','modal.contact':'Contact a manager','modal.ask':'Ask AI about this clinic','modal.contacts':'Contacts','modal.address':'Address',
  'chat.sub':'medical tourism assistant','chat.fab':'Ask AI','chat.placeholder':'e.g. dental treatment in Turkey',
  'chat.welcome':'Hi! I\'m <b>MedAI</b> — your medical tourism assistant. 😊<br><br>Describe your needs — I\'ll detect the direction, show countries and clinics, compare prices and help you choose. E.g. <i>"dental work in Turkey"</i>, <i>"cancer treatment in India"</i>.<br><br>I help you choose a clinic — I don\'t diagnose or prescribe treatment.',
  'chat.countries':'🌍 Available in: {list}',
  'chat.compareTitle':'⚖️ Top options compared',
  'chat.disclaimer':'ℹ️ MedAI helps with navigation and clinic selection — it doesn\'t diagnose or prescribe treatment. Final decisions are made by your doctor.',
  'chat.found':'Great request! For <b>"{s}"{w}</b> I have {n} verified clinics. Here are the best options — compare prices and click for details:',
  'chat.foundIn':' in {c}',
  'chat.notHere':'There are no clinics for "{s}" in {c}, but here are options in other countries:',
  'chat.otherCountries':'✈️ {s} in other countries',
  'chat.countryHead':'{f} <b>{c}</b> — a great destination! Here are the clinics and directions available there:',
  'chat.allIn':'📋 All clinics in {c}',
  'chat.clinicInfo':'Here\'s what I know about <b>{n}</b> ({f} {city}):<br><br>{d}<br><br>💰 Package: <b>{p}</b>{a}<br>🔬 Direction: {icon} {s}<br><br>Click the card below for full procedure details:',
  'chat.tapHint':'Click a clinic for details 👆',
  'chat.foundLabel':'🏥 {s} — found {n}',
  'chat.bookPrefix':'I want to book ',
  'partner.badge':'Partner',
},
tr: {
  'nav.countries':'Ülkeler','nav.services':'Hizmetler','nav.clinics':'Klinikler','nav.how':'Nasıl çalışır','nav.compare':'Fiyatlar','nav.contacts':'İletişim',
  'featured.kicker':'Editör seçimi','featured.title':'Önerilen klinikler','featured.sub':'En çok tercih edilen iki klinik — fiyat, kalite ve yorumlar açısından en iyisi.','featured.badge':'★ Önerilen',
  'compare.kicker':'Fiyatlar','compare.title':'Ülkelere göre hizmet karşılaştırması','compare.sub':'Her ülkedeki en düşük her şey dahil fiyatlar — yön seçin, nerede ucuz olduğuna bakın.',
  'map.kicker':'Coğrafya','map.title':'Haritadaki klinikler','map.sub':'5 ülkedeki tüm klinikler — detaylar için pine tıklayın.',
  'cmp.add':'Karşılaştır','cmp.remove':'Kaldır','cmp.bar':'Seçilen: {n}/3','cmp.open':'Karşılaştır','cmp.clear':'Temizle','cmp.title':'Klinik karşılaştırması','cmp.empty':'Boş — kartlardaki ⇄ düğmesiyle 2–3 klinik işaretleyin.',
  'cmp.price':'Fiyat','cmp.acc':'Akreditasyon','cmp.country':'Ülke','cmp.city':'Şehir','cmp.service':'Yön','cmp.procedures':'İşlemler','cmp.site':'Site','cmp.details':'Detaylar',
  'hero.kicker':'Sınırsız tıp',
  'hero.t1':'En iyi','hero.t2':'sağlık hizmetini bulun.',
  'hero.sub':'Beş ülkedeki doğrulanmış klinikleri, tedavi seçeneklerini ve şeffaf fiyatları karşılaştırın. Tıbbi yolculuğunuzda size özel destek alın.',
  'hero.cta1':'Yapay zekâya sor','hero.cta2':'Ülkeleri gör',
  'hero.scroll':'Kaydırın',
  'stats.clinics':'klinik','stats.countries':'ülke','stats.save':'tasarruf','stats.happy':'memnun',
  'marquee':'Onkoloji · Saç ekimi · Diş hekimliği · Göz hastalıkları · Ortopedi · Tüp bebek · Plastik cerrahi · Kardiyoloji · ',
  'countries.kicker':'Ülkeler','countries.title':'Bir ülke seçin','countries.sub':'Bir ülkeye tıklayın — oradaki tüm hizmetleri ve klinikleri görün.',
  'services.kicker':'Yönler','services.title':'Tıbbi hizmetler','services.sub':'Onkolojiden tüp bebek tedavisine — Avrupa ve ABD ile aynı kalite, daha ucuz.',
  'cd.kicker':'Ülke',
  'clinics.kicker':'Katalog','clinics.title':'Klinikler','clinics.sub':'Resmi siteleri ve uluslararası birim iletişimleri olan gerçek klinikler. Fiyatları yöneticiye sorun.',
  'filters.service':'Hizmet','filters.allServices':'Tüm hizmetler','filters.country':'Ülke','filters.allCountries':'Tüm ülkeler',
  'filters.price':'Fiyat','filters.allPrices':'Tüm fiyatlar','filters.pLow':'$5.000 altı','filters.pMid':'$5–10 bin','filters.pHigh':'$10.000 üzeri','filters.pRequest':'fiyat talep üzerine',
  'clinics.count':'klinik','clinics.package':'paket','clinics.from':'başlayan','clinics.more':'Detaylar →','clinics.priceOnRequest':'fiyat talep üzerine',
  'clinics.compareHint':'İpucu: 2–3 seçeneği yan yana karşılaştırmak için klinik kartındaki ⇄ simgesine dokunun.',
  'clinics.empty':'Filtrelerinize uyan klinik yok — değiştirmeyi deneyin.',
  'how.kicker':'Süreç','how.title':'Nasıl çalışır',
  'how.s1t':'Yapay zekâya sorun','how.s1d':'Ne tedavi gerektiğini yazın — asistan fiyatlarla klinik ve ülke önersin.',
  'how.s2t':'Karşılaştırın ve seçin','how.s2d':'Her şey dahil fiyatlar, klinik fotoğrafları, doktorlar, yorumlar — tamamen şeffaf.',
  'how.s3t':'Bizimle iletişime geçin','how.s3d':'Talep bırakın — yönetici maliyeti hesaplar ve vize konusunda yardımcı olur.',
  'how.s4t':'Tedavi olun ve dinlenin','how.s4d':'Gelin, tedavi olun, iyileşin — çoğu zaman tatille birleştirilir.',
  'footer.line':'Tıbbi turizm: Mısır · Türkiye · Kazakistan · Vietnam · Hindistan',
  'footer.legal':'© 2026 WorldMedo. Tüm hakları saklıdır.','footer.terms':'Kullanım Koşulları','footer.contacts':'İletişim',
  'contacts.kicker':'İletişim','contacts.title':'Bize ulaşın','contacts.sub':'Bir saat içinde döneriz — klinik eşleştirir ve maliyet hesaplarız.',
  'modal.about':'Klinik hakkında','modal.procedures':'İşlemler ve programlar','modal.included':'Neler dahil',
  'modal.site':'Klinik sitesi','modal.contact':'Yöneticiyle iletişime geç','modal.ask':'Bu klinik hakkında yapay zekâya sor','modal.contacts':'İletişim','modal.address':'Adres',
  'chat.sub':'tıbbi turizm asistanı','chat.fab':'YZ\'ye sor','chat.placeholder':'Örn: Türkiye\'de diş tedavisi',
  'chat.welcome':'Merhaba! Ben <b>MedAI</b> — tıbbi turizm asistanınız. 😊<br><br>İhtiyacınızı yazın — yönü belirler, ülkeleri ve klinikleri gösterir, fiyatları karşılaştırır, seçmenize yardım ederim. Örn. <i>"Türkiye\'de diş"</i>, <i>"Hindistan\'da kanser"</i>.<br><br>Klinik seçmenize yardım ederim — teşhis koymam veya tedavi reçete etmem.',
  'chat.countries':'🌍 Şu ülkelerde mevcut: {list}',
  'chat.compareTitle':'⚖️ En iyi seçeneklerin karşılaştırması',
  'chat.disclaimer':'ℹ️ MedAI yönlendirme ve klinik seçiminde yardımcı olur — teşhis koymaz veya tedavi reçete etmez. Son karar doktorunuzundur.',
  'chat.found':'Harika bir istek! <b>"{s}"{w}</b> için {n} doğrulanmış kliniğim var. En iyi seçenekler — fiyatları karşılaştırın ve detaylar için tıklayın:',
  'chat.foundIn':' {c} içinde',
  'chat.notHere':'{c} içinde "{s}" için klinik yok, ama diğer ülkelerde seçenekler var:',
  'chat.otherCountries':'✈️ Diğer ülkelerde {s}',
  'chat.countryHead':'{f} <b>{c}</b> — harika bir destinasyon! Orada mevcut klinikler ve yönler:',
  'chat.allIn':'📋 {c} içindeki tüm klinikler',
  'chat.clinicInfo':'<b>{n}</b> ({f} {city}) hakkında bildiklerim:<br><br>{d}<br><br>💰 Paket: <b>{p}</b>{a}<br>🔬 Yön: {icon} {s}<br><br>İşlem ve doktor detayları için aşağıdaki karta tıklayın:',
  'chat.tapHint':'Detaylar için kliniğe tıklayın 👆',
  'chat.foundLabel':'🏥 {s} — {n} bulundu',
  'chat.bookPrefix':'Şu kliniğe kaydolmak istiyorum: ',
  'partner.badge':'Ortak',
},
};

const t = k => (T[LANG] && T[LANG][k]) || T.ru[k] || k;
const tFill = (k, map) => t(k).replace(/\{(\w+)\}/g, (_, x) => map[x] ?? `{${x}}`);

/* ═══ SERVICES ═══ */
const SVC_L10N = {
 oncology:{en:{name:'Cancer treatment',desc:'Chemotherapy, immunotherapy, radiotherapy in accredited cancer centers.',save:'up to 75% off'},tr:{name:'Kanser tedavisi',desc:'Akredite kanser merkezlerinde kemoterapi, immünoterapi, radyoterapi.',save:'%75\'e varan tasarruf'}},
 hair:{en:{name:'Hair transplant',desc:'FUE/FUT techniques, up to 5000 grafts, lifelong results.',save:'up to 70% off'},tr:{name:'Saç ekimi',desc:'FUE/FUT teknikleri, 5000 greft\'e kadar, ömür boyu sonuç.',save:'%70\'e varan tasarruf'}},
 dental:{en:{name:'Dentistry',desc:'Implants, veneers, full smile restoration "turnkey".',save:'up to 80% off'},tr:{name:'Diş hekimliği',desc:'İmplantlar, veneerler, "anahtar teslim" tam gülüş restorasyonu.',save:'%80\'e varan tasarruf'}},
 ophthalmology:{en:{name:'Ophthalmology',desc:'Laser vision correction, cataract, retinal surgery.',save:'up to 65% off'},tr:{name:'Göz hastalıkları',desc:'Lazer göz ameliyatı, katarakt, retina ameliyatları.',save:'%65\'e varan tasarruf'}},
 ivf:{en:{name:'IVF & fertility',desc:'IVF, ICSI, egg donation, surrogacy — legal and transparent.',save:'up to 60% off'},tr:{name:'Tüp bebek & fertilite',desc:'Tüp bebek, ICSI, yumurta bağışı, taşıyıcı annelik — yasal ve şeffaf.',save:'%60\'e varan tasarruf'}},
 plastic:{en:{name:'Plastic surgery',desc:'Rhinoplasty, breast augmentation, blepharoplasty by top surgeons.',save:'up to 70% off'},tr:{name:'Plastik cerrahi',desc:'Rinoplasti, meme büyütme, blefaroplasti — en iyi cerrahlarla.',save:'%70\'e varan tasarruf'}},
 cardiology:{en:{name:'Cardiology',desc:'CABG, stenting, TAVI — world-class open-heart surgery.',save:'up to 75% off'},tr:{name:'Kardiyoloji',desc:'By-pass, stent, TAVI — dünya standartlarında açık kalp ameliyatı.',save:'%75\'e varan tasarruf'}},
 orthopedics:{en:{name:'Orthopedics',desc:'Joint replacement, spine, sports injuries.',save:'up to 70% off'},tr:{name:'Ortopedi',desc:'Eklem protezi, omurga, spor yaralanmaları.',save:'%70\'e varan tasarruf'}},
 neurosurgery:{en:{name:'Neurosurgery',desc:'Brain tumors and vessels, spine, neuro-ICU.',save:'up to 70% off'},tr:{name:'Nöroşirürji',desc:'Beyin tümörleri ve damarları, omurga, nöro-yoğun bakım.',save:'%70\'e varan tasarruf'}},
 diagnostics:{en:{name:'Diagnostics & check-up',desc:'MRI, CT, PET-CT, labs, comprehensive examinations.',save:'up to 75% off'},tr:{name:'Tanı & check-up',desc:'MR, BT, PET-BT, laboratuvar, kapsamlı muayeneler.',save:'%75\'e varan tasarruf'}},
};
const svcL = (s, f) => (LANG !== 'ru' && SVC_L10N[s.id]?.[LANG]?.[f]) || s[f === 'desc' ? 'desc' : f];

/* ═══ COUNTRIES ═══ */
const CTR_L10N = {
 egypt:{en:{name:'Egypt',desc:'Cairo and Hurghada — oncology, ophthalmology and cosmetology at 3–5x lower prices than Europe.'},tr:{name:'Mısır',desc:'Kahire ve Hurghada — Avrupa\'ya göre 3–5 kat daha ucuz onkoloji, göz ve estetik.'}},
 turkey:{en:{name:'Turkey',desc:'Istanbul and Antalya — hair transplant, dentistry and IVF: world protocols, all-inclusive service.'},tr:{name:'Türkiye',desc:'İstanbul ve Antalya — saç ekimi, diş ve tüp bebek: dünya protokolleri, her şey dahil.'}},
 kazakhstan:{en:{name:'Kazakhstan',desc:'Almaty and Astana — Russian-speaking medicine without a visa: cardiology, neurosurgery, diagnostics.'},tr:{name:'Kazakistan',desc:'Almatı ve Astana — vizesiz, Rusça konuşulan tıp: kardiyoloji, nöroşirürji, tanı.'}},
 vietnam:{en:{name:'Vietnam',desc:'Hanoi and Ho Chi Minh — ophthalmology, dentistry and rehabilitation at very low Southeast Asian prices.'},tr:{name:'Vietnam',desc:'Hanoi ve Ho Chi Minh — çok düşük Güneydoğu Asya fiyatlarıyla göz, diş ve rehabilitasyon.'}},
 india:{en:{name:'India',desc:'Delhi, Mumbai, Bangalore — world-class oncology and cardiac surgery, 4–6x cheaper than the US.'},tr:{name:'Hindistan',desc:'Delhi, Mumbai, Bengaluru — dünya standartlarında onkoloji ve kalp cerrahisi, ABD\'nin 4–6 katı ucuz.'}},
};
const ctrL = (c, f) => (LANG !== 'ru' && CTR_L10N[c.id]?.[LANG]?.[f]) || c[f];

/* ═══ CITIES ═══ */
const CITY_L10N = {
 'Каир':{en:'Cairo',tr:'Kahire'}, 'Хургада':{en:'Hurghada',tr:'Hurghada'},
 'Стамбул':{en:'Istanbul',tr:'İstanbul'}, 'Анталья':{en:'Antalya',tr:'Antalya'},
 'Анкара':{en:'Ankara',tr:'Ankara'}, 'Гебзе':{en:'Gebze',tr:'Gebze'},
 'Алматы':{en:'Almaty',tr:'Almatı'}, 'Астана':{en:'Astana',tr:'Astana'},
 'Ханой':{en:'Hanoi',tr:'Hanoi'}, 'Хошимин':{en:'Ho Chi Minh City',tr:'Ho Chi Minh'},
 'Дели':{en:'Delhi',tr:'Delhi'}, 'Мумбаи':{en:'Mumbai',tr:'Mumbai'},
 'Бангалор':{en:'Bangalore',tr:'Bengaluru'}, 'Гургаон':{en:'Gurugram',tr:'Gurgaon'},
 'Ченнаи':{en:'Chennai',tr:'Chennai'}, 'Хайдарабад':{en:'Hyderabad',tr:'Hyderabad'},
 'Кочи':{en:'Kochi',tr:'Kochi'}, 'Гиза':{en:'Giza',tr:'Gize'},
};
const cityL = city => (LANG !== 'ru' && CITY_L10N[city]?.[LANG]) || city;

/* ═══ CLINIC TEXTS ═══ */
/* Тексты клиник хранятся в data.js в трёх языках: about{ru,en,tr}, info{ru,en,tr}. */
function clinicText(c, field) {
  if (field === 'desc') {
    const a = c.about || {};
    return (LANG !== 'ru' && a[LANG]) || a.ru || c.desc || '';
  }
  const i = c.info || {};
  const info = (LANG !== 'ru' && i[LANG]) || i.ru || (c.details && c.details.info) || '';
  if (field === 'details') {
    return { procedures: c.procedures || (c.details && c.details.procedures) || [],
             info, doctors: [] };
  }
  return info;
}

/* ═══ CHAT SYNONYMS (all languages merged) ═══ */
const SYNONYMS = {
  'рак':'oncology','онколог':'oncology','химиотерап':'oncology','опухол':'oncology','лечени рака':'oncology','лечение рака':'oncology','kanser':'oncology','cancer':'oncology','oncology':'oncology',
  'волос':'hair','лысин':'hair','трансплантац':'hair','бород':'hair','fue':'hair','hair':'hair','saç':'hair',
  'зуб':'dental','стоматолог':'dental','имплант':'dental','винир':'dental','diş':'dental','dental':'dental','teeth':'dental',
  'глаз':'ophthalmology','зрени':'ophthalmology','катаракт':'ophthalmology','lasik':'ophthalmology','göz':'ophthalmology','eye':'ophthalmology','vision':'ophthalmology',
  'эко':'ivf','беременн':'ivf','репродукт':'ivf','детей':'ivf','экстракорпорал':'ivf','tüp':'ivf','bebek':'ivf','ivf':'ivf','fertility':'ivf',
  'пластик':'plastic','ринопластик':'plastic','груд':'plastic','косметолог':'plastic','лицо':'plastic','plastik':'plastic','cerrahi':'plastic','plastic':'plastic','rhinoplasty':'plastic',
  'сердц':'cardiology','кардио':'cardiology','шунтирован':'cardiology','стент':'cardiology','kalp':'cardiology','cardiac':'cardiology','heart':'cardiology',
  'сустав':'orthopedics','колен':'orthopedics','тазобедренн':'orthopedics','позвоночник':'orthopedics','артроскоп':'orthopedics','eklem':'orthopedics','ortopedi':'orthopedics','orthopedic':'orthopedics','knee':'orthopedics',
  'нейрохирург':'neurosurgery','мозг':'neurosurgery','опухол мозга':'neurosurgery','beyin':'neurosurgery','nöro':'neurosurgery','neurosurg':'neurosurgery','brain':'neurosurgery',
  'диагност':'diagnostics','обследован':'diagnostics','check-up':'diagnostics','checkup':'diagnostics','check up':'diagnostics','мрт':'diagnostics','пэт-кт':'diagnostics','скрининг':'diagnostics','tarama':'diagnostics','muayene':'diagnostics','check':'diagnostics','screening':'diagnostics','diagnostic':'diagnostics','mri':'diagnostics',
};
const COUNTRY_WORDS = {
  'египет':'egypt','egypt':'egypt','каир':'egypt','хургада':'egypt','mısır':'egypt','kahire':'egypt',
  'турци':'turkey','turkey':'turkey','türkiye':'turkey','istanbul':'turkey','antalya':'turkey',
  'казахстан':'kazakhstan','kazakhstan':'kazakhstan','алматы':'kazakhstan','астана':'kazakhstan',
  'вьетнам':'vietnam','viet':'vietnam','вьетнам':'vietnam','ханой':'vietnam','хошимин':'vietnam',
  'индия':'india','india':'india','дели':'india','мумбаи':'india','бангалор':'india','hindistan':'india','delhi':'india',
};

return {
  t, tFill, LANGS,
  getLang: () => LANG,
  setLangStore: l => { LANG = l; },
  svcL, ctrL, cityL, clinicText,
  SYNONYMS, COUNTRY_WORDS,
};
})();
