'use client';
import { useEffect, useRef, useState } from 'react';
import { LuluMascot, LuluFace } from './LuluMascot.js';

const HELLO = 'Hi, I’m Lulu, an AI campaign helper. What would you like to promote?';
const START = ['A new menu', 'A venue opening', 'Quiet weeknights', 'An event'];

// children: turns a match ({ id, why }) into a row.
export default function Lulu({ gate, sample, onBrief, children }) {
  const [chat, setChat] = useState([]); // brand, Lulu, brand, Lulu
  const [tips, setTips] = useState(START);
  const [plan, setPlan] = useState(null);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const log = useRef(null), box = useRef(null), run = useRef(0);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [chat, busy]);

  async function say(words) {
    const text = words.trim();
    if (!text || busy) return;
    const next = [...chat, { text }], id = ++run.current;
    setChat(next); setDraft(''); setTips([]); setProblem(''); setBusy(true);
    let failed = 'You seem to be offline. Please press Send again.';
    try {
      const r = await fetch('/api/lulu', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next.map(m => ({ text: m.full ?? m.text })) }) });
      const d = await r.json().catch(() => ({}));
      if (id !== run.current) return;
      if (r.ok) {
        // Lulu gets its own brief back, so it can change it when asked.
        setChat([...next, { text: d.reply, full: d.brief ? d.reply + '\n\nBrief I sent:\n' + d.brief : d.reply }]);
        setTips(d.suggestions);
        if (d.brief) { setPlan(d); onBrief(d.brief); }
        setBusy(false); box.current?.focus({ preventScroll: true });
        return;
      }
      failed = d.error ?? 'Something went wrong. Please press Send again.';
    } catch {}
    if (id !== run.current) return;
    setChat(chat); setDraft(text); setTips(tips); setProblem(failed); setBusy(false);
  }
  const restart = () => { run.current++; setChat([]); setTips(START); setPlan(null); setDraft(''); setProblem(''); setBusy(false); onBrief(''); };

  return (
    <section className="ai" id="lulu" aria-labelledby="ai-title">
      <div><p className="k">AI helper for brands</p><div className="lulu-top"><h2 id="ai-title">Ask Lulu</h2><div className="pal"><LuluMascot /></div></div><p className="lead">Tell Lulu what you want to promote. You’ll get a campaign idea, a written brief and creators who fit.</p></div>
      {gate ? <div className="ai-in"><p>Ask Lulu is for approved brands.</p><a className="btn go" href={gate === 'login' ? '/login?as=brand' : '#access'}>{gate === 'login' ? 'Log in as a brand' : 'See your access'}</a></div> : (
        <div className="ai-in">
          <div className="talk" ref={log} role="log" tabIndex={0} aria-label="Chat with Lulu">
            <p className="them"><LuluFace />{HELLO}</p>
            {chat.map((m, i) => <p key={i} className={i % 2 ? 'them' : 'you'}>{i % 2 ? <LuluFace /> : null}{m.text}</p>)}
            {busy && <p className="them wait"><LuluFace />Lulu is thinking</p>}
          </div>
          {tips.length > 0 && <div className="tips">{tips.map(t => <button type="button" key={t} onClick={() => say(t)}>{t}</button>)}</div>}
          <form onSubmit={e => { e.preventDefault(); say(draft); }}>
            <div className="wide"><label htmlFor="ask">Your message</label><textarea id="ask" ref={box} rows={2} maxLength={1000} value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); say(draft); } }} /></div>
            <div className="wide send"><button className="go" disabled={busy || !draft.trim()}>Send</button>{chat.length > 0 && <button type="button" onClick={restart}>Start again</button>}<p role="alert">{problem}</p></div>
          </form>
          <p className="note">Lulu is AI and can be wrong. Our team confirms prices, dates and who’s free.</p>
        </div>
      )}
      {plan && <div className="ai-out">
        <div className="plan"><h3>Your campaign brief</h3><p>{plan.brief}</p></div>
        <div><h3>{plan.matches.length ? 'Creators who fit' : 'No strong match yet'}</h3>
          {plan.matches.length > 0 ? <ol>{plan.matches.map(m => children(m))}</ol> : <p>Send us the brief and we’ll look for someone.</p>}
          {sample && <p className="note">These are example profiles, so this only shows how it works.</p>}</div>
        <div className="plan-send"><p>Happy with it? We’ve copied the brief into the form below.</p><a className="btn go" href="#join">Send it to our team</a></div>
      </div>}
    </section>
  );
}
