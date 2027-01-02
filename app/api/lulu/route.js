import { readForm, reply } from '../../../lib/request.js';
import { readSession } from '../../../lib/session.js';
import { visibleCreators } from '../../../lib/people.js';
import { aiReady, askLulu } from '../../../lib/lulu.js';
import { site } from '../../../lib/site.js';

export const runtime = 'nodejs';
export const maxDuration = 60;

// Slows down anyone who asks over and over. The prepaid AI balance is the real spending limit.
const HOURLY = 60, TURNS = 31, asked = new Map();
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
  if (!aiReady()) return reply(503, { error: 'Ask Lulu isn’t on yet. Tell us what you need in the form below.' });
  const me = await readSession();
  const { list, gate } = await visibleCreators(me, site.preview);
  if (gate || !me) return reply(401, { error: 'Ask Lulu is for approved brands. Log in and ask for access first.' });
  const messages = Array.isArray(body?.messages) ? body.messages.map((m, i) => ({ role: i % 2 ? 'assistant' : 'user', text: typeof m?.text === 'string' ? m.text.replace(/\u0000/g, '').trim().slice(0, i % 2 ? 3500 : 1000) : '' })) : [];
  if (messages.length % 2 === 0 || messages.some(m => !m.text)) return reply(422, { error: 'Type a message first.' });
  if (messages.length > TURNS) return reply(422, { error: 'This chat is getting long. Press Start again, or send us the form below.' });
  if (tooMany(me.email)) return reply(429, { error: 'You’ve chatted a lot this hour. Please try again later, or send us the form below.' });
  try { return reply(200, await askLulu(messages, list)); }
  catch (e) { console.error('Lulu failed:', e.message); return reply(502, { error: 'Lulu couldn’t answer just now. Please press Send again.' }); }
}
