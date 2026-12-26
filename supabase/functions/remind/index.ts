// Phone reminders. The app calls this to switch them on, off, or send a test. The database calls it every 15 minutes.
import { createClient } from 'npm:@supabase/supabase-js@2';
import webpush from 'npm:web-push@3.6.7';
import { cleanTimes, due, london, pushHost } from './due.js';

const APP = 'https://yahye-abdiweli.github.io/weight-tracker/';
const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const cors = { 'Access-Control-Allow-Origin': new URL(APP).origin, 'Access-Control-Allow-Headers': 'authorization, apikey, content-type', 'Access-Control-Allow-Methods': 'POST' };
const reply = (status: number, body: unknown) => Response.json(body, { status, headers: cors });
const must = <T>({ data, error }: { data: T; error: unknown }) => { if (error) throw error; return data; };

// The signing keys are made here on first use and never leave the database.
async function keys() {
  let row = must(await db.from('push_keys').select('vapid, tick').single())!;
  if (!row.vapid) {
    must(await db.from('push_keys').update({ vapid: webpush.generateVAPIDKeys() }).is('vapid', null));
    row = must(await db.from('push_keys').select('vapid, tick').single())!;
  }
  return row;
}

async function send(sub: any, message: unknown, vapid: any) {
  const r = webpush.generateRequestDetails(sub, JSON.stringify(message), { TTL: 7200, urgency: 'high', vapidDetails: { subject: APP, ...vapid } });
  const res = await fetch(r.endpoint, { method: 'POST', headers: r.headers as Record<string, string>, body: r.body, redirect: 'error', signal: AbortSignal.timeout(10000) });
  await res.body?.cancel();
  // 404 and 410 mean the phone has dropped this subscription for good.
  if (res.status === 404 || res.status === 410) await db.from('push_subs').delete().eq('endpoint', sub.endpoint);
  return res.status;
}

async function tick() {
  const now = london(new Date()), { vapid } = await keys();
  const subs = must(await db.from('push_subs').select('*'))!;
  let count = 0;
  for (const s of subs) {
    try {
      const rows = must(await db.from('docs').select('path, data').eq('user_id', s.user_id).in('path', ['settings/main', `days/${now.date}`]))!;
      const get = (p: string) => rows.find((r: any) => r.path === p)?.data;
      for (const m of due(s.times, s.sent, get('settings/main'), get(`days/${now.date}`), now)) {
        const status = await send(s.sub, m, vapid);
        if (status >= 300) { console.error('push refused', m.kind, status); if (status === 404 || status === 410) break; continue; }
        s.sent = { ...s.sent, [m.kind]: now.date };
        must(await db.from('push_subs').update({ sent: s.sent }).eq('endpoint', s.endpoint));
        count++;
      }
    } catch (e) { console.error('reminder failed', String(e)); }
  }
  return count;
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return reply(405, { message: 'POST only' });
  try {
    const body = await req.json().catch(() => ({})), k = await keys();
    if (body.do === 'tick') return req.headers.get('x-tick') === k.tick ? reply(200, { sent: await tick() }) : reply(403, { message: 'No' });

    const token = (req.headers.get('authorization') || '').replace(/^Bearer /, '');
    const { data: { user } } = await db.auth.getUser(token);
    if (!user) return reply(401, { message: 'Sign in first' });
    if (body.do === 'key') return reply(200, { key: k.vapid.publicKey });

    const sub = body.sub, endpoint = String(sub?.endpoint || '');
    if (!pushHost(endpoint) || endpoint.length > 1000 || typeof sub?.keys?.p256dh !== 'string' || typeof sub?.keys?.auth !== 'string') return reply(400, { message: 'That is not a push address' });
    if (body.do === 'off') { must(await db.from('push_subs').delete().eq('endpoint', endpoint).eq('user_id', user.id)); return reply(200, { on: false }); }
    if (body.do === 'save') {
      const mine = must(await db.from('push_subs').select('endpoint').eq('user_id', user.id).order('made'))!;
      if (!mine.some((x: any) => x.endpoint === endpoint) && mine.length >= 5) must(await db.from('push_subs').delete().eq('endpoint', mine[0].endpoint));
      const clean = { endpoint, keys: { p256dh: sub.keys.p256dh, auth: sub.keys.auth } };
      must(await db.from('push_subs').upsert({ endpoint, user_id: user.id, sub: clean, times: cleanTimes(body.times) }));
      return reply(200, { on: true });
    }
    if (body.do === 'test') {
      const row = must(await db.from('push_subs').select('sub').eq('endpoint', endpoint).eq('user_id', user.id).maybeSingle());
      if (!row) return reply(404, { message: 'Reminders are off on this device' });
      const status = await send(row.sub, { kind: 'test', title: 'Reminders work', body: 'That’s all there is to it. You can change the times whenever you like.', go: 'today' }, k.vapid);
      return reply(status < 300 ? 200 : 502, { status });
    }
    return reply(400, { message: 'Unknown request' });
  } catch (e) {
    console.error(String((e as any)?.message || e));
    return reply(500, { message: 'Something went wrong' });
  }
});
