import Login from '../../components/Login.js';
import { openCampaigns } from '../../lib/campaigns.js';

export const metadata = { title: 'Log in', robots: { index: false } };

export default async function Page({ searchParams }) {
  const q = await searchParams;
  const campaign = openCampaigns().find(c => c.id === q.campaign);
  return <main><section className="sec"><div className="wrap"><Login start={campaign || q.as === 'creator' ? 'creator' : 'brand'} campaign={campaign?.venue} next={campaign ? `/campaigns#apply-${campaign.id}` : q.for === 'lulu' ? '/campaigns#lulu' : undefined} /></div></section></main>;
}
