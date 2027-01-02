import Gallery from '../../components/Gallery.js';
import { videos } from '../../lib/gallery.js';
import { site } from '../../lib/site.js';

const title = 'Gallery', description = 'Explore videos by Melbourne creators, from restaurants and cafes to launches and parties.';
export const metadata = { title, description, openGraph: { title: 'Gallery | LumieCreators', description, url: '/gallery', siteName: 'LumieCreators', locale: 'en_AU', type: 'website' } };

export default function Page() {
  return (
    <main><section className="sec inv camps"><div className="wrap">
      <h1>Gallery</h1>
      <p className="lead">Explore videos from our creators and the places they’ve visited.</p>
      <Gallery videos={videos} />
      <div className="wall-end">
        <div><h2>Want videos like these?</h2><p>Tell us about your venue and we’ll find creators who fit.</p><a className="btn go" href="/creators">For brands</a></div>
        <div><h2>Want to be in here?</h2><p>See what’s open now and apply. It’s free to join.</p><a className="btn" href="/campaigns">For creators</a></div>
      </div>
      <p className="note">Videos play from Instagram and belong to the creators who made them. Want yours taken down? Email <a href={'mailto:' + site.email}>{site.email}</a>.</p>
    </div></section></main>
  );
}
