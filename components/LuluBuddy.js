'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { LuluPicture } from './LuluMascot.js';

const SOON = ['Psst! Click me', 'Hi, I’m Lulu!', 'Want to see what I do?', 'Got a venue? Say hi'];
const READY = ['Psst! Click me', 'Need a campaign idea?', 'Not sure who to pick? Ask me', 'Want a hand with your brief?'];
const QUIET = 'lulu-quiet';

// Lulu in the corner of the page. Every so often she jumps and asks to be clicked.
// She steps aside for her own section, forms and the footer.
export default function LuluBuddy({ href, on }) {
  const path = usePathname();
  const [show, setShow] = useState(false);
  const [quiet, setQuiet] = useState(true);
  const [line, setLine] = useState('');
  const [jump, setJump] = useState(0);
  const turn = useRef(0);

  useEffect(() => { try { setQuiet(sessionStorage.getItem(QUIET) === '1'); } catch { setQuiet(false); } }, []);
  useEffect(() => {
    setShow(false);
    if (path === '/login' || path === '/creators') return;
    // Each one only counts while it's in the part of the screen named by the margin (top right bottom left).
    const busy = new Set(), watches = [['#lulu', '-30% 0px -30% 0px'], ['form', '-50% 0px 0px 0px'], ['footer', '0px']].map(([what, rootMargin]) => {
      const w = new IntersectionObserver(list => { for (const x of list) x.isIntersecting ? busy.add(x.target) : busy.delete(x.target); setShow(!busy.size); }, { rootMargin });
      document.querySelectorAll(what).forEach(x => w.observe(x));
      return w;
    });
    return () => watches.forEach(w => w.disconnect());
  }, [path]);
  useEffect(() => {
    setLine('');
    if (!show || quiet) return;
    const lines = on ? READY : SOON;
    let next, hush;
    const go = () => {
      // Wait while the tab is in the background or a pop-up is open.
      if (!document.hidden && !document.querySelector('dialog[open]')) {
        setLine(lines[turn.current++ % lines.length]); setJump(n => n + 1);
        hush = setTimeout(() => setLine(''), 5000);
      }
      next = setTimeout(go, 9000 + Math.random() * 7000);
    };
    next = setTimeout(go, 1800);
    return () => { clearTimeout(next); clearTimeout(hush); };
  }, [show, quiet, on]);

  const shush = () => { setQuiet(true); try { sessionStorage.setItem(QUIET, '1'); } catch {} };
  return (
    <div className={'buddy' + (show ? ' up' : '')}>
      <div className={'say' + (line ? ' up' : '')}><a href={href} tabIndex={-1} aria-hidden="true">{line || '\u00a0'}</a><button type="button" onClick={shush} aria-label="Stop Lulu’s messages" tabIndex={line ? 0 : -1}>×</button></div>
      <a className="pill" href={href}><span>Ask Lulu</span><span key={jump} className={'hop' + (jump ? ' leap' : '')}><LuluPicture alt="" /></span></a>
    </div>
  );
}
