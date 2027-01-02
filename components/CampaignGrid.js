'use client';
import { useEffect, useRef } from 'react';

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
export default function CampaignGrid({ campaigns }) { return <ul className="cards">{campaigns.map(c => <Campaign key={c.id} c={c} />)}</ul>; }
