import { redirect } from 'next/navigation';
import LumiePage from '../../components/LumiePage.js';
import { aiReady } from '../../lib/lumie.js';
import { openCampaigns, niceDate } from '../../lib/campaigns.js';
import { addPhotos, visibleCreators } from '../../lib/people.js';
import { readSession } from '../../lib/session.js';
import { site } from '../../lib/site.js';

const title = 'Ask Lumie', description = 'Our AI helper. Brands get a campaign idea, a brief and creators who fit. Creators get help finding a campaign and applying.';
export const metadata = { title, description, openGraph: { title: 'Ask Lumie | LumieCreators', description, url: '/lumie', siteName: 'LumieCreators', locale: 'en_AU', type: 'website' } };
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }) {
  if (!aiReady()) redirect('/#lumie');
  const q = await searchParams, me = await readSession();
  const { list, total, gate } = await visibleCreators(me, site.preview);
  // Without a choice in the link, go by how they logged in.
  const start = q.as === 'brand' || q.as === 'creator' ? q.as : me?.roles.includes('creator') && !me.roles.includes('brand') ? 'creator' : 'brand';
  return <main><LumiePage start={start} creators={await addPhotos(list)} total={total} gate={gate} locked={site.login} creatorIn={!!me?.roles.includes('creator')} campaigns={(!site.login || me?.roles.includes('creator') ? openCampaigns() : []).map(c => ({ ...c, by: c.closes && niceDate(c.closes) }))} /></main>;
}
