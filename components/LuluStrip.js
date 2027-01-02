// A short invitation to the Ask Lulu page. as: 'brand' or 'creator'.
export default function LuluStrip({ as, children }) {
  return <div className="lulu-strip" id="lulu"><img src="/lulu-glow-face.webp" width="120" height="140" alt="" /><p>{children}</p><a className="btn go" href={'/lulu?as=' + as}>Ask Lulu</a></div>;
}
