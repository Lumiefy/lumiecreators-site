'use client';
import { Fragment, useEffect, useRef, useState } from 'react';
import { finds } from '../lib/search.js';
import Forms from './Forms.js';
import Gate from './Gate.js';
import Lock from './Lock.js';
import LumiePreview from './LumiePreview.js';
import LumieStrip from './LumieStrip.js';

export const Pic = ({ c }) => c.sample ? <span className="k">Photo</span> : c.photo ? <img className="photo" src={c.photo} alt="" /> : <span className="initial">{c.name[0]}</span>;

// sheet: only the pop-up, without the card.
export function Creator({ c, on, toggle, sheet }) {
  const box = useRef(null);
  const show = () => { if (!box.current.open) box.current.showModal(); };
  // A link such as /creators#mia opens that profile.
  useEffect(() => {
    const read = () => { if (location.hash === '#' + c.id) show(); };
    read(); addEventListener('hashchange', read); return () => removeEventListener('hashchange', read);
  }, [c.id]);
  const popup = (
      <dialog ref={box} id={'p-' + c.id} className="inv sheet" aria-labelledby={'t-' + c.id} onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div className="in">
          <div className="head">
            <span className="face"><Pic c={c} /></span>
            <div><h2 id={'t-' + c.id}>{c.name}</h2><p className="k">{c.suburb}</p></div>
            <button type="button" className="x" onClick={() => box.current.close()}>Close</button>
          </div>
          <p className="lead">{c.about}</p>
          <dl>
            <dt>Covers</dt><dd>{c.covers.join(', ')}</dd>
            {c.styles?.length > 0 && <><dt>Style</dt><dd>{c.styles.join(', ')}</dd></>}
            {c.followers && <><dt>Followers</dt><dd>{c.followers.toLocaleString('en-AU')}</dd></>}
            {c.details?.map(([a, b]) => <Fragment key={a}><dt>{a}</dt><dd>{b}</dd></Fragment>)}
            {c.handle && <><dt>Instagram</dt><dd><a href={`https://www.instagram.com/${c.handle}/`} target="_blank" rel="noreferrer">@{c.handle}</a></dd></>}
            {c.work?.length > 0 && <><dt>Work</dt><dd><ul>{c.work.map(w => <li key={w.url}><a href={w.url} target="_blank" rel="noreferrer">{w.label}</a></li>)}</ul></dd></>}
            {c.brands?.length > 0 && <><dt>Brands</dt><dd>{c.brands.join(', ')}</dd></>}
          </dl>
          {c.sample ? <p className="note">This is an example profile. Real creators are coming soon.</p> : <button type="button" className={on ? '' : 'go'} onClick={() => { toggle(c.id); box.current.close(); }}>{on ? `Remove ${c.name}` : `Pick ${c.name}`}</button>}
        </div>
      </dialog>
  );
  return sheet ? popup : (
    <li>
      <button type="button" className="card" onClick={show} aria-haspopup="dialog">
        <span className="pic tall"><Pic c={c} /></span>
        <span className="name">{c.name}</span><span>{c.short}</span><span className="more">View profile</span>
      </button>
      {!c.sample && <button type="button" className={'pick' + (on ? ' go' : '')} aria-pressed={on} aria-label={`Pick ${c.name}`} onClick={() => toggle(c.id)}>{on ? 'Picked' : 'Pick'}</button>}
      {popup}
    </li>
  );
}

const matches = (c, search) => finds(search, [c.name, c.suburb, c.short, c.handle, c.sample ? '' : c.about, ...c.covers, ...(c.styles ?? []), ...(c.brands ?? [])]);

const SIZES = [['Under 5,000', 0, 5000], ['5,000 to 20,000', 5000, 20000], ['20,000 or more', 20000, Infinity]];
const Choose = ({ id, label, value, set, list }) => <div><label htmlFor={id}>{label}</label><select id={id} value={value} onChange={e => set(e.target.value)}><option value="">Any</option>{list.map(x => <option key={x}>{x}</option>)}</select></div>;

