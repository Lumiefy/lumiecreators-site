// Lulu, a 3D drop of light, glowing from the inside. An original character for LumieCreators.

// Framed like a camera viewfinder, for next to the title.
export function LuluMascot() {
  return (
    <div className="lulu-pal">
      <img className="l-bob" src="/lulu-glow.webp" width="600" height="660" alt="Lulu, a soft 3D drop of light with big eyes and glowing little feet" />
      <svg viewBox="0 0 200 220" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 22 V6 H20" /><path d="M180 6 H196 V22" /><path d="M4 198 V214 H20" /><path d="M180 214 H196 V198" /></g><circle className="l-rec" cx="184" cy="20" r="3.5" fill="currentColor" /></svg>
    </div>
  );
}

// Just Lulu, for next to chat messages.
export function LuluFace() { return <img className="lulu-face" src="/lulu-glow-face.webp" width="120" height="140" alt="" />; }
