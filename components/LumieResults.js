import { useEffect, useRef } from 'react';

// Shown when Lumie is ready but the person isn't logged in. The blurred text is a stand-in, not their results.
export default function LumieResults({ as }) {
  const box = useRef(null);
  useEffect(() => { box.current?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, []);
  return (
    <div className="ai-out results" ref={box}>
      <div className="fog" aria-hidden="true"><div><h3>{as === 'brand' ? 'Your campaign brief' : 'Your campaigns'}</h3><p>A short idea that suits your place and the people you want to reach, with what to make and when.</p><p>Everything set out clearly and ready to go.</p></div><div><h3>{as === 'brand' ? 'Creators who fit' : 'Your application'}</h3><p>A name, a suburb and why it suits you.</p><p>A name, a suburb and why it suits you.</p></div></div>
      <div className="fog-in" role="status"><h3>Log in to view your results</h3><p>{as === 'brand' ? 'Lumie will show your campaign idea, brief and creators who fit.' : 'Lumie will show campaigns that suit you and help you apply.'} It’s free, and there’s no password.</p><a className="btn go" href={`/login?as=${as}&for=lumie`}>Log in as a {as}</a></div>
    </div>
  );
}
