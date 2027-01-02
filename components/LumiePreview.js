import BotBar from './BotBar.js';
import { LumieMascot, LumieFace } from './LumieMascot.js';

// An example chat with Ask Lumie. on: true once the real chat works.
const CHAT = [['them', 'Hi, I’m Lumie, an AI campaign helper. What would you like to promote?'], ['you', 'Our new summer menu'], ['them', 'Lovely. Who would you like to see come through the door?'], ['you', 'Students, on quiet weeknights'], ['them', 'How about a “dinner under $20” reel? I’ll write your brief and find creators who fit.']];
const STEPS = [['Tell Lumie what you want', 'A new menu, an opening, or more people on a quiet Tuesday.'], ['Get an idea and a brief', 'Lumie suggests a campaign and writes it up for you.'], ['Meet creators who fit', 'See who suits your place, and why. Then our team sets it up.']];

// main: the bigger version for the home page.
export default function LumiePreview({ on, main }) {
  return (
    <section className={'ai' + (main ? ' big' : '')} id="lumie" aria-labelledby="ai-title">
      <div><p className="k">{on ? 'AI helper for brands and creators' : 'AI helper for brands, coming soon'}</p><div className="lumie-top"><h2 id="ai-title">Ask Lumie</h2><div className="pal"><LumieMascot /></div></div>
        <p className="lead">{on ? 'Brands get a campaign idea, a brief and creators who fit. Creators get help finding a campaign and applying.' : 'Not sure which creators to work with? Have a quick chat with Lumie and get a plan for your venue.'}</p>
        {on ? <div className="row"><a className="btn go" href="/lumie?as=brand">I’m a brand</a><a className="btn" href="/lumie?as=creator">I’m a creator</a></div> : <a className="btn go" href="/#brand">Tell our team for now</a>}</div>
      <div className="ai-in"><div className="bot"><BotBar><span className="k tag">Example chat</span></BotBar><div className="talk show">{CHAT.map(([who, text]) => <p key={text} className={who}>{who === 'them' && <LumieFace />}{text}</p>)}</div></div></div>
      <ol className="ai-steps">{STEPS.map(([a, b], i) => <li key={a}><span className="k">{i + 1}</span><h3>{a}</h3><p>{b}</p></li>)}</ol>
    </section>
  );
}