export default function CreatorPicker({ creators, total, gate, ai }) {
  const [picks, setPicks] = useState([]);
  const [cover, setCover] = useState('');
  const [search, setSearch] = useState('');
  const [style, setStyle] = useState('');
  const [suburb, setSuburb] = useState('');
  const [size, setSize] = useState('');
  const clear = () => { setSearch(''); setCover(''); setStyle(''); setSuburb(''); setSize(''); };
  const toggle = id => setPicks(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  const covers = [...new Set(creators.flatMap(c => c.covers))];
  const sample = creators[0]?.sample;
  const styles = [...new Set(creators.flatMap(c => c.styles ?? []))].sort();
  const suburbs = [...new Set(creators.map(c => c.suburb))].sort();
  const range = SIZES.find(([name]) => name === size);
  const filtered = search.trim() || cover || style || suburb || size;
  const shown = creators.filter(c => (!cover || c.covers.includes(cover)) && (!style || c.styles?.includes(style)) && (!suburb || c.suburb === suburb) && (!range || (c.followers >= range[1] && c.followers < range[2])) && matches(c, search));
  const picked = creators.filter(c => picks.includes(c.id));
  return (
    <>
      <section className="sec inv camps"><div className="wrap">
        <h1>{creators.length ? <>Choose your<br />creators</> : 'Creators'}</h1>
        <p className="lead">{sample ? 'Real profiles are coming soon. These examples show how they’ll look. Tell us what you need below and we’ll hand-pick creators for you.' : creators.length ? 'Brands, pick the creators you like and tell us about your campaign. We’ll check they’re free and get back to you.' : 'Profiles are on their way. Tell us what you need below and we’ll hand-pick creators for you.'}</p>
        {!ai && <LumiePreview />}
        {ai && <LumieStrip as="brand">Not sure who to pick? Lumie can suggest an idea, write your brief and find creators who fit.</LumieStrip>}
        {!gate && creators.length > 0 && <div className="find" role="search"><div><label htmlFor="find">Search creators</label><input id="find" type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Try desserts, events or a suburb" autoComplete="off" maxLength={80} /></div>
          {styles.length > 1 && <Choose id="style" label="Style" value={style} set={setStyle} list={styles} />}
          {suburbs.length > 1 && <Choose id="area" label="Suburb" value={suburb} set={setSuburb} list={suburbs} />}
          {creators.some(c => c.followers) && <Choose id="size" label="Followers" value={size} set={setSize} list={SIZES.map(x => x[0])} />}
        </div>}
        {!gate && covers.length > 1 && <div className="row filter" role="group" aria-label="Show creators who cover">{['', ...covers].map(x => <button type="button" key={x} className={cover === x ? 'go' : ''} aria-pressed={cover === x} onClick={() => setCover(x)}>{x || 'All'}</button>)}</div>}
        {!gate && creators.length > 0 && <div className="count"><p role="status">{shown.length} {sample ? 'example' : 'creator'}{shown.length === 1 ? '' : 's'}</p>{filtered && <button type="button" onClick={clear}>Clear filters</button>}</div>}
        {shown.length > 0 && <ul className="cards">{shown.map(c => <Creator key={c.id} c={c} on={picks.includes(c.id)} toggle={toggle} />)}</ul>}
        {creators.length > 0 && !shown.length && <div className="none"><p className="lead">No creators match that yet. Try fewer filters, or tell us who you need below.</p></div>}
        {gate && total > creators.length && <Lock kind="creators" count={total - creators.length} sample={sample} step={gate === 'login' ? undefined : gate} />}
        {(gate === 'ask' || gate === 'waiting') && <Gate step={gate} total={total} sample={sample} />}
        <p className="lead join-us">Are you a creator? <a href="/campaigns">See open campaigns</a></p>
        {picked.length > 0 && <div className="bar" role="status"><span>{picked.length} picked</span><a className="btn go" href="#join">Next</a></div>}
      </div></section>
      <section className="sec" id="join"><div className="wrap join"><div><h2>Your campaign</h2><p className="lead">A real person on the LumieCreators team reads every one.</p></div><div><Forms only="brand" picked={picked} onDrop={toggle} onSent={() => setPicks([])} /></div></div></section>
    </>
  );
}
