import Forms from '../components/Forms.js';
import LumiePreview from '../components/LumiePreview.js';
import { aiReady } from '../lib/lumie.js';
import Reels from '../components/Reels.js';
import { reels } from '../lib/reels.js';
import { site } from '../lib/site.js';
import { clients } from '../lib/clients.js';
import { openCampaigns } from '../lib/campaigns.js';

// Check once an hour so closed campaigns come off the form.
export const revalidate = 3600;

const WAVES = [[8,10,26,.5],[52,40,20,.8],[98,0,12,.42],[662,20,14,.38],[708,50,24,.8],[752,0,30,.5]];
const TICK = ['Reels','Venue launches','Tastings','Shop visits','Weekends away','Events'];
const BRAND = [['Tell us about it','Your venue, budget, audience and goal. It takes about two minutes.'],['Meet your matches','Our team hand-picks creators who suit your place and the people you want to reach.'],['They visit and create','You agree the details first, then they come in, experience it and share it.']];
const CREATOR = [['Apply for free','Show us your work, your suburb and your style.'],['Get matched','We’ll be in touch when a paid collab, hosted meal, launch or event suits you.'],['Make something good','Build your portfolio and lasting relationships with venues.']];
const FAQ = [
  ['Do creators need a big following?','No. We care about quality, authentic content over follower count.'],
  ['Is it free to join?','Yes, applying is free for creators.'],
  ['What does it cost a brand?','It depends on the collab. You’ll see the creator’s fee and our commission before you agree to anything.'],
  ['What kinds of collabs are there?','Hosted dining experiences, exclusive events, launches and paid opportunities.'],
  ['Where are you based?','Melbourne, working with creators and venues across Australia.']
];
const Steps = ({ list }) => <ol className="steps">{list.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol>;

export default function Home() {
  const open = openCampaigns();
  return (
    <main>
      <section className="hero inv">
        <svg viewBox="0 0 1200 760" preserveAspectRatio="none" aria-hidden="true">
          <defs><filter id="bl" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="11" /></filter>
          <linearGradient id="sv"><stop offset="0" stopColor="#999" /><stop offset=".3" stopColor="#0c0c0c" /><stop offset=".55" stopColor="#c9c9c2" /><stop offset=".8" stopColor="#1c1c1c" /><stop offset="1" stopColor="#8a8a84" /></linearGradient></defs>
          <g filter="url(#bl)" fill="none" stroke="url(#sv)">{WAVES.map(([y, d, w, o]) => <path key={y} d={`M-60 ${y} C 180 ${y - 70 + d}, 330 ${y + 60}, 560 ${y - 10} S 980 ${y + 70 - d}, 1280 ${y - 40}`} strokeWidth={w} opacity={o} />)}</g>
        </svg>
        <div className="wrap"><p className="k">Melbourne creators, matched by Lumiefy</p><h1>Need a <em>creator</em>?<br />Need a <em>collab</em>?<br /><em>Ask Lumie.</em></h1>
          <p className="lead">We connect food and lifestyle creators with the restaurants, cafes, shops and events worth talking about.</p>
          <div className="row"><a className="btn go" href="#brand">I’m a brand</a><a className="btn" href="#creator">I’m a creator</a></div></div>
      </section>

      <section className="sec inv lumie-home"><div className="wrap"><LumiePreview on={aiReady()} main /></div></section>

      <section className="sec" id="reels"><div className="wrap">
        <div className="top"><h2>Made by real creators</h2><a className="btn" href={site.instagram}>@lumiecreators</a></div>
        {reels.length > 0 && <Reels reels={reels} />}
        <div className="ig"><iframe src={site.instagram + 'embed/'} title="Latest creator videos from @lumiecreators on Instagram" loading="lazy" scrolling="no" allow="encrypted-media; picture-in-picture" allowFullScreen /></div>
        <p className="lead">The latest from our creators. Tap a video to watch it on Instagram.</p>
        <a className="btn go to-gallery" href="/gallery">Explore the gallery</a>
      </div></section>

      <div className="tick inv" aria-hidden="true"><div>{[0, 1, 2, 3].flatMap(n => TICK.map(t => <span key={n + t}>{t}</span>))}</div></div>

      <section className="sec"><div className="wrap two">
        <div className="stat"><p className="k">In 2026 Lumiefy teamed up with</p><b>2,600</b><h3>CREATORS</h3></div>
        <div className="stat"><p className="k">And worked with</p><b>60+</b><h3>BRANDS</h3></div>
      </div>
        <div className="wrap clients"><h2>Brands we’ve worked with</h2><p className="lead">Some of the restaurants, cafes, food brands and events on Lumiefy’s client list.</p>
          <ul>{clients.map(c => <li key={c.name}>{c.logo ? <img src={`/clients/${c.logo}.webp`} alt={c.name} className={c.bright ? "bright" : undefined} width="256" height="256" loading="lazy" /> : <span>{c.name}</span>}</li>)}</ul></div>
      </section>

      <section className="sec inv"><div className="wrap two">
        <div><h2>For brands</h2><Steps list={BRAND} /><a className="btn go" href="#brand">Find me creators</a></div>
        <div><h2>For creators</h2><Steps list={CREATOR} /><div className="row"><a className="btn go" href="/campaigns">See open campaigns</a><a className="btn" href="#creator">Join</a></div></div>
      </div></section>

      <section className="sec" id="join"><div className="wrap join"><div><h2>Tell us about you</h2><p className="lead">A real person on the LumieCreators team reads every one.</p></div><div><Forms campaigns={site.login ? [] : open.map(c => ({ id: c.id, venue: c.venue }))} /></div></div></section>

      <section className="sec inv"><div className="wrap join"><h2>Questions</h2><div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
    </main>
  );
}
