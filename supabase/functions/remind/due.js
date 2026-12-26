// Works out which reminders are due now, and what they say. No network and no clock in here, so it is easy to test.
const n = v => +v || 0, fmt = v => Math.round(v).toLocaleString('en-GB');
const mins = t => /^\d\d:\d\d$/.test(t || '') ? +t.slice(0, 2) * 60 + +t.slice(3) : null;

/**
 * times: {weigh, food, eve, week} as "HH:MM", or null when switched off. sent: {kind: last date it was sent}.
 * now: {date: "2027-01-31", min: minutes since midnight, sunday}
 */
export function due(times, sent, settings, day, now) {
  const s = settings || {}, d = day || {}, g = s.goal || {}, out = [];
  // A late run still counts for two hours, after that the moment has gone.
  const at = kind => {
    const t = mins(times?.[kind]);
    return t !== null && now.min >= t && now.min < t + 120 && sent?.[kind] !== now.date;
  };
  const add = (kind, title, body, go) => out.push({ kind, title, body, go });
  const all = [...Object.values(d.meals || {}), ...(d.extras || []), ...Object.values(d.foods || {})].filter(Boolean);
  const kcal = Math.max(1500, n(g.kcal) || 2000, n(s.kcal)), protein = n(g.protein) || 120;
  const left = kcal - all.reduce((a, x) => a + n(x.k), 0), short = protein - all.reduce((a, x) => a + n(x.p), 0);

  if (at('weigh') && !n(d.weight)) add('weigh', 'Weigh in before you eat', 'After the loo, before breakfast. It takes ten seconds.', 'today');
  if (at('food') && !all.length) add('food', 'Nothing logged yet today', `Add what you’ve had, even roughly. You have ${fmt(kcal)} kcal to use, so don’t skip.`, 'food');
  if (at('eve')) {
    let steps = 10000;
    for (const k of Object.keys(s.goalsFrom || {}).sort()) if (k <= now.date) steps = n(s.goalsFrom[k]?.steps) || steps;
    const walk = steps - Math.max(n(d.steps), n(d.watch?.steps)), water = (n(s.water) || 3000) - n(d.water), bits = [];
    if (left >= 150 && short >= 20) bits.push(`${fmt(short)}g of protein`);
    if (water >= 400) bits.push(`${(water / 1000).toFixed(1)} L of water`);
    if (walk >= 500) bits.push(`${fmt(walk)} steps`);
    const list = bits.length > 1 ? `${bits.slice(0, -1).join(', ')} and ${bits.at(-1)}` : bits[0];
    if (!all.length) add('eve', 'No food logged today', 'Two minutes now and today still counts.', 'food');
    else if (left >= 500) add('eve', `${fmt(left)} kcal still to eat`, `Eat it. Going too low costs you muscle.${list ? ` Also left: ${list}.` : ''}`, 'today');
    else if (bits.length) add('eve', 'Nearly there', `Left today: ${list}.`, 'today');
  }
  if (now.sunday && at('week')) add('week', 'Your week is ready', 'See how it went and what to fix next week.', 'prog');
  return out;
}

/** The date and time in London, where the app keeps its days. */
export function london(t) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short',
  }).formatToParts(t).map(x => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute, sunday: p.weekday === 'Sun' };
}

/** Only the real push services, so the function can't be pointed at anything else. */
export function pushHost(url) {
  try {
    const u = new URL(url), h = u.hostname;
    return u.protocol === 'https:' && !u.port && (h === 'fcm.googleapis.com' || h === 'updates.push.services.mozilla.com' || h.endsWith('.push.apple.com') || h.endsWith('.notify.windows.com'));
  } catch { return false; }
}

/** Keeps the four known times and drops anything else. */
export const cleanTimes = t => Object.fromEntries(['weigh', 'food', 'eve', 'week'].map(k => [k, /^([01]\d|2[0-3]):[0-5]\d$/.test(t?.[k] || '') ? t[k] : null]));
