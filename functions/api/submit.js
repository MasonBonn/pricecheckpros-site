// POST /api/submit
// Receives the homeowner quote form, saves it to FormKeep, then sends the
// instant receipt text through Quo. Deployed with the site as a Cloudflare
// Pages Function (run `wrangler pages deploy site` from the repo root).
//
// Settings (Cloudflare Pages > Settings > Variables and secrets):
//   QUO_API_KEY          secret. Quo API key. Leave unset to skip texting.
//   QUO_FROM             Quo phone number id, starts with "PN".
//   FORMKEEP_URL         optional, defaults to the live endpoint below.
//   OPEN_HOUR            optional, default 8  (8 AM New York time).
//   CLOSE_HOUR           optional, default 20 (8 PM New York time).
//   TEXT_LOG             optional KV binding. When bound, each number gets at
//                        most one auto-text per 24 hours.

const DEFAULT_FORMKEEP = 'https://formkeep.com/f/f2e9e1c1b687';
const QUO_URL = 'https://api.quo.com/messages';
const QUO_VERSION = '2026-03-30';

export async function onRequestPost(context) {
  const { request, env } = context;

  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: 'bad_form' }, 400);
  }

  // Honeypot: bots fill the hidden field. Pretend success, do nothing.
  if (str(form.get('company_website'))) return json({ ok: true });

  const phone = toE164(str(form.get('phone')));
  const consent = str(form.get('consent')) === 'yes';
  if (!phone) return json({ ok: false, error: 'phone' }, 400);
  if (!consent) return json({ ok: false, error: 'consent' }, 400);

  // 1. Save the entry. This is the record, so it must succeed.
  const saved = await saveToFormKeep(form, env, request);
  if (!saved) return json({ ok: false, error: 'save_failed' }, 502);

  // 2. Send the receipt text. A failure here never loses the lead.
  let texted = false;
  try {
    texted = await sendReceipt(env, phone, form);
  } catch (e) {
    console.log('receipt text failed', e && e.message);
  }

  return json({ ok: true, texted });
}

async function saveToFormKeep(form, env, request) {
  const fwd = new FormData();
  for (const [k, v] of form.entries()) fwd.append(k, v);
  fwd.append('received_at', new Date().toISOString());
  const headers = { Accept: 'application/json' };
  const ref = request.headers.get('Referer');
  if (ref) headers.Referer = ref;
  try {
    const res = await fetch(env.FORMKEEP_URL || DEFAULT_FORMKEEP, {
      method: 'POST', body: fwd, headers, redirect: 'manual',
    });
    // FormKeep answers 2xx, or a 3xx redirect to its thank-you page.
    return res.status < 400;
  } catch (e) {
    console.log('formkeep failed', e && e.message);
    return false;
  }
}

async function sendReceipt(env, phone, form) {
  if (!env.QUO_API_KEY || !env.QUO_FROM) return false;

  if (env.TEXT_LOG) {
    const key = 'sent:' + phone;
    if (await env.TEXT_LOG.get(key)) return false;
    await env.TEXT_LOG.put(key, '1', { expirationTtl: 86400 });
  }

  const content = receiptText({
    name: cleanName(str(form.get('name'))),
    trade: str(form.get('trade')),
    hour: nyHour(new Date()),
    open: num(env.OPEN_HOUR, 8),
    close: num(env.CLOSE_HOUR, 20),
  });

  const res = await fetch(QUO_URL, {
    method: 'POST',
    headers: {
      Authorization: env.QUO_API_KEY,
      'Quo-Api-Version': QUO_VERSION,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ content, from: env.QUO_FROM, to: [phone] }),
  });
  if (!res.ok) {
    console.log('quo error', res.status, await res.text());
    return false;
  }
  return true;
}

// The receipt is from the business and names Mason, so it never poses as him.
export function receiptText({ name, trade, hour, open, close }) {
  const hi = name ? `, ${name}` : '';
  const what = TRADES[trade] ? `your ${TRADES[trade]} quote` : 'your quote';
  let when;
  if (hour >= open && hour < close - 1) {
    when = 'Mason will text you from this number today, usually within the hour.';
  } else if (hour === close - 1) {
    when = 'Mason will text you from this number tonight or first thing tomorrow.';
  } else {
    when = `Mason reads quotes ${fmt(open)} to ${fmt(close)}, so his text will come ${hour < open ? 'this morning' : 'tomorrow morning'}.`;
  }
  return `Price Check Pros here. We got ${what}${hi}. ${when} Reply STOP to opt out.`;
}

const TRADES = {
  'Heating and cooling': 'heating and cooling',
  'Roofing': 'roofing',
  'Windows or siding': 'windows and siding',
  'Septic': 'septic',
};

// Letters, spaces, hyphens and apostrophes only, so the name field can't be
// used to slip a link or a message into a text sent to someone else.
export function cleanName(s) {
  const c = s.replace(/[^\p{L}' -]/gu, '').replace(/\s+/g, ' ').trim();
  return c.slice(0, 20);
}

export function toE164(s) {
  const d = s.replace(/\D/g, '');
  if (d.length === 10 && /^[2-9]/.test(d)) return '+1' + d;
  if (d.length === 11 && d[0] === '1' && /^[2-9]/.test(d[1])) return '+' + d;
  return null;
}

export function nyHour(date) {
  const h = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', hour: 'numeric', hourCycle: 'h23',
  }).format(date);
  return parseInt(h, 10);
}

function fmt(h) {
  if (h === 0 || h === 24) return '12 AM';
  if (h === 12) return '12 PM';
  return h < 12 ? `${h} AM` : `${h - 12} PM`;
}
function str(v) { return typeof v === 'string' ? v.trim() : ''; }
function num(v, d) { const n = parseInt(v, 10); return Number.isFinite(n) ? n : d; }
function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}
