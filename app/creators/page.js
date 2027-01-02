import CreatorPicker from '../../components/CreatorPicker.js';
import { creators, examples } from '../../lib/creators.js';
import { readSession } from '../../lib/session.js';
import { site } from '../../lib/site.js';

const title = 'Creators', description = 'Browse Melbourne food and lifestyle creators and pick the ones you’d like for your campaign.';
export const metadata = { title, description, openGraph: { title: 'Creators | LumieCreators', description, url: '/creators', siteName: 'LumieCreators', locale: 'en_AU', type: 'website' } };

export default async function Creators() {
  const all = creators.length ? creators : examples;
  // Only send the full list to a brand who has logged in. Nobody else's browser ever receives it.
  const me = site.login ? await readSession() : null;
  const locked = site.login && !me?.roles.includes('brand') && all.length > site.preview;
  return <main><CreatorPicker creators={locked ? all.slice(0, site.preview) : all} total={all.length} locked={locked} /></main>;
}
