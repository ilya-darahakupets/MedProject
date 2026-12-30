/* ═══════════ HELPERS ═══════════ */
(() => {
const WI = window.WM_I18N || {};
const { t, tFill, svcL, ctrL, cityL, clinicText, SYNONYMS, COUNTRY_WORDS } = WI;
let LANG = WI.getLang ? WI.getLang() : 'ru';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const svc = id => SERVICES.find(s => s.id === id);
const ctry = id => COUNTRIES.find(c => c.id === id);
const svcName = s => svcL(s, 'name');
const svcDesc = s => svcL(s, 'desc');
const svcSave = s => svcL(s, 'save');
const ctrName = c => ctrL(c, 'name');
const ctrDesc = c => ctrL(c, 'desc');
const flag = id => ctry(id)?.flag || '🏳️';
const ctryName = id => { const c = ctry(id); return c ? ctrName(c) : id; };
const priceOf = c => {
  if (!c.price) return t('clinics.priceOnRequest');
  return LANG === 'tr' ? c.price + "'den başlayan" : t('clinics.from') + ' ' + c.price;
};
const clinicsBy = (serviceId, countryId, priceBucket) => CLINICS.filter(c =>
  (!serviceId || c.service === serviceId) && (!countryId || c.country === countryId) &&
  (!priceBucket || priceBucketOf(c) === priceBucket));
const priceBucketOf = c => {
  if (!c.price) return 'request';
  const n = priceNum(c);
  if (n == null) return 'request';
  return n < 5000 ? 'low' : n <= 10000 ? 'mid' : 'high';
};

/* ═══════════ SMOOTH SCROLL (Lenis) ═══════════ */
let lenis = null;
if (window.Lenis && window.ResizeObserver) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id.length > 1 && $(id)) {
      e.preventDefault();
      lenis.scrollTo(id, { offset: -70 });
    }
  }));
}

/* ═══════════ REVEAL ON SCROLL ═══════════ */
const hasIO = 'IntersectionObserver' in window;
const io = hasIO ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
}), { threshold: .12 }) : null;
const observeReveals = () => $$('.reveal:not(.visible), .clinic-card, .service-card, .country-card, .step')
  .forEach(el => {
    if (!io) { el.classList.add('visible'); return; }
    if (!el.classList.contains('reveal')) el.classList.add('reveal');
    io.observe(el);
  });

/* ═══════════ COUNTERS ═══════════ */
const cio = hasIO ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target, target = +el.dataset.count, t0 = performance.now();
  const tick = t => {
    const p = Math.min((t - t0) / 1400, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick); cio.unobserve(el);
}), { threshold: .6 }) : null;
$$('[data-count]').forEach(el => {
  if (!cio) { el.textContent = el.dataset.count; return; }
  cio.observe(el);
});

/* ═══════════ NAV SCROLLED + PARALLAX ═══════════ */
const heroOrbs = $$('.hero-orb');
const heroEl = $('.hero');
addEventListener('scroll', () => {
  $('#nav')?.classList.toggle('scrolled', scrollY > 24);
  if (heroOrbs.length && heroEl) {
    const visible = heroEl.getBoundingClientRect().bottom > 0;
    const y = visible ? scrollY : 0;
    heroOrbs[0].style.transform = `translate3d(0,${y * 0.22}px,0)`;
    heroOrbs[1].style.transform = `translate3d(0,${-y * 0.16}px,0)`;
  }
}, { passive: true });

/* ═══════════ THEME SWITCH ═══════════ */
$$('[data-theme-btn]').forEach(btn => btn.addEventListener('click', () => {
  document.documentElement.dataset.theme = btn.dataset.themeBtn;
  $$('.theme-switch button').forEach(b => b.classList.toggle('active', b === btn));
}));

