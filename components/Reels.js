'use client';
import { useEffect, useRef, useState } from 'react';

function Reel({ file, creator, venue }) {
  const v = useRef(null), [sound, setSound] = useState(false);
  useEffect(() => {
    const el = v.current, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!still) el.play().catch(() => {}); } else { el.pause(); el.muted = true; setSound(false); } }, { threshold: 0.35 });
    o.observe(el); return () => o.disconnect();
  }, []);
  function tap() {
    const el = v.current;
    if (el.paused || el.muted) { document.querySelectorAll('.reel video').forEach(x => { x.muted = true; }); el.muted = false; el.play().catch(() => {}); setSound(true); }
    else { el.muted = true; setSound(false); }
  }
  return (
    <figure className="reel">
      <video ref={v} src={'/reels/' + encodeURIComponent(file)} muted loop playsInline preload="metadata" />
      <button type="button" onClick={tap} aria-pressed={sound} aria-label={`Sound for the reel by ${creator}`} />
      <figcaption><b>{creator}</b>{venue}</figcaption>
    </figure>
  );
}
export default function Reels({ reels }) { return <div className="reels">{reels.map(r => <Reel key={r.file} {...r} />)}</div>; }
