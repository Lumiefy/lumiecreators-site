'use client';
import { useEffect, useRef, useState } from 'react';
import { site } from '../lib/site.js';

export default function Login({ start, next, campaign, lumie }) {
  const [role, setRole] = useState(start);
  const [email, setEmail] = useState('');
  const [step, setStep] = useState('email'); // email, code
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const [note, setNote] = useState('');
  const code = useRef(null);
  useEffect(() => { if (step === 'code') code.current?.focus(); }, [step]);

  async function post(extra) {
    setBusy(true); setProblem(''); setNote('');
    try {
      const r = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, role, ...extra }) });
      const d = await r.json().catch(() => ({}));
      if (r.ok) return true;
      setProblem(d.error ?? 'Something went wrong. Please try again.');
    } catch { setProblem('You seem to be offline. Please try again.'); }
    setBusy(false);
    return false;
  }
  async function ask(e) { e.preventDefault(); if (busy) return; if (await post({ website: new FormData(e.currentTarget).get('website') })) { setStep('code'); setBusy(false); } }
  async function check(e) { e.preventDefault(); if (busy) return; if (await post({ code: new FormData(e.currentTarget).get('code') })) location.assign((role === start && next) || lumie && '/lumie?as=' + role || (role === 'brand' ? '/creators' : '/campaigns')); }
  async function again() { if (!busy && await post({})) { setNote('We’ve sent a new code.'); setBusy(false); } }

  return (
    <div className="join">
      <div><h1>Log in</h1><p className="lead">{campaign ? `Log in to apply for ${campaign}. ` : role === 'brand' ? 'Brands log in to see every creator. ' : 'Creators log in to apply for campaigns. '}New here? This makes your free account too. No password needed.</p></div>
      <div>
        {step === 'email' ? <>
          <div className="switch" role="group" aria-label="I am a">
            <button type="button" aria-pressed={role === 'brand'} onClick={() => setRole('brand')}>I’m a brand</button>
            <button type="button" aria-pressed={role === 'creator'} onClick={() => setRole('creator')}>I’m a creator</button>
          </div>
          <form onSubmit={ask} noValidate>
            <div className="wide"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" maxLength={200} value={email} onChange={e => setEmail(e.target.value)} /></div>
            <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
            <p className="wide note">We’ll email you a code and keep your email as our <a href="/privacy">privacy policy</a> says.</p>
            <div className="wide send"><button className="go" disabled={busy}>{busy ? 'Sending' : 'Email me a code'}</button><p role="alert">{problem}</p></div>
          </form>
        </> : <form onSubmit={check} noValidate>
          <p className="wide lead">We’ve sent a code to <b>{email.trim()}</b>. If you can’t see it, check your spam folder.</p>
          <div className="wide"><label htmlFor="code">Code</label><input id="code" name="code" ref={code} inputMode="numeric" autoComplete="one-time-code" maxLength={12} /></div>
          <div className="wide send"><button className="go" disabled={busy}>{busy ? 'Checking' : 'Log in'}</button><p role="alert">{problem}</p></div>
          <div className="wide row"><button type="button" onClick={again} disabled={busy}>Send a new code</button><button type="button" onClick={() => { setStep('email'); setProblem(''); setNote(''); }}>Change email</button></div>
          <p className="wide note" role="status">{note}</p>
          <p className="wide note">Need help? <a href={'mailto:' + site.email}>{site.email}</a></p>
        </form>}
      </div>
    </div>
  );
}
