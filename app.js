/* ═══════════ HELPERS ═══════════ */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const svc = id => SERVICES.find(s => s.id === id);
const ctry = id => COUNTRIES.find(c => c.id === id);
const flag = id => ctry(id)?.flag || '🏳️';
const ctryName = id => ctry(id)?.name || id;
const clinicsBy = (serviceId, countryId) => CLINICS.filter(c =>
  (!serviceId || c.service === serviceId) && (!countryId || c.country === countryId));

/* ═══════════ SMOOTH SCROLL (Lenis) ═══════════ */
let lenis = null;
if (window.Lenis) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  // якорные ссылки через Lenis
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1 && $(id)) {
      e.preventDefault();
      lenis.scrollTo(id, { offset: -70 });
    }
  }));
}

/* ═══════════ REVEAL ON SCROLL ═══════════ */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
}), { threshold: .12 });
const observeReveals = () => $$('.reveal:not(.visible), .clinic-card, .service-card, .country-card, .step')
  .forEach(el => { el.classList.add('reveal'); io.observe(el); });

/* ═══════════ COUNTERS ═══════════ */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, target = +el.dataset.count, t0 = performance.now();
  const tick = t => {
    const p = Math.min((t - t0) / 1400, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick); cio.unobserve(el);
}), { threshold: .6 });
$$('[data-count]').forEach(el => cio.observe(el));

/* ═══════════ THEME SWITCH ═══════════ */
$$('[data-theme-btn]').forEach(btn => btn.addEventListener('click', () => {
  document.documentElement.dataset.theme = btn.dataset.themeBtn;
  $$('.theme-switch button').forEach(b => b.classList.toggle('active', b === btn));
}));

/* ═══════════ RENDER: COUNTRIES ═══════════ */
function renderCountries() {
  $('#countries-grid').innerHTML = COUNTRIES.map(c => {
    const n = CLINICS.filter(x => x.country === c.id).length;
    const ns = SERVICES.filter(s => c.services.includes(s.id)).length;
    return `<div class="country-card" data-country="${c.id}">
      <div class="count">${n} клиник</div>
      <div class="flag">${c.flag}</div>
      <h3>${c.name}</h3>
      <p>${ns} медицинских направлений</p>
    </div>`;
  }).join('');
  $$('.country-card').forEach(card => card.addEventListener('click', () => openCountry(card.dataset.country)));
}

/* ═══════════ RENDER: SERVICES ═══════════ */
function renderServices() {
  $('#services-grid').innerHTML = SERVICES.map(s => {
    const n = CLINICS.filter(c => c.service === s.id).length;
    return `<div class="service-card" data-service="${s.id}">
      <div class="save-badge">${s.save}</div>
      <div class="icon">${s.icon}</div>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
      <div class="price-range">${n} клиник · от $1 500</div>
    </div>`;
  }).join('');
  $$('.service-card').forEach(card => card.addEventListener('click', () => {
    filterClinics(card.dataset.service);
    lenis?.scrollTo('#clinics');
  }));
}

/* ═══════════ COUNTRY DETAIL ═══════════ */
let activeCountryService = null;
function openCountry(id) {
  const c = ctry(id); if (!c) return;
  activeCountryService = null;
  $('#country-detail').classList.remove('hidden');
  $('#country-detail-title').textContent = `${c.flag} ${c.name}`;
  $('#country-detail-sub').textContent = c.desc;
  const chips = c.services.map(sid => {
    const s = svc(sid);
    return `<button class="chip" data-sid="${sid}">${s.icon} ${s.name}</button>`;
  }).join('');
  $('#country-detail-body').innerHTML = `<div class="service-chips">${chips}</div><div class="clinics-grid" id="country-clinics"></div>`;
  $$('#country-detail-body .chip').forEach(ch => ch.addEventListener('click', () => {
    $$('#country-detail-body .chip').forEach(x => x.classList.remove('active'));
    ch.classList.add('active');
    renderCountryClinics(id, ch.dataset.sid);
  }));
  renderCountryClinics(id, c.services[0]);
  $$('#country-detail-body .chip')[0]?.classList.add('active');
  lenis?.scrollTo('#country-detail') ?? $('#country-detail').scrollIntoView({ behavior:'smooth' });
}
function renderCountryClinics(countryId, serviceId) {
  const list = clinicsBy(serviceId, countryId);
  $('#country-clinics').innerHTML = list.map(clinicCard).join('');
  bindClinicCards('#country-clinics');
}

