import { createClient } from '@supabase/supabase-js';
import { readSignup } from '../../../lib/validate.js';

export const runtime = 'nodejs';
const reply = (status, data) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request) {
  // Only accept forms sent from this site.
  const origin = request.headers.get('origin'), host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  let from; try { from = new URL(origin).host; } catch {}
  if (!from || from !== host) return reply(403, { error: 'This form can only be sent from our website.' });
  if (!request.headers.get('content-type')?.includes('application/json')) return reply(415, { error: 'Please use the form on our website.' });

  const raw = await request.text();
  if (raw.length > 20000) return reply(413, { error: 'That’s too long. Please shorten your message.' });
  let body; try { body = JSON.parse(raw); } catch { return reply(400, { error: 'Something went wrong. Please try again.' }); }

  // Hidden field that people never see. Bots fill it in, so quietly ignore them.
  if (body?.website) return reply(200, { ok: true });

  const { errors, table, row } = readSignup(body);
  if (errors) return reply(422, { error: 'Please check the highlighted answers.', errors });

  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) { console.error('Add SUPABASE_URL and SUPABASE_SECRET_KEY in Vercel.'); return reply(503, { error: 'Sign-ups aren’t open yet. Please email us instead.' }); }

  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error } = await db.from(table).insert(row);
  if (error) { console.error('Sign-up not saved:', error.code, error.message); return reply(502, { error: 'We couldn’t save that. Please try again, or email us.' }); }
  return reply(201, { ok: true });
}
