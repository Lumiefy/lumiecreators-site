// Lulu, a little drop of light. An original character for LumieCreators.
const Eye = ({ x }) => <g className="l-eye"><ellipse cx={x} cy="122" rx="9.5" ry="12" fill="#1b1a17" /><circle cx={x + 3} cy="117" r="3.8" fill="#fffff6" /><circle cx={x - 3} cy="127" r="1.8" fill="#fffff6" /></g>;
const BODY = 'M104 26 C98 50 74 58 55 80 C37 101 32 124 39 146 C47 172 71 184 100 184 C129 184 153 172 161 146 C168 124 163 101 145 82 C129 65 128 52 137 38 C124 44 110 40 104 26 Z';
const Face = () => <><Eye x={78} /><Eye x={122} />
  <ellipse cx="60" cy="140" rx="10" ry="6.5" fill="#ff9f8f" /><ellipse cx="140" cy="140" rx="10" ry="6.5" fill="#ff9f8f" />
  <path d="M91 138 Q100 150 109 138" fill="none" stroke="#1b1a17" strokeWidth="4.5" strokeLinecap="round" /></>;
const Shine = () => <path d="M55 106 C58 96 65 88 73 82" fill="none" stroke="#fffbe0" strokeWidth="7" strokeLinecap="round" />;

// Full body, waving and holding a phone.
export function LuluMascot() {
  return (
    <svg className="lulu-pal" viewBox="0 0 220 216" role="img" aria-label="Lulu, a smiling little drop of light, waving and holding a phone">
      <g transform="translate(10 6)"><g className="l-bob">
        <g stroke="#ffd95a" strokeWidth="6" strokeLinecap="round" className="l-rays"><path d="M70 30 L62 19" /><path d="M48 52 L36 45" /><path d="M160 50 L171 42" /></g>
        <ellipse cx="80" cy="188" rx="14" ry="9" fill="#f2b92f" /><ellipse cx="120" cy="188" rx="14" ry="9" fill="#f2b92f" />
        <g className="l-wave"><path d="M157 126 C172 122 180 110 183 97" fill="none" stroke="#f2b92f" strokeWidth="15" strokeLinecap="round" /></g>
        <path d={BODY} fill="#ffd95a" /><Shine /><Face />
        <path d="M43 150 C36 158 38 166 50 166" fill="none" stroke="#f2b92f" strokeWidth="15" strokeLinecap="round" />
        <g transform="rotate(-12 62 160)"><rect x="49" y="146" width="23" height="36" rx="5" fill="#1b1a17" stroke="#fffff6" strokeWidth="2.5" /><circle cx="56" cy="154" r="3" fill="#fffff6" /></g>
      </g></g>
    </svg>
  );
}

// Just the face, for next to Lulu's messages.
export function LuluFace() {
  return <svg className="lulu-face" viewBox="26 18 148 172" aria-hidden="true"><path d={BODY} fill="#ffd95a" /><Shine /><Face /></svg>;
}