/* ═══════════ LANGUAGE SWITCH ═══════════ */
function applyStaticI18n() {
  document.documentElement.lang = LANG;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
}
function setLang(l) {
  if (!WI.LANGS?.includes(l)) return;
  LANG = l;
  WI.setLangStore?.(l);
  localStorage.setItem('wm-lang', l);
  const target = l === 'ru' ? '/' : '/' + l + '/';
  if (location.pathname !== target && !location.pathname.startsWith(target)) {
    location.href = target;
    return;
  }
  applyStaticI18n();
  $('#lang-select').value = l;
  renderCountries(); renderServices(); renderFeatured(); renderComparison(); renderFilters(); renderClinics();
  updateCompareBar();
  $('#chat-quick').innerHTML = QUICK[LANG].map(q => `<button type="button">${q}</button>`).join('');
  $$('#chat-quick button').forEach(b => b.addEventListener('click', () => sendChat(b.textContent)));
  if (chat.initialized) {
    $('#chat-messages').innerHTML = '';
    addMsg(t('chat.welcome'));
  }
  closeModal();
}
$('#lang-select').value = LANG;
$('#lang-select').addEventListener('change', e => setLang(e.target.value));

/* ═══════════ RENDER: COUNTRIES ═══════════ */
function renderCountries() {
  $('#countries-grid').innerHTML = COUNTRIES.map(c => {
    const n = CLINICS.filter(x => x.country === c.id).length;
    const ns = SERVICES.filter(s => c.services.includes(s.id)).length;
    return `<div class="country-card" data-country="${c.id}">
      <div class="count">${n} ${t('clinics.count')}</div>
      <div class="flag">${c.flag}</div>
      <h3>${ctrName(c)}</h3>
      <p>${ns} ${LANG === 'ru' ? 'медицинских направлений' : LANG === 'en' ? 'medical directions' : 'tıbbi yön'}</p>
    </div>`;
  }).join('');
  $$('.country-card').forEach(card => card.addEventListener('click', () => openCountry(card.dataset.country)));
}

/* ═══════════ RENDER: SERVICES ═══════════ */
function renderServices() {
  $('#services-grid').innerHTML = SERVICES.map(s => {
    const n = CLINICS.filter(c => c.service === s.id).length;
    if (!n) return '';
    return `<div class="service-card" data-service="${s.id}">
      <div class="save-badge">${svcSave(s)}</div>
      <img class="svc-img" src="${s.img}" alt="${svcName(s)}" loading="lazy">
      <h3>${svcName(s)}</h3>
      <p>${svcDesc(s)}</p>
      <div class="price-range">${n} ${t('clinics.count')}</div>
    </div>`;
  }).join('');
  $$('.service-card').forEach(card => card.addEventListener('click', () => {
    filterClinics(card.dataset.service);
    lenis?.scrollTo('#clinics');
  }));
}

/* ═══════════ FEATURED CLINICS ═══════════ */
const FEATURED_IDS = [2, 13]; // Memorial Şişli (TR, ЭКО) + Medanta (IN, кардиология)
function renderFeatured() {
  const list = FEATURED_IDS.map(id => CLINICS.find(c => c.id === id)).filter(Boolean);
  destroyMiniMaps($('#featured-grid'));
  $('#featured-grid').innerHTML = list.map(c => {
    const s = svc(c.service);
    const d = clinicText(c, 'details');
    return `<div class="featured-card" data-id="${c.id}">
      <div class="featured-img"><img src="${c.img}" alt="${c.name}" loading="lazy">
        <span class="featured-badge">${t('featured.badge')}</span>
        <span class="price-tag">${priceOf(c)}</span></div>
      <div class="featured-body">
        <div class="clinic-loc">📍 ${flag(c.country)} ${cityL(c.city)}, ${ctryName(c.country)}</div>
        <h3>${c.name}</h3>
        <div class="clinic-tags"><span class="tag">${s.icon} ${svcName(s)}</span>${c.acc ? `<span class="tag">${c.acc}</span>` : ''}${c.partner ? `<span class="tag partner-tag">★ ${t('partner.badge')}</span>` : ''}</div>
        <p>${clinicText(c,'desc')}</p>
        <ul class="featured-procs">${d.procedures.slice(0,4).map(p=>`<li>${p}</li>`).join('')}</ul>
        <button class="btn btn-primary featured-btn">${t('clinics.more')}</button>
      </div></div>`;
  }).join('');
  $$('.featured-card').forEach(card =>
    card.addEventListener('click', () => openClinic(+card.dataset.id)));
  staggerAnim('#featured-grid');
  observeMiniMaps();
}

