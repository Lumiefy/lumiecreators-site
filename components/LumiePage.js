'use client';
import { useState } from 'react';
import Forms from './Forms.js';
import Gate from './Gate.js';
import Lumie from './Lumie.js';
import LumieCreator from './LumieCreator.js';
import { Creator, Pic } from './CreatorPicker.js';
import { Campaign } from './CampaignGrid.js';

const Switch = ({ as, set }) => <div className="switch" role="group" aria-label="I am a">
  <button type="button" aria-pressed={as === 'brand'} onClick={() => set('brand')}>I’m a brand</button>
  <button type="button" aria-pressed={as === 'creator'} onClick={() => set('creator')}>I’m a creator</button>
</div>;

// The Ask Lumie page. Brands and creators each get their own chat, results and form.
export default function LumiePage({ start, creators, total, gate, campaigns, locked, creatorIn }) {
  const [as, setAs] = useState(start);
  const [picks, setPicks] = useState([]);
  const [brief, setBrief] = useState('');
  const sample = creators[0]?.sample, brand = as === 'brand';
  const toggle = id => setPicks(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  const open = id => { const d = document.getElementById('p-' + id); if (d && !d.open) d.showModal(); };
  const change = x => { if (x === as) return; setAs(x); setBrief(''); setPicks([]); history.replaceState(history.state, '', '/lumie?as=' + x); };
  return (
    <>
      <section className="sec inv camps lumie-page"><div className="wrap">
        <h1>Ask Lumie</h1>
        <p className="lead">Lumie is our AI helper. Tell us who you are and start chatting. No login needed until your results are ready.</p>
        <Switch as={as} set={change} />
        {brand ? <>
          <Lumie gate={gate} sample={sample} onBrief={setBrief}>{m => {
            const c = creators.find(x => x.id === m.id), on = picks.includes(m.id);
            return c && <li key={m.id}><span className="face"><Pic c={c} /></span><div><b>{sample ? c.short : c.name}</b><span className="k">{c.suburb}</span><p>{m.why}</p></div>
              <div className="row"><button type="button" aria-label={`View ${c.name}`} onClick={() => open(c.id)}>View profile</button>{!c.sample && <button type="button" className={'pick' + (on ? ' go' : '')} aria-pressed={on} aria-label={`Pick ${c.name}`} onClick={() => toggle(c.id)}>{on ? 'Picked' : 'Pick'}</button>}</div></li>;
          }}</Lumie>
          {(gate === 'ask' || gate === 'waiting') && <Gate step={gate} total={total} sample={sample} lumie />}
          {creators.map(c => <Creator key={c.id} c={c} on={picks.includes(c.id)} toggle={toggle} sheet />)}
        </> : <>
          <LumieCreator campaigns={campaigns} full={creatorIn} />
          {campaigns.map(c => <Campaign key={c.id} c={c} sheet />)}
        </>}
      </div></section>
      <section className="sec" id="join"><div className="wrap join"><div><h2>{brand ? 'Your campaign' : 'Join us'}</h2><p className="lead">A real person on the LumieCreators team reads every one.</p></div><div>{brand
        ? <Forms key={'brand' + brief} only="brand" message={brief} picked={creators.filter(c => picks.includes(c.id))} onDrop={toggle} onSent={() => setPicks([])} />
        : <Forms key="creator" only="creator" locked={locked} campaigns={campaigns.map(c => ({ id: c.id, venue: c.venue }))} />}</div></div></section>
    </>
  );
}
