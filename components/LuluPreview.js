// An example chat with Ask Lulu. on: true once the real chat works.
const CHAT = [['them', 'Hi, I’m Lulu, an AI campaign helper. What would you like to promote?'], ['you', 'Our new summer menu'], ['them', 'Lovely. Who would you like to see come through the door?'], ['you', 'Students, on quiet weeknights'], ['them', 'How about a “dinner under $20” reel? I’ll write your brief and find creators who fit.']];

export default function LuluPreview({ on }) {
  return (
    <section className="ai" id="lulu" aria-labelledby="ai-title">
      <div><p className="k">{on ? 'AI campaign consultant' : 'Coming soon'}</p><h2 id="ai-title">Ask Lulu</h2>
        <p className="lead">Our AI campaign helper for brands. Chat it through, and Lulu suggests an idea, writes your brief and shows creators who fit.</p>
        <a className="btn go" href={on ? '/creators#lulu' : '/#brand'}>{on ? 'Chat to Lulu' : 'Tell our team for now'}</a></div>
      <div className="ai-in"><p className="k">Example chat</p><div className="talk show">{CHAT.map(([who, text]) => <p key={text} className={who}>{text}</p>)}</div></div>
    </section>
  );
}