/* ═══════════ PRICE COMPARISON ═══════════ */
const priceNum = c => {
  const m = (c.price || '').match(/(\d[\d\s ]*)/);
  return m ? parseInt(m[1].replace(/\s/g,''), 10) : null;
};
function renderComparison() {
  const minFor = (sid, cid) => {
    const vals = clinicsBy(sid, cid).map(priceNum).filter(Boolean);
    return vals.length ? Math.min(...vals) : null;
  };
  const fmt = n => n == null ? '—' : '$' + n.toLocaleString('en-US').replace(/,/g,' ');
  let html = '<thead><tr><th></th>' +
    COUNTRIES.map(c => `<th><span class="cth-flag">${c.flag}</span>${ctrName(c)}</th>`).join('') +
    '</tr></thead><tbody>';
  SERVICES.forEach(s => {
    html += `<tr><td class="row-head"><span class="row-icon">${s.icon}</span>${svcName(s)}</td>` +
      COUNTRIES.map(c => {
        const v = minFor(s.id, c.id);
        return `<td class="${v != null ? 'has' : ''}">${v != null ? (LANG === 'tr' ? fmt(v) + "'den başlayan" : t('clinics.from') + ' ' + fmt(v)) : '—'}</td>`;
      }).join('') + '</tr>';
  });
  html += '</tbody>';
  $('#compare-table').innerHTML = html;
}

/* ═══════════ COUNTRY DETAIL ═══════════ */
function openCountry(id) {
  const c = ctry(id); if (!c) return;
  $('#country-detail').classList.remove('hidden');
  $('#country-detail-title').textContent = `${c.flag} ${ctrName(c)}`;
  $('#country-detail-sub').textContent = ctrDesc(c);
  const chips = c.services.map(sid => {
    const s = svc(sid);
    return `<button class="chip" data-sid="${sid}">${s.icon} ${svcName(s)}</button>`;
  }).join('');
  $('#country-detail-body').innerHTML = `<div class="service-chips">${chips}</div><div class="clinics-grid" id="country-clinics"></div>`;
  $$('#country-detail-body .chip').forEach(ch => ch.addEventListener('click', () => {
    $$('#country-detail-body .chip').forEach(x => x.classList.remove('active'));
    ch.classList.add('active');
    renderCountryClinics(id, ch.dataset.sid);
  }));
  renderCountryClinics(id, c.services[0]);
  $$('#country-detail-body .chip')[0]?.classList.add('active');
  if (lenis) lenis.scrollTo('#country-detail');
  else $('#country-detail').scrollIntoView({ behavior:'smooth' });
}
function renderCountryClinics(countryId, serviceId) {
  const list = clinicsBy(serviceId, countryId);
  destroyMiniMaps($('#country-clinics'));
  $('#country-clinics').innerHTML = list.map(clinicCard).join('');
  bindClinicCards('#country-clinics');
  staggerAnim('#country-clinics');
  observeMiniMaps();
}

/* ═══════════ CLINICS CATALOG ═══════════ */
let activeService = null, activeCountry = null, activePrice = null;
const cmpSet = new Set();

