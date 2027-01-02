import { readForm, reply } from '../../../lib/request.js';
import { readSession } from '../../../lib/session.js';
import { visibleCreators } from '../../../lib/people.js';
import { openCampaigns } from '../../../lib/campaigns.js';
import { aiReady, askLulu, askLuluCreator } from '../../../lib/lulu.js';
import { overLimit } from '../../../lib/limits.js';
import { LIMITS } from '../../../lib/options.js';
import { site } from '../../../lib/site.js';

export const runtime = 'nodejs';
export const maxDuration = 60;
const TURNS = 31;

// Approved brands, and logged-in creators who've said they're 18 or over.
export async function POST(request) {
  const { body, refused } = await readForm(request);
  if (refused) return refused;
  if (!aiReady()) return reply(503, { error: 'Ask Lulu isn’t on yet. Please use the form below.' });
  const me = await readSession(), kind = body?.as === 'creator' ? 'creator' : 'brand';
  let list;
  if (kind === 'creator') {
    if (!me?.roles.includes('creator')) return reply(401, { error: 'Please log in as a creator to chat with Lulu.' });
    if (body.adult !== true) return reply(403, { error: 'Ask Lulu is for people aged 18 or over.' });
  } else {
    const seen = await visibleCreators(me, site.preview);
    if (seen.gate || !me) return reply(401, { error: 'Ask Lulu is for approved brands. Log in and ask for access first.' });
    list = seen.list;
  }
  const messages = Array.isArray(body?.messages) ? body.messages.map((m, i) => ({ role: i % 2 ? 'assistant' : 'user', text: typeof m?.text === 'string' ? m.text.replace(/\u0000/g, '').trim().slice(0, i % 2 ? 3600 : 1000) : '' })) : [];
  if (messages.length % 2 === 0 || messages.some(m => !m.text)) return reply(422, { error: 'Type a message first.' });
  if (messages.length > TURNS) return reply(422, { error: 'This chat is getting long. Press Start again, or use the form below.' });
  const over = await overLimit(kind, me.email);
  if (over) return reply(429, { error: over === 'person' ? `That’s your ${LIMITS[kind]} messages for today. Come back tomorrow, or use the form below.` : 'Lulu has had a busy day. Come back tomorrow, or use the form below.' });
  try { return reply(200, kind === 'creator' ? await askLuluCreator(messages, openCampaigns()) : await askLulu(messages, list)); }
  catch (e) { console.error('Lulu failed:', e.message); return reply(502, { error: 'Lulu couldn’t answer just now. Please press Send again.' }); }
}
