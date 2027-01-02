'use client';
import { useEffect, useRef, useState } from 'react';
import { finds } from '../lib/search.js';

const STEP = 12;

function Video({ v }) {
  const frame = useRef(null);
  const [tall, setTall] = useState(null);
  // Instagram tells us how tall each video needs to be. Early messages can be too short, so skip those.
  useEffect(() => {
    const hear = e => {
      if (e.origin !== 'https://www.instagram.com' || e.source !== frame.current?.contentWindow) return;
      try { const d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; const h = Math.ceil(d.details?.height ?? 0); if (d.type === 'MEASURE' && h > frame.current.clientWidth * 1.3) setTall(h); } catch {}
    };
    addEventListener('message', hear); return () => removeEventListener('message', hear);
  }, []);
  return (
    <li>
      <iframe ref={frame} src={`https://www.instagram.com/p/${v.code}/embed/`} title={`Video by ${v.creator}, ${v.venue}`} loading="lazy" scrolling="no" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen style={tall ? { height: tall } : undefined} />
      <p><b>{v.venue}</b><a href={`https://www.instagram.com/${v.creator}/`} target="_blank" rel="noreferrer">@{v.creator}</a></p>
    </li>
  );
}

export default function Gallery({ videos }) {
  const [search, setSearch] = useState('');
  const [kind, setKind] = useState('');
  const [most, setMost] = useState(STEP);
  const kinds = [...new Set(videos.map(v => v.kind))];
  const shown = videos.filter(v => (!kind || v.kind === kind) && finds(search, [v.creator, v.venue, v.kind, v.words]));
  const clear = () => { setSearch(''); setKind(''); setMost(STEP); };
  return (
    <>
      <div className="find one" role="search"><div><label htmlFor="find">Search videos</label><input id="find" type="search" value={search} onChange={e => { setSearch(e.target.value); setMost(STEP); }} placeholder="Try noodles, party or a creator" autoComplete="off" maxLength={80} /></div></div>
      {kinds.length > 1 && <div className="row filter" role="group" aria-label="Show videos about">{['', ...kinds].map(x => <button type="button" key={x} className={kind === x ? 'go' : ''} aria-pressed={kind === x} onClick={() => { setKind(x); setMost(STEP); }}>{x || 'All'}</button>)}</div>}
      <div className="count"><p role="status">{shown.length} video{shown.length === 1 ? '' : 's'}</p>{(search.trim() || kind) && <button type="button" onClick={clear}>Clear</button>}</div>
      {shown.length > 0 ? <ul className="wall">{shown.slice(0, most).map(v => <Video key={v.code} v={v} />)}</ul> : <div className="none"><p className="lead">No videos match that yet. Try another word.</p></div>}
      {shown.length > most && <div className="row more-row"><button type="button" onClick={() => setMost(m => m + STEP)}>Show more videos</button></div>}
    </>
  );
}
