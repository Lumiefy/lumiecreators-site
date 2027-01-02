'use client';
import { useEffect, useState } from 'react';

// undefined while checking, null when logged out, otherwise { email, roles }.
export function useMe() {
  const [me, setMe] = useState(undefined);
  useEffect(() => {
    if (!/(^|; )lc_in=1/.test(document.cookie)) { setMe(null); return; }
    let on = true;
    fetch('/api/login', { cache: 'no-store' }).then(r => r.json()).then(d => on && setMe(d.me ?? null)).catch(() => on && setMe(null));
    return () => { on = false; };
  }, []);
  return me;
}

export function LogButton() {
  const me = useMe();
  const out = async () => { await fetch('/api/login', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: '{}' }); location.assign('/'); };
  return me ? <button type="button" className="log" onClick={out} title={'Logged in as ' + me.email}>Log out</button> : <a className="btn log" href="/login">Log in</a>;
}
