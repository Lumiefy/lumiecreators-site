'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LumiePicture } from './LumieMascot.js';
import { lumieSpeak } from '../lib/lumie-sound.js';

const SOON = ['Psst! Click me', 'Hi, I’m Lumie!', 'Want to see what I do?', 'Got a venue? Say hi'];
const READY = ['Psst! Click me', 'Need a campaign idea?', 'Not sure who to pick? Ask me', 'Want a hand with your brief?'];
const CREATOR = ['Psst! Click me', 'Which campaign suits you?', 'Need a reel idea?', 'Want help applying?'];
const QUIET = 'lumie-quiet', SOUND = 'lumie-sound';

// Lumie in the corner of the page. Every so often she jumps and asks to be clicked.
// She steps aside for her own section, forms and the footer.
export default function LumieBuddy({ href, on }) {
  const path = usePathname();
  const to = on && path === '/campaigns' ? '/lumie?as=creator' : href;
  const [show, setShow] = useState(false);
  const [quiet, setQuiet] = useState(true);
  const [line, setLine] = useState('');
  const [jump, setJump] = useState(0);
  const [loud, setLoud] = useState(false);
  const turn = useRef(0), sound = useRef(false);

  // Her jumps are silent until someone turns her sound on.
  useEffect(() => { try { sound.current = sessionStorage.getItem(SOUND) === '1'; setLoud(sound.current); } catch {} }, []);
  useEffect(() => { try { setQuiet(sessionStorage.getItem(QUIET) === '1'); } catch { setQuiet(false); } }, []);
  useEffect(() => {
    setShow(false);
    if (path === '/login' || path === '/lumie') return;
    // Each one only counts while it's in the part of the screen named by the margin (top right bottom left).
    const busy = new Set(), watches = [['#lumie', '-30% 0px -30% 0px'], ['form', '-50% 0px 0px 0px'], ['footer', '0px']].map(([what, rootMargin]) => {
      const w = new IntersectionObserver(list => { for (const x of list) x.isIntersecting ? busy.add(x.target) : busy.delete(x.target); setShow(!busy.size); }, { rootMargin });
      document.querySelectorAll(what).forEach(x => w.observe(x));
      return w;
    });
    return () => watches.forEach(w => w.disconnect());
  }, [path]);
  useEffect(() => {
    setLine('');
    if (!show || quiet) return;
    const lines = !on ? SOON : path === '/campaigns' ? CREATOR : READY;
    let next, hush;
    const go = () => {
      // Wait while the tab is in the background or a pop-up is open.
      if (!document.hidden && !document.querySelector('dialog[open]')) {
        setLine(lines[turn.current++ % lines.length]); setJump(n => n + 1); if (sound.current) lumieSpeak(.45);
        hush = setTimeout(() => setLine(''), 5000);
      }
      next = setTimeout(go, 9000 + Math.random() * 7000);
    };
    next = setTimeout(go, 1800);
    return () => { clearTimeout(next); clearTimeout(hush); };
  }, [show, quiet, on, path]);

  const shush = () => { setQuiet(true); try { sessionStorage.setItem(QUIET, '1'); } catch {} };
  const flip = () => { const v = !sound.current; sound.current = v; setLoud(v); if (v) lumieSpeak(); try { sessionStorage.setItem(SOUND, v ? '1' : '0'); } catch {} };
  return (
    <div className={'buddy' + (show ? ' up' : '')}>
      <div className={'say' + (line ? ' up' : '')}><Link href={to} tabIndex={-1} aria-hidden="true" onClick={() => lumieSpeak()}>{line || '\u00a0'}</Link><button type="button" onClick={flip} aria-pressed={loud} aria-label="Lumie’s sound" title={loud ? 'Turn Lumie’s sound off' : 'Turn Lumie’s sound on'} tabIndex={line ? 0 : -1}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />{loud ? <path d="M16.5 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12" /> : <path d="M17 9.500l5 5M22 9.500l-5 5" />}</svg></button><button type="button" onClick={shush} aria-label="Stop Lumie’s messages" tabIndex={line ? 0 : -1}>×</button></div>
      <Link className="pill" href={to} onClick={() => lumieSpeak()}><span>Ask Lumie</span><span key={jump} className={'hop' + (jump ? ' leap' : '')}><LumiePicture alt="" /></span></Link>
    </div>
  );
}
