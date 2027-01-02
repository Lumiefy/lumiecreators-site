import { readForm, reply } from '../../../lib/request.js';
import { readSession } from '../../../lib/session.js';
import { visibleCreators } from '../../../lib/people.js';
import { openCampaigns } from '../../../lib/campaigns.js';
import { aiReady, askLumie, askLumieCreator, askLumieGuest } from '../../../lib/lumie.js';
import { overLimit, visitor } from '../../../lib/limits.js';
import { LIMITS } from '../../../lib/options.js';
import { site } from '../../../lib/site.js';

export const runtime = 'nodejs';
export const maxDuration = 60;
const TURNS = 31;

// Open to everyone. People who aren't logged in can chat, but only get their results once they log in.
export async function POST(request) {
  const { body, refused } = await readForm(request);
  if (refused) return refused;
  if (!aiReady()) return reply(503, { error: 'Ask Lumie isn’t on yet. Please use the form below.' });
  const as = body?.as === 'creator' ? 'creator' : 'brand', session = await readSession(), me = session?.roles.includes(as) ? session : null;
  const messages = Array.isArray(body?.messages) ? body.messages.map((m, i) => ({ role: i % 2 ? 'assistant' : 'user', text: typeof m?.text === 'string' ? m.text.replace(/\u0000/g, '').trim().slice(0, i % 2 ? 3600 : 1000) : '' })) : [];
  if (messages.length % 2 === 0 || messages.some(m => !m.text)) return reply(422, { error: 'Type a message first.' });
  if (messages.length > TURNS) return reply(422, { error: 'This chat is getting long. Press Start again, or use the form below.' });
  // Brands we haven't approved yet are matched with the preview creators only.
  const seen = me && as === 'brand' ? await visibleCreators(me, site.preview) : null;
  const kind = !me ? 'guest' : as === 'creator' ? 'creator' : seen.gate ? 'newBrand' : 'brand';
  const over = await overLimit(kind, me ? me.email : visitor(request));
  if (over) return reply(429, { error: over === 'everyone' ? 'Lumie has had a busy day. Come back tomorrow, or use the form below.' : me ? `That’s your ${LIMITS[kind]} messages for today. Come back tomorrow, or use the form below.` : `That’s ${LIMITS.guest} messages for today. Log in to keep chatting, or use the form below.` });
  try { return reply(200, !me ? await askLumieGuest(messages, as) : as === 'creator' ? await askLumieCreator(messages, openCampaigns()) : await askLumie(messages, seen.list)); }
  catch (e) { console.error('Lumie failed:', e.message); return reply(502, { error: 'Lumie couldn’t answer just now. Please press Send again.' }); }
}