function clinicCard(c) {
  const s = svc(c.service);
  const d = clinicText(c, 'desc');
  const inCmp = cmpSet.has(c.id);
  return `<div class="clinic-card" data-id="${c.id}">
    <div class="clinic-img"><img src="${c.img}" alt="${c.name}" loading="lazy">
      <button class="cmp-btn ${inCmp?'active':''}" data-cmp="${c.id}" title="${inCmp?t('cmp.remove'):t('cmp.add')}">⇄</button>
      <span class="price-tag">${priceOf(c)}</span></div>
    <div class="clinic-body">
      <h3>${c.name}</h3>
      <div class="clinic-loc">📍 ${flag(c.country)} ${cityL(c.city)}, ${ctryName(c.country)}</div>
      <div class="clinic-tags"><span class="tag">${s.icon} ${svcName(s)}</span>${c.acc ? `<span class="tag">${c.acc}</span>` : ''}${c.partner ? `<span class="tag partner-tag">★ ${t('partner.badge')}</span>` : ''}</div>
      <div class="clinic-foot"><span class="clinic-price">${t('clinics.package')} <b>${priceOf(c)}</b></span><span class="clinic-more">${t('clinics.more')}</span></div>
    </div></div>`;
}
function renderFilters() {
  const svcBtns = SERVICES.map(s =>
    CLINICS.some(c => c.service === s.id)
      ? `<button class="filter-btn ${activeService===s.id?'active':''}" data-f="service" data-v="${s.id}">${s.icon} ${svcName(s)}</button>` : '').join('');
  const ctrBtns = COUNTRIES.map(c =>
    `<button class="filter-btn ${activeCountry===c.id?'active':''}" data-f="country" data-v="${c.id}">${c.flag} ${ctrName(c)}</button>`).join('');
  const priceBtns = [['low','filters.pLow'],['mid','filters.pMid'],['high','filters.pHigh'],['request','filters.pRequest']]
    .map(([v,k]) => `<button class="filter-btn ${activePrice===v?'active':''}" data-f="price" data-v="${v}">${t(k)}</button>`).join('');
  $('#clinic-filters').innerHTML =
    `<div class="filter-label">${t('filters.service')}</div>` +
    `<button class="filter-btn ${!activeService?'active':''}" data-f="service" data-v="">${t('filters.allServices')}</button>` + svcBtns +
    `<div class="filter-label">${t('filters.country')}</div>` +
    `<button class="filter-btn ${!activeCountry?'active':''}" data-f="country" data-v="">${t('filters.allCountries')}</button>` + ctrBtns +
    `<div class="filter-label">${t('filters.price')}</div>` +
    `<button class="filter-btn ${!activePrice?'active':''}" data-f="price" data-v="">${t('filters.allPrices')}</button>` + priceBtns;
  $$('#clinic-filters .filter-btn').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.f === 'service') activeService = b.dataset.v || null;
    else if (b.dataset.f === 'country') activeCountry = b.dataset.v || null;
    else activePrice = b.dataset.v || null;
    renderFilters(); renderClinics();
  }));
}
const staggerAnim = sel =>
  $$(sel + ' .clinic-card, ' + sel + ' .featured-card')
    .forEach((el, i) => { el.style.animationDelay = (i * 45) + 'ms'; });
function renderClinics() {
  const list = clinicsBy(activeService, activeCountry, activePrice);
  destroyMiniMaps($('#clinics-grid'));
  $('#clinics-grid').innerHTML = list.length
    ? list.map(clinicCard).join('')
    : `<p class="clinics-empty">${t('clinics.empty')}</p>`;
  bindClinicCards('#clinics-grid');
  staggerAnim('#clinics-grid');
  observeMiniMaps();
}
function bindClinicCards(sel) {
  $$(sel + ' .clinic-card').forEach(card =>
    card.addEventListener('click', () => openClinic(+card.dataset.id)));
  $$(sel + ' .cmp-btn').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    toggleCmp(+btn.dataset.cmp);
  }));
}

