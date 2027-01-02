'use client';
import { useEffect, useRef, useState } from 'react';
import { LumieFace } from './LumieMascot.js';
import BotBar from './BotBar.js';

const KEY = 'lumie-chat';
const keep = x => { try { x ? sessionStorage.setItem(KEY, JSON.stringify(x)) : sessionStorage.removeItem(KEY); } catch {} };
const kept = () => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } };

// The chat box itself, shared by brands and creators.
// as: 'brand' or 'creator'. full: they're logged in, so Lumie can show results. If not, the chat is kept in this browser tab
// while they log in, then carries on by itself.
// wrote: what Lumie wrote in an answer (a brief or an application), so it can change it when asked.
export default function LumieChat({ hello, start, as, full, wrote, onAnswer, onRestart, note }) {
  const [chat, setChat] = useState([]); // person, Lumie, person, Lumie
  const [tips, setTips] = useState(start);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState('');
  const log = useRef(null), box = useRef(null), run = useRef(0);
  useEffect(() => { log.current?.scrollTo({ top: log.current.scrollHeight }); }, [chat, busy]);

  async function say(words, from = chat) {
    const text = words.trim();
    if (!text || busy) return;
    const next = [...from, { text }], id = ++run.current;
    setChat(next); setDraft(''); setTips([]); setProblem(''); setBusy(true);
    let failed = 'You seem to be offline. Please press Send again.';
    try {
      const r = await fetch('/api/lumie', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ as, messages: next.map(m => ({ text: m.full ?? m.text })) }) });
      const d = await r.json().catch(() => ({}));
      if (id !== run.current) return;
      if (r.ok) {
        const more = wrote(d);
        const all = [...next, { text: d.reply, full: more ? d.reply + '\n\n' + more : d.reply }];
        setChat(all); if (!full) keep({ as, chat: all, ready: d.ready });
        setTips(d.suggestions); onAnswer(d);
        setBusy(false); box.current?.focus({ preventScroll: true });
        return;
      }
      failed = d.error ?? 'Something went wrong. Please press Send again.';
    } catch {}
    if (id !== run.current) return;
    setChat(from); setDraft(text); setTips(tips); setProblem(failed); setBusy(false);
  }
  useEffect(() => {
    const old = kept();
    if (old?.as !== as || !old.chat?.length) return;
    setChat(old.chat); setTips([]);
    if (!full) { if (old.ready) onAnswer({ ready: true }); return; }
    keep(null);
    if (old.ready) say('I’ve logged in. Please show me my results.', old.chat);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const restart = () => { run.current++; keep(null); setChat([]); setTips(start); setDraft(''); setProblem(''); setBusy(false); onRestart(); };

  return (
    <div className="ai-in">
      <div className="bot">
        <BotBar busy={busy}>{chat.length > 0 && <button type="button" onClick={restart}>Start again</button>}</BotBar>
        <div className="talk" ref={log} role="log" tabIndex={0} aria-label="Chat with Lumie">
          <p className="them"><LumieFace />{hello}</p>
          {chat.map((m, i) => <p key={i} className={i % 2 ? 'them' : 'you'}>{i % 2 ? <LumieFace /> : null}{m.text}</p>)}
          {busy && <p className="them wait"><LumieFace /><span className="sr">Lumie is thinking</span><i /><i /><i /></p>}
        </div>
        {tips.length > 0 && <div className="tips">{tips.map(t => <button type="button" key={t} onClick={() => say(t)}>{t}</button>)}</div>}
        <form onSubmit={e => { e.preventDefault(); say(draft); }}>
          <label className="sr" htmlFor="ask">Your message</label>
          <textarea id="ask" ref={box} rows={2} maxLength={1000} placeholder="Message Lumie" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); say(draft); } }} />
          <button className="up" aria-label="Send" disabled={busy || !draft.trim()}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
        </form>
        <p className="oops" role="alert">{problem}</p>
      </div>
      <p className="note">{note}</p>
    </div>
  );
}
