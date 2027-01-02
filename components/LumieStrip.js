// A short invitation to the Ask Lumie page. as: 'brand' or 'creator'.
export default function LumieStrip({ as, children }) {
  return <div className="lumie-strip" id="lumie"><img src="/lumie-glow-face.webp" width="120" height="140" alt="" /><p>{children}</p><a className="btn go" href={'/lumie?as=' + as}>Ask Lumie</a></div>;
}
