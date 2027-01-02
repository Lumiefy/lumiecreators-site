import '@fontsource-variable/inter-tight';
import '@fontsource-variable/sometype-mono';
import './globals.css';
import Link from 'next/link';
import { site } from '../lib/site.js';
import { creators } from '../lib/creators.js';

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
      <header className="inv"><div className="wrap"><Link className="logo" href="/">LUMIECREATORS</Link><nav aria-label="Main"><a href="/#brand">Brands</a>{/* Goes to the profiles once there are some. */}<a href={creators.length ? '/creators' : '/#creator'}>Creators</a><Link href="/campaigns">Campaigns</Link></nav></div></header>
      {children}
      <footer><div className="wrap"><p>LumieCreators by Lumiefy, Melbourne</p><nav aria-label="Footer"><a href={'mailto:' + site.email}>{site.email}</a><a href={site.instagram}>Instagram</a><Link href="/privacy">Privacy</Link></nav></div></footer>
    </body></html>
  );
}
