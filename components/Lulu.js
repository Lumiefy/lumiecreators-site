'use client';
import { useState } from 'react';
import { LuluMascot } from './LuluMascot.js';
import LuluChat from './LuluChat.js';
import { LIMITS } from '../lib/options.js';

const HELLO = 'Hi, I’m Lulu, an AI campaign helper. What would you like to promote?';
const START = ['A new menu', 'A venue opening', 'Quiet weeknights', 'An event'];

// children: turns a match ({ id, why }) into a row.
export default function Lulu({ gate, sample, onBrief, children }) {
  const [plan, setPlan] = useState(null);
  return (
    <section className="ai" id="lulu" aria-labelledby="ai-title">
      <div><p className="k">AI helper for brands</p><div className="lulu-top"><h2 id="ai-title">Plan your campaign</h2><div className="pal"><LuluMascot /></div></div><p className="lead">Tell Lulu what you want to promote. You’ll get a campaign idea, a written brief and creators who fit.</p></div>
      {gate ? <div className="ai-in"><p>Ask Lulu is for approved brands.</p><a className="btn go" href={gate === 'login' ? '/login?as=brand&for=lulu' : '#access'}>{gate === 'login' ? 'Log in as a brand' : 'See your access'}</a></div> : (
        <LuluChat hello={HELLO} start={START} wrote={d => d.brief ? 'Brief I sent:\n' + d.brief : ''} onAnswer={d => { if (d.brief) { setPlan(d); onBrief(d.brief); } }} onRestart={() => { setPlan(null); onBrief(''); }}
          note={`Lulu is AI and can be wrong. Our team confirms prices, dates and who’s free. You can send ${LIMITS.brand} messages a day.`} />
      )}
      {plan && <div className="ai-out">
        <div className="plan"><h3>Your campaign brief</h3><p>{plan.brief}</p></div>
        <div><h3>{plan.matches.length ? 'Creators who fit' : 'No strong match yet'}</h3>
          {plan.matches.length > 0 ? <ol>{plan.matches.map(m => children(m))}</ol> : <p>Send us the brief and we’ll look for someone.</p>}
          {sample && <p className="note">These are example profiles, so this only shows how it works.</p>}</div>
        <div className="plan-send"><p>Happy with it? We’ve copied the brief into the form below.</p><a className="btn go" href="#join">Send it to our team</a></div>
      </div>}
    </section>
  );
}
