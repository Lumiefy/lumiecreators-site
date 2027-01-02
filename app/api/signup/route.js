import { createClient } from '@supabase/supabase-js';
import { readSignup } from '../../../lib/validate.js';
import { readForm, reply } from '../../../lib/request.js';
import { readSession } from '../../../lib/session.js';
import { site } from '../../../lib/site.js';
import { visibleCreators } from '../../../lib/people.js';

export const runtime = 'nodejs';

export async function POST(request) {
  const { body, refused } = await readForm(request);
  if (refused) return refused;

  // Hidden field that people never see. Bots fill it in, so quietly ignore them.
  if (body?.website) return reply(200, { ok: true });

  // Applying for a campaign needs a creator login, and uses the email they logged in with.
  if (site.login && body?.kind === 'creator' && body.campaign) {
    const me = await readSession();
    if (!me?.roles.includes('creator')) return reply(401, { error: 'Please log in as a creator to apply, then send this again.' });
    body.email = me.email;
  }

  // Only accept picks this brand was able to see.
  const picks = body?.kind === 'brand' && Array.isArray(body.creators) && body.creators.length ? (await visibleCreators(await readSession(), site.preview)).list.filter(c => !c.sample) : [];
  const { errors, table, row } = readSignup(body, picks);
  if (errors) return reply(422, { error: 'Please check the highlighted answers.', errors });

  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) { console.error('Add SUPABASE_URL and SUPABASE_SECRET_KEY in Vercel.'); return reply(503, { error: 'Sign-ups aren’t open yet. Please email us instead.' }); }

  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error } = await db.from(table).insert(row);
  if (error) { console.error('Sign-up not saved:', error.code, error.message); return reply(502, { error: 'We couldn’t save that. Please try again, or email us.' }); }
  return reply(201, { ok: true });
}
