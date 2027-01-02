// The top of the chat box: Lumie's face, her name and what she's doing.
export default function BotBar({ busy, children }) {
  return (
    <div className="bot-bar">
      <span className="orb"><img src="/lumie-glow-face.webp" width="120" height="140" alt="" /></span>
      <p><b>Lumie</b><span className={'k' + (busy ? ' on' : '')}>{busy ? 'Thinking' : 'AI helper'}</span></p>
      {children}
    </div>
  );
}