/* ═══════════ CLINICS CATALOG ═══════════ */
let activeService = null, activeCountry = null;
function clinicCard(c) {
  const s = svc(c.service);
  return `<div class="clinic-card" data-id="${c.id}">
    <div class="clinic-img"><img src="${c.img}" alt="${c.name}" loading="lazy">
      <span class="price-tag">${c.price}</span><span class="rating">★ ${c.rating}</span></div>
    <div class="clinic-body">
      <h3>${c.name}</h3>
      <div class="clinic-loc">📍 ${flag(c.country)} ${c.city}, ${ctryName(c.country)}</div>
      <div class="clinic-tags"><span class="tag">${s.icon} ${s.name}</span><span class="tag">JCI</span></div>
      <div class="clinic-foot"><span class="clinic-price">пакет <b>${c.price}</b></span><span class="clinic-more">Подробнее →</span></div>
    </div></div>`;
}
function renderFilters() {
  const services = `<button class="filter-btn ${!activeService?'active':''}" data-f="service:" data-v="">Все услуги</button>` +
    SERVICES.map(s => `<button class="filter-btn ${activeService===s.id?'active':''}" data-f="service" data-v="${s.id}">${s.icon} ${s.name}</button>`).join('');
  const countries = `<button class="filter-btn ${!activeCountry?'active':''}" data-f="country" data-v="">Все страны</button>` +
    COUNTRIES.map(c => `<button class="filter-btn ${activeCountry===c.id?'active':''}" data-f="country" data-v="${c.id}">${c.flag} ${c.name}</button>`).join('');
  $('#clinic-filters').innerHTML =
    `<div style="width:100%;text-align:center;color:var(--muted);font-size:.8rem;font-weight:700;letter-spacing:.15em;text-transform:uppercase;margin-bottom:6px">Услуга</div>` +
    services +
    `<div style="width:100%;text-align:center;color:var(--muted);font-size:.8rem;font-weight:700;letter-spacing:.15em;text-transform:uppercase;margin:14px 0 6px">Страна</div>` +
    countries;
  $$('#clinic-filters .filter-btn').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.f === 'service') activeService = b.dataset.v || null;
    else activeCountry = b.dataset.v || null;
    renderFilters(); renderClinics();
  }));
}
function renderClinics() {
  const list = clinicsBy(activeService, activeCountry);
  $('#clinics-grid').innerHTML = list.length
    ? list.map(clinicCard).join('')
    : `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px">Нет клиник по выбранным фильтрам — попробуйте изменить.</p>`;
  bindClinicCards('#clinics-grid');
}
function bindClinicCards(sel) {
  $$(sel + ' .clinic-card').forEach(card =>
    card.addEventListener('click', () => openClinic(+card.dataset.id)));
}
function filterClinics(serviceId) {
  activeService = serviceId; activeCountry = null;
  renderFilters(); renderClinics();
}

