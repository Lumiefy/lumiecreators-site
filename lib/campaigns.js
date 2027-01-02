// Campaigns shown on the home page. Only list ones the venue has agreed to.
// closes: last day to apply, such as '2027-01-31'. The campaign disappears the day after. Leave it out to keep it open.
// logo: a file name from public/clients, without .webp.
// Don't ask for Google reviews in return for a meal or a fee. Google bans them and removes them.
export const campaigns = [
  {
    id: 'wee-nam-kee',
    venue: 'Wee Nam Kee',
    area: 'Melbourne',
    logo: 'wee-nam-kee',
    about: 'Singapore’s much-loved Hainanese chicken rice, served since 1989, is now open in Melbourne. Come by, try the menu and share it with your audience.',
    get: ['A hosted meal for two'],
    make: ['1 Instagram Reel, with @lumiecreators and @weenamkee_au tagged and invited to collab', '3 Instagram Stories, tagging @lumiecreators and @weenamkee_au'],
    when: 'Tell us the date and time that suit you'
  },
  {
    id: 'machida-shoten',
    venue: 'Machida Shoten',
    area: '119 A’Beckett St, Melbourne',
    logo: 'machida-shoten',
    about: 'Try the new summer menu. Introduce Machida Shoten, show off the new dishes and share your genuine experience. Film the food, the preparation and the atmosphere.',
    get: ['1 main of your choice from the current menu', '2 new summer mains', '2 new summer sides', '2 drinks'],
    make: ['1 Instagram Reel, also posted on RedNote', '2 to 3 Instagram Stories', 'Tag @machidashoten.aus and @lumiecreators'],
    when: 'Tell us your availability and preferred time'
  }
];

const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Melbourne' });
export const openCampaigns = () => campaigns.filter(c => !c.closes || c.closes >= today());
export const niceDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-AU', { day: 'numeric', month: 'long', timeZone: 'UTC' });
