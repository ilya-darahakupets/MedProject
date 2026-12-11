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
  'map.kicker':'География','map.title':'Клиники на карте','map.sub':'Все 19 клиник по 5 странам — нажмите на метку для деталей.',
  'cmp.add':'Сравнить','cmp.remove':'Убрать','cmp.bar':'Выбрано: {n} из 3','cmp.open':'Сравнить','cmp.clear':'Очистить','cmp.title':'Сравнение клиник','cmp.empty':'Пока пусто — отметьте 2–3 клиники кнопкой ⇄ на карточках.',
  'cmp.price':'Цена','cmp.rating':'Рейтинг','cmp.country':'Страна','cmp.city':'Город','cmp.service':'Направление','cmp.procedures':'Процедуры','cmp.site':'Сайт','cmp.details':'Подробнее',
  'hero.kicker':'Медицина без границ',
  'hero.t1':'Лечитесь в 5 странах','hero.t2':'за полцены',
  'hero.sub':'Аккредитированные клиники Египта, Турции, Казахстана, Вьетнама и Индии. Спросите ИИ-ассистента — он подберёт клинику под вашу задачу.',
  'hero.cta1':'Спросить ИИ','hero.cta2':'Смотреть страны',
  'hero.scroll':'Листайте',
  'stats.clinics':'клиник','stats.countries':'стран','stats.save':'экономии','stats.happy':'довольных',
  'marquee':'Онкология · Трансплантация волос · Стоматология · Офтальмология · Ортопедия · ЭКО · Пластическая хирургия · Кардиология · ',
  'countries.kicker':'Страны','countries.title':'Выберите страну','countries.sub':'Нажмите на страну — увидите все доступные там услуги и клиники.',
  'services.kicker':'Направления','services.title':'Медицинские услуги','services.sub':'От онкологии до ЭКО — то же качество, что в Европе и США, но дешевле.',
  'cd.kicker':'Страна',
  'clinics.kicker':'Каталог','clinics.title':'Клиники','clinics.sub':'Каждая клиника проверена: аккредитация JCI/ISO, отзывы пациентов, цены «под ключ».',
  'filters.service':'Услуга','filters.allServices':'Все услуги','filters.country':'Страна','filters.allCountries':'Все страны',
  'clinics.count':'клиник','clinics.package':'пакет','clinics.from':'от','clinics.more':'Подробнее →',
  'clinics.empty':'Нет клиник по выбранным фильтрам — попробуйте изменить.',
  'how.kicker':'Процесс','how.title':'Как это работает',
  'how.s1t':'Спросите ИИ','how.s1d':'Опишите, что нужно вылечить — ассистент подберёт клиники и страны с ценами.',
  'how.s2t':'Сравните и выберите','how.s2d':'Цены «под ключ», фото клиник, цены, отзывы — всё прозрачно.',
  'how.s3t':'Свяжитесь с нами','how.s3d':'Оставьте заявку — менеджер рассчитает стоимость и поможет с визой.',
  'how.s4t':'Лечитесь и отдыхаете','how.s4d':'Прилетаете, лечитесь, восстанавливаетесь — часто совмещая с отпуском.',
  'footer.line':'Медицинский туризм: Египет · Турция · Казахстан · Вьетнам · Индия',
  'footer.legal':'© 2026 WorldMedo. Все права защищены.','footer.privacy':'Политика конфиденциальности','footer.terms':'Условия использования','footer.contacts':'Контакты',
  'contacts.kicker':'Связь','contacts.title':'Мы на связи','contacts.sub':'Ответим в течение часа — подберём клинику и рассчитаем стоимость.',
  'modal.about':'О клинике','modal.procedures':'Процедуры и программы','modal.included':'Что включено',
  'modal.site':'Сайт клиники','modal.contact':'Связаться с менеджером','modal.ask':'Спросить ИИ об этой клинике',
  'chat.sub':'помощник по медтуризму','chat.placeholder':'Например: лечение зубов в Турции',
  'chat.welcome':'Привет! Я <b>MedAI</b> — помогу подобрать клинику за рубежом дешевле, но не хуже. 😊<br><br>Напишите, что хотите вылечить: например <i>«лечение зубов в Турции»</i>, <i>«пересадка волос»</i>, <i>«лечение рака в Индии»</i>.<br><br>Или спросите про конкретную страну.',
  'chat.found':'Отличный запрос! По направлению <b>«{s}»{w}</b> у меня есть {n} проверенных клиник. Вот лучшие варианты — сравните цены и нажмите для деталей:',
  'chat.foundIn':' в {c}',
  'chat.notHere':'В {c} нет клиник по «{s}», но есть в других странах:',
  'chat.otherCountries':'✈️ {s} в других странах',
  'chat.countryHead':'{f} <b>{c}</b> — отличное направление! Вот клиники и направления, доступные там:',
  'chat.allIn':'📋 Все клиники в {c}',
  'chat.clinicInfo':'Вот что я знаю про <b>{n}</b> ({f} {city}):<br><br>{d}<br><br>💰 Пакет: <b>{p}</b> · ★ {r}/5<br>🔬 Направление: {icon} {s}<br><br>Нажмите на карточку ниже для полного описания процедур:',
  'chat.tapHint':'Нажмите на клинику для подробностей 👆',
  'chat.foundLabel':'🏥 {s} — найдено {n}',
  'chat.bookPrefix':'Хочу записаться в ',
  'chat.consent':'Отправляя сообщение, вы соглашаетесь с','chat.consentLink':'Политикой конфиденциальности',
  'lead.btn':'Оставить заявку','lead.name':'Ваше имя','lead.contact':'Телефон или Telegram','lead.comment':'Комментарий (необязательно)',
  'lead.consent':'Я согласен на обработку персональных данных','lead.consentLink':'Политикой конфиденциальности','lead.submit':'Отправить заявку','lead.sending':'Отправляем…',
  'lead.ok':'Заявка отправлена! Мы свяжемся с вами в течение дня.','lead.err':'Не удалось отправить. Попробуйте ещё раз или напишите нам в Telegram.',
  'partner.badge':'Партнёр',
},
en: {
  'nav.countries':'Countries','nav.services':'Services','nav.clinics':'Clinics','nav.how':'How it works','nav.compare':'Prices','nav.contacts':'Contacts',
  'featured.kicker':'Editors pick','featured.title':'Recommended clinics','featured.sub':'The two most chosen clinics — best value for price, quality and reviews.','featured.badge':'★ Recommended',
  'compare.kicker':'Prices','compare.title':'Service comparison by country','compare.sub':'Lowest all-inclusive prices in each country — pick a direction and see where its cheaper.',
  'map.kicker':'Geography','map.title':'Clinics on the map','map.sub':'All 19 clinics across 5 countries — click a pin for details.',
  'cmp.add':'Compare','cmp.remove':'Remove','cmp.bar':'Selected: {n} of 3','cmp.open':'Compare','cmp.clear':'Clear','cmp.title':'Clinic comparison','cmp.empty':'Empty — mark 2–3 clinics with the ⇄ button on cards.',
  'cmp.price':'Price','cmp.rating':'Rating','cmp.country':'Country','cmp.city':'City','cmp.service':'Direction','cmp.procedures':'Procedures','cmp.site':'Website','cmp.details':'Details',
  'hero.kicker':'Medicine without borders',
  'hero.t1':'Get treated in 5 countries','hero.t2':'at half the price',
  'hero.sub':'Accredited clinics in Egypt, Turkey, Kazakhstan, Vietnam and India. Ask the AI assistant — it will match a clinic to your needs.',
  'hero.cta1':'Ask the AI','hero.cta2':'Browse countries',
  'hero.scroll':'Scroll',
  'stats.clinics':'clinics','stats.countries':'countries','stats.save':'savings','stats.happy':'satisfied',
  'marquee':'Oncology · Hair transplant · Dentistry · Ophthalmology · Orthopedics · IVF · Plastic surgery · Cardiology · ',
  'countries.kicker':'Countries','countries.title':'Choose a country','countries.sub':'Click a country to see all available services and clinics there.',
  'services.kicker':'Directions','services.title':'Medical services','services.sub':'From oncology to IVF — the same quality as in Europe and the US, but cheaper.',
  'cd.kicker':'Country',
  'clinics.kicker':'Catalog','clinics.title':'Clinics','clinics.sub':'Every clinic is verified: JCI/ISO accreditation, patient reviews, all-inclusive pricing.',
  'filters.service':'Service','filters.allServices':'All services','filters.country':'Country','filters.allCountries':'All countries',
  'clinics.count':'clinics','clinics.package':'package','clinics.from':'from','clinics.more':'Details →',
  'clinics.empty':'No clinics match your filters — try changing them.',
  'how.kicker':'Process','how.title':'How it works',
  'how.s1t':'Ask the AI','how.s1d':'Describe what you need treated — the assistant picks clinics and countries with prices.',
  'how.s2t':'Compare & choose','how.s2d':'All-inclusive prices, clinic photos, prices, reviews — fully transparent.',
  'how.s3t':'Contact us','how.s3d':'Leave a request — a manager will calculate the cost and help with your visa.',
  'how.s4t':'Get treated & relax','how.s4d':'Fly in, get treated, recover — often combined with a vacation.',
  'footer.line':'Medical tourism: Egypt · Turkey · Kazakhstan · Vietnam · India',
  'footer.legal':'© 2026 WorldMedo. All rights reserved.','footer.privacy':'Privacy Policy','footer.terms':'Terms of Use','footer.contacts':'Contacts',
  'contacts.kicker':'Contact','contacts.title':'Get in touch','contacts.sub':'We reply within an hour — we will match a clinic and calculate the cost.',
  'modal.about':'About the clinic','modal.procedures':'Procedures & programs','modal.included':'What is included',
  'modal.site':'Clinic website','modal.contact':'Contact a manager','modal.ask':'Ask AI about this clinic',
  'chat.sub':'medical tourism assistant','chat.placeholder':'e.g. dental treatment in Turkey',
  'chat.welcome':'Hi! I\'m <b>MedAI</b> — I\'ll help you find a clinic abroad that\'s cheaper but just as good. 😊<br><br>Tell me what you need: e.g. <i>"dental work in Turkey"</i>, <i>"hair transplant"</i>, <i>"cancer treatment in India"</i>.<br><br>Or ask about a specific country.',
  'chat.found':'Great request! For <b>"{s}"{w}</b> I have {n} verified clinics. Here are the best options — compare prices and click for details:',
  'chat.foundIn':' in {c}',
  'chat.notHere':'There are no clinics for "{s}" in {c}, but here are options in other countries:',
  'chat.otherCountries':'✈️ {s} in other countries',
  'chat.countryHead':'{f} <b>{c}</b> — a great destination! Here are the clinics and directions available there:',
  'chat.allIn':'📋 All clinics in {c}',
  'chat.clinicInfo':'Here\'s what I know about <b>{n}</b> ({f} {city}):<br><br>{d}<br><br>💰 Package: <b>{p}</b> · ★ {r}/5<br>🔬 Direction: {icon} {s}<br><br>Click the card below for full procedure details:',
  'chat.tapHint':'Click a clinic for details 👆',
  'chat.foundLabel':'🏥 {s} — found {n}',
  'chat.bookPrefix':'I want to book ',
  'chat.consent':'By sending a message you agree to the','chat.consentLink':'Privacy Policy',
  'lead.btn':'Leave a request','lead.name':'Your name','lead.contact':'Phone or Telegram','lead.comment':'Comment (optional)',
  'lead.consent':'I agree to the processing of my personal data','lead.consentLink':'Privacy Policy','lead.submit':'Send request','lead.sending':'Sending…',
  'lead.ok':'Request sent! We will contact you within a day.','lead.err':'Could not send. Please try again or message us on Telegram.',
  'partner.badge':'Partner',
},
tr: {
  'nav.countries':'Ülkeler','nav.services':'Hizmetler','nav.clinics':'Klinikler','nav.how':'Nasıl çalışır','nav.compare':'Fiyatlar','nav.contacts':'İletişim',
  'featured.kicker':'Editör seçimi','featured.title':'Önerilen klinikler','featured.sub':'En çok tercih edilen iki klinik — fiyat, kalite ve yorumlar açısından en iyisi.','featured.badge':'★ Önerilen',
  'compare.kicker':'Fiyatlar','compare.title':'Ülkelere göre hizmet karşılaştırması','compare.sub':'Her ülkedeki en düşük her şey dahil fiyatlar — yön seçin, nerede ucuz olduğuna bakın.',
  'map.kicker':'Coğrafya','map.title':'Haritadaki klinikler','map.sub':'5 ülkede 19 klinik — detaylar için pine tıklayın.',
  'cmp.add':'Karşılaştır','cmp.remove':'Kaldır','cmp.bar':'Seçilen: {n}/3','cmp.open':'Karşılaştır','cmp.clear':'Temizle','cmp.title':'Klinik karşılaştırması','cmp.empty':'Boş — kartlardaki ⇄ düğmesiyle 2–3 klinik işaretleyin.',
  'cmp.price':'Fiyat','cmp.rating':'Puan','cmp.country':'Ülke','cmp.city':'Şehir','cmp.service':'Yön','cmp.procedures':'İşlemler','cmp.site':'Site','cmp.details':'Detaylar',
  'hero.kicker':'Sınırsız tıp',
  'hero.t1':'5 ülkede tedavi olun','hero.t2':'yarı fiyatına',
  'hero.sub':'Mısır, Türkiye, Kazakistan, Vietnam ve Hindistan\'daki akredite klinikler. Yapay zekâ asistanına sorun — görevinize uygun kliniği bulsun.',
  'hero.cta1':'Yapay zekâya sor','hero.cta2':'Ülkeleri gör',
  'hero.scroll':'Kaydırın',
  'stats.clinics':'klinik','stats.countries':'ülke','stats.save':'tasarruf','stats.happy':'memnun',
  'marquee':'Onkoloji · Saç ekimi · Diş hekimliği · Göz hastalıkları · Ortopedi · Tüp bebek · Plastik cerrahi · Kardiyoloji · ',
  'countries.kicker':'Ülkeler','countries.title':'Bir ülke seçin','countries.sub':'Bir ülkeye tıklayın — oradaki tüm hizmetleri ve klinikleri görün.',
  'services.kicker':'Yönler','services.title':'Tıbbi hizmetler','services.sub':'Onkolojiden tüp bebek tedavisine — Avrupa ve ABD ile aynı kalite, daha ucuz.',
  'cd.kicker':'Ülke',
  'clinics.kicker':'Katalog','clinics.title':'Klinikler','clinics.sub':'Her klinik doğrulandı: JCI/ISO akreditasyonu, hasta yorumları, her şey dahil fiyatlar.',
  'filters.service':'Hizmet','filters.allServices':'Tüm hizmetler','filters.country':'Ülke','filters.allCountries':'Tüm ülkeler',
  'clinics.count':'klinik','clinics.package':'paket','clinics.from':'başlayan','clinics.more':'Detaylar →',
  'clinics.empty':'Filtrelerinize uyan klinik yok — değiştirmeyi deneyin.',
  'how.kicker':'Süreç','how.title':'Nasıl çalışır',
  'how.s1t':'Yapay zekâya sorun','how.s1d':'Ne tedavi gerektiğini yazın — asistan fiyatlarla klinik ve ülke önersin.',
  'how.s2t':'Karşılaştırın ve seçin','how.s2d':'Her şey dahil fiyatlar, klinik fotoğrafları, doktorlar, yorumlar — tamamen şeffaf.',
  'how.s3t':'Bizimle iletişime geçin','how.s3d':'Talep bırakın — yönetici maliyeti hesaplar ve vize konusunda yardımcı olur.',
  'how.s4t':'Tedavi olun ve dinlenin','how.s4d':'Gelin, tedavi olun, iyileşin — çoğu zaman tatille birleştirilir.',
  'footer.line':'Tıbbi turizm: Mısır · Türkiye · Kazakistan · Vietnam · Hindistan',
  'footer.legal':'© 2026 WorldMedo. Tüm hakları saklıdır.','footer.privacy':'Gizlilik Politikası','footer.terms':'Kullanım Koşulları','footer.contacts':'İletişim',
  'contacts.kicker':'İletişim','contacts.title':'Bize ulaşın','contacts.sub':'Bir saat içinde döneriz — klinik eşleştirir ve maliyet hesaplarız.',
  'modal.about':'Klinik hakkında','modal.procedures':'İşlemler ve programlar','modal.included':'Neler dahil',
  'modal.site':'Klinik sitesi','modal.contact':'Yöneticiyle iletişime geç','modal.ask':'Bu klinik hakkında yapay zekâya sor',
  'chat.sub':'tıbbi turizm asistanı','chat.placeholder':'Örn: Türkiye\'de diş tedavisi',
  'chat.welcome':'Merhaba! Ben <b>MedAI</b> — yurt dışında daha ucuz ama aynı kalitede klinik bulmanıza yardım ederim. 😊<br><br>Ne tedavi istediğinizi yazın: örn. <i>"Türkiye\'de diş"</i>, <i>"saç ekimi"</i>, <i>"Hindistan\'da kanser tedavisi"</i>.<br><br>Ya da belirli bir ülke hakkında sorun.',
  'chat.found':'Harika bir istek! <b>"{s}"{w}</b> için {n} doğrulanmış kliniğim var. En iyi seçenekler — fiyatları karşılaştırın ve detaylar için tıklayın:',
  'chat.foundIn':' {c} içinde',
  'chat.notHere':'{c} içinde "{s}" için klinik yok, ama diğer ülkelerde seçenekler var:',
  'chat.otherCountries':'✈️ Diğer ülkelerde {s}',
  'chat.countryHead':'{f} <b>{c}</b> — harika bir destinasyon! Orada mevcut klinikler ve yönler:',
  'chat.allIn':'📋 {c} içindeki tüm klinikler',
  'chat.clinicInfo':'<b>{n}</b> ({f} {city}) hakkında bildiklerim:<br><br>{d}<br><br>💰 Paket: <b>{p}</b> · ★ {r}/5<br>🔬 Yön: {icon} {s}<br><br>İşlem ve doktor detayları için aşağıdaki karta tıklayın:',
  'chat.tapHint':'Detaylar için kliniğe tıklayın 👆',
  'chat.foundLabel':'🏥 {s} — {n} bulundu',
  'chat.bookPrefix':'Şu kliniğe kaydolmak istiyorum: ',
  'chat.consent':'Mesaj göndererek şu politikayı kabul etmiş olursunuz:','chat.consentLink':'Gizlilik Politikası',
  'lead.btn':'Talep bırak','lead.name':'Adınız','lead.contact':'Telefon veya Telegram','lead.comment':'Yorum (isteğe bağlı)',
  'lead.consent':'Kişisel verilerimin işlenmesini kabul ediyorum','lead.consentLink':'Gizlilik Politikası','lead.submit':'Talebi gönder','lead.sending':'Gönderiliyor…',
  'lead.ok':'Talebiniz alındı! Bir gün içinde size dönüş yapacağız.','lead.err':'Gönderilemedi. Tekrar deneyin veya Telegram\'dan yazın.',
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
 'Алматы':{en:'Almaty',tr:'Almatı'}, 'Астана':{en:'Astana',tr:'Astana'},
 'Ханой':{en:'Hanoi',tr:'Hanoi'}, 'Хошимин':{en:'Ho Chi Minh City',tr:'Ho Chi Minh'},
 'Дели':{en:'Delhi',tr:'Delhi'}, 'Мумбаи':{en:'Mumbai',tr:'Mumbai'},
 'Бангалор':{en:'Bangalore',tr:'Bengaluru'}, 'Гургаон':{en:'Gurugram',tr:'Gurgaon'},
};
const cityL = city => (LANG !== 'ru' && CITY_L10N[city]?.[LANG]) || city;

