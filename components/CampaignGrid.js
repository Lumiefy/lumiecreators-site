'use client';
import { useEffect, useRef, useState } from 'react';
import { finds } from '../lib/search.js';

const List = ({ items }) => <ul>{items.map(m => <li key={m}>{m}</li>)}</ul>;

// sheet: only the pop-up, without the card.
export function Campaign({ c, sheet }) {
  const box = useRef(null);
  const show = () => { if (!box.current.open) box.current.showModal(); };
  // A link such as /campaigns#wee-nam-kee opens that campaign.
  useEffect(() => {
    const read = () => { if (location.hash === '#' + c.id) show(); };
    read(); addEventListener('hashchange', read); return () => removeEventListener('hashchange', read);
  }, [c.id]);
  const popup = (
      <dialog ref={box} id={'d-' + c.id} className="inv sheet" aria-labelledby={'t-' + c.id} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div className="in">
          <div className="head">
            {c.logo && <img src={`/clients/${c.logo}.webp`} alt="" width="256" height="256" />}
            <div><h2 id={'t-' + c.id}>{c.venue}</h2><p className="k">{c.area}</p></div>
            <button type="button" className="x" onClick={() => box.current.close()}>Close</button>
          </div>
          <p className="lead">{c.about}</p>
          <dl><dt>You get</dt><dd><List items={c.get} /></dd><dt>You make</dt><dd><List items={c.make} /></dd><dt>When</dt><dd>{c.when}</dd>{c.by && <><dt>Apply by</dt><dd>{c.by}</dd></>}</dl>
          <a className="btn go" href={'#apply-' + c.id} onClick={() => box.current.close()}>Apply for this campaign</a>
          <p className="note">Your posts need to say the visit was gifted or hosted.</p>
        </div>
      </dialog>
  );
  return sheet ? popup : (
    <li>
      <button type="button" className="card" onClick={show} aria-haspopup="dialog">
        <span className="pic">{c.photo ? <img className="photo" src={`/campaigns/${c.photo}`} alt="" /> : c.logo && <img src={`/clients/${c.logo}.webp`} alt="" width="256" height="256" />}</span>
        <span className="name">{c.venue}</span><span>{c.short}</span><span className="more">View details</span>
      </button>
      {popup}
    </li>
  );
}
export default function CampaignGrid({ campaigns }) {
  const [search, setSearch] = useState('');
  const shown = campaigns.filter(c => finds(search, [c.venue, c.area, c.short, c.about, ...c.get, c.when, c.words]));
  return (
    <>
      <div className="find one" role="search"><div><label htmlFor="find">Search campaigns</label><input id="find" type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Try coffee, ramen or a suburb" autoComplete="off" maxLength={80} /></div></div>
      <div className="count"><p role="status">{shown.length} campaign{shown.length === 1 ? '' : 's'}</p>{search.trim() && <button type="button" onClick={() => setSearch('')}>Clear</button>}</div>
      {shown.length > 0 ? <ul className="cards">{shown.map(c => <Campaign key={c.id} c={c} />)}</ul> : <div className="none"><p className="lead">No campaigns match that right now. Try another word, or join below and we’ll match you.</p></div>}
    </>
  );
}
