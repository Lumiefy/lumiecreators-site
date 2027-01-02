import CreatorPicker from '../../components/CreatorPicker.js';
import { visibleCreators, addPhotos } from '../../lib/people.js';
import { aiReady } from '../../lib/lumie.js';
import { readSession } from '../../lib/session.js';
import { site } from '../../lib/site.js';

const title = 'Creators', description = 'Browse Melbourne food and lifestyle creators and pick the ones you’d like for your campaign.';
export const metadata = { title, description, openGraph: { title: 'Creators | LumieCreators', description, url: '/creators', siteName: 'LumieCreators', locale: 'en_AU', type: 'website' } };

export const dynamic = 'force-dynamic';

export default async function Creators() {
  // Only an approved brand's browser ever receives the full list.
  const { list, total, gate } = await visibleCreators(site.login ? await readSession() : null, site.preview);
  return <main><CreatorPicker creators={await addPhotos(list)} total={total} gate={gate} ai={aiReady()} /></main>;
}
