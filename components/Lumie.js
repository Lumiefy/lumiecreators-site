'use client';
import { useState } from 'react';
import { LumieMascot } from './LumieMascot.js';
import LumieChat from './LumieChat.js';
import LumieResults from './LumieResults.js';
import { LIMITS } from '../lib/options.js';

const HELLO = 'Hi, I’m Lumie, an AI campaign helper. What would you like to promote?';
const START = ['A new menu', 'A venue opening', 'Quiet weeknights', 'An event'];

// children: turns a match ({ id, why }) into a row.
export default function Lumie({ gate, sample, onBrief, children }) {
  const [plan, setPlan] = useState(null);
  const [ready, setReady] = useState(false); // time to log in and see the results
  return (
    <section className="ai" id="lumie" aria-labelledby="ai-title">
      <div><p className="k">AI helper for brands</p><div className="lumie-top"><h2 id="ai-title">Plan your campaign</h2><div className="pal"><LumieMascot /></div></div><p className="lead">Tell Lumie what you want to promote. You’ll get a campaign idea, a written brief and creators who fit.</p></div>
      <LumieChat hello={HELLO} start={START} as="brand" full={gate !== 'login'} wrote={d => d.brief ? 'Brief I sent:\n' + d.brief : ''} onAnswer={d => { if (d.brief) { setPlan(d); onBrief(d.brief); } setReady(!!d.ready); }} onRestart={() => { setPlan(null); setReady(false); onBrief(''); }}
        note={`Lumie is AI and can be wrong. Our team confirms prices, dates and who’s free. You can send ${LIMITS[gate === 'login' ? 'guest' : gate ? 'newBrand' : 'brand']} messages a day.`} />
      {ready && <LumieResults as="brand" />}
      {plan && <div className="ai-out">
        <div className="plan"><h3>Your campaign brief</h3><p>{plan.brief}</p></div>
        <div><h3>{plan.matches.length ? 'Creators who fit' : 'No strong match yet'}</h3>
          {plan.matches.length > 0 ? <ol>{plan.matches.map(m => children(m))}</ol> : <p>Send us the brief and we’ll look for someone.</p>}
          {!sample && gate && <p className="note">These are from our preview. <a href="#access">{gate === 'waiting' ? 'Once we’ve approved you' : 'Ask for access'}</a>{gate === 'waiting' ? ', Lumie can choose from everyone.' : ' so Lumie can choose from everyone.'}</p>}
          {sample && <p className="note">These are example profiles, so this only shows how it works.</p>}</div>
        <div className="plan-send"><p>Happy with it? We’ve copied the brief into the form below.</p><a className="btn go" href="#join">Send it to our team</a></div>
      </div>}
    </section>
  );
}