/* ═══ CLINIC TEXTS ═══ */
const CLINIC_L10N = {
1:{en:{desc:'Private oncology center with NCCN and EMA protocols. Own genetics lab and donor tissue bank.',info:'JCI accreditation. 5* rooms, 24/7 interpreter, airport transfer included.',procedures:['Chemotherapy (FOLFOX, AC-T)','Immunotherapy (pembrolizumab, nivolumab)','IMRT/IGRT radiotherapy','Targeted therapy'],doctors:[{s:'Oncologist, MD Anderson fellowship'},{s:'Radiologist, 20 years experience'}]},tr:{desc:'NCCN ve EMA protokollü özel kanser merkezi. Kendi genetik laboratuvarı ve doku bankası.',info:'JCI akreditasyonu. 5* odalar, 7/24 tercüman, havalimanı transferi dahil.',procedures:['Kemoterapi (FOLFOX, AC-T)','İmmünoterapi (pembrolizumab, nivolumab)','IMRT/IGRT radyoterapi','Hedefe yönelik tedavi'],doctors:[{s:'Onkolog, MD Anderson deneyimi'},{s:'Radyolog, 20 yıl deneyim'}]}},
2:{en:{desc:'Egypt\'s largest ophthalmology hospital. Femtosecond laser, operating theater with 12 microscopes.',info:'JCI accreditation. Vision correction in 1 day, hotel stay next to the clinic.',procedures:['Femto-LASIK','Phacoemulsification cataract surgery','Vitrectomy','Corneal cross-linking'],doctors:[{s:'Head of ophthalmology'},{s:'Retina surgeon'}]},tr:{desc:'Mısır\'ın en büyük göz hastanesi. Femtosaniye lazer, 12 mikroskoplu ameliyathane.',info:'JCI akreditasyonu. 1 günde görüş düzeltme, kliniğin yanında otel.',procedures:['Femto-LASIK','Fakoemülsifikasyon katarakt ameliyatı','Vitrektomi','Korneal cross-linking'],doctors:[{s:'Göz hastalıkları başkanı'},{s:'Retina cerrahı'}]}},
3:{en:{desc:'Full smile restoration: All-on-4 implants, E-max veneers, pediatric dentistry in English.',info:'Prices include lab work and 5-year implant warranty. Hotel transfer included.',procedures:['All-on-4 / All-on-6','E-max and zirconia veneers','Microscope dentistry','Straumann implants'],doctors:[{s:'Implantologist, 15 years'},{s:'Prosthodontist'}]},tr:{desc:'Tam gülüş restorasyonu: All-on-4 implant, E-max veneer, İngilizce çocuk diş hekimliği.',info:'Fiyatlara laboratuvar ve 5 yıllık implant garantisi dahil. Otel transferi dahil.',procedures:['All-on-4 / All-on-6','E-max ve zirkonyum veneer','Mikroskoplu diş hekimliği','Straumann implantları'],doctors:[{s:'İmplantolog, 15 yıl'},{s:'Protetik diş hekimi'}]}},
4:{en:{desc:'Premium plastic surgery: rhinoplasty, breast augmentation, blepharoplasty. Suite rooms and VIP service.',info:'ISO 9001. Surgery in operating theater with anesthesiologist, 5-day in-clinic recovery.',procedures:['Rhinoplasty (closed/open)','Mentor breast augmentation','Blepharoplasty','Abdominoplasty'],doctors:[{s:'Plastic surgeon'},{s:'Cosmetologist'}]},tr:{desc:'Premium plastik cerrahi: rinoplasti, meme büyütme, blefaroplasti. Suit odalar ve VIP hizmet.',info:'ISO 9001. Anestezili ameliyathane, klinikte 5 gün iyileşme.',procedures:['Rinoplasti (kapalı/açık)','Mentor meme büyütme','Blefaroplasti','Abdominoplasti'],doctors:[{s:'Plastik cerrah'},{s:'Kozmetolog'}]}},
5:{en:{desc:'Up to 5000 grafts with FUE Sapphire method. Own lab, "full head" results like top celebrities.',info:'Turnkey package: surgery + 4* hotel + transfers + medications. 2-year result warranty.',procedures:['FUE Sapphire (up to 5000 grafts)','DHI chip implantation','Beard transplant','PRP plasma therapy'],doctors:[{s:'Trichologist-surgeon, 12 years'},{s:'DHI specialist'}]},tr:{desc:'FUE Sapphire yöntemiyle 5000 greft\'e kadar. Kendi laboratuvarı, ünlüler gibi "tam saç" sonucu.',info:'Anahtar teslim paket: ameliyat + 4* otel + transferler + ilaçlar. 2 yıl sonuç garantisi.',procedures:['FUE Sapphire (5000 greft\'e kadar)','DHI çip implantasyonu','Sakal ekimi','PRP plazma tedavisi'],doctors:[{s:'Trikolog-cerrah, 12 yıl'},{s:'DHI uzmanı'}]}},
6:{en:{desc:'Network of 6 clinics. 3D implant planning, same-day CAD/CAM ceramics.',info:'JCI + ISO. Exact estimate before you fly, 10-year implant warranty, dentist on call after return.',procedures:['Straumann All-on-4','Ceramic veneers','Dental implants','Damon orthodontics'],doctors:[{s:'Chief implantologist'},{s:'Cosmetic dentist'}]},tr:{desc:'6 klinikten oluşan ağ. 3D implant planlaması, aynı gün CAD/CAM seramik.',info:'JCI + ISO. Uçmadan önce net fiyat, 10 yıl implant garantisi, dönüşte diş hekimi desteği.',procedures:['Straumann All-on-4','Seramik veneerler','Diş implantları','Damon ortodonti'],doctors:[{s:'Baş implantolog'},{s:'Estetik diş hekimi'}]}},
7:{en:{desc:'IVF with ICSI, embryo PGT screening, programs for 40+. Own cryobank and embryology lab.',info:'ESHRE-certified lab. Programs for patients over 40 — higher success via PGT.',procedures:['IVF + ICSI','PGT genetic screening','Egg donation','Embryo cryopreservation'],doctors:[{s:'Reproductologist, 25 years'},{s:'Embryologist'}]},tr:{desc:'ICSI ile tüp bebek, embriyo PGT taraması, 40+ programları. Kendi kriyobank ve embriyoloji laboratuvarı.',info:'ESHRE sertifikalı laboratuvar. 40 yaş üstü hastalar için PGT ile yüksek başarı.',procedures:['Tüp bebek + ICSI','PGT genetik tarama','Yumurta bağışı','Embriyo dondurma'],doctors:[{s:'Reprodüktolog, 25 yıl'},{s:'Embriyolog'}]}},
8:{en:{desc:'Knee/hip replacement, minimally invasive spine surgery, 14-day rehabilitation.',info:'JCI accreditation. Zimmer/Stryker implants with lifetime warranty, rehabilitation specialist on team.',procedures:['Joint replacement','Microdiscectomy','Arthroscopy','PRP therapy'],doctors:[{s:'Orthopedic traumatologist'},{s:'Neurosurgeon'}]},tr:{desc:'Diz/kalça protezi, minimal invaziv omurga ameliyatı, 14 gün rehabilitasyon.',info:'JCI akreditasyonu. Ömür boyu garantili Zimmer/Stryker protezleri, ekipte rehabilitasyon uzmanı.',procedures:['Eklem protezi','Mikrodiskektomi','Artroskopi','PRP tedavisi'],doctors:[{s:'Ortopedi-travmatolog'},{s:'Nöroşirürjen'}]}},
9:{en:{desc:'National cardiac center. CABG, TAVI, stenting — no queues, in Russian, close to home.',info:'JCI accreditation. International-level operating theater, single rooms, catering.',procedures:['CABG (on-pump/off-pump)','TAVI valve','Coronary stenting','Pacemakers'],doctors:[{s:'Cardiac surgeon, 22 years'},{s:'Interventional cardiologist'}]},tr:{desc:'Ulusal kalp merkezi. By-pass, TAVI, stent — kuyruk yok, Rusça, evinize yakın.',info:'JCI akreditasyonu. Uluslararası ameliyathane, tek kişilik odalar, catering.',procedures:['By-pass (on-pump/off-pump)','TAVI kapak','Koroner stent','Kalp pili'],doctors:[{s:'Kalp cerrahı, 22 yıl'},{s:'Girişimsel kardiyolog'}]}},
10:{en:{desc:'Private cancer center with PET-CT, targeted and immunotherapy. ASCO protocols, personal oncologist.',info:'Prices for original drugs and biosimilars — you choose. Tumor board case review.',procedures:['PET-CT diagnostics','Immunotherapy','Targeted therapy','Day-hospital chemotherapy'],doctors:[{s:'Oncologist, PhD'},{s:'Radiotherapist'}]},tr:{desc:'PET-CT, hedefe yönelik ve immünoterapi ile özel kanser merkezi. ASCO protokolleri, kişisel onkolog.',info:'Orijinal ilaç ve biyobenzer fiyatları — siz seçin. Tümör kurulu değerlendirmesi.',procedures:['PET-CT tanı','İmmünoterapi','Hedefe yönelik tedavi','Günlük kemoterapi'],doctors:[{s:'Onkolog, PhD'},{s:'Radyoterapi uzmanı'}]}},
11:{en:{desc:'Turnkey implants, digital smile design, pediatric dentistry. Prices 3x lower than Europe.',info:'Free exam and 3D scan as a gift when booking online.',procedures:['All-on-4','Digital smile design','Veneers','Microscope dentistry'],doctors:[{s:'Implantologist'},{s:'Pediatric dentist'}]},tr:{desc:'Anahtar teslim implant, dijital gülüş tasarımı, çocuk diş hekimliği. Avrupa\'dan 3 kat ucuz.',info:'Online rezervasyonda ücretsiz muayene ve 3D tarama hediye.',procedures:['All-on-4','Dijital gülüş tasarımı','Veneerler','Mikroskoplu diş hekimliği'],doctors:[{s:'İmplantolog'},{s:'Çocuk diş hekimi'}]}},
12:{en:{desc:'Spine and joints: replacement, minimally invasive surgery, rehabilitation with a kinesiotherapist.',info:'Zimmer/Stryker implants, 5-day hospital stay, optional rehabilitation at Borovoe sanatorium.',procedures:['Hip replacement','Spine decompression','Arthroscopy','Kinesiotherapy'],doctors:[{s:'Orthopedic surgeon'},{s:'Rehabilitation specialist'}]},tr:{desc:'Omurga ve eklemler: protez, minimal invaziv ameliyat, kinezyoterapist ile rehabilitasyon.',info:'Zimmer/Stryker protezler, 5 gün yatarak tedavi, isteğe bağlı Borovoye sanatoryum rehabilitasyonu.',procedures:['Kalça protezi','Omurga dekompresyonu','Artroskopi','Kinezyoterapi'],doctors:[{s:'Ortopedi cerrahı'},{s:'Rehabilitasyon uzmanı'}]}},
13:{en:{desc:'Public-private ophthalmic surgery center. Phacoemulsification and laser surgery — 4x cheaper than Europe.',info:'Alcon/Zeiss equipment. Stay at a hotel 5 minutes away, Russian-speaking coordinator.',procedures:['Femto-LASIK','Phacoemulsification','Glaucoma treatment','Pediatric ophthalmology'],doctors:[{s:'Head of ophthalmology'},{s:'Glaucoma surgeon'}]},tr:{desc:'Karma kamu-özel göz ameliyatı merkezi. Fakoemülsifikasyon ve lazer ameliyatları — Avrupa\'dan 4 kat ucuz.',info:'Alcon/Zeiss ekipman. 5 dakika mesafede otel, Rusça konuşan koordinatör.',procedures:['Femto-LASIK','Fakoemülsifikasyon','Glokom tedavisi','Çocuk göz hastalıkları'],doctors:[{s:'Göz hastalıkları başkanı'},{s:'Glokom cerrahı'}]}},
14:{en:{desc:'Full dentistry spectrum: implants, veneers, Invisalign aligners. Own dental lab.',info:'Turnkey prices including lab and 7-year warranty. Fly for 7–10 days — get everything done.',procedures:['Nobel Biocare implants','Veneers','Invisalign aligners','Full dentures'],doctors:[{s:'Chief physician'},{s:'Prosthodontist'}]},tr:{desc:'Tam diş hekimliği yelpazesi: implant, veneer, Invisalign plaklar. Kendi diş laboratuvarı.',info:'Laboratuvar ve 7 yıl garanti dahil anahtar teslim fiyatlar. 7–10 gün yeter.',procedures:['Nobel Biocare implantları','Veneerler','Invisalign plaklar','Tam protez'],doctors:[{s:'Başhekim'},{s:'Protetik diş hekimi'}]}},
15:{en:{desc:'Plastic surgery in Southern Vietnam: rhinoplasty, blepharoplasty, contouring. 7-day hotel package.',info:'JCI-partner international standard. 5* hotel recovery with 24/7 nurse.',procedures:['Rhinoplasty','Blepharoplasty','Contour plastic','Liposuction'],doctors:[{s:'Plastic surgeon'},{s:'Cosmetologist-dermatologist'}]},tr:{desc:'Güney Vietnam\'da plastik cerrahi: rinoplasti, blefaroplasti, kontur. 7 günlük otel paketi.',info:'JCI partner uluslararası standart. 7/24 hemşireli 5* otel iyileşmesi.',procedures:['Rinoplasti','Blefaroplasti','Kontur plastik','Liposuction'],doctors:[{s:'Plastik cerrah'},{s:'Kozmetolog-dermatolog'}]}},
16:{en:{desc:'Apollo network — 70+ cancer centers. NCCN protocols, immunotherapy, own Novalis radiotherapy.',info:'JCI accreditation. Prices 4–6x lower than the US with the same equipment and protocols.',procedures:['Chemotherapy','Immunotherapy (Keytruda etc.)','Novalis Tx radiotherapy','CyberKnife'],doctors:[{s:'Oncologist, AIIMS + MD Anderson'},{s:'Radiotherapist'}]},tr:{desc:'Apollo ağı — 70+ kanser merkezi. NCCN protokolleri, immünoterapi, kendi Novalis radyoterapisi.',info:'JCI akreditasyonu. Aynı ekipman ve protokollerle ABD\'den 4–6 kat ucuz.',procedures:['Kemoterapi','İmmünoterapi (Keytruda vb.)','Novalis Tx radyoterapi','Siber bıçak'],doctors:[{s:'Onkolog, AIIMS + MD Anderson'},{s:'Radyoterapi uzmanı'}]}},
17:{en:{desc:'#1 cardiology in India. CABG, TAVI, coronary angioplasty — 40,000+ surgeries per year.',info:'JCI + NABH. 5* rooms, medical tourism department with Russian-speaking service.',procedures:['CABG','TAVI','Angioplasty with stents','Electrophysiology'],doctors:[{s:'Cardiac surgeon, 30+ years'},{s:'Interventional cardiologist'}]},tr:{desc:'Hindistan\'ın 1 numaralı kardiyolojisi. By-pass, TAVI, koroner anjiyoplasti — yılda 40.000+ ameliyat.',info:'JCI + NABH. 5* odalar, Rusça hizmetli tıbbi turizm departmanı.',procedures:['By-pass','TAVI','Stentli anjiyoplasti','Elektrofizyoloji'],doctors:[{s:'Kalp cerrahı, 30+ yıl'},{s:'Girişimsel kardiyolog'}]}},
18:{en:{desc:'Joint replacement with Stryker/Zimmer, robotic surgery, 10-day rehabilitation.',info:'Implants with lifetime warranty. Prices 20–30% below Turkey with comparable quality.',procedures:['Total knee/hip replacement','Robotic surgery','Arthroscopy','Revision surgery'],doctors:[{s:'Orthopedic surgeon, India\'s leading'},{s:'Rehabilitation specialist'}]},tr:{desc:'Stryker/Zimmer eklem protezi, robotik cerrahi, 10 gün rehabilitasyon.',info:'Ömür boyu garantili protezler. Türkiye\'den %20–30 ucuz, benzer kalite.',procedures:['Total diz/kalça protezi','Robotik cerrahi','Artroskopi','Revizyon cerrahisi'],doctors:[{s:'Ortopedi cerrahı, Hindistan lideri'},{s:'Rehabilitasyon uzmanı'}]}},
19:{en:{desc:'World-class IVF: ICSI, PGT-A, embryoscope. One of Asia\'s highest success rates.',info:'ICMR accreditation. "IVF + diagnostics" programs for a 10-day stay.',procedures:['IVF + ICSI','PGT-A screening','Egg donation','Embryo freezing'],doctors:[{s:'Reproductologist, 20 years'},{s:'Embryologist'}]},tr:{desc:'Dünya standartlarında tüp bebek: ICSI, PGT-A, embriyoskop. Asya\'nın en yüksek başarı oranlarından.',info:'ICMR akreditasyonu. 10 günlük konaklamayla "tüp bebek + tanı" programları.',procedures:['Tüp bebek + ICSI','PGT-A tarama','Yumurta bağışı','Embriyo dondurma'],doctors:[{s:'Reprodüktolog, 20 yıl'},{s:'Embriyolog'}]}},
};

/* localized clinic text helpers */
function clinicText(c, field) {
  if (LANG === 'ru') return c[field];
  const loc = CLINIC_L10N[c.id]?.[LANG];
  if (!loc) return c[field];
  if (field === 'details') {
    return { procedures: loc.procedures, info: loc.info, doctors: loc.doctors.map((d,i)=>({n:c.details.doctors[i]?.n||'', s:d.s})) };
  }
  return loc[field] ?? c[field];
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
