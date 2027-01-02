import { createHmac } from 'node:crypto';
import { connect } from './people.js';
import { LIMITS } from './options.js';

// Counts one message and says whether it's allowed. Supabase keeps the count (see supabase/lulu-limits.sql).
// Until that's set up, each server keeps its own count, which is less exact.
const here = new Map();
function countHere(who, most) {
  const day = new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Melbourne' });
  const old = here.get(who), used = old?.day === day ? old.used : 0;
  if (used >= most) return false;
  here.set(who, { day, used: used + 1 });
  return true;
}
async function count(who, most) {
  try {
    const { data, error } = await connect().rpc('count_lulu', { p_who: who, p_most: most });
    if (!error) return data === true;
    if (error.code !== 'PGRST202') console.error('Lumie limit not counted:', error.code, error.message);
  } catch (e) { console.error('Lumie limit not counted:', e.message); }
  return countHere(who, most);
}
// kind: 'brand', 'newBrand', 'creator' or 'guest'. who: an email, or visitor(request) for a guest.
// null when allowed, otherwise 'person' or 'everyone'.
export async function overLimit(kind, who) {
  if (!await count(`${kind}:${who}`, LIMITS[kind])) return 'person';
  // Keeps some of the AI credit for brands.
  if (kind === 'creator' && !await count('all creators', LIMITS.allCreators)) return 'everyone';
  if ((kind === 'guest' || kind === 'newBrand') && !await count('all new', LIMITS.allNew)) return 'everyone';
  return null;
}
// Tells guests apart by a scrambled version of their internet address, which can't be turned back into the address.
export const visitor = request => createHmac('sha256', process.env.SUPABASE_SECRET_KEY ?? 'none').update('lulu guest ' + (request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown')).digest('base64url').slice(0, 24);
