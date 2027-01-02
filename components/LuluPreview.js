import { LuluMascot, LuluFace } from './LuluMascot.js';

// An example chat with Ask Lulu. on: true once the real chat works.
const CHAT = [['them', 'Hi, I’m Lulu, an AI campaign helper. What would you like to promote?'], ['you', 'Our new summer menu'], ['them', 'Lovely. Who would you like to see come through the door?'], ['you', 'Students, on quiet weeknights'], ['them', 'How about a “dinner under $20” reel? I’ll write your brief and find creators who fit.']];
const STEPS = [['Tell Lulu what you want', 'A new menu, an opening, or more people on a quiet Tuesday.'], ['Get an idea and a brief', 'Lulu suggests a campaign and writes it up for you.'], ['Meet creators who fit', 'See who suits your place, and why. Then our team sets it up.']];

// main: the bigger version for the home page.
export default function LuluPreview({ on, main }) {
  return (
    <section className={'ai' + (main ? ' big' : '')} id="lulu" aria-labelledby="ai-title">
      <div><p className="k">{on ? 'AI helper for brands' : 'AI helper for brands, coming soon'}</p><div className="lulu-top"><h2 id="ai-title">Ask Lulu</h2><div className="pal"><LuluMascot /></div></div>
        <p className="lead">Not sure which creators to work with? Have a quick chat with Lulu and get a plan for your venue.</p>
        <a className="btn go" href={on ? '/creators#lulu' : '/#brand'}>{on ? 'Chat to Lulu' : 'Tell our team for now'}</a>{on && main && <p className="also">Are you a creator? <a href="/campaigns#lulu">Lulu can help you too</a></p>}</div>
      <div className="ai-in"><p className="k">Example chat</p><div className="talk show">{CHAT.map(([who, text]) => <p key={text} className={who}>{who === 'them' && <LuluFace />}{text}</p>)}</div></div>
      <ol className="ai-steps">{STEPS.map(([a, b], i) => <li key={a}><span className="k">{i + 1}</span><h3>{a}</h3><p>{b}</p></li>)}</ol>
    </section>
  );
}
