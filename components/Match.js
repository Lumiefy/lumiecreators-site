'use client';
import { useRef, useState } from 'react';

// children: turns a creator id and a reason into a card.
export default function Match({ gate, sample, onBrief, children }) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const [result, setResult] = useState(null);
  const top = useRef(null);
  async function ask(e) {
    e.preventDefault();
    if (busy) return;
    const brief = new FormData(e.currentTarget).get('brief');
    setBusy(true); setProblem('');
    try {
      const r = await fetch('/api/match', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ brief }) });
      const d = await r.json().catch(() => ({}));
      if (r.ok) { setResult(d); onBrief(brief); setTimeout(() => top.current?.scrollIntoView({ block: 'start' }), 50); } else setProblem(d.error ?? 'Something went wrong. Please try again.');
    } catch { setProblem('You seem to be offline. Please try again.'); }
    setBusy(false);
  }
  return (
    <section className="ai" aria-labelledby="ai-title">
      <div><p className="k">AI matching</p><h2 id="ai-title">Describe it. Meet your match.</h2><p className="lead">Tell the AI about your venue and what you want. It suggests who fits and says why.</p></div>
      {gate ? <div className="ai-in"><p>AI matching is for approved brands.</p><a className="btn go" href={gate === 'login' ? '/login?as=brand' : '#access'}>{gate === 'login' ? 'Log in as a brand' : 'See your access'}</a></div> : (
        <form className="ai-in" onSubmit={ask} noValidate>
          <div className="wide"><label htmlFor="brief">What are you planning?</label><textarea id="brief" name="brief" rows={4} maxLength={1500} placeholder="We’re a ramen bar in Carlton launching a summer menu. We want students to visit on weeknights, and we love funny videos." /></div>
          <div className="wide send"><button className="go" disabled={busy}>{busy ? 'Finding your matches' : 'Find my matches'}</button><p role="alert">{problem}</p></div>
        </form>
      )}
      {result && <div className="ai-out" ref={top} role="status">
        <h3>{result.matches.length ? `Your best ${result.matches.length === 1 ? 'match' : result.matches.length + ' matches'}` : 'No strong match this time'}</h3>
        {result.matches.length > 0 && <ol>{result.matches.map(m => children(m))}</ol>}
        {result.note && <p>{result.note}</p>}
        <p className="note">{sample ? 'These are example profiles, so this shows how matching works. ' : ''}Suggestions are made by AI from each creator’s profile and can be wrong. Check the profile before you pick.</p>
      </div>}
    </section>
  );
}
