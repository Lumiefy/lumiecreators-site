import Forms from '../../components/Forms.js';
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
        {open.map(c => <article className="camp" key={c.id}>
          <div className="who">{c.logo && <img src={`/clients/${c.logo}.webp`} alt="" width="256" height="256" />}<div><h3>{c.venue}</h3><p className="k">{c.area}</p></div></div>
          <div><p className="lead">{c.about}</p>
            <dl><dt>You get</dt><dd><ul>{c.get.map(m => <li key={m}>{m}</li>)}</ul></dd><dt>You make</dt><dd><ul>{c.make.map(m => <li key={m}>{m}</li>)}</ul></dd><dt>When</dt><dd>{c.when}</dd>{c.closes && <><dt>Apply by</dt><dd>{niceDate(c.closes)}</dd></>}</dl>
            <a className="btn go" href={'#apply-' + c.id}>Apply for this campaign</a><p className="note">Your posts need to say the meal was gifted or hosted.</p></div>
        </article>)}
      </div></section>
      <section className="sec" id="join"><div className="wrap join"><div><h2>Apply</h2><p className="lead">A real person on the Lumie team reads every one.</p></div><div><Forms only="creator" campaigns={open.map(c => ({ id: c.id, venue: c.venue }))} /></div></div></section>
    </main>
  );
}
