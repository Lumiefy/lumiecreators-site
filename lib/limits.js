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
    if (error.code !== 'PGRST202') console.error('Lulu limit not counted:', error.code, error.message);
  } catch (e) { console.error('Lulu limit not counted:', e.message); }
  return countHere(who, most);
}
// null when allowed, otherwise 'person' or 'everyone'.
export async function overLimit(kind, email) {
  if (!await count(`${kind}:${email}`, LIMITS[kind])) return 'person';
  // Keeps some of the AI credit for brands.
  if (kind === 'creator' && !await count('all creators', LIMITS.allCreators)) return 'everyone';
  return null;
}
