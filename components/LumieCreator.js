'use client';
import { useState } from 'react';
import { LumieMascot } from './LumieMascot.js';
import LumieChat from './LumieChat.js';
import LumieResults from './LumieResults.js';
import { LIMITS } from '../lib/options.js';

const HELLO = 'Hi, I’m Lumie, an AI helper. Want to find a campaign, plan your reel or write your application?';
const START = ['Which campaign suits me?', 'Give me a reel idea', 'Help me apply', 'Explain a campaign'];

// Ask Lumie for creators, on the Ask Lumie page. campaigns: [{ id, venue }]. full: they're logged in.
export default function LumieCreator({ campaigns, full }) {
  const [ready, setReady] = useState(false); // time to log in and see the results
  const [found, setFound] = useState([]);
  const [draft, setDraft] = useState(null); // { text, campaign }
  const name = id => campaigns.find(c => c.id === id)?.venue;
  const open = id => { const d = document.getElementById('d-' + id); if (d && !d.open) d.showModal(); };
  // Forms.js listens for this.
  const use = () => dispatchEvent(new CustomEvent('lumie-application', { detail: draft }));
  return (
    <section className="ai" id="lumie" aria-labelledby="ai-title">
      <div><p className="k">AI helper for creators</p><div className="lumie-top"><h2 id="ai-title">Find your next collab</h2><div className="pal"><LumieMascot /></div></div><p className="lead">Find a campaign that suits you, plan your reel and get help with your application.</p></div>
      <LumieChat hello={HELLO} start={START} as="creator" full={full} wrote={d => d.application ? 'Application I wrote:\n' + d.application : ''}
        onAnswer={d => { if (d.matches?.length) setFound(d.matches); if (d.application) setDraft({ text: d.application, campaign: d.campaign }); setReady(!!d.ready); }} onRestart={() => { setFound([]); setDraft(null); setReady(false); }}
        note={`Lumie is AI and can be wrong, so check the campaign details. For creators aged 18 and over. You can send ${LIMITS[full ? 'creator' : 'guest']} messages a day.`} />
      {ready && <LumieResults as="creator" />}
      {(found.length > 0 || draft) && <div className="ai-out">
        {found.length > 0 && <div className={draft ? undefined : 'all'}><h3>Campaigns to look at</h3><ol>{found.map(m => <li key={m.id} className="camp"><div><b>{name(m.id)}</b><p>{m.why}</p></div><div className="row"><button type="button" aria-label={`View ${name(m.id)}`} onClick={() => open(m.id)}>View details</button></div></li>)}</ol></div>}
        {draft && <div className={'plan' + (found.length ? '' : ' all')}><h3>Your application{name(draft.campaign) ? ' for ' + name(draft.campaign) : ''}</h3><p>{draft.text}</p></div>}
        {draft && <div className="plan-send"><p>Check that it’s all true and sounds like you. You can change it before you send it.</p><button type="button" className="go" onClick={use}>Put it in my application</button></div>}
      </div>}
    </section>
  );
}
