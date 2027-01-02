import { createClient } from '@supabase/supabase-js';
import { readForm, reply } from '../../../lib/request.js';
import { startSession, endSession, readSession } from '../../../lib/session.js';

export const runtime = 'nodejs';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const connect = () => createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });

// Without a code: emails one. With a code: checks it and logs the person in.
export async function POST(request) {
  const { body, refused } = await readForm(request);
  if (refused) return refused;
  if (body?.website) return reply(200, { ok: true });
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase().slice(0, 200) : '';
  const role = body?.role;
  if (role !== 'brand' && role !== 'creator') return reply(422, { error: 'Choose brand or creator.' });
  if (!EMAIL.test(email)) return reply(422, { error: 'Add your email address.' });
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY) return reply(503, { error: 'Log in isn’t open yet. Please email us instead.' });

  if (body.code === undefined) {
    const { error } = await connect().auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
    if (!error) return reply(200, { ok: true });
    console.error('Login code not sent:', error.status, error.code, error.message);
    if (error.status === 429) return reply(429, { error: 'Please wait a minute, then ask for another code.' });
    return reply(502, { error: 'We couldn’t send a code. Please try again, or email us.' });
  }

  const code = String(body.code).replace(/\s/g, '');
  if (!/^\d{6,10}$/.test(code)) return reply(422, { error: 'Type the code from the email. It’s numbers only.' });
  const { data, error } = await connect().auth.verifyOtp({ email, token: code, type: 'email' });
  if (error || !data?.user) {
    if (error?.status === 429) return reply(429, { error: 'Too many tries. Please wait a few minutes.' });
    return reply(401, { error: 'That code is wrong or has expired. Check it, or ask for a new one.' });
  }
  // Someone can be both a brand and a creator, so add to what they already are.
  const had = Array.isArray(data.user.app_metadata?.roles) ? data.user.app_metadata.roles : [];
  const roles = [...new Set([...had, role])];
  if (roles.length !== had.length) {
    const saved = await connect().auth.admin.updateUserById(data.user.id, { app_metadata: { roles } });
    if (saved.error) { console.error('Role not saved:', saved.error.message); return reply(502, { error: 'We couldn’t log you in. Please ask for a new code.' }); }
  }
  await startSession({ id: data.user.id, email, roles });
  return reply(200, { ok: true });
}

export async function DELETE(request) {
  const { refused } = await readForm(request);
  if (refused) return refused;
  await endSession();
  return reply(200, { ok: true });
}

export async function GET() {
  const me = await readSession();
  return reply(200, { me: me && { email: me.email, roles: me.roles } });
}
