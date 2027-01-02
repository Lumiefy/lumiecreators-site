'use client';
import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, AUDIENCES, GOALS, BUDGETS, STYLES } from '../lib/options.js';
import { site } from '../lib/site.js';
import { useMe } from './Me.js';

const Field = ({ id, label, error, optional, wide, children }) => (
  <div className={'field' + (wide ? ' wide' : '')}>
    <label htmlFor={id}>{label}{optional && <span> (optional)</span>}</label>
    {children}
    {error && <p className="err" id={id + '-err'}>{error}</p>}
  </div>
);

export default function Forms({ campaigns = [], only, message, locked, picked = [], onDrop, onSent }) {
  const [campaign, setCampaign] = useState('');
  const [kind, setKind] = useState(only ?? 'brand');
  const [errors, setErrors] = useState({});
  const [state, setState] = useState('idle'); // idle, sending, done
  const [problem, setProblem] = useState('');
  const me = useMe();
  const [profile, setProfile] = useState(false);
  const done = useRef(null);

  useEffect(() => {
    const read = () => { const h = location.hash, pick = h.startsWith('#apply-') ? campaigns.find(c => '#apply-' + c.id === h) : null; if (pick || (!only && (h === '#creator' || h === '#brand'))) { setKind(pick ? 'creator' : h.slice(1)); if (pick) setCampaign(pick.id); setErrors({}); setProblem(''); setState(s => s === 'done' ? 'idle' : s); document.getElementById('join')?.scrollIntoView(); } };
    // A second click on the same link doesn't change the address, so handle that too.
    const again = e => { const a = e.target.closest?.('a[href$="#brand"],a[href$="#creator"],a[href^="#apply-"]'); if (a && a.hash === location.hash && a.pathname === location.pathname) { e.preventDefault(); read(); } };
    read(); addEventListener('hashchange', read); document.addEventListener('click', again);
    return () => { removeEventListener('hashchange', read); document.removeEventListener('click', again); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // Ask Lulu can fill in the message. text: what it wrote, campaign: which one it's for.
  useEffect(() => {
    const fill = e => { const { text, campaign: id } = e.detail; setKind('creator'); setState('idle'); if (campaigns.some(c => c.id === id)) setCampaign(id); setTimeout(() => { const m = document.getElementById('message'); if (m) { m.value = text; m.focus({ preventScroll: true }); m.scrollIntoView({ block: 'center' }); } }, 50); };
    addEventListener('lulu-application', fill); return () => removeEventListener('lulu-application', fill);
  }, [campaigns]);
  useEffect(() => { if (state === 'done') { done.current?.focus({ preventScroll: true }); done.current?.scrollIntoView({ block: 'center', behavior: 'instant' }); } }, [state]);

  const swap = k => { setKind(k); setErrors({}); setProblem(''); setState('idle'); };

  async function send(e) {
    e.preventDefault();
    if (state === 'sending') return;
    const form = e.currentTarget, f = new FormData(form);
    const body = { ...Object.fromEntries(f), kind, consent: f.has('consent') };
    if (kind === 'creator') Object.assign(body, { categories: f.getAll('categories'), styles: f.getAll('styles'), is_adult: f.has('is_adult'), public_profile: f.has('public_profile') });
    if (picked.length) body.creators = picked.map(c => c.id);
    setState('sending'); setProblem('');
    try {
      const r = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (r.ok) { setErrors({}); setProfile(!!body.public_profile); setState('done'); onSent?.(); return; }
      setErrors(d.errors ?? {}); setProblem(d.error ?? 'Something went wrong. Please try again.');
      const first = Object.keys(d.errors ?? {})[0];
      if (first) form.querySelector(`[name="${first}"]`)?.focus();
    } catch { setProblem('We couldn’t connect. Check your internet and try again.'); }
    setState('idle');
  }

  const p = id => ({ id, name: id, 'aria-invalid': errors[id] ? true : undefined, 'aria-describedby': errors[id] ? id + '-err' : undefined });
  const input = (id, label, o = {}) => <Field id={id} label={label} error={errors[id]} optional={o.optional} wide={o.wide}><input {...p(id)} type={o.type ?? 'text'} maxLength={o.max ?? 100} autoComplete={o.auto} placeholder={o.hint} inputMode={o.mode} /></Field>;
  const select = (id, label, list, blank, wide) => <Field id={id} label={label} error={errors[id]} wide={wide}><select {...p(id)} defaultValue={blank ? '' : list[0]}>{blank && <option value="" disabled>Choose one</option>}{list.map(x => <option key={x}>{x}</option>)}</select></Field>;
  const ticks = (id, label, list, optional) => (
    <fieldset className="wide"><legend>{label}{optional && <span> (optional)</span>}</legend>
      <div className="ticks">{list.map(x => <label key={x}><input type="checkbox" name={id} value={x} aria-describedby={errors[id] ? id + '-err' : undefined} />{x}</label>)}</div>
      {errors[id] && <p className="err" id={id + '-err'}>{errors[id]}</p>}
    </fieldset>
  );
  const agree = (id, children) => <div className="wide"><label className="agree"><input type="checkbox" {...p(id)} /><span>{children}</span></label>{errors[id] && <p className="err" id={id + '-err'}>{errors[id]}</p>}</div>;

  // Joining is open to everyone. Applying for a campaign needs a login.
  const out = locked && !me?.roles.includes('creator');
  if (out && me === undefined) return <p className="lead">One moment.</p>;
  if (out && campaign) return (
    <div className="done"><h3>Log in to apply for {campaigns.find(c => c.id === campaign)?.venue}</h3><p>It’s free, and there’s no password. We’ll email you a code.</p><div className="row"><a className="btn go" href={'/login?as=creator&campaign=' + campaign}>Log in as a creator</a><button type="button" onClick={() => { setCampaign(''); history.replaceState(history.state, '', location.pathname + location.search); }}>Just join for now</button></div></div>
  );

  return (
    <>
      {!only && <div className="switch" role="group" aria-label="I am a">
        <button type="button" aria-pressed={kind === 'brand'} onClick={() => swap('brand')}>I’m a brand</button>
        <button type="button" aria-pressed={kind === 'creator'} onClick={() => swap('creator')}>I’m a creator</button>
      </div>}
      {state === 'done' ? (
        <div className="done" ref={done} tabIndex={-1} role="status">
          <h3>Got it. Thank you.</h3>
          <p>{kind === 'brand' ? 'We’ll read your details and get in touch about creators who could fit.' : 'We’ll look at your work and get in touch when there’s a collab that suits you.'}</p>
          {kind === 'creator' && profile && <p>For your profile, please email one portrait photo of you to <a href={'mailto:' + site.email + '?subject=My%20creator%20photo'}>{site.email}</a> and include your username.</p>}
          <button type="button" onClick={() => setState('idle')}>Send another</button>
        </div>
      ) : (
        <form key={kind} onSubmit={send} noValidate>
          {out && campaigns.length > 0 && <p className="wide">Want a campaign that’s open now? <a href="/login?as=creator">Log in</a> to apply for it. Or join here and we’ll match you.</p>}
          {!out && kind === 'creator' && campaigns.length > 0 && <Field id="campaign" label="Which campaign?" wide><select {...p('campaign')} value={campaign} onChange={e => setCampaign(e.target.value)}><option value="">Any that suit me</option>{campaigns.map(c => <option key={c.id} value={c.id}>{c.venue}</option>)}</select></Field>}
          {kind === 'brand' && picked.length > 0 && <div className="wide" role="group" aria-label="Creators you picked"><p className="k">Creators you picked</p><div className="ticks">{picked.map(c => <button type="button" key={c.id} aria-label={`Remove ${c.name}`} onClick={() => onDrop(c.id)}>{c.name} ×</button>)}</div></div>}
          {input('name', 'Your name', { auto: 'name' })}
          {locked && !out ? <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" value={me.email} readOnly /></div> : input('email', 'Email', { type: 'email', auto: 'email', max: 200 })}
          {kind === 'brand' ? <>
            {input('business', 'Business name', { auto: 'organization', max: 150 })}
            {input('phone', 'Phone', { type: 'tel', auto: 'tel', optional: true, max: 40 })}
            {input('suburb', 'Where are you?', { hint: 'Suburb' })}
            {select('category', 'What do you do?', CATEGORIES, true)}
            {select('budget', 'Budget', BUDGETS, true)}
            {select('audience', 'Who do you want to reach?', AUDIENCES)}
            {select('goal', 'Main goal', GOALS, true, true)}
          </> : <>
            {input('handle', 'Instagram or TikTok', { hint: '@yourname', max: 200 })}
            {input('suburb', 'Where are you based?', { hint: 'Suburb' })}
            {input('work_link', 'A link to your best work', { optional: true, max: 500, type: 'url', mode: 'url' })}
            {input('followers', 'Followers', { optional: true, mode: 'numeric', max: 12 })}
            {ticks('categories', 'What do you cover?', CATEGORIES)}
            {ticks('styles', 'Your style', STYLES, true)}
            {input('rate', 'Your usual rate for a reel', { optional: true, wide: true, hint: 'For example $350' })}
          </>}
          <Field id="message" label={kind === 'brand' ? 'What are you promoting?' : campaign ? 'When could you visit, and what would you make?' : 'What would you love to make?'} optional wide><textarea {...p('message')} maxLength={2000} rows={4} defaultValue={kind === 'brand' ? message : undefined} /></Field>
          <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          {kind === 'creator' && agree('is_adult', 'I’m 18 or over.')}
          {kind === 'creator' && agree('public_profile', <>Show my profile on the public Creators page so brands can pick me. This can include my name, photo, suburb, Instagram or TikTok, follower count and work. (optional)</>)}
          {agree('consent', <>LumieCreators can contact me about collabs and keep my details as described in the <a href="/privacy">privacy policy</a>.</>)}
          <div className="wide send"><button className="go" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : kind === 'brand' ? 'Find me creators' : 'Apply to join'}</button>
            <p role="alert">{problem && <>{problem} <a href={'mailto:' + site.email}>{site.email}</a></>}</p></div>
        </form>
      )}
    </>
  );
}