/* ═══════════ CLINIC MODAL ═══════════ */
function openClinic(id) {
  const c = CLINICS.find(x => x.id === id); if (!c) return;
  const s = svc(c.service);
  const d = c.details;
  $('#modal-body').innerHTML = `
    <div class="modal-hero"><img src="${c.img}"><span class="modal-price">${c.price} · ★ ${c.rating}</span></div>
    <div class="modal-body">
      <h2>${c.name}</h2>
      <div class="modal-loc">📍 ${flag(c.country)} ${c.city}, ${ctryName(c.country)} · ${s.icon} ${s.name}</div>
      <div class="modal-section"><h4>О клинике</h4><p>${c.desc}</p></div>
      <div class="modal-section"><h4>Процедуры и программы</h4>
        <ul>${d.procedures.map(p => `<li>${p}</li>`).join('')}</ul></div>
      <div class="modal-section"><h4>Врачи</h4>
        <div class="doctors">${d.doctors.map(dr =>
          `<div class="doctor"><div class="av">${dr.n.split(' ').map(w=>w[0]).slice(-2).join('')}</div><div><b>${dr.n}</b><span>${dr.s}</span></div></div>`).join('')}</div></div>
      <div class="modal-section"><h4>Что включено</h4><p>${d.info}</p></div>
      <div class="modal-cta">
        <button class="btn btn-primary" onclick="document.getElementById('booking').scrollIntoView({behavior:'smooth'})">Записаться в клинику</button>
        <button class="btn btn-ghost" id="modal-ask-ai">Спросить ИИ об этой клинике</button>
      </div>
    </div>`;
  $('#modal-ask-ai').addEventListener('click', () => {
    closeModal(); openChat();
    sendChat(`Расскажи подробнее про ${c.name} (${s.name} в ${c.city})`);
  });
  $('#clinic-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  $('#clinic-modal').classList.remove('open');
  document.body.style.overflow = '';
}
$('#modal-close').addEventListener('click', closeModal);
$('#clinic-modal').addEventListener('click', e => { if (e.target.id === 'clinic-modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeChat(); } });

/* ═══════════ AI CHAT ASSISTANT ═══════════ */
const chat = { open:false };
const SYNONYMS = {
  'рак': 'oncology', 'онколог': 'oncology', 'химиотерап': 'oncology', 'опухол': 'oncology', 'лечени рака': 'oncology', 'лечение рака': 'oncology',
  'волос': 'hair', 'лысин': 'hair', 'трансплантац': 'hair', 'бород': 'hair', 'fue': 'hair',
  'зуб': 'dental', 'стоматолог': 'dental', 'имплант': 'dental', 'винир': 'dental', 'чистк': 'dental',
  'глаз': 'ophthalmology', 'зрени': 'ophthalmology', 'катаракт': 'ophthalmology', 'lasik': 'ophthalmology',
  'эко': 'ivf', 'беременн': 'ivf', 'репродукт': 'ivf', 'детей': 'ivf', 'экстракорпорал': 'ivf',
  'пластик': 'plastic', 'ринопластик': 'plastic', 'груд': 'plastic', 'косметолог': 'plastic', 'лицо': 'plastic',
  'сердц': 'cardiology', 'кардио': 'cardiology', 'шунтирован': 'cardiology', 'стент': 'cardiology',
  'сустав': 'orthopedics', 'колен': 'orthopedics', 'тазобедренн': 'orthopedics', 'позвоночник': 'orthopedics', 'артроскоп': 'orthopedics',
};
const COUNTRY_WORDS = {
  'египет': 'egypt', 'egypt': 'egypt', 'каир': 'egypt', 'хургада': 'egypt',
  'турци': 'turkey', 'turkey': 'turkey', 'стамбул': 'turkey', 'анталья': 'turkey',
  'казахстан': 'kazakhstan', 'казах': 'kazakhstan', 'алматы': 'kazakhstan', 'астана': 'kazakhstan',
  'вьетнам': 'vietnam', 'viet': 'vietnam', 'ханой': 'vietnam', 'хошимин': 'vietnam',
  'индия': 'india', 'india': 'india', 'дели': 'india', 'мумбаи': 'india', 'бангалор': 'india',
};

function parseQuery(text) {
  const t = text.toLowerCase();
  let serviceId = null, countryId = null;
  for (const [word, sid] of Object.entries(SYNONYMS)) {
    if (t.includes(word)) { serviceId = sid; break; }
  }
  for (const [word, cid] of Object.entries(COUNTRY_WORDS)) {
    if (t.includes(word)) { countryId = cid; break; }
  }
  return { serviceId, countryId };
}

function addMsg(html, cls = 'bot') {
  const box = $('#chat-messages');
  const div = document.createElement('div');
  div.className = `msg ${cls}`;
  div.innerHTML = html;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
  return div;
}
function addTyping() {
  const box = $('#chat-messages');
  const div = document.createElement('div');
  div.className = 'msg bot typing'; div.id = 'typing-ind';
  div.innerHTML = '<i></i><i></i><i></i>';
  box.appendChild(div); box.scrollTop = box.scrollHeight;
}
function removeTyping() { $('#typing-ind')?.remove(); }

function clinicsMsg(list, headerText) {
  const div = document.createElement('div');
  div.className = 'msg clinics';
  div.innerHTML = `<div style="margin-bottom:10px;font-weight:700">${headerText}</div>` +
    list.map(c => {
      const s = svc(c.service);
      return `<div class="mini-card" data-id="${c.id}">
        <img src="${c.img}" alt=""><div>
        <b>${c.name}</b>
        <span>📍 ${flag(c.country)} ${c.city}, ${ctryName(c.country)} · ${s.icon} ${s.name}</span><br>
        <span class="p">${c.price} · ★ ${c.rating}</span>
      </div></div>`;
    }).join('') + `<div style="font-size:.78rem;color:var(--muted)">Нажмите на клинику для подробностей 👆</div>`;
  $('#chat-messages').appendChild(div);
  $('#chat-messages').scrollTop = $('#chat-messages').scrollHeight;
  div.querySelectorAll('.mini-card').forEach(mc =>
    mc.addEventListener('click', () => openClinic(+mc.dataset.id)));
}

function aiReply(text) {
  const { serviceId, countryId } = parseQuery(text);
  const t = text.toLowerCase();

  // просьба о конкретной клинике
  const byName = CLINICS.find(c => t.includes(c.name.toLowerCase().split(' ')[0].toLowerCase()) ||
    c.name.toLowerCase().split(' ').some(w => w.length > 5 && t.includes(w.toLowerCase())));
  if (byName && !serviceId) {
    const s = svc(byName.service);
    addMsg(`Вот что я знаю про <b>${byName.name}</b> (${flag(byName.country)} ${byName.city}):<br><br>
      ${byName.desc}<br><br>
      💰 Пакет: <b>${byName.price}</b> · ★ ${byName.rating}/5<br>
      🔬 Направление: ${s.icon} ${s.name}<br><br>
      Нажмите на карточку ниже для полного описания процедур и врачей:`);
    clinicsMsg([byName], '');
    return;
  }

  if (serviceId) {
    const s = svc(serviceId);
    const list = clinicsBy(serviceId, countryId).slice(0, 6);
    if (list.length) {
      const where = countryId ? ` в ${ctryName(countryId)}` : '';
      addMsg(`Отличный запрос! По направлению <b>«${s.name}»${where}</b> у меня есть ${list.length} проверенных клиник. Вот лучшие варианты — сравните цены и нажмите для деталей:`);
      clinicsMsg(list, `🏥 ${s.icon} ${s.name} — найдено ${list.length}`);
      return;
    }
    const anyWhere = clinicsBy(serviceId, null);
    if (anyWhere.length) {
      addMsg(`В ${countryId ? ctryName(countryId) : 'выбранной стране'} нет клиник по «${s.name}», но есть в других странах:`);
      clinicsMsg(anyWhere.slice(0, 4), `✈️ ${s.name} в других странах`);
      return;
    }
  }
  if (countryId) {
    const c = ctry(countryId);
    const list = clinicsBy(null, countryId).slice(0, 6);
    addMsg(`🇭 ${c.flag} <b>${c.name}</b> — отличное направление! Вот клиники и направления, доступные там:`);
    clinicsMsg(list, `📋 Все клиники в ${c.name}`);
    return;
  }
  // общий ответ
  addMsg(`Привет! Я <b>MedAI</b> — помогу подобрать клинику за рубежом дешевле, но не хуже. 😊<br><br>
    Напишите, что хотите вылечить: например <i>«лечение зубов в Турции»</i>, <i>«пересадка волос»</i>, <i>«лечение рака в Индии»</i>.<br><br>
    Или спросите про конкретную страну.`);
}

function sendChat(text) {
  if (!text.trim()) return;
  addMsg(esc(text), 'user');
  addTyping();
  setTimeout(() => { removeTyping(); aiReply(text); }, 700 + Math.random() * 500);
}

function openChat() { chat.open = true; $('#chat-panel').classList.add('open'); $('#chat-input').focus(); }
function closeChat() { chat.open = false; $('#chat-panel').classList.remove('open'); }
$('#chat-fab').addEventListener('click', () => chat.open ? closeChat() : openChat());
$('#hero-chat-btn').addEventListener('click', e => { e.preventDefault(); openChat(); });
$('#chat-close').addEventListener('click', closeChat);
$('#chat-form').addEventListener('submit', e => {
  e.preventDefault();
  const inp = $('#chat-input');
  sendChat(inp.value); inp.value = '';
});
$('#chat-quick').innerHTML = [
  '🦷 Лечение зубов в Турции',
  '💇 Пересадка волос',
  '🎗️ Лечение рака в Индии',
  '👁️ Зрение во Вьетнаме',
  '❤️ Кардиология в Казахстане',
  '🇪🇬 Что есть в Египте?'
].map(q => `<button type="button">${q}</button>`).join('');
$$('#chat-quick button').forEach(b => b.addEventListener('click', () => sendChat(b.textContent)));

/* ═══════════ BOOKING FORM ═══════════ */
function initBookingForm() {
  $('#booking-service').innerHTML = '<option value="">Выберите услугу…</option>' +
    SERVICES.map(s => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('');
  $('#booking-country').innerHTML = '<option value="">Страна (неважно)</option>' +
    COUNTRIES.map(c => `<option value="${c.id}">${c.flag} ${c.name}</option>`).join('');
  $('#booking-form').addEventListener('submit', e => {
    e.preventDefault();
    $('#form-note').textContent = '✓ Заявка отправлена! Менеджер свяжется с вами в течение часа.';
    e.target.reset();
  });
}

/* ═══════════ INIT ═══════════ */
renderCountries();
renderServices();
renderFilters();
renderClinics();
initBookingForm();
observeReveals();
