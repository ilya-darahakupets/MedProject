const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });

async function handleLead(request, env) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false, error: 'bad json' }, 400); }
  const clinic = String(body.clinic ?? '').slice(0, 64);
  const name = String(body.name ?? '').trim().slice(0, 80);
  const contact = String(body.contact ?? '').trim().slice(0, 120);
  const comment = String(body.comment ?? '').trim().slice(0, 500);
  const lang = ['ru', 'en', 'tr'].includes(body.lang) ? body.lang : 'ru';
  if (!name || !contact) return json({ ok: false, error: 'name and contact required' }, 400);

  const record = { clinic, name, contact, comment, lang, ts: Date.now(), ip: request.headers.get('cf-connecting-ip') || '' };
  const key = `lead:${record.ts}:${Math.random().toString(36).slice(2, 8)}`;
  try { await env.VIEWS.put(key, JSON.stringify(record), { expirationTtl: 60 * 60 * 24 * 365 }); }
  catch (e) { console.error('KV put lead failed', e); }

  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    const text =
      `🆕 <b>Новая заявка — WorldMedo</b>\n\n` +
      `👤 ${esc(name)}\n` +
      `📞 ${esc(contact)}\n` +
      `🏥 Клиника ID: ${esc(clinic) || '—'}\n` +
      (comment ? `💬 ${esc(comment)}\n` : '') +
      `🌐 Язык: ${lang}`;
    try {
      await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, parse_mode: 'HTML', disable_web_page_preview: true })
      });
    } catch (e) { console.error('Telegram send failed', e); }
  }
  return json({ ok: true });
}

async function handleView(request, env) {
  let body;
  try { body = await request.json(); } catch { return json({ ok: false }, 400); }
  const clinic = String(body.clinic ?? '');
  if (!/^\d{1,4}$/.test(clinic)) return json({ ok: false }, 400);
  const day = new Date().toISOString().slice(0, 10);
  const keys = [`views:${clinic}`, `views:${clinic}:${day}`];
  try {
    const vals = await Promise.all(keys.map(k => env.VIEWS.get(k)));
    await Promise.all(keys.map((k, i) => env.VIEWS.put(k, String((parseInt(vals[i], 10) || 0) + 1), { expirationTtl: 60 * 60 * 24 * 400 })));
  } catch (e) { console.error('KV view failed', e); }
  return json({ ok: true });
}

async function handleStats(url, env) {
  if (!env.STATS_KEY || url.searchParams.get('key') !== env.STATS_KEY) return json({ ok: false }, 403);
  const out = {};
  try {
    let cursor;
    do {
      const list = await env.VIEWS.list({ prefix: 'views:', cursor });
      for (const k of list.keys) {
        if (!/^views:\d+$/.test(k.name)) continue;
        out[k.name.slice(6)] = parseInt((await env.VIEWS.get(k.name)) || '0', 10);
      }
      cursor = list.list_complete ? undefined : list.cursor;
    } while (cursor);
  } catch (e) { console.error('stats failed', e); return json({ ok: false, error: 'kv error' }, 500); }
  return json({ ok: true, views: out });
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/lead' && request.method === 'POST') return handleLead(request, env);
    if (url.pathname === '/api/view' && request.method === 'POST') return handleView(request, env);
    if (url.pathname === '/api/stats' && request.method === 'GET') return handleStats(url, env);
    return env.ASSETS.fetch(request);
  }
};
