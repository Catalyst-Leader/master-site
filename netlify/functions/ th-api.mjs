// Netlify Function (v2) for the digital Team Health Diagnostic.
// Stores sessions and anonymous team responses in Netlify Blobs.
// Requires: "@netlify/blobs" in package.json, and env var GUMROAD_PRODUCT_ID.

import { getStore } from '@netlify/blobs';
import { validAnswers, aggregate } from './lib/health.mjs';

const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });

const rand = () => crypto.randomUUID().replace(/-/g, '');
const MAX_RESPONSES = 200;

async function licenseIsValid(key) {
  // Optional test code (set TEST_ACCESS_CODE in Netlify; delete the variable to turn it off)
  const testCode = process.env.TEST_ACCESS_CODE;
  if (testCode && String(key || '').trim() === testCode.trim()) return true;

  const productId = process.env.GUMROAD_PRODUCT_ID;
  if (!productId || !key || String(key).length > 100) return false;
  try {
    const res = await fetch('https://api.gumroad.com/v2/licenses/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        product_id: productId,
        license_key: String(key).trim(),
        increment_uses_count: 'false',
      }).toString(),
    });
    const data = await res.json().catch(() => ({}));
    const p = data.purchase || {};
    return (
      data.success === true && !p.refunded && !p.chargebacked && !p.disputed
    );
  } catch (e) {
    return false;
  }
}

const safeId = (id) => typeof id === 'string' && /^[a-f0-9]{12}$/.test(id);

export default async (req) => {
  if (req.method !== 'POST') return json({ error: 'method' }, 405);

  let body;
  try {
    body = await req.json();
  } catch (e) {
    return json({ error: 'bad_request' }, 400);
  }

  const store = getStore({ name: 'th-sessions', consistency: 'strong' });
  const { action } = body;

  // Leader creates a session (needs a valid purchase)
  if (action === 'create') {
    if (!(await licenseIsValid(body.license_key)))
      return json({ error: 'license' }, 403);
    const teamName =
      String(body.team_name || '')
        .trim()
        .slice(0, 80) || 'Our Team';
    const id = rand().slice(0, 12);
    const token = rand();
    await store.setJSON(`${id}/meta`, {
      teamName,
      token,
      leader: null,
      createdAt: Date.now(),
    });
    return json({ id, token, team_name: teamName });
  }

  if (!safeId(body.id)) return json({ error: 'not_found' }, 404);
  const meta = await store.get(`${body.id}/meta`, { type: 'json' });
  if (!meta) return json({ error: 'not_found' }, 404);

  // Team page: just the team name
  if (action === 'info') return json({ team_name: meta.teamName });

  // Team member submits anonymously (nothing identifying is stored)
  if (action === 'submit') {
    if (!validAnswers(body.answers)) return json({ error: 'invalid' }, 400);
    const { blobs } = await store.list({ prefix: `${body.id}/r/` });
    if (blobs.length >= MAX_RESPONSES) return json({ error: 'full' }, 429);
    await store.setJSON(`${body.id}/r/${rand()}`, { answers: body.answers });
    return json({ ok: true });
  }

  // Everything below is leader-only
  if (typeof body.token !== 'string' || body.token !== meta.token)
    return json({ error: 'forbidden' }, 403);

  if (action === 'leader') {
    if (!validAnswers(body.answers)) return json({ error: 'invalid' }, 400);
    meta.leader = body.answers;
    await store.setJSON(`${body.id}/meta`, meta);
    return json({ ok: true });
  }

  if (action === 'results') {
    const { blobs } = await store.list({ prefix: `${body.id}/r/` });
    const responses = (
      await Promise.all(blobs.map((b) => store.get(b.key, { type: 'json' })))
    ).filter(Boolean);
    return json({
      team_name: meta.teamName,
      ...aggregate(responses, meta.leader),
    });
  }

  return json({ error: 'unknown_action' }, 400);
};
