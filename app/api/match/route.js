import { readForm, reply } from '../../../lib/request.js';
import { readSession } from '../../../lib/session.js';
import { visibleCreators } from '../../../lib/people.js';
import { aiReady, matchCreators } from '../../../lib/match.js';
import { site } from '../../../lib/site.js';

export const runtime = 'nodejs';
export const maxDuration = 60;

// Slows down anyone who asks over and over. The prepaid AI balance is the real spending limit.
const HOURLY = 20, asked = new Map();
function tooMany(email) {
  const now = Date.now(), times = (asked.get(email) ?? []).filter(t => now - t < 36e5);
  if (times.length >= HOURLY) return true;
  asked.set(email, [...times, now]);
  return false;
}

// Approved brands only.
export async function POST(request) {
  const { body, refused } = await readForm(request);
  if (refused) return refused;
  if (!aiReady()) return reply(503, { error: 'AI matching isn’t on yet. Tell us what you need below and we’ll match you ourselves.' });
  const me = await readSession();
  const { list, gate } = await visibleCreators(me, site.preview);
  if (gate || !me) return reply(401, { error: 'AI matching is for approved brands. Log in and ask for access first.' });
  const brief = typeof body?.brief === 'string' ? body.brief.replace(/\u0000/g, '').trim().slice(0, 1500) : '';
  if (brief.length < 15) return reply(422, { error: 'Tell us a little more, such as your venue, suburb and goal.' });
  if (tooMany(me.email)) return reply(429, { error: 'You’ve used AI matching a lot this hour. Please try again later.' });
  try { return reply(200, await matchCreators(brief, list)); }
  catch (e) { console.error('Matching failed:', e.message); return reply(502, { error: 'The AI couldn’t answer just now. Please try again, or tell us what you need below.' }); }
}
