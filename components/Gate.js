'use client';
import { useState } from 'react';
import { site } from '../lib/site.js';

export default function Gate({ step, total, sample, lumie }) {
  const [waiting, setWaiting] = useState(step === 'waiting');
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  async function ask(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true); setProblem('');
    try {
      const r = await fetch('/api/brand', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
      if (r.ok) setWaiting(true); else setProblem((await r.json().catch(() => ({}))).error ?? 'Something went wrong. Please try again.');
    } catch { setProblem('You seem to be offline. Please try again.'); }
    setBusy(false);
  }
  const all = `See all ${total} ${sample ? 'examples' : 'creators'}`;
  if (waiting) return <div id="access" className="gate" role="status"><div><h2>We’re checking your details</h2><p className="lead">Once we’ve approved you, come back to this page to see every creator. Questions? <a href={'mailto:' + site.email}>{site.email}</a></p></div></div>;
  if (step === 'login') return <div id="access" className="gate"><div><h2>{all}</h2><p className="lead">Brands log in to see everyone, search and filter. It’s free.</p></div><a className="btn go" href="/login?as=brand">Log in as a brand</a></div>;
  return (
    <div id="access" className="gate"><div><h2>{lumie ? 'Ask for access' : all}</h2><p className="lead">{lumie ? 'Tell us who you are. We check every brand before we share the full creator list. Then Lumie can choose from everyone.' : 'Tell us who you are. We check every brand before we share the full list.'}</p></div>
      <form onSubmit={ask} noValidate>
        <div><label htmlFor="g-business">Business name</label><input id="g-business" name="business" autoComplete="organization" maxLength={150} /></div>
        <div><label htmlFor="g-link">Website or Instagram</label><input id="g-link" name="link" maxLength={300} /></div>
        <div className="wide send"><button className="go" disabled={busy}>{busy ? 'Sending' : 'Ask for access'}</button><p role="alert">{problem}</p></div>
      </form></div>
  );
}
