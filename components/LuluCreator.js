'use client';
import { useState } from 'react';
import { LuluMascot } from './LuluMascot.js';
import LuluChat from './LuluChat.js';
import { useMe } from './Me.js';
import { LIMITS } from '../lib/options.js';

const HELLO = 'Hi, I’m Lulu, an AI helper. Want to find a campaign, plan your reel or write your application?';
const START = ['Which campaign suits me?', 'Give me a reel idea', 'Help me apply', 'Explain a campaign'];

// Ask Lulu for creators, on the Campaigns page. campaigns: [{ id, venue, short }].
export default function LuluCreator({ campaigns }) {
  const me = useMe();
  const [adult, setAdult] = useState(false);
  const [ok, setOk] = useState(false);
  const [found, setFound] = useState([]);
  const [draft, setDraft] = useState(null); // { text, campaign }
  const name = id => campaigns.find(c => c.id === id)?.venue;
  const open = id => { const d = document.getElementById('d-' + id); if (d && !d.open) d.showModal(); };
  // Forms.js listens for this.
  const use = () => dispatchEvent(new CustomEvent('lulu-application', { detail: draft }));
  return (
    <section className="ai for-creators" id="lulu" aria-labelledby="ai-title">
      <div><p className="k">AI helper for creators</p><div className="lulu-top"><h2 id="ai-title">Ask Lulu</h2><div className="pal"><LuluMascot /></div></div><p className="lead">Find a campaign that suits you, plan your reel and get help with your application.</p></div>
      {me === undefined ? <div className="ai-in"><p>One moment.</p></div>
        : !me?.roles.includes('creator') ? <div className="ai-in"><p>Log in as a creator to chat. It’s free.</p><a className="btn go" href="/login?as=creator&for=lulu">Log in as a creator</a></div>
        : !ok ? <div className="ai-in"><form onSubmit={e => { e.preventDefault(); if (adult) setOk(true); }}><p className="wide lead">Before you chat</p><div className="wide"><label className="agree"><input type="checkbox" checked={adult} onChange={e => setAdult(e.target.checked)} /><span>I’m 18 or over.</span></label></div><div className="wide send"><button className="go" disabled={!adult}>Start chatting</button></div></form></div>
        : <LuluChat hello={HELLO} start={START} extra={{ as: 'creator', adult: true }} wrote={d => d.application ? 'Application I wrote:\n' + d.application : ''}
            onAnswer={d => { if (d.matches.length) setFound(d.matches); if (d.application) setDraft({ text: d.application, campaign: d.campaign }); }} onRestart={() => { setFound([]); setDraft(null); }}
            note={`Lulu is AI and can be wrong, so check the campaign details. You can send ${LIMITS.creator} messages a day.`} />}
      {(found.length > 0 || draft) && <div className="ai-out">
        {found.length > 0 && <div className={draft ? undefined : 'all'}><h3>Campaigns to look at</h3><ol>{found.map(m => <li key={m.id} className="camp"><div><b>{name(m.id)}</b><p>{m.why}</p></div><div className="row"><button type="button" aria-label={`View ${name(m.id)}`} onClick={() => open(m.id)}>View details</button></div></li>)}</ol></div>}
        {draft && <div className={'plan' + (found.length ? '' : ' all')}><h3>Your application{name(draft.campaign) ? ' for ' + name(draft.campaign) : ''}</h3><p>{draft.text}</p></div>}
        {draft && <div className="plan-send"><p>Check that it’s all true and sounds like you. You can change it before you send it.</p><button type="button" className="go" onClick={use}>Put it in my application</button></div>}
      </div>}
    </section>
  );
}