/* ═══════════ CLINIC COMPARISON ═══════════ */
function toggleCmp(id) {
  if (cmpSet.has(id)) cmpSet.delete(id);
  else {
    if (cmpSet.size >= 3) return;
    cmpSet.add(id);
  }
  updateCompareBar();
  $$('.clinic-card .cmp-btn').forEach(b => {
    const on = cmpSet.has(+b.dataset.cmp);
    b.classList.toggle('active', on);
    b.title = on ? t('cmp.remove') : t('cmp.add');
  });
}
function updateCompareBar() {
  const bar = $('#compare-bar');
  bar.classList.toggle('hidden', cmpSet.size === 0);
  $('#compare-count').textContent = tFill('cmp.bar', { n: cmpSet.size });
  $('#compare-open').textContent = t('cmp.open');
  $('#compare-clear').textContent = t('cmp.clear');
}
function openCompare() {
  const list = [...cmpSet].map(id => CLINICS.find(c => c.id === id)).filter(Boolean);
  if (!list.length) return;
  const rows = [
    [t('cmp.price'), c => priceOf(c)],
    [t('cmp.acc'), c => c.acc || '—'],
    [t('cmp.country'), c => flag(c.country) + ' ' + ctryName(c.country)],
    [t('cmp.city'), c => cityL(c.city)],
    [t('cmp.service'), c => { const s = svc(c.service); return s.icon + ' ' + svcName(s); }],
    [t('cmp.procedures'), c => clinicText(c,'details').procedures.slice(0,3).join(' · ')],
    [t('cmp.site'), c => `<a href="${c.site}" target="_blank" rel="noopener" style="color:var(--accent)">↗</a>`],
  ];
  $('#compare-body').innerHTML = `
    <h2 style="font-size:1.4rem;margin-bottom:20px">${t('cmp.title')}</h2>
    <div class="compare-wrap"><table class="cmp-table">
      <thead><tr><th></th>${list.map(c =>
        `<th><div class="cmp-head"><img src="${c.img}" alt="" loading="lazy"><b>${c.name}</b><span>${flag(c.country)} ${cityL(c.city)}</span></div></th>`).join('')}
      </tr></thead>
      <tbody>${rows.map(([label, fn]) =>
        `<tr><td class="row-head">${label}</td>${list.map(c => `<td>${fn(c)}</td>`).join('')}</tr>`).join('')}
        <tr><td class="row-head">${t('cmp.details')}</td>${list.map(c =>
          `<td><button class="btn btn-ghost btn-small cmp-detail" data-id="${c.id}">${t('cmp.details')}</button></td>`).join('')}</tr>
      </tbody></table></div>`;
  $$('.cmp-detail').forEach(b => b.addEventListener('click', () => {
    closeCompare(); openClinic(+b.dataset.id);
  }));
  $('#compare-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCompare() {
  $('#compare-modal').classList.remove('open');
  document.body.style.overflow = '';
}
$('#compare-open').addEventListener('click', openCompare);
$('#compare-clear').addEventListener('click', () => { cmpSet.clear(); updateCompareBar();
  $$('.clinic-card .cmp-btn').forEach(b => b.classList.remove('active')); });
$('#compare-close').addEventListener('click', closeCompare);
$('#compare-modal').addEventListener('click', e => { if (e.target.id === 'compare-modal') closeCompare(); });

/* ═══════════ MINI MAPS (lazy Leaflet per card) ═══════════ */
const miniIO = hasIO ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { initMiniMap(e.target); miniIO.unobserve(e.target); }
}), { rootMargin: '250px' }) : null;
function initMiniMap(el) {
  if (el._map || !window.L) return;
  const [lat, lng] = (el.dataset.geo || '').split(',').map(Number);
  if (!lat || !lng) return;
  const m = L.map(el, {
    zoomControl:false, attributionControl:false, dragging:false,
    scrollWheelZoom:false, doubleClickZoom:false, boxZoom:false,
    keyboard:false, touchZoom:false
  }).setView([lat, lng], 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap', maxZoom: 19
  }).addTo(m);
  L.marker([lat, lng]).addTo(m);
  el._map = m;
  requestAnimationFrame(() => m.invalidateSize());
}
function destroyMiniMaps(root) {
  (root || document).querySelectorAll('.clinic-mini-map').forEach(el => {
    try { el._map?.remove(); } catch (e) {}
    el._map = null; el.innerHTML = '';
  });
}
function observeMiniMaps() {
  $$('.clinic-mini-map').forEach(el => {
    if (el._map) return;
    if (!miniIO) { initMiniMap(el); return; }
    miniIO.observe(el);
  });
}

