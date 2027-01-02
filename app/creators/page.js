import CreatorPicker from '../../components/CreatorPicker.js';
import { creators, examples } from '../../lib/creators.js';

const title = 'Creators', description = 'Browse Melbourne food and lifestyle creators and pick the ones you’d like for your campaign.';
export const metadata = { title, description, openGraph: { title: 'Creators | LumieCreators', description, url: '/creators', siteName: 'LumieCreators', locale: 'en_AU', type: 'website' } };

export default function Creators() { return <main><CreatorPicker creators={creators.length ? creators : examples} /></main>; }
