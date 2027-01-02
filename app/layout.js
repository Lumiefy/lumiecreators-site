import '@fontsource-variable/inter-tight';
import '@fontsource-variable/sometype-mono';
import './globals.css';
import Link from 'next/link';
import { site } from '../lib/site.js';
import { aiReady } from '../lib/lumie.js';
import LumieBuddy from '../components/LumieBuddy.js';
import { LogButton } from '../components/Me.js';

const title = 'LumieCreators | Melbourne food and lifestyle creators';
const description = 'LumieCreators connects Melbourne’s food and lifestyle creators with restaurants, cafes, shops and events. By Lumiefy.';
export const metadata = {
  metadataBase: new URL(site.url), title: { default: title, template: '%s | LumieCreators' }, description,
  openGraph: { title, description, url: site.url, siteName: site.name, locale: 'en_AU', type: 'website' },
  twitter: { card: 'summary_large_image' },
  robots: site.live ? { index: true, follow: true } : { index: false, follow: false }
};
export const viewport = { themeColor: '#fffff6' };

export default function Layout({ children }) {
  return (
    <html lang="en-AU"><body>
      <header className={'inv' + (site.login ? ' has-log' : '')}><div className="wrap"><Link className="logo" href="/">LUMIECREATORS</Link><nav aria-label="Main"><Link href="/">Home</Link><a className="lumie" href={aiReady() ? '/lumie' : '/#lumie'}><img src="/lumie-glow-face.webp" width="120" height="140" alt="" />Ask Lumie</a><Link href="/gallery">Gallery</Link><Link href="/creators">For brands</Link><Link href="/campaigns">For creators</Link></nav>{site.login && <LogButton />}</div></header>
      {children}
      <LumieBuddy on={aiReady()} href={aiReady() ? '/lumie' : '/#lumie'} />
      <footer><div className="wrap"><p>LumieCreators by Lumiefy, Melbourne</p><nav aria-label="Footer"><a href={'mailto:' + site.email}>{site.email}</a><a href={site.instagram}>Instagram</a><Link href="/privacy">Privacy</Link></nav></div></footer>
    </body></html>
  );
}
