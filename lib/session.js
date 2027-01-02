import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

// Keeps someone logged in with a signed cookie the browser can't read or change.
// Changing SUPABASE_SECRET_KEY logs everyone out.
const DAYS = 14, NAME = 'lc_session', HINT = 'lc_in';
const key = () => { const k = process.env.SUPABASE_SECRET_KEY; if (!k) throw new Error('SUPABASE_SECRET_KEY is missing'); return createHmac('sha256', k).update('lumiecreators session v1').digest(); };
const sign = text => createHmac('sha256', key()).update(text).digest();
const options = { path: '/', sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: DAYS * 86400 };

export function seal(data) {
  const text = Buffer.from(JSON.stringify({ ...data, until: Date.now() + DAYS * 864e5 })).toString('base64url');
  return text + '.' + sign(text).toString('base64url');
}
export function unseal(value) {
  try {
    const [text, mark, more] = String(value).split('.');
    const given = Buffer.from(mark, 'base64url'), right = sign(text);
    if (more !== undefined || given.length !== right.length || !timingSafeEqual(given, right)) return null;
    const data = JSON.parse(Buffer.from(text, 'base64url').toString());
    return data.until > Date.now() ? data : null;
  } catch { return null; }
}
// Returns { id, email, roles: ['brand', 'creator'] } or null.
export async function readSession() { const c = (await cookies()).get(NAME); return c ? unseal(c.value) : null; }
export async function startSession(data) { const jar = await cookies(); jar.set(NAME, seal(data), { ...options, httpOnly: true }); jar.set(HINT, '1', options); }
export async function endSession() { const jar = await cookies(); jar.set(NAME, '', { ...options, httpOnly: true, maxAge: 0 }); jar.set(HINT, '', { ...options, maxAge: 0 }); }