/* ═══════════ MAP ═══════════ */
let mapInstance = null;
function initMap() {
  if (!window.L || !window.L.map) return;
  mapInstance = L.map('map', { scrollWheelZoom: false, attributionControl: false }).setView([30, 45], 2);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap', maxZoom: 10
  }).addTo(mapInstance);
  CLINICS.forEach(c => {
    if (!c.geo) return;
    const s = svc(c.service);
    const marker = L.marker(c.geo).addTo(mapInstance).bindPopup(`
      <div style="font-family:Inter,sans-serif;min-width:180px">
        <b>${c.name}</b><br>
        <span style="color:#666;font-size:.85rem">${flag(c.country)} ${cityL(c.city)} · ${priceOf(c)}${c.acc ? ' · ' + c.acc : ''}</span><br>
        <span style="font-size:.82rem">${s.icon} ${svcName(s)}</span><br>
        <a href="#" class="map-detail" data-id="${c.id}" style="color:#0071e3;font-weight:600">${t('cmp.details')} →</a>
      </div>`);
    marker.on('popupopen', () => {
      const a = document.querySelector('#map .map-detail');
      a?.addEventListener('click', e => { e.preventDefault(); openClinic(+a.dataset.id); });
    });
  });
  mapInstance.on('click', () => mapInstance.scrollWheelZoom.enable());
  mapInstance.on('mouseout', () => mapInstance.scrollWheelZoom.disable());
}
setTimeout(() => { initMap(); mapInstance?.invalidateSize(); }, 600);
function filterClinics(serviceId) {
  activeService = serviceId; activeCountry = null; activePrice = null;
  renderFilters(); renderClinics();
}

