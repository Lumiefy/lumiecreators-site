'use client';
import { useState } from 'react';
import { lumieSpeak } from '../lib/lumie-sound.js';

// Tap Lumie: she hops and makes a sound.
export default function LumiePet({ children }) {
  const [taps, setTaps] = useState(0);
  return <button type="button" className="pet" aria-label="Tap Lumie to hear her" onClick={() => { lumieSpeak(); setTaps(n => n + 1); }}><span key={taps} className={taps ? 'leap' : ''}>{children}</span><small aria-hidden="true">Tap me</small></button>;
}
