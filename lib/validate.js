import { campaigns } from './campaigns.js';
import { creators } from './creators.js';
import { CATEGORIES, AUDIENCES, GOALS, BUDGETS, STYLES } from './options.js';

const text = (v, max) => (typeof v === 'string' ? v.replace(/\u0000/g, '').trim().slice(0, max) : '');
const pick = (v, list) => (list.includes(v) ? v : null);
const many = (v, list) => (Array.isArray(v) ? [...new Set(v.filter(x => list.includes(x)))] : []);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Returns { table, row } or { errors: { field: message } }.
export function readSignup(body) {
  const kind = body?.kind, errors = {};
  const need = (key, value, message) => { if (!value || (Array.isArray(value) && !value.length)) errors[key] = message; return value; };
  if (kind !== 'brand' && kind !== 'creator') return { errors: { form: 'Choose brand or creator.' } };

  const row = {
    name: need('name', text(body.name, 100), 'Add your name.'),
    email: text(body.email, 200).toLowerCase(),
    suburb: need('suburb', text(body.suburb, 100), 'Add a suburb.')
  };
  if (!EMAIL.test(row.email)) errors.email = 'Add an email address we can reply to.';
  if (body.consent !== true) errors.consent = 'Tick this so we can contact you.';

  if (kind === 'brand') {
    const wants = creators.filter(c => Array.isArray(body.creators) && body.creators.includes(c.id)).map(c => c.name);
    Object.assign(row, {
      business: need('business', text(body.business, 150), 'Add your business name.'),
      phone: text(body.phone, 40) || null,
      category: need('category', pick(body.category, CATEGORIES), 'Choose the closest one.'),
      budget: need('budget', pick(body.budget, BUDGETS), 'Choose a budget.'),
      audience: pick(body.audience, AUDIENCES) ?? 'Anyone',
      goal: need('goal', pick(body.goal, GOALS), 'Choose a goal.'),
      message: text(body.message, 2000) || null,
      team_notes: wants.length ? 'Picked creators: ' + wants.join(', ') : null
    });
  } else {
    const applied = campaigns.find(c => c.id === body.campaign);
    const followers = text(String(body.followers ?? ''), 12).replace(/[\s,]/g, '');
    if (followers && !/^\d{1,9}$/.test(followers)) errors.followers = 'Use numbers only, such as 4200.';
    Object.assign(row, {
      handle: need('handle', text(body.handle, 200), 'Add your Instagram or TikTok.'),
      work_link: text(body.work_link, 500) || null,
      followers: followers && !errors.followers ? Number(followers) : null,
      categories: need('categories', many(body.categories, CATEGORIES), 'Choose at least one.'),
      styles: many(body.styles, STYLES),
      rate: text(body.rate, 100) || null,
      message: text(body.message, 2000) || null,
      team_notes: [applied && 'Applied for: ' + applied.venue, body.public_profile === true && 'Yes to public profile'].filter(Boolean).join('. ') || null,
      is_adult: body.is_adult === true
    });
    if (!row.is_adult) errors.is_adult = 'Creators need to be 18 or over.';
  }
  return Object.keys(errors).length ? { errors } : { table: kind + '_signups', row };
}
