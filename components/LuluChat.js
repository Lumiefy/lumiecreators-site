'use client';
import { useEffect, useRef, useState } from 'react';
import { LuluFace } from './LuluMascot.js';

// The chat box itself, shared by brands and creators.
// wrote: what Lulu wrote in an answer (a brief or an application), so it can change it when asked.
export default function LuluChat({ hello, start, extra, wrote, onAnswer, onRestart, note }) {
  const [chat, setChat] = useState([]); // person, Lulu, person, Lulu
  const [tips, setTips] = useState(start);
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
      const r = await fetch('/api/lulu', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...extra, messages: next.map(m => ({ text: m.full ?? m.text })) }) });
      const d = await r.json().catch(() => ({}));
      if (id !== run.current) return;
      if (r.ok) {
        const more = wrote(d);
        setChat([...next, { text: d.reply, full: more ? d.reply + '\n\n' + more : d.reply }]);
        setTips(d.suggestions); onAnswer(d);
        setBusy(false); box.current?.focus({ preventScroll: true });
        return;
      }
      failed = d.error ?? 'Something went wrong. Please press Send again.';
    } catch {}
    if (id !== run.current) return;
    setChat(chat); setDraft(text); setTips(tips); setProblem(failed); setBusy(false);
  }
  const restart = () => { run.current++; setChat([]); setTips(start); setDraft(''); setProblem(''); setBusy(false); onRestart(); };

  return (
    <div className="ai-in">
      <div className="talk" ref={log} role="log" tabIndex={0} aria-label="Chat with Lulu">
        <p className="them"><LuluFace />{hello}</p>
        {chat.map((m, i) => <p key={i} className={i % 2 ? 'them' : 'you'}>{i % 2 ? <LuluFace /> : null}{m.text}</p>)}
        {busy && <p className="them wait"><LuluFace />Lulu is thinking</p>}
      </div>
      {tips.length > 0 && <div className="tips">{tips.map(t => <button type="button" key={t} onClick={() => say(t)}>{t}</button>)}</div>}
      <form onSubmit={e => { e.preventDefault(); say(draft); }}>
        <div className="wide"><label htmlFor="ask">Your message</label><textarea id="ask" ref={box} rows={2} maxLength={1000} value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); say(draft); } }} /></div>
        <div className="wide send"><button className="go" disabled={busy || !draft.trim()}>Send</button>{chat.length > 0 && <button type="button" onClick={restart}>Start again</button>}<p role="alert">{problem}</p></div>
      </form>
      <p className="note">{note}</p>
    </div>
  );
}
