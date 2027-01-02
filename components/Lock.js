'use client';
import { useEffect, useRef, useState } from 'react';

const TEXT = {
  campaigns: { what: n => `${n} campaign${n === 1 ? '' : 's'} open now`, as: 'creator', title: 'Log in to see campaigns', text: 'You need to be logged in as a creator to see active campaigns and apply. It’s free, and there’s no password.', line: ['Venue name', 'What you get'] },
  creators: { what: (n, sample) => `${n} more ${sample ? 'example' : 'creator'}${n === 1 ? '' : 's'}`, as: 'brand', title: 'Log in to see every creator', text: 'You need to be logged in as a brand to see the full creator list. It’s free, and there’s no password.', note: 'New here? Logging in makes your free account. We check each brand before we share the full list.', line: ['Creator name', 'What they make'] }
};

// Blurred stand-ins and a pop-up that asks people to log in. What's hidden is never sent to them.
// kind: 'campaigns' or 'creators'. step: for brands who are logged in but not approved yet ('ask' or 'waiting').
export default function Lock({ kind, count, step, sample }) {
  const t = TEXT[kind], box = useRef(null);
  const [id, setId] = useState('');
  const show = () => { if (!box.current.open) box.current.showModal(); };
  // A shared link such as /campaigns#analog asks them to log in, then takes them to that campaign.
  useEffect(() => {
    if (kind !== 'campaigns') return;
    const read = () => { const m = location.hash.match(/^#(?:apply-)?([a-z0-9-]+)$/); if (m && m[1] !== 'join' && m[1] !== 'lumie') { setId(m[1]); show(); } };
    read(); addEventListener('hashchange', read); return () => removeEventListener('hashchange', read);
  }, [kind]);
  const inside = <span><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3" /></svg><b>{t.what(count, sample)}</b><u>{step === 'waiting' ? 'We’re checking your details' : step === 'ask' ? 'Ask for access' : `Log in to see ${count === 1 ? 'it' : 'them'}`}</u></span>;
  return (
    <div className={'locked ' + kind}>
      <ul className="cards" aria-hidden="true">{Array.from({ length: 4 }, (_, i) => <li key={i}><span className={'pic' + (kind === 'creators' ? ' tall' : '')}><i /></span><span className="name">{t.line[0]}</span><span>{t.line[1]}</span></li>)}</ul>
      {step ? <a className="veil" href="#access">{inside}</a> : <button type="button" className="veil" onClick={show} aria-haspopup="dialog">{inside}</button>}
      <dialog ref={box} className="inv sheet ask-in" aria-labelledby="lock-t" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div className="in">
          <h2 id="lock-t">{t.title}</h2>
          <p className="lead">{t.text}</p>
          <div className="row"><a className="btn go" href={'/login?as=' + t.as + (id ? '&campaign=' + id : '')}>Log in as a {t.as}</a><button type="button" onClick={() => box.current.close()}>Not now</button></div>
          <p className="note">{t.note ?? 'New here? Logging in makes your free account.'}</p>
        </div>
      </dialog>
    </div>
  );
}
