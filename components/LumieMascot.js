// Lumie, a 3D drop of light, glowing from the inside. An original character for LumieCreators.

import LumiePet from './LumiePet.js';

// Waddles, looks around and blinks. Stays still for people who've turned animation off.
export function LumiePicture({ alt }) {
  return <picture><source srcSet="/lumie-glow.webp" media="(prefers-reduced-motion: reduce)" /><img src="/lumie-moves.webp" width="440" height="484" alt={alt} loading="lazy" /></picture>;
}

// Framed like a camera viewfinder, for next to the title.
export function LumieMascot() {
  return (
    <div className="lumie-pal">
      <LumiePet><LumiePicture alt="Lumie, a soft 3D drop of light with big eyes and glowing little feet" /></LumiePet>
      <svg viewBox="0 0 200 220" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 22 V6 H20" /><path d="M180 6 H196 V22" /><path d="M4 198 V214 H20" /><path d="M180 214 H196 V198" /></g><circle className="l-rec" cx="184" cy="20" r="3.5" fill="currentColor" /></svg>
    </div>
  );
}

// Just Lumie, for next to chat messages.
export function LumieFace() { return <img className="lumie-face" src="/lumie-glow-face.webp" width="120" height="140" alt="" />; }
