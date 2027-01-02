import CampaignGrid from '../../components/CampaignGrid.js';
import LuluStrip from '../../components/LuluStrip.js';
import { aiReady } from '../../lib/lulu.js';
import Forms from '../../components/Forms.js';
import { site } from '../../lib/site.js';
import { openCampaigns, niceDate } from '../../lib/campaigns.js';

const title = 'Campaigns', description = 'Open creator campaigns with Melbourne restaurants, cafes and events. Pick one and apply for free.';
export const metadata = { title, description, openGraph: { title: 'Campaigns | LumieCreators', description, url: '/campaigns', siteName: 'LumieCreators', locale: 'en_AU', type: 'website' } };

// Check once an hour so closed campaigns come off the page.
export const revalidate = 3600;

export default function Campaigns() {
  const open = openCampaigns();
  return (
    <main>
      <section className="sec inv camps"><div className="wrap">
        <h1>Campaigns{open.length > 0 && <><br />open now</>}</h1>
        <p className="lead">{open.length ? 'Creators, pick one and apply. It’s free.' : 'Nothing is open right now. Apply below and we’ll get in touch when something suits you.'}</p>
        {open.length > 0 && <CampaignGrid campaigns={open.map(c => ({ ...c, by: c.closes && niceDate(c.closes) }))} />}
        {aiReady() && open.length > 0 && <LuluStrip as="creator">Not sure which one suits you? Lulu can help you choose, plan your reel and apply.</LuluStrip>}
      </div></section>
      <section className="sec" id="join"><div className="wrap join"><div><h2>Apply</h2><p className="lead">A real person on the Lumie team reads every one.</p></div><div><Forms only="creator" locked={site.login} campaigns={open.map(c => ({ id: c.id, venue: c.venue }))} /></div></div></section>
    </main>
  );
}
