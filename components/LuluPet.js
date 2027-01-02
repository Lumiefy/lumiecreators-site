'use client';
import { useState } from 'react';
import { luluSpeak } from '../lib/lulu-sound.js';

// Tap Lulu: she hops and makes a sound.
export default function LuluPet({ children }) {
  const [taps, setTaps] = useState(0);
  return <button type="button" className="pet" aria-label="Tap Lulu to hear her" onClick={() => { luluSpeak(); setTaps(n => n + 1); }}><span key={taps} className={taps ? 'leap' : ''}>{children}</span><small aria-hidden="true">Tap me</small></button>;
}