/* ═══════════ CLINIC MODAL ═══════════ */
function openClinic(id) {
  const c = CLINICS.find(x => x.id === id); if (!c) return;
  const s = svc(c.service);
  const desc = clinicText(c, 'desc');
  const d = clinicText(c, 'details');
  destroyMiniMaps($('#clinic-modal'));
  $('#modal-body').innerHTML = `
    <div class="modal-hero"><img src="${c.img}"><span class="modal-price">${priceOf(c)}${c.acc ? ' · ' + c.acc : ''}</span></div>
    <div class="modal-body">
      <h2>${c.name}${c.partner ? ` <span class="partner-tag inline">★ ${t('partner.badge')}</span>` : ''}</h2>
      <div class="modal-loc">📍 ${flag(c.country)} ${cityL(c.city)}, ${ctryName(c.country)} · ${s.icon} ${svcName(s)}</div>
      <div class="modal-loc" style="color:var(--muted);font-size:.85rem">${c.addr}</div>
      <div class="modal-loc" style="font-size:.85rem">📞 ${c.phone} · ✉️ <a href="mailto:${c.email}" style="color:var(--accent)">${c.email}</a></div>
      ${c.geo ? `<div class="clinic-mini-map modal-mini-map" data-geo="${c.geo[0]},${c.geo[1]}"></div>` : ''}
      <div class="modal-section"><h4>${t('modal.about')}</h4><p>${desc}</p></div>
      <div class="modal-section"><h4>${t('modal.procedures')}</h4>
        <ul>${d.procedures.map(p => `<li>${p}</li>`).join('')}</ul></div>
      <div class="modal-section"><h4>${t('modal.included')}</h4><p>${d.info}</p></div>
      <div class="modal-cta">
        <a class="btn btn-ghost" href="${c.site}" target="_blank" rel="noopener">🌐 ${t('modal.site')}</a>
        <button class="btn btn-primary" id="modal-contact">${t('modal.contact')}</button>
        <button class="btn btn-ghost" id="modal-ask-ai">${t('modal.ask')}</button>
      </div>
    </div>`;
  $('#modal-contact').addEventListener('click', () => {
    closeModal(); openChat();
    sendChat(t('chat.bookPrefix') + c.name + ' (' + svcName(s) + ')');
  });
  $('#modal-ask-ai').addEventListener('click', () => {
    closeModal(); openChat();
    sendChat(tFill('chat.clinicInfo', { n: c.name, f: flag(c.country), city: cityL(c.city), d: desc, p: priceOf(c), a: c.acc ? ' · 🏅 ' + c.acc : '', icon: s.icon, s: svcName(s) }));
  });
  $('#clinic-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
  const mm = $('#modal-body .clinic-mini-map');
  if (mm) initMiniMap(mm);
  mapInstance?.closePopup();
  trackView(id, c.name);
}
function trackView(id, name) {
  try {
    fetch('/api/view', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
      body: JSON.stringify({ clinic: id, name, lang: LANG })
    }).catch(() => {});
  } catch (e) {}
}
function closeModal() {
  $('#clinic-modal').classList.remove('open');
  document.body.style.overflow = '';
}
$('#modal-close').addEventListener('click', closeModal);
$('#clinic-modal').addEventListener('click', e => { if (e.target.id === 'clinic-modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeChat(); closeCompare(); } });

/* ═══════════ AI CHAT ═══════════ */
const chat = { open:false, initialized:false };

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
  div.innerHTML = (headerText ? `<div style="margin-bottom:10px;font-weight:600">${headerText}</div>` : '') +
    list.map(c => {
      const s = svc(c.service);
      return `<div class="mini-card" data-id="${c.id}">
        <img src="${c.img}" alt="" loading="lazy"><div>
        <b>${c.name}</b>
        <span>📍 ${flag(c.country)} ${cityL(c.city)}, ${ctryName(c.country)} · ${s.icon} ${svcName(s)}</span><br>
        <span class="p">${priceOf(c)}${c.acc ? ' · ' + c.acc : ''}</span>
      </div></div>`;
    }).join('') + `<div style="font-size:.78rem;color:var(--muted)">${t('chat.tapHint')}</div>`;
  $('#chat-messages').appendChild(div);
  $('#chat-messages').scrollTop = $('#chat-messages').scrollHeight;
  div.querySelectorAll('.mini-card').forEach(mc =>
    mc.addEventListener('click', () => openClinic(+mc.dataset.id)));
}

function countriesLine(list) {
  const byC = {};
  list.forEach(c => { (byC[c.country] = byC[c.country] || []).push(c); });
  return Object.entries(byC)
    .map(([cid, arr]) => `${flag(cid)} ${ctryName(cid)} — ${arr.length}`)
    .join(' · ');
}
function compareMsg(list) {
  const cols = [...list].sort((a, b) => (b.price ? 1 : 0) - (a.price ? 1 : 0)).slice(0, 3);
  if (cols.length < 2) return;
  const div = document.createElement('div');
  div.className = 'msg cmp-mini-msg';
  div.innerHTML = `<div class="cmp-mini-title">${t('chat.compareTitle')}</div>
    <div class="compare-wrap"><table class="cmp-table cmp-mini">
    <thead><tr><th></th>${cols.map(c =>
      `<th class="cmp-mini-head" data-id="${c.id}"><b>${c.name}</b><br><span class="cmp-mini-sub">${flag(c.country)} ${cityL(c.city)}</span></th>`).join('')}
    </tr></thead>
    <tbody>
      <tr><td class="row-head">${t('cmp.price')}</td>${cols.map(c => `<td>${priceOf(c)}</td>`).join('')}</tr>
      <tr><td class="row-head">${t('cmp.acc')}</td>${cols.map(c => `<td>${c.acc || '—'}</td>`).join('')}</tr>
      <tr><td class="row-head">${t('cmp.service')}</td>${cols.map(c => { const s = svc(c.service); return `<td>${s.icon} ${svcName(s)}</td>` }).join('')}</tr>
    </tbody></table></div>`;
  $('#chat-messages').appendChild(div);
  $('#chat-messages').scrollTop = $('#chat-messages').scrollHeight;
  div.querySelectorAll('.cmp-mini-head').forEach(th =>
    th.addEventListener('click', () => openClinic(+th.dataset.id)));
}

function aiReply(text) {
  const { serviceId, countryId } = parseQuery(text);
  const lower = text.toLowerCase();

  const byName = CLINICS.find(c => lower.includes(c.name.toLowerCase()) ||
    c.name.toLowerCase().split(' ').some(w => w.length > 5 && lower.includes(w)));
  if (byName && !serviceId) {
    const s = svc(byName.service);
    const desc = clinicText(byName, 'desc');
    addMsg(tFill('chat.clinicInfo', {
      n: byName.name, f: flag(byName.country), city: cityL(byName.city),
      d: desc, p: priceOf(byName), a: byName.acc ? ' · 🏅 ' + byName.acc : '', icon: s.icon, s: svcName(s)
    }));
    clinicsMsg([byName], '');
    return;
  }

  if (serviceId) {
    const s = svc(serviceId);
    const all = clinicsBy(serviceId, countryId);
    const list = all.slice(0, 6);
    if (list.length) {
      const where = countryId ? tFill('chat.foundIn', { c: ctryName(countryId) }) : '';
      addMsg(tFill('chat.found', { s: svcName(s), w: where, n: all.length }));
      addMsg(tFill('chat.countries', { list: countriesLine(all) }), 'bot countries');
      compareMsg(all);
      clinicsMsg(list, tFill('chat.foundLabel', { s: svcName(s), n: list.length }));
      addMsg(t('chat.disclaimer'), 'bot disc');
      return;
    }
    const anyWhere = clinicsBy(serviceId, null);
    if (anyWhere.length) {
      addMsg(tFill('chat.notHere', { c: ctryName(countryId), s: svcName(s) }));
      compareMsg(anyWhere);
      clinicsMsg(anyWhere.slice(0, 4), tFill('chat.otherCountries', { s: svcName(s) }));
      addMsg(t('chat.disclaimer'), 'bot disc');
      return;
    }
  }
  if (countryId) {
    const c = ctry(countryId);
    const list = clinicsBy(null, countryId).slice(0, 6);
    addMsg(tFill('chat.countryHead', { f: c.flag, c: ctrName(c) }));
    clinicsMsg(list, tFill('chat.allIn', { c: ctrName(c) }));
    addMsg(t('chat.disclaimer'), 'bot disc');
    return;
  }
  addMsg(t('chat.welcome'));
}

const QUICK = {
  ru: ['🦷 Лечение зубов в Турции','💇 Пересадка волос','🎗️ Лечение рака в Индии','👁️ Зрение во Вьетнаме','❤️ Кардиология в Казахстане','🇪🇬 Что есть в Египте?'],
  en: ['🦷 Dental in Turkey','💇 Hair transplant','🎗️ Cancer treatment in India','👁️ Vision in Vietnam','❤️ Cardiology in Kazakhstan','🇪🇬 What\'s in Egypt?'],
  tr: ['🦷 Türkiye\'de diş','💇 Saç ekimi','🎗️ Hindistan\'da kanser','👁️ Vietnam\'da göz','❤️ Kazakistan\'da kalp','🇪🇬 Mısır\'da neler var?'],
};
function renderQuick() {
  $('#chat-quick').innerHTML = QUICK[LANG].map(q => `<button type="button">${q}</button>`).join('');
  $$('#chat-quick button').forEach(b => b.addEventListener('click', () => sendChat(b.textContent)));
}

function sendChat(text) {
  if (!text.trim()) return;
  addMsg(esc(text), 'user');
  addTyping();
  setTimeout(() => { removeTyping(); aiReply(text); }, 700 + Math.random() * 500);
}

function openChat() {
  chat.open = true; $('#chat-panel').classList.add('open'); $('#chat-input').focus();
  if (!chat.initialized) {
    chat.initialized = true;
    addMsg(t('chat.welcome'));
  }
}
function closeChat() { chat.open = false; $('#chat-panel').classList.remove('open'); }
$('#chat-fab').addEventListener('click', () => chat.open ? closeChat() : openChat());
$('#hero-chat-btn').addEventListener('click', e => { e.preventDefault(); openChat(); });
$('#contacts-chat-btn')?.addEventListener('click', openChat);
$('#chat-close').addEventListener('click', closeChat);
$('#chat-form').addEventListener('submit', e => {
  e.preventDefault();
  const inp = $('#chat-input');
  sendChat(inp.value); inp.value = '';
});

/* ═══════════ MOBILE NAV ═══════════ */
const navBurger = $('#nav-burger'), navLinks = $('#nav-links');
const setNav = open => {
  navLinks.classList.toggle('open', open);
  navBurger.textContent = open ? '✕' : '☰';
  navBurger.setAttribute('aria-expanded', String(open));
};
navBurger.addEventListener('click', () => setNav(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setNav(false)));
document.addEventListener('click', e => {
  if (navLinks.classList.contains('open') && !e.target.closest('.nav')) setNav(false);
});

/* ═══════════ INIT ═══════════ */
applyStaticI18n();
renderQuick();
renderCountries();
renderServices();
renderFeatured();
renderComparison();
renderFilters();
renderClinics();
observeReveals();
})();
