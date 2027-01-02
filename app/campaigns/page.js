import CampaignGrid from '../../components/CampaignGrid.js';
import Lock from '../../components/Lock.js';
import { readSession } from '../../lib/session.js';
import LumieStrip from '../../components/LumieStrip.js';
import { aiReady } from '../../lib/lumie.js';
import Forms from '../../components/Forms.js';
import { site } from '../../lib/site.js';
import { openCampaigns, niceDate } from '../../lib/campaigns.js';

const title = 'For creators', description = 'See open campaigns with Melbourne restaurants, cafes and events, then pick one and apply. It’s free to join.';
export const metadata = { title, description, openGraph: { title: 'For creators | LumieCreators', description, url: '/campaigns', siteName: 'LumieCreators', locale: 'en_AU', type: 'website' } };

const STEPS = [['Join for free', 'Show us your work, your suburb and your style.'], ['Pick a campaign', 'Log in to see what’s open and apply, or wait for us to suggest one that suits you.'], ['Visit and create', 'We confirm the details first. Then you go in, enjoy it and share it.']];

// The page for creators: open campaigns, Ask Lumie, how it works and the form.
// Campaigns are only sent to creators who are logged in.
export const dynamic = 'force-dynamic';

export default async function Campaigns() {
  const all = openCampaigns(), me = site.login ? await readSession() : null;
  const allowed = !site.login || me?.roles.includes('creator'), open = allowed ? all : [];
  return (
    <main>
      <section className="sec inv camps"><div className="wrap">
        <h1>For creators</h1>
        <p className="lead">Visit Melbourne’s restaurants, cafes and events, and make content you’re proud of. It’s free to join.</p>
        <h2 className="open-now">{all.length ? 'Campaigns open now' : 'No campaigns open today'}</h2>
        {!all.length && <p className="lead">Join below and we’ll get in touch when something suits you.</p>}
        {!allowed && all.length > 0 && <Lock kind="campaigns" count={all.length} />}
        {open.length > 0 && <CampaignGrid campaigns={open.map(c => ({ ...c, by: c.closes && niceDate(c.closes) }))} />}
        {aiReady() && all.length > 0 && <LumieStrip as="creator">Not sure which one suits you? Lumie can help you choose, plan your reel and apply.</LumieStrip>}
      </div></section>
      <section className="sec inv how"><div className="wrap join"><h2>How it works</h2><ol className="steps">{STEPS.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol></div></section>
      <section className="sec" id="join"><div className="wrap join"><div><h2>Join us</h2><p className="lead">A real person on the LumieCreators team reads every one.</p></div><div><Forms only="creator" locked={site.login} campaigns={open.map(c => ({ id: c.id, venue: c.venue }))} /></div></div></section>
    </main>
  );
}
