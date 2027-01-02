// Campaigns shown on the home page. Only list ones the venue has agreed to.
// closes: last day to apply, such as '2027-01-31'. The campaign disappears the day after. Leave it out to keep it open.
// logo: a file name from public/clients, without .webp.
// short: the line under the name on the card. photo: optional, a picture in public/campaigns to use instead of the logo.
// words: extra words creators can search for.
// Don't ask for Google reviews in return for a meal or a fee. Google bans them and removes them.
export const campaigns = [
  {
    id: 'wee-nam-kee',
    words: 'food restaurant dinner lunch singaporean asian',
    venue: 'Wee Nam Kee',
    area: 'Melbourne',
    logo: 'wee-nam-kee',
    short: 'Hosted meal for two',
    about: 'Singapore’s much-loved Hainanese chicken rice, served since 1989, is now open in Melbourne. Come by, try the menu and share it with your audience.',
    get: ['A hosted meal for two'],
    make: ['1 Instagram Reel, with @lumiecreators and @weenamkee_au tagged and invited to collab', '3 Instagram Stories, tagging @lumiecreators and @weenamkee_au'],
    when: 'Tell us the date and time that suit you'
  },
  {
    id: 'machida-shoten',
    words: 'food restaurant ramen noodles japanese asian dinner cbd',
    venue: 'Machida Shoten',
    area: '119 A’Beckett St, Melbourne',
    logo: 'machida-shoten',
    short: 'Summer menu tasting',
    about: 'Try the new summer menu. Introduce Machida Shoten, show off the new dishes and share your genuine experience. Film the food, the preparation and the atmosphere.',
    get: ['1 main of your choice from the current menu', '2 new summer mains', '2 new summer sides', '2 drinks'],
    make: ['1 Instagram Reel, also posted on RedNote', '2 to 3 Instagram Stories', 'Tag @machidashoten.aus and @lumiecreators'],
    when: 'Tell us your availability and preferred time'
  },
  {
    id: 'analog',
    words: 'food coffee brunch breakfast carlton',
    venue: 'Analog',
    area: '700 Swanston St, Melbourne',
    logo: 'analog',
    short: 'NYC-inspired coffee and bites',
    about: 'A New York-inspired cafe bringing downtown coffee culture to Melbourne. Think great coffee, grab-and-go bites and a laid-back atmosphere. Come by, experience it and share it with your audience.',
    get: ['$50 credit to spend at the cafe'],
    make: ['1 Instagram Reel, with @lumiecreators and @analogmelbourne tagged and invited to collab', '3 Instagram Stories, tagging @lumiecreators and @analogmelbourne'],
    when: 'Monday to Friday, 6am to 5pm, or Saturday, 7:30am to 3pm. Tell us the date and time you’d like and we’ll book it in.'
  },
  {
    id: 'nanas-green-tea',
    words: 'food dessert sweets japanese tea cbd',
    venue: 'Nana’s Green Tea',
    area: 'Bourke St or Swanston St, Melbourne, or Haymarket, Sydney',
    logo: 'nanas-green-tea',
    short: 'Hosted matcha set menu',
    about: 'Japan’s well-known matcha cafe, now in Melbourne and Sydney. Come by, try the menu and share it with your audience.',
    get: ['A hosted set menu, made for creators'],
    make: ['1 Instagram Reel, with @lumiefystudio and @nanas.greenteaustralia tagged and invited to collab', '3 Instagram Stories, tagging @nanas.greenteaustralia and @lumiefystudio'],
    when: 'Any day except Saturday, 11am to 10pm. Tell us which store, date and time you’d like.'
  }
];

const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Australia/Melbourne' });
export const openCampaigns = () => campaigns.filter(c => !c.closes || c.closes >= today());
export const niceDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-AU', { day: 'numeric', month: 'long', timeZone: 'UTC' });
