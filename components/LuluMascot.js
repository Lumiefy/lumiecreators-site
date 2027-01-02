// Lulu, a drop of liquid chrome in dark shades. An original character for LumieCreators.
const BODY = 'M126 12 C104 30 82 54 60 82 C40 106 30 126 34 148 C40 178 68 196 100 196 C132 196 160 178 166 148 C170 124 158 104 142 86 C124 66 114 42 126 12 Z';
const SHADES = 'M25 108 C48 99 76 102 100 104 C126 101 152 96 177 101 C178 114 170 127 150 130 C130 133 116 128 106 121 C102 118.500 98 118.500 94 121.500 C84 130 68 135 50 133 C32 131 24 121 25 108 Z';
const Drop = () => <>
<defs>
<linearGradient id="lu-b" x1=".15" y1="0" x2=".75" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset=".3" stopColor="#d4d4ce"/><stop offset=".5" stopColor="#8b8b87"/><stop offset=".72" stopColor="#e9e9e3"/><stop offset="1" stopColor="#77777a"/></linearGradient>
<linearGradient id="lu-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a3a3c"/><stop offset=".45" stopColor="#0c0c0c"/><stop offset="1" stopColor="#050505"/></linearGradient>
<clipPath id="lu-c"><path d={BODY}/></clipPath><clipPath id="lu-s"><path d={SHADES}/></clipPath>
<filter id="lu-f" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="3.2"/></filter></defs>
<g clipPath="url(#lu-c)"><path d={BODY} fill="url(#lu-b)"/>
<g filter="url(#lu-f)" fill="none" strokeLinecap="round" className="l-flow">
<path d="M30 178 C60 206 138 210 176 160" stroke="#161618" strokeWidth="13"/>
<path d="M44 150 C66 172 118 176 150 148" stroke="#ffffff" strokeWidth="13" opacity=".85"/>
<path d="M60 198 C84 206 120 206 142 196" stroke="#f4f4ee" strokeWidth="5"/>
<path d="M120 22 C108 56 134 70 152 94 S170 140 168 160" stroke="#1a1a1c" strokeWidth="12"/>
<path d="M108 32 C88 56 62 78 44 110" stroke="#ffffff" strokeWidth="12"/>
<path d="M110 50 C108 68 120 78 134 94" stroke="#ffffff" strokeWidth="6"/>
<path d="M78 92 C86 76 96 66 104 62" stroke="#5a5a5c" strokeWidth="7"/>
<path d="M33 140 C34 156 40 166 50 176" stroke="#3a3a3c" strokeWidth="7"/></g></g>
<path d={BODY} fill="none" stroke="#fffff6" strokeOpacity=".55" strokeWidth="1.6"/>
<path d={SHADES} fill="url(#lu-g)" stroke="#c9c9c3" strokeWidth="1.4"/>
<g clipPath="url(#lu-s)"><g className="l-glint"><path d="M60 94 L70 94 L52 140 L42 140 Z" fill="#fffff6" opacity=".9"/><path d="M76 94 L79 94 L61 140 L58 140 Z" fill="#fffff6" opacity=".75"/></g></g>
<path d="M92 158 Q106 164 117 153" fill="none" stroke="#0c0c0c" strokeWidth="4" strokeLinecap="round"/>
</>;

// Framed like a camera viewfinder, for next to the title.
export function LuluMascot() {
  return (
    <svg className="lulu-pal" viewBox="0 0 200 220" role="img" aria-label="Lulu, a chrome drop wearing dark sunglasses, framed in a camera viewfinder">
      <g fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 22 V6 H20" /><path d="M180 6 H196 V22" /><path d="M4 198 V214 H20" /><path d="M180 214 H196 V198" /></g>
      <circle className="l-rec" cx="184" cy="20" r="3.5" fill="currentColor" />
      <g className="l-bob"><Drop /></g>
    </svg>
  );
}

// Just Lulu, for next to chat messages.
export function LuluFace() { return <svg className="lulu-face" viewBox="22 8 158 192" aria-hidden="true"><Drop /></svg>; }
