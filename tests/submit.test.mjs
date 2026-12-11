// Run: node --test tests/submit.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost, receiptText, cleanName, toE164 } from '../functions/api/submit.js';

function req(fields) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) fd.append(k, v);
  return new Request('https://x/api/submit', { method: 'POST', body: fd });
}
const base = { trade: 'Roofing', name: 'Dana', zip: '12401', phone: '(845) 555-0123', consent: 'yes', company_website: '' };

function mockFetch(status = { fk: 200, quo: 202 }) {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    return new Response('{}', { status: String(url).includes('formkeep') ? status.fk : status.quo });
  };
  return calls;
}
const env = { QUO_API_KEY: 'k', QUO_FROM: 'PNabc' };

test('saves then texts', async () => {
  const calls = mockFetch();
  const r = await onRequestPost({ request: req(base), env });
  assert.deepEqual(await r.json(), { ok: true, texted: true });
  assert.equal(calls.length, 2);
  assert.match(calls[0].url, /formkeep/);
  const body = JSON.parse(calls[1].init.body);
  assert.deepEqual(body.to, ['+18455550123']);
  assert.match(body.content, /^Price Check Pros here\. We got your roofing quote, Dana\./);
  assert.match(body.content, /Reply STOP to opt out\.$/);
});

test('FormKeep failure returns 502 and sends no text', async () => {
  const calls = mockFetch({ fk: 500, quo: 202 });
  const r = await onRequestPost({ request: req(base), env });
  assert.equal(r.status, 502);
  assert.equal(calls.length, 1);
});

test('Quo failure still succeeds', async () => {
  mockFetch({ fk: 302, quo: 400 });
  const r = await onRequestPost({ request: req(base), env });
  assert.deepEqual(await r.json(), { ok: true, texted: false });
});

test('honeypot, missing consent, bad phone', async () => {
  let calls = mockFetch();
  assert.equal((await onRequestPost({ request: req({ ...base, company_website: 'spam' }), env })).status, 200);
  assert.equal(calls.length, 0);
  assert.equal((await onRequestPost({ request: req({ ...base, consent: '' }), env })).status, 400);
  assert.equal((await onRequestPost({ request: req({ ...base, phone: '555' }), env })).status, 400);
});

test('no Quo settings: saves without texting', async () => {
  const calls = mockFetch();
  const r = await onRequestPost({ request: req(base), env: {} });
  assert.deepEqual(await r.json(), { ok: true, texted: false });
  assert.equal(calls.length, 1);
});

test('KV limits to one text per number', async () => {
  const store = new Map();
  const kv = { get: async k => store.get(k) ?? null, put: async (k, v) => store.set(k, v) };
  const calls = mockFetch();
  await onRequestPost({ request: req(base), env: { ...env, TEXT_LOG: kv } });
  await onRequestPost({ request: req(base), env: { ...env, TEXT_LOG: kv } });
  assert.equal(calls.filter(c => String(c.url).includes('quo')).length, 1);
});

test('hours wording', () => {
  const t = h => receiptText({ name: '', trade: 'Septic', hour: h, open: 8, close: 20 });
  assert.match(t(10), /today, usually within the hour/);
  assert.match(t(19), /tonight or first thing tomorrow/);
  assert.match(t(22), /8 AM to 8 PM, so his text will come tomorrow morning/);
  assert.match(t(6), /this morning/);
  assert.match(t(10), /^Price Check Pros here\. We got your septic quote\. /);
});

test('name cleaning and phone parsing', () => {
  assert.equal(cleanName('Dana http://bad.link'), 'Dana httpbadlink'.slice(0, 20));
  assert.equal(cleanName("Mary-Kate O'Neil"), "Mary-Kate O'Neil");
  assert.equal(toE164('1 845 555 0123'), '+18455550123');
  assert.equal(toE164('045 555 0123'), null);
});
