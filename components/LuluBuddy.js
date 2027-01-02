'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { LuluPicture } from './LuluMascot.js';

// Lulu in the corner of the page. She steps aside when her own section or a form is on screen.
export default function LuluBuddy({ href }) {
  const path = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    setShow(false);
    if (path === '/login' || path === '/creators') return;
    const busy = new Set(), things = document.querySelectorAll('#lulu, #join, .hero, footer');
    const watch = new IntersectionObserver(list => { for (const x of list) x.isIntersecting ? busy.add(x.target) : busy.delete(x.target); setShow(!busy.size); });
    things.forEach(x => watch.observe(x));
    return () => watch.disconnect();
  }, [path]);
  return <a className={'buddy' + (show ? ' in' : '')} href={href} tabIndex={show ? 0 : -1} aria-hidden={!show}><span>Ask Lulu</span><LuluPicture alt="" /></a>;
}
