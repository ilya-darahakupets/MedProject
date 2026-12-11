const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });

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

async function handleViews(env) {
  const out = {};
  try {
    let cursor;
    do {
      const list = await env.VIEWS.list({ prefix: 'views:', cursor });
      for (const k of list.keys) {
        const m = k.name.match(/^views:(\d+)$/);
        if (!m) continue;
        out[m[1]] = parseInt((await env.VIEWS.get(k.name)) || '0', 10);
      }
      cursor = list.list_complete ? undefined : list.cursor;
    } while (cursor);
  } catch (e) { console.error('views failed', e); }
  return json({ ok: true, views: out });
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/view' && request.method === 'POST') return handleView(request, env);
    if (url.pathname === '/api/views' && request.method === 'GET') return handleViews(env);
    if (url.pathname === '/api/stats' && request.method === 'GET') return handleStats(url, env);
    return env.ASSETS.fetch(request);
  }
};
