import { readForm, reply } from '../../../lib/request.js';
import { readSession } from '../../../lib/session.js';
import { connect } from '../../../lib/people.js';

export const runtime = 'nodejs';
const text = (v, max) => (typeof v === 'string' ? v.replace(/\u0000/g, '').trim().slice(0, max) : '');

// A logged-in brand asks to see every creator. Only the team can approve it, in Supabase.
export async function POST(request) {
  const { body, refused } = await readForm(request);
  if (refused) return refused;
  const me = await readSession();
  if (!me?.roles.includes('brand')) return reply(401, { error: 'Please log in as a brand first.' });
  const business = text(body?.business, 150), link = text(body?.link, 300);
  if (!business || !link) return reply(422, { error: 'Add your business name and a website or Instagram.' });
  const { error } = await connect().from('brand_access').insert({ email: me.email, business, link });
  if (error && error.code !== '23505') { console.error('Brand request not saved:', error.code, error.message); return reply(502, { error: 'We couldn’t send that. Please try again, or email us.' }); }
  return reply(200, { ok: true });
}
