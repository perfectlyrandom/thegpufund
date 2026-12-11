import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';

const clean = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const b = typeof req.body === 'object' && req.body ? req.body : {};
  if (clean(b.company, 10)) return res.status(200).json({ ok: true }); // bot trap field
  const lead = {
    name: clean(b.name, 120),
    email: clean(b.email, 200),
    vehicle: clean(b.vehicle, 40),
    amount: clean(b.amount, 40),
    lease: clean(b.lease, 40),
    kind: clean(b.kind, 20) || 'investor',
    message: clean(b.message, 2000),
    at: new Date().toISOString(),
  };
  if (!lead.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email)) {
    return res.status(400).json({ error: 'Name and a valid email are required' });
  }
  try {
    await put(`leads/${lead.at.replace(/[:.]/g, '-')}-${randomUUID()}.json`, JSON.stringify(lead), {
      access: 'private',
      contentType: 'application/json',
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('lead save failed', e && e.message);
    return res.status(500).json({ error: 'Could not save' });
  }
}
