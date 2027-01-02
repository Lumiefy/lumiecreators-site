'use client';
import { Fragment, useEffect, useRef, useState } from 'react';
import Forms from './Forms.js';
import Gate from './Gate.js';
import Lulu from './Lulu.js';
import LuluPreview from './LuluPreview.js';

const Pic = ({ c }) => c.sample ? <span className="k">Photo</span> : c.photo ? <img className="photo" src={c.photo} alt="" /> : <span className="initial">{c.name[0]}</span>;

function Creator({ c, on, toggle }) {
  const box = useRef(null);
  const show = () => { if (!box.current.open) box.current.showModal(); };
  // A link such as /creators#mia opens that profile.
  useEffect(() => {
    const read = () => { if (location.hash === '#' + c.id) show(); };
    read(); addEventListener('hashchange', read); return () => removeEventListener('hashchange', read);
  }, [c.id]);
  return (
    <li>
      <button type="button" className="card" onClick={show} aria-haspopup="dialog">
        <span className="pic tall"><Pic c={c} /></span>
        <span className="name">{c.name}</span><span>{c.short}</span><span className="more">View profile</span>
      </button>
      {!c.sample && <button type="button" className={'pick' + (on ? ' go' : '')} aria-pressed={on} aria-label={`Pick ${c.name}`} onClick={() => toggle(c.id)}>{on ? 'Picked' : 'Pick'}</button>}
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
    </li>
  );
}

// Every word typed has to appear somewhere in the profile. Accents and capitals don't matter.
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const matches = (c, search) => { const all = plain([c.name, c.suburb, c.short, c.handle, c.sample ? '' : c.about, ...c.covers, ...(c.styles ?? []), ...(c.brands ?? [])].filter(Boolean).join(' ')); return plain(search).split(/[\s,@]+/).every(w => all.includes(w)); };

const SIZES = [['Under 5,000', 0, 5000], ['5,000 to 20,000', 5000, 20000], ['20,000 or more', 20000, Infinity]];
const Choose = ({ id, label, value, set, list }) => <div><label htmlFor={id}>{label}</label><select id={id} value={value} onChange={e => set(e.target.value)}><option value="">Any</option>{list.map(x => <option key={x}>{x}</option>)}</select></div>;

export default function CreatorPicker({ creators, total, gate, ai }) {
  const [picks, setPicks] = useState([]);
  const [brief, setBrief] = useState('');
  const [cover, setCover] = useState('');
  const [search, setSearch] = useState('');
  const [style, setStyle] = useState('');
  const [suburb, setSuburb] = useState('');
  const [size, setSize] = useState('');
  const clear = () => { setSearch(''); setCover(''); setStyle(''); setSuburb(''); setSize(''); };
  const toggle = id => setPicks(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  // Clears the filters first, in case they're hiding that creator.
  const open = id => { clear(); setTimeout(() => { const d = document.getElementById('p-' + id); if (d && !d.open) d.showModal(); }, 50); };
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
        {!ai && <LuluPreview />}
        {ai && creators.length > 0 && <Lulu gate={gate} sample={sample} onBrief={setBrief}>{m => {
          const c = creators.find(x => x.id === m.id);
          return c && <li key={m.id}><span className="face"><Pic c={c} /></span><div><b>{sample ? c.short : c.name}</b><span className="k">{c.suburb}</span><p>{m.why}</p></div>
            <div className="row"><button type="button" aria-label={`View ${c.name}`} onClick={() => open(c.id)}>View profile</button>{!c.sample && <button type="button" className={'pick' + (picks.includes(c.id) ? ' go' : '')} aria-pressed={picks.includes(c.id)} aria-label={`Pick ${c.name}`} onClick={() => toggle(c.id)}>{picks.includes(c.id) ? 'Picked' : 'Pick'}</button>}</div></li>;
        }}</Lulu>}
        {!gate && creators.length > 0 && <div className="find" role="search"><div><label htmlFor="find">Search creators</label><input id="find" type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Try desserts, events or a suburb" autoComplete="off" maxLength={80} /></div>
          {styles.length > 1 && <Choose id="style" label="Style" value={style} set={setStyle} list={styles} />}
          {suburbs.length > 1 && <Choose id="area" label="Suburb" value={suburb} set={setSuburb} list={suburbs} />}
          {creators.some(c => c.followers) && <Choose id="size" label="Followers" value={size} set={setSize} list={SIZES.map(x => x[0])} />}
        </div>}
        {!gate && covers.length > 1 && <div className="row filter" role="group" aria-label="Show creators who cover">{['', ...covers].map(x => <button type="button" key={x} className={cover === x ? 'go' : ''} aria-pressed={cover === x} onClick={() => setCover(x)}>{x || 'All'}</button>)}</div>}
        {!gate && creators.length > 0 && <div className="count"><p role="status">{shown.length} {sample ? 'example' : 'creator'}{shown.length === 1 ? '' : 's'}</p>{filtered && <button type="button" onClick={clear}>Clear filters</button>}</div>}
        {shown.length > 0 && <ul className="cards">{shown.map(c => <Creator key={c.id} c={c} on={picks.includes(c.id)} toggle={toggle} />)}</ul>}
        {creators.length > 0 && !shown.length && <div className="none"><p className="lead">No creators match that yet. Try fewer filters, or tell us who you need below.</p></div>}
        {gate && <Gate step={gate} total={total} sample={sample} />}
        <p className="lead join-us">Are you a creator? <a href="/#creator">Apply to join</a></p>
        {picked.length > 0 && <div className="bar" role="status"><span>{picked.length} picked</span><a className="btn go" href="#join">Next</a></div>}
      </div></section>
      <section className="sec" id="join"><div className="wrap join"><div><h2>Your campaign</h2><p className="lead">A real person on the Lumie team reads every one.</p></div><div><Forms key={brief} only="brand" message={brief} picked={picked} onDrop={toggle} onSent={() => setPicks([])} /></div></div></section>
    </>
  );
}
