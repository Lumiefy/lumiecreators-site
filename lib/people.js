import { createClient } from '@supabase/supabase-js';
import { CATEGORIES, STYLES } from './options.js';
import { examples } from './creators.js';

// Real creators and brand approvals live in Supabase, never in this code, because the code is public.
const ready = () => process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY;
export const connect = () => createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
const notSetUp = error => error.code === 'PGRST205' || error.code === '42P01';
const split = text => (text ?? '').split(/[,\n]/).map(x => x.trim()).filter(Boolean);
const known = (text, list) => [...new Set(split(text).map(x => list.find(y => y.toLowerCase() === x.toLowerCase())).filter(Boolean))];

const tidy = row => ({
  id: row.id, name: row.name, suburb: row.suburb, short: row.short, about: row.about,
  covers: known(row.covers, CATEGORIES), styles: known(row.styles, STYLES),
  handle: row.instagram?.trim().match(/^@?([a-z0-9._]+)$/i)?.[1], followers: row.followers ?? undefined,
  work: split(row.videos).filter(x => /^https:\/\/\S+$/.test(x)).map((url, i) => ({ label: 'Video ' + (i + 1), url })),
  brands: split(row.brands), photo: row.photo?.trim() || undefined
});

// Featured creators come first. Falls back to the examples while there are no real creators.
export async function loadCreators() {
  if (!ready()) return examples;
  const { data, error } = await connect().from('creators').select('id,name,suburb,short,about,covers,styles,instagram,followers,videos,brands,photo').eq('show', true).order('featured', { ascending: false }).order('created_at').limit(500);
  if (error) { if (notSetUp(error)) return examples; console.error('Creators not loaded:', error.code, error.message); return []; }
  return data.length ? data.map(tidy) : examples;
}

// Swaps photo file names for private links that stop working after an hour.
export async function addPhotos(list) {
  const names = list.filter(c => c.photo).map(c => c.photo);
  if (!names.length) return list;
  const { data, error } = await connect().storage.from('creator-photos').createSignedUrls(names, 3600);
  if (error) console.error('Photos not loaded:', error.message);
  const urls = new Map((data ?? []).filter(x => x.signedUrl && !x.error).map(x => [x.path, x.signedUrl]));
  return list.map(c => ({ ...c, photo: urls.get(c.photo) }));
}

// 'none' (hasn't asked), 'waiting' or 'approved'. Checked on every visit, so unticking a brand works straight away.
export async function brandStatus(email) {
  if (!ready()) return 'none';
  const { data, error } = await connect().from('brand_access').select('approved').eq('email', email).maybeSingle();
  if (error) { console.error('Brand not checked:', error.code, error.message); return 'none'; }
  return !data ? 'none' : data.approved ? 'approved' : 'waiting';
}

// What this visitor is allowed to see. gate: null, 'login', 'ask' or 'waiting'.
export async function visibleCreators(me, preview) {
  const all = await loadCreators();
  const status = me?.roles.includes('brand') ? await brandStatus(me.email) : 'login';
  const gate = status === 'approved' ? null : status === 'none' ? 'ask' : status;
  return { list: gate ? all.slice(0, preview) : all, total: all.length, gate };
}
